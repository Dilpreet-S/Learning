function openPythonTraceLab(initialSource){
 localPythonLabCleanup();codingActive=null;const root=$("coding-challenge-content");root.replaceChildren();
 sprintText(root,"Actual Python execution replay","sprint-eyebrow");sprintText(root,"Edit a small synthetic program, run it once, then inspect real call, line, return and exception events. Line snapshots show state before execution. Replay is not a live suspended debugger. Do not enter private data.");
 const editor=sprintEl("textarea");editor.id="debug-trace-source";editor.rows=8;editor.maxLength=4000;editor.spellcheck=false;editor.className="sprint-code";editor.value=initialSource;editor.setAttribute("aria-label","Python program to trace");root.append(editor);
 const pane=sprintEl("section",undefined,"sprint-panel");pane.id="debug-trace-frames";pane.hidden=true;root.append(pane);
 let captured=null,source="",index=0;
 function draw(){
  pane.replaceChildren();pane.hidden=false;const f=captured.frames[index];
  if(captured.error)sprintText(pane,"Execution error: "+captured.error);
  if(captured.truncated)sprintText(pane,"Trace limited to the first 40 events.","muted");
  if(!f){sprintText(pane,"No executed source lines. Check syntax or output above.");return;}
  const label=sprintEl("p","Event "+(index+1)+" / "+captured.frames.length+" · "+f.event+" · "+f.function+" · stack depth "+f.depth);label.id="debug-trace-event";pane.append(label);
  const code=sprintEl("div",undefined,"foundation-code sprint-code");source.split("\n").forEach((line,i)=>{const row=sprintEl("div",undefined,"foundation-line"+(i+1===f.line?" active":""));row.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(row);});pane.append(code);
  const locals=sprintEl("div");locals.id="debug-trace-locals";for(const [name,value] of Object.entries(f.locals)){const row=sprintEl("div",undefined,"sprint-word");row.append(sprintEl("strong",name),sprintEl("code",value));locals.append(row);}if(!Object.keys(f.locals).length)sprintText(locals,"No local names captured.");pane.append(locals);
  if(f.detail)sprintText(pane,(f.event==="return"?"Returned: ":"Exception: ")+f.detail);
  const buttons=sprintEl("div",undefined,"sprint-actions");for(const [name,next] of [["First event",0],["Previous event",Math.max(0,index-1)],["Next event",Math.min(captured.frames.length-1,index+1)],["Last event",captured.frames.length-1]]){const b=sprintButton(name,()=>{index=next;draw();});b.disabled=next===index;buttons.append(b);}pane.append(buttons);
 }
 editor.oninput=()=>{pane.hidden=true;captured=null;};
 mountLocalPythonLab(root,editor,{id:"checkout-script"},{transform:code=>{source=code;pane.hidden=true;return pythonTraceScript(code);},onResult:(text,kind)=>{if(kind!=="done")return;try{captured=parsePythonTrace(text);index=0;draw();}catch(e){pane.hidden=false;pane.replaceChildren(sprintEl("p",e.message));}}});
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}
