function openPythonTraceLab(initialSource,{references=false,prediction=null,stack=false,onSourceChange=null,onReturn=null}={}){
 localPythonLabCleanup();codingActive=null;const root=$("coding-challenge-content");root.replaceChildren();
 sprintText(root,"Actual Python execution replay","sprint-eyebrow");sprintText(root,"Edit a small synthetic program, run it once, then inspect real call, line, return and exception events. Line snapshots show state before execution. Replay is not a live suspended debugger. Do not enter private data.");
 if(prediction)sprintText(root,prediction);
 const editor=sprintEl("textarea");editor.id="debug-trace-source";editor.rows=8;editor.maxLength=4000;editor.spellcheck=false;editor.className="sprint-code";editor.value=initialSource;editor.setAttribute("aria-label","Python program to trace");const editDetails=sprintEl("details");editDetails.open=true;editDetails.append(sprintEl("summary","Edit source and rerun"),editor);root.append(editDetails);
 const pane=sprintEl("section",undefined,"sprint-panel");pane.id="debug-trace-frames";pane.hidden=true;root.append(pane);
 let captured=null,source="",index=0,referenceTextOpen=false,showingFinal=false;
 function draw(){
  pane.replaceChildren();pane.hidden=false;const f=showingFinal?captured.final:captured.frames[index];
  if(captured.error)sprintText(pane,"Execution error: "+captured.error);
  if(captured.truncated&&!showingFinal)sprintText(pane,"Only the first part of this run fits in the replay. Use Final state to see what the program actually leaves behind.","muted");
  if(!f){sprintText(pane,"No executed source lines. Check syntax or output above.");return;}
  const label=sprintEl("p",showingFinal?"Final module state · after execution (not a replay event)":"Event "+(index+1)+" / "+captured.frames.length+" · "+f.event+" · "+f.function+" · stack depth "+f.depth);label.id="debug-trace-event";pane.append(label);
  const buttons=sprintEl("div",undefined,"sprint-actions");
  if(showingFinal){
   buttons.append(sprintButton("Back to captured event",()=>{showingFinal=false;draw();pane.querySelector("#debug-trace-event").focus();}));
  }else{
   for(const [name,next] of [["First event",0],["Previous event",Math.max(0,index-1)],["Next event",Math.min(captured.frames.length-1,index+1)],["Last event",captured.frames.length-1]]){
    const b=sprintButton(name,()=>{index=next;draw();const choices=[...pane.querySelectorAll(".sprint-actions button")];(choices.find(x=>x.textContent===name&&!x.disabled)??choices.find(x=>!x.disabled))?.focus();});b.disabled=next===index;buttons.append(b);
   }
   if(captured.final)buttons.append(sprintButton("Final state (jump)",()=>{showingFinal=true;draw();pane.querySelector("#debug-trace-event").focus();}));
  }
  label.tabIndex=-1;pane.append(buttons);
  if(showingFinal)sprintText(pane,"Events between the captured prefix and this actual post-run state are omitted. No source line is active.","muted");
  const code=sprintEl("div",undefined,"foundation-code sprint-code");code.style.cssText="max-height:min(32vh,230px);overflow-y:auto";code.tabIndex=0;code.setAttribute("aria-label","Source code");
  source.split("\n").forEach((line,i)=>{const row=sprintEl("div",undefined,"foundation-line"+(i+1===f.line?" active":""));row.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(row);});
  if(!showingFinal){pane.append(code);const active=code.querySelector(".active");if(active)code.scrollTop=Math.max(0,active.getBoundingClientRect().top-code.getBoundingClientRect().top-code.clientHeight/3);}
  if(f.stack?.length){
   const call=sprintEl("details");call.id="debug-trace-stack";call.open=f.depth>0;call.append(sprintEl("summary","Actual call stack · "+f.stack.length+" captured frame(s)"));
   const stackHolder=sprintEl("div",undefined,"vw-canvas");call.append(stackHolder);
   const describe=f.stack.map((frame,i)=>frame.function+" · line "+frame.line+(i===f.stack.length-1?" · active":"")+": "+Object.entries(frame.locals).map(([k,v])=>k+" = "+v).join(", ")).join("; ");
   const svg=visualCanvas(stackHolder,"Actual call stack, oldest captured caller first. "+describe,Math.max(84,68*f.stack.length+16));
   const short=x=>String(x).length>34?String(x).slice(0,33)+"…":String(x);
   for(const [i,frame] of f.stack.entries()){
    const x=12+12*i,y=8+68*i,w=336-12*i,active=i===f.stack.length-1;
    if(i>0)visualLine(svg,36+12*(i-1),y-14,36+12*i,y,true);
    visualBox(svg,x,y,w,54,short(frame.function+" · line "+frame.line+(active?" · active":"")),short(Object.entries(frame.locals).map(([k,v])=>k+" = "+v).join(", ")||"No captured names"),active);
   }
   const full=sprintEl("details");full.append(sprintEl("summary","Read full captured frames"));for(const part of describe.split("; "))sprintText(full,part);call.append(full);
   if(f.depth+1>f.stack.length)sprintText(call,"Older caller frames omitted by the capture limit.","muted");
   sprintText(call,"Actual Python frames recorded at this event, oldest captured caller first. These are bounded snapshots, not object lifetime measurements.","muted");pane.append(call);
  }
  const locals=sprintEl("div");locals.id="debug-trace-locals";locals.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,138px),1fr));gap:6px";for(const [name,value] of Object.entries(f.locals)){const row=sprintEl("div",undefined,"sprint-word");row.style.cssText="display:grid;gap:3px;min-width:0;overflow-wrap:anywhere;padding:5px 7px";row.append(sprintEl("strong",name),sprintEl("code",value));locals.append(row);}if(!Object.keys(f.locals).length)sprintText(locals,"No local names captured.");pane.append(locals);
  if(f.refs){
   const [names,nodes,limited]=f.refs, diagram=sprintEl("section",undefined,"sprint-panel");diagram.id="debug-trace-references";diagram.style.overflowWrap="anywhere";
   sprintText(diagram,"Follow the references","sprint-eyebrow");
   sprintText(diagram,"Arrows point to the same object when the labels match. Labels are not memory addresses. This view is not for measuring object lifetime.","muted");
   const ref=x=>typeof x==="number"?"Object "+x:x;
   // This diagram renders the captured reference IDs, not a simulated heap.
   const entries=Object.entries(nodes), bindings=Object.entries(names), pos={};
   const clip=(x,n=18)=>String(x).length>n?String(x).slice(0,n-1)+"…":String(x);
   const summary=bindings.map(([name,target])=>name+" → "+ref(target)).concat(entries.map(([id,[type,edges]])=>"Object "+id+" "+type+": "+edges.map(([key,target])=>key+" → "+ref(target)).join(", "))).join("; ");
   const visual=sprintEl("div",undefined,"vw-canvas");diagram.append(visual);
   const svg=visualCanvas(visual,"Captured Python reference graph. "+summary,Math.max(85,entries.reduce((sum,[, [,edges]])=>sum+Math.max(60,38+edges.length*16),24)));
   let y=18;
   for(const [id,[type,edges]] of entries){const height=Math.max(48,28+16*edges.length);pos[id]={y,h:height};y+=Math.max(60,38+edges.length*16);}
   for(const [id,[type,edges]] of entries){
    const p=pos[id];for(const [i,[key,target]] of edges.entries())if(typeof target==="number"&&pos[target]){
     const next=pos[target],start=p.y+27+i*16,finish=next.y+15,lane=310+(Number(id)%5)*8;
     svg.append(visualSVG("path",{d:"M 289 "+start+" H "+lane+" V "+finish+" H 293",class:"vw-wire",fill:"none"}));
     svg.append(visualSVG("polygon",{points:"289,"+finish+" 296,"+(finish-4)+" 296,"+(finish+4),class:"vw-arrow"}));
    }
   }
   for(const [id,[type,edges]] of entries){
    const p=pos[id];svg.append(visualSVG("rect",{x:118,y:p.y,width:171,height:p.h,rx:8,class:"vw-node"}));
    visualText(svg,203,p.y+16,"Object "+id+" · "+type,"vw-label");
    edges.forEach(([key,target],i)=>visualText(svg,203,p.y+30+i*16,clip("["+key+"] → "+ref(target),25),"vw-code"));
    const aliases=bindings.filter(([,target])=>String(target)===id).map(([name])=>name);
    if(aliases.length){visualBox(svg,5,p.y,94,Math.max(36,p.h),clip(aliases[0],14),aliases.length>1?clip(aliases.slice(1).join(", "),14):undefined,true);visualLine(svg,99,p.y+16,118,p.y+16);}
   }
   const unexpanded=bindings.filter(([,target])=>typeof target==="string");
   if(unexpanded.length)sprintText(diagram,"Not expanded in this snapshot: "+unexpanded.map(([name,value])=>name+" → "+value).join("; "),"muted");
   const details=sprintEl("details");details.open=referenceTextOpen;details.addEventListener("toggle",()=>referenceTextOpen=details.open);details.append(sprintEl("summary","Read all captured names and objects as text"));
   const list=sprintEl("ul");for(const [name,target] of bindings)list.append(sprintEl("li",name+" → "+ref(target)));details.append(list);
   for(const [id,[type,edges]] of entries){
    const card=sprintEl("div",undefined,"sprint-word");card.dataset.traceObject=id;card.append(sprintEl("strong","Object "+id+" · "+type));
    const items=sprintEl("ul");for(const [key,target] of edges)items.append(sprintEl("li","["+key+"] → "+ref(target)));
    if(edges.length)card.append(items);else sprintText(card,"No entries.");
    details.append(card);
   }
   diagram.append(details);
   if(limited)sprintText(diagram,"Some containers or entries are omitted to keep this view small.","muted");
   pane.append(diagram);
  }
  if(f.detail)sprintText(pane,(f.event==="final"?"":f.event==="return"?"Returned: ":"Exception: ")+f.detail);
  if(showingFinal){const sourceDetails=sprintEl("details");sourceDetails.append(sprintEl("summary","Review original source"),code);pane.append(sourceDetails);}

 }
 let editedSinceRun=false;
 editor.oninput=()=>{pane.hidden=true;captured=null;editedSinceRun=true;onSourceChange?.(editor.value);};
 mountLocalPythonLab(root,editor,{id:"checkout-script"},{formatOutput:pythonTraceConsole,transform:code=>{editedSinceRun=false;source=code;pane.hidden=true;return pythonTraceScript(code,{references,stack});},onResult:(text,kind)=>{if(kind!=="done"||editedSinceRun)return;try{captured=parsePythonTrace(text);index=0;showingFinal=false;editDetails.open=false;draw();}catch(e){pane.hidden=false;pane.replaceChildren(sprintEl("p",e.message));}}});
 if(onReturn)root.append(sprintButton("Return to my project draft",onReturn));
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}
