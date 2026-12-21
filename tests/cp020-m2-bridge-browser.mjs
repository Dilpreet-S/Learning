import assert from "node:assert/strict";import {spawn} from "node:child_process";import {once} from "node:events";import {mkdir} from "node:fs/promises";import {chromium} from "playwright";import {ensureLocalPythonReady} from "./local-python-ready.mjs";import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
const evidence=process.env.CP020_EVIDENCE_DIR;if(evidence)await mkdir(evidence,{recursive:true});
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m2-local-review"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CP020_CHROMIUM?{executablePath:process.env.CP020_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-zygote"]}:{});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 for(const id of ["hashing-16","stack-17","graphs-22"]){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();const explore=page.getByRole("button",{name:"Explore mode: OFF",exact:true});if(await explore.count())await explore.click();
  const month=page.locator('#sprint-map details[data-map-key="m1"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w'+(5+Math.floor((SPRINT_STOPS.findIndex(s=>s.id===id)-13)/3))+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:SPRINT_STOPS.find(s=>s.id===id).title,exact:false}).click();await page.getByRole("button",{name:"Trace",exact:true}).click();
  const panel=page.locator("#m2-checkout-bridge");await panel.locator(":scope > summary").click();
  for(const [label,changed] of [["Run the extended reference",false],["Test the changed boundary",true]]){
   await panel.getByRole("button",{name:label,exact:true}).click();await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});
   const lines=(await page.locator("#local-python-output").textContent()).trim().split("\n");assert.equal(JSON.parse(lines[0]).payable,410);assert.equal(lines[1],changed&&id!=="graphs-22"?"False {'A': 1, 'B': 3}":"True {'A': 8, 'B': 2}");
   if(id==="stack-17")assert.equal(lines[2],changed?"no dispatch":"receipt-001 410");
   if(id==="graphs-22")assert.equal(lines.at(-1),changed?"unreachable":"['store', 'hub', 'door']");
   if(evidence){await page.locator("#local-python-output").scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/"+id+"-"+changed+".png",animations:"disabled"});}
   await page.locator('[data-close="coding-challenge-dialog"]').click();
  }
  await panel.getByRole("button",{name:"Test unknown zero-quantity SKU",exact:true}).click();await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});
  const rejected=(await page.locator("#local-python-output").textContent()).trim();assert.match(rejected,/False \{'A': 10, 'B': 3\}/);if(id==="stack-17")assert.match(rejected,/no dispatch/);if(id==="graphs-22")assert.match(rejected,/no dispatch\nno route without dispatch/);
  if(evidence){await page.locator("#local-python-output").scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/"+id+"-unknown-zero.png",animations:"disabled"});}await page.locator('[data-close="coding-challenge-dialog"]').click();
  if(id==="graphs-22"){
   await panel.getByRole("button",{name:"Run the extended reference",exact:true}).click();const editor=page.locator("#checkout-script-editor");await editor.fill((await editor.inputValue()).replace("stock = {'A': 10, 'B': 3}","stock = {'A': 1, 'B': 3}"));
   await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});
   assert.match(await page.locator("#local-python-output").textContent(),/False \{'A': 1, 'B': 3\}\nno dispatch\nno route without dispatch/);await page.locator('[data-close="coding-challenge-dialog"]').click();
  }
  await page.getByRole("button",{name:"Exit trial"}).click();
 }
 assert.deepEqual(errors,[]);console.log("PASS CP020: six actual receipt-to-inventory/dispatch/route cases, unknown zero SKU at three stages, and edited rejected route, no credit.");
}finally{await browser?.close();server.kill();}
