import {readFile,writeFile,copyFile,mkdir,stat} from "node:fs/promises";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
const HEAP_MIB=128,HEAP_PAGES=HEAP_MIB*16;
const src=resolve(process.argv[2]??"node_modules/pyodide");
const out=new URL("./runtime/",import.meta.url);
const files=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
const pkg=JSON.parse(await readFile(resolve(src,"package.json"),"utf8"));
if(pkg.version!=="0.29.3")throw Error("Unexpected package version: "+pkg.version);
await mkdir(out,{recursive:true});
const manifest={version:pkg.version,heapMiB:HEAP_MIB,files:{}};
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
const pinnedWasmHash=EXPECTED["pyodide.asm.wasm"][1];
// Remove stale readiness manifest before writing a new build.
await writeFile(new URL("manifest.json",out),"{}");
let total=0;
for(const f of files){
 const b=await readFile(resolve(src,f));
 const actualHash=createHash("sha256").update(b).digest("hex");
 if(b.length!==EXPECTED[f][0]||actualHash!==EXPECTED[f][1])throw Error("Pinned asset mismatch: "+f);
 if(f==="pyodide.asm.wasm"){
  const originalSha=actualHash;
  if(originalSha!==pinnedWasmHash)throw Error("Unexpected upstream WASM digest; no unreviewed patch");
  const imports=WebAssembly.Module.imports(new WebAssembly.Module(b)).filter(x=>x.kind==="memory");
  if(imports.length!==1)throw Error("Expected exactly one imported memory; refusing unreviewed build");
  manifest.wasmMemory={originalSha256:originalSha,imported:true,maximumPages:HEAP_PAGES};
 }
 if(b.length>25*1024*1024)throw Error("Single Pages file too large: "+f);
 await writeFile(new URL(f,out),b);total+=b.length;
 manifest.files[f]={bytes:b.length,sha256:actualHash};
}
await writeFile(new URL("manifest.json",out),JSON.stringify(manifest,null,2));
console.log(JSON.stringify({total,manifest},null,2));
