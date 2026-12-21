// Local-only contextual foundations. Scene position is persisted in the existing draft.
function localRepresentationWorld(root,s,d,discover){
 const v=d.representationVisual??={scene:0,value:3,width:4,count:0,group:0,signal:0,char:"3",mode:"number",answer:null};
 const last=REPRESENTATION_SCENES.length-1;
 if(!Number.isInteger(v.scene)||v.scene<0||v.scene>last)v.scene=0;
 if(!Number.isInteger(v.width)||v.width<1||v.width>8)v.width=4;
 if(!Number.isInteger(v.value)||v.value<0||v.value>=2**v.width)v.value=3%(2**v.width);
 if(!["3","A","é","₹","🙂"].includes(v.char))v.char="3";
 let sample=null;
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
  m1CarryMediaCleanup();frame.replaceChildren();if(!discover)d.trace=Math.max(0,Math.min(3,Number.isInteger(d.trace)?d.trace:0));
  const index=discover?v.scene:[3,8,10,10][Math.max(0,Math.min(3,Number.isInteger(d.trace)?d.trace:0))],item=REPRESENTATION_SCENES[index];
  frame.append(sprintEl("small",discover?"SCENE "+(index+1)+" / "+(last+1):"TRACE "+((d.trace||0)+1)+" / 4","sprint-eyebrow"),sprintEl("h3",item.title));
  sprintText(frame,item.text);
  const canvas=sprintEl("div",undefined,"vw-canvas");frame.append(canvas);
  const svg=visualCanvas(canvas,item.title,180);
  function bits(value,width,y){const xs=representationBits(value,width),w=Math.min(40,300/width),start=(360-width*w)/2;xs.forEach(({bit,weight},i)=>{const x=start+i*w;visualText(svg,x+w/2,y-9,weight,"vw-label");svg.append(visualSVG("rect",{x:x+2,y,width:w-4,height:34,rx:5,class:"vw-node"+(bit?" vw-active":"")}));visualText(svg,x+w/2,y+22,bit,"vw-code");});}
  function actions(labels,fn){const row=sprintEl("div",undefined,"sprint-actions m1-near-controls");for(const [label,key] of labels)row.append(sprintButton(label,()=>{fn(key);sprintPersist();draw();}));m1PlaceNearVisual(frame,row,canvas);}
  if(item.kind==="tally"){for(let i=0;i<5;i++){const x=55+i*62;svg.append(visualSVG("circle",{cx:x,cy:45,r:16,class:"vw-token"}));svg.append(visualSVG("line",{x1:x,y1:80,x2:x,y2:115,class:"vw-wire vw-live"}));}visualText(svg,180,150,"5 objects → 5 marks","vw-code");}
  if(item.kind==="decimal"){for(let g=0;g<2;g++){const x=10+g*115;svg.append(visualSVG("rect",{x,y:15,width:105,height:105,rx:9,class:"vw-node"}));for(let i=0;i<10;i++)svg.append(visualSVG("circle",{cx:x+13+(i%5)*19,cy:43+Math.floor(i/5)*32,r:7,class:"vw-token"}));visualText(svg,x+52,110,"10");}for(let i=0;i<3;i++)svg.append(visualSVG("circle",{cx:252+i*30,cy:64,r:9,class:"vw-token"}));visualText(svg,180,151,"2 tens + 3 ones = 23","vw-code");}
  if(item.kind==="group"){const g=Math.max(0,Math.min(2,v.group||0));for(let i=0;i<5;i++)svg.append(visualSVG("circle",{cx:50+i*64,cy:75,r:17,class:"vw-token"}));if(g>=1)for(let i=0;i<2;i++)svg.append(visualSVG("rect",{x:24+i*128,y:43,width:115,height:64,rx:8,fill:"none",stroke:"currentColor","stroke-width":1.3}));if(g===2)svg.append(visualSVG("rect",{x:14,y:32,width:263,height:86,rx:10,fill:"none",stroke:"currentColor","stroke-width":2}));visualText(svg,180,150,["Five loose objects","Two pairs and one leftover","One group of four + one"][g],"vw-code");actions([[g===2?"Replay grouping":"Group by two","group"]],()=>v.group=(g+1)%3);}
  if(item.kind==="place"){m1BinaryPlaceDiagram(svg,v.value,v.width);const row=sprintEl("div",undefined,"sprint-actions");for(const {weight,bit} of representationBits(v.value,v.width)){const b=sprintButton(String(weight),()=>{v.value^=weight;sprintPersist();draw();});b.setAttribute("aria-label","Toggle bit "+weight);b.setAttribute("aria-pressed",String(!!bit));row.append(b);}row.classList.add("m1-near-controls");m1PlaceNearVisual(frame,row,canvas);sprintText(frame,"Tap a place value to include or remove its group.","muted");}
  if(item.kind==="carry"){const n=Math.max(0,Math.min(16,v.count||0));m1BinaryCarryDiagram(svg,n);actions([[n===16?"Reset count":"Add one","count"]],()=>v.count=(n+1)%17);}
  if(item.kind==="patterns"){const n=Math.max(1,Math.min(3,v.patternWidth||1));for(let level=0;level<=n;level++){for(let i=0;i<2**level;i++){const x=360/2**level*(i+.5),y=14+level*43;if(level>0)svg.append(visualSVG("line",{x1:360/2**(level-1)*(Math.floor(i/2)+.5),y1:y-34,x2:x,y2:y-9,class:"vw-wire"}));visualText(svg,x,y,level?i.toString(2).padStart(level,"0"):"Start","vw-code");}}visualText(svg,180,169,2**n+" patterns","vw-code");actions([["1 bit",1],["2 bits",2],["3 bits",3]],n=>v.patternWidth=n);}
  if(item.kind==="signal"){const on=!!v.signal;visualBox(svg,12,36,104,74,"Switch",on?"ON":"OFF",on);visualLine(svg,116,73,180,73,on);visualBox(svg,180,36,168,74,"Interpreted bit",on?1:0,on);visualText(svg,180,145,on?"High signal → 1":"Low signal → 0","vw-code");actions([[on?"Switch off":"Switch on",0]],()=>v.signal=on?0:1);}
  if(item.kind==="width"){
   const w=[5,7,8,16,32,64].includes(v.demoWidth)?v.demoWidth:8;
   const columns=Math.min(16,w), rows=Math.ceil(w/columns), cell=Math.min(27,324/columns), start=(360-columns*cell)/2;
   for(let i=0;i<w;i++){const col=i%columns,row=Math.floor(i/columns),x=start+col*cell,y=22+row*20;
    svg.append(visualSVG("rect",{x:x+1,y,width:cell-3,height:15,rx:2,class:"vw-node"+(i%8<4?" vw-active":"")}));
    if(w<=16)visualText(svg,x+cell/2,y+11,"?","vw-label");
   }
   const possibilities=(2n**BigInt(w)).toString();
   visualText(svg,180,118,w+" positions · 2 choices per position","vw-code");
   visualText(svg,180,143,"2 × 2 × … × 2 = 2^"+w,"vw-code");
   visualText(svg,180,166,possibilities+" patterns","vw-code");
   svg.dataset.semantic="true";svg.setAttribute("aria-label",w+" individual bit positions, two choices per position, giving "+possibilities+" distinct patterns.");
   actions([5,7,8,16,32,64].map(w=>[w+" bits",w]),w=>v.demoWidth=w);
  }
  if(item.kind==="encoding"){visualText(svg,180,16,"Integer 3: numeric magnitude");bits(3,8,45);visualText(svg,180,96,"Character '3': assigned code 51");bits(51,8,125);visualText(svg,180,177,"32 + 16 + 2 + 1 = 51","vw-code");sprintText(frame,"The code is a convention agreed between systems. It is not a calculation that changes 3 into 51.","muted");}
  if(item.kind==="unicode"){
   const char=sample??v.char,m=representationUtf8(char);
   const shown=/^\p{C}$/u.test(char)||/^\p{Z}$/u.test(char)?"(not visible)":char;
   visualBox(svg,10,12,119,53,"Text sample",shown,true);visualLine(svg,129,39,150,39,true);
   visualBox(svg,150,12,200,53,"Code point",m.hex,true);
   visualText(svg,180,90,"UTF-8: "+m.bytes.length+(m.bytes.length===1?" byte":" bytes"));
   m.rows.forEach((row,i)=>visualBox(svg,6+i*88,105,84,48,"Byte "+(i+1)+" · "+row.hex,row.bits,true));
   const status=sprintEl("p",m.hex+" → "+m.rows.map(x=>x.hex).join(" ")+" ("+m.bytes.length+(m.bytes.length===1?" byte).":" bytes)."),"muted");
   status.id="representation-utf8-result";status.tabIndex=-1;status.setAttribute("role","status");frame.append(status);
   actions([["3","3"],["A","A"],["é","é"],["₹","₹"],["🙂","🙂"]],c=>{sample=null;v.char=c;});
   const more=sprintEl("details",undefined,"vw-deeper");
   more.open=sample!==null;
   more.append(sprintEl("summary","Try another code point / see how bytes are built"));
   const label=sprintEl("label","One code point ");const input=sprintEl("input");input.type="text";input.maxLength=12;input.autocomplete="off";input.value=sample??"";label.append(input);
   const feedback=sprintEl("p");feedback.setAttribute("role","status");
   function apply(){try{representationUtf8(input.value);sample=input.value;draw();$("representation-utf8-result")?.focus();}catch{feedback.textContent="Use one Unicode code point. Some visible symbols combine several code points.";} }
   input.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();apply();}};
   more.append(label,sprintButton("Encode sample",apply),feedback);
   sprintText(more,"Marker bits identify the start and continuation bytes. The other bits carry the code point's value.");
   const table=sprintEl("ul");for(const [i,row] of m.rows.entries())table.append(sprintEl("li","Byte "+(i+1)+": marker "+row.prefix+" · value bits "+row.payload));
   more.append(table);
   sprintText(more,"Join the value bits: "+m.rows.map(x=>x.payload).join(" ")+" → "+m.point+".","muted");
   frame.append(more,sprintButton("Check UTF-8 in Python",()=>openCheckoutScriptLab(m.code)));
  }
  if(item.kind==="python"){const m=representationPython(3,5,v.mode);visualBox(svg,10,12,340,55,"Python instruction",m.code,true);visualLine(svg,180,67,180,96,true);visualBox(svg,80,96,200,63,"Output · "+m.type,m.output,true);actions([["Numbers","number"],["Text","text"],["Convert","convert"]],mode=>v.mode=mode);if(!discover)sprintText(frame,"Predict the result of each mode before switching. Invalid numeric text such as 'bread' cannot be converted with int().","muted");frame.append(sprintButton("Try real Python",()=>openCheckoutScriptLab(m.code)));}
  if(item.kind==="signed"){
   const n=Number.isInteger(v.signedDemo)&&v.signedDemo>=0&&v.signedDemo<=15?v.signedDemo:15,m=representationSignedWeights(n);
   for(let i=0;i<4;i++){const x=105+i*50;
    visualText(svg,x,41,["＋8","＋4","＋2","＋1"][i],"vw-label");
    svg.append(visualSVG("rect",{x:x-18,y:66,width:36,height:33,rx:4,class:"vw-node"+(m.bits[i]==="1"?" vw-active":"")}));
    visualText(svg,x,88,m.bits[i],"vw-code");
    visualText(svg,x,127,["−8","＋4","＋2","＋1"][i],"vw-label");
   }
   visualText(svg,180,18,"Unsigned weights → "+m.unsigned,"vw-code");
   visualText(svg,180,160,"Signed weights → "+m.signed,"vw-code");
   svg.dataset.semantic="true";svg.setAttribute("aria-label",m.bits+": unsigned using positive eight is "+m.unsigned+"; signed using negative eight is "+m.signed+".");
   const comparison=sprintEl("div",undefined,"muted");comparison.id="signed-weight-comparison";comparison.setAttribute("role","status");
   sprintText(comparison,"Unsigned weights: +8, +4, +2, +1 → "+m.unsignedExpression+" = "+m.unsigned);
   sprintText(comparison,"Signed weights: −8, +4, +2, +1 → "+m.signedExpression+" = "+m.signed);
   frame.append(comparison);
   const r=sprintEl("div",undefined,"sprint-actions");for(const weight of [8,4,2,1])r.append(sprintButton("Flip "+weight,()=>{v.signedDemo=n^weight;sprintPersist();draw();}));frame.append(r);
   sprintText(frame,"Try 1000 and 0111: the four-bit signed range is −8 to 7. This is a fixed-width illustration, not Python int's memory layout.");
   frame.append(sprintButton("Check in Python",()=>openCheckoutScriptLab("bits = '"+m.bits+"'\nprint(int(bits, 2))\nprint(int(bits, 2) - 16 if bits[0] == '1' else int(bits, 2))")));
  }
  if(item.kind==="bigint"){
   const n=[255,256,2**32].includes(v.bigDemo)?v.bigDemo:255;
   visualBox(svg,20,12,320,55,"One unsigned byte","0 to 255",n<=255);visualLine(svg,180,67,180,92,n>255);visualBox(svg,20,92,320,65,"Python int",String(n),true);
   actions([["255",255],["256",256],["2³²",2**32]],x=>v.bigDemo=x);
   frame.append(sprintButton("Inspect real integer size",()=>openCheckoutScriptLab("n = "+n+"\nprint(n)\nprint(n.bit_length())\nprint(2 ** 100)")));
  }
  if(item.kind==="float"){
   const mode=["float","cents","decimal"].includes(v.precisionDemo)?v.precisionDemo:"float",m=representationPrecision(mode);
   visualBox(svg,15,10,330,57,"Calculation",mode==="float"?"0.1 + 0.2":mode==="cents"?"10 + 20 cents":"Decimal 0.1 + 0.2",true);visualLine(svg,180,67,180,84,true);
   visualBox(svg,15,84,330,72,"Result / equality",m.output.replace("\n"," · "),true);
   actions([["Float","float"],["Integer cents","cents"],["Decimal","decimal"]],x=>v.precisionDemo=x);
   sprintText(frame,"Decimal is created from strings here. Formatting a float to two places changes its display, not its stored value.");
   frame.append(sprintButton("Verify real calculation",()=>openCheckoutScriptLab(m.code)));
  }
  if(item.kind==="identifier"){
   const convert=v.idConvert===true;
   visualBox(svg,20,12,320,55,"Scanned code (str)","'003'",true);visualLine(svg,180,67,180,89,true);visualBox(svg,20,89,320,65,convert?"Converted quantity (int)":"Preserved label (str)",convert?"3":"'003'",true);
   actions([["Keep as text",false],["Convert to int",true]],x=>v.idConvert=x);
   frame.append(sprintButton("Inspect value and type",()=>openCheckoutScriptLab(convert?"code = int('003')\nprint(code, type(code).__name__)":"code = '003'\nprint(code, type(code).__name__)")));
  }
  if(item.kind==="escape"){
   const raw=v.escapeRaw===true;
   visualBox(svg,15,8,330,55,"Source literal",raw?"r'A\\nB'":"'A\\nB'",true);visualLine(svg,180,63,180,83,true);visualBox(svg,15,83,330,65,"String length",raw?"4 characters":"3 characters",true);
   actions([["Ordinary literal",false],["Raw literal",true]],x=>v.escapeRaw=x);
   sprintText(frame,raw?"Four characters: A, backslash, n, B.":"Three characters: A, newline, B.");
   frame.append(sprintButton("Run and inspect repr",()=>openCheckoutScriptLab((raw?"s = r'A\\nB'":"s = 'A\\nB'")+"\nprint(s)\nprint(repr(s), len(s), type(s).__name__)")));
  }
  if(discover&&item.kind==="carry"&&typeof M1_ENHANCED_REVIEW!=="undefined"&&M1_ENHANCED_REVIEW)m1CarryMedia(frame);
  else if(discover&&item.kind==="carry"&&typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF)reuseCarryMedia(frame);
  if(!discover&&d.trace===3){const check=sprintEl("div");sprintText(check,"Recall check: What is the unsigned numeric value of binary 0101?","sprint-prompt");const answer=sprintEl("input");answer.type="text";answer.inputMode="numeric";answer.setAttribute("aria-label","Binary recall answer");const feedback=sprintEl("p","");feedback.setAttribute("role","status");const button=sprintButton("Check recall",()=>{const ok=answer.value.trim()==="5";feedback.textContent=ok?"Correct: four plus one.":"Try adding only the positions containing 1.";feedback.className=ok?"good":"bad";if(ok)v.recall=true;sprintPersist();next.disabled=!v.recall;});check.append(answer,button,feedback);frame.append(check);}
  if(!svg.dataset.semantic)svg.setAttribute("aria-label",[item.title,...Array.from(svg.querySelectorAll("text")).map(t=>t.textContent)].join(". "));
  prev.disabled=discover?v.scene===0:(d.trace||0)===0;
  next.textContent=discover?(v.scene===last?"Trace →":"Next →"):(d.trace===3?"Practice →":"Next →");
  next.disabled=!discover&&d.trace===3&&!v.recall;
 }
 draw();
}

