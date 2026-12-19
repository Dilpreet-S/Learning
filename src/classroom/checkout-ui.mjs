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
 if(discover){if(goal)checkoutContractPanel(p,v);else checkoutExecutionPanel(p,v);sprintText(p,goal?"Predict the bill before you calculate. A rule is only useful if it answers the requested question.":"Predict which line appears first. print() displays a value; the expression inside it is evaluated first.","vw-short");next=sprintButton("See how it works →",()=>{d.trace=0;sprintMove(1);},"primary");p.append(next);}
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
 root.append(sprintButton("Record and replay actual Python events",()=>openPythonTraceLab(editor.value)));
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}

function checkoutContractPanel(root,v){
 const panel=sprintEl("section",undefined,"sprint-panel");root.append(panel);
 panel.append(sprintEl("h3","What must always be true?"));
 sprintText(panel,"The first bill assumed one of each item. A real rule must handle zero, one or several units. Price is cents per item; quantity is a count. The output is cents, before fees.");
 if(!Number.isInteger(v.contractQuantity)||v.contractQuantity<0||v.contractQuantity>5)v.contractQuantity=2;
 if(![0,125,250].includes(v.contractPrice))v.contractPrice=250;
 const controls=sprintEl("div",undefined,"sprint-actions"),canvas=sprintEl("div",undefined,"vw-canvas"),result=sprintEl("p","","foundation-output");result.id="checkout-contract-result";result.setAttribute("role","status");
 const price=sprintEl("select");price.setAttribute("aria-label","Price per item for contract");for(const n of [0,125,250]){const opt=sprintEl("option",n+" cents");opt.value=String(n);price.append(opt);}price.value=String(v.contractPrice);
 const quantity=sprintEl("input");quantity.type="range";quantity.min="0";quantity.max="5";quantity.step="1";quantity.value=String(v.contractQuantity);quantity.setAttribute("aria-label","Quantity for contract");
 const label=sprintEl("label","Quantity");label.append(quantity);const pl=sprintEl("label","Unit price");pl.append(price);controls.append(pl,label);panel.append(controls,canvas,result);
 function draw(){
  const m=checkoutContract(v.contractPrice,v.contractQuantity);
  canvas.replaceChildren();const svg=visualCanvas(canvas,"Quantity of identical items at selected unit price",160);
  if(m.quantity===0)visualText(svg,180,57,"Empty basket: no units");
  for(let i=0;i<m.quantity;i++){const x=20+i*65;svg.append(visualSVG("rect",{x,y:12,width:52,height:55,rx:6,class:"vw-node vw-active"}));visualText(svg,x+26,35,"item "+(i+1));visualText(svg,x+26,54,m.price,"vw-code");}
  visualLine(svg,180,73,180,92,true);visualBox(svg,72,92,216,55,"quantity × unit price",m.quantity+" × "+m.price+" = "+m.total,true);
  result.textContent=m.quantity+" items × "+m.price+" cents/item = "+m.total+" cents";
 }
 price.onchange=()=>{v.contractPrice=Number(price.value);sprintPersist();draw();};quantity.oninput=()=>{v.contractQuantity=Number(quantity.value);sprintPersist();draw();};
 sprintText(panel,"Predict: if quantity is zero or the item is free, should the total be zero? Test both boundaries before continuing.");
 panel.append(sprintButton("Run this rule in Python",()=>openCheckoutScriptLab(checkoutContract(v.contractPrice,v.contractQuantity).code)));draw();
}
function checkoutExecutionPanel(root,v){
 const panel=sprintEl("section",undefined,"sprint-panel");root.append(panel);panel.append(sprintEl("h3","A value is not a console message"));
 sprintText(panel,"An expression computes a value. A statement is an instruction. In a Python script, a bare expression does not automatically display its value; print explicitly sends text to the console.");
 const row=sprintEl("div",undefined,"sprint-actions"),code=sprintEl("pre","","sprint-code"),output=sprintEl("p","","foundation-output");output.id="checkout-expression-result";output.setAttribute("role","status");
 function draw(){const m=checkoutExpressionExample(v.showExpression!==false);code.textContent=m.code;output.textContent=m.output?"Console: "+m.output:"Console: empty (expression value is 5)";}
 row.append(sprintButton("Expression only",()=>{v.showExpression=false;sprintPersist();draw();}),sprintButton("Print the value",()=>{v.showExpression=true;sprintPersist();draw();}));
 panel.append(row,code,output,sprintButton("Compare in real Python",()=>openCheckoutScriptLab("# A script discards an unused expression\n2 + 3\nprint(2 + 3)\n")));draw();
 const mechanism=sprintEl("section",undefined,"sprint-panel");root.append(mechanism);mechanism.append(sprintEl("h3","What runs the instruction?"));
 sprintText(mechanism,"Source code is text. CPython compiles it into bytecode for its interpreter. The operating system runs the Python process; the CPU executes machine instructions belonging to the interpreter and other native code.");
 const canvas=sprintEl("div",undefined,"vw-canvas");mechanism.append(canvas);const svg=visualCanvas(canvas,"Conceptual layers, not an exact machine instruction mapping",200);
 visualBox(svg,20,5,320,40,"Source","print(2 + 3)",true);visualLine(svg,180,45,180,56,true);visualBox(svg,20,56,320,40,"CPython compiler","bytecode",true);visualLine(svg,180,96,180,107,true);visualBox(svg,20,107,320,40,"Interpreter in a process","executes bytecode",true);visualLine(svg,180,147,180,158,true);visualBox(svg,20,158,320,40,"CPU / memory","native instructions and data",true);
 sprintText(mechanism,"Python defines behavior; CPython is one implementation. Bytecode can differ by version and optimizations can fold constant expressions. The diagram is an abstraction, not a hardware trace.");
 mechanism.append(sprintButton("Inspect actual CPython bytecode",()=>openCheckoutScriptLab("import dis\n# Compile source without running it.\ncode = compile('print(2 + 3)', '<receipt>', 'exec')\ndis.dis(code)\n# Now execute it.\nexec(code)")));
}
