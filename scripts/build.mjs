import {readFileSync,writeFileSync,mkdirSync,copyFileSync,existsSync,readdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
import {deflateSync} from "node:zlib";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {validateCatalog} from "../src/learning-engine/core.mjs";
const m1Candidate=process.argv.includes("--m1-candidate");
const m2Review=process.argv.includes("--m2-local-review");
const localPython=process.argv.includes("--local-python")||m1Candidate||m2Review;
const reuseProof=process.argv.includes("--reuse-proof");
const m1EnhancedReview=process.argv.includes("--m1-enhanced-review")||m2Review;
if(m1EnhancedReview&&!m1Candidate&&!m2Review)throw Error("Enhanced review must be isolated in an M1 candidate");
const authoredCarry=process.argv.includes("--m1-authored-carry")||m2Review;
if(m2Review&&(m1Candidate||reuseProof||process.argv.includes("--local-python")||process.argv.includes("--m1-enhanced-review")||process.argv.includes("--m1-authored-carry")))throw Error("M2 local review uses its own isolated build mode");
if(authoredCarry&&!m1EnhancedReview)throw Error("Authored carry belongs to the whole-M1 review build");
const carryPath=authoredCarry?"experiments/cp012-visuals/rendered/binary-carry.mp4":"experiments/cp006-reuse/binary-carry.mp4";
let carryConfig={sha256:"0295a26b89119bafac3e2e4f4ca110d80a39ae4e62fab10b3ff1545aa74f87a5",bytes:453616,duration:12.667,provenance:"CP-006 original proof"};
if(m1EnhancedReview){
 const base=fileURLToPath(new URL("../",import.meta.url)),b=readFileSync(resolve(base,carryPath));
 if(authoredCarry){
  const p=JSON.parse(readFileSync(resolve(base,"experiments/cp012-visuals/rendered/carry-manifest.json"),"utf8"));
  const source=readFileSync(resolve(base,"experiments/cp012-visuals/binary_carry.py"));
  if(p.source_sha256!==createHash("sha256").update(source).digest("hex")||p.engine!=="Manim Community 0.19.0"||p.codec!=="h264"||p.width!==1280||p.height!==720||!Number.isFinite(p.duration)||p.duration<3||p.duration>30)throw Error("Authored animation render does not match the source/review specification");
  carryConfig={sha256:p.sha256,bytes:p.bytes,duration:p.duration,provenance:"CP-012 original rendered scene"};
 }
 if(b.length!==carryConfig.bytes||b.length<=0||b.length>5*1024*1024||createHash("sha256").update(b).digest("hex")!==carryConfig.sha256)throw Error("Manim review artifact mismatch");
}
if(m1Candidate&&reuseProof)throw new Error("The M1 candidate excludes all reuse proof assets");
if(reuseProof&&!localPython)throw new Error("Reuse proof is local only; requires --local-python");
const root=fileURLToPath(new URL("../",import.meta.url)),out=resolve(root,m2Review?"dist-m2-local-review":m1Candidate?"dist-m1-candidate":localPython?"dist-local-python":"dist");
if((m1Candidate||m2Review)&&existsSync(out)&&readdirSync(out).length)throw new Error("M1 candidate requires empty dist-m1-candidate; use a fresh worktree or archive the previous candidate.");
const read=p=>readFileSync(resolve(root,p),"utf8"),put=(p,s)=>writeFileSync(resolve(out,p),s);
const stableRuntimePins={"pyodide.js":[18597,"e077e7f79dab9b53db5b7ad846c157cd67fb8f95ef756fa87d56871b1ccdf632"],"pyodide.asm.js":[1058205,"0b9c7c7c39dda56936c87debd73984bead542396cc8456dfc316b1a1aac89d26"],"pyodide.asm.wasm":[8718629,"b2ddd8fc9c944933ceb2483edd5d525347a6bd577a08312cd2feb261063a98c2"],"python_stdlib.zip":[2463028,"4c6190542bad6bee00ff54c5fc376a94a13e2fd37ddc001011e0b1b7f1904b50"],"pyodide-lock.json":[9441,"5440ab14136ea768c1758469938cacf294c33899b51893903301edb67185e46c"]};
const stableRuntimeNotices={"runtime-notices.txt":[137911,"27ba917df485705a18078c36f4fccd15f8b4bd809b86b4e15b293c7234f2acdf"],"runtime-source-recipe.zip":[36481,"ff0928badd4d2d7039d5802300361dc8921a273d4f10a788b13b0e9736d0d716"]};
function exactPinnedFile(path,[bytes,sha]){const b=readFileSync(resolve(root,path));if(b.length!==bytes||createHash("sha256").update(b).digest("hex")!==sha)throw Error("Pinned CP-010F input mismatch: "+path);return b;}
if(m1EnhancedReview){
 for(const [name,pin] of Object.entries(stableRuntimePins))exactPinnedFile("experiments/offline-python/runtime/"+name,pin);
 for(const [name,pin] of Object.entries(stableRuntimeNotices))exactPinnedFile("experiments/cp012-visuals/runtime-provenance/"+name,pin);
}

const catalog=JSON.parse(read("curriculum/catalog.json"));validateCatalog(catalog);
function excludeSection(source,start,end,replacement=""){
 const a=source.indexOf(start),b=source.indexOf(end,a+start.length);
 if(a<0||b<0||source.indexOf(start,a+start.length)>=0)throw new Error("M1 candidate source boundary changed: "+start);
 return source.slice(0,a)+replacement+source.slice(b);
}
function buildSource(path){
 let source=read(path);
 if(!m1Candidate&&!m2Review)return source;
 if(m1EnhancedReview&&path==="src/classroom/local-python-lab.mjs"){
  const start=source.indexOf(" const EXPECTED={"),end=source.indexOf("\n};",start)+3;
  if(start<0||end<=start||!source.includes('VERSION="0.29.3"'))throw Error("CP-010F loader source boundary changed");
  source=source.slice(0,start)+" const EXPECTED="+JSON.stringify(stableRuntimePins, null, 1)+";"+source.slice(end);
  source=source.replace('VERSION="0.29.3"','VERSION="0.29.5"').replace("learning-python-local-lab-0.29.3-heap128-v1","learning-python-source-proof-0.29.5-heap128-"+stableRuntimePins["pyodide.asm.wasm"][1].slice(0,16));
  const old='if(!globalThis.isSecureContext||!["localhost","127.0.0.1","[::1]"].includes(location.hostname)||location.protocol!=="http:")throw Error("This local-only pilot requires HTTP localhost.");';
  const next=m2Review?old:'if(!globalThis.isSecureContext||!((location.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(location.hostname))||["https://learning-classroom-preview.pages.dev","https://cp014-phone-review.learning-classroom-preview.pages.dev"].includes(location.origin)))throw Error("Python requires the canonical secure classroom, the isolated phone review alias, or localhost.");';
  if(source.split(old).length!==2)throw Error("Expected origin guard missing");
  source=source.replace(old,next);
  const label='box.append(sprintEl("h3","Local Python lab (experimental)"));';
  if(source.split(label).length!==2)throw Error("Runtime label boundary changed");
  source=source.replace(label,'box.append(sprintEl("h3","Local Python lab"));const noticeLink=sprintEl("a","Python runtime notices and source");noticeLink.href="./runtime-notices.txt";noticeLink.target="_blank";noticeLink.rel="noopener";box.append(noticeLink);');
 }

 if(m2Review)return source;
 if(path==="src/learning-engine/m1-transfer.mjs")source=excludeSection(source,"export const M2_TRANSFER_TASKS=","export function m1TransferScript(","const M2_TRANSFER_TASKS=[];\n");
 if(path==="src/learning-engine/sprint.mjs"){
  source=excludeSection(source,"export const M2_DEPTH_CHECKPOINT=","export function sprintAssessmentSpec(");
  source=excludeSection(source,' if(id==="month-2-depth-v2"){',' if(id==="month-1-depth"){');
 }
 return source;
}
const js=(m2Review?"const M2_LOCAL_REVIEW=true;\n":"")+(reuseProof?"const REUSE_PROOF=true;\n":"")+(m1EnhancedReview?"const M1_ENHANCED_REVIEW=true;\nconst M1_CARRY_CONFIG="+JSON.stringify(carryConfig)+";\n":"")+["src/learning-engine/core.mjs","src/learning-engine/study.mjs","src/learning-engine/challenges.mjs","src/learning-engine/advanced.mjs","src/learning-engine/foundation.mjs","src/learning-engine/sprint.mjs","src/learning-engine/visual-world.mjs","src/storage-engine/state.mjs","src/storage-engine/sync.mjs","src/storage-engine/browser.mjs","src/classroom/app.mjs","src/classroom/visual-world-ui.mjs",...(localPython?["src/learning-engine/checkout.mjs","src/learning-engine/m1-transfer.mjs",...(m1Candidate?[]:["src/learning-engine/m2-depth.mjs","src/classroom/m2-depth-ui.mjs","src/learning-engine/m2-project-bridge.mjs","src/classroom/m2-project-bridge-ui.mjs"]),"src/classroom/local-python-lab.mjs","src/learning-engine/python-trace.mjs","src/classroom/python-trace-ui.mjs","src/learning-engine/depth-recall.mjs","src/classroom/depth-recall-ui.mjs","src/classroom/m1-transfer-ui.mjs","src/learning-engine/m1-project-thread.mjs","src/learning-engine/m1-boundary-cases.mjs","src/learning-engine/project-versions.mjs","src/classroom/project-workspace-ui.mjs","src/classroom/m1-project-ui.mjs","src/learning-engine/m1-retention-contexts.mjs",...(m1Candidate?[]:["src/learning-engine/m2-retention-contexts.mjs"]),"src/learning-engine/m1-retention.mjs","src/classroom/m1-retention-ui.mjs","src/classroom/checkout-ui.mjs","src/learning-engine/representation.mjs","src/classroom/representation-ui.mjs","src/learning-engine/checkout-foundations.mjs","src/classroom/checkout-foundations-ui.mjs",...(reuseProof?["src/classroom/reuse-proof-ui.mjs"]:[])]:[]),"src/classroom/mobile-map-ui.mjs","src/classroom/sprint-ui.mjs"].map(p=>buildSource(p).replace('import {validateState,emptyState} from "./state.mjs";\n', "").replace('import {FOUNDATION_UNITS,COURSE_UNITS,foundationUnit,foundationStop,foundationCheck} from "./foundation.mjs";\n',"").replace('import {ADVANCED_UNITS} from "./advanced.mjs";\n',"").replace('import {M1_RETENTION_CONTEXTS} from "./m1-retention-contexts.mjs";\n',"").replace('import {M2_RETENTION_CONTEXTS} from "./m2-retention-contexts.mjs";\n',m1Candidate?"const M2_RETENTION_CONTEXTS={};\n":"").replace(/^export /gm,"")).join("\n");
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
 console.log(m2Review?"LOCAL M2 REVIEW ONLY: dist-m2-local-review. Do not publish or upload.":m1Candidate?"LOCAL REVIEW ONLY: dist-m1-candidate. Do not publish or upload.":"LOCAL ONLY: dist-local-python. Do not publish or upload.");
}
if(m1Candidate||m2Review){
 if(m1EnhancedReview){
  for(const [name,pin] of Object.entries(stableRuntimeNotices))writeFileSync(resolve(out,name),exactPinnedFile("experiments/cp012-visuals/runtime-provenance/"+name,pin));
  const dir=resolve(out,"visuals");mkdirSync(dir,{recursive:true});copyFileSync(resolve(root,carryPath),resolve(dir,"binary-carry.mp4"));
  if(authoredCarry){copyFileSync(resolve(root,"experiments/cp012-visuals/binary_carry.py"),resolve(dir,"binary-carry-source.py"));copyFileSync(resolve(root,"experiments/cp012-visuals/rendered/carry-manifest.json"),resolve(dir,"carry-manifest.json"));}
  for(const name of ["number-line.html","references.html"])copyFileSync(resolve(root,"experiments/cp012-visuals",name),resolve(dir,name));
  const pins={"jsxgraphcore.js":"3b256219e90c83e183f253374ffcecab0cfbb1350a7b4252a69af134a684ee43","jsxgraph.css":"c82ee298a077701100fd99e85374b7e572ebe483fc287fd13cf72a6e5f86d64c","cytoscape.min.js":"01f8eb13651e2ab576d59b3757006707a916e460828707de37a34b40b7a0ff06","JSXGraph-LICENSE.txt":"43e325001487de7f09745fbe086b054bb1b70d4ab58060e87153849365b23ff1","Cytoscape-LICENSE.txt":"eb319c6e6f233607f71e8e2f450391751883cfc0eeb3ca7ef574c13d1d9c2203"};
  for(const [name,hash] of Object.entries(pins)){const b=readFileSync(resolve(root,"experiments/cp012-visuals/vendor",name));if(createHash("sha256").update(b).digest("hex")!==hash)throw Error("Visual review dependency mismatch: "+name);writeFileSync(resolve(dir,name),b);}
 }
 const contents=readdirSync(out).sort();
 const expected=[...candidateShell,"runtime",...(m1EnhancedReview?["visuals","runtime-notices.txt","runtime-source-recipe.zip"]:[])].sort();
 if(JSON.stringify(contents)!==JSON.stringify(expected)||JSON.stringify(readdirSync(resolve(out,"runtime")).sort())!==JSON.stringify([...coreRuntime].sort()))throw new Error("M1 candidate artifact failed content allowlist");
}
console.log("Built classroom preview, cache version "+version);
