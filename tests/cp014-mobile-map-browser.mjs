// Actual learner entry paths; no private records, no production deployment.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce"}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const side=page.locator("#sprint-sidebar"),toggle=page.locator("#sprint-map-toggle"),mobile=width<=760;
  if(await side.evaluate(e=>e.hidden))await toggle.click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!await month.evaluate(e=>e.open))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w3"]');if(!await week.evaluate(e=>e.open))await week.locator(":scope > summary").click();
  const before=await page.locator("#event-count").textContent();
  await week.getByRole("button",{name:/Loops and accumulation/}).click();
  assert.equal(await side.evaluate(e=>e.hidden),mobile);
  assert.equal(await toggle.getAttribute("aria-expanded"),String(!mobile));
  assert.ok(await page.getByText("EXPLORE MODE · trial only",{exact:true}).isVisible());
  const first=page.locator(".representation-scene .vw-canvas");
  if(mobile){
   assert.ok((await first.boundingBox()).y<844,"Visual must reach first viewport without opening the map.");
   assert.ok((await page.locator(".checkout-story-controls").boundingBox()).y>(await first.boundingBox()).y,"Controls remain adjacent, after visual on mobile.");
  }
  await page.locator("#bridge-count").selectOption("0");await page.getByRole("button",{name:"Check index",exact:true}).click();
  assert.match(await page.locator("#bridge-result").textContent(),/IndexError.*empty list/);
  await page.getByRole("button",{name:"Exit trial"}).click();
  assert.equal(await page.locator("#event-count").textContent(),before);
  assert.equal(await side.evaluate(e=>e.hidden),false,"Restore the browsing map when leaving a preview");
  assert.equal(await week.evaluate(e=>e.open),true);
  await page.getByRole("button",{name:"Start next lesson",exact:true}).click();
  assert.equal(await side.evaluate(e=>e.hidden),mobile);
  const head=page.locator(".sprint-lesson-head");
  assert.match(await head.textContent(),/From problem to computation/);
  if(mobile)assert.ok((await page.locator(".m1-checkout-opening .vw-canvas").first().boundingBox()).y<844,"Opening visual must be in first viewport");
  await page.getByRole("button",{name:"Average price",exact:true}).click();await page.getByRole("button",{name:"Calculate bill",exact:true}).click();
  assert.match(await page.locator("#checkout-output").textContent(),/Goal not met/);
  await page.getByRole("button",{name:"Total cost",exact:true}).click();await page.getByRole("button",{name:"Calculate bill",exact:true}).click();
  assert.match(await page.locator("#checkout-output").textContent(),/Goal met.*425 cents/);
  await page.reload();await page.waitForFunction(()=>document.querySelector("#checkout-output")?.textContent.includes("425 cents"));
  assert.equal(await side.evaluate(e=>e.hidden),mobile,"Study reload preserves compact mobile orientation without losing work");
  assert.deepEqual(errors,[]);console.log("PASS",width,"map transition, first viewport visual, actual interaction, no-credit preview, study resume");await page.close();
 }
}finally{await browser?.close();server.kill();}
