import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import { chromium } from "playwright";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {resolve,sep,extname} from "node:path";
const root=resolve(fileURLToPath(new URL("./",import.meta.url)));
const types={".html":"text/html",".mjs":"text/javascript",".js":"text/javascript",".json":"application/json",".wasm":"application/wasm",".zip":"application/zip"};
const OLD="7a8d86bde4b6a90bf3eb0e0c327095811ad29a53";
const previous=Object.fromEntries(["index.html","proof.mjs","sw.js"].map(f=>[f,execFileSync("git",["show",OLD+":experiments/offline-python/"+f],{cwd:root})]));
let hits=[],networkEnabled=true,failPath=null,servePrevious=false;
const server=createServer(async(req,res)=>{
 const p=new URL(req.url,"http://localhost").pathname;hits.push(p);
 if(!networkEnabled||p===failPath){res.writeHead(503).end("unavailable");return;}
 const file=resolve(root,"."+p+(p.endsWith("/")?"index.html":""));
 if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
 try{let data=servePrevious&&previous[p==="/"?"index.html":p.slice(1)]||await readFile(file);
 if(servePrevious&&p==="/runtime/manifest.json"){const m=JSON.parse(data);delete m.heapMiB;delete m.wasmMemory;data=Buffer.from(JSON.stringify(m));}
 res.writeHead(200,{"Content-Type":types[extname(file)]??"application/octet-stream","Cache-Control":"no-store"});res.end(data);}
 catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port+"/";
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844}});
 const page=await ctx.newPage();
 page.on("pageerror",e=>console.log("pageerror:",e.message));
 page.on("console",m=>{if(["error","warning"].includes(m.type()))console.log("browser:",m.text().slice(0,1500));});
 await page.goto(url);
 await page.evaluate(()=>{localStorage.setItem("synthetic-private","NOT_FOR_RUNNER");});
 await page.getByRole("button",{name:"Prepare Python offline"}).click();
 await page.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:90000});
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 console.log(await page.locator("#status").textContent());
 const run=async(code,expected,kind="pass",p=page)=>{
  await p.locator("#code").fill(code);
  await p.locator("#run").click();
  await p.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:45000});
  const result=await p.locator("#result").textContent(),output=await p.locator("#output").textContent();
  assert.equal(await p.locator("#result").getAttribute("data-kind"),kind,result+" "+output);
  assert.match(result+"\n"+output,expected);return output;
 };
 await run("print(sum([2,3,4]))",/\b9\b/);
 // The editor itself enforces 12,000 characters. Bypass only that UI limit
 // in the test to exercise the independent execution guard.
 assert.equal(await page.locator("#code").getAttribute("maxlength"),"12000");
 await page.locator("#code").evaluate(el=>el.removeAttribute("maxlength"));
 await run("#"+"x".repeat(16000),/Code exceeds the 16,000 character limit/,"error");
 assert.equal((await page.locator("#code").inputValue()).length,16001);
 await page.locator("#code").evaluate(el=>el.setAttribute("maxlength","12000"));
 await run("def f(x):\n    return x*x\nprint(f(7))",/\b49\b/);
 await run("print(1/0)",/ZeroDivisionError/,"error");
 await run("if :",/SyntaxError/,"error");
 // The worker does not have access to window, DOM, parent, or storage.
 await run("import js\nfor name in ['document','parent','localStorage']:\n    print(name, hasattr(js,name))",/document False[\s\S]*parent False[\s\S]*localStorage False/);
 // Test actual browser CSP, not only the fetch shim: XHR bypasses the shim.
 await run("import js\nx=js.XMLHttpRequest.new()\ntry:\n    x.open('GET','"+url+"synthetic-private-probe',False)\n    x.send()\n    print('unexpected',x.status)\nexcept Exception:\n    print('blocked')",/blocked/);
 assert.ok(!hits.includes("/synthetic-private-probe"),"XHR must not reach server");
 await run("while True:\n    pass",/stopped after 3 seconds/,"error");
 await run("print('recovered')",/recovered/);
 await page.locator("#code").fill("while True:\n    pass");
 await page.locator("#run").click();
 await page.waitForFunction(()=>document.querySelector("#result").textContent==="Running Python…",{},{timeout:45000});
 await page.locator("#stop").click();
 assert.match(await page.locator("#result").textContent(),/Execution stopped/);
 await run("print('after manual stop')",/after manual stop/);
 await run("print('x'*20000)",/Output truncated/);
 // Bounded allocation, then verify a new worker has no previous globals.
 // This is not an OOM test or a hard memory cap.
 await run("buffer = bytearray(16 * 1024 * 1024)\nbuffer[-1] = 7\nprint(len(buffer), buffer[-1])",/16777216 7/);
 await run("print('buffer' in globals())",/False/);
 // CI only: request more than the engine's declared heap maximum, not a real device OOM.
 await run("buffer = bytearray(129 * 1024 * 1024)",/MemoryError/,"error");
 await run("print('after heap limit', len(bytearray(4 * 1024 * 1024)))",/after heap limit 4194304/);
 console.log("PASS: 128 MiB WASM heap ceiling rejects excessive Python allocation; subsequent run recovers");
 // Explicitly check that failed tests are reported as errors, not success.
 await page.locator("#code").fill("def count_valid(readings, limit):\n    return -1");
 await page.locator("#test").click();
 await page.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:45000});
 assert.equal(await page.locator("#result").getAttribute("data-kind"),"error");
 assert.match(await page.locator("#output").textContent(),/AssertionError/);
 // Close and open a new page, not just an already running interpreter.
 await page.close();
 const before=hits.length;networkEnabled=false;await ctx.setOffline(true);
 const offline=await ctx.newPage();await offline.goto(url);
 await offline.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:45000});
 await run("print(sum(i*i for i in range(5)))",/\b30\b/,"pass",offline);
 await offline.locator("#code").fill("def count_valid(readings, limit):\n    return sum(x > limit for x in readings)");
 await offline.locator("#test").click();
 await offline.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:45000});
 assert.match(await offline.locator("#output").textContent(),/3 example tests passed/);
 const offlineHits=hits.slice(before);console.log("Offline server hits (all rejected 503):",JSON.stringify(offlineHits));
 // Chromium may independently check its service worker for an update on navigation.
 // This is not a runtime asset fetch and the server is unavailable for it too.
 assert.ok(offlineHits.every(p=>p==="/sw.js"),"Unexpected offline data request: "+JSON.stringify(offlineHits));
 assert.equal(await offline.evaluate(()=>localStorage.getItem("synthetic-private")),"NOT_FOR_RUNNER");
 console.log("PASS: real Python, errors, test cases, CSP probe, timeout/manual stop/recovery, output limit, offline cold reload and execution");
 // Corrupt a cached file while offline; fail closed and leave the private sentinel intact.
 const cacheName="learning-python-proof-0.29.3-heap128-v1";
 await offline.evaluate(async name=>{
  const c=await caches.open(name);await c.put(new URL("./runtime/pyodide.js",location.href),new Response("corrupt"));
  const unrelated=await caches.open("synthetic-unrelated-cache");await unrelated.put(new URL("./sentinel",location.href),new Response("preserve"));
 },cacheName);
 await offline.reload();
 await offline.waitForFunction(()=>document.querySelector("#status").textContent.includes("Integrity check failed"));
 assert.equal(await offline.locator("#run").isDisabled(),true);
 await offline.getByRole("button",{name:"Reset Python files"}).click();
 await offline.waitForFunction(()=>document.querySelector("#status").textContent.includes("Python files reset"));
 assert.equal(await offline.evaluate(async name=>(await caches.keys()).includes(name),cacheName),false);
 assert.equal(await offline.evaluate(()=>localStorage.getItem("synthetic-private")),"NOT_FOR_RUNNER");
 assert.equal(await offline.evaluate(async()=>await (await (await caches.open("synthetic-unrelated-cache")).match(new URL("./sentinel",location.href))).text()),"preserve");
 // Partial preparation failure, retry and a fresh offline execution.
 networkEnabled=true;await ctx.setOffline(false);failPath="/runtime/pyodide.asm.wasm";
 await offline.getByRole("button",{name:"Prepare Python offline"}).click();
 await offline.waitForFunction(()=>document.querySelector("#status").textContent.includes("Preparation failed"));
 assert.equal(await offline.locator("#run").isDisabled(),true);
 failPath=null;await offline.getByRole("button",{name:"Prepare Python offline"}).click();
 await offline.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:90000});
 await run("print('repaired')",/repaired/,"pass",offline);
 await offline.close();networkEnabled=false;await ctx.setOffline(true);
 const recovered=await ctx.newPage();await recovered.goto(url);
 await recovered.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:45000});
 await run("print(6 * 7)",/42/,"pass",recovered);
 console.log("PASS: bounded allocation and fresh worker, failed test feedback, corrupt-cache rejection, isolated reset, partial-download retry, repaired offline reload");
 // Tamper both cached manifest and JS asset so self-consistency alone would pass.
 await recovered.evaluate(async name=>{
  const c=await caches.open(name),mURL=new URL("./runtime/manifest.json",location.href),fURL=new URL("./runtime/pyodide.js",location.href);
  const m=await (await c.match(mURL)).json(),b=new TextEncoder().encode("corrupt paired asset");
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",b)),x=>x.toString(16).padStart(2,"0")).join("");
  m.files["pyodide.js"]={bytes:b.length,sha256:hash};await c.put(mURL,new Response(JSON.stringify(m)));await c.put(fURL,new Response(b));
 },cacheName);
 await recovered.reload();
 await recovered.waitForFunction(()=>document.querySelector("#status").textContent.includes("Runtime manifest does not match pinned assets"));
 assert.equal(await recovered.locator("#run").isDisabled(),true);
 console.log("PASS: coordinated cached manifest and asset tampering rejected by independent pins");
 await ctx.close();
 // Actual earlier shell from Git, with unchanged pinned upstream runtime bytes.
 // A distinct context models a previously installed offline classroom.
 networkEnabled=true;servePrevious=true;
 const upgradeCtx=await browser.newContext({viewport:{width:390,height:844}});
 const oldPage=await upgradeCtx.newPage();await oldPage.goto(url);
 await oldPage.getByRole("button",{name:"Prepare Python offline"}).click();
 await oldPage.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:90000});
 await oldPage.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await run("print('old proof works')",/old proof works/,"pass",oldPage);
 await oldPage.evaluate(async()=>{
  localStorage.setItem("synthetic-private","keep-progress");
  const c=await caches.open("synthetic-classroom-cache");
  await c.put(new URL("./lesson-sentinel",location.href),new Response("keep-lesson"));
 });
 // Upgrade the real service worker and its shell, not a fabricated cache.
 servePrevious=false;
 await oldPage.evaluate(async()=>{await (await navigator.serviceWorker.getRegistration()).update();});
 await oldPage.waitForFunction(async()=>{const names=await caches.keys();return names.includes("learning-python-proof-shell-v4")&&!names.includes("learning-python-proof-shell-v2");},{},{timeout:45000});
 // Old uncapped runtime is deliberately retained but must not satisfy new shell.
 networkEnabled=false;await upgradeCtx.setOffline(true);
 await oldPage.close();
 const newPage=await upgradeCtx.newPage();await newPage.goto(url);
 await newPage.waitForFunction(()=>document.querySelector("#status").textContent.includes("One-time online preparation required"));
 assert.equal(await newPage.locator("#run").isDisabled(),true);
 const oldCache="learning-python-proof-0.29.3-v1";
 assert.equal(await newPage.evaluate(n=>caches.keys().then(a=>a.includes(n)),oldCache),true);
 // Interrupted update remains fail closed; reconnect and complete new preparation.
 networkEnabled=true;await upgradeCtx.setOffline(false);failPath="/runtime/pyodide.asm.wasm";
 await newPage.getByRole("button",{name:"Prepare Python offline"}).click();
 await newPage.waitForFunction(()=>document.querySelector("#status").textContent.includes("Preparation failed"));
 assert.equal(await newPage.locator("#run").isDisabled(),true);
 failPath=null;await newPage.getByRole("button",{name:"Prepare Python offline"}).click();
 await newPage.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:90000});
 await run("bytearray(129 * 1024 * 1024)",/MemoryError/,"error",newPage);
 await newPage.close();networkEnabled=false;await upgradeCtx.setOffline(true);
 const upgraded=await upgradeCtx.newPage();await upgraded.goto(url);
 await upgraded.waitForFunction(()=>!document.querySelector("#run").disabled,{},{timeout:45000});
 await run("print('upgraded offline')",/upgraded offline/,"pass",upgraded);
 assert.equal(await upgraded.evaluate(()=>localStorage.getItem("synthetic-private")),"keep-progress");
 assert.equal(await upgraded.evaluate(async()=>await (await (await caches.open("synthetic-classroom-cache")).match(new URL("./lesson-sentinel",location.href))).text()),"keep-lesson");
 assert.equal(await upgraded.evaluate(n=>caches.keys().then(a=>a.includes(n)),oldCache),true);
 console.log("PASS: actual prior shell upgrade, offline fail-closed until new preparation, partial-download retry, capped execution, private state and unrelated lesson cache preserved");
 await upgradeCtx.close();
}finally{await browser.close();await new Promise(r=>server.close(r));}
