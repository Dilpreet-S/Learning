// F2: generic learning prompts, local baseline and practice contracts.
export const TRACE_DRILLS = [
 {id:"alias-append",code:"a = [4]\nb = a\nb.append(9)\nprint(a, b)",choices:["[4] [4, 9]","[4, 9] [4, 9]","[13] [13]"],correct:1,why:"Both names refer to the same list. append mutates that object."},
 {id:"alias-concat",code:"a = [4]\nb = a\nb = b + [9]\nprint(a, b)",choices:["[4] [4, 9]","[4, 9] [4, 9]","[13] [13]"],correct:0,why:"List concatenation creates a new list; assignment rebinds b."},
 {id:"alias-copy",code:"a = [2, 6]\nb = a.copy()\nb.append(8)\nprint(a, b)",choices:["[2, 6, 8] [2, 6, 8]","[2, 6] [2, 6, 8]","[2, 6] [8]"],correct:1,why:"copy creates a separate outer list. This flat list has no nested mutable objects."}
];
export function readBaseline(event){
 if(!event||event.kind!=="assessment"||event.module!=="diagnostic-baseline")throw new Error("Choose a diagnostic baseline file");
 const b=JSON.parse(event.text);
 if(!b||b.format!=="learning-diagnostic-v1"||!Array.isArray(b.items)||b.items.length!==35)throw new Error("Invalid diagnostic baseline");
 const ids=new Set();
 for(const i of b.items){
  if(!i||!Number.isInteger(i.q)||i.q<1||i.q>35||ids.has(i.q)||![0,1,2].includes(i.score)||typeof i.domain!=="string"||typeof i.topic!=="string"||typeof i.observation!=="string"||!(i.confidence===null||[1,2,3,4,5,"1-2"].includes(i.confidence)))throw new Error("Invalid diagnostic item");
  ids.add(i.q);
 }
 if(!Array.isArray(b.observations)||b.observations.some(x=>typeof x!=="string")||!Array.isArray(b.priorities)||b.priorities.some(x=>typeof x!=="string"))throw new Error("Invalid coaching observations");
 return b;
}
export function baselineSummary(b){
 const domains=Object.create(null);let total=0,highPartial=0,missingConfidence=0;
 for(const i of b.items){const d=domains[i.domain]??={earned:0,possible:0};d.earned+=i.score;d.possible+=2;total+=i.score;if(i.confidence===5&&i.score<2)highPartial++;if(i.confidence===null)missingConfidence++;}
 return {total,possible:2*b.items.length,domains,highPartial,missingConfidence};
}
export function practiceResult({drillId,choice,reason,confidence,at}){
 const drill=TRACE_DRILLS.find(d=>d.id===drillId);
 if(!drill||!Number.isInteger(choice)||choice<0||choice>=drill.choices.length||typeof reason!=="string"||!reason.trim()||reason.length>2000||![1,2,3,4,5].includes(confidence)||!Number.isSafeInteger(at)||at<0)throw new Error("Select an output, explain your reasoning and rate confidence.");
 return {format:"trace-practice-v1",drillId,choice,reason:reason.trim(),confidence,correct:choice===drill.correct,dueAt:at+86400000,reviewStage:0,provenance:"self-reported"};
}
export function traceFrame(mode,stage,value,added){
 if(!["append","concat"].includes(mode)||![0,1,2].includes(stage)||!Number.isInteger(value)||!Number.isInteger(added))throw new Error("Invalid trace");
 return {a:stage===2&&mode==="append"?[value,added]:[value],b:stage===0?null:stage===2?[value,added]:[value],shared:stage>0&&!(stage===2&&mode==="concat"),line:["a = ["+value+"]","b = a",mode==="append"?"b.append("+added+")":"b = b + ["+added+"]"][stage]};
}
export function nextTracePractice(events){
 const last=new Map();
 for(const e of events){if(e.kind!=="practice"||e.module!=="python-foundations")continue;try{const p=JSON.parse(e.text);if(p.format==="trace-practice-v1"&&TRACE_DRILLS.some(d=>d.id===p.drillId)&&Number.isFinite(p.dueAt)&&typeof p.correct==="boolean"){const old=last.get(p.drillId);if(!old||e.at>=old.at)last.set(p.drillId,{...p,at:e.at});}}catch{}}
 return {completed:last.size,next:TRACE_DRILLS.find(d=>!last.has(d.id))?.id??null,due:[...last.values()].sort((a,b)=>a.dueAt-b.dueAt)[0]?.dueAt??null};
}
