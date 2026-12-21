// Topic-specific geometry plus a shared sequential scene shell.
function localFoundationChapter(id){const spec=CHECKOUT_FOUNDATIONS[id];return spec?{question:spec.question}:null;}
function localFoundationTraceLimit(id){return CHECKOUT_FOUNDATIONS[id]?.traceCount??3;}
function localFoundationWorld(root,s,d,discover){
 const spec=CHECKOUT_FOUNDATIONS[s.id],v=d.checkoutFoundation??={scene:0,n:5,member:true,other:false,variant:0};
 if(!Number.isInteger(v.n)||v.n<0||v.n>15)v.n=5;if(typeof v.member!=="boolean")v.member=true;if(!Number.isInteger(v.scene)||v.scene<0||v.scene>=spec.scenes.length)v.scene=0;
 const basketCount=()=>Number.isInteger(v.bridgeCount)&&v.bridgeCount>=0&&v.bridgeCount<=3?v.bridgeCount:3;
 const traceCount=()=>s.id==="loops-08"?basketCount()+2:spec.traceCount;
 if(!Number.isInteger(d.trace)||d.trace<0||d.trace>=traceCount())d.trace=0;
 const p=sprintPanel(root,discover?spec.title:"Trace the Python program"),frame=sprintEl("div",undefined,"representation-scene");p.append(frame);if(s.id==="loops-08")p.classList.add("grocery-story-panel");
 const nav=sprintEl("div",undefined,"sprint-actions"),prev=sprintButton("← Back",()=>go(-1)),next=sprintButton("Next →",()=>go(1),"primary");nav.append(prev,next,sprintButton("Write a question",()=>$("sprint-park").click()));p.append(nav);
 const depth=sprintEl("details",undefined,"vw-deeper");depth.append(sprintEl("summary","Explore deeper · reasoning and reference"));sprintText(depth,spec.depth);const link=sprintEl("a","Python language reference (optional)");link.href=spec.source;link.target="_blank";link.rel="noopener noreferrer";depth.append(link);p.append(depth);
 function go(delta){if(discover){if(v.scene===spec.scenes.length-1&&delta>0){d.trace=0;sprintMove(1);return;}v.scene=Math.max(0,Math.min(spec.scenes.length-1,v.scene+delta));v.iteration=0;v.flowStep=0;v.indexDemo=0;v.editState=0;v.edited=false;v.variant=0;}else{if(d.trace===traceCount()-1&&delta>0){sprintMove(2);return;}d.trace=Math.max(0,Math.min(traceCount()-1,d.trace+delta));}sprintPersist();draw();}
 function draw(){
  frame.replaceChildren();
  const [title,explanation,kind]=discover?spec.scenes[v.scene]:["Follow the active line","Predict the next state before stepping.","trace"];
  frame.append(sprintEl("small",discover?"SCENE "+(v.scene+1)+" / "+spec.scenes.length:"FRAME "+(d.trace+1)+" / "+traceCount(),"sprint-eyebrow"),sprintEl("h3",title));sprintText(frame,explanation);
  const m=checkoutFoundationTrace(s.id,v.n,v.member,discover?0:d.trace,basketCount());
  const controls=sprintEl("div",undefined,"sprint-actions");
  function action(label,fn){controls.append(sprintButton(label,()=>{const before=v.variant;fn();if(v.variant!==before)v.flowStep=0;sprintPersist();draw();}));}
  function range(label){const l=sprintEl("label",label+": "+v.n),input=sprintEl("input");input.id="foundation-scene-value";l.htmlFor=input.id;input.type="range";input.min="0";input.max="15";input.step="1";input.value=String(v.n);input.setAttribute("aria-label",label);input.onchange=()=>{v.n=Number(input.value);v.flowStep=0;sprintPersist();draw();};controls.append(l,input);}
  const canvas=sprintEl("div",undefined,"vw-canvas");frame.append(canvas);const svg=visualCanvas(canvas,title,226);
  const box=(x,y,w,h,t,val,active=false)=>visualBox(svg,x,y,w,h,t,val,active);
  const text=(x,y,str)=>visualText(svg,x,y,str,"vw-code");
  const arrow=(x,y,x2,y2,active=true)=>visualLine(svg,x,y,x2,y2,active);
  let source="",caption="";
  function code(lines,active=-1){const pane=sprintEl("div",undefined,"foundation-code sprint-code");lines.forEach((line,i)=>{const e=sprintEl("div",undefined,"foundation-line"+(i===active?" active":""));e.append(sprintEl("small",String(i+1)),sprintEl("span",line));pane.append(e);});frame.append(pane);}
  function binding(old,price,original,result,phase){
   m1BindingDiagram(svg,{names:[["price",price],...(old!==null?[["old_price",old]]:[])],values:[original,...(result!==null?[result]:[])],phase});
  }
  function packs(showResult=true){m1PackingDiagram(svg,v.n,showResult);}
  function boolGraph(a,b,op,stage=2,rightLabel="member",errorOperand=false){m1LogicDiagram(svg,{a,b,op,stage,rightLabel,errorOperand});}
  function branchGraph(pass,stage=3,strict=false){m1BranchDiagram(svg,{pass,stage,condition:strict?"count > 5":"count >= 5",yes:"DISCOUNT",no:"REGULAR",join:"PRINT RECEIPT"});}
  function sequence(items,selected=-1,labels=true){m1SequenceStrip(svg,items,selected,labels);}
  function accumulation(items,k,total,current,label="Running total"){groceryCheckoutStory(svg,{items:items.slice(0,3),k,total,mode:label==="Running count"?"count":"scan"});}
  function listGraph(raw,work,copy,noneBinding=false){m1ListIdentity(svg,{raw,work,copy,noneBinding});}
  function flow(nodes,active){
   const stepped=active===undefined&&discover;
   if(stepped)active=Math.min(nodes.length-1,Math.max(0,Number.isInteger(v.flowStep)?v.flowStep:0));
   else if(active===undefined)active=nodes.length-1;
   m1DataPipeline(svg,nodes,active,stepped);
   if(stepped){if(active>0)action("Previous stage",()=>v.flowStep=active-1);action(active===nodes.length-1?"Replay stages":"Reveal next stage",()=>v.flowStep=active===nodes.length-1?0:active+1);}
  }
  function callGraph(n,returns,step){m1FunctionDiagram(svg,{n,returns,step});}
  if(kind==="trace"){source=m.lines.join("\n");caption=m.caption;
   if(s.id==="variables-04"){binding(m.old,m.price,m.value,m.result,m.phase);}
   if(s.id==="operators-05"){
    if(d.trace===0)packs(false);
    else if(d.trace===1)flow([["Scanned",v.n+" loose items"],["Complete groups",m.q+" groups of 4"],["Leftover","Not computed"]],1);
    else if(d.trace===2)flow([["Scanned",v.n+" loose items"],["Grouped",m.q*4+" in packs"],["Leftover",m.r+" loose"]],2);
    else flow([["Display",m.output],["Reconstruct",m.q+" × 4 + "+m.r],["Original count",v.n]],2);
   }
   if(s.id==="boolean-06"){boolGraph(m.pass,m.member,"and",d.trace);}
   if(s.id==="conditions-07"){if(d.trace===0){box(80,55,200,80,"Basket count",v.n,true);}else branchGraph(m.pass,d.trace);}
   if(s.id==="loops-08")groceryCheckoutStory(svg,{items:m.items,k:m.k,total:m.total,mode:"scan"});
   if(s.id==="collections-09"){sequence(m.items,m.selected);if(d.trace>=1)box(20,125,150,61,"first",m.items[0],true);if(d.trace>=2)box(190,125,150,61,"last",m.items[2],true);}
   if(s.id==="references-10"){listGraph(m.raw,m.work,m.copy);action(m.copy?"Use shared reference":"Use shallow copy",()=>v.member=!v.member);}
   if(s.id==="functions-11"){callGraph(v.n,m.returns,d.trace);action(m.returns?"Print only":"Return value",()=>v.member=!v.member);}
   if(s.id==="exceptions-12"){m1ExceptionDiagram(svg,{input:m.input,valid:m.valid,handled:true,step:d.trace});action(m.valid?"Use invalid text":"Use valid text",()=>v.member=!v.member);}
   if(s.id==="modules-13"){m1ReceiptPipeline(svg,m.a,m.b,d.trace);}
   range(s.id==="variables-04"?"Price":s.id==="loops-08"||s.id==="collections-09"||s.id==="references-10"?"First price":"Item count");if(s.id==="boolean-06")action(v.member?"Membership valid":"Membership invalid",()=>v.member=!v.member);
   code(m.lines,m.line);
  }else if(kind==="reuse"){m1ReusePrice(svg,v.n,!!v.variant);source=v.variant?"price = "+v.n+"\nprint(price, price)":"print("+v.n+", "+v.n+")";range("Price");action(v.variant?"Repeat literal":"Use one name",()=>v.variant=v.variant?0:1);caption=v.variant?"Change the single named value; both uses read it.":"Two identical literals repeat the value in source; change both if the price changes.";}
  else if(["bind","alias","assign","augmented"].includes(kind)){const updated=kind==="assign"||kind==="augmented";const newPrice=updated&&v.variant===1;binding(kind==="bind"?null:v.n,newPrice?v.n+2:v.n,v.n,updated?v.n+2:null,newPrice?"Binding changed":updated?"Right side evaluated":"Names refer to one value");source=kind==="bind"?"price = "+v.n:kind==="alias"?"price = "+v.n+"\nold_price = price": "price = "+v.n+"\nold_price = price\n"+(kind==="augmented"?"price += 2":"price = price + 2")+"\nprint(old_price, price)";range("Price");if(updated)action(newPrice?"Reset binding":"Apply assignment",()=>v.variant=newPrice?0:1);}
  else if(kind==="types"){const str=v.variant===1;box(12,63,140,68,"name","price",true);arrow(152,97,205,97);box(205,63,140,68,str?"str":"int",str?"'5'":5,true);source=str?"price = 5\nprice = '5'\nprint(type(price))":"price = 5\nprint(type(price))";action(str?"Bind integer":"Bind text",()=>v.variant=str?0:1);}
  else if(kind==="multiply"){m1ProductQuantity(svg,2,v.n);source="print(2 * "+v.n+")";range("Unit price");}
  else if(kind==="groups"||kind==="divide"){packs();range("Item count");source="print("+v.n+" / 4, "+v.n+" // 4, "+v.n+" % 4)";caption="/ gives "+(v.n/4)+"; // gives "+Math.floor(v.n/4)+"; % gives "+v.n%4+".";}
  else if(kind==="precedence"){const par=v.variant===1;m1ExpressionTree(svg,par);source=par?"print((2 + 3) * 4)":"print(2 + 3 * 4)";action(par?"Remove parentheses":"Add parentheses",()=>v.variant=par?0:1);}
  else if(kind==="negative"){const a=-v.n,q=Math.floor(a/4),r=a-q*4;for(let i=-16;i<=0;i+=4){const x=25+(i+16)*19;svg.append(visualSVG("line",{x1:x,y1:55,x2:x,y2:75,stroke:"currentColor"}));text(x,94,i);}svg.append(visualSVG("line",{x1:25,y1:65,x2:329,y2:65,stroke:"currentColor"}));const ax=25+(a+16)*19,qx=25+(q*4+16)*19;svg.append(visualSVG("circle",{cx:ax,cy:65,r:6,class:"vw-token"}));arrow(ax,112,qx,112);text(180,143,"Floor group: "+q+" × 4 = "+q*4);text(180,176,a+" = "+q*4+" + "+r);source="print("+a+" // 4, "+a+" % 4)";range("Credit magnitude");}
  else if(kind==="percentage"){const amount=v.n*4;m1DiscountArea(svg,v.n);source="print("+amount+" // 4)\nprint(2 ** 3)";range("Quarter value");caption="2 ** 3 means 2 × 2 × 2 = 8.";}
  else if(kind==="precision"){const exact=v.variant===1;box(15,25,330,63,exact?"Integer cents":"Binary floats",exact?"10 + 20":"0.1 + 0.2",true);arrow(180,88,180,125);box(15,125,330,61,"Actual result",exact?"30 cents":"0.30000000000000004",true);source=exact?"print(10 + 20)":"print(0.1 + 0.2)";action(exact?"Show floats":"Use integer cents",()=>v.variant=exact?0:1);caption="Decimal('0.1') is another option; construct from text to preserve that decimal value.";}
  else if(kind==="format"){box(20,27,145,68,"Value (int)",v.n,true);arrow(165,61,195,61);box(195,27,145,68,"Display (str)",v.n+" cents",true);text(180,145,"Formatting does not change price.");source="price = "+v.n+"\nprint(f'{price} cents')";range("Price");}
  else if(kind==="compare"){const pass=v.variant===1?v.n>5:v.n>=5;m1ThresholdDiagram(svg,v.n,v.variant===1,pass);range("Item count");action(v.variant===1?"Use >=":"Use >",()=>v.variant=v.variant===1?0:1);source="print("+v.n+(v.variant===1?" > ":" >= ")+"5)";}
  else if(["and","or","short"].includes(kind)){const op=kind==="or"||kind==="short"&&v.variant===1?"or":"and",short=kind==="short",pass=v.n>=5;boolGraph(pass,v.member,op,2,short?"1 / 0 > 0":"member",short);range("Item count");if(!short)action(v.member?"Membership valid":"Membership invalid",()=>v.member=!v.member);if(short)action(op==="and"?"Try or":"Try and",()=>v.variant=op==="and"?1:0);source="print("+v.n+" >= 5 "+op+" "+(short?"(1 / 0 > 0)":v.member?"True":"False")+")";if(short)caption=(op==="and"&&!pass||op==="or"&&pass)?"Division is skipped; no error.":"Division is evaluated; ZeroDivisionError.";}
  else if(kind==="not"){box(20,52,145,70,"Expired",v.member?"True":"False",v.member);arrow(165,87,195,87);box(195,52,145,70,"not expired",v.member?"False":"True",!v.member);source="print(not "+(v.member?"True":"False")+")";action(v.member?"Mark not expired":"Mark expired",()=>v.member=!v.member);}
  else if(kind==="truth"){const str=v.variant===1;box(15,25,155,65,"Left operand",str?"''":v.n,true);box(190,25,155,65,"Fallback","'default'",true);arrow(90,90,180,128);arrow(270,90,180,128);box(70,128,220,62,"left or fallback",str||!v.n?"'default'":v.n,true);source="print("+ (str?"''":v.n)+" or 'default')";range("Numeric input");action(str?"Use number":"Use empty text",()=>v.variant=str?0:1);}
  else if(["branch","ifelse","boundary"].includes(kind)){const strict=kind==="boundary"&&v.variant===1,pass=strict?v.n>5:v.n>=5;branchGraph(pass,3,strict);source="count = "+v.n+"\nif count "+(strict?">":">=")+" 5:\n    print('DISCOUNT')\nelse:\n    print('REGULAR')\nprint('RECEIPT')";range("Item count");if(kind==="boundary")action(strict?"Use >=":"Use >",()=>v.variant=strict?0:1);}
  else if(kind==="indent"){const outer=v.n>=5,inner=outer&&v.member;box(10,8,160,52,"count >= 5",outer?"True":"False",true);arrow(90,60,90,83,outer);box(10,83,160,52,"member",outer?(v.member?"True":"False"):"Not checked",outer);arrow(170,109,195,109,inner);box(195,83,155,52,"print MEMBER",inner?"Run":"Skip",inner);arrow(90,135,90,170,outer);arrow(272,135,272,170,inner);box(10,170,340,54,"Outside both blocks","print RECEIPT",true);source="if "+v.n+" >= 5:\n    if "+(v.member?"True":"False")+":\n        print('MEMBER')\nprint('RECEIPT')";caption="Output: "+(inner?"MEMBER, then ":"")+"RECEIPT.";range("Item count");action(v.member?"Membership valid":"Membership invalid",()=>v.member=!v.member);}
  else if(kind==="elif"||kind==="independent"){const independent=kind==="independent"&&v.variant===1;const first=v.n>=10,second=v.n>=5&&(independent||!first);box(20,15,150,65,"count >= 10",first?"Run":"Skip",first);box(190,15,150,65,"count >= 5",second?"Run":first&&!independent?"Not checked":"Skip",second);arrow(95,80,145,120,first);arrow(265,80,215,120,second);box(50,120,260,70,"Discount labels",first&&second?"LARGE + SMALL":first?"LARGE":second?"SMALL":independent?"No output":"NONE",true);source="count = "+v.n+"\nif count >= 10:\n    print('LARGE')\n"+(independent?"if":"elif")+" count >= 5:\n    print('SMALL')"+(independent?"":"\nelse:\n    print('NONE')");range("Item count");if(kind==="independent")action(independent?"Use if/elif":"Use separate ifs",()=>v.variant=independent?0:1);}
  else if(kind==="basket"){
   const count=basketCount();
   const index=Number.isInteger(v.bridgeIndex)&&v.bridgeIndex>=0&&v.bridgeIndex<=3?v.bridgeIndex:0;
   const shown=v.bridgeShown===true;
   const demo=checkoutSequenceBridge(v.n,count,index);
   groceryCheckoutStory(svg,{items:demo.items,index,shown,mode:"lookup"});
   function pick(id,label,values,value,change){
    const field=sprintEl("label");field.append(sprintEl("span",label+" "));
    const select=sprintEl("select");select.id=id;
    for(const n of values){const o=sprintEl("option",String(n));o.value=String(n);select.append(o);}
    select.value=String(value);
    select.onchange=()=>{change(Number(select.value));v.bridgeShown=false;sprintPersist();draw();$(id)?.focus({preventScroll:true});};
    field.append(select);controls.append(field);
   }
   pick("bridge-count","Basket size",[0,1,2,3],count,n=>v.bridgeCount=n);
   pick("bridge-index","Index to read",[0,1,2,3],index,n=>v.bridgeIndex=n);
   const check=sprintButton("Check index",()=>{v.bridgeShown=true;sprintPersist();draw();$("bridge-result")?.focus({preventScroll:true});});
   controls.classList.add("checkout-story-controls");m1PlaceNearVisual(frame,controls,canvas);controls.append(check);
   source=demo.code;
   const result=sprintEl("p",!shown?"Will this index return a price or raise an error?":
    demo.found?"Index "+index+" selects "+["bread","milk","apples"][index]+", price $"+demo.value+". Valid indices: 0 through "+(count-1)+".":
     count===0?"IndexError. An empty list has no valid index.":
      "IndexError. Length is "+count+"; the last valid index is "+(count-1)+".","vw-caption");
   result.id="bridge-result";result.tabIndex=-1;result.setAttribute("role","status");frame.append(result);
  }
  else if(["visit","accumulate","empty","reset","filter"].includes(kind)){const items=kind==="empty"?[]:[v.n,4,2].slice(0,basketCount()),k=Math.min(items.length,Math.max(0,v.iteration||0)),reset=kind==="reset"&&v.variant===1,filter=kind==="filter",total=filter?items.slice(0,k).filter(x=>x>=4).length:reset?(k?items[k-1]:0):items.slice(0,k).reduce((a,b)=>a+b,0);groceryCheckoutStory(svg,{items,k,total,mode:filter?"count":reset?"reset":"scan"});
   source="prices = ["+items.join(", ")+"]\n"+(filter?"count":"total")+" = 0\nfor price in prices:\n"+(reset?"    total = 0\n":"")+(filter?"    if price >= 4:\n        count += 1":"    total += price")+"\nprint("+(filter?"count":"total")+")";if(kind!=="empty"){range("Bread price");if(items.length)action(k===items.length?"Start a new checkout":"Scan next grocery",()=>v.iteration=k===items.length?0:k+1);else action("Restore a full basket",()=>{v.bridgeCount=3;v.iteration=0;});}if(kind==="reset")action(reset?"Initialize before loop":"Reset inside loop",()=>{v.variant=reset?0:1;v.iteration=0;});caption=kind==="empty"?"Zero iterations; total remains zero.":kind==="filter"?"Count of prices at least 4: "+total:reset?"Only the most recent price survives.":kind==="visit"?(k?"Visit "+k+": index "+(k-1)+", price "+items[k-1]+". The loop variable holds the price.":"The loop visits prices in order, starting at index 0."):"Each processed price contributes once.";}
  else if(kind==="while"){const n=Math.min(5,v.n),k=Math.min(n,Math.max(0,v.iteration||0));m1WhileDiagram(svg,n,k);source="stock = "+n+"\nwhile stock > 0:\n    stock -= 1\nprint(stock)";range("Initial stock (capped at 5)");action(k===n?"Restart":"Consume one",()=>v.iteration=k===n?0:k+1);caption="When stock reaches zero, the next condition check ends the loop.";}
  else if(kind==="range"){const n=Math.min(5,v.n);sequence(Array.from({length:n},(_,i)=>i));text(180,130,"range("+n+") stops before "+n);range("Stop (capped at 5)");source="for i in range("+n+"):\n    print(i)";}
  else if(kind==="stop"){const stop=v.variant===1,k=Math.min(stop?2:4,Math.max(0,v.iteration||0));m1LoopControlDiagram(svg,stop,k);action(k===(stop?2:4)?"Replay loop":"Visit next price",()=>v.iteration=k===(stop?2:4)?0:k+1);source="for price in [1, 2, 3, 4]:\n    if price == 2:\n        "+(stop?"break":"continue")+"\n    print(price)";action(stop?"Try continue":"Try break",()=>{v.variant=stop?0:1;v.iteration=0;});}
  else if(["index","bounds","negative-index","slice","text-index"].includes(kind)){const chars=kind==="text-index",items=chars?["E","G","G"]:[v.n,4,2],i=kind==="negative-index"&&!(v.indexDemo<0)?-1:Number.isInteger(v.indexDemo)?v.indexDemo:0,idx=i<0?items.length+i:i,valid=idx>=0&&idx<items.length,seq=chars?"'EGG'":"["+items.join(", ")+"]";m1IndexDiagram(svg,items,i,kind,valid,idx);if(kind==="slice"){const end=Math.max(0,Math.min(3,i));source="items = "+seq+"\nprint(items[0:"+end+"])";for(const j of [0,1,2,3])action("Stop "+j,()=>v.indexDemo=j);}else{source="items = "+seq+"\nprint(items["+i+"])";for(const j of (kind==="negative-index"?[-4,-3,-2,-1]:[0,1,2,3]))action("Index "+j,()=>v.indexDemo=j);}caption="Length = "+items.length+"; last nonnegative index = "+(items.length-1)+".";}
  else if(kind==="list-edit"){const state=Math.max(0,Math.min(3,v.editState||0)),items=state===0?[5,4]:state===1?[5,4,9]:state===2?[7,4,9]:[7,4];sequence(items);text(180,133,"Same list, updated contents");source="prices = [5, 4]"+(state>=1?"\nprices.append(9)":"")+(state>=2?"\nprices[0] = 7":"")+(state>=3?"\nprices.pop()":"")+"\nprint(prices)";action(["Append 9","Change index 0 to 7","Pop last item","Reset list"][state],()=>v.editState=(state+1)%4);}
  else if(kind==="tuple"){sequence(["EGG",v.n]);box(50,122,260,64,"record[1] = 7","TypeError",false);source="record = ('EGG', "+v.n+")\nrecord[1] = 7";caption="Tuple slots cannot be reassigned.";}
  else if(kind==="dict"){const key=v.variant===1?"MILK":"EGG";m1DictionaryLookup(svg,key);action("Look up EGG",()=>v.variant=0);action("Look up MILK",()=>v.variant=1);source="prices = {'EGG': 5, 'MILK': 4}\nprint(prices['"+key+"'])";caption="A missing key raises KeyError; .get can supply a default.";}
  else if(kind==="set"){m1SetDeduplicate(svg);source="codes = ['EGG', 'MILK', 'EGG']\nprint(len(set(codes)))";}
  else if(["shared","mutate","copy","identity","none"].includes(kind)){const copy=kind==="copy"||kind==="identity"&&v.variant===1||kind==="mutate"&&v.variant===1,edited=!!v.edited,rebind=kind==="mutate"&&copy,raw=edited&&!copy&&kind!=="identity"?[v.n,4,9]:[v.n,4],work=edited&&kind!=="identity"?rebind?[9]:[v.n,4,9]:[v.n,4];listGraph(raw,kind==="none"&&edited?null:work,copy&&(!rebind||edited),kind==="none"&&edited);source="raw = ["+v.n+", 4]\nwork = raw"+(copy&&!rebind?".copy()":"");if(kind==="identity"){source+="\nprint(raw == work, raw is work)";caption="Equal contents: True. Same object: "+(copy?"False":"True")+".";action(copy?"Use alias":"Use copy",()=>v.variant=copy?0:1);}else if(kind==="none"){source+="\nwork = work.append(9)\nprint(raw, work)";caption=edited?"raw still refers to the mutated list; work now refers to None.":"Predict what work will refer to after append.";action(edited?"Reset":"Run append assignment",()=>v.edited=!edited);}else{if(edited)source+=rebind?"\nwork = [9]":"\nwork.append(9)";source+="\nprint(raw, work)";action(edited?"Reset basket":rebind?"Rebind work":"Append 9",()=>v.edited=!edited);if(kind==="mutate")action(rebind?"Use mutation":"Use reassignment",()=>{v.variant=rebind?0:1;v.edited=false;});caption=rebind&&!edited?"Both names still refer to the original list.":copy?"Two distinct outer objects after the copy or reassignment.":"The shared object changes through either name.";}}
  else if(kind==="nested"||kind==="deep"){const deep=kind==="deep"&&v.variant===1,edited=!!v.edited;m1NestedCopy(svg,deep,edited);source=(deep?"from copy import deepcopy\n":"")+"raw = [[1]]\nwork = "+(deep?"deepcopy(raw)":"raw.copy()")+(edited?"\nwork[0].append(9)":"")+"\nprint(raw, work)";action(edited?"Reset":"Append to inner list",()=>v.edited=!edited);if(kind==="deep")action(deep?"Use shallow copy":"Use deep copy",()=>{v.variant=deep?0:1;v.edited=false;});caption=deep?"Separate inner lists in this example.":"Separate outer lists, shared inner object.";}
  else if(["f-define","f-bind","f-return"].includes(kind)){const returns=kind!=="f-return"||v.variant===0,step=kind==="f-define"?v.variant===0?0:1:kind==="f-bind"?1:4;callGraph(v.n,returns,step);source="def add_fee(price):\n    "+(returns?"return price + 2":"print(price + 2)")+(kind==="f-define"&&step===0?"":"\nresult = add_fee("+v.n+")\nprint(result)");range("Price");if(kind==="f-define")action(step===0?"Call function":"Define only",()=>v.variant=step===0?1:0);if(kind==="f-return")action(returns?"Print only":"Return value",()=>v.variant=returns?1:0);caption=kind==="f-return"?(returns?"Caller receives "+(v.n+2)+".":"Console displays "+(v.n+2)+" then None."):"Parameter price is a local binding.";}
  else if(kind==="f-keyword"||kind==="f-default"){const keyword=kind==="f-keyword",alternate=v.variant===1;box(12,15,158,60,"price",v.n,true);box(190,15,158,60,"fee",keyword?2:alternate?3:2,true);arrow(91,75,145,112);arrow(269,75,215,112);box(65,112,230,65,"Return price + fee",v.n+(keyword?2:alternate?3:2),true);source="def add_fee(price, fee"+(keyword?"":"=2")+"):\n    return price + fee\nprint(add_fee("+(keyword?(alternate?"fee=2, price="+v.n:v.n+", 2"):(v.n+(alternate?", 3":"")))+"))";range("Price");action(keyword?(alternate?"Use positional":"Use keywords"):(alternate?"Omit fee":"Override fee"),()=>v.variant=alternate?0:1);caption=keyword?"The same arguments bind to the same parameters.":"The default is used only when fee is omitted.";}
  else if(kind==="f-mutable"){const safe=v.variant===1;box(10,12,160,56,"First call","add(1)",true);box(190,12,160,56,"Second call","add(2)",true);box(10,113,160,65,safe?"List A":"Shared default",safe?"[1]":"[1, 2]",true);arrow(90,68,90,113);if(safe){box(190,113,160,65,"List B","[2]",true);arrow(270,68,270,113);}else arrow(270,68,90,113);source=safe?"def add(x, items=None):\n    if items is None:\n        items = []\n    items.append(x)\n    return items\nprint(add(1))\nprint(add(2))":"def add(x, items=[]):\n    items.append(x)\n    return items\nprint(add(1))\nprint(add(2))";action(safe?"Use shared default":"Create fresh list",()=>v.variant=safe?0:1);caption=safe?"Output: [1] then [2].":"First print: [1]. Second print: [1, 2].";}
  else if(kind==="f-scope"){box(15,15,330,64,"Global price",10,true);box(15,110,330,64,"Local parameter price",v.n,true);text(180,210,"Local result "+(v.n+2)+" · global still 10");source="price = 10\ndef add_fee(price):\n    return price + 2\nprint(add_fee("+v.n+"), price)";range("Argument");}
  else if(kind==="f-closure"){const step=Math.min(3,v.iteration||0);m1ClosureLifetime(svg,v.n,step);action(step===3?"Replay closure":"Advance closure",()=>v.iteration=step===3?0:step+1);source="def make_rule(fee):\n    def rule(price):\n        return price + fee\n    return rule\nf = make_rule("+v.n+")\nprint(f(5))";range("Captured fee");}
  else if(kind==="f-args"){flow([["Call","receipt(1, 2, fee=3)"],["*args","(1, 2)"],["**kwargs","{'fee': 3}"]]);source="def receipt(*args, **kwargs):\n    print(args)\n    print(kwargs)\nreceipt(1, 2, fee=3)";caption="Tuple holds positional extras; dictionary holds keyword extras.";}
  else if(kind==="f-pure"){const pure=v.variant===0;listGraph(pure?[5,4]:[5,4,9],[5,4,9],pure);source="def add(items):\n    "+(pure?"return items + [9]":"items.append(9)\n    return items")+"\nraw = [5, 4]\nwork = add(raw)\nprint(raw, work)";action(pure?"Mutate input":"Return new list",()=>v.variant=pure?1:0);caption=pure?"Original input stays unchanged.":"Caller observes the side effect.";}
  else if(kind==="f-guard"){const valid=v.n>0;flow([["Quantity",v.n],["Guard: qty == 0",valid?"False":"True"],["Returned tuple",valid?"("+v.n+", "+v.n*2+")":"(0, 0)"]]);source="def receipt(qty):\n    if qty == 0:\n        return 0, 0\n    return qty, qty * 2\ncount, cost = receipt("+v.n+")\nprint(count, cost)";range("Quantity");}
  else if(kind==="f-higher"){const byPrice=v.variant===0;flow([["Items","EGG: 5, MILK: 4"],["Sort key",byPrice?"price (index 1)":"code (index 0)"],["Sorted order",byPrice?"MILK, EGG":"EGG, MILK"]]);source="items = [('EGG', 5), ('MILK', 4)]\nprint(sorted(items, key=lambda item: item["+(byPrice?1:0)+"]))";action(byPrice?"Sort by code":"Sort by price",()=>v.variant=byPrice?1:0);}
  else if(kind==="f-wrap"){flow([["Call wrapper","f(5)"],["Before","print('start')"],["Original function","5 + 2"],["After / return","print('end'); return 7"]]);source="def log(fn):\n    def wrapped(x):\n        print('start')\n        result = fn(x)\n        print('end')\n        return result\n    return wrapped\n@log\ndef f(x):\n    return x + 2\nprint(f(5))";caption="Output: start, end, 7. The wrapper preserves the return value.";}
  else if(kind==="f-contract"){const numeric=v.variant===0;flow([["Declared type","int"],["Actual argument",numeric?"5":"'5'"],["Actual result",numeric?"7":"TypeError"]]);source="def add_fee(price: int) -> int:\n    \"\"\"Return price plus two cents.\"\"\"\n    return price + 2\nprint(add_fee("+(numeric?"5":"'5'")+"))";action(numeric?"Pass text":"Pass integer",()=>v.variant=numeric?1:0);caption="The annotation does not prevent a call with text.";}
  else if(kind==="e-kind"){const mode=v.variant%3;m1ErrorKindDiagram(svg,mode);source=["print(2 + 3)","print(2 + )","print(2 / 0)"][mode];action("Next error category",()=>v.variant=(mode+1)%3);}
  else if(kind==="e-value"||kind==="e-catch"||kind==="e-zero"){const valid=v.variant===1,zero=kind==="e-zero",input=valid?zero?"0":"5":"bad";m1ExceptionDiagram(svg,{input,valid,handled:kind!=="e-value",zero,step:3});source=kind==="e-value"?"print(int('"+input+"'))":"try:\n    value = int('"+input+"')\nexcept ValueError:\n    value = "+(zero?"None":"'invalid'")+"\nprint(value)";action(valid?"Use invalid text":"Use valid text",()=>v.variant=valid?0:1);caption=zero?"None is distinct from integer zero.":"Invalid conversion cannot silently become a valid number.";}
  else if(kind==="e-types"){const mode=v.variant%4,examples=[["[1][2]","IndexError"],["{'x': 1}['y']","KeyError"],["missing","NameError"],["'5' + 2","TypeError"]];flow([["Expression",examples[mode][0]],["Failure",examples[mode][1]]]);source="print("+examples[mode][0]+")";action("Next exception type",()=>v.variant=(mode+1)%4);}
  else if(kind==="e-stack"){const step=Math.min(5,v.iteration||0);m1ExceptionStack(svg,step);source="def parse(text):\n    return int(text)\ndef receipt(text):\n    return parse(text)\nreceipt('bad')";action(step===5?"Replay":step>=3?"Unwind frame":"Follow call",()=>v.iteration=step===5?0:step+1);caption=step>=3?"No handler: ValueError propagates back through parse and receipt.": "Follow the call into the next frame.";}
  else if(kind==="e-finally"){const valid=v.variant===1;flow([["try",valid?"int('5')":"int('bad')"],["except",valid?"Skipped":"invalid"],["else",valid?"success":"Skipped"],["finally","cleanup"]]);source="try:\n    value = int('"+(valid?"5":"bad")+"')\nexcept ValueError:\n    print('invalid')\nelse:\n    print('success')\nfinally:\n    print('cleanup')";action(valid?"Use invalid text":"Use valid text",()=>v.variant=valid?0:1);}
  else if(kind==="e-raise"){const bad=v.variant===0;flow([["Quantity",bad?-1:v.n],["qty < 0",bad?"True":"False"],["Contract",bad?"Raise ValueError":"Return quantity"]]);source="def validate(qty):\n    if qty < 0:\n        raise ValueError('negative quantity')\n    return qty\nprint(validate("+(bad?-1:v.n)+"))";action(bad?"Use valid quantity":"Use negative quantity",()=>v.variant=bad?1:0);range("Valid quantity");}
  else if(kind==="e-debug"||kind==="e-test"){const fixed=v.variant===1,n=kind==="e-test"?v.n:5,expected=n>=5,actual=fixed?n>=5:n>5;flow([["Input quantity",n],["Expected >= 5",String(expected)],["Actual "+(fixed?">=":">")+" 5",String(actual)],["Test",actual===expected?"Pass":"Fail"]]);source="def eligible(n):\n    return n "+(fixed?">=":">")+" 5\nassert eligible("+n+") == "+(expected?"True":"False")+"\nprint('passed')";action(fixed?"Reintroduce bug":"Fix boundary",()=>v.variant=fixed?0:1);if(kind==="e-test")range("Test quantity");}
  else if(kind==="m-flow"||kind==="m-integrate"){const step=Math.min(3,Math.max(0,v.flowStep||0));m1ReceiptPipeline(svg,v.n,4,step);if(step>0)action("Previous stage",()=>v.flowStep=step-1);action(step===3?"Replay receipt pipeline":"Reveal next stage",()=>v.flowStep=step===3?0:step+1);source=kind==="m-flow"?"def parse(text):\n    return int(text)\ndef total(a, b):\n    return a + b\nprint(total(parse('"+v.n+"'), parse('4')))":"def parse(text):\n    return int(text)\ndef total(values):\n    return sum(values)\nvalues = [parse('"+v.n+"'), parse('4')]\nassert total([]) == 0\nassert total([2, 3]) == 5\nprint(total(values))";range("First price");}
  else if(kind==="m-import"){flow([["Module namespace","math"],["Attribute","ceil"],["Input","2.5"],["Output","3"]]);source="import math\nprint(math.ceil(2.5))";}
  else if(kind==="m-main"){const direct=v.variant===0;flow([["Execution context",direct?"Direct script":"Imported module"],["__name__",direct?"__main__":"receipt"],["main guard",direct?"Run main()":"Skip main()"]]);source=direct?"def main():\n    print('receipt')\nif __name__ == '__main__':\n    main()":"import types\nmodule = types.ModuleType('receipt')\nexec(\"if __name__ == '__main__':\\n    print('receipt')\", module.__dict__)\nprint(module.__name__)";action(direct?"Simulate import":"Run directly",()=>v.variant=direct?1:0);caption="Import example models a module namespace, not a separate installed package.";}
  else if(kind==="m-package"){m1PackageDiagram(svg);caption="Illustrative package layout. No installed package is required.";}
  else if(kind==="m-file"||kind==="m-with"){const binary=v.variant===1;flow([["Text","é"],["UTF-8 bytes","C3 A9"],["Read "+(binary?"binary":"text"),binary?"b'\\xc3\\xa9'":"é"]]);source="from pathlib import Path\np = Path('demo_receipt.txt')\nwith p.open('w', encoding='utf-8') as f:\n    f.write('é')\nwith p.open("+(binary?"'rb'":"'r', encoding='utf-8'")+") as f:\n    print(f.read())\nprint(f.closed)";action(binary?"Read text":"Read bytes",()=>v.variant=binary?0:1);caption="The final True verifies that the file is closed. The file is synthetic and isolated.";}
  else if(kind==="m-record"){const csv=v.variant===1,step=Math.min(2,v.flowStep||0);m1SerializationDiagram(svg,csv,step);action(step===0?"Serialize record":step===1?"Parse serialized text":"Replay exchange",()=>v.flowStep=step===2?0:step+1);source=csv?"import csv\nfrom io import StringIO\nprint(list(csv.reader(StringIO('EGG,5\\n'))))":"import json\nrecord = {'code': 'EGG', 'price': 5}\ntext = json.dumps(record)\nprint(text)\nprint(json.loads(text)['price'])";action(csv?"Use JSON":"Use CSV",()=>v.variant=csv?0:1);}
  else if(kind==="m-class"||kind==="m-self"){const shared=kind==="m-self"&&v.variant===1;box(10,10,160,58,"Receipt A","instance",true);box(190,10,160,58,"Receipt B","instance",true);box(10,112,160,65,shared?"Class list":"A.prices","[5]",true);arrow(90,68,90,112);if(shared)arrow(270,68,90,112);else{box(190,112,160,65,"B.prices","[]",true);arrow(270,68,270,112);}source="class Receipt:\n"+(shared?"    prices = []":"    def __init__(self):\n        self.prices = []")+"\n    def total(self):\n        return sum(self.prices)\na = Receipt()\nb = Receipt()\na.prices.append(5)\nprint(a.total(), b.total())";caption=shared?"Shared list: both totals are 5.":"Separate instance lists: totals are 5 and 0.";if(kind==="m-self")action(shared?"Use instance attributes":"Use class attribute",()=>v.variant=shared?0:1);}
  else if(kind==="m-compose"){const inheritance=v.variant===1;flow([["Base behavior","Receipt.total()"],[inheritance?"Subclass":"Containing object",inheritance?"DiscountReceipt":"Report.receipt"],["Use or override",inheritance?"total() - 1":"receipt.total()"]]);source=inheritance?"class Receipt:\n    def total(self):\n        return 5\nclass DiscountReceipt(Receipt):\n    def total(self):\n        return super().total() - 1\nprint(DiscountReceipt().total())":"class Receipt:\n    def total(self):\n        return 5\nclass Report:\n    def __init__(self, receipt):\n        self.receipt = receipt\n    def show(self):\n        return self.receipt.total()\nprint(Report(Receipt()).show())";action(inheritance?"Use composition":"Use inheritance",()=>v.variant=inheritance?0:1);}
  else if(kind==="m-once"){const k=Math.min(2,v.iteration||0);flow([["Generator","(price for price in [5, 4])"],["First list(it)",k>=1?"[5, 4]":"Not requested"],["Second list(it)",k>=2?"[]":"Not requested"]],k);source="it = (price for price in [5, 4])"+(k>=1?"\nprint(list(it))":"")+(k>=2?"\nprint(list(it))":"");action(k===2?"New generator":"Call list(it)",()=>v.iteration=k===2?0:k+1);caption=k===0?"The generator has not been consumed.":k===1?"The first list call exhausts the generator.":"The same exhausted generator yields no more values.";}
  else if(["m-iter","m-yield"].includes(kind)){const k=Math.min(3,v.iteration||0),items=[5,4];m1IteratorDiagram(svg,items,k,kind==="m-yield");source=(kind==="m-iter"?"it = iter([5, 4])":"def prices():\n    yield 5\n    yield 4\nit = prices()")+"\nprint(next(it))".repeat(k);action(k===3?"New iterator":"Request next",()=>v.iteration=k===3?0:k+1);caption="The iterator advances with each request, not all at once.";}
  else if(kind.startsWith("w-")){
   const m=m1FinalExample(s.id,kind,v.variant||0);source=m.code;
   if(kind==="w-map")m1MathMap(svg,Number(m.boxes[0][1]));
   else if(kind==="w-round")m1RoundingDiagram(svg,m.output);
   else if(kind==="w-late"){
    const step=Math.min(3,v.iteration||0);m1LateBindingDiagram(svg,v.variant===1,step);
    action(step===3?"Replay bindings":"Advance loop / call",()=>v.iteration=step===3?0:step+1);
   }else if(kind==="w-mro"){
    const step=Math.min(4,v.iteration||0);m1MroDiagram(svg,step,v.variant===1);
    action(step===4?"Replay method order":"Follow next class",()=>v.iteration=step===4?0:step+1);
   }else if(kind==="w-gc"){
    const step=Math.min(2,v.iteration||0);m1GcDiagram(svg,v.variant===1,step);
    action(step===2?"Reset references":"Advance reference state",()=>v.iteration=step===2?0:step+1);
   }else if(kind==="w-protocol"){
    const step=Math.min(2,v.iteration||0);m1ProtocolDiagram(svg,step);
    action(step===2?"Replay calls":"Invoke next operation",()=>v.iteration=step===2?0:step+1);
   }else if(kind==="w-lazy"){
    const step=Math.min(2,v.iteration||0);m1LazyDiagram(svg,v.variant===1,step);
    action(step===2?"Replay evaluation":"Advance evaluation",()=>v.iteration=step===2?0:step+1);
   }else if(kind==="w-contextmanager"){
    const step=Math.min(3,v.iteration||0);m1ContextManagerDiagram(svg,v.variant===1,step);
    action(step===3?"Replay context":"Advance context",()=>v.iteration=step===3?0:step+1);
   }
   else if(kind==="w-legb"){
    const found=[0,1,2,3][Math.min(v.variant||0,3)],step=Math.min(found,v.iteration||0);
    m1LexicalLookup(svg,m.boxes,step,found,m.output);
    if(step<found)action("Search next scope",()=>v.iteration=step+1);
    if(step===found&&step>0)action("Replay lookup",()=>v.iteration=0);
   }else if(m.layout==="scope"){
    const step=Math.min(m.boxes.length-1,v.iteration||0);m1ScopeDiagram(svg,m.boxes,step);
    caption="Inspect "+(step+1)+"/"+m.boxes.length+": "+m.boxes[step][0]+" · "+m.boxes[step][1]+". Model of relationships, not physical stack memory.";
    action(step===m.boxes.length-1?"Replay inspection":"Inspect next",()=>v.iteration=step===m.boxes.length-1?0:step+1);
   }else if(m.layout==="args")m1ArgumentDiagram(svg,m.boxes,!!m.error);
   else if(m.layout==="object")m1RelationshipDiagram(svg,m.boxes,!!m.error);
   else flow(m.boxes);
   m.cases.forEach((c,i)=>action(c.label,()=>{v.variant=i;v.iteration=0;}));
   const expected=sprintEl("pre",m.error?"Expected error: "+m.error:"Expected console: "+m.output,"foundation-output");expected.id="m1-depth-expected";frame.append(expected);
  }
  else if(kind.startsWith("c-")){
   const m=checkoutCollectionExample(kind,v.n,v.variant||0);source=m.code;
   const choices=labels=>labels.forEach((label,i)=>action(label,()=>{v.variant=i;v.iteration=0;}));
   const resultText=(items)=>items.length?items.join(" · "):"empty";
   if(kind==="c-range"){
    sequence(m.items);text(180,113,m.expr);box(55,140,250,62,"Generated positions",m.error||resultText(m.items),!m.error);choices(["0 to 5 by 2","1 to 6 by 2","5 to 0 by −2","Zero step"]);caption="The stop is never included. Predict the next position.";
   }else if(kind==="c-nested"){
    const k=Math.min(m.pairs.length,Math.max(0,v.iteration||0));
    for(let r=0;r<m.rows;r++)for(let c=0;c<m.cols;c++){const i=r*m.cols+c;box(48+c*91,12+r*49,83,44,"row "+r+", col "+c,i<k?"Visited":"Waiting",i<k);}
    if(!m.rows)text(180,65,"No rows; no visits");
    text(180,184,k+" of "+m.pairs.length+" visits");text(180,211,k&&k<m.pairs.length?"Next: "+m.pairs[k].join(", "):k===m.pairs.length?"Loop finished":"Start at row 0, col 0");
    range("Rows (max 3)");choices(["2 columns","3 columns"]);action(k===m.pairs.length?"Replay visits":"Visit next cell",()=>v.iteration=k===m.pairs.length?0:k+1);caption="The source runs the entire nested loop; the picture shows the visited prefix.";
   }else if(kind==="c-enumerate"){
    sequence(m.items);for(const [i,pair] of m.result.entries()){const x=18+i*110;arrow(x+55,88,x+55,113);box(x,113,102,61,"line "+pair[0],"price "+pair[1],true);}choices(["Start at 0","Start at 1"]);range("First price");
   }else if(kind==="c-slice"){
    const w=65;
    m.items.forEach((item,i)=>{box(18+i*w,22,w-4,56,"index "+i,item,m.indices.includes(i));if(m.indices.includes(i))text(49+i*w,101,"#"+(m.indices.indexOf(i)+1));});
    text(180,130,"prices"+m.slice);box(18,147,324,60,"Selected values (in traversal order)",resultText(m.result),true);choices(["Every second","Reverse","Clip stop","Negative step"]);range("First price");
   }else if(kind==="c-edit"){
    sequence(m.items);arrow(180,88,180,107);text(180,125,m.method);m.result.forEach((x,i)=>box(12+i*(336/m.result.length),145,336/m.result.length-4,57,String(i),x,true));choices(["Append","Extend","Insert","Remove first 4"]);range("First price");caption="The method mutates the original list. Its returned value is None.";
   }else if(kind==="c-comp"){
    m.items.forEach((x,i)=>{const a=16+i*83,ok=!m.filter||x>=4;box(a,12,77,52,"price",x,ok);arrow(a+38,64,a+38,101,ok);box(a,101,77,55,ok?"× 2":"Skip",ok?x*2:"—",ok);});
    text(180,201,"New list: "+resultText(m.result));choices(["Transform all","Filter ≥ 4"]);range("First price");caption="Filter first, then evaluate the result expression for each accepted item.";
   }else if(kind==="c-zip"){
    m.items.forEach((x,i)=>{const a=14+i*113,ok=i<m.counts.length;box(a,10,103,52,"Price",x,ok);box(a,82,103,52,"Quantity",ok?m.counts[i]:"Missing",ok);arrow(a+51,62,a+51,82,ok);text(a+51,161,ok?"Pair":"Unpaired");});
    text(180,205,m.result.length+" pairs; zip stops at shortest");choices(["Equal lengths","Missing quantity"]);range("First price");
   }else if(kind==="c-dict"){
    m.entries.forEach(([key,val],i)=>{box(12,12+i*55,145,48,"Key",key,true);arrow(157,36+i*55,202,36+i*55);box(202,12+i*55,145,48,"Value",val,true);});
    text(180,207,m.i===0?"BREAD is absent → KeyError":m.i===1?"Default 0; BREAD still absent":m.i===2?"Existing key updated":"New key inserted");choices(["Missing key","Get default","Update EGG","Insert BREAD"]);range("Initial EGG price");
   }else if(kind==="c-hash"){
    box(15,23,330,58,"Proposed key",m.key,true);arrow(180,81,180,115);box(45,115,270,68,m.valid?"Key → value":"Rejected key",m.valid?v.n:"TypeError",m.valid);choices(["String key","Tuple key","List key"]);range("Price");caption="Hashable does not mean just immutable: a tuple containing a list is also unhashable.";
   }else if(kind==="c-set"){
    svg.append(visualSVG("circle",{cx:130,cy:92,r:71,fill:"#6186ad","fill-opacity":m.op==="&"?".12":".28",stroke:"currentColor"}));svg.append(visualSVG("circle",{cx:230,cy:92,r:71,fill:"#81e6d9","fill-opacity":m.op==="|"?".28":".12",stroke:"currentColor"}));
    text(98,29,"A");text(262,29,"B");text(92,95,"EGG");text(180,95,"MILK");text(268,95,"TEA");box(30,173,300,47,"Result (sorted for display)",resultText(m.result),true);choices(["Union |","Intersection &","A minus B"]);caption="The sets themselves have no guaranteed iteration order.";
   }else if(kind==="c-text"){
    box(10,10,340,51,"Original (spaces included)","'  EGG, MILK  '",true);arrow(180,61,180,94);box(10,94,340,58,["strip()","strip().split(',')","clean parts, then join"][m.i],Array.isArray(m.result)?m.result.map(x=>"'"+x+"'").join(" · "):"'"+m.result+"'",true);text(180,194,"Original string unchanged");choices(["Strip","Split","Clean and join"]);
   }else if(kind==="c-tuple"){
    box(15,8,330,47,"Tuple slots (fixed)","('EGG', list reference)",true);arrow(270,55,180,103);box(60,103,240,62,"Referenced list",resultText(m.items),m.edited);text(180,209,m.edited?"List mutated; tuple slots unchanged":"Slot assignment → TypeError");choices(["Replace tuple slot","Append inside list"]);range("First price");
   }
   const expected=sprintEl("pre",m.error?"Expected error: "+m.error:"Expected console: "+m.output,"foundation-output");expected.id="checkout-collection-expected";frame.append(expected);
  }
  else if(kind.startsWith("p-")){
   const p=checkoutCoreExample(kind,v.n,v.member,v.variant||0);source=p.code;
   const tf=x=>x?"True":"False";
   const choices=(labels)=>labels.forEach((label,i)=>action(label,()=>v.variant=i));
   if(kind==="p-identifier"){
    box(15,28,145,66,"Proposed name",p.name,true);arrow(160,61,195,61);box(195,28,150,66,p.valid?"Bound integer":"Parser rejects",p.valid?v.n:"SyntaxError",p.valid);text(180,145,p.valid?"Valid name; value can be assigned":"Invalid assignment target name");
    choices(["unit_price","2price","class","Unit_price"]);range("Price");caption="unit_price and Unit_price are different names; a keyword cannot be assigned.";
   }else if(kind==="p-unpack"){
    box(16,12,140,56,"RHS first: bread",v.n,true);box(204,12,140,56,"RHS first: milk",4,true);
    arrow(86,68,p.swapped?274:86,118);arrow(274,68,p.swapped?86:274,118);
    box(16,118,140,63,"bread",p.a,true);box(204,118,140,63,"milk",p.b,true);
    text(180,213,p.swapped?"Targets receive exchanged values":"Targets receive the original pair");range("Bread price");action(p.swapped?"Reset bindings":"Swap both names",()=>v.variant=p.swapped?0:1);
   }else if(kind==="p-subtract"){
    const x=t=>180+t*10;
    svg.append(visualSVG("line",{x1:20,y1:80,x2:340,y2:80,stroke:"currentColor"}));
    for(const i of [-4,0,4,8,12]){svg.append(visualSVG("line",{x1:x(i),y1:72,x2:x(i),y2:88,stroke:"currentColor"}));text(x(i),108,i);}
    svg.append(visualSVG("circle",{cx:x(v.n),cy:80,r:6,class:"vw-token"}));
    arrow(x(v.n),48,x(p.value),48);text((x(v.n)+x(p.value))/2,34,"−4");
    svg.append(visualSVG("circle",{cx:x(p.value),cy:80,r:6,fill:"#81e6d9"}));
    box(80,140,200,57,"Balance (cents)",p.value,true);range("Original balance");caption=p.value<0?"The result is a credit (negative balance).":"Subtracting the refund reduces the balance.";
   }else if(kind==="p-ceil"){
    for(let j=0;j<p.needed;j++){const x=12+j*84;svg.append(visualSVG("rect",{x,y:22,width:80,height:76,rx:6,fill:"none",stroke:"currentColor","stroke-dasharray":j===p.full&&p.rest?"4 3":""}));for(let k=0;k<Math.min(4,v.n-j*4);k++)svg.append(visualSVG("circle",{cx:x+13+(k%2)*30,cy:42+Math.floor(k/2)*30,r:8,class:"vw-token"}));}
    if(!p.needed)text(180,60,"No items; no boxes");
    box(12,120,160,62,"Full boxes",p.full,true);box(188,120,160,62,"Boxes needed",p.needed,true);text(180,210,"Remainder: "+p.rest);range("Items");caption="A partial box counts as a box needed, but not a full box.";
   }else if(kind==="p-divzero"){
    box(15,20,150,62,"Total",v.n,true);box(195,20,150,62,"Divisor",p.divisor,true);arrow(90,82,180,122);arrow(270,82,180,122);box(65,122,230,68,"Division result",p.error||p.output,!p.error);
    range("Total");action(p.divisor?"Divide by zero":"Use divisor 4",()=>v.variant=p.divisor?1:0);caption=p.error?"No numerical result exists for this division.":"Nonzero divisor: calculate the quotient.";
   }else if(kind==="p-comparisons"){
    const pos=x=>24+x*20;
    svg.append(visualSVG("line",{x1:24,y1:62,x2:324,y2:62,stroke:"currentColor"}));
    for(const x of [0,5,10,15]){svg.append(visualSVG("line",{x1:pos(x),y1:54,x2:pos(x),y2:70,stroke:"currentColor"}));text(pos(x),89,x);}
    if(p.op==="range")svg.append(visualSVG("rect",{x:pos(5),y:49,width:100,height:26,rx:4,fill:"#81e6d9","fill-opacity":".2"}));
    svg.append(visualSVG("circle",{cx:pos(v.n),cy:62,r:7,class:"vw-token"}));text(pos(v.n),38,"n="+v.n);box(55,120,250,65,p.expr,tf(p.ok),p.ok);
    choices(["==","!=","<","<=",">",">=","5 ≤ n ≤ 10"]);range("Count");
   }else if(kind==="p-truthtable"){
    const labels=["A","B","AND","OR","NOT A"];labels.forEach((s,i)=>text(37+i*71,23,s));
    for(const [i,[a,b]] of [[false,false],[false,true],[true,false],[true,true]].entries()){
     const y=52+i*39,active=a===p.a&&b===p.b;if(active)svg.append(visualSVG("rect",{x:4,y:y-18,width:350,height:35,rx:5,class:"vw-node vw-active"}));
     [a,b,a&&b,a||b,!a].forEach((t,k)=>text(37+k*71,y+4,t?"T":"F"));
    }
    range("Count (A: at least 5)");action(v.member?"Membership invalid":"Membership valid",()=>v.member=!v.member);caption="Selected row: A="+tf(p.a)+", B="+tf(p.b)+"; AND="+tf(p.and)+", OR="+tf(p.or)+", NOT A="+tf(p.not)+".";
   }else if(kind==="p-membership"){
    const chars="EGG-003".split("");chars.forEach((c,i)=>box(10+i*49,20,45,55,""+i,c,p.query==="EGG"&&i<3));box(42,112,276,65,"'"+p.query+"' "+(p.neg?"not in":"in")+" label",tf(p.ok),p.ok);
    choices(["EGG in","MILK in","EGG not in","MILK not in"]);caption="Text membership is substring matching; it is case-sensitive.";
   }else if(kind==="p-guard"){
    box(80,8,200,46,"count == 0",tf(p.zero),p.zero);arrow(180,54,85,92,p.guarded&&p.zero);arrow(180,54,275,92,!p.guarded||!p.zero);
    box(8,92,155,68,"Skip calculation",p.guarded&&p.zero?"Unavailable":"Not selected",p.guarded&&p.zero);
    box(197,92,155,68,"20 / count",p.guarded&&p.zero?"Not executed":p.error||p.number.toFixed(3),!p.guarded||!p.zero);
    text(180,206,p.guarded?"Guard checks denominator first":"Unsafe: division always executes");range("Item count");action(p.guarded?"Remove guard":"Restore guard",()=>v.variant=p.guarded?1:0);caption=p.error?"ZeroDivisionError":p.zero?"An empty basket has no average.":"Display rounded to 3 decimals here; Python console shows its actual result.";
   }else if(kind==="p-conditional"){
    box(65,8,230,50,"count >= 5 and member",tf(p.eligible),true);arrow(180,58,82,105,p.eligible);arrow(180,58,278,105,!p.eligible);box(12,105,140,55,"True branch","DISCOUNT",p.eligible);box(208,105,140,55,"False branch","REGULAR",!p.eligible);text(180,206,"label = "+p.selected);
    range("Item count");action(v.member?"Membership invalid":"Membership valid",()=>v.member=!v.member);caption="The selected expression supplies a value; the other expression is not evaluated.";
   }
   const expected=sprintEl("p",p.error?"Expected error: "+p.error:p.output!==null&&p.output!==undefined?"Expected console: "+p.output:"Expected console: "+String(p.number),"foundation-output");
   expected.id="checkout-core-expected";frame.append(expected);
  }
  if(!controls.parentNode&&controls.childElementCount){controls.classList.add("m1-near-controls");m1PlaceNearVisual(frame,controls,canvas);}
  if(discover&&source)code(source.split("\n"));
  if(caption)sprintText(frame,caption,"vw-caption");
  if(!svg.dataset.semantic){const labeled=Array.from(svg.querySelectorAll("text")).map(t=>t.textContent).filter(Boolean).join("; ");svg.setAttribute("aria-label",[title,labeled,caption].filter(Boolean).join(". "));}
  if(kind==="trace"){const out=sprintEl("pre",m.output||"Not displayed yet","foundation-output");out.id="checkout-foundation-output";out.setAttribute("role","status");frame.append(out);}
  if(source)frame.append(sprintButton("Try real Python",()=>openCheckoutScriptLab(source)));
  if(source)frame.append(sprintButton("Inspect actual execution",()=>openPythonTraceLab(source)));
  if(discover&&typeof M1_ENHANCED_REVIEW!=="undefined"&&M1_ENHANCED_REVIEW){
   if(kind==="negative")m1EnhancedVisual(frame,"number-line.html","Explore the floor on an interactive number line");
   if(kind==="shared")m1EnhancedVisual(frame,"references.html","Explore a live alias/copy object graph");
  }
  if(s.id==="references-10")frame.append(sprintButton("Trace nested basket copies",()=>openPythonTraceLab(
   "from copy import deepcopy\noriginal = [[1], [2]]\nalias = original\nshallow = original.copy()\nseparate = deepcopy(original)\nshallow[0].append(9)\nprint(original, separate)",{references:true,prediction:"Predict first: after appending 9, which baskets change? Then follow the outer lists and their inner references."}
  )));
  if(source&&["f-bind","f-return","e-kind","w-frames","w-traceback"].includes(kind)&&typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF)frame.append(sprintButton("Observe real Python trace",()=>openCheckoutScriptLab(reuseObservedTrace(source))));
  if(!discover&&s.id==="functions-11")frame.append(sprintButton("Open coding transfer · Clamp a value",()=>codingOpen("ch13",false,!!d.preview)));
  if(discover&&v.scene===spec.scenes.length-1){
   const bridge={"variables-04":"Now the register has named values. Next, decide which price calculation uses them.","operators-05":"The bill can be computed. Next, decide whether the shopper qualifies for a promotion.","boolean-06":"The promotion now has a True/False answer. Next, choose which instruction actually runs.","conditions-07":"The register can choose a path. What if the next shopper has an unknown number of items?","loops-08":"The register can visit every item. Next, store receipts so a particular item can be found or edited.","collections-09":"The receipt is organized. Next, protect the paid copy when testing an edit.","references-10":"Copies protect the saved receipt. Next, reuse the calculation without leaking local state.","functions-11":"A reusable price rule works for valid inputs. Next, handle invalid scans without losing the receipt.","exceptions-12":"Invalid input is handled. Next, split the system into reusable components and records.","modules-13":"A small maintainable checkout is ready for independent practice; use the transfer tasks to demonstrate the mechanisms."}[s.id];
   if(bridge)sprintText(frame,bridge,"m1-story-bridge");
  }
  prev.disabled=discover?v.scene===0:d.trace===0;next.textContent=discover?(v.scene===spec.scenes.length-1?"Trace →":"Next →"):(d.trace===traceCount()-1?"Practice →":"Next →");
 }
 draw();
}

