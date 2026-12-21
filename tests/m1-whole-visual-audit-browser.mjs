// Audit every M1 foundation discovery scene and trace at mobile width.
// Geometry/console smoke is not educational acceptance; inspect rendered evidence separately.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
import {CHECKOUT_FOUNDATIONS} from "../src/learning-engine/checkout-foundations.mjs";
import {REPRESENTATION_SCENES} from "../src/learning-engine/representation.mjs";
import {mkdir,writeFile} from "node:fs/promises";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});let browser;
const out=process.env.M1_AUDIT_DIR||"/tmp/m1-whole-visual-audit";
const groups=[
 ["representation-03",1,/Numbers, text and representation/,REPRESENTATION_SCENES.length,4],
 ["variables-04",1,/Names and variables/],["operators-05",2,/Operators and data types/],["boolean-06",2,/Boolean logic/],["conditions-07",2,/Conditions and branching/],
 ["loops-08",3,/Loops and accumulation/],["collections-09",3,/Strings, lists and indexing/],["references-10",3,/References, mutation and copying/],
 ["functions-11",4,/Functions, scope and return/],["exceptions-12",4,/Exceptions and testing/],["modules-13",4,/Modular programs/]
];
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 await mkdir(out,{recursive:true});browser=await chromium.launch();
 const page=await browser.newPage({viewport:{width:Number(process.env.M1_AUDIT_WIDTH||390),height:844},deviceScaleFactor:1}),errors=[],reports=[];page.on("pageerror",e=>errors.push(e.message));await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 async function open(weekNo,title){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w'+weekNo+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:title}).click();
 }
 async function inspect(id,phase,i){
  const scene=page.locator(".representation-scene"),svg=scene.locator("svg").first();
  await svg.waitFor({state:"visible"});
  const report=await scene.evaluate(el=>{
   const svg=el.querySelector("svg");const box=svg.viewBox.baseVal;const sceneBox=el.getBoundingClientRect();const overflows=Array.from(el.querySelectorAll("*")).filter(x=>x instanceof HTMLElement&&x.getBoundingClientRect().width>0).flatMap(x=>{const b=x.getBoundingClientRect();return b.right>sceneBox.right+1||b.left<sceneBox.left-1?[{tag:x.tagName,cls:x.className,text:x.textContent.slice(0,70),right:Math.round(b.right-sceneBox.right)}]:[]}).slice(0,12);
   const clipped=Array.from(svg.querySelectorAll("text")).flatMap(t=>{const b=t.getBBox();return b.x<box.x-1||b.y<box.y-1||b.x+b.width>box.x+box.width+1||b.y+b.height>box.y+box.height+1?[{text:t.textContent,box:[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]}]:[];});
   return {heading:el.querySelector("h3")?.textContent,visualLabel:svg.getAttribute("aria-label"),overflow:el.scrollWidth>el.clientWidth+1,clipped,overflows,controls:el.querySelectorAll("button,input,select").length};
  });
  reports.push({id,phase,i,...report});assert.ok(report.visualLabel,id+" missing text equivalent");
  if(i===0&&phase==="discover"||report.clipped.length||report.overflow)await svg.screenshot({path:out+"/"+id+"-"+phase+"-"+i+".png",animations:"disabled"});if(report.overflow)await scene.screenshot({path:out+"/"+id+"-"+phase+"-"+i+"-full.png",animations:"disabled"});
  // Record first frame and at least one changed state for each lesson; later targeted tests cover semantic cases.
 }
 for(const [id,week,title,sceneCount,traceCount] of groups){
  const count=sceneCount??CHECKOUT_FOUNDATIONS[id].scenes.length,frames=traceCount??CHECKOUT_FOUNDATIONS[id].traceCount;
  await open(week,title);
  for(let i=0;i<count;i++){await inspect(id,"discover",i);if(i<count-1)await page.getByRole("button",{name:"Next →",exact:true}).click();}
  await page.getByRole("button",{name:"Trace →",exact:true}).click();
  for(let i=0;i<frames;i++){await inspect(id,"trace",i);if(i<frames-1)await page.getByRole("button",{name:"Next →",exact:true}).click();}
  await page.getByRole("button",{name:"Exit trial"}).click();console.log("AUDITED",id,count,frames);
 }
 await writeFile(out+"/report.json",JSON.stringify({reports,errors},null,2));assert.deepEqual(errors,[]);
 const overflow=reports.filter(x=>x.overflow||x.clipped.length);console.log("OBSERVED",reports.length,"scene/trace states; layout findings",overflow.length);if(overflow.length)console.log(JSON.stringify(overflow.map(({id,phase,i,heading,overflow,clipped,overflows})=>({id,phase,i,heading,overflow,clipped,overflows}))));assert.equal(overflow.length,0,"Resolve every default-state viewport overflow before review");
}finally{if(browser)await browser.close();server.kill();}