// CP-012: integrate the original Manim comparison in an isolated whole-M1 review build.
// Download explicitly; the interactive scene and accessible transcript always work.
let m1CarryMediaUrl=null,m1CarryMediaEpoch=0;
function m1CarryMediaCleanup(){m1CarryMediaEpoch++;if(m1CarryMediaUrl){URL.revokeObjectURL(m1CarryMediaUrl);m1CarryMediaUrl=null;}}
function m1CarryMedia(root){
 const {sha256:digest,bytes:size,duration}=M1_CARRY_CONFIG,url=new URL("./visuals/binary-carry.mp4",location.href).href;
 const section=sprintEl("section",undefined,"sprint-panel");
 section.append(sprintEl("h4","Why 0011 becomes 0100"));
 sprintText(section,"Predict the next four bits. Watch how adding one moves value between positions, then try the counter above with another value.");
 const status=sprintEl("p","Optional "+Math.round(duration)+"-second original Manim animation · "+Math.round(size/1024)+" KiB","muted");status.setAttribute("role","status");
 const slot=sprintEl("div"),button=sprintButton("Load animation (save for travel)",async()=>{
  button.disabled=true;status.textContent="Checking the animation…";const epoch=m1CarryMediaEpoch;
  try{
   let cache=null;try{cache=await caches.open("learning-visual-media-"+digest.slice(0,16));}catch{}
   let response=cache?await cache.match(url):null;
   if(!response)response=await fetch(url,{cache:"no-store",credentials:"omit"});
   if(!response.ok)throw Error("Video unavailable");const bytes=await response.arrayBuffer();
   const actual=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
   if(bytes.byteLength!==size||actual!==digest)throw Error("Video integrity check failed");
   const blob=new Blob([bytes],{type:"video/mp4"});let saved=false;if(cache)try{await cache.put(url,new Response(blob,{headers:{"Content-Type":"video/mp4"}}));saved=true;}catch{}
   if(epoch!==m1CarryMediaEpoch||!slot.isConnected)return;
   if(m1CarryMediaUrl)URL.revokeObjectURL(m1CarryMediaUrl);m1CarryMediaUrl=URL.createObjectURL(blob);
   const video=document.createElement("video");video.controls=true;video.preload="metadata";video.playsInline=true;video.setAttribute("aria-label","Binary carry original Manim animation");video.style.cssText="width:100%;border-radius:8px;display:block";video.src=m1CarryMediaUrl;
   video.onerror=()=>{status.textContent="Playback is unsupported. Use the interactive counter and transcript.";};slot.replaceChildren(video);status.textContent=saved?"Animation verified and saved for travel.":"Animation verified; storage unavailable. Online playback only.";
  }catch{status.textContent="Animation unavailable. The interactive counter and text explanation still work.";}
  finally{if(button.isConnected)button.disabled=false;}
 });
 const transcript=sprintEl("details");transcript.append(sprintEl("summary","Read the same explanation"));sprintText(transcript,"0011 represents 2 + 1. Adding one makes two ones, which become one group of two. This yields two groups of two; move that value into the fours place. The result is 0100 = 4. Nothing is lost or created except the one you added.");
 section.append(button,status,slot,transcript);root.append(section);
}