// Original, interactive checkout scene. Physical grocery illustrations are a conceptual
// analogy for a Python list and a scan is a semantic iteration, not a hardware trace.
function groceryCheckoutStory(svg,{items,index=0,shown=false,k=0,total=0,mode="scan",unit="dollars",rule="sum",ready=false,visible=false}){
 const names=["Bread","Milk","Apples"],lookup=mode==="lookup",goal=mode==="goal",isCount=mode==="count",isReset=mode==="reset";
 const price=n=>unit==="cents"?n+"¢":"$"+n;
 const draw=(tag,attrs={},t)=>{const n=visualSVG(tag,attrs,t);svg.append(n);return n;};
 const label=(x,y,t,o={})=>{
  const attrs={x,y,fill:"#e5edf2","font-size":12,"font-family":"system-ui, sans-serif","text-anchor":"middle",...o};
  const n=draw("text",attrs,String(t));
  // SVG presentation attributes lose to inherited classroom CSS. Scope contrast
  // and readable type to this scene; no theme or other visualizer change.
  for(const prop of ["fill","font-size","font-family","font-weight","letter-spacing","text-decoration"])if(attrs[prop]!==undefined)n.style.setProperty(prop,prop==="font-size"?attrs[prop]+"px":String(attrs[prop]));
  return n;
 };
 const rect=(x,y,width,height,fill,stroke="none",radius=7)=>draw("rect",{x,y,width,height,rx:radius,fill,stroke,"stroke-width":1.5});
 const path=(d,stroke,width=2,fill="none")=>draw("path",{d,stroke,"stroke-width":width,fill,"stroke-linecap":"round","stroke-linejoin":"round"});
 const circle=(cx,cy,r,fill,stroke="none")=>draw("circle",{cx,cy,r,fill,stroke,"stroke-width":1.2});
 const line=(x1,y1,x2,y2,stroke,width=1)=>draw("line",{x1,y1,x2,y2,stroke,"stroke-width":width,"stroke-linecap":"round"});
 const product=(i,x,y)=>{
  // Compact illustrations at actual slot positions, with distinct silhouettes and text.
  if(i===0){path("M"+(x-24)+" "+(y+11)+" q-4 -19 15 -25 q18 -8 28 8 q7 7 3 18 l-4 11 h-39z","#eebd7c",1.8,"#cd8d43");for(let j=0;j<3;j++)line(x-13+j*10,y-6,x-18+j*10,y+3,"#f8d8a3",3);}
  else if(i===1){path("M"+(x-19)+" "+(y-6)+" l8 -13 h23 l8 13 v34 h-39z","#d4f1ff",1.4,"#b3def0");rect(x-19,y+4,39,19,"#287a9f","none",1);label(x+.5,y+17,"MILK",{"font-size":9,"font-weight":700});path("M"+(x-11)+" "+(y-19)+" l10 13 h21","#8bb9d3",1.2);}
  else {circle(x-12,y+8,13,"#df5e5e","#ff9993");circle(x+10,y+8,13,"#c8444c","#ff9993");circle(x,y-2,12,"#dd5d5d","#ff9993");path("M"+x+" "+(y-12)+" q-4 -9 1 -14","#a3da99",2);path("M"+x+" "+(y-17)+" q11 -9 17 -1 q-9 8 -17 1","#a3da99",1,"#66a877");}
 };
 svg.setAttribute("viewBox","0 0 360 252");svg.classList.add("grocery-checkout-story");svg.dataset.semantic="true";
 svg.setAttribute("aria-label",goal?"Shopper has bread "+price(items[0])+" and milk "+price(items[1])+". Rule "+rule+". "+(visible?"Result "+price(total):"Result not displayed"):lookup?"Checkout belt: "+items.map((price,i)=>names[i]+", index "+i+", $"+price).join("; ")+". Length "+items.length+". "+(shown?(index<items.length?"Index "+index+" returns "+items[index]:"IndexError"):"Predict index "+index):"Checkout belt: "+items.map((price,i)=>names[i]+" $"+price).join("; ")+". "+k+" item(s) scanned. "+(isCount?"Count ":"Total ")+total+".");
 rect(2,2,356,248,"#102432","#3b5967",14);
 label(17,20,lookup||goal?"SHOPPER’S BASKET":"CHECKOUT CONVEYOR",{"text-anchor":"start","font-size":13,"font-weight":800,"letter-spacing":1.1,fill:"#a6c9d6"});
 label(343,20,goal?"Integer cents":lookup?"Whole-dollar example":k+" / "+items.length+" scanned",{"text-anchor":"end","font-size":10,fill:"#bbd4de"});
 // Conveyor with visible rollers and indexed positions.
 rect(12,36,336,91,"#203947","#456876",10);rect(15,112,330,11,"#0d1c25","none",3);
 for(let x=24;x<343;x+=18)circle(x,118,3,"#52717e");
 for(let i=0;i<4;i++){
  const x=54+i*84,present=i<items.length,active=lookup?index===i:k>0&&i===k-1;
  if(active)rect(x-35,40,70,68,lookup&&!shown?"#364e5b":"#244d47",lookup&&!shown?"#a6c9d6":"#83e3b8",8);
  if(present){product(i,x,60);label(x,100,names[i]+" "+price(items[i]),{"font-size":13,"font-weight":700});}
  else {rect(x-25,50,50,38,"#152c3a","#567380",7);label(x,73,"empty",{"font-size":10,fill:"#b6ccd6"});}
  label(x,35,lookup?"index "+i:present&&i<k?"✓ scanned":present?"waiting":"",{"font-size":11,fill:active?"#86efc0":"#a6c9d6","font-weight":active?700:400});
 }
 const scanX=lookup?54+index*84:k?54+(k-1)*84:54;
 if(lookup||k||goal&&ready){
  const color=lookup&&!shown?"#9eb5c0":lookup&&index>=items.length?"#fb9b76":"#83e3b8";
  path("M"+scanX+" 127 V134 H84 V142",color,2);path("M80 137 L84 142 L88 137",color,2);
  if((lookup&&shown&&index<items.length)||(!lookup&&k>0&&!goal)){
   const beam=draw("line",{x1:scanX-25,y1:65,x2:scanX+25,y2:65,stroke:"#a9ffda","stroke-width":2,"stroke-linecap":"round",class:"grocery-scan-beam"});
  }
 }
 // Scanner terminal and physical receipt, not generic equal-size cards.
 rect(12,142,145,96,"#1c3945","#527482",9);rect(20,150,129,48,"#091e25","#5b828c",5);
 label(84,163,goal?"PRICE RULE":lookup?"LOOK UP POSITION":isCount?"QUALIFYING ITEMS":"BARCODE SCANNER",{"font-size":11,"font-weight":800,fill:"#9ec5cf"});
 label(84,183,goal?(rule==="sum"?"Add prices":"Mean price"):lookup?(shown?(index<items.length?price(items[index]):"IndexError"):"prices["+index+"]"):(k?names[k-1]+" "+price(items[k-1]):"Ready to scan"),{"font-size":15,"font-weight":800,fill:lookup&&shown&&index>=items.length?"#fb9b76":"#9df4cb"});
 rect(35,205,98,6,"#112932","#456876",2);for(let x=42;x<127;x+=5)line(x,205,x,211,"#89d9ba",1);
 label(84,229,goal?(ready?rule==="sum"?"Both prices added":"Add, then divide by 2":"Choose a rule"):lookup?(shown?"Result revealed":"Predict, then check"):k===0?"Waiting for first item":k===items.length?"Basket exhausted":"Scan next grocery",{"font-size":11,fill:"#bdd4db"});
 // Receipt paper shows the numeric representation of groceries and updates on scan.
 rect(169,142,179,96,"#edf5ee","#a9c0b7",5);
 if((lookup&&shown)||(!lookup&&k>0)||goal&&visible){line(157,187,168,187,"#83e3b8",2);path("M164 183 L168 187 L164 191","#83e3b8",2);}
 label(258,157,lookup?"PYTHON LIST":goal&&rule==="average"?"NOT A BILL":"RECEIPT",{"font-size":12,fill:"#24493f","font-weight":800,"letter-spacing":1});
 if(lookup){
  label(258,180,"prices = ["+items.join(", ")+"]",{"font-family":"ui-monospace, monospace","font-size":13,"font-weight":700,fill:"#204b40"});
  line(180,188,337,188,"#91b4a8");
  label(258,205,"len(prices) = "+items.length,{"font-size":12,fill:"#204b40","font-weight":700});
  label(258,226,"Position ≠ price",{"font-size":10,fill:"#42645a"});
 }else{
  const shownRows=goal?(visible?items:[]):items.slice(0,k);
  if(!shownRows.length)label(258,177,"No groceries scanned",{"font-size":11,fill:"#467166"});
  shownRows.forEach((price,i)=>{const y=171+i*13,resetLost=isReset&&i<k-1;
   label(181,y,names[i],{"text-anchor":"start","font-size":12,fill:resetLost?"#a94331":"#24493f","text-decoration":resetLost?"line-through":"none"});
   label(336,y,isCount?(price>=4?"+1":"+0"):unit==="cents"?price+"¢":"$"+price,{"text-anchor":"end","font-size":12,fill:resetLost?"#a94331":"#24493f","text-decoration":resetLost?"line-through":"none"});
  });
  line(180,207,337,207,"#91b4a8");
  label(181,225,goal&&rule==="average"?"MEAN":isCount?"COUNT":isReset?"WRONG TOTAL":"TOTAL",{"text-anchor":"start","font-size":12,"font-weight":800,fill:isReset?"#a94331":"#24493f"});
  label(336,225,goal&&!visible?"—":isCount?total:price(total),{"text-anchor":"end","font-size":18,"font-weight":800,fill:isReset?"#a94331":"#183d33"});
 }
}


