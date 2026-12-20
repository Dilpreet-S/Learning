// Same-origin, local-only update rehearsal using a synthetic journal record.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {once} from "node:events";
import {readFile, readdir} from "node:fs/promises";
import {resolve} from "node:path";
import {chromium} from "playwright";

// Optional byte-for-byte snapshot of the live public shell, served only on loopback.
const legacy=resolve(process.env.LEARNING_BASELINE_DIR??"dist"),candidate=resolve("dist-m1-candidate");
assert.notEqual(legacy,candidate,"Upgrade rehearsal needs a separate baseline");
const can=await readFile(resolve(candidate,"index.html"),"utf8");
assert.match(can,/function localRepresentationWorld/);
assert.match(can,/function m1CapstoneReview/);
assert.doesNotMatch(can,/const M2_SCENES|If n doubles, what happens to n² pair visits|function m2DepthWorld|const REUSE_PROOF=true/);
assert.deepEqual((await readdir(resolve(candidate,"runtime"))).sort(),["pyodide-lock.json","pyodide.asm.js","pyodide.asm.wasm","pyodide.js","python_stdlib.zip"]);
const top=await readdir(candidate);
assert.equal(top.includes("reuse"),false);
const allowed=new Set([...top.filter(x=>x!=="runtime"),...((await readdir(resolve(candidate,"runtime"))).map(x=>"runtime/"+x))]);
const types={html:"text/html",js:"text/javascript",json:"application/json",svg:"image/svg+xml",png:"image/png",zip:"application/zip",wasm:"application/wasm",webmanifest:"application/manifest+json"};
let serving=legacy,browser;
const server=createServer(async(req,res)=>{
 const p=new URL(req.url,"http://localhost").pathname.slice(1)||"index.html";
 if(!allowed.has(p)){res.writeHead(404).end();return;}
 try{const bytes=await readFile(resolve(serving,p));res.writeHead(200,{"Content-Type":types[p.split(".").at(-1)],"Cache-Control":"no-store","X-Rehearsal-Build":serving===legacy?"baseline":"candidate"});res.end(bytes);}
 catch{res.writeHead(404).end();}
});
try{
 server.listen(0,"127.0.0.1");await once(server,"listening");
 const url="http://127.0.0.1:"+server.address().port;
 browser=await chromium.launch();
 const context=await browser.newContext({viewport:{width:390,height:844}});
 let page=await context.newPage();const errors=[];const watch=p=>p.on("pageerror",e=>errors.push(e.message));watch(page);
 await page.goto(url);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.locator("#sprint-park").click();
 await page.locator("#sprint-thought").fill("Synthetic note from before update");
 await page.locator("#sprint-park-save").click();
 await page.waitForFunction(()=>document.querySelector("#event-count").textContent.startsWith("1 local"));
 console.log("Stored synthetic note in the baseline shell.");
 await page.locator("#quiet-status").click();
 serving=candidate;
 await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
 await page.locator("#update").waitFor({state:"visible"});
 const reloaded=page.waitForEvent("framenavigated");
 await page.locator("#update").click();
 await reloaded;
 await page.waitForLoadState();
 assert.equal(await page.evaluate(()=>[...document.scripts].some(x=>x.textContent.includes("function m1CapstoneReview"))),true,"Apply update must open the candidate");
 await page.close();
 await context.setOffline(true);
 page=await context.newPage();watch(page);const offlineResponse=await page.goto(url+"/?m1-rehearsal=1");
 assert.equal(offlineResponse.fromServiceWorker(),true);
 assert.equal(await offlineResponse.headerValue("x-rehearsal-build"),"candidate");
 assert.equal(await page.evaluate(()=>[...document.scripts].some(x=>x.textContent.includes("function m1CapstoneReview"))),true,"Offline page must be the new candidate, not the old shell");
 await page.waitForFunction(()=>document.querySelector("#event-count").textContent.startsWith("1 local"));
 await page.locator("#sprint-journal").click();
 assert.match(await page.locator("#sprint-journal-list").textContent(),/Synthetic note from before update/);
 await page.locator('[data-close="sprint-journal-dialog"]').click();
 assert.equal((await page.getByRole("button",{name:"Preview M2 depth quiz"}).count()),0);
 await page.getByRole("button",{name:"Start next lesson"}).click();
 assert.match(await page.locator(".sprint-lesson-head").textContent(),/How does a checkout know what to charge/);
 assert.deepEqual(errors,[]);
 console.log("PASS: M1-only deep lessons and runtime allowlist; offline same-origin update preserves the synthetic pre-update journal.");
}finally{if(browser)await browser.close();server.close();}
