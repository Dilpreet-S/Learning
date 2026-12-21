import assert from "node:assert/strict";import {spawn} from "node:child_process";import {once} from "node:events";import {mkdir} from "node:fs/promises";import {chromium} from "playwright";import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const evidence=process.env.CP020_EVIDENCE_DIR;if(evidence)await mkdir(evidence,{recursive:true});
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CP020_CHROMIUM?{executablePath:process.env.CP020_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-zygote"]}:{});
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const close=()=>page.locator('[data-close="coding-challenge-dialog"]').click();
 const open=async(id)=>{await page.locator("#m1-project-concept").selectOption(id);await page.getByRole("button",{name:"Continue my checkout project",exact:true}).click();};
 const editor=page.locator("#project-workspace-source"),status=page.locator("#project-workspace-status");
 const versions=()=>page.evaluate(()=>new Promise((resolve,reject)=>{const db=indexedDB.open("learning-classroom",1);db.onerror=()=>reject(db.error);db.onsuccess=()=>{const req=db.result.transaction("state","readonly").objectStore("state").get("learning-state-v1");req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve((req.result?.events??[]).map(e=>{try{return {...JSON.parse(e.text),id:e.id,provenance:e.provenance};}catch{return null;}}).filter(e=>e?.format==="learning-project-version-v1"));};}));
 const save=async()=>{await page.getByRole("button",{name:"Save project version",exact:true}).click();await page.getByText("Version saved in the private learning vault. Previous versions retained.",{exact:true}).waitFor();};
 await page.goto(url);await ready();await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.getByRole("button",{name:"Start next lesson",exact:true}).click();await page.getByRole("button",{name:"Trace",exact:true}).click();
 await open("computation-01.goal");assert.equal(await editor.inputValue(),"");await editor.fill("print(425)");await save();
 let v=await versions();assert.equal(v.length,1);assert.equal(v[0].source,"print(425)");assert.equal(v[0].parent,null);const first=v[0].id;
 await close();await open("computation-01.contract");assert.equal(await editor.inputValue(),"print(425)");await editor.fill("print(0)");await save();v=await versions();assert.equal(v.length,2);assert.equal(v.find(x=>x.source==="print(0)").parent,first);
 await editor.fill("print(175)");
 await page.getByText("Versions and recovery",{exact:true}).click();await page.locator("#project-version-choice").selectOption(first);await page.getByRole("button",{name:"Carry selected version into this draft",exact:true}).click();
 await page.getByText("Selected version copied into this draft. All earlier versions remain.",{exact:true}).waitFor();assert.equal(await editor.inputValue(),"print(425)");v=await versions();assert.equal(v.length,3);assert.ok(v.some(x=>x.source==="print(175)"));
 await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"));assert.equal((await page.locator("#local-python-output").textContent()).trim(),"425");
 if(evidence){await status.scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/project-versions.png",animations:"disabled"});}
 await close();await context.setOffline(true);await page.reload();await ready();await page.locator("#m1-project").waitFor();await open("computation-01.contract");assert.equal(await editor.inputValue(),"print(425)");assert.equal((await versions()).length,3);
 const recursion="def f(n):\n    if n == 0: return 1\n    return n * f(n-1)\nprint(f(3))";
 await editor.fill(recursion);await page.getByRole("button",{name:"Replay my script in Python",exact:true}).click();
 await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.locator("#debug-trace-event").waitFor({timeout:45000});
 const event=page.locator("#debug-trace-event"),stack=page.locator("#debug-trace-stack");let found=false;
 for(let i=0;i<35;i++){if((await event.textContent()).includes("stack depth 4")){found=true;assert.match(await stack.textContent(),/f · line/);assert.match(await stack.textContent(),/n = 3/);assert.match(await stack.textContent(),/n = 0/);break;}const next=page.getByRole("button",{name:"Next event",exact:true});if(!(await next.isEnabled()))break;await next.click();}
 assert.ok(found,"actual recursive stack never reached depth 4");assert.equal((await page.locator("#local-python-output").textContent()).trim(),"6");if(evidence){await stack.scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/actual-call-stack.png",animations:"disabled"});}
 await page.getByText("Edit source and rerun",{exact:true}).click();await page.locator("#debug-trace-source").fill("print(999)");await page.getByRole("button",{name:"Return to my project draft",exact:true}).click();assert.equal(await editor.inputValue(),"print(999)");await close();await context.setOffline(false);
 // Explore is isolated from all private drafts and cannot save versions.
 if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
 await page.getByRole("button",{name:"Explore mode: OFF",exact:true}).click();
 const week=page.locator('#sprint-map details[data-map-key="w1"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();await week.getByRole("button",{name:/From problem to computation/}).click();await page.getByRole("button",{name:"Trace",exact:true}).click();
 await open("computation-01.contract");assert.equal(await editor.inputValue(),"");assert.ok(await page.getByRole("button",{name:"Save project version",exact:true}).isDisabled());await editor.fill("print(888)");await close();assert.equal((await versions()).length,3);
 assert.ok((await versions()).every(x=>x.provenance==="self-reported"));
 assert.deepEqual(errors,[]);console.log("PASS CP020: saved version ancestry and recovery, offline draft, actual recursive call stack, edited replay return, no trial persistence.");
}finally{await browser?.close();server.kill();}