// Self-hosted, isolated visual library comparisons; no learner state, credentials,
// or cross-origin bridge. Native scene and real Python are the fallback.
function m1EnhancedVisual(root,asset,title){
 const allowed={"number-line.html":"Interactive JSXGraph floor-division number line","references.html":"Interactive Cytoscape receipt reference graph"};
 if(!Object.hasOwn(allowed,asset))return;
 const section=sprintEl("section",undefined,"sprint-panel"),slot=sprintEl("div");
 const button=sprintButton(title,()=>{
  if(slot.childElementCount){slot.replaceChildren();button.textContent=title;return;}
  const iframe=document.createElement("iframe");iframe.title=allowed[asset];iframe.setAttribute("sandbox","allow-scripts");iframe.referrerPolicy="no-referrer";iframe.src="./visuals/"+asset;iframe.style.cssText="width:100%;height:565px;border:0;border-radius:8px;display:block";slot.append(iframe);button.textContent="Close interactive experiment";
 });
 section.append(button,slot);sprintText(section,"Optional enhanced experiment. The native visual and Python code above remain available without this library.","muted");root.append(section);
}

// CP-012 semantic visual components. Shapes encode roles: tags bind names,
// trays contain ordered objects, diamonds are decisions, open frames are calls.
// These are language-level models, not physical memory layouts.
function m1Diagram(svg,label,h=226){
 svg.setAttribute("viewBox","0 0 360 "+h);svg.setAttribute("aria-label",label);svg.dataset.semantic="true";svg.classList.add("m1-semantic-diagram");
 const c={bg:"#102432",panel:"#203947",line:"#668b9a",ink:"#e7f1f4",muted:"#adcad5",mint:"#91f0c7",amber:"#ffd08d",bad:"#ffab91",paper:"#edf5ef",dark:"#24493f"};
 const draw=(t,a,v)=>{const el=visualSVG(t,a,v);svg.append(el);return el;};
 const rect=(x,y,w,h,fill=c.panel,stroke=c.line,r=7)=>draw("rect",{x,y,width:w,height:h,rx:r,fill,stroke,"stroke-width":1.4});
 const txt=(x,y,value,size=12,color=c.ink,weight=500,anchor="middle")=>{const el=draw("text",{x,y,"text-anchor":anchor},String(value));el.style.cssText="fill:"+color+";font-size:"+size+"px;font-family:system-ui,sans-serif;font-weight:"+weight;return el;};
 const pth=(d,on=true,dash=false)=>draw("path",{d,fill:"none",stroke:on?c.mint:c.line,"stroke-width":on?2.5:1.5,"stroke-dasharray":dash?"5 4":"none","stroke-linecap":"round","stroke-linejoin":"round"});
 const arrow=(a,b,x,y,on=true,dash=false)=>{pth("M"+a+" "+b+" L"+x+" "+y,on,dash);const angle=Math.atan2(y-b,x-a),p=(dx,dy)=>[x+dx*Math.cos(angle)-dy*Math.sin(angle),y+dx*Math.sin(angle)+dy*Math.cos(angle)].join(",");draw("polygon",{points:[p(0,0),p(-7,-4),p(-7,4)].join(" "),fill:on?c.mint:c.line});if(on&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const dot=draw("circle",{cx:x,cy:y,r:3,fill:c.mint});dot.append(visualSVG("animateMotion",{path:"M "+(a-x)+" "+(b-y)+" L0 0",dur:".38s",fill:"freeze"}));}};
 const fit=(x,y,value,max=24,color=c.ink)=>{const t=String(value),size=t.length>max?Math.max(10,14*max/t.length):14;txt(x,y,t,size,color,700);};
 const ticket=(x,y,w,h,title,val,active=false)=>{rect(x,y,w,h,active?"#244d47":c.panel,active?c.mint:c.line,5);txt(x+w/2,y+14,title,10,c.muted,700);fit(x+w/2,y+h-9,val,Math.max(8,w/7),active?c.mint:c.ink);};
 const tag=(x,y,w,name,on=true)=>{const d="M"+x+" "+y+" H"+(x+w-13)+" L"+(x+w)+" "+(y+19)+" L"+(x+w-13)+" "+(y+38)+" H"+x+" Z";draw("path",{d,fill:on?"#244d47":c.panel,stroke:on?c.mint:c.line,"stroke-width":1.5});txt(x+(w-9)/2,y+24,name,13,c.ink,700);};
 const title=t=>txt(14,19,t,10,c.muted,800,"start");
 rect(2,2,356,h-4,c.bg,c.line,12);
 return {c,draw,rect,txt,pth,arrow,fit,ticket,tag,title};
}
function m1BindingDiagram(svg,{names,values,phase}){
 const k=m1Diagram(svg,names.map(([n,v])=>n+" refers to value "+v).join("; ")+". "+phase),{c,rect,txt,arrow,tag,title}=k;
 title("NAMESPACE AND IMMUTABLE INTEGER VALUES");
 const unique=[...new Set(values)],loc=new Map(unique.map((v,i)=>[v,i===0?66:150]));
 names.forEach(([name,value],i)=>tag(16,i===0?47:132,142,name));
 unique.forEach((value,i)=>{const y=loc.get(value);rect(236,y-30,101,60,"#244d47",c.mint,19);txt(286,y-10,"int value",10,c.muted);txt(286,y+15,value,21,c.mint,800);});
 names.forEach(([name,value],i)=>arrow(158,i===0?66:151,236,loc.get(value)??66,true));
 txt(180,208,phase,11,c.muted,600);
}
function m1PackingDiagram(svg,count,reveal=true){
 const q=Math.floor(count/4),r=count%4,{c,rect,txt,draw,title}=m1Diagram(svg,count+" items. "+q+" full packs of four, "+r+" left over.");
 title("PACK FOUR GROCERIES PER CARTON");
 for(let j=0;j<4;j++){const x=14+j*85,n=Math.min(4,Math.max(0,count-j*4));rect(x,41,76,78,n===4?"#244d47":c.panel,n===4?c.mint:c.line,5);for(let i=0;i<4;i++){const cx=x+22+(i%2)*30,cy=62+Math.floor(i/2)*27;draw("ellipse",{cx,cy,rx:10,ry:13,fill:i<n?"#edcc91":"#162d39",stroke:i<n?"#ffd08d":c.line,"stroke-width":1.3});}txt(x+38,136,n===4?"FULL":n?"LOOSE":"EMPTY",10,n===4?c.mint:c.muted,700);}
 if(reveal){txt(180,162,count+" = "+q+" × 4 + "+r,18,c.ink,800);txt(180,190,"// gives "+q+" full packs   ·   % gives "+r+" left",12,c.mint,700);}else txt(180,183,"Which packs are complete?",14,c.ink,700);
}
function m1LogicDiagram(svg,{a,b,op,stage=2,rightLabel,errorOperand=false}){
 const skipped=op==="and"?!a:a,evalRight=stage>=1&&!skipped,result=errorOperand&&evalRight?"Error":(op==="and"?a&&b:a||b)?"True":"False";
 const {c,rect,txt,draw,arrow,title}=m1Diagram(svg,"Left: "+a+". Right: "+(stage===0?"not read":skipped?"skipped":errorOperand?"error":b)+". "+op.toUpperCase()+" result: "+(stage===0?"waiting":result)+".");
 title("PYTHON EVALUATION ORDER");
 rect(12,43,134,49,"#244d47",c.mint,7);txt(79,58,"count ≥ 5",12,c.ink,700);txt(79,80,String(a),16,c.mint,800);
 rect(12,112,134,53,evalRight?"#244d47":c.panel,evalRight?c.mint:c.line,7);txt(79,128,rightLabel,11,c.ink,700);txt(79,151,stage===0?"Not read":skipped?"Skipped":errorOperand?"Error":String(b),14,stage===0||skipped?c.muted:errorOperand?c.bad:c.mint,800);
 arrow(146,67,189,91,stage>=0);arrow(146,139,189,122,evalRight,!evalRight);
 draw("path",{d:op==="and"?"M189 76 H216 A44 36 0 0 1 216 148 H189 Z":"M189 76 Q211 110 189 148 Q247 146 264 112 Q247 78 189 76 Z",fill:"#244d47",stroke:c.mint,"stroke-width":2});txt(221,116,op.toUpperCase(),12,c.ink,800);
 arrow(264,112,279,112,stage>=1);
 rect(280,84,68,56,stage>=1?"#244d47":c.panel,c.line,7);txt(314,102,"Result",10,c.muted);txt(314,127,stage===0?"—":result,14,result==="Error"?c.bad:c.mint,800);
 txt(180,202,stage===0?"Read the left operand first":skipped?"Answer known. Right operand not executed.":errorOperand?"Right operand raises ZeroDivisionError.":"Both operands contribute to the result.",11,c.muted,600);
}
function m1BranchDiagram(svg,{pass,stage,condition,yes,no,join}){
 const {c,rect,txt,draw,arrow,title}=m1Diagram(svg,condition+" is "+pass+". "+(pass?yes:no)+" chosen. "+(stage===3?join:"Join not reached yet"));
 title("ONE DECISION, ONE PATH");
 draw("polygon",{points:"180,31 281,72 180,113 79,72",fill:"#244d47",stroke:c.mint,"stroke-width":1.8});txt(180,67,condition,12,c.ink,700);txt(180,85,String(pass),14,c.mint,800);
 arrow(79,72,57,119,pass,!pass);arrow(281,72,303,119,!pass,pass);txt(61,101,"True",10,pass?c.mint:c.muted,700);txt(299,101,"False",10,!pass?c.mint:c.muted,700);
 rect(9,119,126,47,pass?"#244d47":c.panel,pass?c.mint:c.line,6);txt(72,137,yes,12,pass?c.mint:c.muted,800);txt(72,155,pass?(stage>=2?"Run":"Selected"):"Skip",11,c.ink);
 rect(225,119,126,47,!pass?"#244d47":c.panel,!pass?c.mint:c.line,6);txt(288,137,no,12,!pass?c.mint:c.muted,800);txt(288,155,!pass?(stage>=2?"Run":"Selected"):"Skip",11,c.ink);
 arrow(72,166,150,188,pass&&stage>=3,!pass);arrow(288,166,210,188,!pass&&stage>=3,pass);
 rect(95,187,170,30,stage===3?"#edf5ef":c.panel,stage===3?c.mint:c.line,4);txt(180,207,stage===3?join:"Join after selected branch",11,stage===3?c.dark:c.muted,800);
}
function m1SequenceStrip(svg,items,selected,labels){
 // This strip is used as the upper layer of larger diagrams. Preserve space below.
 const c={ink:"#e7f1f4",muted:"#adcad5",mint:"#91f0c7"};
 const draw=(t,a,v)=>{const el=visualSVG(t,a,v);svg.append(el);return el;};const text=(x,y,v,size=12,col=c.ink)=>{const el=draw("text",{x,y,"text-anchor":"middle"},String(v));el.style.cssText="font-size:"+size+"px;fill:"+col+";font-weight:650";};
 if(!items.length){draw("rect",{x:70,y:27,width:220,height:55,rx:7,fill:"#203947",stroke:"#668b9a","stroke-dasharray":"5 4"});text(180,58,"Empty sequence · []",14,c.muted);return;}
 const w=Math.min(89,330/items.length),start=(360-w*items.length)/2;
 draw("rect",{x:start-2,y:27,width:w*items.length+4,height:60,rx:8,fill:"#102432",stroke:"#668b9a"});
 items.forEach((item,i)=>{const x=start+i*w,on=selected===i;draw("rect",{x:x+3,y:32,width:w-6,height:50,rx:4,fill:on?"#244d47":"#203947",stroke:on?c.mint:"#668b9a","stroke-width":on?2:1});if(labels)text(x+w/2,20,i,11,c.muted);text(x+w/2,64,item,Math.min(17,(w-10)/Math.max(1,String(item).length)),on?c.mint:c.ink);});
 if(selected>=0&&selected<items.length){const x=start+w*(selected+.5);draw("polygon",{points:(x-5)+",91 "+(x+5)+",91 "+x+",83",fill:c.mint});}
}
function m1ListIdentity(svg,{raw,work,copy,noneBinding=false}){
 const {c,rect,txt,tag,arrow,title}=m1Diagram(svg,"raw refers to ["+raw.join(", ")+"]"+(work===null?(noneBinding?". work refers to None after append mutated raw.":". No second list reference shown."):". work refers to ["+work.join(", ")+"]. "+(copy?"Separate outer lists.":"Same outer list.")));
 title("NAMES → LIST OBJECTS");
 const tray=(x,y,items,id)=>{rect(x,y,173,70,"#244d47",c.mint,8);txt(x+86,y+16,id+" · list object",11,c.muted,700);const w=156/Math.max(items.length,1);items.forEach((v,i)=>{rect(x+8+i*w,y+27,w-4,35,c.panel,c.line,4);txt(x+8+(i+.5)*w,y+49,v,14,c.mint,800);});if(!items.length)txt(x+86,y+48,"[]",14,c.ink);};
 tag(12,48,123,"raw");tray(175,31,raw,"A");arrow(135,67,175,66);
 if(work!==null){tag(12,137,123,"work");if(copy){tray(175,119,work,"B");arrow(135,156,175,154);}else arrow(135,156,175,76);}
 if(noneBinding){tag(12,137,123,"work");rect(180,132,161,48,c.panel,c.line,6);txt(260,161,"None",15,c.amber,800);arrow(135,156,180,156);}
 txt(180,212,work===null?(noneBinding?"append mutates; returns None":"One binding"):copy?"Two distinct outer objects":"Two names share the same object",12,c.mint,700);
}
function m1DataPipeline(svg,nodes,active,hideFuture=false){
 const height=Math.max(226,nodes.length*55+28),{c,rect,txt,arrow,draw,title,fit}=m1Diagram(svg,nodes.map(([l,v],i)=>l+": "+(hideFuture&&i>active?"not reached":v)+(i===active?" (active)":"")).join("; "),height);
 title("FOLLOW THE DATA");
 const w=320;
 nodes.forEach(([label,value],i)=>{const y=28+i*55,isActive=i===active,seen=i<=active;rect(13,y,w,43,isActive?"#244d47":c.panel,isActive?c.mint:c.line,5);draw("circle",{cx:30,cy:y+21,r:10,fill:seen?c.mint:"#45616c"});txt(30,y+24,i+1,10,seen?c.dark:c.ink,800);
 txt(48,y+15,label,10,c.muted,700,"start");fit(184,y+35,hideFuture&&!seen?"Not reached yet":value,37,isActive?c.mint:seen?c.ink:c.muted);if(i<nodes.length-1)arrow(30,y+43,30,y+54,i<active,i>=active);});
}
function m1FunctionDiagram(svg,{n,returns,step}){
 const result=n+2,active=step===1||step===2,{c,rect,txt,arrow,title}=m1Diagram(svg,"Caller argument "+n+". "+(active?"Call frame active, local price "+n:step===0?"Function defined, body not executed":"Call ended")+". "+(step>=3?"Caller result "+(returns?result:"None"):"Return not assigned")+". Console "+(step>=2&&!returns?result:"")+(step===4?(returns?result:" then None"):"")+".",258);
 title("CALLER AND FUNCTION FRAME");
 rect(12,32,336,62,c.panel,c.line,8);txt(24,47,"CALLER",10,c.muted,800,"start");txt(92,70,step===0?"def add_fee":"arg: "+n,14,c.ink,700);txt(267,70,step>=3?"result = "+(returns?result:"None"):"result not bound",13,step>=3?c.mint:c.muted,700);
 rect(36,119,288,74,active?"#244d47":"#162b37",active?c.mint:c.line,7);txt(48,135,"LOCAL: add_fee(price)",11,c.muted,800,"start");txt(104,161,active?"price = "+n:step===0?"No call yet":"Frame ended",13,active?c.mint:c.muted,700);
 txt(250,162,step===2?"price + 2 = "+result:step>=3?"Returned":"Waiting",12,step===2?c.mint:c.muted,700);
 if(active)arrow(92,94,92,119,true);if(step===3&&returns)arrow(266,119,266,94,true);
 if(step>=2&&!returns)arrow(250,193,250,209,true);
 rect(18,211,324,36,c.paper,c.line,6);txt(28,224,"CONSOLE",9,c.dark,800,"start");txt(250,236,step===4?(returns?result:result+" then None"):step>=2&&!returns?result:"Nothing printed yet",13,c.dark,700);
}
function m1ProductQuantity(svg,qty,price){
 const {c,rect,txt,draw,arrow,title}=m1Diagram(svg,qty+" identical items, "+price+" cents each, total "+qty*price+" cents.");
 title("SAME PRODUCT, TWO UNITS");
 const width=Math.min(70,320/Math.max(1,qty)-6),gap=9,start=(360-qty*width-(qty-1)*gap)/2;
 if(qty===0)txt(180,82,"Empty basket · zero units",14,c.muted,700);
 for(let i=0;i<qty;i++){const x=start+i*(width+gap);rect(x,44,width,67,"#b97839","#f0c487",Math.min(20,width/3));for(let j=0;j<2;j++)draw("path",{d:"M"+(x+width*.20+j*width*.33)+" 60 q"+width*.13+" -10 "+width*.22+" -2",fill:"none",stroke:"#f6dba9","stroke-width":2});txt(x+width/2,96,price+"¢",Math.min(16,width/3.5),c.dark,800);arrow(x+width/2,112,180,146);}
 rect(50,146,260,61,c.paper,c.line,5);txt(180,163,"QUANTITY × UNIT PRICE",11,c.dark,800);txt(180,188,qty+" × "+price+" = "+qty*price+"¢",20,c.dark,800);
}
function m1ExpressionTree(svg,par){
 const {c,draw,rect,txt,arrow,title}=m1Diagram(svg,par?"Group addition first: (2+3)*4 = 20.":"Multiply first: 2+3*4 = 14.");
 title("EXPRESSION TREE · EVALUATE FROM THE LEAVES");
 const node=(x,y,v,active)=>{draw("circle",{cx:x,cy:y,r:20,fill:active?"#244d47":c.panel,stroke:active?c.mint:c.line,"stroke-width":2});txt(x,y+6,v,19,active?c.mint:c.ink,800);};
 node(180,59,par?"×":"+",false);node(par?93:267,120,par?"+":"×",true);node(par?267:93,120,par?"4":"2",false);
 arrow(par?93:267,100,167,73,false);arrow(par?267:93,100,193,73,false);
 const lx=par?49:222,rx=par?137:310;node(lx,183,par?"2":"3",true);node(rx,183,par?"3":"4",true);arrow(lx,163,par?85:259,139,true);arrow(rx,163,par?101:275,139,true);
 txt(180,217,par?"(2 + 3) × 4 = 5 × 4 = 20":"2 + (3 × 4) = 2 + 12 = 14",12,c.mint,700);
}
function m1DiscountArea(svg,quarter){
 const total=quarter*4,{c,rect,txt,title}=m1Diagram(svg,"Four equal quarters of "+quarter+" cents. Discount is one quarter, leaving "+quarter*3+" cents.");
 title("A DISCOUNT IS A PART OF THE WHOLE");
 for(let i=0;i<4;i++){rect(20+80*i,54,80,83,i===0?"#a15e37":"#244d47",i===0?c.amber:c.mint,2);txt(60+80*i,81,"25%",13,c.ink,800);txt(60+80*i,112,quarter+"¢",17,c.ink,800);}
 txt(180,151,total+"¢ original bill",14,c.ink,800);txt(180,180,"Remove "+quarter+"¢  →  pay "+quarter*3+"¢",18,c.mint,800);txt(180,207,"25% = 25/100 = 1/4",12,c.muted,600);
}
function m1ThresholdDiagram(svg,n,strict,pass){
 const {c,draw,rect,txt,title}=m1Diagram(svg,"Count "+n+"; threshold five; "+(strict?"greater than":"greater than or equal")+"; "+pass+".");
 title("BASKET COUNT AT THE PROMOTION BOUNDARY");
 const x=v=>20+v*21;rect(x(5)+(strict?3:0),58,340-x(5)-(strict?3:0),20,"#244d47","none",1);
 draw("line",{x1:20,y1:78,x2:335,y2:78,stroke:c.line,"stroke-width":2});for(const i of [0,5,10,15]){draw("line",{x1:x(i),y1:72,x2:x(i),y2:85,stroke:c.line});txt(x(i),100,i,11,c.muted);}
 draw("circle",{cx:x(5),cy:78,r:5,fill:strict?c.bg:c.mint,stroke:c.mint,"stroke-width":2});
 draw("path",{d:"M"+x(n)+" 41 l-7 12 h14z",fill:c.amber});txt(x(n),37,n,13,c.amber,800);
 rect(54,124,252,65,pass?"#244d47":c.panel,pass?c.mint:c.line,7);txt(180,144,n+(strict?" > ":" ≥ ")+"5",15,c.ink,700);txt(180,175,pass?"True · qualifies":"False · not eligible",17,pass?c.mint:c.bad,800);
}
function m1ExceptionDiagram(svg,{input,valid,handled,zero=false,step=3}){
 const {c,rect,txt,arrow,draw,title}=m1Diagram(svg,"Input "+input+". "+(step>0?(valid?"Converted successfully":handled?"ValueError handled":"ValueError unhandled"):"Not converted")+". "+(step===3?"Continue if handled.":""));
 title("SCAN → VALIDATE → ACCEPT OR REJECT");
 rect(15,30,330,37,c.panel,c.line,4);txt(25,45,"SCAN TEXT",9,c.muted,800,"start");txt(285,54,JSON.stringify(input),16,c.ink,800);arrow(180,67,180,82,step>=1);
 draw("polygon",{points:"180,80 278,112 180,144 82,112",fill:"#244d47",stroke:c.mint,"stroke-width":2});txt(180,108,"int(text)",13,c.ink,800);txt(180,125,step>=1?(valid?"valid":"ValueError"):"waiting",11,valid?c.mint:c.bad,700);
 arrow(82,112,61,160,step>=2&&valid,!valid);arrow(278,112,299,160,step>=2&&!valid,valid);
 rect(8,160,132,43,valid&&step>=2?"#244d47":c.panel,c.line,5);txt(74,175,"NORMAL",10,c.muted,800);txt(74,192,valid&&step>=2?"value = "+input:"not executed",12,c.mint,700);
 rect(220,160,132,43,!valid&&step>=2?"#633d34":c.panel,c.line,5);txt(286,175,handled?"HANDLER":"UNHANDLED",10,c.muted,800);txt(286,192,!valid&&step>=2?(handled?(zero?"None":"invalid"):"Stops"):"not executed",12,c.bad,700);
 txt(180,217,step>=3?(valid?(handled?"Continue after try":"Conversion succeeds"):handled?"Continue after handler":"Script stops"):"Follow chosen path",10,c.muted,700);
}
function m1ExceptionStack(svg,step){
 const {c,rect,txt,arrow,title}=m1Diagram(svg,"Exception example. "+["Top-level starts","receipt called","parse called","ValueError in parse","Propagates to receipt","Uncaught at top-level"][step]+".",252);
 title("CALL STACK · FAIL THEN UNWIND");
 const frames=[["Top-level","receipt('bad')"],["receipt","parse(text)"],["parse","int(text)"]],active=step<=2?step:5-step;
 frames.forEach(([label,body],i)=>{const y=34+i*63;rect(27+i*12,y,306-i*24,52,i===active?(step>=3?"#633d34":"#244d47"):c.panel,i===active?(step>=3?c.bad:c.mint):c.line,6);txt(44+i*12,y+16,label,11,c.muted,800,"start");txt(180,y+37,body,14,i===active&&step>=3?c.bad:c.ink,700);if(i<2){if(step>=3)arrow(317-i*12,y+64,317-i*12,y+52,active<=i+1);else arrow(180,y+52,180,y+63,step>i);}});
 txt(180,239,step>=3?"ValueError travels back; no handler":"Calls open frames; locals belong to each call",12,step>=3?c.bad:c.mint,700);
}
function m1IteratorDiagram(svg,items,k,generator){
 const {c,rect,txt,arrow,title}=m1Diagram(svg,(generator?"Generator":"Iterator")+". "+k+" next requests; "+(k===0?"nothing requested":k>items.length?"StopIteration":"value "+items[k-1]));
 title(generator?"GENERATOR RESUMES AT YIELD":"ITERATOR ADVANCES A CURSOR");
 items.forEach((v,i)=>{const x=73+i*114;rect(x,43,100,58,i<k?"#244d47":c.panel,i<k?c.mint:c.line,6);txt(x+50,58,"position "+i,10,c.muted);txt(x+50,86,v,20,i<k?c.mint:c.ink,800);});
 if(k>0&&k<=items.length)arrow(123+(k-1)*114,101,180,137);
 rect(55,137,250,60,k===0?c.panel:"#244d47",c.line,6);txt(180,154,"next()",12,c.muted,800);txt(180,181,k===0?"Not requested":k>items.length?"StopIteration":items[k-1],17,k>items.length?c.amber:c.mint,800);
 txt(180,217,k>items.length?"No more values; create a new iterator.":"Each request returns at most one value.",11,c.muted,700);
}
function m1ReusePrice(svg,n,named){
 const {c,rect,txt,tag,arrow,title}=m1Diagram(svg,named?"One price binding feeds both printed uses: "+n+", "+n:"Two copies of literal "+n+" are printed independently.");
 title("ONE SCANNED PRICE, TWO USES");
 if(named){tag(98,35,164,"price");txt(180,97,n+" cents",20,c.mint,800);arrow(180,103,86,133);arrow(180,103,274,133);}
 else {rect(16,40,145,51,c.panel,c.line,6);rect(199,40,145,51,c.panel,c.line,6);txt(88,71,n+" cents",17,c.ink,800);txt(272,71,n+" cents",17,c.ink,800);arrow(88,91,88,133);arrow(272,91,272,133);}
 rect(16,133,145,70,c.paper,c.line,5);rect(199,133,145,70,c.paper,c.line,5);
 txt(88,151,"RECEIPT PRICE",10,c.dark,800);txt(88,181,n+"¢",21,c.dark,800);
 txt(272,151,"PRICE USED IN TOTAL",10,c.dark,800);txt(272,181,n+"¢",21,c.dark,800);
}
function m1WhileDiagram(svg,n,k){
 const stock=n-k,{c,rect,txt,draw,arrow,pth,title}=m1Diagram(svg,"Initial stock "+n+". "+k+" consumed, "+stock+" remaining. stock > 0 is "+(stock>0)+".",246);
 title("WHILE · CHECK BEFORE EVERY VISIT");
 for(let i=0;i<n;i++){const x=35+i*59;rect(x,31,52,42,i<k?"#162d39":"#a37442",i<k?c.line:c.amber,5);txt(x+26,58,i<k?"✓":"Item "+(i+1),11,i<k?c.muted:c.ink,700);}
 if(!n)txt(180,54,"Empty shelf",13,c.muted);
 arrow(180,74,180,86,stock>0);
 draw("polygon",{points:"180,85 266,116 180,147 94,116",fill:"#244d47",stroke:c.mint,"stroke-width":2});txt(180,111,"stock > 0",12,c.ink,700);txt(180,129,String(stock>0),13,c.mint,800);
 arrow(94,116,63,169,stock>0,!stock);arrow(266,116,298,169,!stock,stock>0);
 rect(10,169,120,45,stock>0?"#244d47":c.panel,c.line,5);txt(70,185,"True",10,c.muted);txt(70,203,"stock -= 1",13,c.mint,700);
 rect(230,169,120,45,!stock?c.paper:c.panel,c.line,5);txt(290,185,"False",10,!stock?c.dark:c.muted);txt(290,203,"Exit loop",13,!stock?c.dark:c.muted,700);
 pth("M70 214 V231 H8 V116 H94",stock>0,stock===0);draw("polygon",{points:"94,116 86,112 86,120",fill:stock>0?c.mint:c.line});txt(172,240,stock+" items left",11,c.muted,700);
}
function m1LoopControlDiagram(svg,stop,k){
 const printed=[1,2,3,4].slice(0,k).filter(x=>x!==2&&(!stop||x<2));
 const {c,rect,txt,arrow,title}=m1Diagram(svg,(stop?"break":"continue")+" on price 2. Visited "+k+". Printed "+printed.join(", ")+".");
 title("VISIT ITEM → CHECK RULE → PRINT OR CHANGE PATH");
 for(let i=0;i<4;i++){const x=19+i*83,visited=i<k,skip=visited&&i===1;rect(x,46,74,55,skip?"#6c4836":visited?"#244d47":c.panel,skip?c.amber:visited?c.mint:c.line,6);txt(x+37,65,"Price "+(i+1),12,c.ink,700);txt(x+37,88,skip?(stop?"BREAK":"SKIP"):visited?"Printed":stop&&k>=2?"Not visited":"Waiting",10,skip?c.amber:c.muted,700);}
 if(k>0)arrow(56+83*(k-1),102,180,137,true);
 rect(48,137,264,57,c.paper,c.line,5);txt(180,154,"CONSOLE",10,c.dark,800);txt(180,177,printed.length?printed.join("   "):"Nothing yet",17,c.dark,800);
 txt(180,217,k===0?"Predict what happens when the price is 2":stop&&k>=2?"Loop stopped: later items are not visited.":k===2?"Skip only this visit; continue with price 3.":"Advance to the next item.",11,c.muted,700);
}
function m1DictionaryLookup(svg,key){
 const {c,rect,txt,arrow,title}=m1Diagram(svg,"Key "+key+" selects price "+(key==="EGG"?5:4)+".");
 title("PRODUCT CODE → PRICE LOOKUP");
 rect(15,32,330,39,c.panel,c.line,5);txt(28,48,"SCANNED KEY",10,c.muted,800,"start");txt(286,56,key,16,c.mint,800);
 [["EGG",5],["MILK",4]].forEach(([label,value],i)=>{const y=85+i*36,on=key===label;rect(35,y,290,32,on?"#244d47":c.panel,on?c.mint:c.line,4);txt(92,y+21,label,13,c.ink,700);txt(273,y+21,value+" cents",13,on?c.mint:c.ink,700);if(on)arrow(286,71,273,y,true);});
 rect(60,172,240,40,c.paper,c.line,5);txt(180,197,"prices['"+key+"'] = "+(key==="EGG"?5:4),14,c.dark,800);
}
function m1SetDeduplicate(svg){
 const {c,rect,txt,arrow,title}=m1Diagram(svg,"Three input codes EGG, MILK, EGG become two unique codes EGG and MILK. Set order is not guaranteed.");
 title("DUPLICATE CODES → DISTINCT MEMBERS");
 ["EGG","MILK","EGG"].forEach((v,i)=>{rect(17+i*113,34,100,49,c.panel,c.line,5);txt(67+i*113,63,v,14,c.ink,800);});
 arrow(67,83,110,131,true);arrow(180,83,250,131,true);arrow(293,83,110,131,true);
 rect(53,131,114,56,"#244d47",c.mint,25);rect(193,131,114,56,"#244d47",c.mint,25);txt(110,164,"EGG",15,c.mint,800);txt(250,164,"MILK",15,c.mint,800);txt(180,213,"2 unique codes · order not guaranteed",12,c.muted,700);
}
function m1NestedCopy(svg,deep,edited){
 const {c,rect,txt,arrow,tag,title}=m1Diagram(svg,(deep?"Deep copy":"Shallow copy")+". raw outer A and work outer B are distinct. "+(deep?"Separate inner objects.":"Both point at inner object A.")+" "+(edited?"Edited inner list has 9.":"Initial inner list has 1."));
 title("OUTER COPY DOES NOT NECESSARILY COPY INNER OBJECTS");
 tag(15,35,140,"raw");tag(205,35,140,"work");arrow(85,73,85,91);arrow(275,73,275,91);
 rect(20,92,130,40,c.panel,c.line,5);rect(210,92,130,40,c.panel,c.line,5);txt(85,117,"Outer A [ref]",12,c.ink,700);txt(275,117,"Outer B [ref]",12,c.ink,700);
 arrow(85,132,85,160);arrow(275,132,deep?275:85,160);
 rect(15,160,140,42,"#244d47",c.mint,7);txt(85,176,"Inner A",10,c.muted);txt(85,193,edited&&!deep?"[1, 9]":"[1]",13,c.mint,800);
 if(deep){rect(205,160,140,42,"#244d47",c.mint,7);txt(275,176,"Inner B",10,c.muted);txt(275,193,edited?"[1, 9]":"[1]",13,c.mint,800);}
 txt(180,219,deep?"Two inner objects":"One shared inner object",11,c.muted,700);
}
function m1PackageDiagram(svg){
 const {c,rect,txt,draw,arrow,title}=m1Diagram(svg,"Receipt package contains __init__.py, pricing.py and parsing.py. reporting imports pricing and parsing.");
 title("RECEIPT PACKAGE · DEPENDENCY DIRECTION");
 draw("path",{d:"M12 49 V26 H118 L140 43 H348 V204 H12 Z",fill:c.panel,stroke:c.line,"stroke-width":2});txt(25,44,"receipt/",13,c.muted,800,"start");txt(180,67,"__init__.py",12,c.ink,700);
 rect(28,88,137,44,"#244d47",c.mint,5);rect(195,88,137,44,"#244d47",c.mint,5);txt(96,104,"pricing.py",12,c.ink,800);txt(96,122,"calculate()",10,c.muted);txt(263,104,"parsing.py",12,c.ink,800);txt(263,122,"parse()",10,c.muted);
 rect(105,158,150,36,c.paper,c.line,4);txt(180,180,"reporting.py",13,c.dark,800);arrow(142,158,96,132);arrow(218,158,263,132);txt(180,217,"Arrows show imports, not runtime call order.",10,c.muted,700);
}
function m1MathMap(svg,q){
 const {c,rect,txt,draw,title}=m1Diagram(svg,"Cost = 3 times quantity. Quantity "+q+", cost "+q*3+".");
 title("ONE INPUT MAPS TO ONE COST");
 const x=v=>42+v*64,y=v=>183-v*11;
 draw("line",{x1:x(0),y1:y(0),x2:x(4)+17,y2:y(0),stroke:c.line,"stroke-width":1.8});
 draw("line",{x1:x(0),y1:y(0),x2:x(0),y2:y(12)-10,stroke:c.line,"stroke-width":1.8});
 draw("line",{x1:x(0),y1:y(0),x2:x(4),y2:y(12),stroke:c.mint,"stroke-width":2.5});
 for(let i=0;i<=4;i++){draw("circle",{cx:x(i),cy:y(3*i),r:i===q?6:3,fill:i===q?c.amber:c.mint});txt(x(i),201,i,10,c.muted);}
 draw("path",{d:"M"+x(q)+" "+y(0)+" V"+y(q*3)+" H"+x(0),fill:"none",stroke:c.amber,"stroke-dasharray":"4 3"});txt(23,y(0),0,10,c.muted);txt(23,y(12),12,10,c.muted);
 rect(151,35,192,31,c.panel,c.line,5);txt(247,55,"q = "+q+"  →  3q = "+q*3,12,c.ink,800);txt(180,217,"Quantity (items)",10,c.muted,700);
}
function m1RoundingDiagram(svg,out){
 const even=out==="2.34",{c,rect,txt,draw,title}=m1Diagram(svg,"2.345 is equally distant from 2.34 and 2.35. Chosen rounding policy produces "+out+".");
 title("THE DECIMAL IS EXACTLY HALFWAY");
 draw("line",{x1:56,y1:90,x2:304,y2:90,stroke:c.line,"stroke-width":2});
 [[56,"2.34"],[180,"2.345"],[304,"2.35"]].forEach(([x,v])=>{draw("circle",{cx:x,cy:90,r:x===180?7:5,fill:x===180?c.amber:(even?x===56:x===304)?c.mint:c.line});txt(x,113,v,14,c.ink,700);});
 txt(118,74,"0.005",11,c.muted);txt(242,74,"0.005",11,c.muted);
 rect(20,145,320,56,"#244d47",c.mint,6);txt(180,164,even?"HALF-EVEN: even last digit wins":"HALF-UP: round away from zero at tie",12,c.ink,700);txt(180,188,out,21,c.mint,800);
}
function m1ScopeDiagram(svg,boxes,step){
 const {c,rect,txt,arrow,fit,title}=m1Diagram(svg,boxes.map(([l,v],i)=>l+": "+v+(i===step?" (inspect)":"")).join("; "),Math.max(226,boxes.length*54+29));
 title("NAMES, FRAMES AND LOOKUP");
 boxes.forEach(([label,value],i)=>{const margin=12+i*8,w=336-i*16,y=28+i*54;rect(margin,y,w,44,i===step?"#244d47":c.panel,i===step?c.mint:c.line,6);txt(margin+10,y+15,label,10,c.muted,800,"start");fit(180,y+34,value,36,i===step?c.mint:c.ink);if(i<boxes.length-1)arrow(180,y+44,180,y+54,i===step);});
}
function m1ArgumentDiagram(svg,boxes,error){
 const {c,rect,txt,fit,arrow,title}=m1Diagram(svg,boxes.map(([l,v])=>l+": "+v).join("; "));
 title("ARGUMENTS → PARAMETER BINDING");
 boxes.slice(0,2).forEach(([l,v],i)=>{const x=13+i*177;rect(x,37,157,67,c.panel,c.line,6);txt(x+78,54,l,10,c.muted,700);fit(x+78,83,v,19);arrow(x+78,104,180,136,!error,error);});
 rect(35,136,290,64,error?"#633d34":"#244d47",error?c.bad:c.mint,7);txt(180,155,boxes[2][0],12,c.ink,800);fit(180,183,boxes[2][1],39,error?c.bad:c.mint);
}
function m1RelationshipDiagram(svg,boxes,error){
 const {c,rect,txt,fit,tag,arrow,title}=m1Diagram(svg,boxes.map(([l,v])=>l+": "+v).join("; "));
 title("OBJECT RELATIONSHIP OR PROTOCOL");
 boxes.slice(0,2).forEach(([l,v],i)=>{const x=12+i*176;rect(x,35,160,69,c.panel,c.line,7);txt(x+80,53,l,10,c.muted,700);fit(x+80,82,v,20);arrow(x+80,104,180,142,!error,error);});
 rect(27,142,306,57,error?"#633d34":"#244d47",error?c.bad:c.mint,6);txt(180,160,boxes[2][0],10,c.muted,800);fit(180,186,boxes[2][1],40,error?c.bad:c.mint);
}
function m1ErrorKindDiagram(svg,mode){
 const examples=["print(2 + 3)","print(2 + )","print(2 / 0)"],statuses=["Wrong goal","SyntaxError","ZeroDivisionError"];
 const {c,rect,txt,arrow,title,draw}=m1Diagram(svg,examples[mode]+". "+(mode===0?"Runs and prints 5, but expected 6.":mode===1?"Parser rejects source before any execution.":"Parser succeeds; execution raises ZeroDivisionError."),250);
 title("WHERE DID THE CHECKOUT FAIL?");
 rect(12,32,336,43,c.panel,c.line,6);txt(23,48,"SOURCE",10,c.muted,800,"start");txt(180,64,examples[mode],14,c.ink,800);
 arrow(180,75,180,87,true);
 rect(20,87,320,43,mode===1?"#633d34":"#244d47",mode===1?c.bad:c.mint,6);txt(32,102,"1 · PARSE",10,c.muted,800,"start");txt(270,114,mode===1?"✕ Rejected":"✓ Parsed",13,mode===1?c.bad:c.mint,800);
 arrow(180,130,180,143,mode!==1,mode===1);
 rect(20,143,320,43,mode===2?"#633d34":c.panel,mode===2?c.bad:c.line,6);txt(32,158,"2 · EXECUTE",10,c.muted,800,"start");txt(260,174,mode===1?"Not executed":mode===2?"✕ Division failed":"Printed 5",13,mode===2?c.bad:c.ink,800);
 arrow(180,186,180,199,mode===0,mode!==0);
 rect(20,199,320,40,mode===0?"#633d34":c.panel,mode===0?c.amber:c.line,6);txt(32,214,"3 · CHECK GOAL",10,c.muted,800,"start");txt(260,229,mode===0?"Expected 6, got 5":"No result",12,mode===0?c.amber:c.muted,700);
}
function m1ReceiptPipeline(svg,a,b,step){
 const {c,rect,txt,draw,arrow,title}=m1Diagram(svg,"Checkout pipeline. Inputs "+a+" and "+b+" as text. "+["Parse first price "+a,"Both numeric: "+a+", "+b,"Calculated subtotal "+(a+b),"Report total "+(a+b)+" cents"][step]+".",270);
 title("ONE RECEIPT, FOUR RESPONSIBILITIES");
 rect(12,31,336,51,c.panel,c.line,6);txt(23,47,"SCANNER / INPUT",10,c.muted,800,"start");
 for(let i=0;i<13;i++)draw("rect",{x:26+i*3,y:54,width:i%3===0?2:1,height:19,fill:c.ink});
 txt(145,66,JSON.stringify(String(a)),16,c.ink,700);txt(269,66,JSON.stringify(String(b)),16,c.ink,700);
 arrow(180,82,180,94,step>=0);
 rect(12,94,336,47,step<=1?"#244d47":c.panel,step<=1?c.mint:c.line,6);txt(23,110,"PARSE",10,c.muted,800,"start");txt(147,126,a,17,c.mint,800);txt(269,126,step>=1?b:"—",17,step>=1?c.mint:c.muted,800);
 arrow(180,141,180,155,step>=2,step<2);
 rect(12,155,336,44,step===2?"#244d47":c.panel,step===2?c.mint:c.line,6);txt(23,171,"CALCULATE",10,c.muted,800,"start");txt(230,184,step>=2?a+" + "+b+" = "+(a+b):"Waiting for values",14,step>=2?c.mint:c.muted,700);
 arrow(180,199,180,212,step>=3,step<3);
 rect(51,212,258,45,step===3?c.paper:c.panel,step===3?c.mint:c.line,5);txt(63,226,"RECEIPT",10,step===3?c.dark:c.muted,800,"start");txt(264,245,step===3?(a+b)+"¢":"Not printed",16,step===3?c.dark:c.muted,800,"end");
}
function m1IndexDiagram(svg,items,index,kind,valid,idx){
 const slice=kind==="slice",end=Math.max(0,Math.min(3,index)),names=kind==="text-index"?["Character","Character","Character"]:["Bread","Milk","Apples"],{c,rect,txt,arrow,title}=m1Diagram(svg,items.map((v,i)=>"Index "+i+" = "+v).join("; ")+". "+(slice?"Slice selects "+items.slice(0,end).join(", "):valid?"Index "+index+" returns "+items[idx]:"IndexError: position does not exist")+".");
 title(kind==="text-index"?"TEXT CHARACTERS IN ORDER":"STORED RECEIPT POSITIONS");
 items.forEach((v,i)=>{const x=14+111*i,on=slice?i<end:valid&&i===idx;txt(x+51,38,kind==="negative-index"?i+" / "+(i-items.length):i,12,c.muted,700);rect(x,46,102,63,on?"#244d47":c.panel,on?c.mint:c.line,6);txt(x+51,62,names[i],10,c.muted,700);txt(x+51,91,v,22,on?c.mint:c.ink,800);if(on)arrow(x+51,109,180,145,true);});
 rect(39,145,282,62,slice||valid?c.paper:"#633d34",slice||valid?c.mint:c.bad,5);txt(180,162,slice?"items[0:"+end+"]":"items["+index+"]",12,slice||valid?c.dark:c.ink,700);txt(180,191,slice?"["+items.slice(0,end).join(", ")+"]":valid?items[idx]:"IndexError",18,slice||valid?c.dark:c.bad,800);
}

