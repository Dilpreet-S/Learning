import test from "node:test";
import assert from "node:assert/strict";
import {M1_RETENTION_BANK,m1RetentionPrompt,m1RetentionPlan,m1RetentionPayload} from "../src/learning-engine/m1-retention.mjs";
import {M1_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";
import {emptyState,mergeStates} from "../src/storage-engine/state.mjs";
const child="functions-11.call",day=86400000;
const attempt={action:"attempt",key:"public-0",response:"answer",confidence:4,assisted:false,delayed:false};
const reflect={action:"reflect",key:"public-0",outcome:"sound"};
const ev=(id,at,o,kind="practice")=>({id,at,kind,module:"python-foundations",text:m1RetentionPayload({child,...o}),provenance:"self-reported"});
test("every stable M1 concept gains distinct prompts with no answer field",()=>{
 assert.equal(Object.keys(M1_RETENTION_BANK).length,40);
 for(const t of M1_TRANSFER_TASKS){
  const pair=M1_RETENTION_BANK[t.child];assert.equal(pair.length,6);assert.equal(new Set(pair).size,6);for(const prompt of pair)assert.notEqual(prompt,t.prompt);
 }
});
test("first attempt survives sync duplicate and does not advance on premature delayed attempt",()=>{
 const first=ev("a",1,attempt),late=ev("b",2,{...attempt,response:"revised"}),done=ev("c",3,reflect,"review");
 const state=mergeStates({...emptyState(),events:[first]},{...emptyState(),events:[late]});
 let p=m1RetentionPlan(state.events,child,2);assert.equal(p.pending.response,"answer");assert.equal(p.dueAt,null);
 const early=ev("d",4,{...attempt,key:"public-1",delayed:true},"review");
 p=m1RetentionPlan([...state.events,done,early],child,5);
 assert.equal(p.pending,undefined);assert.equal(p.next,1);assert.equal(p.ready,false);assert.equal(p.dueAt,day+3);
});
test("due distinct evidence advances; assisted reflection remediates; public exhaustion is explicit",()=>{
 const rows=[ev("a",1,attempt),ev("b",2,reflect,"review"),ev("c",day+2,{...attempt,key:"public-1",delayed:true},"review"),
 ev("d",day+3,{...reflect,key:"public-1"},"review")];
 let p=m1RetentionPlan(rows,child,4*day+3);
 assert.equal(p.stage,1);assert.equal(p.dueAt,4*day+3);assert.equal(p.next,2);assert.equal(p.ready,true);
 rows.push(ev("e",4*day+3,{...attempt,key:"external-0",external:true,prompt:"Fresh mentor challenge",assisted:true,delayed:true},"review"));
 rows.push(ev("f",4*day+4,{...reflect,key:"external-0"},"review"));
 p=m1RetentionPlan(rows,child,4*day+5);
 assert.equal(p.stage,0);assert.equal(p.last.strong,false);assert.equal(p.dueAt,5*day+4);assert.equal(p.externalCount,1);
});
test("distinct public variants support all delayed stages without repeating an attempt",()=>{
 const all=[];
 for(const t of M1_TRANSFER_TASKS){
  const prompts=Array.from({length:6},(_,i)=>m1RetentionPrompt(t.child,i));
  assert.equal(new Set(prompts).size,6);
 }
 let at=100,p;
 for(let i=0;i<6;i++){
  p=m1RetentionPlan(all,child,at);
  const key="public-"+p.next;
  all.push(ev("initial-"+i,at,{...attempt,key,delayed:i>0}),ev("judgment-"+i,at+1,{...reflect,key},"review"));
  p=m1RetentionPlan(all,child,at+1);
  assert.equal(p.stage,Math.min(i,4));assert.equal(p.dueAt,at+1+day*[1,3,7,16,35,35][i]);
  at=p.dueAt;
 }
 assert.equal(p.next,undefined);
});
test("private mentor feedback attaches only to an external attempt and never changes scheduling",()=>{
 const external=ev("a",1,{...attempt,key:"external-0",external:true,prompt:"Explain two independent counter objects."});
 const receipt={action:"mentor",key:"external-0",review:"Correct for the ordinary case, but missing repeated-call testing.",correctness:"pass",reasoning:"partial",code:"pass",edge:"fail",mentorAssistance:"not-known"};
 assert.throws(()=>m1RetentionPayload({child,...receipt,review:""}),/Paste actual/);
 assert.throws(()=>m1RetentionPayload({child,...receipt,edge:""}),/rubric/);
 const report=ev("b",2,receipt,"note");
 assert.equal(m1RetentionPlan([report],child,3).mentorReceipts.length,0);
 const combined=mergeStates({...emptyState(),events:[external]},{...emptyState(),events:[report]});
 const p=m1RetentionPlan(combined.events,child,3);
 assert.equal(p.mentorReceipts[0].edge,"fail");assert.equal(p.pending.response,"answer");assert.equal(p.dueAt,null);
});
test("failure-specific remediation survives schedule replay",()=>{
 const p=m1RetentionPlan([ev("a",1,attempt),ev("b",2,{...reflect,outcome:"partial",focus:"boundary"},"review")],child,3);
 assert.equal(p.last.focus,"boundary");assert.equal(p.stage,0);
});
test("same-millisecond synced reflection follows the locked attempt regardless of UUID order",()=>{
 const rows=[ev("z-attempt",100,attempt),ev("a-reflection",100,reflect,"review")];
 const p=m1RetentionPlan(rows,child,100);
 assert.equal(p.pending,undefined);assert.equal(p.dueAt,100+day);
});
import {m1RetentionReviewUsed} from "../src/learning-engine/m1-retention.mjs";
test("delayed transfer consumes a shared daily review slot once, not on reflection",()=>{
 const at=new Date(2026,0,3,12,0,0).getTime();
 const rows=[ev("a",at,{...attempt,delayed:true},"review"),ev("dup",at+1,{...attempt,delayed:true},"review"),ev("b",at+2,reflect,"review"),ev("c",at-day,{...attempt,key:"public-1",delayed:true},"review")];
 assert.equal(m1RetentionReviewUsed(rows,at),1);
});

import {M1_RETENTION_CONTEXTS} from "../src/learning-engine/m1-retention-contexts.mjs";
test("240 unique self-contained public prompts use different family ids per concept",()=>{
 const rows=Object.values(M1_RETENTION_CONTEXTS).flat();
 assert.equal(rows.length,240);assert.equal(new Set(rows.map(x=>x.prompt)).size,240);
 for(const r of Object.values(M1_RETENTION_CONTEXTS))assert.equal(new Set(r.map(x=>x.family)).size,6);
});
