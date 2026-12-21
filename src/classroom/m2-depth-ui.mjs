// CP-008: bounded, replayable semantic state for M2, with genuine Python entry point.
function m2World(root,s,d,discover){
 const list=M2_SCENES[s.id],v=d.m2Visual??={scene:0,variant:0,frame:0};
 if(!Number.isInteger(v.scene)||v.scene<0||v.scene>=list.length)v.scene=0;
 if(v.variant!==0&&v.variant!==1)v.variant=0;
 const p=sprintPanel(root,discover?"Build intuition":"Trace the mechanism");
 const story=M2_STORY[s.id];if(story){const context=sprintEl("details",undefined,"vw-deeper");context.open=v.scene===0&&discover;context.append(sprintEl("summary","Where this fits in the dispatch story"));sprintText(context,story[0]);sprintText(context,story[1],"muted");p.append(context);}
 const body=sprintEl("div",undefined,"representation-scene");p.append(body);
 function draw(){
  body.replaceChildren();const [kind,title,explain]=list[v.scene],m=m2Experiment(s.id,kind,v.variant,v.custom??null);
  v.frame=Math.max(0,Math.min(m.frames.length-1,Number.isInteger(v.frame)?v.frame:0));const f=m.frames[v.frame];
  body.append(sprintEl("small","SCENE "+(v.scene+1)+" / "+list.length+" · STEP "+(v.frame+1)+" / "+m.frames.length,"sprint-eyebrow"),sprintEl("h3",title));sprintText(body,explain);
  const canvas=sprintEl("div",undefined,"vw-canvas");body.append(canvas);m2Draw(canvas,f.view,title);
  const caption=sprintEl("p",f.caption,"vw-caption");caption.id="m2-step-caption";body.append(caption);
  const task=M2_TRANSFER_TASKS.find(t=>t.child===s.id+"."+kind),principle=sprintEl("details");principle.append(sprintEl("summary","Why this works · changed contract"));
  if(task){sprintText(principle,"Transfer question: "+task.title+". "+task.prompt);sprintText(principle,"Reasoning: "+task.why);sprintText(principle,"Counterexample to examine: "+task.trap,"muted");body.append(principle);}
  const transition=M2_CONCEPT_BRIDGES[kind];
  const controls=sprintEl("div",undefined,"sprint-actions");
  function button(label,fn,disabled=false){const b=sprintButton(label,()=>{fn();sprintPersist();draw();});b.disabled=disabled;controls.append(b);}
  button("Case A",()=>{v.variant=0;v.frame=0;v.custom=null;});button("Case B",()=>{v.variant=1;v.frame=0;v.custom=null;});button("Rewind",()=>v.frame=0,v.frame===0);button("Previous step",()=>v.frame--,v.frame===0);button("Next step",()=>v.frame++,v.frame===m.frames.length-1);button("Last step",()=>v.frame=m.frames.length-1,v.frame===m.frames.length-1);
  body.append(controls);
  if(["merge-sort","quick-sort","path","trie","union-find","vector","dot","matrix","matrix-product","sampling","bounds","scan","shift","bucket","rehash"].includes(kind)){
   const details=sprintEl("details");details.append(sprintEl("summary","Change the input"));
   const input=sprintEl("input");input.type="text";input.maxLength=100;input.id="m2-custom-input";input.setAttribute("aria-label","Custom experiment input");
   input.value=v.custom==null?({"merge-sort":v.variant?'[[2,"Z"],[1,"A"],[2,"B"],[1,"Y"]]':"[8,3,5,1]","quick-sort":"[8,3,5,1]","path":"[0,1,2,3,4]","trie":"car","union-find":"[[0,1],[2,3],[0,2]]",vector:"[[2,1],[1,2]]",dot:"[[2,1],[1,2]]",matrix:"[[[2,1],[0,1]],[2,1]]","matrix-product":"[[[1,2,3]],[[1,0],[0,1],[1,1]]]",sampling:"[4,16,64]",bounds:"[[3,8,1,6,5],9]",scan:"[[4,2,4,7,9],4]",shift:"[[2,4,6,8],2,5]",bucket:"[[1,5,9,2],4]",rehash:"[[1,5,9,2],7]"}[kind]):kind==="trie"?v.custom:JSON.stringify(v.custom);
   sprintText(details,kind==="path"?"Choose undirected edge IDs: 0 A-B, 1 A-C, 2 B-D, 3 C-D, 4 D-E, 5 B-E. Enter a JSON list.":kind==="union-find"?"Enter a JSON list of pairs with node IDs 0–5.":kind==="trie"?"Enter a lowercase word or prefix.":["vector","dot"].includes(kind)?"Enter two two-dimensional vectors with integer coordinates from −3 to 3. Try b = [0,0] or [0,2].":["bounds","scan"].includes(kind)?"Enter [array of up to 8 integers, target]. Try an empty array or duplicate matches.":kind==="shift"?"Enter [array of up to 8 integers, insertion index, value].": ["bucket","rehash"].includes(kind)?"Enter [up to eight nonnegative integer keys, final capacity from 1 to 8].":"matrix"===kind?"Enter [2×2 matrix, two-coordinate vector] with integers −3 to 3.":kind==="matrix-product"?"Enter two rectangular matrices, 1–3 rows and columns, matching inner dimensions.":kind==="sampling"?"Enter three sample sizes from 1 to 256 (e.g. [4,16,64]); probabilities come from the exact fair-coin model.":kind==="merge-sort"?"Enter up to eight integers (-99 to 99), or up to four [priority, unique uppercase label] records. Example: [[2,\"Z\"],[1,\"A\"],[2,\"B\"],[1,\"Y\"]].":"Enter a JSON array of at most eight integers (-99 to 99).","muted");
   const msg=sprintEl("p");msg.setAttribute("role","status");
   details.append(input,sprintButton("Apply custom input",()=>{try{const value=kind==="trie"?input.value:JSON.parse(input.value);m2Experiment(s.id,kind,v.variant,value);v.custom=value;v.frame=0;sprintPersist();draw();}catch(e){msg.textContent=e.message;}}),msg);body.append(details);
  }
  const code=sprintEl("div",undefined,"foundation-code sprint-code");m.code.split("\n").forEach((line,i)=>{const el=sprintEl("div",undefined,"foundation-line"+(i===f.line?" active":""));el.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(el);});body.append(code);
  sprintText(body,"Semantic snapshots and illustrative source highlight, not live interpreter events. Run the complete program to verify output.","muted");
  const out=sprintEl("pre",v.frame===m.frames.length-1?"Expected console: "+m.output:"Predict the result before the final step.","foundation-output");out.id="m2-expected";body.append(out);
  body.append(sprintButton("Try real Python",()=>openCheckoutScriptLab(m.code)),sprintButton("Replay actual Python events",()=>openPythonTraceLab(m.code,{references:true,prediction:"Predict the result of "+title.toLowerCase()+" on this input. Which local names or data structures change before the result is printed?"})));
  if(["recursion","recursive-tree","merge-sort","quick-sort","tree"].includes(kind))body.append(sprintButton("Replay actual call stack",()=>openPythonTraceLab(m.code,{references:true,stack:true,prediction:"Predict which caller remains suspended and which return value flows back."})));
  const nav=sprintEl("div",undefined,"sprint-actions");
  const back=sprintButton("Previous concept",()=>{v.scene--;v.frame=0;v.variant=0;v.custom=null;sprintPersist();draw();});back.disabled=v.scene===0;nav.append(back);if(transition&&v.frame===m.frames.length-1)sprintText(body,transition,"muted");
  nav.append(sprintButton(v.scene===list.length-1?(discover?"Trace →":"Practice →"):"Next concept →",()=>{if(v.scene===list.length-1){v.scene=0;v.frame=0;v.variant=0;v.custom=null;d.trace=0;sprintMove(discover?1:2);}else{v.scene++;v.frame=0;v.variant=0;v.custom=null;sprintPersist();draw();}},"primary"));body.append(nav);
 }
 draw();
}
function m2Draw(root,view,title){
 const h=view.type==="matrix-product"?Math.max(104,Math.max(view.left.length,view.right.length,view.result.length)*39+36):view.type==="hash-buckets"?Math.max(116,Math.ceil(view.buckets.length/2)*52+54):view.type==="array"?Math.max(106,Math.ceil(Math.max(1,view.items.length)/8)*58+40):view.type==="sort-tree"?Math.max(226,(1+Math.max(...view.nodes.map(n=>n.depth)))*58+35):view.type==="rows"?Math.max(102,Math.ceil(view.items.length/2)*57+35):226,svg=visualCanvas(root,title,h);
 const text=(x,y,t)=>visualText(svg,x,y,t,"vw-code"),box=(x,y,w,h,l,val,on)=>visualBox(svg,x,y,w,h,l,val,on);
 const line=(x,y,x2,y2,on)=>visualLine(svg,x,y,x2,y2,on);
 const items=view.items||[],active=view.active||[];
 const describe=()=>view.type==="array"?(items.map((x,i)=>"index "+i+": "+x+(active.includes(i)?" (active)":"")).join("; ")||"Empty array"):view.type==="stack"?"Bottom to top: "+items.join(", "):view.type==="rows"||view.type==="bars"?items.map(([k,v])=>k+": "+v).join("; "):view.type==="graph"?"Nodes: "+view.nodes.join(", ")+"; edges: "+view.edges.map(e=>e.join(" to ")).join(", ")+"; active: "+active.join(", ")+"; visited: "+(view.seen??[]).join(", ")+(view.path?.length?"; recovered path: "+view.path.join(" → "):""):view.type==="sort-tree"?view.nodes.map(n=>n.id+": "+n.values.map(String).join(", ")+" ("+n.status+")").join("; "):"";
 const equivalent=describe();if(equivalent)svg.setAttribute("aria-label",title+". "+equivalent+". "+(view.extra||""));
 if(equivalent){const detail=sprintEl("details");detail.append(sprintEl("summary","Read current diagram as text"));sprintText(detail,equivalent+". "+(view.extra||""));root.append(detail);}
 if(view.type==="sort-tree"){
  const pos={};for(const depth of [...new Set(view.nodes.map(n=>n.depth))]){const group=view.nodes.filter(n=>n.depth===depth);group.forEach((n,i)=>pos[n.id]=[(i+.5)*360/group.length,10+depth*58,Math.min(155,340/group.length)]);}
  for(const [a,b] of view.edges){const p=pos[a],q=pos[b];line(p[0],p[1]+42,q[0],q[1],active.includes(a)||active.includes(b));}
  view.nodes.forEach(n=>{const [x,y,w]=pos[n.id];box(x-w/2,y,w,42,n.status,n.values.map(x=>Array.isArray(x)?x[0]+"·"+x[1]:x).join(",")||"∅",active.includes(n.id));});
 }else if(view.type==="merge-runs"){
  const rows=[["Left remaining",view.left],["Right remaining",view.right],["Merged output",view.output]];
  rows.forEach(([name,records],i)=>{
   const y=8+i*65;text(180,y+11,name);
   if(!records.length)text(180,y+40,"∅");
   records.forEach(([key,label],j)=>box(36+j*74,y+18,67,40,"Ticket "+label,key,i===2?label===view.chosen:j===0&&view.chosen===null));
  });
  // Text equivalent remains outside SVG, and the caption states why a tie selects left.
  const summary=rows.map(([name,records])=>name+": "+(records.map(([key,label])=>key+"·"+label).join(", ")||"empty")).join("; ");
  svg.setAttribute("aria-label",title+". "+summary);
 }else if(view.type==="hash-buckets"){
  if(view.key!==null){text(180,13,view.key+" mod "+view.capacity+" = "+view.bucket);}
  view.buckets.forEach((chain,i)=>{
   const x=11+(i%2)*175,y=26+Math.floor(i/2)*52;
   box(x,y,163,45,"bucket "+i,undefined,i===view.bucket);
   if(chain.length>4){text(x+81,y+30,chain.slice(0,4).join(" → "));text(x+81,y+42,chain.slice(4).join(" → "));}
   else text(x+81,y+34,chain.length?chain.join(" → "):"empty");
  });
  const summary=view.buckets.map((chain,i)=>"bucket "+i+": "+(chain.join(", ")||"empty")+(i===view.bucket?" (selected)":"")).join("; ");
  svg.setAttribute("aria-label",title+". "+summary+". "+view.extra);
  const detail=sprintEl("details");detail.append(sprintEl("summary","Read current diagram as text"));sprintText(detail,summary);root.append(detail);
 }else if(view.type==="array"){
  const cols=Math.min(8,Math.max(1,items.length)),w=336/cols;
  if(!items.length)text(180,70,"Empty");
  items.forEach((x,i)=>{const c=i%cols,r=Math.floor(i/cols);box(12+c*w,20+r*58,w-4,52,String(i),x,active.includes(i));});
 }else if(view.type==="stack"){
  if(!items.length)text(180,70,"Empty stack");
  items.forEach((x,i)=>box(75,160-i*35,210,33,i===items.length-1?"top":"",x,i===items.length-1)); 
 }else if(view.type==="rows"){
  items.forEach(([a,b],i)=>box(10+(i%2)*175,10+Math.floor(i/2)*57,165,52,String(a),b,true));
 }else if(view.type==="bars"){
  const max=Math.max(0.0001,...items.map(x=>x[1])),w=320/Math.max(1,items.length);
  items.forEach(([label,value],i)=>{const x=20+i*w,bh=125*value/max;svg.append(visualSVG("rect",{x:x+10,y:155-bh,width:w-20,height:bh,rx:3,class:"vw-node vw-active"}));text(x+w/2,Math.max(15,149-bh),value);text(x+w/2,175,label);});
 }else if(view.type==="growth"){
  const max=view.max,px=k=>48+280*k/max,py=k=>148-119*k/(max*max);
  svg.append(visualSVG("path",{d:"M48 29V148H328",fill:"none",stroke:"currentColor"}));
  [[k=>k,"#81e6d9"],[k=>k*k,"#d5a15d"],[k=>Math.floor(Math.log2(k))+1,"#8ba7e8"]].forEach(([fn,color])=>{
   const points=Array.from({length:view.n},(_,i)=>px(i+1)+","+py(fn(i+1))).join(" ");
   svg.append(visualSVG("polyline",{points,fill:"none",stroke:color,"stroke-width":3}));svg.append(visualSVG("circle",{cx:px(view.n),cy:py(fn(view.n)),r:4,fill:color}));});
  svg.append(visualSVG("text",{x:10,y:17,"text-anchor":"start",class:"vw-label"},"Operations"));
  text(35,34,max*max);text(34,151,0);
  text(48,164,0);text(328,164,max);text(180,179,"Input size n");
  const labels=[["Scan",view.counts[0],"#81e6d9"],["Pairs",view.counts[1],"#d5a15d"],["Halve",view.counts[2],"#8ba7e8"]];
  labels.forEach(([label,count,color],i)=>{const x=40+i*112;svg.append(visualSVG("circle",{cx:x-5,cy:201,r:4,fill:color}));svg.append(visualSVG("text",{x:x+4,y:205,"text-anchor":"start",class:"vw-label"},label+" "+count));});
  svg.setAttribute("aria-label","Input size "+view.n+": "+labels.map(([name,count])=>name+" "+count+" operations").join("; ")+". Both axes use linear scales.");
  return;
 }else if(view.type==="graph"){
  const positions=view.positions??Object.fromEntries(view.nodes.map((n,i)=>[n,[50+((i%3)*125),45+Math.floor(i/3)*85]]));
  for(const [a,b] of view.edges){const p=positions[a],q=positions[b];if(!p||!q)continue;const dx=q[0]-p[0],dy=q[1]-p[1],dist=Math.hypot(dx,dy)||1;if(["Explore breadth by breadth","Follow a path, then backtrack","Find disconnected regions","Recover a shortest route"].includes(title)){svg.append(visualSVG("line",{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:"currentColor","stroke-opacity":".6","stroke-width":2}));}else line(p[0]+19*dx/dist,p[1]+19*dy/dist,q[0]-19*dx/dist,q[1]-19*dy/dist,active.includes(a)||active.includes(b));}
  for(const [a,b] of view.predecessors??[]){const p=positions[a],q=positions[b],dx=q[0]-p[0],dy=q[1]-p[1],dist=Math.hypot(dx,dy)||1;line(p[0]+21*dx/dist,p[1]+21*dy/dist,q[0]-21*dx/dist,q[1]-21*dy/dist,true);}
  for(let i=1;i<(view.path??[]).length;i++){const p=positions[view.path[i-1]],q=positions[view.path[i]];svg.append(visualSVG("line",{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:"#81e6d9","stroke-width":6,"stroke-opacity":".8"}));}
  view.nodes.forEach((n,i)=>{const [x,y]=positions[n];svg.append(visualSVG("circle",{cx:x,cy:y,r:20,class:"vw-node"+((active.includes(n)||view.seen?.includes(n))?" vw-active":"")}));text(x,y+4,view.nodeLabels?.[i]??n);});
 }else if(view.type==="matrix-product"){
  const groups=[["A",view.left,8],["B",view.right,128],["AB",view.result,248]],cell=31;
  groups.forEach(([name,m,x],index)=>{
   text(x+49,15,name+" · "+m.length+"×"+m[0].length);
   m.forEach((row,i)=>row.forEach((val,j)=>{
    const selected=view.focus&&(index===0?i===view.focus[0]:index===1?j===view.focus[1]:i===view.focus[0]&&j===view.focus[1]);
    box(x+j*cell,26+i*39,cell-2,36,"",val===null?"·":val,selected);
   }));
  });
  const summary=groups.map(([name,m])=>name+" "+m.map(r=>"["+r.map(v=>v===null?"uncomputed":v).join(", ")+"]").join(" ")).join("; ")+". "+view.extra;
  svg.setAttribute("aria-label",title+". "+summary);const detail=sprintEl("details");detail.append(sprintEl("summary","Read current diagram as text"));sprintText(detail,summary);root.append(detail);
 }else if(view.type==="sampling"){
  const x=i=>34+i*29,y=p=>152-p*120;
  svg.append(visualSVG("path",{d:"M34 25V152H328",fill:"none",stroke:"currentColor"}));
  view.bins.forEach((p,i)=>svg.append(visualSVG("rect",{x:x(i)-4,y:y(p),width:8,height:152-y(p),rx:2,class:"vw-node vw-active"})));
  text(18,32,"1");text(18,151,"0");text(34,168,"0");text(179,168,".5");text(324,168,"1");text(180,190,"Fraction of heads");
  const summary="n="+view.n+"; probability mass in nearest tenth buckets from 0 to 1: "+view.bins.map(x=>Number(x.toFixed(4))).join(", ")+". "+view.extra;
  svg.setAttribute("aria-label",title+". "+summary);const detail=sprintEl("details");detail.append(sprintEl("summary","Read exact probability buckets"));sprintText(detail,summary);root.append(detail);
 }else if(view.type==="vectors"){
  const maximum=Math.max(4,...view.arrows.flatMap(a=>[...a.a,...a.b].map(Math.abs)));
  const edge=Math.ceil(maximum),unit=76/edge,px=x=>180+x*unit,py=y=>104-y*unit;
  for(let k=-edge;k<=edge;k++){svg.append(visualSVG("path",{d:"M"+px(k)+" 22V184 M75 "+py(k)+"H285",stroke:"currentColor","stroke-opacity":".13",fill:"none"}));}
  svg.append(visualSVG("path",{d:"M75 104H285 M180 20V184",stroke:"currentColor",fill:"none"}));
  text(302,109,"x");text(186,17,"y");
  const keys=[];
  for(const [i,a] of view.arrows.entries()){const color=["#81e6d9","#d5a15d","#8ba7e8","#f9ec8c"][i%4];const x1=px(a.a[0]),y1=py(a.a[1]),x2=px(a.b[0]),y2=py(a.b[1]),dist=Math.hypot(x2-x1,y2-y1);svg.append(visualSVG("line",{x1,y1,x2,y2,stroke:color,"stroke-width":a.guide?2:3,"stroke-dasharray":a.guide?"4 3":"none"}));
   if(dist<.01){svg.append(visualSVG("circle",{cx:x2,cy:y2,r:4,fill:color}));}
   else if(!a.guide){const angle=Math.atan2(y2-y1,x2-x1);svg.append(visualSVG("polygon",{points:[[x2,y2],[x2-9*Math.cos(angle-.5),y2-9*Math.sin(angle-.5)],[x2-9*Math.cos(angle+.5),y2-9*Math.sin(angle+.5)]].map(a=>a.join(",")).join(" "),fill:color}));}
   keys.push([a.label,color,a.a,a.b]);
  }
  keys.forEach(([label,color],i)=>{const x=28+i*83;svg.append(visualSVG("circle",{cx:x,cy:192,r:4,fill:color}));svg.append(visualSVG("text",{x:x+9,y:196,"text-anchor":"start",class:"vw-label"},label));});
  const extract=keys.map(([key,,from,to])=>key+" from "+from.map(x=>Number(x.toFixed(3))).join(",")+" to "+to.map(x=>Number(x.toFixed(3))).join(",")).join("; ");
  svg.setAttribute("aria-label",title+". "+extract+". "+(view.extra||""));
  const equivalence=sprintEl("p",extract,"muted");root.append(equivalence);

 }
 if(view.extra)text(180,h-8,view.extra);
}
