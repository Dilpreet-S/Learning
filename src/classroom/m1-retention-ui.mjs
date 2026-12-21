// Practice, user-reported external attempts and recorded mentor assessment
// intentionally have different meanings. Never awards lesson completion.
function m1RetentionReviewSlots(events,at=Date.now()){
 const progress=sprintProgress(events),legacy=new Set(progress.attempts.filter(a=>a.mode==="review"&&sprintDay(a.at)===sprintDay(at)).map(a=>a.q)).size;
 return Math.max(0,SPRINT_REVIEW_CAP-legacy-depthReviewUsed(events,at)-m1RetentionReviewUsed(events,at));
}
function m1RetentionWarmup(root,preview,mentorOnly=false){
 if(preview)return false;
 const completed=sprintProgress(state.events).completed,slots=m1RetentionReviewSlots(state.events);
 // A recorded mentor finding is evidence the specific concept has already
 // been attempted, even if its entire lesson remains unfinished.
 const next=[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].filter(task=>Object.hasOwn(TRANSFER_RETENTION_BANK,task.child)).map(task=>({task,plan:m1RetentionPlan(state.events,task.child,Date.now())}))
 .filter(r=>(completed.has(r.task.topic)||r.plan.mentorStatus?.status==="remediation")&&(!mentorOnly||r.plan.mentorStatus?.status==="remediation"))
 .filter(r=>r.plan.pending||slots&&r.plan.ready&&!m1RetentionReviewedToday(state.events,r.task.child))
 .sort((a,b)=>Number(b.plan.mentorStatus?.status==="remediation")-Number(a.plan.mentorStatus?.status==="remediation")||Number(!!b.plan.pending)-Number(!!a.plan.pending)||Number(!b.plan.last?.strong)-Number(!a.plan.last?.strong)||(a.plan.dueAt??0)-(b.plan.dueAt??0)||a.task.child.localeCompare(b.task.child))[0];
 if(!next)return false;
 const mentor=next.plan.mentorStatus?.status==="remediation";
 if(mentor)sprintText(root,"Mentor-identified weakness takes priority over completed public practice.","muted");
 root.append(sprintButton((next.plan.pending?"Resume locked transfer: ":mentor?"Review mentor finding: ":"Start due transfer: ")+next.task.title,()=>openM1Retention(next.task,false),mentor?"primary":""));
 return true;
}
function openM1Retention(task,preview){
 localPythonLabCleanup();codingActive=null;const root=$("coding-challenge-content");root.replaceChildren();
 const trial=preview||sprintExplore;
 const plan=m1RetentionPlan(trial?[]:state.events,task.child,Date.now());
 const reviewedToday=!trial&&m1RetentionReviewedToday(state.events,task.child);
 sprintText(root,"Concept transfer · "+task.title,"sprint-eyebrow");
 sprintText(root,trial?"Trial: no private attempt can be saved.":"Save a first attempt before consulting feedback. Public prompts are practice; external prompts are self-reported until a mentor independently verifies them.");
 if(plan.dueAt!==null)sprintText(root,plan.ready?(reviewedToday?"Already reviewed this concept today. Unresolved feedback remains due; return tomorrow.":"A delayed attempt is due. Choose a different scenario."):"Next delayed review: "+new Date(plan.dueAt).toLocaleString(),"muted");
 const mentor=plan.mentorStatus;
 if(mentor?.status==="remediation")sprintText(root,"Recorded mentor feedback moved this concept to remediation. Focus: "+mentor.findings.map(k=>({mechanism:"rule or reasoning",boundary:"edge cases",implementation:"implementation",assistance:"unassisted practice"}[k])).join(", ")+". Public practice and self-assessment cannot clear this finding; use a fresh independently reviewed attempt.","muted");
 if(mentor?.status==="reviewed-pass")sprintText(root,plan.reviewedRetentionDays>0?"Recorded mentor-reviewed transfer across distinct prompts "+plan.reviewedRetentionDays+" days apart. This is separate from authenticated independent mastery.":"Recorded mentor-reviewed pass. Continue delayed checks; this is not verified mastery.","muted");
 if(mentor?.status==="incomplete")sprintText(root,"The recorded review is incomplete; it does not clear a finding or count as an independently reviewed pass.","muted");
 if(mentor?.status==="remediation"||(plan.last&&!plan.last.strong)){
  const drills={
   mechanism:"Trace the input "+JSON.stringify(task.tests[0][0])+" by hand. Mark the exact step where this tempting rule fails: "+task.trap+" Explain the corrected rule before coding.",
   boundary:"Compare "+JSON.stringify(task.tests[1][0])+" and "+JSON.stringify(task.tests[2][0])+". Write an assertion for the smallest or limiting case; explain why the same rule still holds.",
   implementation:"Reduce your implementation to one failing input: "+JSON.stringify(task.tests[0][0])+". Write a minimal check, name the first wrong state, and repair only that step.",
   assistance:"Put the help away. Write the mechanism in your own words, then try a different input without opening a reference."
  };
  sprintText(root,"Targeted remediation · public practice: "+(drills[mentor?.focus??plan.last?.focus]??drills.mechanism),"muted");
 }
 const status=sprintEl("p");status.setAttribute("role","status");
 if(plan.pending){
  const pending=plan.pending;
  sprintText(root,pending.prompt??m1RetentionPrompt(task.child,Number(pending.key.slice(7))));
  sprintCode(root,pending.response);if(pending.code){sprintText(root,"Original submitted code ("+(pending.ownExecution?"own code run before lock":"no recorded own-code run")+")","muted");sprintCode(root,pending.code);}
  sprintText(root,"First attempt locked. Compare with an independent test or mentor review. Check the requested behavior, explain the mechanism, and test a boundary.");
  const action=(label,outcome,focus)=>sprintButton(label,async e=>{for(const b of buttons)b.disabled=true;
   try{await add("review",transferRetentionModule(task.child),m1RetentionPayload({action:"reflect",child:task.child,key:pending.key,outcome,focus}));openM1Retention(task,false);}
   catch(err){status.textContent=err.message;for(const b of buttons)b.disabled=false;}
  });
  const buttons=[action("All three held up","sound"),action("Rule or explanation failed","partial","mechanism"),action("Boundary failed","partial","boundary"),action("Implementation failed","blocked","implementation"),action("I needed help","blocked","assistance")];
  root.append(...buttons,status);
 }else if(!trial&&(reviewedToday||(plan.dueAt!==null&&!plan.ready))){
  sprintText(root,reviewedToday?"Use Depth practice for remediation today. Your next delayed attempt is reserved for another day.":"This concept is not due yet. You can keep studying in Depth practice without using the next transfer prompt.");
 }else{
  const selector=sprintEl("select");selector.setAttribute("aria-label","Transfer prompt source");
  for(const [key,label] of [...(plan.next===undefined?[]:[["public","Different public practice problem"]]),["external","Fresh mentor prompt (no solution)"]]){
   const o=sprintEl("option",label);o.value=key;selector.append(o);
  }
  const prompt=sprintEl("p");prompt.id="retention-public-prompt";const external=sprintEl("textarea");external.rows=3;external.maxLength=1800;external.setAttribute("aria-label","Fresh external prompt");external.placeholder="Paste the mentor's fresh question, not its answer.";
  const editor=sprintEl("textarea");editor.rows=7;editor.maxLength=5000;editor.setAttribute("aria-label","First solution and explanation");editor.placeholder="Solution, why it works, and one boundary case";
  function show(){const isExternal=selector.value==="external";external.hidden=!isExternal;prompt.hidden=isExternal;prompt.textContent=plan.next===undefined?"":m1RetentionPrompt(task.child,plan.next);}
  selector.onchange=show;show();
  const conf=sprintEl("select");conf.setAttribute("aria-label","Confidence before feedback");for(let i=0;i<=5;i++){const o=sprintEl("option",i?"C"+i:"Confidence before feedback");o.value=i;conf.append(o);}
  const help=sprintEl("input");help.type="checkbox";const label=sprintEl("label");label.append(help,document.createTextNode(" I used a hint, worked example, tutor, or solution"));
  root.append(selector,prompt,external,editor,conf,label);
  const optionalCode=sprintEl("details");optionalCode.append(sprintEl("summary","Write/run your own code (optional)"));
  const code=sprintEl("textarea");code.rows=6;code.maxLength=5000;code.spellcheck=false;code.className="sprint-code";code.setAttribute("aria-label","Your original transfer code");
  optionalCode.append(code);sprintText(optionalCode,"Run your own script or assertions without supplied answers. Running code is not independent verification or hidden-test grading.","muted");
  root.append(optionalCode);let ownExecution=false;
  // The existing isolated raw Python worker receives code only, never the
  // mentor prompt, written reasoning or private evidence.
  let mounted=false;optionalCode.ontoggle=()=>{if(optionalCode.open&&!mounted){mounted=true;mountLocalPythonLab(optionalCode,code,{id:"checkout-script"},{onStart:()=>{ownExecution=true;}});}};

  if(!trial){const save=sprintButton("Lock first attempt",async()=>{save.disabled=true;try{
   const current=m1RetentionPlan(state.events,task.child,Date.now()), isExternal=selector.value==="external";
   if(current.ready&&!m1RetentionReviewSlots(state.events))throw Error("Daily memory review limit reached. Continue later, without losing the due task.");
   if(current.ready&&m1RetentionReviewedToday(state.events,task.child))throw Error("This concept already has a delayed attempt today. Its unresolved finding stays in your review queue; return tomorrow.");
   if(current.pending||current.dueAt!==plan.dueAt||current.externalCount!==plan.externalCount||current.next!==plan.next)throw Error("Review state changed. Reopen this concept before submitting.");
   const normalize=s=>s.trim().replace(/\s+/g," ").toLowerCase();
   if(isExternal&&current.pastPrompts.some(p=>normalize(p)===normalize(external.value)))throw Error("This prompt was recorded before. Use a fresh transfer.");
   await add(plan.ready?"review":"practice",transferRetentionModule(task.child),m1RetentionPayload({action:"attempt",child:task.child,key:isExternal?"external-"+plan.externalCount:"public-"+plan.next,external:isExternal,prompt:isExternal?external.value:m1RetentionPrompt(task.child,plan.next),family:isExternal?"external":TRANSFER_RETENTION_CONTEXTS[task.child][plan.next].family,response:editor.value,code:code.value,ownExecution,confidence:Number(conf.value),assisted:help.checked,delayed:plan.ready}));openM1Retention(task,false);
  }catch(err){status.textContent=err.message;save.disabled=false;}},"primary");root.append(save);}
  root.append(status);
 }
 if(!trial&&plan.externalAttempts.length){
  const receipt=sprintEl("details");receipt.append(sprintEl("summary","Record mentor assessment"));
  sprintText(receipt,"Paste feedback already given by a mentor on your original response. Recorded mentor assessment is not authenticated and does not award mastery.");
  const selected=sprintEl("select");selected.setAttribute("aria-label","External attempt to review");
  for(const a of plan.externalAttempts){const o=sprintEl("option",a.prompt.slice(0,120));o.value=a.key;selected.append(o);}
  const review=sprintEl("textarea");review.rows=5;review.setAttribute("aria-label","Actual external mentor feedback");review.maxLength=3500;
  const fields={};for(const [key,label] of [["correctness","Correctness"],["reasoning","Reasoning"],["code","Code"],["edge","Edge cases"],["mentorAssistance","Assistance"]]){
   const row=sprintEl("label",label+" "),sel=sprintEl("select");sel.setAttribute("aria-label",label);
   for(const val of ["",...(key==="mentorAssistance"?["unassisted","assisted","not-known"]:["pass","partial","fail","not-assessed"])]){const o=sprintEl("option",val||"Select rating");o.value=val;sel.append(o);}
   row.append(sel);fields[key]=sel;
  }
  const end=sprintEl("p");end.setAttribute("role","status");
  const save=sprintButton("Save mentor assessment",async()=>{save.disabled=true;try{
   const ratings=Object.fromEntries(Object.entries(fields).map(([k,sel])=>[k,sel.value]));
   await add("note",transferRetentionModule(task.child),m1RetentionPayload({action:"mentor",child:task.child,key:selected.value,attemptEventId:plan.externalAttempts.find(a=>a.key===selected.value)?.eventId,review:review.value,...ratings}));openM1Retention(task,false);
  }catch(err){end.textContent=err.message;save.disabled=false;}});
  receipt.append(selected,review,...Object.values(fields).map(x=>x.parentElement),save,end);
  for(const r of plan.mentorReceipts){sprintText(receipt,"Recorded mentor assessment · "+r.key+" · "+r.correctness+" correctness / "+r.reasoning+" reasoning / "+r.code+" code / "+r.edge+" edge cases / "+r.mentorAssistance);sprintText(receipt,r.review);}
  root.append(receipt);
 }
 sprintText(root,"Review dates schedule practice only. This panel does not award mastery.","muted");
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}
