// Local-only first two connected stops. Legacy question IDs and scoring remain intact.
function localCheckoutChapter(id){return CHECKOUT_CHAPTER.steps[id]??(typeof localFoundationChapter==='function'?localFoundationChapter(id):null);}
function localCheckoutWorld(root,s,d,discover){
 const goal=s.id==="computation-01",chapter=localCheckoutChapter(s.id);
 const v=d.checkoutVisual??={a:250,b:175,rule:"sum",ran:false};
 for(const [key,fallback] of [["a",250],["b",175]])if(!Number.isInteger(v[key])||v[key]<0||v[key]>999)v[key]=fallback;
 if(!["sum","average"].includes(v.rule))v.rule="sum";
 const count=goal?3:5;
 let step=discover?0:Math.max(0,Math.min(count-1,Number.isInteger(d.trace)?d.trace:0));if(!discover)d.trace=step;
 const p=sprintPanel(root,goal?"At the checkout":"Follow the instructions");
 if(discover){const story=sprintEl("div",undefined,"chapter-story");sprintText(story,chapter.context);p.append(story);}
 const world=sprintEl("div",undefined,"visual-world"),controls=sprintEl("div",undefined,"vw-controls-panel"),scene=sprintEl("div",undefined,"vw-scene-panel");world.append(controls,scene);p.append(world);
 const inputs=sprintEl("div",undefined,"checkout-inputs");
 const labels={a:"Bread (cents)",b:"Milk (cents)"};
 let player=null;
 for(const key of ["a","b"]){const l=sprintEl("label",labels[key]);const input=sprintEl("input");input.id="checkout-"+key;input.type="number";input.min="0";input.max="999";input.step="1";input.value=String(v[key]);l.htmlFor=input.id;input.onchange=()=>{const n=Number(input.value);if(Number.isInteger(n)&&n>=0&&n<=999&&input.value!=="")v[key]=n;input.value=String(v[key]);v.ran=false;player?.halt();sprintPersist();draw();};inputs.append(l,input);}
 controls.append(inputs);
 const code=sprintEl("div",undefined,"foundation-code sprint-code");
 const modes=sprintEl("div",undefined,"vw-mode");
 if(goal&&discover){
  sprintText(controls,"Which calculation answers the shopper's request?","muted");
  for(const [rule,label] of [["sum","Total cost"],["average","Average price"]])modes.append(sprintButton(label,()=>{v.rule=rule;v.ran=false;sprintPersist();draw();}));
  controls.append(modes,sprintButton("Calculate bill",()=>{v.ran=true;sprintPersist();draw();},"primary"));
 }else if(!goal)controls.append(code);
 const canvas=sprintEl("div",undefined,"vw-canvas"),caption=sprintEl("p",undefined,"vw-caption"),out=sprintEl("p",undefined,"foundation-output");out.id="checkout-output";out.setAttribute("role","status");scene.append(canvas,caption,out);
 let next=null;
 function draw(){
  canvas.replaceChildren();
  if(goal){
   const result=checkoutGoal(v.a,v.b,discover?v.rule:"sum"),ready=discover?v.ran:step>0,visible=discover?v.ran:step===2;
   [...modes.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===(v.rule==="sum"?0:1))));
   const svg=visualCanvas(canvas,"Bread and milk prices feed a calculation and receipt.",230);
   visualBox(svg,12,8,156,58,"Bread",v.a+" cents",step===0);visualBox(svg,192,8,156,58,"Milk",v.b+" cents",step===0);
   visualLine(svg,90,66,145,92,ready);visualLine(svg,270,66,215,92,ready);
   visualBox(svg,85,92,190,58,result.rule==="sum"?"Add prices":"Add, then divide by 2",ready?(result.rule==="sum"?v.a+" + "+v.b:"("+v.a+" + "+v.b+") / 2"):"Waiting",ready);
   visualLine(svg,180,150,180,174,visible);visualBox(svg,85,174,190,50,result.rule==="sum"?"Bill total":"Mean item price",visible?result.value+" cents":"Not reported",visible&&result.correct);
   caption.textContent=discover?(ready?(result.correct?"Both scanned prices belong in the bill.":"The average answers a different question, even when the arithmetic is correct."):"The shopper wants the total cost, not the typical item price."):["Read the item prices as inputs.","Add the prices using the requested rule.","Report the bill in cents."][step];
   out.textContent=visible?(result.correct?"Goal met · ":"Goal not met · ")+result.value+" cents":"No bill displayed yet";
   out.className="foundation-output"+(visible?(result.correct?" good":" bad"):"");
   if(next)next.disabled=!v.ran||!result.correct;
  }else{
   const m=checkoutTrace(v.a,v.b,step);code.replaceChildren();
   m.code.forEach((line,i)=>{const e=sprintEl("div",undefined,"foundation-line"+(m.line===i?" active":""));e.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(e);});
   const svg=visualCanvas(canvas,m.phase+": "+m.caption,230);
   visualBox(svg,18,8,324,53,"Active instruction",m.code[m.line],true);
   visualLine(svg,180,61,180,88,step===1||step===3);
   visualBox(svg,18,88,324,58,"Argument / expression",m.expression,step===1||step===3);
   visualLine(svg,180,146,180,174,step===2||step===4);
   visualBox(svg,18,174,324,50,"Console",m.output.length?m.output.join(" · "):"No output yet",step===2||step===4);
   caption.textContent=m.caption;out.textContent=m.output.length?"Console output: "+m.output.join(" then "):"Console output: not displayed yet";
  }
 }
 if(discover){sprintText(p,goal?"Predict the bill before you calculate. A rule is only useful if it answers the requested question.":"Predict which line appears first. print() displays a value; the expression inside it is evaluated first.","vw-short");next=sprintButton("See how it works →",()=>{d.trace=0;sprintMove(1);},"primary");p.append(next);}
 else{
  player=visualTracePlayer(scene,d,count,i=>{step=i;draw();});
  p.append(sprintButton("Practice →",()=>{player.halt();sprintMove(2);},"primary"));
  if(!goal)p.append(sprintButton("Try real Python",()=>{player.halt();openCheckoutScriptLab(checkoutTrace(v.a,v.b,0).code.join("\n"));}));
 }
 const details=sprintEl("details",undefined,"vw-deeper");details.append(sprintEl("summary",goal?"Check the contract":"What actually executes?"));
 sprintText(details,goal?"These are two item prices in integer cents, before taxes or fees. A free item can cost zero. An empty basket totals zero; an average of zero items is undefined.":"The diagram models language-level evaluation, not actual CPU or CPython bytecode. A script does not display a bare expression; print explicitly displays its argument.");
 p.append(details);sprintNav(root);draw();
}
function openCheckoutScriptLab(source=""){
 localPythonLabCleanup();const root=$("coding-challenge-content");root.replaceChildren();
 sprintText(root,"Script practice · no function wrapper","sprint-eyebrow");
 sprintText(root,"Try a Python script. Predict the console output first, then run it. This is formative practice, not automatic credit.");
 const editor=sprintEl("textarea");editor.id="checkout-script-editor";editor.rows=5;editor.maxLength=12000;editor.spellcheck=false;editor.className="sprint-code";editor.value=source;editor.setAttribute("aria-label","Python script");root.append(editor);
 mountLocalPythonLab(root,editor,{id:"checkout-script"});
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}
