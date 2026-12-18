// Local-only CP-003B formative pilot. Bootstrap/frame implementation copied from the
// validated CP-003A proof at d64e2c4d4306b205403b3ab0dacfe21f9fe46bf3; consolidate after pilot acceptance.
let localPythonLabCleanup=()=>{};
function mountLocalPythonLab(root,editor,task){
 localPythonLabCleanup();
 if(task.id!=="ch13")return;
 const dialog=document.getElementById("coding-challenge-dialog");
 const box=sprintEl("section");box.id="local-python-lab";box.className="sprint-panel";
 box.append(sprintEl("h3","Local Python lab (experimental)"));
 sprintText(box,"Real Python · visible tests · no automatic credit. Prepare once online, then run offline. Only code and public test fixtures enter the isolated runner.","muted");
 const status=sprintEl("p","Checking runtime…");status.id="local-python-status";status.setAttribute("role","status");
 const output=sprintEl("pre","","sprint-code");output.id="local-python-output";output.setAttribute("aria-live","polite");
 const install=sprintButton("Prepare local Python",()=>void prepare(true));
 const runButton=sprintButton("Run visible tests",()=>run(),"primary");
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
   if(!disposed){assets=out;status.textContent="Python ready · 11.7 MiB verified · 128 MiB WASM heap ceiling.";}
  }catch(e){assets=null;if(!disposed)status.textContent="Preparation failed: "+e.message;}
  finally{preparing=false;buttons();}
 }
 function workerMain(){
 const send=self.postMessage.bind(self);
 const nativeImport=self.importScripts.bind(self);
 const root="https://runtime.invalid/";
 const mime={"pyodide.asm.wasm":"application/wasm","python_stdlib.zip":"application/zip","pyodide-lock.json":"application/json"};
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
  const source=challengeScript(task,editor.value);
  const code="try:\n    exec("+JSON.stringify(source)+")\nexcept SystemExit as e:\n    if e.code != 0:\n        raise";
  if(code.length>16000){status.textContent="Code exceeds execution limit.";return;}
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
   const text=typeof m.output==="string"?m.output.slice(0,16000):"";closeRun();output.textContent=text+(m.truncated?"\n[Output truncated]":"");status.textContent=m.kind==="done"?"Python finished. Review the visible test results.":"Python error or failed visible tests.";
  }
 }
 function dispose(){disposed=true;closeRun();assets=null;removeEventListener("message",receive);dialog.removeEventListener("close",dispose);}
 localPythonLabCleanup=dispose;addEventListener("message",receive);dialog.addEventListener("close",dispose,{once:true});
 buttons();void prepare(false);
}
