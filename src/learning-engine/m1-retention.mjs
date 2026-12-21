import {M1_RETENTION_CONTEXTS} from "./m1-retention-contexts.mjs";
// Each started concept has six different public problem families; no answer or
// hidden judge. Fresh externally authored prompts remain a separate pathway.
export const M1_RETENTION_BANK=Object.fromEntries(Object.entries(M1_RETENTION_CONTEXTS).map(([id,contexts])=>[id,contexts.map(c=>c.prompt)]));
export function m1RetentionPrompt(child,i){
 const context=M1_RETENTION_CONTEXTS[child]?.[i];
 if(!context)throw Error("Unknown public variant");
 return context.prompt+" Explain why your solution works and check a boundary.";
}
const M1_RETENTION_FORMAT="cp013-retention-v1",M1_RETENTION_DAY=86400000;
const m1RetentionActionRank=e=>{try{const action=JSON.parse(e.text)?.action;return action==="attempt"?0:action==="reflect"?1:2;}catch{return 2;}};
// Offline sync may combine events with equal millisecond timestamps. The
// dependency (recorded attempt before its reflection) is not a random UUID.
const m1RetentionOrder=(a,b)=>a.at-b.at||m1RetentionActionRank(a)-m1RetentionActionRank(b)||a.id.localeCompare(b.id);
export function m1RetentionPlan(events,child,at){
 if(!Object.hasOwn(M1_RETENTION_BANK,child))throw Error("Unknown concept");
 const rows=new Map(), reviews=new Map();let dueAt=null,stage=0,last=null;
 for(const e of [...events].sort(m1RetentionOrder)){
  if(!["practice","review"].includes(e.kind)||e.module!=="python-foundations")continue;
  let v;try{v=JSON.parse(e.text);}catch{continue;}
  if(v?.format!==M1_RETENTION_FORMAT||v.child!==child)continue;
  if(v.action==="attempt"&&typeof v.key==="string"&&!rows.has(v.key)&&typeof v.response==="string"&&v.response.trim()&&[1,2,3,4,5].includes(v.confidence)){
   if(v.delayed&&(dueAt===null||e.at<dueAt||last?.id===v.key))continue;
   rows.set(v.key,{...v,at:e.at});
  }
  if(v.action==="reflect"&&rows.has(v.key)&&!reviews.has(v.key)&&(["sound","partial","blocked"].includes(v.outcome))){
   const a=rows.get(v.key);reviews.set(v.key,v);
   if(last&&a.at<=last.at)continue;
   const strong=v.outcome==="sound"&&!a.assisted&&a.confidence>=3;
   if(!strong)stage=0;
   else if(a.delayed&&last)stage=Math.min(stage+1,4);
   dueAt=e.at+[1,3,7,16,35][stage]*M1_RETENTION_DAY;
   last={id:v.key,at:a.at,outcome:v.outcome,strong,assisted:a.assisted,focus:v.focus??"mechanism"};
  }
 }
 const used=new Set([...rows.keys()]);
 const offset=[...child].reduce((s,c)=>(Math.imul(s,31)+c.charCodeAt(0))>>>0,13)%2;
 const next=Array.from({length:6},(_,i)=>(offset+i)%6).find(i=>!used.has("public-"+i));
 const mentorReceipts=events.flatMap(e=>{if(e.kind!=="note"||e.module!=="python-foundations")return [];try{const v=JSON.parse(e.text);return v?.format===M1_RETENTION_FORMAT&&v.child===child&&v.action==="mentor"&&rows.get(v.key)?.external?[v]:[];}catch{return [];}});
 const externalAttempts=[...rows.values()].filter(a=>a.external);
 const pending=[...rows.values()].find(a=>!reviews.has(a.key));
 return {pending,next,dueAt,stage,last,mentorReceipts,externalAttempts,ready:dueAt!==null&&at>=dueAt,externalCount:[...used].filter(k=>k.startsWith("external-")).length,pastPrompts:[...rows.values()].filter(a=>a.external).map(a=>a.prompt)};
}
export function m1RetentionPayload(data){
 const v={...data,format:M1_RETENTION_FORMAT};
 if(!Object.hasOwn(M1_RETENTION_BANK,v.child))throw Error("Unknown concept");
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
 for(const e of events){if(e.kind!=="review"||e.module!=="python-foundations"||day(e.at)!==day(at))continue;
  try{const v=JSON.parse(e.text);if(v.format===M1_RETENTION_FORMAT&&v.action==="attempt"&&v.delayed===true&&Object.hasOwn(M1_RETENTION_BANK,v.child))used.add(v.child+":"+v.key);}catch{}
 }
 return used.size;
}
