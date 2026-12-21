/* R03: same-origin shell and previously verified runtime cache only. No private data sync. */
const SHELL='vll-r03-shell-sql-candidate-1';
const RUNTIME='vll-python-0.29.5-b2ddd8fc';
const ROOT=new URL('./',self.location.href);
const shell=['index.html','manifest.webmanifest','icon.svg','runtime-notices.txt','sql-lab.js','sql-core.js','sql-worker.js','vendor/sqljs/sql-wasm.js','vendor/sqljs/sql-wasm.wasm','vendor/sqljs/LICENSE','vendor/sqljs/AUTHORS','vendor/sqljs/PROVENANCE.md'];
const runtime=new Set(['pyodide-lock.json','pyodide.asm.js','pyodide.asm.wasm','pyodide.js','python_stdlib.zip'].map(n=>new URL('runtime/'+n,ROOT).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll(shell.map(p=>new URL(p,ROOT).href));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('vll-r03-shell-')&&k!==SHELL)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==ROOT.origin)return;
 if(req.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL('index.html',ROOT).pathname)){
  event.respondWith((async()=>{try{const res=await fetch(req);if(res.ok)return res;}catch{}const saved=await (await caches.open(SHELL)).match(new URL('index.html',ROOT).href);return saved||new Response('Offline shell not prepared.',{status:503,headers:{'Content-Type':'text/plain'}});})());
 }else if(runtime.has(url.href)){
  event.respondWith((async()=>{const hit=await (await caches.open(RUNTIME)).match(req);return hit||fetch(req);})());
 }else if(shell.some(p=>new URL(p,ROOT).href===url.href)){
  event.respondWith((async()=>{try{return await fetch(req);}catch{return (await (await caches.open(SHELL)).match(req))||new Response('Not cached',{status:503});}})());
 }
});
