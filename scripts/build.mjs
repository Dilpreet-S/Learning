import {readFileSync,writeFileSync,mkdirSync,copyFileSync,existsSync,readdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
import {deflateSync} from "node:zlib";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {validateCatalog} from "../src/learning-engine/core.mjs";
const m1Candidate=process.argv.includes("--m1-candidate");
const localPython=process.argv.includes("--local-python")||m1Candidate;
const reuseProof=process.argv.includes("--reuse-proof");
if(m1Candidate&&reuseProof)throw new Error("The M1 candidate excludes all reuse proof assets");
if(reuseProof&&!localPython)throw new Error("Reuse proof is local only; requires --local-python");
const root=fileURLToPath(new URL("../",import.meta.url)),out=resolve(root,m1Candidate?"dist-m1-candidate":localPython?"dist-local-python":"dist");
if(m1Candidate&&existsSync(out)&&readdirSync(out).length)throw new Error("M1 candidate requires empty dist-m1-candidate; use a fresh worktree or archive the previous candidate.");
const read=p=>readFileSync(resolve(root,p),"utf8"),put=(p,s)=>writeFileSync(resolve(out,p),s);
const catalog=JSON.parse(read("curriculum/catalog.json"));validateCatalog(catalog);
function excludeSection(source,start,end,replacement=""){
 const a=source.indexOf(start),b=source.indexOf(end,a+start.length);
 if(a<0||b<0||source.indexOf(start,a+start.length)>=0)throw new Error("M1 candidate source boundary changed: "+start);
 return source.slice(0,a)+replacement+source.slice(b);
}
function buildSource(path){
 let source=read(path);
 if(!m1Candidate)return source;
 if(path==="src/learning-engine/m1-transfer.mjs")source=excludeSection(source,"export const M2_TRANSFER_TASKS=","export function m1TransferScript(","const M2_TRANSFER_TASKS=[];\n");
 if(path==="src/learning-engine/sprint.mjs"){
  source=excludeSection(source,"export const M2_DEPTH_CHECKPOINT=","export function sprintAssessmentSpec(");
  source=excludeSection(source,' if(id==="month-2-depth-v2"){',' if(id==="month-1-depth"){');
 }
 return source;
}
const js=(reuseProof?"const REUSE_PROOF=true;\n":"")+["src/learning-engine/core.mjs","src/learning-engine/study.mjs","src/learning-engine/challenges.mjs","src/learning-engine/advanced.mjs","src/learning-engine/foundation.mjs","src/learning-engine/sprint.mjs","src/learning-engine/visual-world.mjs","src/storage-engine/state.mjs","src/storage-engine/sync.mjs","src/storage-engine/browser.mjs","src/classroom/app.mjs","src/classroom/visual-world-ui.mjs",...(localPython?["src/learning-engine/checkout.mjs","src/learning-engine/m1-transfer.mjs",...(m1Candidate?[]:["src/learning-engine/m2-depth.mjs","src/classroom/m2-depth-ui.mjs"]),"src/classroom/local-python-lab.mjs","src/learning-engine/python-trace.mjs","src/classroom/python-trace-ui.mjs","src/learning-engine/depth-recall.mjs","src/classroom/depth-recall-ui.mjs","src/classroom/m1-transfer-ui.mjs","src/classroom/checkout-ui.mjs","src/learning-engine/representation.mjs","src/classroom/representation-ui.mjs","src/learning-engine/checkout-foundations.mjs","src/classroom/checkout-foundations-ui.mjs",...(reuseProof?["src/classroom/reuse-proof-ui.mjs"]:[])]:[]),"src/classroom/sprint-ui.mjs"].map(p=>buildSource(p).replace('import {validateState,emptyState} from "./state.mjs";\n', "").replace('import {FOUNDATION_UNITS,COURSE_UNITS,foundationUnit,foundationStop,foundationCheck} from "./foundation.mjs";\n',"").replace('import {ADVANCED_UNITS} from "./advanced.mjs";\n',"").replace(/^export /gm,"")).join("\n");
if(/<\/script/i.test(js))throw new Error("Unsafe inline script");
const css=read("src/classroom/styles.css");if(/<\/style/i.test(css))throw new Error("Unsafe inline CSS");
function render(pwa){return read("src/classroom/shell.html").replace("<!--PWA_LINKS-->",()=>pwa?'<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./icon.svg">':"").replace("/*INLINE_CSS*/",()=>css).replace("/*INLINE_CATALOG*/",()=>JSON.stringify(catalog).replace(/</g,"\\u003c")).replace("/*INLINE_JS*/",()=>js);}
const coreRuntime=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
const candidateShell=["_routes.json","course_sandbox.html","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","recovery.html","sw.js"];
if(m1Candidate)for(const f of coreRuntime)readFileSync(resolve(root,"experiments/offline-python/runtime",f));
const reuseAssets=["binary-carry.mp4","slope.html","node_modules/jsxgraph/distrib/jsxgraphcore.js","node_modules/jsxgraph/distrib/jsxgraph.css","graph.html","node_modules/cytoscape/dist/cytoscape.min.js"];
if(reuseProof){
 for(const asset of reuseAssets)readFileSync(resolve(root,"experiments/cp006-reuse",asset));
 const sqlite=readFileSync(resolve(root,"experiments/offline-python/runtime/sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl"));
 if(sqlite.length!==566301||createHash("sha256").update(sqlite).digest("hex")!=="aab7214b987a3803fca283a8221e4b9d3274abc05d0cf506ea1a2ae7e09e3bf0")throw Error("SQLite wheel integrity mismatch");
}
const standalone=render(false),index=render(true);
// Validate the exact emitted module in both build variants before writing new artifacts.
for(const [name,html] of [["standalone",standalone],["PWA",index]]){
 const script=html.match(/<script type="module">([\s\S]*?)<\/script>/);
 if(!script)throw new Error("Missing emitted module: "+name);
 const parsed=spawnSync(process.execPath,["--input-type=module","--check"],{input:script[1],encoding:"utf8",maxBuffer:4*1024*1024});
 if(parsed.error||parsed.status!==0)throw new Error("Invalid emitted "+name+" module: "+(parsed.error?.message??parsed.stderr));
}
mkdirSync(out,{recursive:true});
const manifest=JSON.stringify({id:"./",name:"Learning Classroom Preview",short_name:"Learning",start_url:"./",scope:"./",display:"standalone",background_color:"#172b38",theme_color:"#172b38",icons:[{src:"./icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"./icon-512.png",sizes:"512x512",type:"image/png",purpose:"any maskable"}]},null,2);
const icon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#172b38"/><path d="M128 144v224h256" fill="none" stroke="#8ce3d5" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><circle cx="336" cy="176" r="48" fill="#8ce3d5"/></svg>';
// Deterministic, dependency-free RGB PNG icons, with mask-safe centered artwork.
function pngIcon(size){
 const raw=Buffer.alloc(size*(1+size*3));
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=(x+.5)/size,v=(y+.5)/size;
  const mark=(u>=.29&&u<=.38&&v>=.29&&v<=.71)||(u>=.29&&u<=.71&&v>=.62&&v<=.71)||((u-.65)**2+(v-.35)**2<=.075**2);
  const p=y*(1+size*3)+1+x*3;raw.set(mark?[140,227,213]:[23,43,56],p);
 }
 function chunk(type,bytes){
  const tag=Buffer.from(type),data=Buffer.concat([tag,bytes]),out=Buffer.alloc(data.length+8);
  out.writeUInt32BE(bytes.length,0);data.copy(out,4);
  let crc=0xffffffff;for(const b of data){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
  out.writeUInt32BE((crc^0xffffffff)>>>0,out.length-4);return out;
 }
 const h=Buffer.alloc(13);h.writeUInt32BE(size,0);h.writeUInt32BE(size,4);h[8]=8;h[9]=2;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",h),chunk("IDAT",deflateSync(raw)),chunk("IEND",Buffer.alloc(0))]);
}
const icon192=pngIcon(192),icon512=pngIcon(512);
const version=createHash("sha256").update(index+manifest+icon+"|canonical-root-v3").update(icon192).update(icon512).digest("hex").slice(0,16);
const sw=`const CACHE="learning-classroom-${version}";
const SHELL=["./","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 for(const path of SHELL){
  const response=await fetch(new Request(new URL(path,self.registration.scope),{cache:"reload"}));
  if(!response.ok)throw new Error("Offline asset unavailable: "+path);
  // Navigation requests can reject cached responses carrying a followed redirect.
  const clean=new Response(await response.arrayBuffer(),{status:response.status,statusText:response.statusText,headers:response.headers});
  await c.put(path,clean);
 }
})()));
self.addEventListener("message",e=>{if(e.data==="ACTIVATE")self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith("learning-classroom-")&&k!==CACHE)await caches.delete(k);})()));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=="GET"||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const path=u.pathname.slice(scope.pathname.length);
 if(e.request.mode==="navigate"&&(path===""||path==="index.html")){
  e.respondWith(caches.open(CACHE).then(c=>c.match("./")).then(r=>r||fetch(e.request)));return;
 }
 if(SHELL.includes("./"+path))e.respondWith(caches.open(CACHE).then(c=>c.match("./"+path)).then(r=>r||fetch(e.request)));
});`;
put("recovery.html","<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Learning | Repair offline cache</title><style>body{font:17px/1.6 system-ui;max-width:40rem;margin:2rem auto;padding:1rem;color:#172b38}button{font:inherit;padding:.8rem 1rem}a{color:#075c58}</style><h1>Repair classroom loading</h1><p>This removes only the Learning offline page cache and its service worker registration. It does not delete IndexedDB, learning events, notes or backup files.</p><button id=\"repair\">Repair and reopen classroom</button><p id=\"status\" role=\"status\"></p><p><a href=\"./course_sandbox.html\">Open standalone classroom without installing offline cache</a></p><script>document.getElementById(\"repair\").onclick=async()=>{const b=document.getElementById(\"repair\"),s=document.getElementById(\"status\");b.disabled=true;try{const scope=new URL(\"./\",location.href).href;if(\"serviceWorker\" in navigator){for(const reg of await navigator.serviceWorker.getRegistrations())if(reg.scope===scope)await reg.unregister();}if(\"caches\" in window){for(const key of await caches.keys())if(key.startsWith(\"learning-classroom-\"))await caches.delete(key);}s.textContent=\"Offline cache repaired. Opening classroom…\";location.replace(\"./?repaired=1\");}catch(e){s.textContent=\"Repair failed: \"+e.message;b.disabled=false;}};</script></html>");
put("course_sandbox.html",standalone);put("index.html",index);put("manifest.webmanifest",manifest);put("icon.svg",icon);put("sw.js",sw);put("_routes.json",JSON.stringify({version:1,include:["/api/sync"],exclude:[]}));put("icon-192.png",icon192);put("icon-512.png",icon512);
if(reuseProof){
 for(const asset of reuseAssets){const dest=resolve(out,"reuse",asset);mkdirSync(resolve(dest,".."),{recursive:true});copyFileSync(resolve(root,"experiments/cp006-reuse",asset),dest);}
 console.log("LOCAL REUSE PROOF: no public redistribution.");
}
if(localPython){
 const files=[...coreRuntime,...(reuseProof?["sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl"]:[])];
 mkdirSync(resolve(out,"runtime"),{recursive:true});
 for(const f of files)copyFileSync(resolve(root,"experiments/offline-python/runtime",f),resolve(out,"runtime",f));
 console.log(m1Candidate?"LOCAL REVIEW ONLY: dist-m1-candidate. Do not publish or upload.":"LOCAL ONLY: dist-local-python. Do not publish or upload.");
}
if(m1Candidate){
 const contents=readdirSync(out).sort();
 const expected=[...candidateShell,"runtime"].sort();
 if(JSON.stringify(contents)!==JSON.stringify(expected)||JSON.stringify(readdirSync(resolve(out,"runtime")).sort())!==JSON.stringify([...coreRuntime].sort()))throw new Error("M1 candidate artifact failed content allowlist");
}
console.log("Built classroom preview, cache version "+version);
