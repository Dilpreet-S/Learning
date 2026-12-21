// Actual exact reviewed runtime on simulated canonical HTTPS; no private state or real external calls.
import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import {resolve} from "node:path";
import {chromium} from "playwright";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const folder=resolve("dist-m1-candidate"),origin="https://learning-classroom-preview.pages.dev";
const rootFiles=(await readdir(folder,{withFileTypes:true})).filter(f=>f.isFile()).map(f=>f.name);
const allowed=new Set([...rootFiles,...(await readdir(resolve(folder,"runtime"))).map(n=>"runtime/"+n),...(await readdir(resolve(folder,"visuals"))).map(n=>"visuals/"+n)]);
const browser=await chromium.launch();
try{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});
 let unexpected=0;
 await context.route("**/*",async route=>{
  const u=new URL(route.request().url());if(u.origin!==origin){unexpected++;return route.abort();}
  const name=u.pathname==="/"?"index.html":u.pathname.slice(1);
  if(!allowed.has(name))return route.fulfill({status:404,body:"not found"});
  const ext=name.split(".").at(-1),types={html:"text/html",js:"text/javascript",wasm:"application/wasm",json:"application/json",webmanifest:"application/manifest+json",zip:"application/zip",txt:"text/plain",svg:"image/svg+xml",png:"image/png",mp4:"video/mp4",css:"text/css"};
  await route.fulfill({contentType:types[ext]??"application/octet-stream",body:await readFile(resolve(folder,name))});
 });
 const page=await context.newPage();await page.goto(origin+"/");await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 assert.equal(await page.evaluate(()=>isSecureContext),true);
 if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();await page.getByRole("button",{name:/How a program follows instructions/}).click();
 await page.getByRole("button",{name:"Compare in real Python"}).click();await ensureLocalPythonReady(page);
 await page.getByRole("link",{name:"Python runtime notices and source"}).waitFor();
 async function run(code){await page.locator("#checkout-script-editor").fill(code);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});return {status:await page.locator("#local-python-status").textContent(),output:await page.locator("#local-python-output").textContent()};}
 assert.match((await run("import sys; print(sys.version.split()[0])")).output,/3\.13\.18/);
 const isolated=await run("import js\nprint(js.self.origin)\ntry:\n    await js.fetch('https://example.invalid/learning-synthetic-probe')\n    print('unexpected network')\nexcept Exception:\n    print('network refused')\ntry:\n    js.indexedDB.open('learning-test')\n    print('unexpected storage')\nexcept Exception:\n    print('storage refused')");
 assert.match(isolated.output,/null/);assert.match(isolated.output,/network refused/);assert.match(isolated.output,/storage refused/);
 const xhr=await run("import js\ntry:\n    req=js.XMLHttpRequest.new()\n    req.open('GET','https://example.invalid/learning-synthetic-probe',False)\n    req.send()\n    print('unexpected XHR')\nexcept Exception:\n    print('XHR refused')");
 assert.match(xhr.output,/XHR refused/);assert.equal(unexpected,0);
 assert.match((await run("while True:\n    pass")).status,/Execution stopped after 3 seconds/);
 const flood=await run("print('x'*20000)");assert.match(flood.output,/Output truncated/);assert.ok(flood.output.length<=16030);
 assert.match((await run("print(17+25)")).output,/42/);
 console.log("PASS: enhanced candidate exact runtime and canonical HTTPS isolation, notices, timeout, output cap and recovery");
}finally{await browser.close();}
