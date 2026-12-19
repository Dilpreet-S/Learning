// Local-only CP-003B formative pilot. Bootstrap/frame implementation copied from the
// validated CP-003A proof at d64e2c4d4306b205403b3ab0dacfe21f9fe46bf3; consolidate after pilot acceptance.
let localPythonLabCleanup=()=>{};
function localPythonChallengeSupported(task){return task.id==="ch13"||task.id==="checkout-script"||(typeof M1_TRANSFER_TASKS!=="undefined"&&[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].some(t=>t.id===task.id))||(typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF&&CODING_CHALLENGES.some(t=>t.id===task.id));}
function mountLocalPythonLab(root,editor,task,options={}){
 localPythonLabCleanup();
 if(!localPythonChallengeSupported(task))return;
 const raw=task.id==="checkout-script";
 const transfer=typeof M1_TRANSFER_TASKS!=="undefined"&&[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].some(t=>t.id===task.id);
 const sql=["ch41","ch42"].includes(task.id);
 const dialog=document.getElementById("coding-challenge-dialog");
 const box=sprintEl("section");box.id="local-python-lab";box.className="sprint-panel";
 box.append(sprintEl("h3","Local Python lab (experimental)"));
 sprintText(box,"Real Python · visible tests · no automatic credit. Prepare once online, then run offline. Only code and public test fixtures enter the isolated runner.","muted");
 const status=sprintEl("p","Checking runtime…");status.id="local-python-status";status.setAttribute("role","status");
 const output=sprintEl("pre","","sprint-code");output.id="local-python-output";output.setAttribute("aria-live","polite");
 const install=sprintButton("Prepare local Python",()=>void prepare(true));
 const runButton=sprintButton(raw?"Run Python":"Run visible tests",()=>run(),"primary");
 const stop=sprintButton("Stop Python",()=>{closeRun();status.textContent="Execution stopped.";});
 box.append(status,install,runButton,stop,output);root.append(box);
 const VERSION="0.29.3",HEAP_MIB=128,CACHE="learning-python-local-lab-0.29.3-heap128-v1";
 const EXPECTED={
 "pyodide.js": [
  18597,
  "718d40f1c015dd25ec724cc8fc4e2325d6a45a92ae225121ff6953f224a16f72"
 ],
 "pyodide.asm.js": [
  1074322,
  "1263f02b5b26099b96112378156f242dd98b39a8201ba7765e5fe3d455c5ce91"
 ],
 "pyodide.asm.wasm": [
  8647684,
  "e2f4ee75b325e35eb31bfb8c613d4dd5098f5502c156a97847686875b5025480"
 ],
 "python_stdlib.zip": [
  2423989,
  "4298b6ee445cb724c3973437da47789752b9e6ff4e26619026b283ec801fc46b"
 ],
 "pyodide-lock.json": [
  120010,
  "3256ffc76388de0e37f4b34d42ab484268d1afc675179ff97b2a5bb14f84ccac"
 ]
};

 if(sql)EXPECTED["sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl"]=[566301,"aab7214b987a3803fca283a8221e4b9d3274abc05d0cf506ea1a2ae7e09e3bf0"];
 const files=Object.keys(EXPECTED);
 let assets=null,pending=null,frame=null,preparing=false,disposed=false;
 function buttons(){install.disabled=disposed||preparing||!!pending||!!assets;runButton.disabled=disposed||preparing||!!pending||!assets;stop.disabled=!pending;}
 async function prepare(download){
  if(disposed||preparing||pending)return;
  preparing=true;buttons();status.textContent="Checking verified Python files…";
  try{
   if(!globalThis.isSecureContext||!["localhost","127.0.0.1","[::1]"].includes(location.hostname)||location.protocol!=="http:")throw Error("This local-only pilot requires HTTP localhost.");
   const cache=await caches.open(CACHE),out={};
   for(const name of files){
    const url=new URL("./runtime/"+name,location.href);
    let response=await cache.match(url);
    if(!response&&download){response=await fetch(url,{cache:"no-store",credentials:"omit",redirect:"error"});if(!response.ok)throw Error("Missing "+name);}
    if(!response){status.textContent="One-time online preparation required.";return;}
    const bytes=await response.clone().arrayBuffer();
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),v=>v.toString(16).padStart(2,"0")).join("");
    if(bytes.byteLength!==EXPECTED[name][0]||hash!==EXPECTED[name][1]){await cache.delete(url);throw Error("Integrity check failed: "+name+". Prepare again.");}
    if(download)await cache.put(url,response);
    out[name]=bytes;
   }
   if(!disposed){assets=out;status.textContent="Python ready · "+(sql?"12.3 MiB verified with SQLite":"11.7 MiB verified")+" · 128 MiB WASM heap ceiling.";}
  }catch(e){assets=null;if(!disposed)status.textContent="Preparation failed: "+e.message;}
  finally{preparing=false;buttons();}
 }
 function workerMain(){
 const send=self.postMessage.bind(self);
 const nativeImport=self.importScripts.bind(self);
 const root="https://runtime.invalid/";
 const mime={"pyodide.asm.wasm":"application/wasm","python_stdlib.zip":"application/zip","pyodide-lock.json":"application/json","sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl":"application/zip"};
 self.onmessage=async ev=>{
  self.onmessage=null;
  const {id,assets,code}=ev.data;
  let output="",truncated=false;
  const append=s=>{if(output.length>=16000){truncated=true;return;}const line=String(s)+"\n";const remaining=16000-output.length;output+=line.slice(0,remaining);if(line.length>remaining)truncated=true;};
  try{
   // Return only exact preverified files. Actual fetch is never called.
   self.fetch=async input=>{
    const url=typeof input==="string"?input:input.url??String(input);
    const name=url.startsWith(root)?url.slice(root.length):"";
    if(!Object.hasOwn(mime,name)||!Object.hasOwn(assets,name))throw Error("Network disabled in Python proof");
    return new Response(assets[name],{headers:{"Content-Type":mime[name]}});
   };
   // The actual pinned module imports its memory. Create that memory with
   // a smaller engine-enforced maximum before either loader script runs.
   const NativeMemory=WebAssembly.Memory, created=[];
   const maximumPages=128*16;
   const LimitedMemory=new Proxy(NativeMemory,{construct(target,args){
    const d=args[0];
    // Normalize the descriptor the same way WebAssembly accepts numeric values;
    // some generated loaders use strings or the newer minimum field.
    const initial=Number(d?.initial??d?.minimum);
    const requestedMax=d?.maximum===undefined?maximumPages:Number(d.maximum);
    const diagnostic="initial="+String(d?.initial)+" minimum="+String(d?.minimum)+" maximum="+String(d?.maximum)+" shared="+String(d?.shared)+" address="+String(d?.address);
    // Emscripten/browser feature detection may create a fixed one-page
    // shared memory. Allow only that bounded probe, not a shared Python heap.
    if(d?.shared===true&&initial===1&&requestedMax===1&&(d.address===undefined||d.address==="i32")){
     return Reflect.construct(target,[{initial:1,maximum:1,shared:true}],target);
    }
    if(!d||d.shared||!Number.isSafeInteger(initial)||initial<0||initial>maximumPages||(d.address!==undefined&&d.address!=="i32"))throw Error("Unsupported WASM memory request: "+diagnostic);
    const maximum=Math.min(requestedMax,maximumPages);
    if(!Number.isSafeInteger(maximum)||maximum<initial)throw Error("Invalid WASM memory request: "+diagnostic);
    const memory=Reflect.construct(target,[{initial,maximum}],target);
    created.push(memory);
    return memory;
   }});
   let py;
   WebAssembly.Memory=LimitedMemory;
   try{
    if(WebAssembly.Memory!==LimitedMemory)throw Error("Cannot enforce WASM memory constructor limit");
    for(const name of ["pyodide.asm.js","pyodide.js"]){
     const url=URL.createObjectURL(new Blob([assets[name]],{type:"text/javascript"}));
     try{nativeImport(url);}finally{URL.revokeObjectURL(url);}
    }
    py=await loadPyodide({indexURL:root,packageBaseUrl:root,lockFileContents:new TextDecoder().decode(assets["pyodide-lock.json"]),stdout:append,stderr:append,stdin:()=>null,fullStdLib:false,enableRunUntilComplete:false});
    if(Object.hasOwn(assets,"sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl"))await py.loadPackage("sqlite3");
    const module=py._module;
    // Do not run learner code unless the actual interpreter uses the capped memory.
    if(created.length!==1||!(module?.wasmMemory===created[0]||module?.HEAPU8?.buffer===created[0].buffer||module?.HEAP8?.buffer===created[0].buffer))throw Error("Cannot verify capped interpreter memory");
   }finally{WebAssembly.Memory=NativeMemory;}
   send({id,kind:"ready"});
   const value=await py.runPythonAsync(code);
   if(value!==undefined&&value!==null){append(String(value));if(typeof value.destroy==="function")value.destroy();}
   send({id,kind:"done",output, truncated});
  }catch(e){send({id,kind:"error",output:(output+String(e)).slice(0,16000),truncated});}
 };
}
function frameMain(workerSource,parentOrigin){
 const parentWindow=parent;
 let current=null;
 addEventListener("message",e=>{
  if(e.source!==parentWindow||e.origin!==parentOrigin||current||e.data?.kind!=="run")return;
  const {id,assets,code}=e.data;
  if(typeof id!=="string"||typeof code!=="string"||code.length>16000)return;
  try{
   const workerURL=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));
   const worker=new Worker(workerURL);current=worker;URL.revokeObjectURL(workerURL);
   const relay=m=>{if(m?.id!==id||!["ready","done","error"].includes(m.kind))return;parentWindow.postMessage({id,kind:m.kind,output:typeof m.output==="string"?m.output.slice(0,16000):"",truncated:m.truncated===true},parentOrigin);if(m.kind!=="ready")worker.terminate();};
   worker.onmessage=e=>relay(e.data);
   worker.onerror=e=>relay({id,kind:"error",output:"Worker error: "+e.message});
   worker.postMessage({id,assets,code},Object.values(assets));
  }catch(e){parentWindow.postMessage({id,kind:"error",output:String(e)},parentOrigin);}
 });
}

 function closeRun(){if(pending)clearTimeout(pending.timer);pending=null;if(frame){frame.remove();frame=null;}buttons();}
 function run(){
  if(disposed||pending||!assets)return;
  // Reuse the existing visible-test contract, not the reference solution.
  let source;try{source=options.transform?options.transform(editor.value):raw?editor.value:transfer?m1TransferScript(task,editor.value):challengeScript(task,editor.value);}catch(e){status.textContent=e.message;return;}
  // Keep CLI exit semantics out of the browser. A failed suite is an ordinary Python error.
  const ending="raise SystemExit(0 if passed == len(tests) else 1)\n";
  if(!raw&&!source.endsWith(ending)){status.textContent="Unexpected test harness.";return;}
  const code=raw?source:source.slice(0,-ending.length)+"assert passed == len(tests), \'Visible tests failed\'\n";
  if(code.length>16000){status.textContent="Code exceeds execution limit.";return;}
  options.onStart?.();
  output.textContent="";status.textContent="Starting isolated Python…";
  const id=crypto.randomUUID();
  frame=document.createElement("iframe");frame.hidden=true;frame.setAttribute("sandbox","allow-scripts");frame.title="Isolated local Python execution";
  const csp="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'";
  const body="("+frameMain.toString()+")("+JSON.stringify("("+workerMain.toString()+")();")+","+JSON.stringify(location.origin)+");";
  frame.srcdoc='<meta http-equiv="Content-Security-Policy" content="'+csp+'"><script>'+body+'<\/script>';
  pending={id,ready:false,timer:setTimeout(()=>{closeRun();status.textContent="Python startup timed out.";},35000)};
  frame.onload=()=>{if(pending?.id!==id)return;const copies=Object.fromEntries(Object.entries(assets).map(([f,b])=>[f,b.slice(0)]));frame.contentWindow.postMessage({kind:"run",id,assets:copies,code},"*",Object.values(copies));};
  document.body.append(frame);buttons();
 }
 function receive(e){
  if(!frame||e.source!==frame.contentWindow||e.origin!=="null"||e.data?.id!==pending?.id)return;
  const m=e.data;
  if(m.kind==="ready"){
   if(pending.ready)return;pending.ready=true;clearTimeout(pending.timer);pending.timer=setTimeout(()=>{closeRun();status.textContent="Execution stopped after 3 seconds.";},3000);status.textContent="Running Python…";
  }else if(m.kind==="done"||m.kind==="error"){
   const text=typeof m.output==="string"?m.output.slice(0,16000):"";closeRun();output.textContent=(options.formatOutput?options.formatOutput(text):text)+(m.truncated?"\n[Output truncated]":"");status.textContent=m.kind==="done"?(raw?"Python finished. Compare the console with your prediction.":"Python finished. Review the visible test results."):"Python error or failed visible tests.";
   if(typeof options.onResult==="function")options.onResult(text,m.kind);
  }
 }
 function dispose(){disposed=true;closeRun();assets=null;removeEventListener("message",receive);dialog.removeEventListener("close",dispose);}
 localPythonLabCleanup=dispose;addEventListener("message",receive);dialog.addEventListener("close",dispose,{once:true});
 buttons();void prepare(false);
}

