import {M1_RETENTION_CONTEXTS} from "./m1-retention-contexts.mjs";
import {M2_RETENTION_CONTEXTS} from "./m2-retention-contexts.mjs";
export const TRANSFER_RETENTION_CONTEXTS={...M1_RETENTION_CONTEXTS,...M2_RETENTION_CONTEXTS};
export const TRANSFER_RETENTION_BANK=Object.fromEntries(Object.entries(TRANSFER_RETENTION_CONTEXTS).map(([id,contexts])=>[id,contexts.map(c=>c.prompt)]));
const transferRetentionModule=child=>Object.hasOwn(M1_RETENTION_CONTEXTS,child)?"python-foundations":child.startsWith("vectors-")?"linear-algebra":child.startsWith("probability-")?"probability-statistics":"dsa-core";
// Each started concept has six different public problem families; no answer or
// hidden judge. Fresh externally authored prompts remain a separate pathway.
export const M1_RETENTION_BANK=Object.fromEntries(Object.entries(M1_RETENTION_CONTEXTS).map(([id,contexts])=>[id,contexts.map(c=>c.prompt)]));
export function m1RetentionPrompt(child,i){
 const context=TRANSFER_RETENTION_CONTEXTS[child]?.[i];
 if(!context)throw Error("Unknown public variant");
 return context.prompt+" Explain why your solution works and check a boundary.";
}
const M1_RETENTION_FORMAT="cp013-retention-v1",M1_RETENTION_DAY=86400000;
const m1RetentionActionRank=e=>{try{const action=JSON.parse(e.text)?.action;return action==="attempt"?0:action==="reflect"?1:2;}catch{return 2;}};
// Offline sync may combine events with equal millisecond timestamps. The
// dependency (recorded attempt before its reflection) is not a random UUID.
const m1RetentionOrder=(a,b)=>a.at-b.at||m1RetentionActionRank(a)-m1RetentionActionRank(b)||a.id.localeCompare(b.id);
export function m1RetentionPlan(events,child,at){
 if(!Object.hasOwn(TRANSFER_RETENTION_BANK,child))throw Error("Unknown concept");
 const rows=new Map(), reviews=new Map(), collisions=new Set();let dueAt=null,stage=0,last=null;
 for(const e of [...events].sort(m1RetentionOrder)){
  if(!["practice","review"].includes(e.kind)||e.module!==transferRetentionModule(child))continue;
  let v;try{v=JSON.parse(e.text);}catch{continue;}
  if(v?.format!==M1_RETENTION_FORMAT||v.child!==child)continue;
  if(v.action==="attempt"&&rows.has(v.key))collisions.add(v.key);
  if(v.action==="attempt"&&typeof v.key==="string"&&!rows.has(v.key)&&typeof v.response==="string"&&v.response.trim()&&[1,2,3,4,5].includes(v.confidence)){
   rows.set(v.key,{...v,at:e.at,eventId:e.id,dueOnSubmission:dueAt!==null&&e.at>=dueAt});
  }
  if(v.action==="reflect"&&rows.has(v.key)&&!reviews.has(v.key)&&(["sound","partial","blocked"].includes(v.outcome))){
   const a=rows.get(v.key);reviews.set(v.key,v);
   if(last&&a.at<=last.at)continue;
   const strong=v.outcome==="sound"&&!a.assisted&&a.confidence>=3;
   if(!strong)stage=0;
   else if(a.delayed&&a.dueOnSubmission&&last)stage=Math.min(stage+1,4);
   dueAt=e.at+[1,3,7,16,35][stage]*M1_RETENTION_DAY;
   last={id:v.key,at:a.at,outcome:v.outcome,strong,assisted:a.assisted,focus:v.focus??"mechanism"};
  }
 }
 const used=new Set([...rows.keys()]);
 const offset=[...child].reduce((s,c)=>(Math.imul(s,31)+c.charCodeAt(0))>>>0,13)%2;
 const next=Array.from({length:6},(_,i)=>(offset+i)%6).find(i=>!used.has("public-"+i));
 // Link new receipts to an immutable event ID. A legacy key-only receipt
 // cannot select the wrong answer when two offline submissions share a key.
 const mentorReceipts=[], signatures=new Set(), evidence=new Map();
 for(const e of [...events].sort(m1RetentionOrder)){
  if(e.kind!=="note"||e.module!==transferRetentionModule(child))continue;
  let v;try{v=JSON.parse(e.text);}catch{continue;}
  const original=rows.get(v?.key);
  if(v?.format!==M1_RETENTION_FORMAT||v.child!==child||v.action!=="mentor"||!original?.external||e.at<original.at||
    (v.attemptEventId?v.attemptEventId!==original.eventId:collisions.has(v.key)))continue;
  try{m1RetentionPayload(v);}catch{continue;}
  const signature=JSON.stringify([original.eventId,v.review.trim().replace(/\s+/g," "),v.correctness,v.reasoning,v.code,v.edge,v.mentorAssistance]);
  if(signatures.has(signature))continue;signatures.add(signature);
  const receipt={...v,at:e.at,attemptEventId:original.eventId};
  mentorReceipts.push(receipt);
  if(!evidence.has(original.eventId))evidence.set(original.eventId,{original,receipts:[]});
  evidence.get(original.eventId).receipts.push(receipt);
 }
 const mentorRows=[...evidence.values()].map(({original,receipts})=>{
  const weak=k=>receipts.some(r=>["partial","fail"].includes(r[k]));
  const flags=[
   ...(weak("reasoning")||weak("correctness")?["mechanism"]:[]),
   ...(weak("edge")?["boundary"]:[]),
   ...(weak("code")?["implementation"]:[]),
   ...(original.assisted||receipts.some(r=>r.mentorAssistance==="assisted")?["assistance"]:[])
  ];
  const passReceipt=!flags.length&&receipts.find(r=>["correctness","reasoning","code","edge"].every(k=>r[k]==="pass")&&r.mentorAssistance==="unassisted");
  const complete=!!passReceipt;
  const weakReceipt=receipts.findLast(r=>["correctness","reasoning","code","edge"].some(k=>["fail","partial"].includes(r[k]))||r.mentorAssistance==="assisted");
  return {original,flags,complete,at:(weakReceipt||passReceipt||receipts[0]).at};
 }).sort((a,b)=>a.original.at-b.original.at||a.original.eventId.localeCompare(b.original.eventId));
 const latestPass=mentorRows.filter(r=>r.complete).at(-1);
 const openFindings=mentorRows.filter(r=>r.flags.length&&(!latestPass||latestPass.original.at<=r.original.at||latestPass.original.at<r.at));
 const focusOrder=["mechanism","boundary","implementation","assistance"];
 const needed=focusOrder.filter(k=>openFindings.some(r=>r.flags.includes(k)));
 const mentorStatus=needed.length?{status:"remediation",focus:needed[0],findings:needed,at:Math.min(...openFindings.map(r=>r.at))}:
 latestPass?{status:"reviewed-pass",at:latestPass.at}:mentorRows.length?{status:"incomplete"}:null;
 // An open external finding forces conservative scheduling and cannot
 // be removed by self-reflection. A later, fresh, fully reviewed pass
 // restarts from one day rather than increasing the stage as a credential.
 if(needed.length){stage=0;dueAt=dueAt===null?mentorStatus.at:Math.min(dueAt,mentorStatus.at);}
 else if(latestPass&&(!last||last.at<=latestPass.at)){stage=0;dueAt=latestPass.at+M1_RETENTION_DAY;}
 const completedMentorRows=mentorRows.filter(r=>r.complete);
 const promptKey=r=>r.original.prompt?.trim().replace(/\s+/g," ").toLowerCase();
 const reviewedRetentionDays=latestPass&&!needed.length?Math.max(0,...completedMentorRows.filter(r=>r.at<=latestPass.original.at&&promptKey(r)&&promptKey(r)!==promptKey(latestPass)).map(r=>Math.floor((latestPass.original.at-r.original.at)/M1_RETENTION_DAY))):0;
 const reviewedTransfer=reviewedRetentionDays>=7;
 const reviewedRetentionIntervals=[1,3,7,16,35].filter(d=>reviewedRetentionDays>=d);
 const externalAttempts=[...rows.values()].filter(a=>a.external);
 const pending=[...rows.values()].find(a=>!reviews.has(a.key));
 return {pending,next,dueAt,stage,last,mentorStatus,reviewedTransfer,reviewedRetentionDays,reviewedRetentionIntervals,mentorReceipts,externalAttempts,ready:dueAt!==null&&at>=dueAt,externalCount:[...used].filter(k=>k.startsWith("external-")).length,pastPrompts:[...rows.values()].filter(a=>a.external).map(a=>a.prompt)};
}
export function m1RetentionPayload(data){
 const v={...data,format:M1_RETENTION_FORMAT};
 if(!Object.hasOwn(TRANSFER_RETENTION_BANK,v.child))throw Error("Unknown concept");
 if(v.action==="attempt"){
  if(!v.response?.trim()||v.response.length>5000||![1,2,3,4,5].includes(v.confidence))throw Error("Provide a response and confidence before saving.");
  if(v.code!==undefined&&(typeof v.code!=="string"||v.code.length>5000))throw Error("Original code exceeds the transfer limit.");
  if(v.external&&(!v.prompt?.trim()||v.prompt.length>1800))throw Error("Provide a fresh external prompt (without a solution).");
 }
 if(v.action==="mentor"){
  if(typeof v.review!=="string"||v.review.trim().length<20||v.review.length>3500)throw Error("Paste actual external mentor feedback (at least 20 characters).");
  if(!["correctness","reasoning","code","edge"].every(k=>["pass","partial","fail","not-assessed"].includes(v[k]))||!["unassisted","assisted","not-known"].includes(v.mentorAssistance))throw Error("Complete each mentor rubric dimension independently.");
 }
 const serialized=JSON.stringify(v);if(serialized.length>12000)throw Error("Transfer entry exceeds the private event size limit; shorten the response or code.");return serialized;
}

export function m1RetentionReviewUsed(events,at=Date.now()){
 const day=t=>{const d=new Date(t);return [d.getFullYear(),d.getMonth(),d.getDate()].join("-");};
 const used=new Set();
 for(const e of events){if(e.kind!=="review"||day(e.at)!==day(at))continue;
  try{const v=JSON.parse(e.text);if(v.format===M1_RETENTION_FORMAT&&v.action==="attempt"&&v.delayed===true&&Object.hasOwn(TRANSFER_RETENTION_BANK,v.child)&&e.module===transferRetentionModule(v.child))used.add(v.child+":"+v.key);}catch{}
 }
 return used.size;
}

export function m1RetentionReviewedToday(events,child,at=Date.now()){
 const day=t=>{const d=new Date(t);return [d.getFullYear(),d.getMonth(),d.getDate()].join("-");};
 return events.some(e=>{
  if(e.kind!=="review"||e.module!==transferRetentionModule(child)||day(e.at)!==day(at))return false;
  try{const v=JSON.parse(e.text);return v.format===M1_RETENTION_FORMAT&&v.child===child&&v.action==="attempt"&&v.delayed===true;}catch{return false;}
 });
}
