import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data");const url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url,String(data));
 browser=await chromium.launch();
 const context=await browser.newContext({viewport:{width:390,height:844}});
 async function open(page,fromLesson=false){
  await page.goto(url);
  await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
  if(fromLesson){
   if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
   const month=page.locator('#sprint-map details[data-map-key="m0"]');
   if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
   const week=page.locator('#sprint-map details[data-map-key="w4"]');
   if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
   await week.getByRole("button",{name:/Functions, scope and return/}).click();
   await page.getByRole("button",{name:"See how it works →"}).click();
   await page.getByRole("button",{name:"Next trace frame"}).click();
   await page.getByRole("button",{name:"Next trace frame"}).click();
   assert.match(await page.locator("#local-function-output").textContent(),/10/);
   await page.getByRole("button",{name:"Print only"}).click();
   assert.match(await page.locator("#local-function-output").textContent(),/10 then None/);
   await page.getByRole("button",{name:"Previous trace frame"}).click();
   assert.match(await page.locator("#local-function-output").textContent(),/Not displayed yet/);
   await page.getByRole("button",{name:"Open coding transfer · Clamp a value"}).click();
  }else{
  await page.getByRole("button",{name:"Coding Challenges",exact:true}).click();
  const easy=page.locator("#coding-challenge-content details").nth(1);
  if(!(await easy.evaluate(e=>e.open)))await easy.locator("summary").click();
  await page.getByRole("button",{name:/Clamp a value/}).click();
  }
  assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);
 }
 async function run(page,source,expected){
  await page.locator("#coding-source").fill(source);
  await page.getByRole("button",{name:"Run visible tests"}).click();
  await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
  assert.match(await page.locator("#local-python-output").textContent(),expected);
 }
 const page=await context.newPage();page.on("pageerror",e=>console.log("pageerror:",e.message));await open(page,true);
 await page.getByRole("button",{name:"Prepare local Python"}).click();
 await page.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python ready"),{},{timeout:90000});
 await run(page,"return -1",/Passed 0\/3 visible tests/);
 await run(page,"return max(low, min(x, high))",/Passed 3\/3 visible tests/);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.close();await context.setOffline(true);
 const offline=await context.newPage();await open(offline);
 await offline.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python ready"),{},{timeout:45000});
 await run(offline,"return max(low, min(x, high))",/Passed 3\/3 visible tests/);
 assert.equal(await offline.locator("#coding-passed").count(),0,"Trial must not allow saving a score");
 console.log("PASS: connected function-call trace, return vs print, rewind, lesson-to-challenge transfer, genuine integrated Python visible tests, incorrect/correct solution feedback, offline cold reload, non-recording trial");
 await context.close();
}finally{if(browser)await browser.close();server.kill();}
