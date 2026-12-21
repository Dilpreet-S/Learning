import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [chunk]=await once(server.stdout,"data"),url=String(chunk).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE,args:["--no-sandbox"]}:{});
 const page=await browser.newPage({viewport:{width:390,height:844}}), errors=[];
 page.on("pageerror",err=>errors.push(err.message));
 const date=new Date("2026-01-10T18:00:00Z");await page.clock.setFixedTime(date);
 const ready=()=>page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const list=async()=>{
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
 };
 const open=async()=>{
  await list();
  const m=page.locator('#sprint-map details[data-map-key="m0"]');if(!await m.evaluate(e=>e.open))await m.locator(":scope > summary").click();
  const w=page.locator('#sprint-map details[data-map-key="w1"]');if(!await w.evaluate(e=>e.open))await w.locator(":scope > summary").click();
  await w.getByRole("button").first().click();
  await page.getByRole("button",{name:"Explain",exact:true}).click();
  await page.getByRole("button",{name:"Transfer and delayed review",exact:true}).click();
 };
 const close=()=>page.locator('[data-close="coding-challenge-dialog"]').click();
 const dialog=page.locator("#coding-challenge-dialog");
 const storedEvents=()=>page.evaluate(()=>new Promise((resolve,reject)=>{
  const db=indexedDB.open("learning-classroom",1);db.onerror=()=>reject(db.error);db.onsuccess=()=>{
   const req=db.result.transaction("state","readonly").objectStore("state").get("learning-state-v1");
   req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result?.events??[]);
  };
 }));
 const fill=async text=>{await dialog.getByRole("textbox",{name:"First solution and explanation"}).fill(text);await dialog.getByRole("combobox",{name:"Confidence before feedback"}).selectOption("4");};
 await page.goto(url);await ready();await list();
 await page.getByRole("button",{name:"Explore mode: OFF",exact:true}).click();await open();
 assert.equal(await dialog.getByRole("button",{name:"Lock first attempt"}).count(),0);
 await dialog.getByRole("textbox",{name:"First solution and explanation"}).fill("Synthetic discarded trial");
 const eventCount=(await storedEvents()).length;await close();assert.equal((await storedEvents()).length,eventCount);
 await list();await page.getByRole("button",{name:"Explore mode: ON",exact:true}).click();await open();
 const initialPrompt=await dialog.locator("#retention-public-prompt").textContent();
 await fill("Synthetic first response");
 await dialog.getByText("Write/run your own code (optional)",{exact:true}).click();await dialog.getByRole("textbox",{name:"Your original transfer code"}).fill("print(24 + 6 - 11)");
 await dialog.getByRole("button",{name:"Lock first attempt"}).click();
 await dialog.getByText("First attempt locked.",{exact:false}).waitFor();
 await page.reload();await ready();await open();
 await dialog.getByText("Synthetic first response",{exact:true}).waitFor();
 await dialog.getByText("print(24 + 6 - 11)",{exact:true}).waitFor();
 assert.equal(await dialog.getByRole("button",{name:"Lock first attempt"}).count(),0);
 await dialog.getByRole("button",{name:"Boundary failed",exact:true}).click();
 await dialog.getByText("Targeted remediation · public practice:",{exact:false}).waitFor();await close();
 await page.clock.setFixedTime(new Date(date.getTime()+86400001));await open();
 await dialog.getByText("A delayed attempt is due.",{exact:false}).waitFor();
 assert.notEqual(await dialog.locator("#retention-public-prompt").textContent(),initialPrompt);
 await dialog.getByRole("combobox",{name:"Transfer prompt source"}).selectOption("external");
 await dialog.getByRole("textbox",{name:"Fresh external prompt"}).fill("Synthetic unfamiliar mentor exercise about total versus average");
 await fill("Synthetic external first attempt");await dialog.getByRole("button",{name:"Lock first attempt"}).click();
 await dialog.getByText("First attempt locked.",{exact:false}).waitFor();
 await dialog.getByRole("button",{name:"All three held up",exact:true}).click();
 await dialog.getByText("Record mentor assessment",{exact:true}).click();
 await dialog.getByRole("textbox",{name:"Actual external mentor feedback"}).fill("Synthetic mentor feedback: correct mechanism, edge case still missing.");
 for(const [field,value] of [["Correctness","pass"],["Reasoning","pass"],["Code","partial"],["Edge cases","fail"],["Assistance","not-known"]])await dialog.getByRole("combobox",{name:field,exact:true}).selectOption(value);
 await dialog.getByRole("button",{name:"Save mentor assessment",exact:true}).click();
 await dialog.getByText(/Recorded mentor assessment ·/).waitFor({state:"attached"});
 const audit=(await storedEvents()).map(e=>{try{const data=JSON.parse(e.text);return [data.action,e.provenance,data.edge];}catch{return [];}});
 assert.ok(audit.some(r=>r[0]==="mentor"&&r[1]==="self-reported"&&r[2]==="fail"));
 assert.ok(!audit.some(r=>r[1]==="independent"));
 assert.deepEqual(errors,[]);
 console.log("PASS: Explore no credit; first answer survives reopen; delayed public scenario changes; mentor rubric recorded without automatic mastery.");
}finally{await browser?.close();server.kill();}
