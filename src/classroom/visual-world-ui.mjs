// Interactive, offline illustrations. Original implementation inspired by step-based
// simulators (see research/VISUAL_LEARNING.md). All displayed state is computed.
const visualSVGNS="http://www.w3.org/2000/svg";
function visualSVG(tag,attrs={},text){const el=document.createElementNS(visualSVGNS,tag);for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));if(text!==undefined)el.textContent=text;return el;}
function visualCanvas(root,label,height=272){const svg=visualSVG("svg",{viewBox:"0 0 360 "+height,role:"img","aria-label":label,class:"visual-world-svg"});root.append(svg);return svg;}
function visualBox(svg,x,y,w,h,title,value,active=false){svg.append(visualSVG("rect",{x,y,width:w,height:h,rx:10,class:"vw-node"+(active?" vw-active":"")}));svg.append(visualSVG("text",{x:x+w/2,y:y+16,"text-anchor":"middle",class:"vw-label"},title));if(value!==undefined)svg.append(visualSVG("text",{x:x+w/2,y:y+h-11,"text-anchor":"middle",class:"vw-value"+(String(value).length>15?" vw-small":"")},String(value)));}
function visualText(svg,x,y,value,cls="vw-label"){svg.append(visualSVG("text",{x,y,"text-anchor":"middle",class:cls},String(value)));}
function visualLine(svg,x1,y1,x2,y2,active=false){svg.append(visualSVG("path",{d:"M "+x1+" "+y1+" L "+x2+" "+y2,class:"vw-wire"+(active?" vw-live":"")}));const angle=Math.atan2(y2-y1,x2-x1);const p=(dx,dy)=>[x2+dx*Math.cos(angle)-dy*Math.sin(angle),y2+dx*Math.sin(angle)+dy*Math.cos(angle)].join(",");svg.append(visualSVG("polygon",{points:[p(0,0),p(-7,-4),p(-7,4)].join(" "),class:active?"vw-arrow vw-lit":"vw-arrow"}));if(active){const dot=visualSVG("circle",{cx:x2,cy:y2,r:3.5,class:"vw-packet"});if(!matchMedia("(prefers-reduced-motion: reduce)").matches)dot.append(visualSVG("animateMotion",{path:"M "+(x1-x2)+" "+(y1-y2)+" L 0 0",dur:".48s",fill:"freeze"}));svg.append(dot);}}
function visualTokens(svg,x,y,n){for(let i=0;i<n;i++)svg.append(visualSVG("rect",{x:x+(i%5)*11,y:y+Math.floor(i/5)*11,width:8,height:8,rx:2,class:"vw-token"}));}
function visualByte(svg,x,y,n){visualBits(n).forEach((bit,i)=>{svg.append(visualSVG("rect",{x:x+16*i,y,width:14,height:20,rx:3,class:bit?"vw-bit on":"vw-bit"}));visualText(svg,x+7+16*i,y+14,bit,"vw-bit-label");});}
function visualState(d){const v=d.visual??={a:8,b:5,operation:"sum",cpu:0,byte:8};if(!Number.isInteger(v.a)||v.a<0||v.a>9)v.a=8;if(!Number.isInteger(v.b)||v.b<0||v.b>9)v.b=5;if(!Number.isInteger(v.cpu)||v.cpu<0||v.cpu>15)v.cpu=0;if(!Number.isInteger(v.byte)||v.byte<0||v.byte>255)v.byte=8;return v;}
function visualInputsUI(root,v,draw){
 const row=sprintEl("div",undefined,"vw-inputs");
 for(const [key,label] of [["a","Morning"],["b","Afternoon"]]){
 const group=sprintEl("div",undefined,"vw-input");const l=sprintEl("span",label);const value=sprintEl("output",String(v[key]));value.setAttribute("aria-live","polite");
 const change=delta=>{v[key]=Math.max(0,Math.min(9,v[key]+delta));v.cpu=0;value.textContent=v[key];minus.disabled=v[key]===0;plus.disabled=v[key]===9;sprintPersist();draw();};
 const minus=sprintButton("−",()=>change(-1)),plus=sprintButton("+",()=>change(1));minus.setAttribute("aria-label","Decrease "+label);plus.setAttribute("aria-label","Increase "+label);minus.disabled=v[key]===0;plus.disabled=v[key]===9;group.append(l,minus,value,plus);row.append(group);}
 root.append(row);
}
function visualComputation(root,v,frame){
 const output=visualCompute(v.a,v.b,v.operation),average=v.operation==="average";
 const svg=visualCanvas(root,"Two batches feed a rule and produce "+(frame===0?"no result yet":output),248);
 visualBox(svg,18,8,144,72,"Morning",v.a,frame===0);visualBox(svg,198,8,144,72,"Afternoon",v.b,frame===0);
 visualTokens(svg,32,31,v.a);visualTokens(svg,212,31,v.b);
 visualLine(svg,90,80,90,101,frame===1);visualLine(svg,270,80,270,101,frame===1);
 visualLine(svg,90,101,180,118,frame===1);visualLine(svg,270,101,180,118,frame===1);
 visualBox(svg,111,119,138,54,average?"AVERAGE RULE":"ADD RULE",average?"("+v.a+" + "+v.b+") ÷ 2":v.a+" + "+v.b,frame===1);
 visualLine(svg,180,173,180,193,frame===2);
 visualBox(svg,111,193,138,48,"Output",frame===0?"—":frame===1?output:output+(average?" / batch":" records"),frame===2);
}
function visualExec(root,v,frame){
 const s=visualPython(v.a,v.b,frame);
 const svg=visualCanvas(root,"Python statement "+(s.active+1)+" is active; displayed output "+(s.output.join(", ")||"empty"),270);
 visualText(svg,86,15,"PYTHON SOURCE","vw-title");visualText(svg,268,15,"INTERPRETER MODEL","vw-title");
 s.code.forEach((line,i)=>{svg.append(visualSVG("rect",{x:9,y:25+i*44,width:153,height:37,rx:6,class:"vw-node"+(s.active===i?" vw-active":"")}));visualText(svg,85,48+i*44,(i+1)+"  "+line,"vw-code");});
 visualLine(svg,162,44+s.active*44,194,62,true);
 visualBox(svg,195,25,155,66,"Evaluate",s.expression,frame===0);
 visualLine(svg,272,91,272,113,frame!==0);
 visualBox(svg,195,114,155,61,"Value",s.value===null?"—":s.value,frame!==0);
 visualLine(svg,272,175,272,194,frame!==0);
 svg.append(visualSVG("rect",{x:9,y:195,width:341,height:68,rx:8,class:"vw-terminal"}));
 visualText(svg,54,213,"OUTPUT","vw-label");s.output.forEach((value,i)=>{svg.append(visualSVG("text",{x:24,y:233+i*18,class:"vw-terminal-text"},String(value)));});
 if(!s.output.length)visualText(svg,180,239,"Waiting for print()","vw-label");
}
function visualTypes(root,v,frame){
 const s=visualRepresentation(v.a,v.b,frame),text=s.kind==="text";
 const svg=visualCanvas(root,"Two "+s.kind+" values; "+s.operation+" produces "+s.output,266);
 visualBox(svg,10,8,162,60,text?"String":"Integer",text?"'"+v.a+"'":v.a,true);visualBox(svg,188,8,162,60,text?"String":"Integer",text?"'"+v.b+"'":v.b,true);
 visualByte(svg,28,75,s.bytes[0]);visualByte(svg,206,75,s.bytes[1]);
 visualLine(svg,91,100,91,117,true);visualLine(svg,269,100,269,117,true);visualLine(svg,91,117,180,130,true);visualLine(svg,269,117,180,130,true);
 visualBox(svg,91,132,178,57,frame===2?"CONVERT → ADD":text?"JOIN TEXT":"ADD NUMBERS",frame===2?"int('"+v.a+"') + int('"+v.b+"')":text?"'"+v.a+"' + '"+v.b+"'":v.a+" + "+v.b,true);
 visualLine(svg,180,189,180,211,true);visualBox(svg,91,212,178,48,"Result",text?"'"+s.output+"'":s.output,true);
}
function visualCPUScene(root,v){
 const s=visualCPU(v.a,v.b,v.cpu);const svg=visualCanvas(root,"Toy CPU "+s.phase+"; accumulator "+s.acc+"; output "+(s.output??"empty"),286);
 visualText(svg,80,15,"PROGRAM MEMORY","vw-title");visualText(svg,260,15,"CPU","vw-title");
 s.program.forEach((line,i)=>{svg.append(visualSVG("rect",{x:10,y:23+i*32,width:144,height:29,rx:5,class:"vw-node"+(s.active===i?" vw-active":"")}));visualText(svg,82,42+i*32,i+"  "+line,"vw-code");});
 visualLine(svg,154,37+32*(s.active??0),190,56,s.phase==="Fetch");
 visualBox(svg,190,23,160,59,"Control · program counter",s.pc,s.phase==="Fetch"||s.phase==="Decode");
 visualLine(svg,270,82,270,103,s.phase==="Execute");
 visualBox(svg,190,104,160,67,"ALU + accumulator",s.acc,s.phase==="Execute");
 visualText(svg,80,198,"DATA RAM (MEMORY)","vw-title");
 s.ram.forEach((val,i)=>visualBox(svg,10+i*49,205,45,57,"["+i+"]",val,s.active===i&&s.phase==="Execute"||i===2&&s.active===2&&s.phase==="Execute"));
 visualLine(svg,155,232,190,137,s.phase==="Execute"&&s.active!==null&&s.active<3);
 visualLine(svg,270,171,270,205,s.active===3&&s.phase==="Execute");
 visualBox(svg,190,205,160,57,"Output",s.output??"—",s.output!==null);
 return s;
}
function visualCPUWidget(root,v,d){
 const details=sprintEl("details",undefined,"vw-deeper");details.open=!!d.hardwareOpen;details.append(sprintEl("summary","Peek inside a computer · CPU, memory and instructions"));root.append(details);
 details.ontoggle=()=>{d.hardwareOpen=details.open;sprintPersist();};
 const label=sprintEl("p","Toy CPU · the Python interpreter itself runs machine instructions. Step through a tiny example of how a CPU reads instructions and changes memory.","muted");details.append(label);
 const canvas=sprintEl("div"),status=sprintEl("p",undefined,"vw-caption"),buttons=sprintEl("div",undefined,"sprint-actions");details.append(canvas,status,buttons);
 const draw=()=>{canvas.replaceChildren();const s=visualCPUScene(canvas,v);status.textContent=s.halted?"Halted · result stays in memory.":s.phase==="Ready"?"Ready · two inputs in memory.":s.phase+" · "+s.program[s.active]+(s.phase==="Fetch"?" · read instruction":s.phase==="Decode"?" · identify operation":" · update state");back.disabled=v.cpu===0;next.disabled=v.cpu>=15;};
 const back=sprintButton("← CPU step",()=>{v.cpu--;sprintPersist();draw();}),next=sprintButton("CPU step →",()=>{v.cpu++;sprintPersist();draw();},"primary"),reset=sprintButton("Reset CPU",()=>{v.cpu=0;sprintPersist();draw();});
 buttons.append(back,next,reset);draw();return draw;
}
function visualBitWidget(root,v,d){
 const details=sprintEl("details",undefined,"vw-deeper");details.open=!!d.bitsOpen;details.append(sprintEl("summary","Explore the bits · switch them on and off"));root.append(details);
 details.ontoggle=()=>{d.bitsOpen=details.open;sprintPersist();};
 sprintText(details,"A byte has eight bits. Switch a bit on to add its place value.","muted");
 const bits=sprintEl("div",undefined,"vw-switches"),result=sprintEl("p",undefined,"vw-caption");details.append(bits,result);
 const btns=visualBits(v.byte).map((_,i)=>{const b=sprintButton("",()=>{v.byte^=1<<(7-i);sprintPersist();draw();});bits.append(b);return b;});
 function draw(){visualBits(v.byte).forEach((bit,i)=>{const place=1<<(7-i),b=btns[i];b.replaceChildren(sprintEl("small",String(place)),sprintEl("strong",String(bit)));b.setAttribute("aria-label","Bit "+place+": "+bit);b.setAttribute("aria-pressed",String(!!bit));});const char=v.byte>=32&&v.byte<=126?" · ASCII character: "+JSON.stringify(String.fromCharCode(v.byte)):"";result.textContent="Unsigned byte: "+v.byte+char;}
 details.append(sprintButton("Reset to 8",()=>{v.byte=8;sprintPersist();draw();}));draw();
 sprintText(details,"These are illustrative unsigned bytes and ASCII digit codes, not Python object memory layouts.","muted");
}
// Shared discrete trace player; no autoplay, no elapsed-time claims.
function visualTracePlayer(root,d,frameCount,onFrame){
 const row=sprintEl("div",undefined,"vw-player"),controls=sprintEl("div",undefined,"vw-player-controls");
 const label=sprintEl("label","Trace position");label.htmlFor="vw-trace-position";
 const seek=document.createElement("input");seek.id="vw-trace-position";seek.type="range";seek.min="0";seek.max=String(frameCount-1);seek.step="1";seek.value=String(d.trace);
 const counter=sprintEl("output");counter.setAttribute("aria-live","polite");
 const speed=document.createElement("select");speed.setAttribute("aria-label","Playback speed");
 for(const [value,name] of [["0.5","0.5×"],["1","1×"],["2","2×"]]){const option=sprintEl("option",name);option.value=value;speed.append(option);}
 speed.value=["0.5","1","2"].includes(d.playSpeed)?d.playSpeed:"1";
 let timer=null;
 function halt(){if(timer!==null)clearInterval(timer);timer=null;play.textContent="Play";play.setAttribute("aria-label","Play trace");}
 function setFrame(index){d.trace=Math.max(0,Math.min(frameCount-1,index));sprintPersist();seek.value=String(d.trace);counter.textContent=(d.trace+1)+" / "+frameCount;prev.disabled=d.trace===0;next.disabled=d.trace===frameCount-1;onFrame(d.trace);if(d.trace===frameCount-1)halt();}
 function start(){if(d.trace===frameCount-1)setFrame(0);play.textContent="Pause";play.setAttribute("aria-label","Pause trace");timer=setInterval(()=>{if(!row.isConnected||root.closest("[hidden]")||sprintSession!==d){halt();return;}setFrame(d.trace+1);},Math.round(1600/Number(speed.value)));}
 const play=sprintButton("Play",()=>timer===null?start():halt());play.setAttribute("aria-label","Play trace");
 const prev=sprintButton("←",()=>{halt();setFrame(d.trace-1);});prev.setAttribute("aria-label","Previous trace frame");
 const next=sprintButton("→",()=>{halt();setFrame(d.trace+1);});next.setAttribute("aria-label","Next trace frame");
 const reset=sprintButton("Replay",()=>{halt();setFrame(0);});reset.setAttribute("aria-label","Reset trace");
 seek.oninput=()=>{halt();setFrame(Number(seek.value));};
 speed.onchange=()=>{d.playSpeed=speed.value;sprintPersist();if(timer!==null){halt();start();}};
 controls.append(play,prev,next,reset,speed);row.append(controls,label,seek,counter);root.append(row);
 // Initialize controls without duplicating the initial scene.
 counter.textContent=(d.trace+1)+" / "+frameCount;prev.disabled=d.trace===0;next.disabled=d.trace===frameCount-1;
 return {halt};
}

