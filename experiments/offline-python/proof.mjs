// Proof only. Parent fetches verified static bytes; learner code never runs in
// the classroom origin or receives state, auth, DOM or network access.
const VERSION="0.29.3";
const HEAP_MIB=128;
const CACHE="learning-python-proof-"+VERSION+"-heap128-v1";
const FILES=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
// Independently pinned release assets; manifest is not a trust root.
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
const MIME={"pyodide.js":"text/javascript","pyodide.asm.js":"text/javascript","pyodide.asm.wasm":"application/wasm","python_stdlib.zip":"application/zip","pyodide-lock.json":"application/json"};
const $=id=>document.getElementById(id);
let assets=null,frame=null,pending=null,preparing=false;
const result=(kind,text,out="")=>{$("result").dataset.kind=kind;$("result").textContent=text;$("output").textContent=out;};
const buttons=(busy=!!pending)=>{$("run").disabled=!assets||busy||preparing;$("test").disabled=!assets||busy||preparing;$("stop").disabled=!busy;$("install").disabled=busy||preparing||!!assets;$("repair").disabled=busy||preparing;};
const assetURL=f=>new URL("./runtime/"+f,location.href).href;
async function readAssets(download){
 const cache=await caches.open(CACHE),manifestURL=assetURL("manifest.json");
 let manifestResponse=await cache.match(manifestURL);
 if(!manifestResponse&&download){manifestResponse=await fetch(manifestURL,{cache:"no-store",credentials:"omit",redirect:"error"});if(!manifestResponse.ok)throw Error("Runtime manifest unavailable.");await cache.put(manifestURL,manifestResponse.clone());}
 if(!manifestResponse)return null;
 const manifest=await manifestResponse.json();
 if(manifest.version!==VERSION||manifest.heapMiB!==HEAP_MIB||manifest.wasmMemory?.maximumPages!==HEAP_MIB*16||manifest.wasmMemory?.imported!==true||manifest.wasmMemory?.originalSha256!==EXPECTED["pyodide.asm.wasm"][1])throw Error("Unexpected runtime build or heap limit.");
 for(const f of FILES){const [size,hash]=EXPECTED[f];if(manifest.files?.[f]?.bytes!==size||manifest.files?.[f]?.sha256!==hash){await cache.delete(manifestURL);throw Error("Runtime manifest does not match pinned assets: "+f);}}
 const out={};
 for(const f of FILES){
  let response=await cache.match(assetURL(f));
  if(!response&&download){$("status").textContent="Preparing "+f+"…";response=await fetch(assetURL(f),{cache:"no-store",credentials:"omit",redirect:"error"});if(!response.ok)throw Error("Missing "+f);}
  if(!response)return null;
  const bytes=await response.clone().arrayBuffer();
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),x=>x.toString(16).padStart(2,"0")).join("");
  if(EXPECTED[f][1]!==digest||EXPECTED[f][0]!==bytes.byteLength){await cache.delete(assetURL(f));throw Error("Integrity check failed: "+f);}
  if(download)await cache.put(assetURL(f),response);
  out[f]=bytes;
 }
 return out;
}
async function prepare(download=false){
 if(preparing||pending)return;
 preparing=true;buttons();
 try{
  assets=await readAssets(download);
  if(assets){const size=Object.values(assets).reduce((a,b)=>a+b.byteLength,0);$("status").textContent="Python files cached and verified · "+(size/1048576).toFixed(1)+" MiB · 128 MiB WASM heap ceiling candidate · ready to test.";}
  else $("status").textContent="One-time online preparation required. No Python installation.";
 }catch(e){assets=null;$("status").textContent="Preparation failed: "+e.message;}
 finally{preparing=false;buttons();}
}
$("install").onclick=()=>prepare(true);
$("repair").onclick=async()=>{
 if(preparing||pending)return;
 preparing=true;assets=null;buttons();
 try{await caches.delete(CACHE);$("status").textContent="Python files reset. Prepare online to run again.";result("","Not run yet.");}
 catch(e){$("status").textContent="Reset failed: "+e.message;}
 finally{preparing=false;buttons();}
};
// Worker closure is serialized into a blob inside an opaque iframe. All actual
// runtime bytes are passed in memory. CSP also blocks direct network access.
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
function closeRun(){
 if(pending)clearTimeout(pending.timer);pending=null;
 if(frame){frame.remove();frame=null;}buttons();
}
function run(code){
 if(!assets||pending)return;
 if(typeof code!=="string"||code.length>16000){result("error","Code exceeds the 16,000 character limit.");return;}
 result("","Starting isolated Python…");
 buttons(true);
 const id=crypto.randomUUID();
 frame=document.createElement("iframe");
 frame.setAttribute("sandbox","allow-scripts");
 frame.setAttribute("title","Isolated Python execution");
 const csp="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'";
 const body="("+frameMain.toString()+")("+JSON.stringify("("+workerMain.toString()+")();")+","+JSON.stringify(location.origin)+");";
 frame.srcdoc='<meta http-equiv="Content-Security-Policy" content="'+csp+'"><script>'+body+'<\/script>';
 pending={id,timer:setTimeout(()=>{closeRun();result("error","Python startup timed out.");},35000)};
 frame.onload=()=>{
  if(pending?.id!==id)return;
  const copies=Object.fromEntries(Object.entries(assets).map(([f,b])=>[f,b.slice(0)]));
  frame.contentWindow.postMessage({kind:"run",id,assets:copies,code},"*",Object.values(copies));
 };
 document.body.append(frame);
}
addEventListener("message",e=>{
 if(!frame||e.source!==frame.contentWindow||e.origin!=="null"||e.data?.id!==pending?.id)return;
 const m=e.data;
 if(m.kind==="ready"){
  if(pending.ready)return;
  pending.ready=true;
  clearTimeout(pending.timer);pending.timer=setTimeout(()=>{closeRun();result("error","Execution stopped after 3 seconds.");},3000);result("","Running Python…");
 }else if(["done","error"].includes(m.kind)){
  const output=typeof m.output==="string"?m.output.slice(0,16000):"";
  closeRun();result(m.kind==="done"?"pass":"error",m.kind==="done"?"Python finished.":"Python error.",output+(m.truncated?"\n[Output truncated]":""));
 }
});
$("run").onclick=()=>run($("code").value);
$("test").onclick=()=>run($("code").value+"\nassert count_valid([2,6,8],5)==2\nassert count_valid([],5)==0\nassert count_valid([5,5],5)==0\nprint('3 example tests passed')");
$("stop").onclick=()=>{closeRun();result("error","Execution stopped.");};
if("serviceWorker" in navigator&&!navigator.serviceWorker.controller){navigator.serviceWorker.register("./sw.js").catch(e=>{$("status").textContent="Offline shell registration failed: "+e.message;});}
prepare();
