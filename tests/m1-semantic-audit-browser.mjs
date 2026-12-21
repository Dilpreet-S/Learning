// Record changed-state evidence for every authored M1 discovery scene.
// This is not a quiz, mastery score or human educational acceptance.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
import {CHECKOUT_FOUNDATIONS} from "../src/learning-engine/checkout-foundations.mjs";
import {REPRESENTATION_SCENES} from "../src/learning-engine/representation.mjs";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0",LEARNING_LOCAL_VARIANT:"m1-candidate"},stdio:["ignore","pipe","inherit"]});
const out=process.env.M1_SEMANTIC_DIR||"/tmp/cp013-semantic-evidence";
const rows=[];let browser;
const safeButton=name=>name&&!/python|video|animation|download|reference|write a question|recall|open|inspect actual|play clip|back|next →|exit|expand|close/i.test(name);
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 await mkdir(out,{recursive:true});browser=await chromium.launch();
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"}),errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const scene=page.locator(".representation-scene"),svg=scene.locator("svg").first();
 const state=()=>scene.evaluate(el=>{const v=el.querySelector("svg");return {label:v?.getAttribute("aria-label"),text:v?.textContent,caption:[...el.querySelectorAll(".vw-caption,.foundation-output")].map(t=>t.textContent).join(" "),code:[...el.querySelectorAll(".foundation-code")].map(t=>t.textContent).join(" ")};});
 const snapshot=async (id,i,stage)=>{await svg.screenshot({path:`${out}/${id}-${i}-${stage}.png`,animations:"disabled"});};
 async function open(stop,index){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!await month.evaluate(e=>e.open))await month.locator(":scope > summary").click();
  const w=index<4?1:index<7?2:index<10?3:4;
  const week=page.locator('#sprint-map details[data-map-key="w'+w+'"]');if(!await week.evaluate(e=>e.open))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:stop.title}).click();
 }
 for(const [idx,stop] of SPRINT_STOPS.slice(2,13).entries()){
  await open(stop,idx+2);
  const id=stop.id,scenes=id==="representation-03"?REPRESENTATION_SCENES:CHECKOUT_FOUNDATIONS[id].scenes;
  for(const [i,spec] of scenes.entries()){
   await svg.waitFor({state:"visible"});const before=await state();assert.ok(before.label,id+" "+i+" missing accessible label");await snapshot(id,i,"before");
   const actions=[];let changed=false;
   // Prefer a real numeric input or selector; otherwise an enabled authored
   // variant/step button. Do not open external sites or media or run code here.
   const slider=scene.locator('input[type="range"]').first();
   if(await slider.count()){
    const action=await slider.evaluate(e=>{const before=Number(e.value),min=Number(e.min),max=Number(e.max);const next=before===min?max:min;e.value=String(next);e.dispatchEvent(new Event("change",{bubbles:true}));return (e.getAttribute("aria-label")||"range")+": "+before+" → "+next;});
    actions.push(action);changed=JSON.stringify(await state())!==JSON.stringify(before);
   }
   const select=scene.locator("select").first();
   if(!changed&&await select.count()){
    const opts=await select.locator("option").evaluateAll(els=>els.map(e=>e.value));const old=await select.inputValue(),next=opts.find(x=>x!==old);
    if(next!==undefined){await select.selectOption(next);actions.push("select "+old+" → "+next);changed=JSON.stringify(await state())!==JSON.stringify(before);}
   }
   for(let k=0;!changed&&k<6;k++){
    const buttons=await scene.getByRole("button").all();let seen=0,b=null,name="";
    for(const candidate of buttons){const label=(await candidate.innerText()).trim();if(!await candidate.isEnabled()||!safeButton(label)||actions.includes(label))continue;if(seen++===0){b=candidate;name=label;break;}}
    if(!b)break;
    await b.click();actions.push(name);changed=JSON.stringify(await state())!==JSON.stringify(before);
   }
   const after=await state();
   if(changed)await snapshot(id,i,"changed");
   const kind=Array.isArray(spec)?spec[2]:spec.kind;
   const record={group:id,index:i,kind,actions,changed,before,after};
   rows.push(record);
   // Verify the actual causal endpoint for deeper, newly authored geometry;
   // no assertion substitutes a source-level expected result for state.
   async function click(label,n=1){for(let j=0;j<n;j++)await scene.getByRole("button",{name:label,exact:true}).click();}
   async function endpoint(pattern,label){const observed=await state();assert.match(observed.label,pattern,kind);record.endpoint=observed;await snapshot(id,i,label);}
   if(kind==="f-closure"){await click("Advance closure",3);await endpoint(/call f\(5\).*returns/,"closure-return");}
   if(kind==="w-late"){await click("Shared binding");await click("Advance loop / call",3);await endpoint(/results 2, 2, 2/,"shared-binding");await click("Capture each value");await click("Advance loop / call",3);await endpoint(/results 0, 1, 2/,"captured-defaults");}
   if(kind==="m-record"){await click("Use CSV");await click("Serialize record");await click("Parse serialized text");await endpoint(/CSV row.*stage 3/,"csv-strings");}
   if(kind==="w-lazy"){await click("Generator later");await click("Advance evaluation",2);await endpoint(/visit 3 only/,"lazy-first");}
   if(kind==="w-protocol"){await click("Length and iteration");await click("Invoke next operation",2);await endpoint(/repr\(b\).*Basket\(2 items\)/,"protocol-dispatch");}
   if(kind==="w-mro"){await click("Cooperative super");await click("Follow next class",4);await endpoint(/D → B → C → A → object.*BCA/,"mro-super");}
   if(kind==="w-contextmanager"){await click("Suppress intentionally");await click("Advance context",3);await endpoint(/caller continues/,"context-suppress");}
   if(kind==="w-gc"){await click("Unreachable cycle");await click("Advance reference state",2);await endpoint(/weak reference is empty/,"collected-cycle");}

   if(actions.length&&!changed)console.log("NO OBSERVED CHANGE",id,i,kind,actions.join("; "));
   if(i<scenes.length-1)await page.getByRole("button",{name:"Next →",exact:true}).click();
  }
  // Some representation changes intentionally affect their next scene. Each
  // group is reset by explicitly reopening the next trial.
  const exit=page.getByRole("button",{name:"Exit trial"});if(await exit.count())await exit.click();else await page.getByRole("button",{name:"Pause & return"}).click();
  console.log("SEMANTIC",id,scenes.length,rows.filter(r=>r.group===id&&r.changed).length);
 }
 assert.deepEqual(errors,[]);
 const expected=REPRESENTATION_SCENES.length+Object.values(CHECKOUT_FOUNDATIONS).reduce((n,d)=>n+d.scenes.length,0);
 assert.equal(rows.length,expected);
 await writeFile(out+"/report.json",JSON.stringify({rows,errors,limitations:"One alternate observable state where available, not exhaustive variant or educational acceptance."},null,2));
}finally{await browser?.close();server.kill();}