// The new foundation lessons use small computed object/state graphs, not a
// generic Python interpreter. Code and active state come from the same model.
function foundationDraw(root,id,n,variant,frameIndex){
 const m=foundationModel(id,n,variant),f=m.frames[frameIndex],nodes=f.nodes;
 const depths=new Map(nodes.map(node=>[node.name,0]));
 for(let i=0;i<nodes.length;i++)for(const [from,to] of f.links)depths.set(to,Math.max(depths.get(to)??0,(depths.get(from)??0)+1));
 if(!f.links.length&&nodes.length>2)nodes.forEach((node,i)=>depths.set(node.name,Math.floor(i/2)));
 const layers=[...new Set(depths.values())].sort((a,b)=>a-b),positions=new Map();
 for(const [i,depth] of layers.entries()){const group=nodes.filter(node=>depths.get(node.name)===depth),w=Math.min(250,(340-8*(group.length-1))/group.length);group.forEach((node,j)=>positions.set(node.name,{x:(360-group.length*w-(group.length-1)*8)/2+j*(w+8),y:8+i*91,w,h:68}));}
 const height=layers.length*91+4;
 const svg=visualCanvas(root,f.label+": "+nodes.map(x=>x.name+" "+(Array.isArray(x.value)?x.value.join(", "):x.value)).join("; "),height);
 for(const [from,to] of f.links){const a=positions.get(from),b=positions.get(to);if(a&&b)visualLine(svg,a.x+a.w/2,a.y+a.h,b.x+b.w/2,b.y,true);}
 for(const node of nodes){const p=positions.get(node.name),isArray=Array.isArray(node.value);
  visualBox(svg,p.x,p.y,p.w,p.h,node.name,isArray?undefined:node.value,node.active);
  if(isArray){const values=node.value,perRow=Math.max(1,Math.floor((p.w-10)/22)),size=Math.min(22,(p.w-10)/Math.min(Math.max(values.length,1),perRow));
   if(!values.length)visualText(svg,p.x+p.w/2,p.y+45,"empty");
   values.forEach((val,i)=>{const col=i%perRow,row=Math.floor(i/perRow),x=p.x+5+col*size,y=p.y+22+row*20;const selected=node.kind==="array:"+i;svg.append(visualSVG("rect",{x,y,width:size-2,height:18,rx:3,class:"vw-node"+(selected?" vw-active":"")}));visualText(svg,x+(size-2)/2,y+13,val,"vw-code");if(selected)visualText(svg,x+(size-2)/2,y+29,""+i,"vw-label");});
  }
 }
 return f;
}
function foundationExplainVisual(root,s,d){
 const v=d.foundationVisual??{n:8,variant:0};foundationDraw(root,s.id,v.n??8,v.variant??0,2);
}
function foundationWorld(root,s,d,discover){
 const u=foundationUnit(s.id),v=d.foundationVisual??={n:8,variant:0};
 if(!Number.isInteger(v.n)||v.n<0||v.n>9)v.n=8;if(v.variant!==1)v.variant=0;
 let frame=discover?0:d.trace;
 const p=sprintPanel(root,discover?u.question:"Trace the mechanism");
 if(discover){const story=sprintEl("div",undefined,"chapter-story");sprintText(story,u.context);p.append(story);}
 const world=sprintEl("div",undefined,"visual-world"),controls=sprintEl("div",undefined,"vw-controls-panel"),scene=sprintEl("div",undefined,"vw-scene-panel");world.append(controls,scene);p.append(world);
 const input=sprintEl("input");input.type="range";input.min="0";input.max="9";input.step="1";input.value=String(v.n);input.id="foundation-input";input.setAttribute("aria-label","Example input");
 const label=sprintEl("label","Example input: "+v.n);label.htmlFor=input.id;controls.append(label,input);
 const code=sprintEl("div",undefined,"foundation-code sprint-code");controls.append(code);
 const heading=sprintEl("p",undefined,"sprint-eyebrow"),canvas=sprintEl("div",undefined,"vw-canvas"),caption=sprintEl("p",undefined,"vw-caption"),output=sprintEl("p",undefined,"foundation-output");scene.append(heading,canvas,caption,output);
 const draw=()=>{const m=foundationModel(u.id,v.n,v.variant),f=m.frames[frame];label.textContent="Example input: "+v.n;heading.textContent=(frame+1)+" / "+m.frames.length+" · "+f.label;code.replaceChildren();
 m.code.split("\n").forEach((line,i)=>{const lineEl=sprintEl("div",undefined,"foundation-line"+(i===f.line?" active":""));lineEl.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(lineEl);});
 canvas.replaceChildren();foundationDraw(canvas,u.id,v.n,v.variant,frame);caption.textContent=f.caption;output.textContent=f.output==="—"?"Output: not displayed yet":"Output of this example: "+f.output;
 if(next)next.textContent=frame===2?"Practice →":"Next frame →";if(prev)prev.disabled=frame===0;
 };
 let next=null,prev=null;
 input.oninput=()=>{v.n=Number(input.value);sprintPersist();draw();};
 if(u.variants){const row=sprintEl("div",undefined,"vw-mode");u.variants.forEach((name,i)=>{const b=sprintButton(name,()=>{v.variant=i;sprintPersist();[...row.children].forEach((x,j)=>x.setAttribute("aria-pressed",String(i===j)));draw();});b.setAttribute("aria-pressed",String(v.variant===i));row.append(b);});controls.append(row);}
 controls.append(sprintButton("Reset example",()=>{v.n=8;v.variant=0;input.value="8";sprintPersist();renderSprint();}));
 if(discover){sprintText(p,u.rule,"vw-short");p.append(sprintButton("See how it works →",()=>{d.trace=0;sprintMove(1);},"primary"));}
 else{const player=visualTracePlayer(scene,d,3,i=>{frame=i;draw();});const row=sprintEl("div",undefined,"sprint-actions");prev=sprintButton("← Previous frame",()=>{player.halt();d.trace--;sprintPersist();renderSprint();});next=sprintButton("Next frame →",()=>{player.halt();if(frame===2)sprintMove(2);else{d.trace++;sprintPersist();renderSprint();}},"primary");row.append(prev,next);p.append(row);}
 const detail=sprintEl("details",undefined,"vw-deeper");detail.append(sprintEl("summary","Why it works / edge case"));sprintText(detail,u.edge.question);sprintText(detail,u.edge.explanation);p.append(detail);sprintNav(root);draw();
}

