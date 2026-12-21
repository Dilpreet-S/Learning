const $=id=>document.getElementById(id);
// A single known, nonproduction Pages alias for synthetic physical-phone
// acceptance. Its local origin is separate and has no sync or import access.
const CP014_PHONE_REVIEW=typeof M2_LOCAL_REVIEW!=="undefined"||location.origin==="https://cp014-phone-review.learning-classroom-preview.pages.dev";
if(CP014_PHONE_REVIEW){
 const label=document.createElement("p");label.id="phone-review-disclaimer";label.textContent="PHONE REVIEW · test-only local progress · no sync or imports.";label.setAttribute("role","status");$("classroom-top").prepend(label);
}
const catalog=JSON.parse($("catalog").textContent);
validateCatalog(catalog);
let store,state=emptyState(),pending=null,step=0,timer=null,prediction=null;
const setText=(id,s)=>{$(id).textContent=s;};
function stop(){if(timer!==null)clearInterval(timer);timer=null;$("play").textContent="Play";}
function show(view){
  stop();
  if(view==="data"){if(! $("data-drawer").open)$("data-drawer").showModal();return;}
  if($("data-drawer").open)$("data-drawer").close();
  for(const s of document.querySelectorAll("main > section"))s.hidden=s.id!==view;
  for(const b of document.querySelectorAll("[data-view]")){if(b.dataset.view===view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");}
  $("main").focus({preventScroll:true});
  if(window.__sprintReady){if(typeof mobileMapViewChanged==="function")mobileMapViewChanged(view);sprintOutlineView(view);window.scrollTo(0,0);}
}
for(const b of document.querySelectorAll("[data-view]"))b.onclick=()=>show(b.dataset.view);
for(const b of document.querySelectorAll("[data-go]"))b.onclick=()=>show(b.dataset.go);
for(const b of document.querySelectorAll("[data-close]"))b.onclick=()=>$(b.dataset.close).close();
try{document.documentElement.dataset.theme=localStorage.getItem("learning-theme")||"dark";}catch{}
$("theme").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("learning-theme",t);}catch{}};
function renderTracks(){
 const q=$("search").value.toLowerCase().trim(),root=$("tracks");root.replaceChildren();
 for(const m of catalog.filter(m=>(m.title+" "+m.id).toLowerCase().includes(q))){
  const d=document.createElement("div");d.className="track";const h=document.createElement("strong");h.textContent=m.title;const p=document.createElement("small");p.textContent=" · Month "+m.milestone+" · "+m.priority+" · "+m.coverage;const r=document.createElement("div");r.textContent=m.requires.length?"Prerequisites: "+m.requires.map(id=>catalog.find(x=>x.id===id).title).join(", "):"No prerequisites";d.append(h,p,r);root.append(d);
 }
 if(!root.childElementCount)root.textContent="No matching tracks.";
}
$("search").oninput=renderTracks;renderTracks();
function renderLab(){
 const n=$("number").valueAsNumber, valid=Number.isInteger(n)&&n>=-99&&n<=99;
 const value=valid?n:10;
 setText("v1",String(value));$("v2").style.display=step===2?"":"none";$("b-node").style.display=step===0?"none":"";
 setText("line",["a = ["+value+"]","b = a","a.append(20)"][step]);
 setText("explain",["A name refers to one list object.","Both names refer to the same list. No copy has been made.",(prediction==="yes"?"Correct! ":"Not quite. ")+"The list changes, so both names observe the appended value."][step]);
 $("predict").hidden=step!==1;
 setText("feedback",prediction===null?"": "Prediction recorded. Select Next to see the result.");
 $("prev").disabled=step===0;$("next").disabled=!valid||step===2||(step===1&&prediction===null);
 $("play").disabled=!valid||step===2||(step===1&&prediction===null);
 $("save-practice").disabled=!store||step!==2;
 setText("counter","Step "+(step+1)+" of 3 · Appends: "+(step===2?1:0)+(valid?"":" · Enter an integer from −99 to 99."));
}
function advance(){if($("next").disabled){stop();return;}step++;renderLab();if(step===2||step===1&&prediction===null)stop();}
$("next").onclick=advance;$("prev").onclick=()=>{stop();step=Math.max(0,step-1);if(step<1)prediction=null;renderLab();};
$("reset").onclick=()=>{stop();step=0;prediction=null;renderLab();};
$("number").oninput=$("reset").onclick;
$("play").onclick=()=>{if(timer!==null){stop();return;}$("play").textContent="Pause";timer=setInterval(advance,Number($("speed").value));};
$("speed").onchange=()=>{if(timer!==null){stop();$("play").click();}};
for(const b of document.querySelectorAll("[data-predict]"))b.onclick=()=>{prediction=b.dataset.predict;renderLab();};
const BACKUP_KEY="learning-confirmed-backup-v1";
let exportedSnapshot=null;
function backupReminder(){
 if(!state.events.length){setText("backup-reminder","No learning events to back up yet.");return;}
 try{
  const saved=JSON.parse(localStorage.getItem(BACKUP_KEY)||"null");
  if(!saved||!Number.isFinite(saved.at)||!Number.isSafeInteger(saved.count)||saved.at>Date.now()){
   setText("backup-reminder","Backup due: no encrypted copy confirmed on this device.");return;
  }
  const age=Date.now()-saved.at, changed=Math.max(0,state.events.length-saved.count);
  setText("backup-reminder",age>=7*86400000?"Weekly backup due. Export a new encrypted copy.":changed>0?changed+" new learning event(s) since last confirmed backup.":"Backup confirmed on this device within the last 7 days.");
 }catch{setText("backup-reminder","Backup reminder unavailable. Keep an independent encrypted copy.");}
}
function counts(){setText("event-count",state.events.length+" local activity event(s). Not a mastery score.");backupReminder();renderStudyState();sprintRefresh();}
function setStorageControls(enabled){for(const id of ["save-note","export","preview","baseline-preview","drill-submit"])$(id).disabled=!enabled;if(CP014_PHONE_REVIEW){for(const id of ["preview","baseline-preview","baseline-merge","merge","backup","baseline-file"])$(id).disabled=true;}if(!enabled){$("merge").disabled=true;$("confirm-saved").disabled=true;setText("backup-reminder","No local store available.");}renderLab();}
async function add(kind,module,text){
 if(!store)throw new Error("Local storage unavailable");
 const id=globalThis.crypto?.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
 state=await store.merge({schema:SCHEMA,events:[{id,kind,module,at:Date.now(),text,provenance:"self-reported"}]});counts();queueCloudSync();return id;
}
$("save-practice").onclick=async()=>{try{await add("practice","python-foundations","Generic reference visualization explored; prediction: "+prediction);setText("practice-status","Saved locally as ungraded practice.");}catch(e){setText("practice-status",e.message);}};
$("save-note").onclick=async()=>{try{const note=$("note").value.trim();if(!note)throw new Error("Enter a note first.");await add("note","python-foundations",note);$("note").value="";setText("data-status","Note saved locally.");}catch(e){setText("data-status",e.message);}};
function clearPass(){$("pass").value="";$("confirm").value="";}
function clearPreview(){pending=null;$("merge").disabled=true;setText("import-preview","");}
$("backup").onchange=clearPreview;
$("export").onclick=async()=>{
 const p=$("pass").value;try{if(p!==$("confirm").value)throw new Error("Passphrases do not match");if(!globalThis.crypto?.subtle)throw new Error("Encryption requires a supported secure context (HTTPS or localhost).");
 state=await store.read();const snapshotCount=state.events.length;const backup=await encryptState(state,p);const url=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="learning-"+new Date().toISOString().slice(0,10)+".learning-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);exportedSnapshot={at:Date.now(),count:snapshotCount};$("confirm-saved").disabled=false;setText("data-status","Encrypted download requested. Verify the saved file and keep an independent copy.");}catch(e){setText("data-status",e.message);}finally{clearPass();}
};
$("confirm-saved").onclick=()=>{
 if(!exportedSnapshot)return;
 try{localStorage.setItem(BACKUP_KEY,JSON.stringify(exportedSnapshot));exportedSnapshot=null;$("confirm-saved").disabled=true;backupReminder();setText("data-status","Backup marked confirmed on this device. Keep the passphrase and independent copy.");}
 catch{setText("data-status","Could not record backup confirmation; the downloaded file is unaffected.");}
};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&store)backupReminder();});
$("preview").onclick=async()=>{
 if(CP014_PHONE_REVIEW)return;clearPreview();try{const f=$("backup").files[0];if(!f||f.size>MAX_BYTES*2)throw new Error("Choose a valid backup below 10 MB.");if(!globalThis.crypto?.subtle)throw new Error("Encryption requires HTTPS or localhost.");const incoming=await decryptState(JSON.parse(await f.text()),$("pass").value);state=await store.read();const merged=mergeStates(state,incoming);pending=incoming;setText("import-preview","Preview: "+state.events.length+" existing, "+incoming.events.length+" imported, "+(merged.events.length-state.events.length)+" new. Existing events are retained. Export a recovery copy before merging.");$("merge").disabled=false;}catch(e){setText("import-preview",e.message);}finally{clearPass();}
};
$("merge").onclick=async()=>{if(CP014_PHONE_REVIEW||!pending)return;try{state=await store.merge(pending);counts();queueCloudSync();clearPreview();setText("data-status","Merged successfully. No existing events replaced.");}catch(e){setText("data-status",e.message);clearPreview();}};
let traceStep=0, drillIndex=0, baselinePending=null;
function drawTrace(){
 const value=$("trace-value").valueAsNumber,valid=Number.isInteger(value)&&value>=-99&&value<=99,mode=$("trace-mode").value;
 const f=traceFrame(mode,traceStep,valid?value:7,12);
 setText("trace-line",f.line);
 const root=$("trace-diagram");root.replaceChildren();
 const node=(text,cls)=>{const el=document.createElement("div");el.className=cls;el.textContent=text;root.append(el);};
 if(f.shared){node("a, b →","trace-name");node("List A  ["+f.a.join(", ")+"]","trace-object");}
 else {node("a →","trace-name");node("List A  ["+f.a.join(", ")+"]","trace-object");if(f.b){node("b →","trace-name");node("List B  ["+f.b.join(", ")+"]","trace-object");}}
 setText("trace-caption",traceStep===0?"One name points to one list.":traceStep===1?"Two names, one list object. No copy.":mode==="append"?"Same object, changed contents. Both names see the update.":"New list object; b now refers to it. a is unchanged.");
 $("trace-prev").disabled=traceStep===0;$("trace-next").disabled=!valid||traceStep===2;
}
$("trace-next").onclick=()=>{traceStep=Math.min(2,traceStep+1);drawTrace();};
$("trace-prev").onclick=()=>{traceStep=Math.max(0,traceStep-1);drawTrace();};
$("trace-reset").onclick=()=>{traceStep=0;drawTrace();};
$("trace-mode").onchange=$("trace-reset").onclick;$("trace-value").oninput=$("trace-reset").onclick;
function drawDrill(){
 const d=TRACE_DRILLS[drillIndex];setText("drill-progress","Variation "+(drillIndex+1)+" of "+TRACE_DRILLS.length);setText("drill-code",d.code);
 const fs=$("drill-options");fs.replaceChildren();const legend=document.createElement("legend");legend.textContent="Select an output";fs.append(legend);
 d.choices.forEach((choice,i)=>{const label=document.createElement("label");label.className="choice";const input=document.createElement("input");input.type="radio";input.name="drill-choice";input.value=String(i);label.append(input,document.createTextNode(choice));fs.append(label);});
 $("drill-reason").value="";$("drill-confidence").value="";setText("drill-feedback","");$("drill-submit").disabled=!store;$("drill-next").hidden=true;
}
$("drill-submit").onclick=async()=>{
 $("drill-submit").disabled=true;
 try{
 const choice=document.querySelector('input[name="drill-choice"]:checked');
 const result=practiceResult({drillId:TRACE_DRILLS[drillIndex].id,choice:choice?Number(choice.value):-1,reason:$("drill-reason").value,confidence:Number($("drill-confidence").value),at:Date.now()});
 await add("practice","python-foundations",JSON.stringify(result));
 setText("drill-feedback",(result.correct?"Output correct. ":"Output needs revision. ")+TRACE_DRILLS[drillIndex].why+" Compare your reasoning with this explanation. Review tomorrow.");
 $("drill-next").hidden=false;
 }catch(e){setText("drill-feedback",e.message);$("drill-submit").disabled=!store;}
};
$("drill-next").onclick=()=>{drillIndex=(drillIndex+1)%TRACE_DRILLS.length;drawDrill();};
function renderStudyState(){
 const p=nextTracePractice(state.events);
 setText("next-study",p.next?"Practice list references, then verify your reasoning.":"All three variations attempted. Request a fresh independent question.");
 setText("review-status",p.due?"Next scheduled practice recall: "+new Date(p.due).toLocaleDateString()+". "+(p.due<=Date.now()?"Due now.":"Not due yet."):"No recall scheduled yet. Complete a variation.");
 const root=$("baseline-detail");root.replaceChildren();
 const e=state.events.filter(e=>e.kind==="assessment"&&e.module==="diagnostic-baseline").sort((a,b)=>b.at-a.at)[0];
 if(!e){setText("baseline-brief","No private baseline imported.");return;}
 try{
 const b=readBaseline(e),s=baselineSummary(b);
 setText("baseline-brief","Local diagnostic: "+s.total+"/"+s.possible+" points · preliminary, not mastery.");
 const addText=(tag,t,parent=root)=>{const n=document.createElement(tag);n.textContent=t;parent.append(n);return n;};
 addText("h3","Diagnostic: "+s.total+"/"+s.possible+" ("+(100*s.total/s.possible).toFixed(1)+"%)");
 for(const [name,d] of Object.entries(s.domains))addText("p",name+": "+d.earned+"/"+d.possible);
 addText("p",s.highPartial+" high-confidence partial/incorrect answers; "+s.missingConfidence+" missing confidence ratings.");
 for(const [title,values] of [["Coaching observations",b.observations],["Learning priorities",b.priorities],["Question-level record",b.items.map(i=>"Q"+i.q+" · "+i.topic+" · "+i.score+"/2 · C"+(i.confidence??" not provided")+" · "+i.observation)]]){
 const section=document.createElement("details");addText("summary",title,section);for(const v of values)addText("p",v,section);root.append(section);
 }
 }catch(e){setText("baseline-brief","Local diagnostic could not be read.");root.textContent=e.message;}
}
$("baseline-file").onchange=()=>{baselinePending=null;$("baseline-merge").disabled=true;setText("baseline-preview-status","");};
$("baseline-preview").onclick=async()=>{if(CP014_PHONE_REVIEW)return;baselinePending=null;$("baseline-merge").disabled=true;try{const f=$("baseline-file").files[0];if(!f||f.size>MAX_BYTES)throw new Error("Choose a diagnostic JSON file below 5 MB.");const incoming=validateState(JSON.parse(await f.text()));if(incoming.events.length!==1)throw new Error("Expected one baseline event");const b=readBaseline(incoming.events[0]),s=baselineSummary(b);mergeStates(await store.read(),incoming);baselinePending=incoming;setText("baseline-preview-status",s.total+"/"+s.possible+" points · "+b.items.length+" questions. Import saves locally first; connected sync uploads encrypted data.");$("baseline-merge").disabled=false;}catch(e){setText("baseline-preview-status",e.message);}};
$("baseline-merge").onclick=async()=>{if(CP014_PHONE_REVIEW||!baselinePending)return;try{state=await store.merge(baselinePending);counts();queueCloudSync();setText("baseline-preview-status","Diagnostic saved locally. Export an encrypted backup and remove the plaintext transfer file.");baselinePending=null;$("baseline-merge").disabled=true;}catch(e){setText("baseline-preview-status",e.message);}};
const SYNC_CODE_KEY="learning-sync-recovery-v1";
let cloudKeys=null,cloudBusy=false,cloudQueued=false,cloudAbort=null,cloudTimer=null;
function syncStatus(s){setText("sync-status",s);setText("sync-summary",s);const label=s.startsWith("Synced")?"Saved · synced":s.startsWith("Offline")?"Saved locally · offline":s.startsWith("Not synced")?"Saved locally · sync needs attention":s.startsWith("Syncing")?"Saved locally · syncing":"Saved locally · Backup";setText("quiet-status",label);$("quiet-status").title=s;}
function syncControls(){const enabled=!CP014_PHONE_REVIEW&&!!store&&globalThis.isSecureContext&&!!document.querySelector('link[rel="manifest"]');
 $("sync-generate").disabled=!enabled||!!cloudKeys||cloudBusy;
 $("sync-connect").disabled=!enabled||!!cloudKeys||cloudBusy;
 $("sync-copy").disabled=!enabled||!!cloudKeys||cloudBusy;
 $("sync-now").disabled=!cloudKeys||cloudBusy;
 $("sync-disconnect").disabled=!cloudKeys||cloudBusy;
 $("sync-code").disabled=!!cloudKeys||cloudBusy||!enabled;
 $("sync-remember").disabled=!!cloudKeys||cloudBusy||!enabled;
}
async function cloudRequest(method,body,token,signal){
 if(CP014_PHONE_REVIEW)throw Error("Cloud sync is disabled on the phone review alias.");
 const r=await fetch(new URL("./api/sync",location.href),{method,headers:{"Authorization":"Bearer "+token,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,cache:"no-store",credentials:"omit",redirect:"error",signal});
 if(r.status===409)return {conflict:true};
 if(r.status===401)throw new Error("Recovery code not recognized. Check your code or complete setup.");
 if(!r.ok)throw new Error("Cloud unavailable ("+r.status+"). Local progress remains saved.");
 if(!r.headers.get("Content-Type")?.includes("application/json"))throw new Error("Cloud sync is not activated.");
 return r.json();
}
function queueCloudSync(delay=350){
 if(!cloudKeys)return;
 cloudQueued=true;
 if(!navigator.onLine){syncStatus("Offline · local progress safe · sync pending");return;}
 if(cloudBusy)return;
 clearTimeout(cloudTimer);cloudTimer=setTimeout(runCloudSync,delay);
}
async function runCloudSync(){
 if(!cloudKeys||cloudBusy)return;
 if(!navigator.onLine){syncStatus("Offline · local progress safe · sync pending");return;}
 cloudBusy=true;cloudQueued=false;cloudAbort=new AbortController();syncControls();
 syncStatus("Syncing encrypted progress…");
 let succeeded=false;
 try{const result=await syncVault({store,keys:cloudKeys,request:cloudRequest,signal:cloudAbort.signal});state=await store.read();counts();syncStatus("Synced · "+new Date().toLocaleTimeString()+" · revision "+result.revision);succeeded=true;}
 catch(e){syncStatus("Not synced · "+e.message);}
 finally{cloudBusy=false;cloudAbort=null;syncControls();if(cloudQueued&&succeeded)queueCloudSync();}
}
$("sync-generate").onclick=async()=>{
 if(CP014_PHONE_REVIEW)return;
 if(!confirm("Generate a new recovery code for initial setup? Do not replace an existing vault code."))return;
 const code=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
 $("sync-code").value=code;
 const {token}=await syncKeys(code),hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token));
 setText("sync-verifier","Setup verifier (safe to share with administrator): "+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join(""));
 syncStatus("Save your new recovery code privately. Vault provisioning required.");
};
$("sync-copy").onclick=async()=>{if(CP014_PHONE_REVIEW)return;try{await navigator.clipboard.writeText(normalizeSyncCode($("sync-code").value));syncStatus("Recovery code copied. Save privately and clear your clipboard.");}catch(e){syncStatus(e.message);}};
$("sync-connect").onclick=async()=>{
 if(CP014_PHONE_REVIEW)return;
 cloudBusy=true;syncControls();
 try{
 if(!navigator.onLine)throw new Error("Connect to the internet for initial pairing.");
 const code=normalizeSyncCode($("sync-code").value),keys=await syncKeys(code);
 const remote=await cloudRequest("GET",null,keys.token);
 if(!remote||!Number.isSafeInteger(remote.revision)||remote.revision<0||!("payload" in remote))throw new Error("Invalid cloud response");
 if(remote.payload!==null)await openSyncState(remote.payload,keys.key);
 if($("sync-remember").checked)localStorage.setItem(SYNC_CODE_KEY,code);
 else localStorage.removeItem(SYNC_CODE_KEY);
 cloudKeys=keys;$("sync-code").value="";setText("sync-verifier","");syncStatus("Connected. Sync pending.");
 }catch(e){syncStatus(e.message);}
 finally{cloudBusy=false;syncControls();if(cloudKeys)queueCloudSync(0);}
};
$("sync-now").onclick=()=>queueCloudSync(0);
$("sync-disconnect").onclick=()=>{clearTimeout(cloudTimer);cloudKeys=null;cloudQueued=false;try{localStorage.removeItem(SYNC_CODE_KEY);}catch{syncStatus("Could not remove saved code. Clear this site's storage only after exporting your data.");syncControls();return;}syncStatus("Sync disconnected. Local and cloud records remain.");syncControls();};
window.addEventListener("online",()=>queueCloudSync(0));
window.addEventListener("offline",()=>{if(cloudKeys)syncStatus("Offline · local progress safe · sync pending");});
window.addEventListener("focus",()=>queueCloudSync(0));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)queueCloudSync(0);});
setInterval(()=>{if(!document.hidden)queueCloudSync(0);},60000);
async function restoreCloud(){
 syncControls();
 if(CP014_PHONE_REVIEW){syncStatus("Phone review · local test progress only · cloud sync disabled");return;}
 if(!store||!globalThis.isSecureContext||!document.querySelector('link[rel="manifest"]'))return;
 try{const code=localStorage.getItem(SYNC_CODE_KEY);if(!code)return;cloudKeys=await syncKeys(code);$("sync-remember").checked=true;syncControls();queueCloudSync(0);}
 catch{syncStatus("Saved recovery code could not be loaded. Reconnect manually.");}
}
drawTrace();drawDrill();
setStorageControls(false);try{store=await openLocalStore();state=await store.read();const next=nextTracePractice(state.events).next;drillIndex=Math.max(0,TRACE_DRILLS.findIndex(d=>d.id===next));drawDrill();counts();setText("storage-status","Local saving: "+store.mode+". Back up regularly.");setText("quiet-status","Saved locally · Backup");setStorageControls(true);}catch(e){store=null;setText("storage-status",e.message);setText("quiet-status","Storage needs attention");setStorageControls(false);}
await restoreCloud();
void (async()=>{if(document.querySelector('link[rel="manifest"]')&&"serviceWorker" in navigator&&globalThis.isSecureContext){
 try{
  const reg=await navigator.serviceWorker.register("./sw.js");
  const update=()=>{$("update").hidden=!reg.waiting;if(reg.waiting){setText("quiet-status","Update available · Backup");$("quiet-status").title="Open storage status to apply the update.";}};
  update();reg.addEventListener("updatefound",()=>reg.installing?.addEventListener("statechange",update));
  $("update").onclick=()=>{if(reg.waiting){reg.waiting.postMessage("ACTIVATE");$("update").disabled=true;}};
  let reloading=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!reloading&&$("update").disabled){reloading=true;location.reload();}else setText("offline-status","Offline cache installed; reload once before travel.");});
  await navigator.serviceWorker.ready;setText("offline-status","Offline cache installed. Verify airplane-mode launch before travel.");
 }catch(e){setText("offline-status",navigator.serviceWorker.controller?"Existing offline cache is controlling this page; update check unavailable.":"Offline installation failed: "+e.message);}
}else setText("offline-status","Standalone file: core visuals need no internet. PWA installation requires hosted HTTPS or localhost.");})();
