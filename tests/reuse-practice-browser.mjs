import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
import {CODING_CHALLENGES} from "../src/learning-engine/challenges.mjs";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data");const url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 const tasks=CODING_CHALLENGES.filter(t=>!["ch41","ch42"].includes(t.id));
 assert.equal(tasks.length,48);
 await page.getByRole("button",{name:"Coding Challenges",exact:true}).click();
 for(const [i,t] of tasks.entries()){
  if(i)await page.getByRole("button",{name:"← All coding challenges",exact:true}).click();
  const group=page.locator("#coding-challenge-content > details").nth(t.level-1);
  if(!(await group.evaluate(e=>e.open)))await group.locator("summary").click();
  const btn=group.locator("button").filter({hasText:t.title});assert.equal(await btn.count(),1,t.id);await btn.click();
  assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);
  if(i===0)await page.getByRole("button",{name:"Prepare local Python"}).click();
  await page.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python ready"),{},{timeout:90000});
  const run=async (source,expected)=>{
   await page.locator("#coding-source").fill(source);
   await page.getByRole("button",{name:"Run visible tests",exact:true}).click();
   await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
   assert.match(await page.locator("#local-python-output").textContent(),expected,t.id);
  };
  if(t.id==="ch12")await run("source.append(extra)\nreturn source",/Input mutated/);
  await run(t.solution,new RegExp("Passed "+t.tests.length+"/"+t.tests.length+" visible tests"));
  assert.equal(await page.locator("#coding-passed").count(),0,"Trial cannot save score");
  console.log("PASS visible browser reference",t.id,t.title);
 }
 await page.getByRole("button",{name:"← All coding challenges",exact:true}).click();
 const medium=page.locator("#coding-challenge-content > details").nth(2);
 if(!(await medium.evaluate(e=>e.open)))await medium.locator("summary").click();
 await medium.locator("button").filter({hasText:"SQL totals by station"}).click();
 assert.equal(await page.locator("#local-python-lab").count(),0);
 assert.match(await page.locator("#coding-challenge-content").textContent(),/SQL runtime compatibility is not yet validated/);
 assert.deepEqual(errors,[]);
 console.log("PASS: 48 real browser Python reference exercises; mutation detection; trial no credit; SQL fallback remains explicit.");
}finally{if(browser)await browser.close();server.kill();}
