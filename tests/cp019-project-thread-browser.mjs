import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
import {M1_PROJECT_THREAD} from "../src/learning-engine/m1-project-thread.mjs";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const evidence=process.env.CP019_EVIDENCE_DIR,observed=[];
if(evidence)await mkdir(evidence,{recursive:true});
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CP019_CHROMIUM?{executablePath:process.env.CP019_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-zygote"]}:{});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const groups=[...new Set(M1_PROJECT_THREAD.map(x=>x.id.split(".")[0]))],weeks=[1,1,1,1,2,2,2,3,3,3,4,4,4];
 for(const id of groups){
  if(process.env.CP019_TOPIC&&!process.env.CP019_TOPIC.split(",").includes(id))continue;
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const explore=page.getByRole("button",{name:"Explore mode: OFF",exact:true});if(await explore.count())await explore.click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w'+weeks[SPRINT_STOPS.findIndex(s=>s.id===id)]+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:SPRINT_STOPS.find(s=>s.id===id).title,exact:false}).click();assert.match(await page.locator(".sprint-preview-banner").textContent(),/EXPLORE MODE/);
  await page.getByRole("button",{name:"Trace",exact:true}).click();
  const panel=page.locator("#m1-project");if(!(await panel.evaluate(e=>e.open)))await panel.locator(":scope > summary").click();
  if(id==="operators-05"){
   await panel.locator("#m1-project-concept").selectOption("operators-05.arithmetic");
   await panel.getByRole("button",{name:"Next checkout capability →",exact:true}).click();
   assert.equal(await panel.locator("#m1-project-concept").inputValue(),"variables-04.state");
   await panel.getByRole("button",{name:"Next checkout capability →",exact:true}).click();
   assert.equal(await panel.locator("#m1-project-concept").inputValue(),"representation-03.precision");
  }
  if(id==="loops-08"){await panel.locator("#m1-project-concept").selectOption("collections-09.sequence");await panel.getByRole("button",{name:"Next checkout capability →",exact:true}).click();assert.equal(await panel.locator("#m1-project-concept").inputValue(),"loops-08.for");}
  for(const c of M1_PROJECT_THREAD.filter(x=>x.id.startsWith(id+"."))){
   await panel.locator("#m1-project-concept").selectOption(c.id);
   assert.match(await panel.textContent(),/worked artifact, no credit/);
   assert.ok((await panel.textContent()).includes(c.limitation));
   await panel.getByText("Derive the rule · why it works",{exact:true}).click();
   assert.ok(await panel.getByText(c.derive[0],{exact:true}).isVisible());
   if(evidence){await panel.locator("h3").scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/"+c.id+"-derive.png",animations:"disabled"});}
   for(const [v,code,expected]of [["base",c.source,c.expected],["changed",c.changedSource,c.changedExpected]]){
    await panel.locator("#m1-project-case").selectOption(v);
    await panel.getByRole("button",{name:"Run and experiment in Python",exact:true}).click();
    assert.equal(await page.locator("#checkout-script-editor").inputValue(),code);
    await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();
    await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});
    assert.equal((await page.locator("#local-python-output").textContent()).trim(),expected,c.id+" "+v);
    assert.ok(await page.locator("#coding-challenge-dialog").evaluate(e=>e.scrollWidth<=e.clientWidth+1),c.id+" overflow");
    if(evidence&&v==="changed"){await page.locator("#local-python-output").scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/"+c.id+"-execute.png",animations:"disabled"});}
    if(c.id==="references-10.copy"&&v==="changed"){
     await page.getByRole("button",{name:"Record and replay actual Python events",exact:true}).click();
     await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();
     await page.locator("#debug-trace-event").waitFor({timeout:45000});await page.getByRole("button",{name:"Last event",exact:true}).click();
     assert.equal((await page.locator("#local-python-output").textContent()).trim(),expected);
     assert.match(await page.locator("#debug-trace-references svg").getAttribute("aria-label"),/paid → Object .*cart → Object|cart → Object .*paid → Object/);
    }
    await page.locator('[data-close="coding-challenge-dialog"]').click();
    observed.push({id:c.id,case:v,output:expected});
   }
   if(c.id==="modules-13.oop"||c.id==="modules-13.internals"){
    const oop=c.id==="modules-13.oop";
    await panel.getByText(oop?"Debug the unsafe ownership counterexample":"Observe object reachability (not physical memory)",{exact:true}).click();
    await panel.getByRole("button",{name:oop?"Run unsafe alias example":"Run reachability observation",exact:true}).click();await ensureLocalPythonReady(page);
    await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});
    assert.equal((await page.locator("#local-python-output").textContent()).trim(),oop?"3 3 True":"True\nTrue");await page.locator('[data-close="coding-challenge-dialog"]').click();
   }
   if(c.id==="modules-13.integration"){await panel.getByText("Revisit the prior checkout capability",{exact:true}).click();await panel.getByRole("button",{name:"Run previous artifact",exact:true}).click();assert.equal(await page.locator("#checkout-script-editor").inputValue(),M1_PROJECT_THREAD[M1_PROJECT_THREAD.indexOf(c)-1].source);await page.locator('[data-close="coding-challenge-dialog"]').click();}
   if(evidence)await writeFile(evidence+"/observed.json",JSON.stringify(observed,null,2));
   console.log("PASS project",c.id);
  }
  await page.getByRole("button",{name:"Exit trial"}).click();
 }
 assert.deepEqual(errors,[]);if(!process.env.CP019_TOPIC)assert.equal(observed.length,80);
 console.log("Verified "+observed.length+" actual worked checkout cases; practice only.");
}finally{await browser?.close();server.kill();}
