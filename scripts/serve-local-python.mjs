// Local-only server, no sync endpoint, no credentials or public binding.
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
const allowed=new Set(["index.html","course_sandbox.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","sw.js","recovery.html","runtime-notices.txt","runtime-source-recipe.zip","release-manifest.json",...["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json","sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl"].map(f=>"runtime/"+f)]);
for(const name of ["binary-carry.mp4","number-line.html","references.html","jsxgraphcore.js","jsxgraph.css","cytoscape.min.js","JSXGraph-LICENSE.txt","Cytoscape-LICENSE.txt"])allowed.add("visuals/"+name);
for(const asset of ["binary-carry.mp4","slope.html","node_modules/jsxgraph/distrib/jsxgraphcore.js","node_modules/jsxgraph/distrib/jsxgraph.css","graph.html","node_modules/cytoscape/dist/cytoscape.min.js"])allowed.add("reuse/"+asset);
const types={txt:"text/plain",whl:"application/zip",mp4:"video/mp4",css:"text/css",html:"text/html",webmanifest:"application/manifest+json",svg:"image/svg+xml",png:"image/png",js:"text/javascript",wasm:"application/wasm",zip:"application/zip",json:"application/json"};
const directory=process.env.LEARNING_LOCAL_VARIANT==="m2-local-review"?"dist-m2-local-review":process.env.LEARNING_LOCAL_VARIANT==="m1-candidate"?"dist-m1-candidate":"dist-local-python";
const server=createServer(async(req,res)=>{
 const p=new URL(req.url,"http://localhost").pathname.slice(1)||"index.html";
 if(req.method!=="GET"||!allowed.has(p)){res.writeHead(404).end();return;}
 try{const data=await readFile(fileURLToPath(new URL("../"+directory+"/"+p,import.meta.url)));res.writeHead(200,{"Content-Type":types[p.split(".").pop()],"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});res.end(data);}
 catch{res.writeHead(404).end("Build local pilot first.");}
});
server.listen(Number(process.env.PORT||8766),"127.0.0.1",()=>console.log("Local classroom: http://127.0.0.1:"+server.address().port+"/"));
