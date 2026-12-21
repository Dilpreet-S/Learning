// Browser smoke test. Requires development-only playwright and Chromium.
import {chromium} from "playwright";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {SPRINT_CHECKPOINT,SPRINT_CHECKPOINT_PREVIEW,SPRINT_QUESTIONS,FOUNDATION_CHECKPOINT} from "../src/learning-engine/sprint.mjs";
import {FOUNDATION_UNITS} from "../src/learning-engine/foundation.mjs";
await import("./vll-r03-sql-browser.mjs");
execFileSync(process.execPath,["scripts/build.mjs"]);
const allowed={"index.html":"text/html","course_sandbox.html":"text/html","recovery.html":"text/html","sw.js":"text/javascript","manifest.webmanifest":"application/manifest+json","icon.svg":"image/svg+xml","icon-192.png":"image/png","icon-512.png":"image/png"};
let syncRevision=0,syncPayload=null;
const server=createServer(async(req,res)=>{if(req.url==="/api/sync"){if(!req.headers.authorization){res.writeHead(401).end();return;}let result,status=200;if(req.method==="GET")result={revision:syncRevision,payload:syncPayload};else if(req.method==="PUT"){let raw="";for await(const chunk of req)raw+=chunk;const body=JSON.parse(raw);if(body.revision!==syncRevision){status=409;result={conflict:true};}else{syncPayload=body.payload;result={revision:++syncRevision};}}else{status=405;result={error:"method"};}res.writeHead(status,{"Content-Type":"application/json","Cache-Control":"no-store"}).end(JSON.stringify(result));return;}const pathname=new URL(req.url,"http://localhost").pathname;if(pathname==="/index.html"){res.writeHead(308,{Location:"/"}).end();return;}const name=pathname.slice(1)||"index.html";if(!Object.hasOwn(allowed,name)){res.writeHead(404).end();return;}try{res.writeHead(200,{"Content-Type":allowed[name],"Cache-Control":"no-cache"});res.end(await readFile(new URL("../dist/"+name,import.meta.url)));}catch{res.writeHead(500).end();}});
await new Promise(r=>server.listen(0,"127.0.0.1",r));const url="http://127.0.0.1:"+server.address().port;
let browser;
async function go(page,view){
 if(view==="data"){if(!await page.locator("#data-drawer").evaluate(e=>e.open))await page.locator('[data-view="data"]').click();return;}
 if(view==="lab"||view==="study"){await go(page,"data");if(!await page.locator("#legacy-tools").evaluate(e=>e.open))await page.locator("#legacy-tools summary").click();await page.locator('[data-view="'+view+'"]').click();return;}
 if(await page.locator("#data-drawer").evaluate(e=>e.open))await page.locator('[data-close="data-drawer"]').click();
 if(view==="roadmap"&&await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
 await page.locator('[data-view="'+view+'"]').click();
}
async function noOverflow(page,width,view){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,"horizontal overflow at "+width+" / "+view);}
try{
 browser=await chromium.launch({headless:true});
 for(const width of [360,390,430,1280]){
  const context=await browser.newContext({viewport:{width,height:800},acceptDownloads:true});
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto(url+"/index.html");
  await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
  await noOverflow(page,width,"today");
  if(width===390){
    const manifest=await page.evaluate(async()=>await (await fetch("./manifest.webmanifest")).json());
    assert.equal(manifest.start_url,"./");
    for(const size of [192,512]){
      const icon=manifest.icons.find(i=>i.sizes===size+"x"+size);
      assert.ok(icon);
      const dims=await page.evaluate(async(src)=>{const img=new Image();img.src=src;await img.decode();return [img.naturalWidth,img.naturalHeight];},icon.src);
      assert.deepEqual(dims,[size,size]);
    }
  }
  await go(page,"roadmap");
  await noOverflow(page,width,"roadmap");
  await page.locator("#search").fill("Triton");assert.equal(await page.locator(".track").count(),1);
  await go(page,"lab");
  await noOverflow(page,width,"lab");
  await page.locator("#number").fill("42");assert.equal(await page.locator("#line").textContent(),"a = [42]");
  await page.locator("#next").click();assert.ok(await page.locator("#next").isDisabled());
  await page.locator('[data-predict="yes"]').click();await page.locator("#next").click();
  assert.equal(await page.locator("#line").textContent(),"a.append(20)");
  assert.ok((await page.locator("#explain").textContent()).startsWith("Correct!"));
  await page.locator("#save-practice").click();await page.waitForFunction(()=>document.getElementById("practice-status").textContent.includes("Saved"));
  await go(page,"data");await page.locator("#note").fill("Synthetic browser fixture");await page.locator("#save-note").click();
  await page.waitForFunction(()=>document.getElementById("event-count").textContent.startsWith("2 "));
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  assert.equal(overflow,false,"horizontal overflow at "+width);
  if(width===390){
    await page.locator("#pass").fill("synthetic-browser-passphrase");await page.locator("#confirm").fill("synthetic-browser-passphrase");
    const dl=page.waitForEvent("download");await page.locator("#export").click();const download=await dl;assert.ok(download.suggestedFilename().endsWith(".learning-backup.json"));const path=await download.path();
    await page.locator("#confirm-saved").click();await page.waitForFunction(()=>document.getElementById("backup-reminder").textContent.includes("Backup confirmed"));
    await page.evaluate(()=>{const key="learning-confirmed-backup-v1",saved=JSON.parse(localStorage.getItem(key));saved.at-=8*86400000;localStorage.setItem(key,JSON.stringify(saved));document.dispatchEvent(new Event("visibilitychange"));});
    await page.waitForFunction(()=>document.getElementById("backup-reminder").textContent.includes("Weekly backup due"));
    await page.locator("#backup").setInputFiles(path);await page.locator("#pass").fill("synthetic-browser-passphrase");await page.locator("#preview").click();await page.waitForFunction(()=>!document.getElementById("merge").disabled);await page.locator("#merge").click();await page.waitForFunction(()=>document.getElementById("data-status").textContent.includes("Merged successfully"));
    assert.ok((await page.locator("#event-count").textContent()).startsWith("2 "));
    // A separate browser profile simulates a device with no prior progress.
    const fresh=await browser.newContext({viewport:{width:390,height:800}});
    try{
      const restored=await fresh.newPage();await restored.goto(url+"/index.html");
      await restored.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
      await go(restored,"data");
      assert.ok((await restored.locator("#event-count").textContent()).startsWith("0 "));
      await restored.locator("#backup").setInputFiles(path);
      await restored.locator("#pass").fill("incorrect-passphrase");
      await restored.locator("#preview").click();
      await restored.waitForFunction(()=>document.getElementById("import-preview").textContent.includes("Unable to restore"));
      assert.ok(await restored.locator("#merge").isDisabled());
      await restored.locator("#pass").fill("synthetic-browser-passphrase");
      await restored.locator("#preview").click();
      await restored.waitForFunction(()=>!document.getElementById("merge").disabled);
      await restored.locator("#merge").click();
      await restored.waitForFunction(()=>document.getElementById("event-count").textContent.startsWith("2 "));
      await restored.reload();
      await restored.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
      await go(restored,"data");
      assert.ok((await restored.locator("#event-count").textContent()).startsWith("2 "));
    }finally{await fresh.close();}
    await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
    await context.setOffline(true);await page.goto(url+"/");await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));await go(page,"data");assert.ok((await page.locator("#event-count").textContent()).startsWith("2 "));
    await context.setOffline(false);
    await page.goto(url+"/recovery.html");await page.locator("#repair").click();await page.waitForURL("**/?repaired=1");await page.waitForFunction(()=>document.getElementById("storage-status")?.textContent.includes("IndexedDB"));await go(page,"data");assert.ok((await page.locator("#event-count").textContent()).startsWith("2 "));
  }
  await go(page,"study");await noOverflow(page,width,"study");
  await page.locator("#trace-mode").selectOption("concat");await page.locator("#trace-next").click();await page.locator("#trace-next").click();
  assert.ok((await page.locator("#trace-diagram").textContent()).includes("List B"));
  await page.locator('input[name="drill-choice"][value="1"]').check();await page.locator("#drill-reason").fill("Synthetic: both names point at one list.");await page.locator("#drill-confidence").selectOption("3");await page.locator("#drill-submit").click();await page.waitForFunction(()=>document.getElementById("drill-feedback").textContent.startsWith("Output correct"));
  await go(page,"data");
  const synthetic={schema:1,events:[{id:"synthetic-baseline",kind:"assessment",module:"diagnostic-baseline",at:1700000000000,provenance:"self-reported",text:JSON.stringify({format:"learning-diagnostic-v1",items:Array.from({length:35},(_,i)=>({q:i+1,domain:"Synthetic",topic:"Example",score:1,confidence:3,observation:"Example only"})),observations:["Synthetic observation"],priorities:["Synthetic priority"]})}]};
  await page.locator("#baseline-file").setInputFiles({name:"synthetic.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(synthetic))});
  await page.locator("#baseline-preview").click();await page.waitForFunction(()=>!document.getElementById("baseline-merge").disabled);await page.locator("#baseline-merge").click();await page.waitForFunction(()=>document.getElementById("baseline-brief").textContent.includes("35/70"));await noOverflow(page,width,"baseline");
  await page.reload();await page.waitForFunction(()=>document.getElementById("baseline-brief").textContent.includes("35/70"));
  if(width===390){
   await go(page,"data");
   await page.locator("#sync-code").fill("a1".repeat(32));await page.locator("#sync-remember").check();await page.locator("#sync-connect").click();
   await page.waitForFunction(()=>document.getElementById("sync-status").textContent.startsWith("Synced"));
   const previous=syncRevision;
   await context.setOffline(true);
   await page.locator("#note").fill("Synthetic offline sync event");await page.locator("#save-note").click();
   await page.waitForFunction(()=>document.getElementById("sync-status").textContent.includes("sync pending"));
   assert.equal(syncRevision,previous);
   await context.setOffline(false);
   await page.waitForFunction(()=>document.getElementById("sync-status").textContent.startsWith("Synced"));
   assert.equal(syncRevision,previous+1);
   const other=await browser.newContext({viewport:{width:390,height:800}});
   try{
    const p=await other.newPage();await p.goto(url+"/");await p.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
    await go(p,"data");await p.locator("#sync-code").fill("a1".repeat(32));await p.locator("#sync-connect").click();await p.waitForFunction(()=>document.getElementById("sync-status").textContent.startsWith("Synced"));
    assert.ok((await p.locator("#event-count").textContent()).startsWith("5 "));
    assert.equal(await p.evaluate(()=>localStorage.getItem("learning-sync-recovery-v1")),null);
   }finally{await other.close();}
   await page.reload();await page.waitForFunction(()=>document.getElementById("sync-summary").textContent.startsWith("Synced"));
  }

  // Preview unlocked future content without altering study history or due reviews.
  await go(page,"today");
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const initialCount=await page.locator("#event-count").textContent();
  await page.getByRole("button",{name:/How a program follows instructions/}).click();
  assert.ok(await page.getByText("EXPLORE MODE · trial only",{exact:true}).isVisible());
  await page.getByRole("button",{name:"See how it works"}).click();await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Practice →"}).click();
  for(let j=0;j<3;j++){await page.locator('input[name="sprint-answer"][value="0"]').check();await page.locator('input[name="sprint-reason"][value="0"]').check();await page.getByRole("button",{name:"C3",exact:true}).click();await page.getByRole("button",{name:"Check answer",exact:true}).click();await page.locator(".sprint-feedback").waitFor();assert.match(await page.locator(".sprint-feedback").textContent(),/Trial feedback/);await page.getByRole("button",{name:j<2?"Next drill":"Explain and apply"}).click();}
  await page.locator("#sprint-build-code").fill("print(9 + 4)\nprint(4)");await page.getByRole("button",{name:"Check my solution"}).click();await page.locator("#sprint-journal-entry").fill("Trial not stored");await page.getByRole("button",{name:"Finish this stop"}).click();assert.equal(await page.locator("#event-count").textContent(),initialCount);
  assert.equal(await page.locator('progress[aria-label="Released chapter progress"]').getAttribute("value"),"0");
  await page.getByRole("button",{name:/Names and variables/}).click();assert.ok(await page.getByText("EXPLORE MODE · trial only",{exact:true}).isVisible());
  await page.getByRole("button",{name:"See how it works"}).click();await page.locator("#foundation-input").fill("3");await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();assert.match(await page.locator(".foundation-output").textContent(),/3 5/);assert.match(await page.locator(".vw-canvas svg").getAttribute("aria-label"),/object B 5/);
  await page.getByRole("button",{name:"Exit trial"}).click();
  await page.locator('details[data-map-key="m1"] > summary').click();await page.locator('details[data-map-key="w5"] > summary').click();
  await page.getByRole("button",{name:/Complexity and growth/}).click();assert.ok(await page.getByText("EXPLORE MODE · trial only",{exact:true}).isVisible());
  await page.getByRole("button",{name:"See how it works"}).click();await page.locator("#foundation-input").fill("4");await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();assert.match(await page.locator(".foundation-output").textContent(),/16/);await noOverflow(page,width,"complexity");await page.getByRole("button",{name:"Exit trial"}).click();
  for(const [month,week,title] of [[2,12,"Loss and gradients"],[3,15,"Attention and transformers"],[4,18,"Queues and scaling"]]){
   await page.locator('details[data-map-key="m'+month+'"] > summary').click();await page.locator('details[data-map-key="w'+week+'"] > summary').click();
   await page.getByRole("button",{name:new RegExp(title)}).click();assert.ok(await page.getByRole("heading",{name:title,exact:true}).isVisible());
   await page.getByRole("button",{name:"See how it works"}).click();await page.locator("#foundation-input").fill("5");await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();assert.ok(await page.locator(".vw-canvas svg").isVisible());await noOverflow(page,width,title);await page.getByRole("button",{name:"Exit trial"}).click();
  }
  assert.equal(await page.locator("#event-count").textContent(),initialCount);
  await page.getByRole("button",{name:"Explore mode: OFF"}).click();await page.getByRole("button",{name:/From problem to computation/}).click();assert.ok(await page.getByText("EXPLORE MODE · trial only",{exact:true}).isVisible());await page.getByRole("button",{name:"Exit trial"}).click();await page.getByRole("button",{name:"Explore mode: ON"}).click();
  await page.getByRole("button",{name:"Preview chapter quiz"}).click();
  for(const [i,q] of SPRINT_CHECKPOINT_PREVIEW.entries()){await page.locator('input[name="sprint-answer"][value="'+q.correct+'"]').check();await page.locator('input[name="sprint-reason"][value="'+q.reason+'"]').check();await page.getByRole("button",{name:"C4",exact:true}).click();await page.getByRole("button",{name:i===5?"Submit quiz":"Next question →"}).click();}
  assert.match(await page.locator(".sprint-feedback").textContent(),/Passed · 12 \/ 12/);await page.getByRole("button",{name:"Return to Today",exact:true}).click();assert.equal(await page.locator("#event-count").textContent(),initialCount);assert.equal(await page.locator('progress[aria-label="Released chapter progress"]').getAttribute("value"),"0");

  // New sequence: fresh device, exact interruption recovery, feedback, applied code, cumulative challenge.
  await go(page,"today");
  await page.getByRole("button",{name:"Start next lesson"}).click();
  assert.ok(await page.getByRole("heading",{name:"From problem to computation"}).isVisible());
  assert.ok(await page.locator(".visual-world-svg").first().isVisible());
  assert.ok(await page.getByText("HUMAN REQUEST",{exact:true}).isVisible());
  assert.ok(await page.getByRole("button",{name:"See how it works"}).isDisabled());
  await page.locator(".chapter-path summary").click();
  assert.ok(await page.getByText("2 · The instructions",{exact:true}).isVisible());
  await page.locator(".chapter-path summary").click();
  await page.getByRole("button",{name:"Increase Morning"}).click();
  await page.getByRole("button",{name:"2. Run the rule"}).click();
  assert.match(await page.locator(".vw-canvas").textContent(),/14 records/);
  assert.match(await page.locator(".chapter-result").textContent(),/Goal met/);
  await page.getByRole("button",{name:"Average",exact:true}).click();
  await page.getByRole("button",{name:"2. Run the rule"}).click();
  assert.match(await page.locator(".vw-canvas").textContent(),/7 \/ batch/);
  assert.ok(await page.locator(".chapter-result.chapter-wrong").isVisible());
  assert.ok(await page.getByRole("button",{name:"See how it works"}).isDisabled());
  await page.getByRole("button",{name:"Reset inputs"}).click();
  await page.getByRole("button",{name:"2. Run the rule"}).click();
  assert.ok(await page.locator(".chapter-result.chapter-ok").isVisible());
  await page.reload();await page.waitForFunction(()=>document.querySelector(".chapter-result")?.textContent.includes("Goal met"));
  await page.locator(".vw-deeper summary").first().click();
  for(let i=0;i<12;i++)await page.getByRole("button",{name:"CPU step →",exact:true}).click();
  assert.ok((await page.locator(".vw-deeper").first().textContent()).includes("Execute · OUT"));
  assert.match(await page.locator(".vw-deeper svg").getAttribute("aria-label"),/output 13/);
  await page.getByRole("button",{name:"← CPU step",exact:true}).click();
  assert.match(await page.locator(".vw-deeper svg").getAttribute("aria-label"),/output empty/);
  await page.locator(".vw-deeper summary").first().click();
  // Direct stage navigation permits inspection without awarding completion.
  await page.getByRole("navigation",{name:"Lesson stages"}).getByRole("button",{name:"Explain",exact:true}).click();
  await page.locator("#sprint-build-code").fill("13");await page.getByRole("button",{name:"Check my solution"}).click();
  assert.ok(await page.getByRole("button",{name:"Finish this stop"}).isDisabled());
  await page.getByRole("navigation",{name:"Lesson stages"}).getByRole("button",{name:"Discover",exact:true}).click();
  await page.getByRole("button",{name:"See how it works"}).click();await noOverflow(page,width,"trace");
  await page.getByRole("button",{name:"Next trace frame",exact:true}).click();
  assert.equal(await page.locator("#vw-trace-position").inputValue(),"1");
  await page.getByRole("button",{name:"Previous trace frame",exact:true}).click();
  assert.equal(await page.locator("#vw-trace-position").inputValue(),"0");
  await page.locator("#vw-trace-position").fill("2");assert.match(await page.locator("#sprint-content").textContent(),/3 \/ 3 · Output/);
  await page.getByRole("button",{name:"Reset trace",exact:true}).click();assert.equal(await page.locator("#vw-trace-position").inputValue(),"0");
  await page.locator(".vw-player").getByLabel("Playback speed").selectOption("2");await page.getByRole("button",{name:"Play trace",exact:true}).click();
  await page.waitForFunction(()=>document.querySelector("#vw-trace-position")?.value==="1");
  await page.getByRole("button",{name:"Pause trace",exact:true}).click();
  await page.getByRole("navigation",{name:"Lesson stages"}).getByRole("button",{name:"Explain",exact:true}).click();assert.equal(await page.locator("#sprint-build-code").inputValue(),"13");
  await page.getByRole("navigation",{name:"Lesson stages"}).getByRole("button",{name:"Trace",exact:true}).click();assert.equal(await page.locator("#vw-trace-position").inputValue(),"1");
  await page.reload();
  await page.waitForFunction(()=>document.getElementById("sprint-content").textContent.includes("2 / 3 · Process"));
  // Persistent top and contextual outline, including scroll navigation on narrow screens.
  assert.ok(await page.locator("#sprint-outline").isVisible());
  const outlineLabels=await page.locator("#sprint-outline-links button").allTextContents();
  assert.deepEqual(outlineLabels,["Lesson overview","Interactive visual","Peek inside a computer · CPU, memory and instructions","Why it breaks"]);
  assert.equal(await page.locator("#sprint-outline-links").getByRole("button",{name:"Change the inputs",exact:true}).count(),0);
  assert.ok(await page.locator(".vw-controls-panel").isVisible());assert.ok(await page.locator(".vw-player").isVisible());
  if(!await page.locator("#sprint-outline-details").evaluate(e=>e.open))await page.locator("#sprint-outline-details summary").click();
  await page.locator("#sprint-outline-links").getByRole("button",{name:"Why it breaks",exact:true}).click();
  assert.ok(await page.locator(".vw-deeper").last().evaluate(e=>e.open));
  await page.waitForFunction(()=>document.querySelectorAll(".sprint-outline-link[aria-current=location]").length===1);
  assert.ok(Math.abs((await page.locator("#classroom-top").boundingBox()).y)<2);
  if(width>=1100){const side=await page.locator("#sprint-sidebar").boundingBox(),top=await page.locator("#classroom-top").boundingBox();assert.ok(side.y>=top.height-2&&side.y<top.height+4);}
  await page.getByRole("button",{name:"Park a thought",exact:true}).click();
  assert.match(await page.locator("#sprint-park-context").textContent(),/From problem to computation · Trace · Frame 2/);
  await page.locator("#sprint-thought").fill("Synthetic trace question");await page.locator("#sprint-park-save").click();
  await page.locator("#sprint-current-notes").click();
  const note=page.locator(".sprint-journal-row").filter({hasText:"Synthetic trace question"});
  assert.ok(await note.isVisible());await note.getByRole("button",{name:"Revisit topic"}).click();
  assert.ok(await page.getByText("EXPLORE MODE · trial only",{exact:true}).isVisible());
  assert.equal(await page.locator("#vw-trace-position").inputValue(),"1");
  await page.getByRole("button",{name:"Exit trial"}).click();await page.getByRole("button",{name:"Resume where I stopped"}).click();
  assert.equal(await page.locator("#vw-trace-position").inputValue(),"1");
  await page.getByRole("button",{name:"Previous frame"}).click();assert.ok((await page.locator("#sprint-content").textContent()).includes("1 / 3"));
  await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Practice →"}).click();
  await page.locator('input[name="sprint-answer"][value="0"]').check();
  await page.locator('input[name="sprint-reason"][value="0"]').check();
  await page.getByRole("button",{name:"C2",exact:true}).click();
  await page.reload();await page.waitForFunction(()=>document.querySelector('input[name="sprint-answer"][value="0"]')?.checked);
  await page.getByRole("button",{name:"Check answer",exact:true}).click();await page.locator(".sprint-feedback").waitFor();
  assert.ok((await page.locator(".sprint-feedback").textContent()).includes("Incorrect"));
  assert.ok((await page.locator(".sprint-feedback").textContent()).includes("Revision scheduled"));
  await page.getByRole("button",{name:"Next drill"}).click();
  for(let j=1;j<3;j++){await page.locator('input[name="sprint-answer"][value="0"]').check();await page.locator('input[name="sprint-reason"][value="0"]').check();await page.getByRole("button",{name:"C3",exact:true}).click();await page.getByRole("button",{name:"Check answer",exact:true}).click();await page.locator(".sprint-feedback").waitFor();await page.getByRole("button",{name:j===1?"Next drill":"Explain and apply"}).click();}
  await page.locator("#sprint-build-code").fill("11");await page.getByRole("button",{name:"Check my solution"}).click();assert.ok(await page.getByRole("button",{name:"Finish this stop"}).isDisabled());
  await page.locator("#sprint-build-code").fill("13");await page.getByRole("button",{name:"Check my solution"}).click();assert.ok(await page.getByRole("button",{name:"Finish this stop"}).isEnabled());
  await page.locator("#sprint-journal-entry").fill("Synthetic: define inputs, rule and output.");
  await page.getByRole("button",{name:"Finish this stop"}).click();await page.waitForFunction(()=>document.getElementById("sprint-today-content").textContent.includes("How a program follows instructions"));
  await page.getByRole("button",{name:"Try today's challenge"}).click();assert.ok((await page.locator("#sprint-content").textContent()).includes("From problem to computation"));
  await page.getByRole("button",{name:"Pause & return"}).click();await page.getByRole("button",{name:"Resume where I stopped"}).click();assert.ok((await page.locator("#sprint-content").textContent()).includes("DAILY BRAIN BOOSTER"));
  await page.getByRole("button",{name:"Park a thought",exact:true}).click();await page.locator("#sprint-thought").fill("Synthetic idea");await page.locator("#sprint-park-save").click();
  await page.getByRole("button",{name:"Journal",exact:true}).click();assert.ok((await page.locator("#sprint-journal-list").textContent()).includes("Synthetic idea"));
  const dlPromise=page.waitForEvent("download");await page.locator("#sprint-review-export").click();const dl=await dlPromise;const report=JSON.parse(await readFile(await dl.path(),"utf8"));assert.equal(report.format,"learning-mentor-review-v1");assert.ok(report.completed.includes("computation-01"));assert.ok(report.attempts.length>=3);assert.ok(report.journal.some(j=>j.body==="Synthetic trace question"&&j.stop==="computation-01"&&j.context.trace===1));assert.ok(report.journal.some(j=>j.body==="Synthetic idea"&&j.context.mode==="booster"));assert.ok(!Object.hasOwn(report,"recoveryCode"));await page.locator('[data-close="sprint-journal-dialog"]').click();
  await noOverflow(page,width,"sprint");
  if(width===390){
   // Actual hosted-style PWA: new lesson events save offline and merge into a fresh device.
   await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
   await page.waitForFunction(()=>document.getElementById("sync-status").textContent.startsWith("Synced"));
   const before=syncRevision;
   await context.setOffline(true);
   for(const [title,code] of [["How a program follows instructions","print(9 + 4)\nprint(4)"],["Numbers, text and representation","print(int('7') + int('6'))"]]){
    if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
    await page.getByRole("button",{name:new RegExp(title)}).click();
    if(title.startsWith("Numbers")){
      await page.getByRole("button",{name:"Text",exact:true}).click();assert.match(await page.locator(".vw-canvas").textContent(),/'85'/);
      await page.locator(".vw-deeper summary").first().click();
      await page.getByRole("button",{name:"Bit 1: 0",exact:true}).click();
      assert.match(await page.locator(".vw-deeper").first().textContent(),/Unsigned byte: 9/);
      await page.reload();await page.waitForFunction(()=>document.querySelector(".vw-deeper")?.textContent.includes("Unsigned byte: 9"));
      await page.locator(".vw-deeper summary").first().click();
    }else{await page.getByRole("button",{name:"Increase Morning"}).click();assert.match(await page.locator(".vw-canvas svg").getAttribute("aria-label"),/14, 5/);}
    await page.getByRole("button",{name:"See how it works"}).click();
    await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Practice →"}).click();
    for(let j=0;j<3;j++){await page.locator('input[name="sprint-answer"][value="0"]').check();await page.locator('input[name="sprint-reason"][value="0"]').check();await page.getByRole("button",{name:"C3",exact:true}).click();await page.getByRole("button",{name:"Check answer",exact:true}).click();await page.locator(".sprint-feedback").waitFor();await page.getByRole("button",{name:j<2?"Next drill":"Explain and apply"}).click();}
    await page.locator("#sprint-build-code").fill(code);await page.getByRole("button",{name:"Check my solution"}).click();assert.ok(await page.getByRole("button",{name:"Finish this stop"}).isEnabled());
    await page.getByRole("button",{name:"Finish this stop"}).click();await page.waitForFunction(()=>!document.getElementById("today").hidden);
   }
   assert.equal(syncRevision,before);
   assert.ok((await page.locator("#sprint-today-content").textContent()).includes("3 / 67 available stops completed"));
   assert.equal(await page.locator('progress[aria-label="Released chapter progress"]').getAttribute("value"),"75");
   await page.getByRole("button",{name:"Start chapter quiz"}).click();
   for(const [i,q] of SPRINT_CHECKPOINT.entries()){await page.locator('input[name="sprint-answer"][value="'+((q.correct+1)%q.choices.length)+'"]').check();await page.locator('input[name="sprint-reason"][value="'+q.reason+'"]').check();await page.getByRole("button",{name:"C3",exact:true}).click();await page.getByRole("button",{name:i===5?"Submit quiz":"Next question →"}).click();}
   await page.waitForFunction(()=>document.querySelector(".sprint-feedback")?.textContent.includes("Not passed yet · 6 / 12"));
   await page.getByRole("button",{name:"Return to Today",exact:true}).click();assert.equal(await page.locator('progress[aria-label="Released chapter progress"]').getAttribute("value"),"75");
   await page.getByRole("button",{name:"Retake chapter quiz"}).click();
   for(const [i,q] of SPRINT_CHECKPOINT.entries()){await page.locator('input[name="sprint-answer"][value="'+q.correct+'"]').check();await page.locator('input[name="sprint-reason"][value="'+q.reason+'"]').check();await page.getByRole("button",{name:"C4",exact:true}).click();
    if(i===2){await page.reload();await page.waitForFunction(correct=>document.querySelector('input[name="sprint-answer"][value="'+correct+'"]')?.checked,q.correct);}
    await page.getByRole("button",{name:i===5?"Submit quiz":"Next question →"}).click();}
   await page.waitForFunction(()=>document.querySelector(".sprint-feedback")?.textContent.includes("Passed · 12 / 12"));await page.getByRole("button",{name:"Return to Today",exact:true}).click();assert.equal(await page.locator('progress[aria-label="Released chapter progress"]').getAttribute("value"),"100");
   // Complete a new foundation stop offline, including its actual guided code gap.
   if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
   await page.getByRole("button",{name:/Names and variables/}).click();
   await page.getByRole("button",{name:"See how it works"}).click();await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Practice →"}).click();
   for(const [i,q] of SPRINT_QUESTIONS.filter(q=>q.topic==="variables-04"&&q.level===1).entries()){await page.locator('input[name="sprint-answer"][value="'+q.correct+'"]').check();await page.locator('input[name="sprint-reason"][value="'+q.reason+'"]').check();await page.getByRole("button",{name:"C4",exact:true}).click();await page.getByRole("button",{name:"Check answer",exact:true}).click();await page.locator(".sprint-feedback").waitFor();await page.getByRole("button",{name:i===2?"Explain and apply":"Next drill"}).click();}
   await page.locator("#sprint-build-code").fill("count = count + 3");await page.getByRole("button",{name:"Check my solution"}).click();assert.ok(await page.getByRole("button",{name:"Finish this stop"}).isEnabled());
   await page.getByRole("button",{name:"Finish this stop"}).click();await page.waitForFunction(()=>!document.getElementById("today").hidden);assert.ok((await page.locator("#sprint-today-content").textContent()).includes("Operators and data types"));
   assert.equal(await page.locator('progress[aria-label="Month 1 foundation progress"]').getAttribute("value"),"29");
   for(const u of FOUNDATION_UNITS.slice(1)){
    await page.getByRole("button",{name:"Continue course",exact:true}).click();assert.ok(await page.getByRole("heading",{name:u.title,exact:true}).isVisible());
    await page.getByRole("button",{name:"See how it works"}).click();await page.locator("#foundation-input").fill("6");await page.getByRole("button",{name:"Next frame"}).click();await page.getByRole("button",{name:"Next frame"}).click();
    assert.ok(await page.locator(".vw-canvas svg").isVisible());await noOverflow(page,width,u.id);
    await page.getByRole("button",{name:"Practice →"}).click();
    for(const [i,q] of SPRINT_QUESTIONS.filter(q=>q.topic===u.id&&q.level===1).entries()){await page.locator('input[name="sprint-answer"][value="'+q.correct+'"]').check();await page.locator('input[name="sprint-reason"][value="'+q.reason+'"]').check();await page.getByRole("button",{name:"C4",exact:true}).click();await page.getByRole("button",{name:"Check answer",exact:true}).click();await page.locator(".sprint-feedback").waitFor();await page.getByRole("button",{name:i===2?"Explain and apply":"Next drill"}).click();}
    await page.locator("#sprint-build-code").fill(u.task.reference);await page.getByRole("button",{name:"Check my solution"}).click();assert.ok(await page.getByRole("button",{name:"Finish this stop"}).isEnabled());await page.getByRole("button",{name:"Finish this stop"}).click();await page.waitForFunction(()=>!document.getElementById("today").hidden);
   }
   assert.equal(await page.locator('progress[aria-label="Month 1 foundation progress"]').getAttribute("value"),"93");
   await page.getByRole("button",{name:"Start Month 1 quiz"}).click();
   for(const [i,q] of FOUNDATION_CHECKPOINT.entries()){await page.locator('input[name="sprint-answer"][value="'+q.correct+'"]').check();await page.locator('input[name="sprint-reason"][value="'+q.reason+'"]').check();await page.getByRole("button",{name:"C4",exact:true}).click();await page.getByRole("button",{name:i===FOUNDATION_CHECKPOINT.length-1?"Submit quiz":"Next question →"}).click();}
   await page.waitForFunction(()=>document.querySelector(".sprint-feedback")?.textContent.includes("Passed · 26 / 26"));await page.getByRole("button",{name:"Return to Today",exact:true}).click();assert.equal(await page.locator('progress[aria-label="Month 1 foundation progress"]').getAttribute("value"),"100");
   await page.getByRole("button",{name:"Coding Challenges",exact:true}).click();await page.getByRole("button",{name:/Shift total Available/}).click();
   await page.locator("#coding-source").fill("return morning + evening");await page.locator("#coding-reason").fill("Add both counts. Constant arithmetic operations.");
   const download=page.waitForEvent("download");await page.getByRole("button",{name:"Download Python tests"}).click();const script=await download;const python=await readFile(await script.path(),"utf8");assert.match(python,/def solve\(morning, evening\)/);assert.match(python,/return morning \+ evening/);
   await page.locator("#coding-passed").selectOption("3");await page.getByRole("button",{name:"Save local result"}).click();await page.getByText("Saved locally as self-reported evidence for mentor review.",{exact:true}).waitFor();await page.locator('[data-close="coding-challenge-dialog"]').click();
   await context.setOffline(false);await page.waitForFunction(()=>document.getElementById("sync-status").textContent.startsWith("Synced"));
   assert.ok(syncRevision>before);
   const linked=await browser.newContext({viewport:{width:390,height:800}});
   try{const p=await linked.newPage();await p.goto(url+"/");await p.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));await go(p,"data");await p.locator("#sync-code").fill("a1".repeat(32));await p.locator("#sync-connect").click();await p.waitForFunction(()=>document.getElementById("sync-status").textContent.startsWith("Synced"));await go(p,"today");assert.ok((await p.locator("#sprint-today-content").textContent()).includes("Complexity and growth"));assert.equal(await p.locator('progress[aria-label="Released chapter progress"]').getAttribute("value"),"100");assert.equal(await p.locator('progress[aria-label="Month 1 foundation progress"]').getAttribute("value"),"100");await p.getByRole("button",{name:"Journal",exact:true}).click();assert.ok((await p.locator("#sprint-journal-list").textContent()).includes("Synthetic idea"));}finally{await linked.close();}
  }
  assert.deepEqual(errors,[]);await context.close();console.log("Chromium smoke passed at "+width+"px");
 }
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
