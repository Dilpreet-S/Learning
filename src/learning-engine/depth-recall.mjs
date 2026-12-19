// Concept-level formative retrieval. Public fixtures are not unseen interviews.
export const DEPTH_INTERVALS=[1,3,7,16,35];
export function depthRecallItem(task,attempt=0){
 if(!task||!Array.isArray(task.tests)||!task.tests.length||!Number.isInteger(attempt)||attempt<0)throw Error("Invalid recall task");
 const i=attempt%task.tests.length,[inputs,expected]=task.tests[i],correct=(attempt+task.id.length)%2;
 return {child:task.child,task:task.id,variant:i,inputs,expected,choices:correct?[task.trap,task.why]:[task.why,task.trap],correct};
}
export function depthRecallGrade(item,answer,reason,confidence,assisted=false){
 if(typeof answer!=="string"||answer.length>2000||![0,1].includes(reason)||![1,2,3,4,5].includes(confidence))throw Error("Enter an output, mechanism and confidence.");
 const normalize=s=>s.replace(/\r\n/g,"\n").trim();
 return {answerCorrect:normalize(answer)===normalize(item.expected),reasonCorrect:reason===item.correct,score:Number(normalize(answer)===normalize(item.expected))+Number(reason===item.correct),confidence,assisted:!!assisted};
}
export function depthSchedule(attempts){
 const by=new Map();
 for(const a of [...attempts].sort((x,y)=>x.at-y.at||String(x.eventId??"").localeCompare(String(y.eventId??"")))){
  if(!a.child||!Number.isFinite(a.at)||![0,1,2].includes(a.score)||![1,2,3,4,5].includes(a.confidence))continue;
  const old=by.get(a.child),strong=a.score===2&&a.confidence>=3&&!a.assisted;
  const dueReview=old&&a.mode==="review"&&a.at>=old.dueAt;
  const stage=strong&&old?dueReview?Math.min(old.stage+1,DEPTH_INTERVALS.length-1):old.stage:0;
  const dueAt=strong&&old&&!dueReview?old.dueAt:a.at+DEPTH_INTERVALS[stage]*86400000;
  by.set(a.child,{child:a.child,stage,dueAt,weak:!strong,count:(old?.count??0)+Number(a.mode==="review"),last:a,novelEvidence:false});
 }
 return by;
}
