// Run against an already prepared M1 review candidate. Browser evidence is not learner acceptance.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
const portArgs={...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"};
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:portArgs,stdio:["ignore","pipe","inherit"]});
const out=process.env.CP013_VISUAL_DIR||"/tmp/cp013-checkout-continuity";
const reg=/morning shift|afternoon shift|lab processes samples|lab counter|lab report|monitoring script|monitoring service/i;
const weeks=[1,1,1,1,2,2,2,3,3,3,4,4,4];
const report=[];let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 await mkdir(out,{recursive:true});
 browser=await chromium.launch(process.env.CP013_CHROMIUM?{executablePath:process.env.CP013_CHROMIUM,args:["--no-sandbox"]}:{});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce"}),errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  for(const [i,stop] of SPRINT_STOPS.slice(0,13).entries()){
   if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
   const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
   const week=page.locator('#sprint-map details[data-map-key="w'+weeks[i]+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
   await week.getByRole("button",{name:stop.title}).click();
   const overview=page.getByText("Chapter overview",{exact:true});if(await overview.count()) await overview.click();
   assert.doesNotMatch(await page.locator(".sprint-lesson-head").innerText(),reg,stop.id+" overview leaks old narrative");
   for(const stage of ["Discover","Trace","Explain"]){
    await page.getByRole("navigation",{name:"Lesson stages"}).getByRole("button",{name:stage,exact:true}).click();
    const observed=await page.locator(".sprint-lesson-head").innerText();
    assert.doesNotMatch(observed,reg,stop.id+" "+stage+" header");
    const figures=await page.locator(".vw-canvas svg,.representation-scene svg").filter({visible:true}).count();
    if(stage!=="Explain")assert.ok(figures>0,stop.id+" "+stage+" lacks a visible visual");
    if(stop.id==="computation-01"&&stage==="Discover"){
     await page.getByRole("button",{name:"Average price",exact:true}).click();
     await page.getByRole("button",{name:"Calculate bill",exact:true}).click();
     assert.match(await page.locator("#checkout-output").innerText(),/Goal not met.*212.5 cents/);
     await page.getByRole("button",{name:"Total cost",exact:true}).click();
     await page.getByRole("button",{name:"Calculate bill",exact:true}).click();
     assert.match(await page.locator("#checkout-output").innerText(),/Goal met.*425 cents/);
     const qty=page.getByRole("slider",{name:"Quantity for contract"});await qty.fill("0");
     assert.match(await page.locator("#checkout-contract-result").innerText(),/= 0 cents/);
     await qty.fill("3");assert.match(await page.locator("#checkout-contract-result").innerText(),/= 750 cents/);
     await page.screenshot({path:out+"/"+width+"-computation-contract-alternate.png",fullPage:true,animations:"disabled"});
    }
    if(stop.id==="execution-02"&&stage==="Discover"){
     await page.getByRole("button",{name:"Expression only",exact:true}).click();
     assert.match(await page.locator("#checkout-expression-result").innerText(),/Console: empty/);
     await page.getByRole("button",{name:"Print the value",exact:true}).click();
     assert.equal(await page.locator("#checkout-expression-result").innerText(),"Console: 5");
     for(let step=0;step<3;step++)await page.getByRole("button",{name:"Next layer",exact:true}).click();
     await page.getByRole("button",{name:"Replay layers",exact:true}).waitFor();
     await page.screenshot({path:out+"/"+width+"-execution-machine-layers.png",fullPage:true,animations:"disabled"});
    }
    await page.screenshot({path:out+"/"+width+"-"+stop.id+"-"+stage+".png",fullPage:true,animations:"disabled"});
    report.push({width,id:stop.id,stage,figures});
   }
   const exit=page.getByRole("button",{name:"Exit trial"});
   if(await exit.count())await exit.click();else await page.getByRole("button",{name:"Pause & return"}).click();
  }
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{
 await writeFile(out+"/report.json",JSON.stringify(report,null,2)).catch(()=>{});
 await browser?.close();server.kill();
}
