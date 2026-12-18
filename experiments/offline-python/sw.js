// Experiment scope only; never delete classroom caches.
const SHELL="learning-python-proof-shell-v4";
const PATHS=["./","./index.html","./proof.mjs"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll(PATHS);await self.skipWaiting();})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{await self.clients.claim();await caches.delete("learning-python-proof-shell-v1");await caches.delete("learning-python-proof-shell-v2");await caches.delete("learning-python-proof-shell-v3");})()));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=="GET"||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const path="./"+u.pathname.slice(scope.pathname.length);
 if(PATHS.includes(path))e.respondWith(caches.open(SHELL).then(c=>c.match(path)).then(r=>r||fetch(e.request)));
});