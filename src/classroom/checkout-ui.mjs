// Local-only first two connected stops. Legacy question IDs and scoring remain intact.
function localCheckoutChapter(id){return CHECKOUT_CHAPTER.steps[id]??(typeof localFoundationChapter==='function'?localFoundationChapter(id):null);}
function localCheckoutWorld(root,s,d,discover){
 const goal=s.id==="computation-01",chapter=localCheckoutChapter(s.id);
 const v=d.checkoutVisual??={a:250,b:175,rule:"sum",ran:false};
 for(const [key,fallback] of [["a",250],["b",175]])if(!Number.isInteger(v[key])||v[key]<0||v[key]>999)v[key]=fallback;
 if(!["sum","average"].includes(v.rule))v.rule="sum";
 const count=goal?3:5;
 let step=discover?0:Math.max(0,Math.min(count-1,Number.isInteger(d.trace)?d.trace:0));if(!discover)d.trace=step;
 const p=sprintPanel(root,goal?"At the checkout":"Follow the instructions");p.classList.add("m1-checkout-opening");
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
   groceryCheckoutStory(svg,{items:[v.a,v.b],k:ready?2:0,total:result.value,mode:"goal",unit:"cents",rule:result.rule,ready,visible});
   caption.textContent=discover?(ready?(result.correct?"Both scanned prices belong in the bill.":"The average answers a different question, even when the arithmetic is correct."):"The shopper wants the total cost, not the typical item price."):["Read the item prices as inputs.","Add the prices using the requested rule.","Report the bill in cents."][step];
   out.textContent=visible?(result.correct?"Goal met · ":"Goal not met · ")+result.value+" cents":"No bill displayed yet";
   out.className="foundation-output"+(visible?(result.correct?" good":" bad"):"");
   if(next)next.disabled=!v.ran||!result.correct;
  }else{
   const m=checkoutTrace(v.a,v.b,step);code.replaceChildren();
   m.code.forEach((line,i)=>{const e=sprintEl("div",undefined,"foundation-line"+(m.line===i?" active":""));e.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(e);});
   const svg=visualCanvas(canvas,m.phase+": "+m.caption,230);
   checkoutExecutionStory(svg,m,step);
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
function openCheckoutScriptLab(source="",{traceReferences=false,prediction=null,traceStack=false,debugFocus=false}={}){
 localPythonLabCleanup();const root=$("coding-challenge-content");root.replaceChildren();
 sprintText(root,"Script practice · no function wrapper","sprint-eyebrow");
 sprintText(root,"Try a Python script. Predict the console output first, then run it. This is formative practice, not automatic credit.");
 const editor=sprintEl("textarea");editor.id="checkout-script-editor";editor.rows=5;editor.maxLength=12000;editor.spellcheck=false;editor.className="sprint-code";editor.value=source;editor.setAttribute("aria-label","Python script");root.append(editor);
 const rawTrace=sprintEl("details");rawTrace.hidden=true;rawTrace.id="boundary-full-traceback";rawTrace.append(sprintEl("summary","Read full original Python traceback"));const raw=sprintEl("pre","","sprint-code");rawTrace.append(raw);
 mountLocalPythonLab(root,editor,{id:"checkout-script"},debugFocus?{onResult:(text,kind)=>{rawTrace.hidden=kind!=="error";if(kind==="error"){const full=$("local-python-output").textContent;raw.textContent=full;$("local-python-output").textContent=focusBoundaryTraceback(full);rawTrace.open=false;}}}:{});
 if(debugFocus)root.append(rawTrace);
 root.append(sprintButton("Record and replay actual Python events",()=>openPythonTraceLab(editor.value,{references:traceReferences,prediction,stack:traceStack})));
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
  m1ProductQuantity(svg,m.quantity,m.price);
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
 const canvas=sprintEl("div",undefined,"vw-canvas");
 let machineStep=Number.isInteger(v.machineStep)?Math.max(0,Math.min(3,v.machineStep)):0;
 const stages=sprintEl("div",undefined,"sprint-actions m1-near-controls"),back=sprintButton("Previous layer",()=>{machineStep--;machineDraw();}),forward=sprintButton("Next layer",()=>{machineStep=machineStep===3?0:machineStep+1;machineDraw();});stages.append(back,forward);mechanism.append(stages,canvas);
 const descriptions=["The input is source text; no CPU instruction is implied by a Python line.","CPython compiles source into its own bytecode. The exact bytecode depends on version and optimizations.","The OS hosts a Python process. CPython dispatches operations and maintains objects in memory.","The CPU executes the interpreter's native machine instructions. In this browser, WebAssembly also participates; the model is not a physical CPU trace."];
 function machineDraw(){v.machineStep=machineStep;sprintPersist();canvas.replaceChildren();const svg=visualCanvas(canvas,descriptions[machineStep],250);m1MachineLayers(svg,machineStep);back.disabled=machineStep===0;forward.textContent=machineStep===3?"Replay layers":"Next layer";}
 machineDraw();
 sprintText(mechanism,"Python defines behavior; CPython is one implementation. Bytecode can differ by version and optimizations can fold constant expressions. The diagram is an abstraction, not a hardware trace.");
 mechanism.append(sprintButton("Inspect actual CPython bytecode",()=>openCheckoutScriptLab("import dis\n# Compile source without running it.\ncode = compile('print(2 + 3)', '<receipt>', 'exec')\ndis.dis(code)\n# Now execute it.\nexec(code)")));
}


// Show how the register's source instructions evaluate and write to a console.
// Language-level model; recorded CPython events are separately available.
function checkoutExecutionStory(svg,m,step){
 svg.setAttribute("viewBox","0 0 360 245");
 svg.setAttribute("aria-label",m.phase+": "+m.caption+" Console: "+(m.output.join(", ")||"empty"));
 const draw=(tag,a,t)=>{const n=visualSVG(tag,a,t);svg.append(n);return n;};
 const box=(x,y,w,h,fill,stroke,rx=8)=>draw("rect",{x,y,width:w,height:h,rx,fill,stroke,"stroke-width":1.5});
 const text=(x,y,value,fill="#dbeaf0",size=12,weight=400,anchor="start")=>{const n=draw("text",{x,y,"text-anchor":anchor},value);n.style.cssText="fill:"+fill+";font-size:"+size+"px;font-family:system-ui,sans-serif;font-weight:"+weight;};
 const arrow=(d,on)=>draw("path",{d,fill:"none",stroke:on?"#8aefbf":"#587885","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"});
 box(3,3,354,238,"#102432","#456876",14);
 text(16,21,"CHECKOUT PROGRAM","#a6c9d6",12,800);
 box(14,31,332,65,"#0a1c25","#456876");
 for(let i=0;i<2;i++){
  if(m.line===i)box(19,36+i*25,322,23,"#244d47","#83e3b8",4);
  text(26,53+i*25,String(i+1),"#a6c9d6",11,400);
  text(48,53+i*25,m.code[i],m.line===i?"#a9ffda":"#a6bfc9",14,700);
 }
 arrow("M180 96 V112 M175 107 L180 112 L185 107",step>0);
 box(14,113,332,51,"#1c3945","#527482");
 text(25,130,step===0?"EXPRESSION (NOT YET EVALUATED)":"EVALUATED ARGUMENT","#a6c9d6",10,800);
 text(330,150,m.expression,step===0?"#b9cbd2":"#a9ffda",20,800,"end");
 arrow("M180 164 V176 M175 171 L180 176 L185 171",step===2||step===4);
 box(14,177,332,53,"#eef5ef","#a9c0b7",5);
 text(25,192,"CONSOLE (PRINT OUTPUT)","#24493f",10,800);
 if(!m.output.length)text(25,214,"Nothing printed yet","#55786b",13);
 else m.output.forEach((val,i)=>text(25,207+i*15,String(val),"#24493f",13,700));
}
function m1MachineLayers(svg,step){
 const {c,rect,txt,draw,arrow,title}=m1Diagram(svg,"Conceptual source, CPython bytecode, OS-hosted interpreter process, native CPU execution. Layer "+(step+1)+".",260);
 title("SOURCE CODE IS NOT MACHINE CODE");
 // Distinct document, bytecode representation, process frame and chip shapes.
 rect(16,31,328,42,step===0?"#244d47":c.panel,step===0?c.mint:c.line,5);txt(26,45,"SOURCE TEXT",10,c.muted,800,"start");txt(254,59,"print(2 + 3)",14,c.ink,700);arrow(180,73,180,85,step>=1);
 rect(16,85,328,45,step===1?"#244d47":c.panel,step===1?c.mint:c.line,5);txt(26,100,"COMPILE → BYTECODE",10,c.muted,800,"start");txt(250,117,step>=1?"CPython instructions":"Not compiled",12,step>=1?c.mint:c.muted,700);arrow(180,130,180,142,step>=2);
 rect(16,142,328,56,step===2?"#244d47":c.panel,step===2?c.mint:c.line,5);txt(26,157,"OS PROCESS / BROWSER SANDBOX",10,c.muted,800,"start");rect(28,166,148,24,c.bg,c.line,3);txt(102,182,"Interpreter",11,c.ink,700);rect(192,166,140,24,c.bg,c.line,3);txt(262,182,"Objects / memory",10,c.ink,700);arrow(176,178,192,178,step>=2);arrow(180,198,180,210,step>=3);
 rect(115,210,130,39,step===3?"#244d47":c.panel,step===3?c.mint:c.line,5);for(let i=0;i<7;i++){draw("line",{x1:107,y1:215+4*i,x2:115,y2:215+4*i,stroke:c.line});draw("line",{x1:245,y1:215+4*i,x2:253,y2:215+4*i,stroke:c.line});}txt(180,223,"CPU",10,c.muted,800);txt(180,239,"Native work",12,step===3?c.mint:c.ink,700);
}

// Core lesson continuity only. Existing independent tasks keep their transfer contexts.
function cp013CheckoutBridge(id){
 const transitions={
  "computation-01":["A shopper scans bread and milk. Decide what the bill should report.","Next, turn the total rule into Python instructions.","Why does adding the price of every item answer the receipt question, while averaging the same inputs does not?"],
  "execution-02":["The checkout knows which total to calculate. It still needs instructions that display it.","Next, handle a scanner sending the price as text instead of a number.","At what step does the bill become a value, and at what step does it become console output?"],
  "representation-03":["The scanner sends numeric-looking text. Addition now depends on the operand types.","Next, give the converted prices names so the checkout can reuse them.","Why do numeric text and integers behave differently with + even when printed digits look alike?"],
  "variables-04":["The checkout converted the scanned price to an integer. Give it a name.","Next, use named values to calculate charges and quantities.","When a later statement rebinds price, what happens to a second name that was bound to the old integer?"],
  "operators-05":["One named unit price can now price several scanned units.","Next, compare the resulting count or charge against a promotion rule.","Why multiply unit price by quantity? Which quantities and units does the result represent?"],
  "boolean-06":["The receipt holds prices and quantities. The promotion adds a yes/no eligibility question.","Next, use that answer to decide which code runs.","Under what input combinations can Python skip the second operand, and why is skipping it observable?"],
  "conditions-07":["A promotion rule now answers yes or no. Use it to pick an action.","Next, repeat selected checkout actions for every item in a basket.","At exactly five items, how do > and >= change the branch?"],
  "loops-08":["A new shopper has a whole-dollar practice basket: bread, milk and apples. The same receipt rule must repeat for any basket length. Real pricing still uses integer cents.","Next, keep ordered receipt entries and find individual prices without rescanning.","What should a running receipt contain before and after each scan, including when the basket is empty?"],
  "collections-09":["Keep the ordered receipt entries rather than only the total. Use small synthetic integer price records in the next examples; a real register keeps its values in cents.","Next, isolate an editable test basket from the paid receipt.","Why would a receipt position use an index, but a product catalogue lookup use a product code?"],
  "references-10":["There is a paid receipt and an editable work basket. Do they actually point to different lists?","Next, package receipt rules so callers can reuse them without accidentally changing the wrong data.","If two baskets share an inner list, why can a shallow copy still let a change reach the original receipt?"],
  "functions-11":["Receipt calculations are now reusable. Functions package those rules behind a call contract.","Next, handle a bad scan when the calculation cannot run normally.","Follow a scanned price into a call frame and back out through return. What is different if the function only prints it?"],
  "exceptions-12":["Calling the receipt rule can fail if a scanner line contains invalid data.","Next, put parsing, pricing and reporting into maintainable parts.","Where did the invalid scan fail, and which handler can respond while leaving earlier receipt entries intact?"],
  "modules-13":["Checkout now needs to parse records, apply pricing and generate a receipt without one giant script.","Next, study how alternative data structures change the time and space required as baskets grow.","What must the parser promise the pricing module? What behavior would you test at that boundary?"]
 };
 const row=transitions[id];return row?{before:row[0],after:row[1],explain:row[2]}:null;
}

function cp013CheckoutWorked(id,d){
 const pathway=cp013CheckoutBridge(id);if(!pathway)return null;
 const {a=250,b=175}=d.checkoutVisual??{};
 let code;
 if(id==="computation-01")code="Inputs: "+a+" and "+b+" cents.\nRule: add.\nOutput: "+(a+b)+" cents.";
 else if(id==="execution-02")code=checkoutTrace(a,b,4).code.join("\n");
 else if(id==="representation-03")code="print(int('3') + int('5'))";
 else{
  const {n=5,member=true,bridgeCount=3}=d.checkoutFoundation??{};
  code=checkoutFoundationTrace(id,n,member,0,bridgeCount).lines.join("\n");
 }
 return {context:pathway.before,code};
}
