import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const evidence=process.env.CP017_EVIDENCE_DIR;
if(evidence)await mkdir(evidence,{recursive:true});
const browser=await chromium.launch(process.env.CP017_CHROMIUM?{executablePath:process.env.CP017_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-zygote"]}:{});
async function check(variant,id,week,fn){
 const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:variant},stdio:["ignore","pipe","inherit"]});
 let page;
 try{
  const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
  page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  await page.getByRole("button",{name:"Explore mode: OFF",exact:true}).click();
  const month=page.locator('#sprint-map details[data-map-key="'+(variant==="m1-candidate"?"m0":"m1")+'"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const w=page.locator('#sprint-map details[data-map-key="w'+week+'"]');if(!(await w.evaluate(e=>e.open)))await w.locator(":scope > summary").click();
  await w.getByRole("button",{name:SPRINT_STOPS.find(x=>x.id===id).title,exact:false}).click();
  const run=async()=>{await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.locator("#debug-trace-event").waitFor({timeout:45000});};
  const save=async(name,selector)=>{if(evidence){const locator=page.locator(selector);await locator.scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/"+name+".png",animations:"disabled"});}};
  await fn(page,run,save);assert.deepEqual(errors,[]);
 }finally{await page?.close();server.kill();}
}
try{
 await check("m1-candidate","references-10",3,async(page,run,save)=>{
  await page.getByRole("button",{name:"Trace nested basket copies"}).click();await run();await page.getByRole("button",{name:"Last event",exact:true}).click();
  const graph=page.locator("#debug-trace-references"),label=await graph.locator("svg").getAttribute("aria-label");
  assert.match(label,/original → Object (\d+).*alias → Object \1/);assert.match(label,/\[?1\]? → 9/);
  assert.equal(await graph.locator("svg").count(),1);
  const controls=page.locator("#debug-trace-frames .sprint-actions"),code=page.locator("#debug-trace-frames .foundation-code");
  assert.ok(await controls.evaluate((e,c)=>e.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_FOLLOWING,await code.elementHandle()));
  await save("m1-real-trace-controls","#debug-trace-event");
  await save("m1-real-reference-graph","#debug-trace-references svg");
  await page.getByText("Read all captured names and objects as text",{exact:true}).click();
  const bindings=await graph.locator("details > ul > li").allTextContents();
  assert.equal(bindings.find(x=>x.startsWith("original →")).split(" → ")[1],bindings.find(x=>x.startsWith("alias →")).split(" → ")[1]);
  await page.getByRole("button",{name:"Previous event",exact:true}).click();await page.getByRole("button",{name:"Previous event",exact:true}).click();
  assert.doesNotMatch(await graph.locator("svg").getAttribute("aria-label"),/\[?1\]? → 9/);
  assert.equal(await graph.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true);
  await page.getByText("Edit source and rerun",{exact:true}).click();await page.locator("#debug-trace-source").fill("print(42)");assert.equal(await graph.isVisible(),false);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.locator("#debug-trace-event").waitFor({timeout:45000});assert.equal((await page.locator("#local-python-output").textContent()).trim(),"42");assert.equal(await graph.count(),0);
 });
 await check("m2-local-review","hashing-16",5,async(page,run,save)=>{
  await page.getByText("Change the input",{exact:true}).click();await page.locator("#m2-custom-input").fill("[[1,5,5,9],4]");await page.getByRole("button",{name:"Apply custom input",exact:true}).click();
  await page.getByRole("button",{name:"Replay actual Python events",exact:true}).click();assert.match(await page.locator("#coding-challenge-content").textContent(),/Predict the result of hash, equality and collisions/);assert.doesNotMatch(await page.locator("#coding-challenge-content").textContent(),/which baskets change/);await run();await page.getByRole("button",{name:"Last event",exact:true}).click();
  assert.match(await page.locator("#local-python-output").textContent(),/\[\[\], \[1, 5, 5, 9\], \[\], \[\]\]/);
  assert.match(await page.locator("#debug-trace-frames .foundation-line.active").textContent(),/print\(buckets\)/);
  const last=await page.locator("#debug-trace-event").textContent();
  await page.getByRole("button",{name:"Previous event",exact:true}).click();assert.notEqual(await page.locator("#debug-trace-event").textContent(),last);
  await save("m2-real-hash-replay","#debug-trace-event");
 });
 console.log("PASS CP017 actual M1 reference map, rewind, source edit invalidation, M2 real hash replay and active source line; synthetic 390px, no credit.");
}finally{await browser.close();}
