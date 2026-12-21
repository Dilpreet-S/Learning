"""Bounded educational CPython line snapshots (not a complete heap/debugger)."""
import sys, io, contextlib, json, builtins, dis, itertools

class LimitedOutput(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 4000:
            raise RuntimeError('Output limit: 4,000 characters')
        return super().write(text)

def vll_run(source, input_text=''):
    if len(source) > 8000:
        raise ValueError('Source exceeds 8,000 characters')
    frames, objects, keep = [], {}, []
    stream = LimitedOutput()
    inputs = iter(input_text.splitlines())
    namespace = {'__name__':'__main__'}
    def read_input(prompt=''):
        stream.write(str(prompt))
        try: return next(inputs)
        except StopIteration: raise EOFError('Provide an input line in the lab') from None
    namespace['__builtins__'] = dict(vars(builtins), input=read_input)
    def value(v, heap, depth=0):
        typ=type(v); key=id(v)
        if key not in objects:
            if len(keep)>=512: return None
            objects[key]='o'+str(len(keep)+1); keep.append(v)
        ident=objects[key]
        if ident in heap: return ident
        if len(heap)>=32: return None
        node={'type':typ.__name__[:60], 'value':'', 'edges':[]}; heap[ident]=node
        if typ in (int,float,bool,str,type(None)):
            try: node['value']=repr(v[:140] if typ is str else v)[:140]
            except Exception: node['value']='(value too large to display)'
        elif typ in (list,tuple,dict,set):
            node['value']=str(len(v))+' item(s)'
            if depth<2:
                if typ is dict:
                    pairs=[(repr(k)[:40] if type(k) in (str,int,float,bool,type(None)) else '(key)',x) for k,x in itertools.islice(v.items(),12)]
                else: pairs=[(str(i),x) for i,x in zip(range(12),v)]
                for label,x in pairs:
                    child=value(x,heap,depth+1)
                    node['edges'].append([label,child])
            if len(v)>12: node['limited']=True
        elif typ is type and getattr(v,'__module__',None)=='__main__':
            node['value']='class '+v.__name__[:60]
            if depth<2:
                for k,x in itertools.islice(((k,x) for k,x in vars(v).items() if not k.startswith('_') and type(x) in (str,int,float,bool,list,dict,tuple,set,type(None))),8):
                    node['edges'].append([k,value(x,heap,depth+1)])
        elif getattr(typ,'__module__',None) in ('__main__','checkout_core') and typ is not type:
            node['value']=typ.__name__+' instance'
            if depth<2:
                try: fields=object.__getattribute__(v,'__dict__')
                except (AttributeError,TypeError): fields={}
                if type(fields) is dict:
                    for k,x in itertools.islice(fields.items(),8):
                        if type(k) is str: node['edges'].append([k[:40],value(x,heap,depth+1)])
                if getattr(typ,'__module__',None)=='__main__': node['edges'].append(['class',value(typ,heap,depth+1)])
        elif typ.__name__=='function': node['value']='recipe '+v.__name__[:60]
        else: node['value']='(not expanded)'
        return ident
    def trace(frame,event,arg):
        if frame.f_code.co_filename!='<checkout>': return None
        if event not in ('line','call','return','exception'): return trace
        if len(frames)>=96:
            raise RuntimeError('Trace limit: 96 snapshots. Try a smaller input.')
        heap={}; stack=[]; f=frame
        while f is not None and len(stack)<12:
            if f.f_code.co_filename=='<checkout>':
                names={}
                for k,v in list(f.f_locals.items()):
                    if k.startswith('__') or len(names)>=14: continue
                    names[k[:80]]=value(v,heap)
                stack.append({'name':f.f_code.co_name,'line':f.f_lineno,'names':names})
            f=f.f_back
        returned=value(arg,heap) if event=='return' else None
        error=arg[0].__name__ if event=='exception' else None
        kind=event
        if event=='return' and (frame.f_code.co_flags & 0x20):
            try:
                if dis.opname[frame.f_code.co_code[frame.f_lasti]]=='YIELD_VALUE': kind='yield'
            except (IndexError,TypeError): pass
        frames.append({'line':frame.f_lineno,'event':kind,'stack':stack[::-1],'objects':heap,'out':stream.getvalue(),'returned':returned,'exception':error})
        return trace
    error=None; bytecode=[]
    try:
        code=compile(source,'<checkout>','exec')
        bytecode=[f'{x.opname} {x.argrepr}'[:120] for x in dis.get_instructions(code)][:80]
        with contextlib.redirect_stdout(stream),contextlib.redirect_stderr(stream):
            sys.settrace(trace)
            try: exec(code,namespace,namespace)
            finally: sys.settrace(None)
    except BaseException as e:
        sys.settrace(None); error=type(e).__name__+': '+str(e)[:600]
    return json.dumps({'version':sys.version.split()[0],'frames':frames,'stdout':stream.getvalue(),'error':error,'bytecode':bytecode},ensure_ascii=True)
