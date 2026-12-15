const $=id=>document.getElementById(id);
const catalog=JSON.parse($("catalog").textContent);
validateCatalog(catalog);
let store,state=emptyState(),pending=null,step=0,timer=null,prediction=null;
const setText=(id,s)=>{$(id).textContent=s;};
function stop(){if(timer!==null)clearInterval(timer);timer=null;$("play").textContent="Play";}
function show(view){
  stop();
  for(const s of document.querySelectorAll("main > section"))s.hidden=s.id!==view;
  for(const b of document.querySelectorAll("[data-view]")){if(b.dataset.view===view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");}
  $("main").focus({preventScroll:true});
}
for(const b of document.querySelectorAll("[data-view]"))b.onclick=()=>show(b.dataset.view);
for(const b of document.querySelectorAll("[data-go]"))b.onclick=()=>show(b.dataset.go);
try{document.documentElement.dataset.theme=localStorage.getItem("learning-theme")||"light";}catch{}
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
function counts(){setText("event-count",state.events.length+" local activity event(s). Not a mastery score.");backupReminder();}
function setStorageControls(enabled){for(const id of ["save-note","export","preview"])$(id).disabled=!enabled;if(!enabled){$("merge").disabled=true;$("confirm-saved").disabled=true;setText("backup-reminder","No local store available.");}renderLab();}
async function add(kind,module,text){
 if(!store)throw new Error("Local storage unavailable");
 const id=globalThis.crypto?.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
 state=await store.merge({schema:SCHEMA,events:[{id,kind,module,at:Date.now(),text,provenance:"self-reported"}]});counts();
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
 clearPreview();try{const f=$("backup").files[0];if(!f||f.size>MAX_BYTES*2)throw new Error("Choose a valid backup below 10 MB.");if(!globalThis.crypto?.subtle)throw new Error("Encryption requires HTTPS or localhost.");const incoming=await decryptState(JSON.parse(await f.text()),$("pass").value);state=await store.read();const merged=mergeStates(state,incoming);pending=incoming;setText("import-preview","Preview: "+state.events.length+" existing, "+incoming.events.length+" imported, "+(merged.events.length-state.events.length)+" new. Existing events are retained. Export a recovery copy before merging.");$("merge").disabled=false;}catch(e){setText("import-preview",e.message);}finally{clearPass();}
};
$("merge").onclick=async()=>{if(!pending)return;try{state=await store.merge(pending);counts();clearPreview();setText("data-status","Merged successfully. No existing events replaced.");}catch(e){setText("data-status",e.message);clearPreview();}};
setStorageControls(false);try{store=await openLocalStore();state=await store.read();counts();setText("storage-status","Local saving: "+store.mode+". Back up regularly.");setStorageControls(true);}catch(e){store=null;setText("storage-status",e.message);setStorageControls(false);}
if(document.querySelector('link[rel="manifest"]')&&"serviceWorker" in navigator&&globalThis.isSecureContext){
 try{
  const reg=await navigator.serviceWorker.register("./sw.js");
  const update=()=>{$("update").hidden=!reg.waiting;};
  update();reg.addEventListener("updatefound",()=>reg.installing?.addEventListener("statechange",update));
  $("update").onclick=()=>{if(reg.waiting){reg.waiting.postMessage("ACTIVATE");$("update").disabled=true;}};
  let reloading=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!reloading&&$("update").disabled){reloading=true;location.reload();}else setText("offline-status","Offline cache installed; reload once before travel.");});
  await navigator.serviceWorker.ready;setText("offline-status","Offline cache installed. Verify airplane-mode launch before travel.");
 }catch(e){setText("offline-status",navigator.serviceWorker.controller?"Existing offline cache is controlling this page; update check unavailable.":"Offline installation failed: "+e.message);}
}else setText("offline-status","Standalone file: core visuals need no internet. PWA installation requires hosted HTTPS or localhost.");
