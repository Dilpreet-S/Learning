// CP-008: bounded, replayable semantic state for M2, with genuine Python entry point.
function m2World(root,s,d,discover){
 const list=M2_SCENES[s.id],v=d.m2Visual??={scene:0,variant:0,frame:0};
 if(!Number.isInteger(v.scene)||v.scene<0||v.scene>=list.length)v.scene=0;
 if(v.variant!==0&&v.variant!==1)v.variant=0;
 const p=sprintPanel(root,discover?"Build intuition":"Trace the mechanism"),body=sprintEl("div",undefined,"representation-scene");p.append(body);
 function draw(){
  body.replaceChildren();const [kind,title,explain]=list[v.scene],m=m2Experiment(s.id,kind,v.variant);
  v.frame=Math.max(0,Math.min(m.frames.length-1,Number.isInteger(v.frame)?v.frame:0));const f=m.frames[v.frame];
  body.append(sprintEl("small","SCENE "+(v.scene+1)+" / "+list.length+" · STEP "+(v.frame+1)+" / "+m.frames.length,"sprint-eyebrow"),sprintEl("h3",title));sprintText(body,explain);
  const canvas=sprintEl("div",undefined,"vw-canvas");body.append(canvas);m2Draw(canvas,f.view,title);
  const caption=sprintEl("p",f.caption,"vw-caption");caption.id="m2-step-caption";body.append(caption);
  const controls=sprintEl("div",undefined,"sprint-actions");
  function button(label,fn,disabled=false){const b=sprintButton(label,()=>{fn();sprintPersist();draw();});b.disabled=disabled;controls.append(b);}
  button("Case A",()=>{v.variant=0;v.frame=0;});button("Case B",()=>{v.variant=1;v.frame=0;});button("Rewind",()=>v.frame=0,v.frame===0);button("Previous step",()=>v.frame--,v.frame===0);button("Next step",()=>v.frame++,v.frame===m.frames.length-1);button("Last step",()=>v.frame=m.frames.length-1,v.frame===m.frames.length-1);
  body.append(controls);
  const code=sprintEl("div",undefined,"foundation-code sprint-code");m.code.split("\n").forEach((line,i)=>{const el=sprintEl("div",undefined,"foundation-line"+(i===f.line?" active":""));el.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(el);});body.append(code);
  sprintText(body,"Semantic snapshots and illustrative source highlight, not live interpreter events. Run the complete program to verify output.","muted");
  const out=sprintEl("pre",v.frame===m.frames.length-1?"Expected console: "+m.output:"Predict the result before the final step.","foundation-output");out.id="m2-expected";body.append(out);
  body.append(sprintButton("Try real Python",()=>openCheckoutScriptLab(m.code)));
  const nav=sprintEl("div",undefined,"sprint-actions");
  button("Previous concept",()=>{v.scene--;v.frame=0;v.variant=0;},v.scene===0);
  nav.append(sprintButton(v.scene===list.length-1?(discover?"Trace →":"Practice →"):"Next concept →",()=>{if(v.scene===list.length-1){v.scene=0;v.frame=0;v.variant=0;d.trace=0;sprintMove(discover?1:2);}else{v.scene++;v.frame=0;v.variant=0;sprintPersist();draw();}},"primary"));body.append(nav);
 }
 draw();
}
function m2Draw(root,view,title){
 const h=view.type==="rows"?Math.max(226,Math.ceil(view.items.length/2)*57+35):226,svg=visualCanvas(root,title,h);
 const text=(x,y,t)=>visualText(svg,x,y,t,"vw-code"),box=(x,y,w,h,l,val,on)=>visualBox(svg,x,y,w,h,l,val,on);
 const line=(x,y,x2,y2,on)=>visualLine(svg,x,y,x2,y2,on);
 const items=view.items||[],active=view.active||[];
 if(view.type==="array"){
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
  const max=view.max,px=k=>35+290*k/max,py=k=>177-145*k/(max*max);
  svg.append(visualSVG("path",{d:"M35 25V177H330",fill:"none",stroke:"currentColor"}));
  [[k=>k,"#81e6d9"],[k=>k*k,"#d5a15d"],[k=>Math.floor(Math.log2(k))+1,"#8ba7e8"]].forEach(([fn,color])=>{
   const points=Array.from({length:view.n},(_,i)=>px(i+1)+","+py(fn(i+1))).join(" ");
   svg.append(visualSVG("polyline",{points,fill:"none",stroke:color,"stroke-width":3}));svg.append(visualSVG("circle",{cx:px(view.n),cy:py(fn(view.n)),r:4,fill:color}));});
  text(180,199,"n="+view.n+" · linear "+view.counts[0]+" · pairs "+view.counts[1]);text(180,217,"halving steps "+view.counts[2]);return;
 }else if(view.type==="graph"){
  const positions=view.positions??Object.fromEntries(view.nodes.map((n,i)=>[n,[50+((i%3)*125),45+Math.floor(i/3)*85]]));
  for(const [a,b] of view.edges){const p=positions[a],q=positions[b];if(!p||!q)continue;const dx=q[0]-p[0],dy=q[1]-p[1],dist=Math.hypot(dx,dy)||1;if(["Explore breadth by breadth","Follow a path, then backtrack","Find disconnected regions"].includes(title)){svg.append(visualSVG("line",{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:"currentColor","stroke-opacity":".6","stroke-width":2}));}else line(p[0]+19*dx/dist,p[1]+19*dy/dist,q[0]-19*dx/dist,q[1]-19*dy/dist,active.includes(a)||active.includes(b));}
  view.nodes.forEach((n,i)=>{const [x,y]=positions[n];svg.append(visualSVG("circle",{cx:x,cy:y,r:20,class:"vw-node"+((active.includes(n)||view.seen?.includes(n))?" vw-active":"")}));text(x,y+4,view.nodeLabels?.[i]??n);});
 }else if(view.type==="vectors"){
  const px=x=>180+x*26,py=y=>106-y*26;
  for(let k=-4;k<=4;k++){svg.append(visualSVG("path",{d:"M"+px(k)+" 8V202 M60 "+py(k)+"H300",stroke:"currentColor","stroke-opacity":".13",fill:"none"}));}
  svg.append(visualSVG("path",{d:"M60 106H300 M180 8V202",stroke:"currentColor",fill:"none"}));
  for(const [i,a] of view.arrows.entries()){const color=["#81e6d9","#d5a15d","#8ba7e8"][i%3];const x1=px(a.a[0]),y1=py(a.a[1]),x2=px(a.b[0]),y2=py(a.b[1]);svg.append(visualSVG("line",{x1,y1,x2,y2,stroke:color,"stroke-width":3}));const angle=Math.atan2(y2-y1,x2-x1);svg.append(visualSVG("polygon",{points:[[x2,y2],[x2-9*Math.cos(angle-.5),y2-9*Math.sin(angle-.5)],[x2-9*Math.cos(angle+.5),y2-9*Math.sin(angle+.5)]].map(a=>a.join(",")).join(" "),fill:color}));text(x2+12,y2-6,a.label);}
 }
 if(view.extra)text(180,h-8,view.extra);
}
