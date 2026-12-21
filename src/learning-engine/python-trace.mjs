// Records real Python events in the existing isolated runner. Labels are not addresses.
export function pythonTraceScript(source,{references=false,stack=false}={}){
 if(typeof source!=="string"||source.length>4000)throw Error("Use a script of at most 4000 characters.");
 return "import sys, json\nsource = "+JSON.stringify(source)+"\ninclude_refs = "+(references?"True":"False")+"\ninclude_stack = "+(stack?"True":"False")+String.raw`
frames = []
truncated = False
frame_chars = 0
tracked = {}
types = (list, tuple, dict)
def show(x):
    if type(x) in (int,float,bool,str,type(None)):
        try: return repr(x)[:100]
        except Exception: return '<unavailable>'
    if type(x) in (list,tuple,dict,set):
        return type(x).__name__ + ' (' + str(len(x)) + ' items)'
    return '<' + type(x).__name__[:30] + '>'
def containers(locals_items):
    names = {}
    nodes = {}
    limited = False
    def walk(x, depth):
        nonlocal limited
        if type(x) not in types: return show(x)[:36]
        ident = id(x)
        if ident not in tracked:
            if len(tracked) >= 48:
                limited = True
                return '<container limit>'
            # Keep a bounded set alive so recycled Python ids cannot join unrelated objects.
            tracked[ident] = (str(len(tracked)+1), x)
        label = tracked[ident][0]
        if label in nodes: return int(label)
        if depth >= 3 or len(nodes) >= 8:
            limited = True
            return type(x).__name__ + ' (not expanded)'
        edges = []
        nodes[label] = [type(x).__name__, edges]
        if len(x) > 4: limited = True
        pairs = x.items() if type(x) is dict else enumerate(x)
        for i, (key, child) in enumerate(pairs):
            if i == 4: break
            edges.append([show(key)[:24], walk(child, depth+1)])
        return int(label)
    for name, x in locals_items:
        if type(x) in types:
            names[name] = walk(x, 0)
    return [names,nodes,limited]
def trace(frame, event, arg):
    global truncated, frame_chars
    if frame.f_code.co_filename != '<learning-debug>': return None
    if event not in ('call','line','return','exception'): return trace
    if truncated or len(frames) >= 40:
        truncated = True
        return None
    depth = 0
    f = frame.f_back
    while f:
        if f.f_code.co_filename == '<learning-debug>': depth += 1
        f = f.f_back
    values = [(k,v) for k,v in list(frame.f_locals.items())[:20] if not k.startswith('__')]
    local = {k:show(v) for k,v in values}
    detail = show(arg) if event == 'return' else arg[0].__name__ if event == 'exception' else ''
    snapshot = {'event':event,'line':frame.f_lineno,'function':frame.f_code.co_name,'depth':depth,'locals':local,'detail':detail}
    if include_refs and any(type(v) in types for _,v in values): snapshot['refs'] = containers(values)
    if include_stack:
        ancestry = []
        captured_names = list(values)
        active = frame
        while active and len(ancestry) < 5:
            if active.f_code.co_filename == '<learning-debug>':
                bound = [(k,v) for k,v in list(active.f_locals.items())[:8] if not k.startswith('__')][:4]
                ancestry.append({'function':active.f_code.co_name,'line':active.f_lineno,'locals':{k:show(v)[:48] for k,v in bound}})
                if active is not frame:
                    captured_names.extend(('caller '+str(len(ancestry)-1)+' '+k,v) for k,v in bound)
            active = active.f_back
        snapshot['stack'] = list(reversed(ancestry))
        if include_refs and any(type(v) in types for _,v in captured_names):
            snapshot['refs'] = containers(captured_names)
    frame_chars += len(json.dumps(snapshot,ensure_ascii=True,separators=(',',':'))) + 1
    if frame_chars > 11000:
        truncated = True
        return None
    frames.append(snapshot)
    return trace
error = None
scope = {'__name__':'__main__'}
try:
    program = compile(source, '<learning-debug>', 'exec')
    sys.settrace(trace)
    try: exec(program, scope)
    finally: sys.settrace(None)
except Exception as exc:
    error = type(exc).__name__ + ': ' + str(exc)[:150]
finally:
    sys.settrace(None)
# A long trace is a prefix, not a complete history. Capture a separate bounded
# post-execution module snapshot without fabricating omitted interpreter events.
final = None
if truncated:
    values = [(k,v) for k,v in list(scope.items())[:20] if not k.startswith('__')]
    final = {'event':'final','line':0,'function':'<module>','depth':0,
             'locals':{k:show(v) for k,v in values},'detail':''}
    if include_refs and any(type(v) in types for _,v in values):
        final['refs'] = containers(values)
    if len(json.dumps(final,ensure_ascii=True,separators=(',',':'))) > 2400:
        final.pop('refs',None)
        final['detail'] = 'Reference graph omitted from final snapshot because of the output limit.'
    while len(json.dumps(final,ensure_ascii=True,separators=(',',':'))) > 2400 and final['locals']:
        final['locals'].pop(next(reversed(final['locals'])))
        final['detail'] = 'Some final names or containers are omitted because of the output limit.'
print('LEARNING_TRACE_JSON:' + json.dumps({'frames':frames,'truncated':truncated,'error':error,'final':final},ensure_ascii=True,separators=(',',':')))
`;
}
const PYTHON_TRACE_MARKER="LEARNING_TRACE_JSON:";
export function pythonTraceConsole(text){
 const lines=String(text).split("\n");
 const last=lines.findLastIndex(x=>x.startsWith(PYTHON_TRACE_MARKER));
 if(last>=0)lines.splice(last,1);
 return lines.join("\n").trimEnd()||"(No console output)";
}
export function parsePythonTrace(text){
 const line=String(text).split("\n").findLast(x=>x.startsWith(PYTHON_TRACE_MARKER));
 if(!line)throw Error("No complete trace was returned. Try a shorter script with less console output.");
 let result;
 try{result=JSON.parse(line.slice(PYTHON_TRACE_MARKER.length));}catch{throw Error("The trace output was incomplete. Try fewer print statements.");}
 if(!result||!Array.isArray(result.frames)||result.frames.length>40||typeof result.truncated!=="boolean"||!(result.error===null||typeof result.error==="string"))throw Error("Invalid trace result.");
 const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 if(result.final!=null&&(!result.truncated||result.final.event!=="final"||result.final.line!==0||result.final.depth!==0||result.final.function!=="<module>"))throw Error("Invalid final snapshot.");
 for(const f of [...result.frames,...(result.final?[result.final]:[])]){
  if(!f||!(f===result.final?f.event==="final":["call","line","return","exception"].includes(f.event))||!Number.isInteger(f.line)||!Number.isInteger(f.depth)||f.depth<0||typeof f.function!=="string"||!object(f.locals)||typeof f.detail!=="string"||Object.values(f.locals).some(x=>typeof x!=="string"))throw Error("Invalid trace frame.");
  if(f.stack!==undefined&&(!Array.isArray(f.stack)||f.stack.length>5||f.stack.some(x=>!x||typeof x.function!=="string"||!Number.isInteger(x.line)||!object(x.locals)||Object.keys(x.locals).length>4||Object.values(x.locals).some(v=>typeof v!=="string"))))throw Error("Invalid call stack snapshot.");
  if(f.refs===undefined)continue;
  if(!Array.isArray(f.refs)||f.refs.length!==3)throw Error("Invalid reference snapshot.");
  const [names,nodes,limited]=f.refs;
  if(!object(names)||!object(nodes)||typeof limited!=="boolean"||Object.keys(nodes).length>8)throw Error("Invalid reference snapshot.");
  const value=x=>typeof x==="string"||(Number.isInteger(x)&&Object.hasOwn(nodes,x));
  if(!Object.values(names).every(value)||Object.entries(nodes).some(([id,node])=>!/^[1-9]\d?$/.test(id)||!Array.isArray(node)||node.length!==2||!["list","tuple","dict"].includes(node[0])||!Array.isArray(node[1])||node[1].length>4||!node[1].every(edge=>Array.isArray(edge)&&edge.length===2&&typeof edge[0]==="string"&&value(edge[1]))))throw Error("Invalid reference snapshot.");
 }
 return result;
}
