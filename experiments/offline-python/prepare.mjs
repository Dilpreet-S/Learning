import {readFile,writeFile,copyFile,mkdir,stat} from "node:fs/promises";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
const src=resolve(process.argv[2]??"node_modules/pyodide");
const out=new URL("./runtime/",import.meta.url);
const files=["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"];
const pkg=JSON.parse(await readFile(resolve(src,"package.json"),"utf8"));
if(pkg.version!=="0.29.3")throw Error("Unexpected package version: "+pkg.version);
await mkdir(out,{recursive:true});
const manifest={version:pkg.version,files:{}};
let total=0;
for(const f of files){
 const b=await readFile(resolve(src,f));
 if(b.length>25*1024*1024)throw Error("Single Pages file too large: "+f);
 await writeFile(new URL(f,out),b);total+=b.length;
 manifest.files[f]={bytes:b.length,sha256:createHash("sha256").update(b).digest("hex")};
}
await writeFile(new URL("manifest.json",out),JSON.stringify(manifest,null,2));
console.log(JSON.stringify({total,manifest},null,2));
