// One local draft per atomic capability; snapshots append to the existing
// vault only on explicit save. Never persist or inspect learner drafts in Explore.
const PROJECT_DRAFT_STORAGE="learning-checkout-drafts-v1";
function openProjectWorkspace(concept,d,{carryDraft=null,carryRaw=null}={}){
 localPythonLabCleanup();codingActive=null;
 const root=$("coding-challenge-content");root.replaceChildren();
 const trial=!!d.preview,key=PROJECT_DRAFT_STORAGE+"."+concept.id;let lastRaw=null,localDraft=null;
 if(!trial){try{lastRaw=localStorage.getItem(key);const saved=JSON.parse(lastRaw||"null");if(validateProjectDraft(saved))localDraft=saved;}catch{}}
 let versions=()=>trial?[]:projectVersions(state.events);
 const order=M1_PROJECT_THREAD.map(c=>c.id).concat(typeof M2_PROJECT_BRIDGE_IDS==="undefined"?[]:M2_PROJECT_BRIDGE_IDS);
 const prior=()=>versions().filter(v=>{const i=order.indexOf(v.concept);return i>=0&&i<order.indexOf(concept.id);}).sort((a,b)=>order.indexOf(a.concept)-order.indexOf(b.concept)||a.at-b.at||a.id.localeCompare(b.id)).at(-1);
 let draft=validateProjectDraft(carryDraft)?carryDraft:localDraft??projectDraftFromVersion(prior());if(carryDraft&&!trial)lastRaw=carryRaw;
 root.append(sprintEl("small",trial?"TRIAL · temporary, no private drafts or credit":"MY CHECKOUT PROJECT · private working draft","sprint-eyebrow"),sprintEl("h3",concept.title));
 sprintText(root,trial?"Try synthetic code. Nothing in this workspace is saved.":"Your own code stays separate from the worked reference. Saving a version preserves it in the private vault and queues normal encrypted sync when connected.");
 sprintText(root,concept.limitation);
 const status=sprintEl("p");status.id="project-workspace-status";status.setAttribute("role","status");
 const editor=sprintEl("textarea");editor.id="project-workspace-source";editor.rows=9;editor.maxLength=PROJECT_SOURCE_LIMIT;editor.spellcheck=false;editor.className="sprint-code";editor.setAttribute("aria-label","My checkout script");editor.value=draft.source;root.append(editor,status);
 let busy=false;
 function persist(){
  draft={...draft,source:editor.value,at:Date.now()};
  if(trial){status.textContent="Trial: no draft saved.";return true;}
  try{const current=localStorage.getItem(key);if(current!==lastRaw){status.textContent="Another tab changed this draft. Save a separate version or download your copy; nothing was overwritten.";return false;}const next=JSON.stringify(draft);localStorage.setItem(key,next);lastRaw=next;status.textContent="Draft saved on this device. Save a version for backup and sync.";return true;}
  catch{status.textContent="Draft could not be stored. Download a private recovery copy or save a version.";return false;}
 }
 editor.oninput=persist;
 const save=sprintButton("Save project version",async()=>{if(busy||trial)return;busy=true;save.disabled=true;try{await saveCurrent();status.textContent="Version saved in the private learning vault. Previous versions retained.";refreshVersions();}catch(e){status.textContent=e.message;}finally{busy=false;save.disabled=trial;}},"primary");save.disabled=trial;root.append(save);
 async function saveCurrent(){
  const source=editor.value;
  const same=versions().find(v=>v.id===draft.parent&&v.source===source&&v.concept===concept.id&&v.basis===draft.basis);
  if(same)return same.id;
  const record=projectVersionRecord({concept:concept.id,source,parent:draft.parent,basis:draft.basis});
  const id=await add("note","python-foundations",JSON.stringify(record));
  draft={...draft,parent:id};persist();return id;
 }
 const history=sprintEl("details");history.append(sprintEl("summary","Versions and recovery"));
 const choice=sprintEl("select");choice.id="project-version-choice";choice.setAttribute("aria-label","Saved checkout version");history.append(choice);
 const meta=sprintEl("p","","muted");const preview=sprintEl("pre","","sprint-code");history.append(meta,preview);
 const load=sprintButton("Carry selected version into this draft",async()=>{
  if(busy||trial)return;const target=versions().find(v=>v.id===choice.value);if(!target)return;
  busy=true;load.disabled=true;editor.disabled=true;
  try{
   // If a different unsaved draft is about to be replaced, preserve it first.
   const parent=versions().find(v=>v.id===draft.parent);
   if(editor.value.trim()&&editor.value!==target.source&&(!parent||parent.source!==editor.value))await saveCurrent();
   draft=projectDraftFromVersion(target);editor.value=draft.source;persist();status.textContent="Selected version copied into this draft. All earlier versions remain.";refreshVersions();
  }catch(e){status.textContent="Nothing replaced: "+e.message;}finally{busy=false;editor.disabled=false;load.disabled=!choice.value||trial;}
 });
 history.append(load);
 function refreshVersions(){
  const old=choice.value;choice.replaceChildren();const all=versions();
  const empty=sprintEl("option",all.length?"Select a saved version":"No saved versions");empty.value="";choice.append(empty);
  for(const v of [...all].reverse()){
   const o=sprintEl("option",v.concept+" · "+new Date(v.at).toLocaleString()+" · "+v.id.slice(0,8)+(v.basis==="reference-derived"?" · reference-derived":""));o.value=v.id;choice.append(o);
  }
  choice.value=all.some(v=>v.id===old)?old:"";showVersion();
 }
 function showVersion(){const v=versions().find(v=>v.id===choice.value);preview.textContent=v?v.source:"";meta.textContent=v?("Version "+v.id.slice(0,8)+" · "+v.concept+" · parent "+(v.parent?.slice(0,8)??"none")+" · "+v.basis):"";load.disabled=!v||trial;}
 choice.onchange=showVersion;
 refreshVersions();
 sprintText(history,"Restoring copies the chosen version into your draft. A different unsaved script is saved first; no previous version is deleted.","muted");
 const backup=sprintButton("Download my current script",()=>{const url=URL.createObjectURL(new Blob([editor.value],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download="checkout-"+concept.id+".py";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 history.append(backup);sprintText(history,"The Python download is plain text; keep it private. Saved versions are included in your usual encrypted learning backup. Unsaved drafts are device-local. Sync limit remains 1 MB; if reached, local versions remain and export an encrypted backup.","muted");
 root.append(history);
 const ref=sprintEl("details");ref.append(sprintEl("summary","Worked reference (optional, not my code"));const refcode=sprintEl("pre",concept.source,"sprint-code");ref.append(refcode,sprintButton("Copy reference into a preserved draft",async()=>{
  if(busy)return;busy=true;editor.disabled=true;
  try{const parent=versions().find(v=>v.id===draft.parent);if(!trial&&editor.value.trim()&&editor.value!==concept.source&&(!parent||parent.source!==editor.value))await saveCurrent();editor.value=concept.source;draft.basis="reference-derived";persist();status.textContent=trial?"Temporary reference copied.":"Reference copied as worked practice. Your earlier saved versions remain.";}catch(e){status.textContent="Nothing replaced: "+e.message;}finally{busy=false;editor.disabled=false;}
 }));root.append(ref);
 mountLocalPythonLab(root,editor,{id:"checkout-script"});
 root.append(sprintButton("Replay my script in Python",()=>{persist();openPythonTraceLab(editor.value,{references:true,stack:true,prediction:"Predict the next call, return or mutation. This is your working script, not independent assessment.",onSourceChange:code=>{editor.value=code;persist();},onReturn:()=>openProjectWorkspace(concept,d,{carryDraft:draft,carryRaw:lastRaw})});}));
 if(localDraft&&!carryDraft&&!trial)status.textContent="Device-local draft restored. Save a version for backup and sync.";else persist();if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}
