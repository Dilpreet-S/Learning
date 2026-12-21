
function depthEvidence(events){
 const tasks=[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS],byChild=new Map(tasks.map(t=>[t.child,t]));
 const attempts=[];
 for(const record of sprintRecords(events,"sprint-checkpoint-v1")){
  if(!["month-1-depth","month-2-depth","month-2-depth-v2"].includes(record.chapter)||!Array.isArray(record.answers))continue;
  if(record.chapter.startsWith("month-2-")&&typeof M2_SCENES==="undefined")continue;
  const bank=sprintAssessmentSpec(record.chapter).bank;
  for(const a of record.answers){const q=bank.find(q=>q.id===a.id);if(!q||!byChild.has(q.child))continue;try{const g=sprintGrade(q,a.answer,a.reason,a.confidence,false);attempts.push({...g,child:q.child,at:record.at,eventId:record.eventId,mode:"initial",variant:"checkpoint:"+q.id,source:"public-checkpoint"});}catch{}}
 }
 for(const a of sprintRecords(events,"depth-recall-v1")){
  const t=byChild.get(a.child);if(!t||!Number.isInteger(a.attempt)||a.attempt<0||!["initial","review"].includes(a.mode))continue;
  try{const item=depthRecallItem(t,a.attempt),g=depthRecallGrade(item,a.answer,a.reason,a.confidence,a.assisted);attempts.push({...g,child:t.child,at:a.at,eventId:a.eventId,mode:a.mode,variant:item.variant,source:"public-fixture"});}catch{}
 }
 return attempts;
}
function depthReviewUsed(events,at=Date.now()){
 return depthEvidence(events).filter(a=>a.mode==="review"&&sprintDay(a.at)===sprintDay(at)).length;
}
function dueDepthRecall(events,at=Date.now()){
 const p=sprintProgress(events),legacy=new Set(p.attempts.filter(a=>a.mode==="review"&&sprintDay(a.at)===sprintDay(at)).map(a=>a.q)).size;
 if(legacy+depthReviewUsed(events,at)+(typeof m1RetentionReviewUsed==="function"?m1RetentionReviewUsed(events,at):0)>=SPRINT_REVIEW_CAP)return null;
 const attempts=depthEvidence(events),used=new Set(attempts.filter(a=>a.mode==="review"&&sprintDay(a.at)===sprintDay(at)).map(a=>a.child));
 const rows=[...depthSchedule(attempts).values()].filter(a=>a.dueAt<=at&&!used.has(a.child)).sort((a,b)=>Number(b.weak)-Number(a.weak)||a.dueAt-b.dueAt||a.child.localeCompare(b.child));
 const due=rows.find(r=>[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].some(t=>t.child===r.child&&p.completed.has(t.topic)));
 if(!due)return null;return {task:[...M1_TRANSFER_TASKS,...M2_TRANSFER_TASKS].find(t=>t.child===due.child),...due};
}
function openDepthRecall(task,mode="initial",preview=false){
 localPythonLabCleanup();codingActive=null;const root=$("coding-challenge-content");root.replaceChildren();
 const previous=depthSchedule(depthEvidence(state.events)).get(task.child),attempt=previous?.count??0,recordMode=mode==="review"?"review":"initial",item=depthRecallItem(task,attempt);
 const trial=preview||sprintExplore;
 sprintText(root,trial?"TRIAL · no credit":"Concept retrieval · public practice fixtures","sprint-eyebrow");root.append(sprintEl("h3",task.title));sprintText(root,task.prompt);sprintCode(root,JSON.stringify(item.inputs,null,2));
 const answer=sprintEl("textarea");answer.rows=4;answer.maxLength=2000;answer.placeholder="Predict the exact console output";answer.setAttribute("aria-label","Predicted console output");root.append(answer);
 const mechanism=sprintEl("select");mechanism.setAttribute("aria-label","Choose the mechanism");const none=sprintEl("option","Choose a mechanism");none.value="";mechanism.append(none);item.choices.forEach((x,i)=>{const o=sprintEl("option",x);o.value=String(i);mechanism.append(o);});root.append(mechanism);
 const confidence=sprintEl("select");confidence.setAttribute("aria-label","Confidence before feedback");for(const [value,label] of [["","Confidence before reveal"],["1","C1"],["2","C2"],["3","C3"],["4","C4"],["5","C5"]]){const o=sprintEl("option",label);o.value=value;confidence.append(o);}root.append(confidence);
 const assisted=sprintEl("input");assisted.type="checkbox";const label=sprintEl("label");label.append(assisted,document.createTextNode(" I consulted a hint, code or reference"));root.append(label);
 const feedback=sprintEl("div");let done=false;
 const submit=sprintButton("Check recall",async()=>{if(done||mechanism.value===""||confidence.value==="")return;submit.disabled=true;try{
  if(!trial&&recordMode==="review"){const due=dueDepthRecall(state.events);if(!due||due.child!==task.child)throw Error("This review is no longer due, or the daily warm-up limit has been reached.");}
  const g=depthRecallGrade(item,answer.value,Number(mechanism.value),Number(confidence.value),assisted.checked);
  if(!trial)await add(recordMode==="review"?"review":"practice","python-foundations",JSON.stringify({format:"depth-recall-v1",child:task.child,attempt,mode:recordMode,answer:answer.value,reason:Number(mechanism.value),confidence:Number(confidence.value),assisted:assisted.checked}));
  done=true;answer.disabled=mechanism.disabled=confidence.disabled=assisted.disabled=true;feedback.replaceChildren();
  sprintText(feedback,"Output: "+(g.answerCorrect?"correct":"incorrect")+" · mechanism: "+(g.reasonCorrect?"correct":"incorrect")+" · "+g.score+"/2");
  sprintCode(feedback,item.expected);sprintText(feedback,task.why);sprintText(feedback,trial?"Not recorded.":"Recorded as formative recall, not unseen mastery. Due dates use the 1/3/7/16/35-day schedule.");if(!trial)sprintRefresh();
 }catch(e){sprintText(feedback,e.message,"bad");}finally{submit.disabled=done;}},"primary");
 root.append(submit,feedback);sprintText(root,"These fixtures may have appeared in practice. Separate fresh mentor problems are still needed for independent transfer.","muted");
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}
