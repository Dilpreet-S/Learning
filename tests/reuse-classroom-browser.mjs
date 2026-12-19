import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data");const url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 async function topic(month,week,title){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const m=page.locator('#sprint-map details[data-map-key="m'+month+'"]');if(!(await m.evaluate(e=>e.open)))await m.locator(":scope > summary").click();
  const w=page.locator('#sprint-map details[data-map-key="w'+week+'"]');if(!(await w.evaluate(e=>e.open)))await w.locator(":scope > summary").click();
  await w.getByRole("button",{name:title}).click();
 }
 await topic(0,1,/Numbers, text and representation/);
 for(let i=0;i<4;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();
 assert.match(await page.locator(".representation-scene").textContent(),/Counting and carrying/);
 await page.getByText("Watch: why 0011 becomes 0100",{exact:true}).click();
 const video=page.locator("video");await video.evaluate(v=>{v.preload="metadata";v.load();});
 await page.waitForFunction(()=>document.querySelector("video").readyState>=1);
 assert.ok(await video.evaluate(v=>v.duration>10&&v.videoWidth===1280));
 assert.match(await page.locator(".representation-scene").textContent(),/Text equivalent/);
 await page.getByRole("button",{name:"Exit trial"}).click();
 await topic(2,12,/Loss and gradients/);
 await page.getByRole("button",{name:"Open interactive slope experiment",exact:true}).click();
 const iframe=page.locator('iframe[title="Interactive slope and tangent experiment"]');assert.equal(await iframe.getAttribute("sandbox"),"allow-scripts");
 const frame=page.frameLocator('iframe[title="Interactive slope and tangent experiment"]');
 await frame.locator('body[data-ready="true"]').waitFor();
 await frame.locator("#h").fill("0.25");
 assert.match(await frame.locator("#numbers").textContent(),/Secant slope: 2.25/);
 await page.getByRole("button",{name:"Close interactive slope experiment",exact:true}).click();
 assert.equal(await iframe.count(),0);
 await page.getByRole("button",{name:"Exit trial"}).click();
 await topic(2,10,/Graph algorithms/);
 await page.getByRole("button",{name:"Open weighted graph experiment",exact:true}).click();
 const graph=page.frameLocator('iframe[title="Weighted graph shortest path experiment"]');
 await graph.locator('body[data-ready="true"]').waitFor();
 assert.match(await graph.locator("#result").textContent(),/A → C → D \| Total cost: 4/);
 await graph.locator("#weight").fill("8");
 assert.match(await graph.locator("#result").textContent(),/A → B → D \| Total cost: 6/);
 await graph.locator("#weight").fill("0");
 assert.match(await graph.locator("#result").textContent(),/A → C → D \| Total cost: 3/);
 await page.getByRole("button",{name:"Close weighted graph experiment",exact:true}).click();
 await page.getByRole("button",{name:"Exit trial"}).click();
 await topic(0,4,/Functions, scope and return/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();
 await page.getByRole("button",{name:"Next →",exact:true}).click();
 assert.match(await page.locator(".representation-scene").textContent(),/Return is not print/);
 async function observed(expected){
  await page.getByRole("button",{name:"Observe real Python trace",exact:true}).click();
  if(await page.getByRole("button",{name:"Prepare local Python"}).isEnabled())await page.getByRole("button",{name:"Prepare local Python"}).click();
  await page.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python ready"),{},{timeout:90000});
  await page.getByRole("button",{name:"Run Python",exact:true}).click();
  await page.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});
  const output=await page.locator("#local-python-output").textContent();
  assert.match(output,/OBSERVED CPYTHON EVENTS/);
  assert.match(output,/CALL \| add_fee/);
  assert.match(output,expected);
  await page.locator('[data-close="coding-challenge-dialog"]').click();
 }
 await observed(/RETURN \| add_fee .* -> 7/);
 await page.getByRole("button",{name:"Print only",exact:true}).click();
 await observed(/RETURN \| add_fee .* -> None/);
 assert.deepEqual(errors,[]);
 console.log("PASS: actual pinned Pyodide call and return events from function lesson, including None for print-only.");
 console.log("PASS: original Manim clip loads inside representation lesson; sandboxed real JSXGraph loads on demand inside loss lesson, numeric input updates, no page exceptions.");
}finally{if(browser)await browser.close();server.kill();}