function visualWorld(root,s,d,discover=false){
 if(typeof M2_SCENES!=="undefined"&&M2_SCENES[s.id]){m2World(root,s,d,discover);return;}
 if(typeof CHECKOUT_FOUNDATIONS!=="undefined"&&CHECKOUT_FOUNDATIONS[s.id]){localFoundationWorld(root,s,d,discover);return;}
 if(s.id==="representation-03"&&typeof localRepresentationWorld==="function"){localRepresentationWorld(root,s,d,discover);return;}
 if((s.id==="computation-01"||s.id==="execution-02")&&typeof localCheckoutWorld==="function"){localCheckoutWorld(root,s,d,discover);return;}
 if(s.id==="functions-11"&&typeof localFunctionsWorld==="function"){localFunctionsWorld(root,s,d,discover);return;}
 if(foundationUnit(s.id)){foundationWorld(root,s,d,discover);return;}
 const v=visualState(d),chapter=sprintChapterStep(s.id),mission=discover&&s.id==="computation-01";let frame=discover?2:d.trace;
 if(mission&&typeof d.missionRan!=="boolean")d.missionRan=false;
 const title=discover?{ "computation-01":"Give the machine a goal", "execution-02":"Turn our rule into a program", "representation-03":"Fix the lab report"}[s.id]:"Trace the mechanism";
 const p=sprintPanel(root,title),stage=sprintEl("div",undefined,"visual-world"),canvas=sprintEl("div",undefined,"vw-canvas"),caption=sprintEl("p",undefined,"vw-caption");
 const row=sprintEl("div",undefined,"sprint-actions"),inputPanel=sprintEl("div",undefined,"vw-controls-panel"),scene=sprintEl("div",undefined,"vw-scene-panel");inputPanel.append(sprintEl("h3","Inputs & controls"));stage.append(inputPanel,scene);
 if(discover){const story=sprintEl("div",undefined,"chapter-story");story.append(sprintEl("p",chapter.context));if(mission){const request=sprintEl("div",undefined,"chapter-request");request.append(sprintEl("small","HUMAN REQUEST"),sprintEl("strong","How many sample records did we process today?"));story.append(request);}p.append(story);}
 p.append(stage);
 const copy={"computation-01":["Input · collect the two batches.","Process · apply the chosen rule.","Output · report the result."],"execution-02":["Read the first Python statement.","Evaluate its expression, then print.","Execute the next line; output accumulates."],"representation-03":["Integers add numerically.","Quoted strings join as text.","Convert numeric text before adding."]}[s.id];
 let cpuDraw=()=>{},missionResult=null,continueButton=null,frameLabel=null,prev=null,traceNext=null,player=null;
 function draw(){canvas.replaceChildren();if(s.id==="computation-01")visualComputation(canvas,v,mission&&!d.missionRan?0:frame);else if(s.id==="execution-02")visualExec(canvas,v,frame);else visualTypes(canvas,v,discover?(v.operation==="text"?1:0):frame);if(s.id==="computation-01")caption.textContent=discover?"Try a calculation, then run the rule.":copy[frame];else if(s.id==="execution-02")caption.textContent=discover?"Change the inputs. The code and output update together.":copy[frame];else caption.textContent=discover?"Switch between numbers and quoted text.":copy[frame];cpuDraw();if(missionResult){missionResult.replaceChildren();missionResult.className="chapter-result";if(!d.missionRan){sprintText(missionResult,"The machine is waiting for your instruction.","muted");}else{const ok=v.operation==="sum";missionResult.classList.add(ok?"chapter-ok":"chapter-wrong");missionResult.append(sprintEl("strong",ok?"Goal met · "+(v.a+v.b)+" records":"Goal not met · "+visualCompute(v.a,v.b,"average")+" per shift"));sprintText(missionResult,ok?"You just designed a computation: inputs → rule → output.":"That is an average, not the total. The machine followed your rule, but the rule answered a different question.");}if(continueButton)continueButton.disabled=!d.missionRan||v.operation!=="sum";}}
 visualInputsUI(inputPanel,v,draw);
 if(s.id==="computation-01"||s.id==="representation-03"&&discover){
 if(mission)sprintText(inputPanel,"1. Choose a calculation","sprint-eyebrow");
 const modes=s.id==="computation-01"?[["sum","Total"],["average","Average"]]:[["sum","Numbers"],["text","Text"]];
 const toggle=sprintEl("div",undefined,"vw-mode");
 const refresh=()=>[...toggle.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(modes[i][0]===v.operation)));
 if(!modes.some(x=>x[0]===v.operation))v.operation="sum";
 modes.forEach(([key,label])=>toggle.append(sprintButton(label,()=>{v.operation=key;if(mission)d.missionRan=false;sprintPersist();refresh();draw();})));refresh();inputPanel.append(toggle);}
 if(!discover){frameLabel=sprintEl("p",(frame+1)+" / "+s.trace.length+" · "+s.trace[frame].label,"sprint-eyebrow");scene.append(frameLabel);}
 if(mission){inputPanel.append(sprintButton("2. Run the rule",()=>{d.missionRan=true;sprintPersist();draw();},"primary"));}
 scene.append(canvas,caption);if(mission){missionResult=sprintEl("div",undefined,"chapter-result");missionResult.setAttribute("role","status");scene.append(missionResult);}draw();
 if(s.id==="representation-03")sprintText(scene,"Illustrative 8-bit numbers / ASCII digits, not Python object layouts.","muted");
 const reset=sprintButton("Reset inputs",()=>{v.a=8;v.b=5;v.operation="sum";v.cpu=0;if(mission)d.missionRan=false;sprintPersist();renderSprint();},"vw-reset");inputPanel.append(reset);
 if(discover){const why={"computation-01":"A computer follows a rule; your goal determines which rule to choose.","execution-02":"Programs turn a rule into precise, executable instructions.","representation-03":"The type determines what an operation means."};sprintText(p,why[s.id],"vw-short");continueButton=sprintButton("See how it works →",()=>sprintMove(1),"primary");if(mission)continueButton.disabled=!d.missionRan||v.operation!=="sum";p.append(continueButton);if(s.id==="computation-01"||s.id==="execution-02")cpuDraw=visualCPUWidget(p,v,d);if(s.id==="representation-03")visualBitWidget(p,v,d);return;}
 player=visualTracePlayer(scene,d,s.trace.length,index=>{frame=index;frameLabel.textContent=(frame+1)+" / "+s.trace.length+" · "+s.trace[frame].label;if(prev)prev.disabled=frame===0;if(traceNext)traceNext.textContent=frame===s.trace.length-1?"Practice →":"Next frame →";draw();});
 prev=sprintButton("← Previous frame",()=>{player.halt();d.trace--;sprintPersist();renderSprint();});prev.disabled=frame===0;
 traceNext=sprintButton(frame===2?"Practice →":"Next frame →",()=>{player.halt();if(frame===2)sprintMove(2);else{d.trace++;sprintPersist();renderSprint();}},"primary");row.append(prev,traceNext);p.append(row);
 if(s.id==="computation-01"||s.id==="execution-02")cpuDraw=visualCPUWidget(p,v,d);
 if(s.id==="representation-03")visualBitWidget(p,v,d);
 const edge=sprintEl("details",undefined,"vw-deeper");edge.open=!!d.edge;edge.ontoggle=()=>{d.edge=edge.open;sprintPersist();};edge.append(sprintEl("summary","Why it breaks"));sprintText(edge,s.edge.question);sprintText(edge,s.edge.explanation);p.append(edge);sprintNav(root);
}
