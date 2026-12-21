import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch();const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 async function lesson(weekNo,title){
 if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
 const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
 const week=page.locator('#sprint-map details[data-map-key="w'+weekNo+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
 await week.getByRole("button",{name:title}).click();
 }
 await lesson(2,/Operators and data types/);
 for(let i=0;i<4;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();
 await page.getByRole("button",{name:"Explore the floor on an interactive number line"}).click();
 const number=page.frameLocator('iframe[title="Interactive JSXGraph floor-division number line"]');await number.locator('body[data-ready="true"]').waitFor();
 const nFrame=page.frames().find(f=>f.url().endsWith("/number-line.html"));assert.ok(nFrame);
 assert.deepEqual(await nFrame.evaluate(()=>window.proof()),{credit:-5,floor:-8,remainder:3});
 await number.getByLabel("Signed credit").fill("7");assert.deepEqual(await nFrame.evaluate(()=>window.proof()),{credit:7,floor:4,remainder:3});assert.match(await number.locator("#result").textContent(),/7 \/\/ 4 = 1/);
 await page.getByRole("button",{name:"Exit trial"}).click();await lesson(3,/References, mutation and copying/);
 await page.getByRole("button",{name:"Explore a live alias/copy object graph"}).click();
 const graph=page.frameLocator('iframe[title="Interactive Cytoscape receipt reference graph"]');await graph.locator('body[data-ready="true"]').waitFor();
 const gFrame=page.frames().find(f=>f.url().endsWith("/references.html"));assert.ok(gFrame);
 assert.deepEqual((await gFrame.evaluate(()=>window.proof())).edges,[["raw","a"],["work","a"]]);
 await graph.getByRole("button",{name:"Append $9"}).click();assert.deepEqual((await gFrame.evaluate(()=>window.proof())).state.a,[5,4,9]);
 await graph.getByRole("button",{name:"Use copy"}).click();await graph.getByRole("button",{name:"Append $9"}).click();const proof=await gFrame.evaluate(()=>window.proof());assert.deepEqual(proof.edges,[["raw","a"],["work","b"]]);assert.deepEqual(proof.state.a,[5,4]);assert.deepEqual(proof.state.b,[5,4,9]);
 assert.deepEqual(errors,[]);console.log("PASS: actual JSXGraph coordinates and Cytoscape edges, changed inputs, alias/copy counterexample, sandboxed M1 review");
}finally{if(browser)await browser.close();server.kill();}
