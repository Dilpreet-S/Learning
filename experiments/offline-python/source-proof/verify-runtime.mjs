import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
const dist=resolve(process.argv[2]);
const wasm=await readFile(resolve(dist,"pyodide.asm.wasm"));
assert.equal(WebAssembly.Module.imports(new WebAssembly.Module(wasm)).filter(m=>m.kind==="memory").length,1);
// Observe allocations without imposing an artificial cap: test the built runtime itself.
const NativeMemory=WebAssembly.Memory;
const created=[];
WebAssembly.Memory=new Proxy(NativeMemory,{construct(target,args){
 const memory=Reflect.construct(target,args,target);
 created.push(memory);
 return memory;
}});
let py;
try{
 const {loadPyodide}=await import(pathToFileURL(resolve(dist,"pyodide.mjs")));
 py=await loadPyodide({indexURL:dist+"/",fullStdLib:false,enableRunUntilComplete:false});
}finally{WebAssembly.Memory=NativeMemory;}
assert.equal(py.runPython("import sys; sys.version.split()[0]"),"3.13.18");
assert.equal(py.runPython("'é'.encode().hex()"),"c3a9");
assert.equal(py.runPython("sum([1,2,3])"),6);
// Older Emscripten releases do not expose wasmMemory on Module.
const heap=py._module.HEAPU8?.buffer??py._module.HEAP8?.buffer;
const observed=created.filter(memory=>memory.buffer===heap||memory===py._module.wasmMemory);
assert.equal(observed.length,1,"Identify the actual interpreter allocation, not a feature probe");
const memory=observed[0];
assert.ok(memory instanceof NativeMemory);
const capPages=128*1024*1024/65536;
const pages=memory.buffer.byteLength/65536;
assert.ok(Number.isInteger(pages)&&pages>0&&pages<=capPages);
assert.throws(()=>memory.grow(capPages-pages+1),RangeError,"Interpreter must reject even one page past 128 MiB");
assert.equal(memory.buffer.byteLength,pages*65536);
console.log("Verified actual interpreter linear memory refuses growth above 128 MiB.");
assert.equal(py.runPython("sum([4,5])"),9);
const files=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
for(const name of files){
 const b=await readFile(resolve(dist,name));
 console.log(name,b.length,createHash("sha256").update(b).digest("hex"));
}
console.log("Source proof only: patched CPython, runtime smoke and memory cap passed. No release authorization.");