// Topic-specific semantic snapshots. These model Python calls, not CPython memory layouts.
function localFunctionTraceModel(n,mode,step){
 if(!Number.isInteger(n)||n<0||n>9||!["return","print"].includes(mode)||!Number.isInteger(step)||step<0||step>2)throw Error("Invalid call trace");
 const result=mode==="return"?String(n+2):"None",printed=mode==="print"?String(n+2):"";
 return {code:["def add_extra(count):","    "+(mode==="return"?"return count + 2":"print(count + 2)"),"result = add_extra("+n+")","print(result)"],line:[0,2,1][step],caption:[
 "Define the recipe. The body has not executed.",
 "Call the function: bind the argument "+n+" to the local parameter count. The caller waits.",
 mode==="return"?"Return "+result+" to the caller. The local frame ends; the caller binds result.":"Print "+printed+" inside the call. With no explicit return, the caller receives None. The local frame ends."
 ][step],argument:n,active:step===1,returned:step===2?result:null,printed:step===2?printed:"",finalOutput:step===2?(printed?printed+" then "+result:result):"Not displayed yet"};
}
function localFunctionsWorld(root,s,d,discover){
 const unit=foundationUnit(s.id);
 const v=d.localFunctionVisual??={n:8,mode:"return"};
 if(!Number.isInteger(v.n)||v.n<0||v.n>9)v.n=8;
 if(!["return","print"].includes(v.mode))v.mode="return";
 let step=discover?0:Math.max(0,Math.min(2,d.trace||0));if(!discover)d.trace=step;
 const p=sprintPanel(root,discover?"One recipe, many calls":"Where does the returned value go?");
 if(discover){sprintText(p,"Our lab report needs the same +2 correction for every shift. Rewriting the formula invites mistakes. Can one named recipe accept any shift count and give its result back?");}
 const world=sprintEl("div",undefined,"visual-world"),controls=sprintEl("div",undefined,"vw-controls-panel"),scene=sprintEl("div",undefined,"vw-scene-panel");world.append(controls,scene);p.append(world);
 const input=sprintEl("input");input.type="range";input.min="0";input.max="9";input.step="1";input.value=String(v.n);input.id="local-function-input";input.setAttribute("aria-label","Call argument");
 const label=sprintEl("label","");label.htmlFor=input.id;controls.append(label,input);
 const modeRow=sprintEl("div",undefined,"vw-mode");
 const modes=["return","print"];
 modes.forEach(mode=>modeRow.append(sprintButton(mode==="return"?"Return value":"Print only",()=>{v.mode=mode;sprintPersist();draw();})));
 controls.append(modeRow);
 const code=sprintEl("div",undefined,"foundation-code sprint-code");controls.append(code);
 const canvas=sprintEl("div",undefined,"vw-canvas"),caption=sprintEl("p",undefined,"vw-caption"),out=sprintEl("p",undefined,"foundation-output");out.id="local-function-output";out.setAttribute("aria-live","polite");scene.append(canvas,caption,out);
 function draw(){
  const m=localFunctionTraceModel(v.n,v.mode,step);
  label.textContent="Call argument: "+v.n;
  [...modeRow.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(modes[i]===v.mode)));
  code.replaceChildren();m.code.forEach((line,i)=>{const e=sprintEl("div",undefined,"foundation-line"+(i===m.line?" active":""));e.append(sprintEl("small",String(i+1)),sprintEl("span",line));code.append(e);});
  canvas.replaceChildren();const svg=visualCanvas(canvas,"Caller and function scope. "+m.caption,306);
  svg.append(visualSVG("rect",{x:8,y:8,width:344,height:100,rx:12,class:"vw-node"}));visualText(svg,180,29,"CALLER / GLOBAL SCOPE","vw-code");
  visualBox(svg,20,42,145,54,step===0?"Function name":"Call argument",step===0?"add_extra":v.n,step===1);
  visualBox(svg,195,42,145,54,"result",m.returned??(step===1?"waiting":"not bound"),step===2);
  svg.append(visualSVG("rect",{x:8,y:145,width:344,height:150,rx:12,class:"vw-node"+(m.active?" vw-active":"")}));
  visualText(svg,180,167,step===1?"LOCAL CALL FRAME":step===2?"CALL FRAME ENDED":"NO ACTIVE CALL","vw-code");
  if(m.active){visualLine(svg,92,96,92,182,true);visualBox(svg,20,182,145,66,"parameter count",v.n,true);visualBox(svg,195,182,145,66,"expression",v.n+" + 2",true);visualLine(svg,165,215,195,215,true);}
  else if(step===2){visualText(svg,180,204,v.mode==="return"?"returned "+m.returned:"printed "+m.printed+"; returned None","vw-code");visualLine(svg,267,145,267,96,true);visualText(svg,180,249,"Local names no longer active");}
  else{visualText(svg,180,222,"Function body is not running");}
  caption.textContent=m.caption;out.textContent="Console output: "+m.finalOutput;
 }
 input.oninput=()=>{v.n=Number(input.value);sprintPersist();draw();};
 if(discover){sprintText(p,"Predict: if we change return to print, will result still contain a number? Trace both versions to find out.","vw-short");p.append(sprintButton("See how it works →",()=>{d.trace=0;sprintMove(1);},"primary"));}
 else{
  const player=visualTracePlayer(scene,d,3,i=>{step=i;draw();});
  p.append(sprintButton("Practice →",()=>{player.halt();sprintMove(2);},"primary"));
  sprintText(p,"Then apply the same contract to a new problem: enforce a lower and upper bound on a reading.","muted");
  p.append(sprintButton("Open coding transfer · Clamp a value",()=>{player.halt();codingOpen("ch13",false,!!d.preview);}));
 }
 const edge=sprintEl("details");edge.append(sprintEl("summary","Why return is not print"));sprintText(edge,unit.edge.explanation);sprintText(edge,"This is a semantic call-frame model; the coding lab executes real Python.");p.append(edge);
 sprintNav(root);draw();
}