// Mechanism-specific geometry. State derives from the same teaching cases
// whose expected outputs are checked against Python; these are not actual
// CPython heap layouts or live debugger suspension.
function m1ClosureLifetime(svg,fee,step){
 const {c,rect,txt,ticket,arrow,title,tag}=m1Diagram(svg,`Closure model: ${["outer frame binds fee "+fee,"inner callable captures fee binding","outer call returns; fee binding remains alive","call f(5) reads fee "+fee+" and returns "+(5+fee)][step]}`,260);
 title("CLOSURE · A BINDING OUTLIVES ITS CALL");
 rect(12,35,336,76,step<2?c.panel:c.bg,step<2?c.mint:c.line,6);
 txt(180,50,step<2?"OUTER CALL · make_rule(fee)":"OUTER CALL HAS ENDED",11,c.muted,800);
 ticket(22,66,142,36,"fee binding",step<2?fee:"frame ended",step<2);
 ticket(196,66,142,36,"local rule",step>=2?"frame ended":step===1?"callable":"not yet",step===1);
 if(step===1)arrow(196,84,164,84);
 rect(12,125,336,68,c.panel,c.line,6);
 txt(180,140,"RETURNED CALLABLE + RETAINED BINDING",10,c.muted,800);
 tag(25,149,116,"f / rule",step>=2);
 ticket(210,148,125,38,"retained fee",step>=2?fee:"—",step>=2);
 arrow(141,168,210,168,step>=2,step<2);
 ticket(12,205,336,43,step===3?"Call with price = 5":"Caller",step===3?`5 + ${fee} = ${5+fee}`:"waiting",step===3);
}
function m1LateBindingDiagram(svg,captured,step){
 const created=Math.min(3,step+1),done=step===3,value=Math.min(step,2),out=captured?[0,1,2]:[2,2,2];
 const {c,rect,txt,ticket,arrow,title}=m1Diagram(svg,`Late binding model: ${created} functions created; ${captured?"distinct default values":"one shared i binding now "+value}; ${done?"results "+out.join(", "):"calls not run yet"}`,245);
 title(captured?"DEFAULT ARGUMENTS CAPTURE EACH VALUE":"CLOSURES SHARE ONE LOOP BINDING");
 for(let i=0;i<3;i++){
  const x=12+i*116,on=i<created;
  ticket(x,36,104,49,"function "+i,on?"f"+i:"not created",on);
  if(captured){arrow(x+52,85,x+52,115,on,!on);ticket(x,115,104,42,"default i",on?i:"—",on);}
  else if(on)arrow(x+52,85,180,115,true);
 }
 if(!captured)ticket(100,115,160,42,"ONE RETAINED CELL","i = "+value,true);
 ticket(12,174,336,53,"Call all three functions",done?"["+out.join(", ")+"]":"Wait until loop finishes",done);
}
function m1MroDiagram(svg,step,coop){
 const order=["D","B","C","A","object"];
 const {c,rect,txt,ticket,arrow,title}=m1Diagram(svg,`Diamond inheritance D(B,C), B(A), C(A). MRO D → B → C → A → object. Inspect ${order[step]}. ${coop?"Cooperative calls produce BCA":"The shared base occurs once"}.`,268);
 title("INHERITANCE GRAPH ≠ METHOD SEARCH ORDER");
 const nodes=[[180,36,"D"],[78,91,"B"],[282,91,"C"],[180,150,"A"]];
 for(const [a,b] of [[0,1],[0,2],[1,3],[2,3]])arrow(nodes[a][0],nodes[a][1]+30,nodes[b][0],nodes[b][1],false);
 nodes.forEach(([x,y,label])=>{rect(x-30,y,60,30,order[step]===label?"#244d47":c.panel,order[step]===label?c.mint:c.line,5);txt(x,y+20,label,13,c.ink,800);});
 txt(180,199,"LINEAR ORDER USED BY LOOKUP / super()",10,c.muted,800);
 order.forEach((label,i)=>{const x=9+70*i;rect(x,208,62,25,i===step?"#244d47":c.panel,i===step?c.mint:c.line,4);txt(x+31,225,label,11,i===step?c.mint:c.ink,700);if(i<4)arrow(x+62,220,x+70,220,i<step);});
 txt(180,252,coop?"B → C → A: method chain stops at A":"Shared base A appears once",11,c.mint,700);
}
function m1GcDiagram(svg,cycle,step){
 const {c,rect,txt,ticket,tag,arrow,title}=m1Diagram(svg,cycle?
 `Cycle model: ${["strong roots a and b reach both nodes, weak reference does not own","a and b deleted, nodes still reference each other but are unreachable","cyclic collection reclaims unreachable nodes, weak reference is empty"][step]}`:
 `Strong reference model: ${["x points to list","y also names same list; observed count rises","both names still reach the same list"][step]}`,248);
 title(cycle?"REACHABILITY · ROOTS, STRONG AND WEAK REFERENCES":"CPYTHON · ONE MORE STRONG REFERENCE");
 if(!cycle){
  tag(18,45,120,"x");
  tag(18,99,120,step?"y":"y unbound",step>0);
  ticket(205,76,140,63,"One list object","[]",true);
  arrow(138,64,205,101);if(step>0)arrow(138,118,205,112);
  ticket(12,174,336,56,"Observed comparison",step?"getrefcount rises by one":"measure before alias",step>0);
 }else{
  tag(18,39,105,step?"a deleted":"a",step===0);tag(18,91,105,step?"b deleted":"b",step===0);
  tag(18,143,105,"weak w",false);
  ticket(207,47,133,47,"Node A",step===2?"reclaimed":"other → B",step<2);
  ticket(207,132,133,47,"Node B",step===2?"reclaimed":"other → A",step<2);
  if(step===0){arrow(123,58,207,69);arrow(123,110,207,153);}
  if(step<2){arrow(238,94,238,132);arrow(312,132,312,94);arrow(123,162,207,83,false,true);}
  txt(180,207,step===0?"Reachable from external names":step===1?"No strong root reaches the cycle":"weakref() is None after collection",11,step===1?c.amber:c.mint,800);
  txt(180,225,"Conceptual graph; not physical addresses",10,c.muted);
 }
}
function m1ProtocolDiagram(svg,step){
 const ops=["len(b)","list(b)","repr(b)"],methods=["__len__","__iter__","__repr__"],results=["2","[3, 4]","Basket(2 items)"];
 const {c,rect,txt,ticket,arrow,title}=m1Diagram(svg,`Protocol dispatch: ${ops[step]} resolves ${methods[step]} and yields ${results[step]}`,245);
 title("A BUILT-IN OPERATION USES AN OBJECT PROTOCOL");
 ticket(18,36,324,45,"Active operation",ops[step],true);
 rect(32,103,296,75,c.panel,c.line,6);txt(180,119,"Basket instance · data prices = [3, 4]",10,c.muted,700);
 methods.forEach((method,i)=>{const x=45+i*91;rect(x,134,86,28,i===step?"#244d47":c.bg,i===step?c.mint:c.line,4);txt(x+43,152,method,11,i===step?c.mint:c.ink,700);if(i===step)arrow(180,81,180,101);});
 arrow(180,178,180,191);ticket(18,192,324,41,"Operation result",results[step],true);
}
function m1LazyDiagram(svg,lazy,step){
 const {c,rect,txt,ticket,arrow,title}=m1Diagram(svg,`Evaluation model: ${lazy?"generator expression":"list comprehension"}; ${["creation", "ready", "first value 6"][step]}; ${lazy&&step<2?"no visit yet":lazy?"visit 3 only":"both visits done at creation"}.`,245);
 title(lazy?"GENERATE WHEN A VALUE IS REQUESTED":"COMPUTE RESULTS WHEN LIST IS CREATED");
 for(let i=0;i<2;i++){
  const x=18+i*174,visited=!lazy||step===2&&i===0;
  ticket(x,37,150,48,"source value",i+3,true);
  arrow(x+75,85,x+75,116,visited,!visited);
  ticket(x,116,150,48,visited?"mark called":"Pending",visited?(i+3)*2:"—",visited);
 }
 txt(180,180,step===0?"Creation":step===1?"print('ready')":"Request first result",12,c.amber,700);
 ticket(18,188,324,43,"Console so far",lazy?(step===0?"—":step===1?"ready":"ready · visit 3 · 6"):(step===0?"visit 3 · visit 4":step===1?"visit 3 · visit 4 · ready":"visit 3 · visit 4 · ready · 6"),true);
}
function m1ContextManagerDiagram(svg,suppress,step){
 const {c,rect,txt,ticket,arrow,title}=m1Diagram(svg,`Context manager: ${["__enter__ opens resource","body raises ValueError","__exit__ receives exception, returns "+suppress,"caller "+(suppress?"continues":"catches propagated error")][step]}`,254);
 title("WITH · ENTER, BODY, EXIT, PROPAGATE OR SUPPRESS");
 ticket(18,34,324,38,"__enter__",step>=0?"resource":"—",true);
 arrow(180,72,180,85,step>=1);
 ticket(18,85,324,42,"body",step>=1?"ValueError":"not run",step>=1);
 arrow(180,127,180,143,step>=2);
 ticket(18,143,324,42,"__exit__(type, value, traceback)",step>=2?"returns "+(suppress?"True":"False"):"waiting",step>=2);
 arrow(180,185,85,204,step>=3&&!suppress);arrow(180,185,275,204,step>=3&&suppress);
 ticket(11,204,151,38,"Propagate",step>=3&&!suppress?"caught":"—",step>=3&&!suppress);
 ticket(198,204,151,38,"Suppress",step>=3&&suppress?"continued":"—",step>=3&&suppress);
}
function m1SerializationDiagram(svg,csv,step){
 const {c,rect,txt,ticket,arrow,title}=m1Diagram(svg,`Serialization: ${csv?"CSV row with code and price; parse returns strings":"JSON dictionary preserving string code and integer price"}; stage ${step+1}`,240);
 title("STRUCTURED VALUE → TEXT → PARSED VALUE");
 ticket(15,33,155,44,"code (str)","EGG",true);ticket(190,33,155,44,"price (int)",5,true);
 arrow(92,77,180,105,step>=1);arrow(267,77,180,105,step>=1);
 ticket(12,105,336,48,csv?"CSV text":"JSON text",step>=1?(csv?"EGG,5":'{"code": "EGG", "price": 5}'):"not serialized",step>=1);
 arrow(180,153,92,180,step>=2);arrow(180,153,267,180,step>=2);
 ticket(15,180,155,44,"parsed code",step>=2?"'EGG'":"—",step>=2);
 ticket(190,180,155,44,csv?"parsed price (str)":"parsed price (int)",step>=2?(csv?"'5'":5):"—",step>=2);
}
function m1LexicalLookup(svg,boxes,step,found,output){
 const {c,rect,txt,arrow,title}=m1Diagram(svg,`Lexical name lookup: ${boxes[step][0]} ${step===found?"found binding; stop search; result "+output:"absent; continue to next scope"}; subsequent scopes not inspected`,272);
 title("LEXICAL LOOKUP · STOP AT FIRST BINDING");
 boxes.forEach(([name,value],i)=>{
  const y=31+i*48,on=i===step,visited=i<=step;
  rect(18,y,324,37,on?"#244d47":c.panel,on?c.mint:c.line,5);txt(28,y+15,name,11,visited?c.ink:c.muted,800,"start");
  txt(326,y+24,!visited?"not searched":i===found?value+" · found":"absent",12,on?c.mint:c.muted,700,"end");
  if(i<3)arrow(180,y+37,180,y+48,i<step&&i<found,i>=found);
 });
 txt(180,244,step===found?"Stop here · result "+output:"Continue: no binding in this scope",13,step===found?c.mint:c.amber,800);
}
