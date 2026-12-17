// Loopback-only, synthetic proof server for physical-device testing.
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
const files=new Set(["index.html","proof.mjs","sw.js","runtime/manifest.json","runtime/pyodide.js","runtime/pyodide.asm.js","runtime/pyodide.asm.wasm","runtime/python_stdlib.zip","runtime/pyodide-lock.json"]);
const types={html:"text/html",mjs:"text/javascript",js:"text/javascript",json:"application/json",wasm:"application/wasm",zip:"application/zip"};
createServer(async(req,res)=>{
 const path=new URL(req.url,"http://localhost").pathname.slice(1)||"index.html";
 if(req.method!=="GET"||!files.has(path)){res.writeHead(404).end();return;}
 try{const data=await readFile(fileURLToPath(new URL(path,import.meta.url)));res.writeHead(200,{"Content-Type":types[path.split(".").pop()],"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});res.end(data);}
 catch{res.writeHead(404).end("Prepare runtime first.");}
}).listen(8765,"127.0.0.1",()=>console.log("Offline Python proof: http://localhost:8765/ (loopback only)"));