// Visualize the meaning of a place value with grouped physical counters;
// the selected bit is a switch for the whole group, not another item.
function m1BinaryPlaceDiagram(svg,n,width){
 const parts=representationBits(n,width),{c,rect,txt,draw,title}=m1Diagram(svg,parts.map(p=>p.bit+" × "+p.weight).join(" + ")+" equals "+n+".",235);
 title("PLACE VALUE · SELECT WHOLE GROUPS");
 const w=330/parts.length;
 parts.forEach(({weight,bit},i)=>{const x=15+w*i;txt(x+w/2,39,weight,parts.length>5?12:16,c.muted,800);
  rect(x+3,47,w-6,105,bit?"#244d47":c.panel,bit?c.mint:c.line,6);
  if(weight<=8){const cols=weight>1?2:1;for(let j=0;j<weight;j++){const cx=x+w/2+(j%cols-(cols-1)/2)*16,cy=66+Math.floor(j/cols)*17;draw("circle",{cx,cy,r:6,fill:bit?c.amber:"#182e39",stroke:bit?c.amber:c.line});}}
  else txt(x+w/2,91,weight+"×",11,bit?c.amber:c.muted,700);
  txt(x+w/2,142,bit,21,bit?c.mint:c.muted,800);
 });
 txt(180,180,parts.filter(p=>p.bit).map(p=>p.weight).join(" + ")||"0",parts.length>5?12:14,c.ink,700);
 txt(180,216,"Value = "+n,20,c.mint,800);
}
function m1BinaryCarryDiagram(svg,n){
 const width=n===16?5:4,after=n.toString(2).padStart(width,"0"),prev=Math.max(0,n-1).toString(2).padStart(width,"0"),{c,rect,txt,draw,arrow,title}=m1Diagram(svg,"Count = "+n+". "+(n?prev+" plus one becomes "+after:"Begin with zero")+"; each group has double the preceding weight.",248);
 title("ADD ONE COUNTER · EXCHANGE PAIRS");
 const w=324/width,x=i=>18+i*w;
 for(let i=0;i<width;i++){txt(x(i)+w/2,36,2**(width-i-1),13,c.muted,800);rect(x(i)+3,45,w-6,37,c.panel,c.line,5);txt(x(i)+w/2,71,prev[i],20,c.ink,800);}
 txt(180,99,n?"Previous count "+(n-1)+" + 1":"No counters yet",11,c.muted,700);
 if(n>0){for(let i=width-1;i>=0;i--)if(prev[i]!==after[i])arrow(x(i)+w/2,83,x(i)+w/2,128,true);}
 for(let i=0;i<width;i++){rect(x(i)+3,130,w-6,44,after[i]==="1"?"#244d47":c.panel,after[i]!==prev[i]?c.amber:c.line,5);txt(x(i)+w/2,160,after[i],22,after[i]==="1"?c.mint:c.muted,800);}
 const carry=n>0&&n%2===0;txt(180,198,n===16?"Carry creates a new position":n===15?"Next count needs a fifth bit":carry?"Two groups exchange for one group twice as big.":n?"Ones place receives the new counter.":"Add one; watch the places change.",11,c.muted,700);
 txt(180,232,"Count = "+n,20,c.mint,800);
}
