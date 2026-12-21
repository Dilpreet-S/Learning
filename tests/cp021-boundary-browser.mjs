import assert from "node:assert/strict";import {spawn} from "node:child_process";import {once} from "node:events";import {mkdir,writeFile} from "node:fs/promises";import {chromium} from "playwright";import {M1_BOUNDARY_CASES} from "../src/learning-engine/m1-boundary-cases.mjs";import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const evidence=process.env.CP021_EVIDENCE_DIR,observed=[];if(evidence)await mkdir(evidence,{recursive:true});
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CP021_CHROMIUM?{executablePath:process.env.CP021_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-zygote"]}:{});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const groups=[...new Set(Object.keys(M1_BOUNDARY_CASES).map(x=>x.split(".")[0]))],weeks=[1,1,1,1,2,2,2,3,3,3,4,4,4];
 for(const id of groups){
  if(process.env.CP021_TOPIC&&!process.env.CP021_TOPIC.split(",").includes(id))continue;
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const explore=page.getByRole("button",{name:"Explore mode: OFF",exact:true});if(await explore.count())await explore.click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w'+weeks[SPRINT_STOPS.findIndex(s=>s.id===id)]+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();await week.getByRole("button",{name:SPRINT_STOPS.find(s=>s.id===id).title,exact:false}).click();
  assert.match(await page.locator(".sprint-preview-banner").textContent(),/EXPLORE MODE/);await page.getByRole("button",{name:"Trace",exact:true}).click();
  const panel=page.locator("#m1-project");
  for(const c of Object.values(M1_BOUNDARY_CASES).filter(x=>x.id.startsWith(id+"."))){
   await panel.locator("#m1-project-concept").selectOption(c.id);const lab=panel.locator("#m1-boundary-lab");await lab.locator(":scope > summary").click();assert.ok(await lab.getByText(c.prediction,{exact:true}).isVisible());
   await lab.getByRole("button",{name:"Run boundary and debug",exact:true}).click();assert.equal(await page.locator("#checkout-script-editor").inputValue(),c.source);await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();
   await page.waitForFunction(()=>/^(Python finished|Python error)/.test(document.getElementById("local-python-status").textContent),{},{timeout:45000});
   const output=(await page.locator("#local-python-output").textContent()).trim();
   if(c.error){assert.match(output,new RegExp(c.expected),c.id);if(c.stdoutBeforeError)assert.ok(output.startsWith(c.stdoutBeforeError+"\n"),c.id+" prior output");else assert.ok(!/^\d/.test(output),c.id+" no fabricated prior numeric output");assert.match(await page.locator("#local-python-status").textContent(),/Python error/);const trace=page.locator("#boundary-full-traceback");assert.ok(await trace.isVisible());assert.match(await trace.textContent(),new RegExp(c.expected));}else{assert.equal(output,c.expected,c.id);assert.match(await page.locator("#local-python-status").textContent(),/Python finished/);}
   if(evidence){await page.locator("#local-python-output").scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/"+c.id+".png",animations:"disabled"});}
   await page.locator('[data-close="coding-challenge-dialog"]').click();await lab.getByText("Explain the observed result",{exact:true}).click();assert.ok(await lab.getByText(c.reason,{exact:true}).isVisible());
   observed.push({id:c.id,error:c.error,expected:c.expected,output});if(evidence)await writeFile(evidence+"/observed.json",JSON.stringify(observed,null,2));console.log("PASS boundary",c.id);
  }
  await page.getByRole("button",{name:"Exit trial"}).click();
 }
 assert.deepEqual(errors,[]);if(!process.env.CP021_TOPIC)assert.equal(observed.length,40);console.log("PASS CP021: "+observed.length+" actual M1 boundary or debugging exercises.");
}finally{await browser?.close();server.kill();}
