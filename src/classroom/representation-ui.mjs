// Local-only contextual foundations. Scene position is persisted in the existing draft.
function localRepresentationWorld(root,s,d,discover){
 const v=d.representationVisual??={scene:0,value:3,width:4,count:0,group:0,signal:0,char:"3",mode:"number",answer:null};
 const last=REPRESENTATION_SCENES.length-1;
 if(!Number.isInteger(v.scene)||v.scene<0||v.scene>last)v.scene=0;
 if(!Number.isInteger(v.width)||v.width<1||v.width>8)v.width=4;
 if(!Number.isInteger(v.value)||v.value<0||v.value>=2**v.width)v.value=3%(2**v.width);
 if(!["3","A","é","₹"].includes(v.char))v.char="3";
 if(!["number","text","convert"].includes(v.mode))v.mode="number";
 const p=sprintPanel(root,discover?"From counting to computing":"Trace numbers, text and conversion");
 const frame=sprintEl("div",undefined,"representation-scene");p.append(frame);
 const nav=sprintEl("div",undefined,"sprint-actions"),prev=sprintButton("← Back",()=>go(-1)),next=sprintButton("Next →",()=>go(1),"primary");nav.append(prev,next,sprintButton("Write a question",()=> $("sprint-park").click()));p.append(nav);
 const depth=sprintEl("details",undefined,"vw-deeper");depth.append(sprintEl("summary","Explore deeper · history and technical references"));
 sprintText(depth,"Counting with marks and grouping are illustrations of representation, not a claim that all societies developed mathematics in one order. Binary is a positional system; its use in electronics is a later engineering choice.");
 sprintText(depth,"For n binary positions, each has two possible states. Multiplying the number of choices gives 2ⁿ patterns; for unsigned positional values the range is 0 to 2ⁿ − 1. Signed integers and floating point require additional conventions.");
 sprintText(depth,"ASCII is a seven-bit character code. Eight-bit bytes became widely established through industry compatibility, including IBM System/360. Python int has arbitrary precision; Python str represents Unicode text, not a fixed byte per character.");
 for(const [label,url] of [["Computer History Museum · 1960s, ASCII and System/360","https://www.computerhistory.org/internethistory/1960s/"],["Unicode · characters, code points and encoding","https://www.unicode.org/standard/principles.html"],["Python 3.13 · Unicode HOWTO","https://docs.python.org/3.13/howto/unicode.html"]]){const a=sprintEl("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";const row=sprintEl("p");row.append(a);depth.append(row);}
 sprintText(depth,"These references are optional; the essential explanation is included offline in the lesson.","muted");p.append(depth);
 function go(delta){
  if(discover){if(v.scene===last&&delta>0){d.trace=0;sprintMove(1);return;}v.scene=Math.max(0,Math.min(last,v.scene+delta));}
  else{d.trace=Math.max(0,Math.min(3,Number.isInteger(d.trace)?d.trace:0));if(d.trace===3&&delta>0){sprintMove(2);return;}d.trace=Math.max(0,Math.min(3,d.trace+delta));}
  sprintPersist();draw();
 }
 function draw(){
  frame.replaceChildren();if(!discover)d.trace=Math.max(0,Math.min(3,Number.isInteger(d.trace)?d.trace:0));
  const index=discover?v.scene:[3,8,10,10][Math.max(0,Math.min(3,Number.isInteger(d.trace)?d.trace:0))],item=REPRESENTATION_SCENES[index];
  frame.append(sprintEl("small",discover?"SCENE "+(index+1)+" / "+(last+1):"TRACE "+((d.trace||0)+1)+" / 4","sprint-eyebrow"),sprintEl("h3",item.title));
  sprintText(frame,item.text);
  const canvas=sprintEl("div",undefined,"vw-canvas");frame.append(canvas);
  const svg=visualCanvas(canvas,item.title,180);
  function bits(value,width,y){const xs=representationBits(value,width),w=Math.min(40,300/width),start=(360-width*w)/2;xs.forEach(({bit,weight},i)=>{const x=start+i*w;visualText(svg,x+w/2,y-9,weight,"vw-label");svg.append(visualSVG("rect",{x:x+2,y,width:w-4,height:34,rx:5,class:"vw-node"+(bit?" vw-active":"")}));visualText(svg,x+w/2,y+22,bit,"vw-code");});}
  function actions(labels,fn){const row=sprintEl("div",undefined,"sprint-actions");for(const [label,key] of labels)row.append(sprintButton(label,()=>{fn(key);sprintPersist();draw();}));frame.append(row);}
  if(item.kind==="tally"){for(let i=0;i<5;i++){const x=55+i*62;svg.append(visualSVG("circle",{cx:x,cy:45,r:16,class:"vw-token"}));svg.append(visualSVG("line",{x1:x,y1:80,x2:x,y2:115,class:"vw-wire vw-live"}));}visualText(svg,180,150,"5 objects → 5 marks","vw-code");}
  if(item.kind==="decimal"){for(let g=0;g<2;g++){const x=10+g*115;svg.append(visualSVG("rect",{x,y:15,width:105,height:105,rx:9,class:"vw-node"}));for(let i=0;i<10;i++)svg.append(visualSVG("circle",{cx:x+13+(i%5)*19,cy:43+Math.floor(i/5)*32,r:7,class:"vw-token"}));visualText(svg,x+52,110,"10");}for(let i=0;i<3;i++)svg.append(visualSVG("circle",{cx:252+i*30,cy:64,r:9,class:"vw-token"}));visualText(svg,180,151,"2 tens + 3 ones = 23","vw-code");}
  if(item.kind==="group"){const g=Math.max(0,Math.min(2,v.group||0));for(let i=0;i<5;i++)svg.append(visualSVG("circle",{cx:50+i*64,cy:75,r:17,class:"vw-token"}));if(g>=1)for(let i=0;i<2;i++)svg.append(visualSVG("rect",{x:24+i*128,y:43,width:115,height:64,rx:8,fill:"none",stroke:"currentColor","stroke-width":1.3}));if(g===2)svg.append(visualSVG("rect",{x:14,y:32,width:263,height:86,rx:10,fill:"none",stroke:"currentColor","stroke-width":2}));visualText(svg,180,150,["Five loose objects","Two pairs and one leftover","One group of four + one"][g],"vw-code");actions([[g===2?"Replay grouping":"Group by two","group"]],()=>v.group=(g+1)%3);}
  if(item.kind==="place"){bits(v.value,v.width,48);visualText(svg,180,116,representationBits(v.value,v.width).filter(x=>x.bit).map(x=>x.weight).join(" + ")||"0","vw-code");visualText(svg,180,150,"Value = "+v.value,"vw-code");const row=sprintEl("div",undefined,"sprint-actions");for(const {weight,bit} of representationBits(v.value,v.width)){const b=sprintButton(String(weight),()=>{v.value^=weight;sprintPersist();draw();});b.setAttribute("aria-label","Toggle bit "+weight);b.setAttribute("aria-pressed",String(!!bit));row.append(b);}frame.append(row);sprintText(frame,"Tap a place value to include or remove its group.","muted");}
  if(item.kind==="carry"){const n=Math.max(0,Math.min(16,v.count||0));bits(n,n===16?5:4,48);visualText(svg,180,120,"Count = "+n,"vw-code");visualText(svg,180,150,n===16?"Carry creates a new position":n===15?"Next count needs a fifth bit":"Add one; watch the places change.");actions([[n===16?"Reset count":"Add one","count"]],()=>v.count=(n+1)%17);}
  if(item.kind==="patterns"){const n=Math.max(1,Math.min(3,v.patternWidth||1));for(let level=0;level<=n;level++){for(let i=0;i<2**level;i++){const x=360/2**level*(i+.5),y=14+level*43;if(level>0)svg.append(visualSVG("line",{x1:360/2**(level-1)*(Math.floor(i/2)+.5),y1:y-34,x2:x,y2:y-9,class:"vw-wire"}));visualText(svg,x,y,level?i.toString(2).padStart(level,"0"):"Start","vw-code");}}visualText(svg,180,169,2**n+" patterns","vw-code");actions([["1 bit",1],["2 bits",2],["3 bits",3]],n=>v.patternWidth=n);}
  if(item.kind==="signal"){const on=!!v.signal;visualBox(svg,12,36,104,74,"Switch",on?"ON":"OFF",on);visualLine(svg,116,73,180,73,on);visualBox(svg,180,36,168,74,"Interpreted bit",on?1:0,on);visualText(svg,180,145,on?"High signal → 1":"Low signal → 0","vw-code");actions([[on?"Switch off":"Switch on",0]],()=>v.signal=on?0:1);}
  if(item.kind==="width"){const w=[5,7,8,16,32,64].includes(v.demoWidth)?v.demoWidth:8;const blocks=w<=8?1:w/8;for(let i=0;i<blocks;i++){const x=12+i*336/blocks;svg.append(visualSVG("rect",{x,y:35,width:336/blocks-4,height:45,rx:4,class:"vw-node vw-active"}));visualText(svg,x+(336/blocks-4)/2,62,w<=8?w:"8","vw-code");}visualText(svg,180,112,w+" bits → "+(2n**BigInt(w)).toString()+" patterns","vw-code");visualText(svg,180,151,"Unsigned max: "+(2n**BigInt(w)-1n).toString(),"vw-code");actions([5,7,8,16,32,64].map(w=>[w+" bits",w]),w=>v.demoWidth=w);}
  if(item.kind==="encoding"){visualText(svg,180,22,"Integer 3: numeric magnitude");bits(3,8,40);visualText(svg,180,99,"Character '3': assigned code 51");bits(51,8,118);visualText(svg,180,174,"32 + 16 + 2 + 1 = 51","vw-code");sprintText(frame,"The code is a convention agreed between systems. It is not a calculation that changes 3 into 51.","muted");}
  if(item.kind==="unicode"){const m=representationEncoding(v.char);visualBox(svg,10,12,105,53,"Character",v.char,true);visualLine(svg,115,39,145,39,true);visualBox(svg,145,12,205,53,"Code point",m.hex,true);visualText(svg,180,90,"UTF-8 byte sequence");m.bytes.forEach((byte,i)=>visualBox(svg,12+i*112,105,105,48,"Byte "+(i+1),byte.toString(2).padStart(8,"0"),true));actions([["3","3"],["A","A"],["é","é"],["₹","₹"]],c=>v.char=c);}
  if(item.kind==="python"){const m=representationPython(3,5,v.mode);visualBox(svg,10,12,340,55,"Python instruction",m.code,true);visualLine(svg,180,67,180,96,true);visualBox(svg,80,96,200,63,"Output · "+m.type,m.output,true);actions([["Numbers","number"],["Text","text"],["Convert","convert"]],mode=>v.mode=mode);if(!discover)sprintText(frame,"Predict the result of each mode before switching. Invalid numeric text such as 'bread' cannot be converted with int().","muted");frame.append(sprintButton("Try real Python",()=>openCheckoutScriptLab(m.code)));}
  if(discover&&item.kind==="carry"&&typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF)reuseCarryMedia(frame);
  if(!discover&&d.trace===3){const check=sprintEl("div");sprintText(check,"Recall check: What is the unsigned numeric value of binary 0101?","sprint-prompt");const answer=sprintEl("input");answer.type="text";answer.inputMode="numeric";answer.setAttribute("aria-label","Binary recall answer");const feedback=sprintEl("p","");feedback.setAttribute("role","status");const button=sprintButton("Check recall",()=>{const ok=answer.value.trim()==="5";feedback.textContent=ok?"Correct: four plus one.":"Try adding only the positions containing 1.";feedback.className=ok?"good":"bad";if(ok)v.recall=true;sprintPersist();next.disabled=!v.recall;});check.append(answer,button,feedback);frame.append(check);}
  prev.disabled=discover?v.scene===0:(d.trace||0)===0;
  next.textContent=discover?(v.scene===last?"Trace →":"Next →"):(d.trace===3?"Practice →":"Next →");
  next.disabled=!discover&&d.trace===3&&!v.recall;
 }
 draw();
}
