// Simulate the exact HTTPS Pages alias using verified static files. No real
// network, no credentials, no real learner records or private vault access.
import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import {resolve} from "node:path";
import {chromium} from "playwright";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const folder=resolve("dist-m1-candidate"),reviewOrigin="https://cp014-phone-review.learning-classroom-preview.pages.dev",otherOrigin="https://unapproved.learning-classroom-preview.pages.dev";
const rootFiles=(await readdir(folder,{withFileTypes:true})).filter(f=>f.isFile()).map(f=>f.name);
const allowed=new Set([...rootFiles,...(await readdir(resolve(folder,"runtime"))).map(n=>"runtime/"+n),...(await readdir(resolve(folder,"visuals"))).map(n=>"visuals/"+n)]);
const browser=await chromium.launch();
try{
 for(const origin of [reviewOrigin,otherOrigin]){
  const review=origin===reviewOrigin,context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});
  let syncRequests=0,externalRequests=0;
  await context.route("**/*",async route=>{
   const u=new URL(route.request().url());if(u.origin!==origin){externalRequests++;return route.abort();}
   if(u.pathname==="/api/sync"){syncRequests++;return route.fulfill({status:403,body:"forbidden"});}
   const name=u.pathname==="/"?"index.html":u.pathname.slice(1);if(!allowed.has(name))return route.fulfill({status:404,body:"not found"});
   const ext=name.split(".").at(-1),types={html:"text/html",js:"text/javascript",wasm:"application/wasm",json:"application/json",webmanifest:"application/manifest+json",zip:"application/zip",txt:"text/plain",svg:"image/svg+xml",png:"image/png",mp4:"video/mp4",css:"text/css"};
   await route.fulfill({contentType:types[ext]??"application/octet-stream",body:await readFile(resolve(folder,name))});
  });
  const page=await context.newPage();await page.goto(origin+"/");await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
  if(review){
   assert.ok(await page.locator("#phone-review-disclaimer").isVisible());
   for(const id of ["sync-connect","sync-generate","sync-copy","sync-code","sync-remember","sync-now","preview","baseline-preview","baseline-merge","merge","backup","baseline-file"])assert.ok(await page.locator("#"+id).isDisabled(),id+" on test origin");
   await page.evaluate(()=>{document.getElementById("sync-connect").onclick();document.getElementById("sync-generate").onclick();});
   assert.equal(syncRequests,0);
  }else assert.equal(await page.locator("#phone-review-disclaimer").count(),0);
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  await page.getByRole("button",{name:/How a program follows instructions/}).click();
  await page.getByRole("button",{name:"Compare in real Python"}).click();
  if(review){
   await ensureLocalPythonReady(page);
   await page.locator("#checkout-script-editor").fill("import sys; print(sys.version.split()[0]); print(6*7)");
   await page.getByRole("button",{name:"Run Python",exact:true}).click();
   await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
   assert.match(await page.locator("#local-python-output").textContent(),/3\.13\.18\n42/);
  }else{
   await page.getByRole("button",{name:"Prepare local Python",exact:true}).click();
   await page.waitForFunction(()=>document.getElementById("local-python-status")?.textContent.includes("Python requires"));
   assert.ok(await page.getByRole("button",{name:"Run Python",exact:true}).isDisabled());
  }
  assert.equal(syncRequests,0);assert.equal(externalRequests,0);
  await context.close();
 }
 console.log("PASS: exact HTTPS phone-review alias executes pinned Python, refuses sync/import, unauthorized alias cannot initialize Python");
}finally{await browser.close();}
