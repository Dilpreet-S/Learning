import assert from "node:assert/strict";import {spawn} from "node:child_process";import {once} from "node:events";import {mkdir} from "node:fs/promises";import {chromium} from "playwright";import {ensureLocalPythonReady} from "./local-python-ready.mjs";
const evidence=process.env.CP021_EVIDENCE_DIR;if(evidence)await mkdir(evidence,{recursive:true});
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CP021_CHROMIUM?{executablePath:process.env.CP021_CHROMIUM,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-zygote"]}:{});
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
 const ready=()=>page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const open=()=>page.getByRole("button",{name:"Continue my checkout project",exact:true}).click();
 const editor=page.locator("#project-workspace-source");const code="print(425)\n# "+"x".repeat(6000),over=code+"x".repeat(4000);
 await page.goto(url);await ready();await page.waitForFunction(()=>!!navigator.serviceWorker.controller);await page.getByRole("button",{name:"Start next lesson",exact:true}).click();await page.getByRole("button",{name:"Trace",exact:true}).click();await open();
 await editor.fill(code);assert.equal(await editor.inputValue(),code);assert.ok(await page.getByRole("button",{name:"Replay my script in Python",exact:true}).isDisabled());
 await page.getByRole("button",{name:"Save project version",exact:true}).click();await page.getByText("Version saved in the private learning vault. Previous versions retained.",{exact:true}).waitFor();
 await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.getElementById("local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});assert.equal((await page.locator("#local-python-output").textContent()).trim(),"425");
 await editor.evaluate(e=>{e.focus();e.setSelectionRange(0,10);e.dispatchEvent(new Event("select"));});const excerpt=page.getByRole("button",{name:"Replay selected excerpt (copy)",exact:true});assert.ok(await excerpt.isEnabled());await excerpt.click();assert.equal(await page.locator("#debug-trace-source").inputValue(),"print(425)");
 await ensureLocalPythonReady(page);await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.locator("#debug-trace-event").waitFor({timeout:45000});assert.equal((await page.locator("#local-python-output").textContent()).trim(),"425");
 await page.getByText("Edit source and rerun",{exact:true}).click();await page.locator("#debug-trace-source").fill("print(0)");await page.getByRole("button",{name:"Return to my project draft",exact:true}).click();assert.equal(await editor.inputValue(),code);
 await editor.fill(over);assert.equal(await editor.inputValue(),over);assert.match(await page.locator("#project-workspace-status").textContent(),/earlier draft and versions were not replaced/);await page.getByRole("button",{name:"Save project version",exact:true}).click();await page.getByText(/at most 8000 characters/).waitFor();assert.ok(await page.getByText("Versions and recovery",{exact:true}).isVisible());assert.ok(await page.getByRole("button",{name:"Download over-limit script",exact:true}).isVisible());
 if(evidence){await page.locator("#project-capacity").scrollIntoViewIfNeeded();await page.screenshot({path:evidence+"/capacity-recovery.png",animations:"disabled"});}
 await page.locator('[data-close="coding-challenge-dialog"]').click();await context.setOffline(true);await page.reload();await ready();await page.locator("#m1-project").waitFor();await open();assert.equal(await editor.inputValue(),code);assert.deepEqual(errors,[]);
 console.log("PASS CP021: 6 KB version saved and run; selected replay safe; oversized draft warned without truncation or replacing recovery.");
}finally{await browser?.close();server.kill();}
