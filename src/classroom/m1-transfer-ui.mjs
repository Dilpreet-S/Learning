// One child concept at a time; optional formative work does not replace the
// versioned assessment or silently reinterpret historic completion.
function m1TransferPanel(root,s,d){
 const tasks=[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].filter(t=>t.topic===s.id);if(!tasks.length)return;
 const p=sprintPanel(root,"Depth practice · write a complete script");
 sprintText(p,"Select one concept. Predict, vary and debug before writing your own script. Public tests check output, not every implementation requirement. Prior lesson credit is preserved.");
 const select=sprintEl("select");select.id="m1-transfer-select";select.setAttribute("aria-label","Depth transfer concept");
 for(const task of tasks){const o=sprintEl("option",task.title+(task.priority==="P1"?" · deeper":""));o.value=task.id;select.append(o);}
 const saved=tasks.find(t=>t.id===d.m1TransferSelected);select.value=saved?.id??tasks[0].id;
 const holder=sprintEl("div");p.append(select,holder);
 function render(){
  const task=tasks.find(t=>t.id===select.value)??tasks[0];d.m1TransferSelected=task.id;
  const draft=(d.m1TransferDrafts??={})[task.id]??={drills:{},source:"",confidence:null,assisted:false};
  holder.replaceChildren();holder.append(sprintEl("h3",task.title));sprintText(holder,task.prompt);
  const drill=sprintEl("details");drill.append(sprintEl("summary","Three reasoning drills"));
  const prompts=[
   ["Predict","For "+JSON.stringify(task.tests[0][0])+", predict the exact console output and explain the rule.",task.tests[0][1]],
   ["Modify","Change the input to "+JSON.stringify(task.tests[1][0])+". What changes, and why?",task.tests[1][1]],
   ["Debug","A colleague proposes: "+task.trap+" Use "+JSON.stringify(task.tests[2][0])+" as a counterexample. Explain the correction.",task.why+" Expected output: "+task.tests[2][1]]
  ];
  prompts.forEach(([label,prompt,answer],i)=>{
   const box=sprintEl("details");box.append(sprintEl("summary",label));sprintText(box,prompt);
   const response=draft.drills[i]??={text:"",confidence:"",revealed:false};
   const a=sprintEl("textarea");a.rows=3;a.maxLength=1500;a.value=response.text;a.setAttribute("aria-label",label+" reasoning");
   const conf=sprintEl("select");conf.setAttribute("aria-label",label+" confidence");for(const [value,name] of [["","Confidence before reveal"],["1","C1 · guessing"],["2","C2"],["3","C3"],["4","C4"],["5","C5 · certain"]]){const o=sprintEl("option",name);o.value=value;conf.append(o);}conf.value=response.confidence;
   const feedback=sprintEl("pre","","sprint-code");feedback.hidden=!response.revealed;feedback.textContent=answer;
   const reveal=sprintButton("Compare my reasoning",()=>{if(!a.value.trim()||!conf.value)return;response.revealed=true;draft.assisted=true;a.disabled=true;conf.disabled=true;feedback.hidden=false;reveal.disabled=true;sprintPersist();});
   const update=()=>{response.text=a.value;response.confidence=conf.value;reveal.disabled=response.revealed||!a.value.trim()||!conf.value;sprintPersist();};a.oninput=update;conf.onchange=update;a.disabled=response.revealed;conf.disabled=response.revealed;reveal.disabled=response.revealed||!a.value.trim()||!conf.value;
   box.append(a,conf,reveal,feedback);drill.append(box);
  });holder.append(drill);
  holder.append(sprintButton("Open script transfer",()=>openM1Transfer(task,d,draft),"primary"));
  holder.append(sprintButton("Check concept recall",()=>openDepthRecall(task,"initial",!!d.preview)));
  if(TRANSFER_RETENTION_BANK[task.child])holder.append(sprintButton("Transfer and delayed review",()=>openM1Retention(task,!!d.preview)));
  sprintText(holder,d.preview?"Trial: drafts and results are not recorded.":"Script draft stays on this device; test results do not grant mastery or new completion automatically.","muted");
 }
 select.onchange=()=>{render();sprintPersist();};render();
}
function openM1Transfer(task,d,draft){
 localPythonLabCleanup();codingActive=null;const root=$("coding-challenge-content");root.replaceChildren();
 sprintText(root,d.preview?"TRIAL · no credit · depth transfer":"Depth transfer · formative visible tests","sprint-eyebrow");
 root.append(sprintEl("h3",task.title));sprintText(root,task.prompt);
 sprintText(root,"Write the complete Python script. Each test supplies named inputs as variables. Print the requested output. No automatic function wrapper or hidden judge.","muted");
 const e=sprintEl("textarea");e.id="m1-transfer-source";e.rows=9;e.maxLength=5000;e.spellcheck=false;e.className="sprint-code";e.setAttribute("aria-label","Your complete Python script");e.value=draft.source;e.oninput=()=>{draft.source=e.value;sprintPersist();};root.append(e);
 const capstone=task.id==="m1-modules-13.integration";
 if(capstone&&!d.preview)m1CapstoneReview(root,draft,e);
 mountLocalPythonLab(root,e,task,capstone&&!d.preview?{onStart:()=>{draft.ranChecks=true;sprintPersist();}}:{});

 const tests=sprintEl("details");tests.append(sprintEl("summary","Public inputs and expected outputs"));for(const [input,expected] of task.tests){sprintCode(tests,JSON.stringify(input)+" → "+JSON.stringify(expected));}tests.ontoggle=()=>{if(tests.open){draft.assisted=true;sprintPersist();}};root.append(tests);
 const reference=sprintEl("details");reference.append(sprintEl("summary","Reference after your own attempt"),sprintEl("pre",task.solution,"sprint-code"),sprintEl("p",task.why));reference.ontoggle=()=>{if(reference.open){draft.assisted=true;sprintPersist();}};root.append(reference);
 root.append(sprintButton("Download script and visible tests",()=>{const url=URL.createObjectURL(new Blob([m1TransferScript(task,e.value)],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download=task.id+".py";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}));
 sprintText(root,"Output checks alone cannot establish the required mechanism, independence or delayed recall. Explain your implementation in the private lesson journal; do not claim unseen mastery from these fixtures.","muted");
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}

// Snapshot the first saved attempt before feedback when possible. Private
// journal/export shares no event with the runner and never awards credit.
function m1CapstoneReview(root,draft,editor){
 const box=sprintEl("details",undefined,"sprint-panel");
 box.append(sprintEl("summary","Save a first attempt for your mentor"));
 sprintText(box,"Before running checks, explain your input rule, one boundary case and why you split the program as you did. This public exercise is practice, not an unseen assessment.");
 const reason=sprintEl("textarea");reason.rows=3;reason.maxLength=1000;reason.setAttribute("aria-label","Capstone reasoning");reason.value=draft.capstoneReason??"";
 reason.oninput=()=>{draft.capstoneReason=reason.value;sprintPersist();};
 const confidence=sprintEl("select");confidence.setAttribute("aria-label","Capstone confidence");
 for(const [value,label] of [["","Confidence before feedback"],["1","C1 · guessing"],["2","C2"],["3","C3"],["4","C4"],["5","C5 · certain"]]){const o=sprintEl("option",label);o.value=value;confidence.append(o);}
 confidence.value=draft.capstoneConfidence??"";confidence.onchange=()=>{draft.capstoneConfidence=confidence.value;sprintPersist();};
 const status=sprintEl("p");status.setAttribute("role","status");
 const saved=()=>sprintProgress(state.events).journal.some(j=>j.mode==="m1-capstone"&&j.build?.taskId==="m1-modules-13.integration");
 const marker=()=>{const locked=saved();if(locked){status.textContent="First snapshot saved in your private journal. Later edits won’t replace it.";reason.disabled=confidence.disabled=save.disabled=true;}return locked;};
 const save=sprintButton("Save first capstone snapshot",async()=>{
  if(marker())return;
  try{
   const entry=m1CapstoneSnapshot({source:editor.value,reasoning:reason.value,confidence:Number(confidence.value),assisted:draft.assisted,ranChecks:draft.ranChecks});
   save.disabled=true;await add("note","python-foundations",JSON.stringify(entry));marker();
  }catch(error){status.textContent=error.message;save.disabled=false;}
 });
 box.append(reason,confidence,save,status);root.append(box);marker();
}
