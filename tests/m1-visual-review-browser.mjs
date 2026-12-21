// Run against --m1-candidate --m1-enhanced-review; public synthetic test profile.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();const context=await browser.newContext({viewport:{width:390,height:844}});
 let page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 async function showCarry(){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w1"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:/Numbers, text and representation/}).click();
  for(let i=0;i<4;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();
  assert.ok(await page.getByRole("heading",{name:"Why 0011 becomes 0100"}).isVisible());
 }
 await showCarry();assert.equal(await page.locator("video").count(),0);
 await page.getByRole("button",{name:"Load animation (save for travel)"}).click();
 await page.waitForFunction(()=>document.body.innerText.includes("Animation verified and saved for travel.")||document.querySelector("video"));
 assert.ok(await page.locator("video").count());assert.equal(await page.locator("video").getAttribute("autoplay"),null);
 const cached=await page.evaluate(async()=>{const key=(await caches.keys()).find(x=>x.startsWith("learning-visual-media-"));const c=await caches.open(key);const r=await c.match(new URL("./visuals/binary-carry.mp4",location.href));return r?(await r.arrayBuffer()).byteLength:0;});
 const expected=await page.evaluate(()=>{const script=Array.from(document.scripts).find(s=>s.textContent.includes("const M1_CARRY_CONFIG="));return JSON.parse(script.textContent.match(/const M1_CARRY_CONFIG=(\{[^;]+\});/)[1]).bytes;});assert.equal(cached,expected);
 // Offline shell reopens; the explicitly downloaded clip is available, without a live service.
 await page.getByRole("button",{name:"Exit trial"}).click();await page.close();await context.setOffline(true);page=await context.newPage();
 page.on("pageerror",e=>errors.push(e.message));await page.goto(url+"?offline-visual=1");await showCarry();await page.getByRole("button",{name:"Load animation (save for travel)"}).click();
 await page.waitForFunction(()=>!!document.querySelector("video"));assert.ok(await page.locator("video").count());assert.deepEqual(errors,[]);
 console.log("PASS: Manim clip is opt-in, exact verified bytes cached, offline reopen and load, no autoplay");
}finally{if(browser)await browser.close();server.kill();}
