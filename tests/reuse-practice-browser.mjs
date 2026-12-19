import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
import {CODING_CHALLENGES} from "../src/learning-engine/challenges.mjs";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data");const url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const allTasks=CODING_CHALLENGES;
 assert.equal(allTasks.length,57);
 const smoke=process.argv.includes("--smoke");
 const sample=new Set(["ch01","ch12","ch13","ch41","ch42","ch50","ch51",allTasks.at(-1).id]);
 const tasks=smoke?allTasks.filter(t=>sample.has(t.id)):allTasks;
 if(smoke)assert.ok(tasks.length>=7,"Expected representative practice sample");
 await page.getByRole("button",{name:"Coding Challenges",exact:true}).click();
 for(const [i,t] of tasks.entries()){
  if(i)await page.getByRole("button",{name:"← All coding challenges",exact:true}).click();
  const group=page.locator("#coding-challenge-content > details").nth(t.level-1);
  if(!(await group.evaluate(e=>e.open)))await group.locator("summary").click();
  const btn=group.locator('button[data-challenge-id="'+t.id+'"]');assert.equal(await btn.count(),1,t.id);await btn.click();
  assert.equal(await page.locator("#coding-challenge-content > h3").textContent(),t.title,t.id+" selected challenge");
  assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);
  await ensureLocalPythonReady(page);
  const run=async (source,expected)=>{
   await page.locator("#coding-source").fill(source);
   await page.getByRole("button",{name:"Run visible tests",exact:true}).click();
   await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
   assert.match(await page.locator("#local-python-output").textContent(),expected,t.id);
  };
  if(t.id==="ch12")await run("source.append(extra)\nreturn source",/Input mutated/);
  if(t.id==="ch41")await run("return []",/FAIL case 1/);
  await run(t.solution,new RegExp("Passed "+t.tests.length+"/"+t.tests.length+" visible tests"));
  assert.equal(await page.locator("#coding-passed").count(),0,"Trial cannot save score");
  console.log("PASS visible browser reference",t.id,t.title);
 }
 // Cold offline reload must reuse the verified SQLite package.
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.context().setOffline(true);
 await page.reload();
 await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 await page.getByRole("button",{name:"Coding Challenges",exact:true}).click();
 const group=page.locator("#coding-challenge-content > details").nth(2);
 if(!(await group.evaluate(e=>e.open)))await group.locator("summary").click();
 await group.locator('button[data-challenge-id="ch42"]').click();
 await ensureLocalPythonReady(page);
 const sql=tasks.find(t=>t.id==="ch42");
 await page.locator("#coding-source").fill(sql.solution);
 await page.getByRole("button",{name:"Run visible tests",exact:true}).click();
 await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
 assert.match(await page.locator("#local-python-output").textContent(),new RegExp("Passed "+sql.tests.length+"/"+sql.tests.length+" visible tests"));
 assert.deepEqual(errors,[]);
 console.log("PASS: "+tasks.length+"/"+allTasks.length+" real browser reference exercises ("+(smoke?"targeted":"full")+"); mutation detection; trial no credit; SQLite cold offline reload.");
}finally{if(browser)await browser.close();server.kill();}
