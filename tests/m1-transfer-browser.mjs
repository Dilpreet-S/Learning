import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
import {M1_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data");const url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const ids=[...new Set(M1_TRANSFER_TASKS.map(t=>t.topic))];
 const weeks=[1,1,1,1,2,2,2,3,3,3,4,4,4];
 for(const id of ids){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  // The first lesson is already unlocked; explicitly enter Explore for every trial.
  const explore=page.getByRole("button",{name:"Explore mode: OFF",exact:true});
  if(await explore.count())await explore.click();
  assert.equal(await page.getByRole("button",{name:"Explore mode: ON",exact:true}).getAttribute("aria-pressed"),"true");
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w'+weeks[SPRINT_STOPS.findIndex(s=>s.id===id)]+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:SPRINT_STOPS.find(s=>s.id===id).title,exact:false}).click();
  assert.match(await page.locator(".sprint-preview-banner").textContent(),/EXPLORE MODE/);
  await page.getByRole("button",{name:"Explain",exact:true}).click();
  for(const t of M1_TRANSFER_TASKS.filter(x=>x.topic===id)){
   await page.locator("#m1-transfer-select").selectOption(t.id);
   if(t===M1_TRANSFER_TASKS[0]){
    await page.getByRole("button",{name:"Check concept recall",exact:true}).click();
    assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);
    await page.getByRole("textbox",{name:"Predicted console output",exact:true}).fill("5");
    await page.getByRole("combobox",{name:"Choose the mechanism",exact:true}).selectOption({label:t.why});
    await page.getByRole("combobox",{name:"Confidence before feedback",exact:true}).selectOption("4");
    await page.getByRole("button",{name:"Check recall",exact:true}).click();
    await page.getByText("Output: correct · mechanism: correct · 2/2",{exact:true}).waitFor();
    await page.getByText("Not recorded.",{exact:true}).waitFor();
    await page.locator('[data-close="coding-challenge-dialog"]').click();
   }
   await page.getByRole("button",{name:"Open script transfer",exact:true}).click();
   assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);
   if(t.child==="modules-13.integration")assert.equal(await page.getByText("Save a first attempt for your mentor").count(),0);
   await ensureLocalPythonReady(page);
   const run=async(source,expected)=>{
    await page.locator("#m1-transfer-source").fill(source);
    await page.getByRole("button",{name:"Run visible tests",exact:true}).click();
    await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
    assert.match(await page.locator("#local-python-output").textContent(),expected,t.child);
   };
   if(t===M1_TRANSFER_TASKS[0])await run("print(99)",/Passed 0\/3 visible tests/);
   await run(t.solution,/Passed 3\/3 visible tests/);
   assert.equal(await page.locator("#coding-passed").count(),0);
   await page.locator('[data-close="coding-challenge-dialog"]').click();
   console.log("PASS M1 atomic transfer",t.child);
  }
  await page.getByRole("button",{name:"Exit trial"}).click();
 }
 assert.deepEqual(errors,[]);
 console.log("PASS: 40/40 complete-script reference exercises through M1 lesson UI; trial no credit.");
}finally{if(browser)await browser.close();server.kill();}
