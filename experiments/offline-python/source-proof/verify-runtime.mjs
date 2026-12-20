import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
const dist=resolve(process.argv[2]);
const wasm=await readFile(resolve(dist,"pyodide.asm.wasm"));
assert.equal(WebAssembly.Module.imports(new WebAssembly.Module(wasm)).filter(m=>m.kind==="memory").length,1);
const {loadPyodide}=await import(pathToFileURL(resolve(dist,"pyodide.mjs")));
const py=await loadPyodide({indexURL:dist+"/",fullStdLib:false,enableRunUntilComplete:false});
assert.equal(py.runPython("import sys; sys.version.split()[0]"),"3.13.18");
assert.equal(py.runPython("'é'.encode().hex()"),"c3a9");
assert.equal(py.runPython("sum([1,2,3])"),6);
const memory=py._module.wasmMemory;
assert.ok(memory instanceof WebAssembly.Memory);
assert.throws(()=>memory.grow(128*1024*1024/65536),RangeError);
assert.equal(py.runPython("sum([4,5])"),9);
const files=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
for(const name of files){
 const b=await readFile(resolve(dist,name));
 console.log(name,b.length,createHash("sha256").update(b).digest("hex"));
}
console.log("Source proof only: patched CPython, runtime smoke and memory cap passed. No release authorization.");
