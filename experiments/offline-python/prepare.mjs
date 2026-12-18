import {readFile,writeFile,copyFile,mkdir,stat} from "node:fs/promises";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
import {capDefinedMemory,HEAP_MIB,HEAP_PAGES} from "./wasm-limit.mjs";
const src=resolve(process.argv[2]??"node_modules/pyodide");
const out=new URL("./runtime/",import.meta.url);
const files=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
const pkg=JSON.parse(await readFile(resolve(src,"package.json"),"utf8"));
if(pkg.version!=="0.29.3")throw Error("Unexpected package version: "+pkg.version);
await mkdir(out,{recursive:true});
const manifest={version:pkg.version,heapMiB:HEAP_MIB,files:{}};
const pinnedWasmHash="e2f4ee75b325e35eb31bfb8c613d4dd5098f5502c156a97847686875b5025480";
// Remove stale readiness manifest before writing a new build.
await writeFile(new URL("manifest.json",out),"{}");
let total=0;
for(const f of files){
 let b=await readFile(resolve(src,f));
 if(f==="pyodide.asm.wasm"){
  const originalSha=createHash("sha256").update(b).digest("hex");
  if(originalSha!==pinnedWasmHash)throw Error("Unexpected upstream WASM digest; no unreviewed patch");
  const capped=capDefinedMemory(b);
  if(capped.originalMaximumPages<65535||capped.maximumPages!==HEAP_PAGES)throw Error("Unexpected upstream memory declaration");
  b=capped.bytes;
  manifest.wasmMemory={originalSha256:originalSha,initialPages:capped.initialPages,originalMaximumPages:capped.originalMaximumPages,maximumPages:capped.maximumPages};
 }
 if(b.length>25*1024*1024)throw Error("Single Pages file too large: "+f);
 await writeFile(new URL(f,out),b);total+=b.length;
 manifest.files[f]={bytes:b.length,sha256:createHash("sha256").update(b).digest("hex")};
}
await writeFile(new URL("manifest.json",out),JSON.stringify(manifest,null,2));
console.log(JSON.stringify({total,manifest},null,2));
