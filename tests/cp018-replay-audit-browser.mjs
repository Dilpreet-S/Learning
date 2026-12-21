import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {M2_SCENES,m2Experiment} from '../src/learning-engine/m2-depth.mjs';
import {SPRINT_STOPS} from '../src/learning-engine/sprint.mjs';
import {ensureLocalPythonReady} from './local-python-ready.mjs';
const evidence=process.env.CP018_EVIDENCE_DIR, observations=[];
if(evidence)await mkdir(evidence,{recursive:true});
const server=spawn(process.execPath,['scripts/serve-local-python.mjs'],{env:{...process.env,PORT:'0',LEARNING_LOCAL_VARIANT:'m2-local-review'},stdio:['ignore','pipe','inherit']});
let browser;
try{
 const [data]=await once(server.stdout,'data'),url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url);
 browser=await chromium.launch(process.env.CP018_CHROMIUM?{executablePath:process.env.CP018_CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote']}:{});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.getElementById('storage-status').textContent.includes('IndexedDB'));
 for(const [topic,scenes] of Object.entries(M2_SCENES)){
  if(process.env.CP018_TOPIC&&!process.env.CP018_TOPIC.split(',').includes(topic))continue;
  if(await page.locator('#sprint-sidebar').evaluate(e=>e.hidden))await page.locator('#sprint-map-toggle').click();
  const explore=page.getByRole('button',{name:'Explore mode: OFF',exact:true});if(await explore.count())await explore.click();
  const month=page.locator('#sprint-map details[data-map-key="m1"]');if(!(await month.evaluate(e=>e.open)))await month.locator(':scope > summary').click();
  const week=page.locator('#sprint-map details[data-map-key="w'+(5+Math.floor((SPRINT_STOPS.findIndex(s=>s.id===topic)-13)/3))+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(':scope > summary').click();
  await week.getByRole('button',{name:SPRINT_STOPS.find(s=>s.id===topic).title,exact:false}).click();
  for(const [i,[kind,title]] of scenes.entries()){
   await page.getByRole('button',{name:'Case A',exact:true}).click();
   const m=m2Experiment(topic,kind,0);
   await page.getByRole('button',{name:'Replay actual Python events',exact:true}).click();
   await ensureLocalPythonReady(page);await page.getByRole('button',{name:'Run Python',exact:true}).click();
   const event=page.locator('#debug-trace-event');await event.waitFor({timeout:45000});
   const first=await event.textContent();
   const next=page.getByRole('button',{name:'Next event',exact:true});if(await next.isEnabled())await next.click();
   const line=page.locator('#debug-trace-frames .foundation-line.active');assert.equal(await line.count(),1,kind+' active source');
   const last=page.getByRole('button',{name:'Last event',exact:true});if(await last.isEnabled())await last.click();
   const final=await event.textContent(),output=(await page.locator('#local-python-output').textContent()).trim();
   const trace=await page.locator('#debug-trace-frames').textContent();
   const truncated=trace.includes('Only the first part of this run fits in the replay.');
   const coveredReturn=final.includes('return · <module>');
   if(truncated&&process.env.CP018_EXPECT_FINAL!=="0"){
    await page.getByRole('button',{name:'Final state (jump)',exact:true}).click();
    assert.match(await event.textContent(),/Final module state.*not a replay event/);
    assert.equal(await line.count(),0,kind+' post-run state has no fictional active line');
    assert.match(await page.locator('#debug-trace-frames').textContent(),/Events between the captured prefix and this actual post-run state are omitted/);
    if(kind==='growth'){const locals=await page.locator('#debug-trace-locals').textContent();assert.match(locals,/linear4/);assert.match(locals,/pairs16/);assert.match(locals,/halves3/);}
    if(evidence){await event.scrollIntoViewIfNeeded();await page.screenshot({path:evidence+'/'+kind+'-postrun.png',animations:'disabled'});}
    await page.getByRole('button',{name:'Back to captured event',exact:true}).click();
    assert.equal(await event.textContent(),final);
   }
   assert.equal(output,m.output,kind+' actual output parity');
   const previous=page.getByRole('button',{name:'Previous event',exact:true});if(await previous.isEnabled()){await previous.click();assert.notEqual(await event.textContent(),final);}
   if(evidence){await event.scrollIntoViewIfNeeded();await page.screenshot({path:evidence+'/'+kind+'.png',animations:'disabled'});}
   assert.ok(await page.locator('#coding-challenge-dialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1),'dialog overflow '+kind);
   observations.push({topic,kind,title,first,final,output,truncated,coveredReturn});
   if(evidence)await writeFile(evidence+'/observed.json',JSON.stringify(observations,null,2));
   console.log('PASS',kind,final,truncated?'PREFIX ONLY':'');
   await page.locator('[data-close="coding-challenge-dialog"]').click();
   if(i<scenes.length-1)await page.getByRole('button',{name:'Next concept →',exact:true}).click();
  }
  await page.getByRole('button',{name:'Exit trial'}).click();
 }
 assert.deepEqual(errors,[]);if(!process.env.CP018_TOPIC)assert.equal(observations.length,44);console.log('Actual replay output parity:',observations.length,'scenes;',observations.filter(x=>x.truncated).length,'bounded-prefix recordings.');
}finally{await browser?.close();server.kill();}
