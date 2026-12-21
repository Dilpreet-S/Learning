import assert from "node:assert/strict";import {spawn} from "node:child_process";import {once} from "node:events";import {chromium} from "playwright";import {M2_SCENES,m2Experiment} from "../src/learning-engine/m2-depth.mjs";import {M2_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";import {ensureLocalPythonReady} from "./local-python-ready.mjs";
import {mkdir,writeFile} from "node:fs/promises";
const evidence=process.env.M2_EVIDENCE_DIR;const observed=[];
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});let browser;
try{
 const [data]=await once(server.stdout,"data"),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);if(evidence)await mkdir(evidence,{recursive:true});browser=await chromium.launch(process.env.M2_CHROMIUM?{executablePath:process.env.M2_CHROMIUM,args:["--no-sandbox"]}:{});const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on("pageerror",e=>{errors.push(e.message);console.log("PAGE ERROR",e.message);});
 await page.goto(url);await page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 for(const [topic,scenes] of Object.entries(M2_SCENES)){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const explore=page.getByRole("button",{name:"Explore mode: OFF",exact:true});if(await explore.count())await explore.click();
  const month=page.locator('#sprint-map details[data-map-key="m1"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
  const week=page.locator('#sprint-map details[data-map-key="w'+(5+Math.floor((SPRINT_STOPS.findIndex(s=>s.id===topic)-13)/3))+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:SPRINT_STOPS.find(s=>s.id===topic).title,exact:false}).click();assert.match(await page.locator(".sprint-preview-banner").textContent(),/EXPLORE MODE/);
  for(const [i,[kind,title]] of scenes.entries()){
   assert.ok((await page.locator(".representation-scene").textContent()).includes(title));assert.equal(await page.locator(".representation-scene svg").count(),1);
   for(const v of [0,1]){
    await page.getByRole("button",{name:v?"Case B":"Case A",exact:true}).click();
    const last=page.getByRole("button",{name:"Last step",exact:true});if(await last.isEnabled())await last.click();
    assert.equal(await page.locator("#m2-expected").textContent(),"Expected console: "+m2Experiment(topic,kind,v).output);
    if(evidence){const scene=page.locator(".representation-scene");const name=topic+"-"+kind+"-"+v+".png";await scene.screenshot({path:evidence+"/"+name,animations:"disabled"});observed.push({topic,kind,variant:v,caption:await page.locator("#m2-step-caption").textContent(),observedOutput:await page.locator("#m2-expected").textContent(),image:name});}
    const rewind=page.getByRole("button",{name:"Rewind",exact:true});if(await rewind.isEnabled())await rewind.click();
   }
   if(["merge-sort","quick-sort","path","trie","union-find"].includes(kind)){
    const custom={"merge-sort":[[3,"Z"],[1,"A"],[3,"B"],[1,"Y"]],"quick-sort":[3,3,3],"path":[0,5],"trie":"dog","union-find":[[0,1],[1,2]]}[kind];
    await page.getByText("Change the input",{exact:true}).click();await page.locator("#m2-custom-input").fill(kind==="trie"?custom:JSON.stringify(custom));await page.getByRole("button",{name:"Apply custom input",exact:true}).click();
    if(kind==="merge-sort"){
     const experiment=m2Experiment(topic,kind,0,custom),tie=experiment.frames.findIndex(f=>f.caption.startsWith("Equal priorities"));
     for(let step=0;step<tie;step++)await page.getByRole("button",{name:"Next step",exact:true}).click();
     assert.match(await page.locator("#m2-step-caption").textContent(),/Equal priorities/);
     assert.match(await page.locator(".representation-scene svg").getAttribute("aria-label"),/Left remaining:.*Right remaining:/);
     await page.getByRole("button",{name:"Next step",exact:true}).click();
     assert.match(await page.locator("#m2-step-caption").textContent(),/left-first keeps earlier arrival/);
     await page.getByRole("button",{name:"Previous step",exact:true}).click();
     assert.match(await page.locator("#m2-step-caption").textContent(),/Equal priorities/);
    }
    await page.getByRole("button",{name:"Last step",exact:true}).click();assert.equal(await page.locator("#m2-expected").textContent(),"Expected console: "+m2Experiment(topic,kind,0,custom).output);
   }
   if(["vector","dot"].includes(kind)){
    await page.getByText("Change the input",{exact:true}).click();
    for(const [coords,expected] of [[[[3,-2],[0,2]],kind==="vector"?"[3, 0]":"-4"],[[[3,-2],[0,0]],kind==="vector"?"[3, -2]":"0"]]){
     await page.locator("#m2-custom-input").fill(JSON.stringify(coords));await page.getByRole("button",{name:"Apply custom input",exact:true}).click();
     await page.getByRole("button",{name:"Last step",exact:true}).click();
     assert.equal(await page.locator("#m2-expected").textContent(),"Expected console: "+expected);
     if(kind==="dot"&&coords[1][1]===0){assert.match(await page.locator("#m2-step-caption").textContent(),/projection is undefined/);assert.match(await page.locator(".representation-scene svg").getAttribute("aria-label"),/projection undefined/);}
     if(evidence)await page.locator(".representation-scene").screenshot({path:evidence+"/"+kind+"-custom-"+coords[1][1]+".png",animations:"disabled"});
     await page.getByText("Change the input",{exact:true}).click();
    }
   }
   if(i<scenes.length-1)await page.getByRole("button",{name:"Next concept →",exact:true}).click();
  }
  await page.getByRole("button",{name:"Trace →",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/SCENE 1/);
  await page.getByRole("button",{name:"Explain",exact:true}).click();
  for(const t of (process.env.M2_VISUAL_ONLY?[]:M2_TRANSFER_TASKS.filter(x=>x.topic===topic))){
   await page.locator("#m1-transfer-select").selectOption(t.id);await page.getByRole("button",{name:"Open script transfer",exact:true}).click();assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);await ensureLocalPythonReady(page);
   await page.locator("#m1-transfer-source").fill(t.solution);await page.getByRole("button",{name:"Run visible tests",exact:true}).click();await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});assert.match(await page.locator("#local-python-output").textContent(),/Passed 3\/3 visible tests/,t.id);assert.equal(await page.locator("#coding-passed").count(),0);await page.locator('[data-close="coding-challenge-dialog"]').click();
   console.log("PASS M2 transfer",t.child);
  }
  await page.getByRole("button",{name:"Exit trial"}).click();
 }
 if(evidence)await writeFile(evidence+"/observed.json",JSON.stringify(observed,null,2));
 assert.deepEqual(errors,[]);console.log(process.env.M2_VISUAL_ONLY?"PASS: 44 M2 experiments, 88 preset endpoints plus tagged/custom path, trie, union-find and vector examples. Python reference run skipped by explicit option.":"PASS: 44 M2 experiments, 88 preset endpoints and custom examples; 44 complete-script references via real browser Python, trial no credit.");
}finally{if(browser)await browser.close();server.kill();}
