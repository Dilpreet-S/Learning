import test from "node:test";import assert from "node:assert/strict";
import {M2_RETENTION_CONTEXTS} from "../src/learning-engine/m2-retention-contexts.mjs";
import {M2_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";
import {M1_RETENTION_BANK,TRANSFER_RETENTION_BANK,m1RetentionPayload,m1RetentionPlan,m1RetentionReviewUsed,m1RetentionReviewedToday} from "../src/learning-engine/m1-retention.mjs";
test("M2 has six distinct public problem families for every original transfer concept; M1 bank unchanged",()=>{
 assert.equal(Object.keys(M1_RETENTION_BANK).length,40);
 assert.equal(Object.keys(TRANSFER_RETENTION_BANK).length,84);
 assert.deepEqual(Object.keys(M2_RETENTION_CONTEXTS).sort(),M2_TRANSFER_TASKS.map(t=>t.child).sort());
 const prompts=new Set();
 for(const [child,rows] of Object.entries(M2_RETENTION_CONTEXTS)){
  assert.equal(rows.length,6);assert.equal(new Set(rows.map(x=>x.family)).size,6);
  for(const r of rows){assert.ok(r.prompt.length>30&&r.family);assert.ok(!prompts.has(r.prompt));prompts.add(r.prompt);assert.notEqual(r.prompt,M2_TRANSFER_TASKS.find(t=>t.child===child).prompt);}
 }
 assert.equal(prompts.size,264);
});
const child="graphs-22.bfs",day=86400000,base=4000000000;
const row=(id,at,kind,o,module="dsa-core")=>({id,at,kind,module,text:m1RetentionPayload({child,...o}),provenance:"self-reported"});
const attempt={action:"attempt",key:"external-0",external:true,prompt:"A new route in a ferry network",response:"I used a queue and visited set",confidence:5,assisted:false};
const assess={action:"mentor",key:"external-0",attemptEventId:"attempt",review:"The explanation omitted the proof that the queue visits by increasing distance.",correctness:"pass",reasoning:"partial",edge:"pass",code:"pass",mentorAssistance:"unassisted"};
test("M2 weakness overrides sound self-report, isolates module and uses shared review budget",()=>{
 const events=[row("attempt",base,"practice",attempt),row("reflect",base+1,"review",{action:"reflect",key:"external-0",outcome:"sound"}),row("assessment",base+2,"note",assess)];
 assert.equal(m1RetentionPlan(events,child,base+3).mentorStatus.status,"remediation");
 assert.equal(m1RetentionPlan(events,child,base+3).dueAt,base+2);
 assert.equal(m1RetentionPlan(events.map(e=>({...e,module:"python-foundations"})),child,base+3).mentorStatus,null);
 const later=base+day+1;
 events.push(row("public",later,"review",{...attempt,key:"public-1",external:false,delayed:true}),row("reflection",later+1,"review",{action:"reflect",key:"public-1",outcome:"sound"}));
 assert.equal(m1RetentionPlan(events,child,later+2).mentorStatus.status,"remediation");
 assert.equal(m1RetentionReviewUsed(events,later),1);assert.equal(m1RetentionReviewedToday(events,child,later),true);
 const m1={id:"m1",kind:"review",module:"python-foundations",at:later,text:m1RetentionPayload({...attempt,child:"functions-11.call",external:false,delayed:true,key:"public-2"}),provenance:"self-reported"};
 assert.equal(m1RetentionReviewUsed([...events,m1],later),2);
 const freshAt=later+day;
 events.push(row("fresh",freshAt,"review",{...attempt,key:"external-1",prompt:"A novel grid maze with blocked exits",delayed:true}),row("fresh-reflect",freshAt+1,"review",{action:"reflect",key:"external-1",outcome:"sound"}),row("fresh-assess",freshAt+2,"note",{...assess,key:"external-1",attemptEventId:"fresh",reasoning:"pass",review:"Correct reasoning, code and boundary; no assistance."}));
 assert.equal(m1RetentionPlan(events,child,freshAt+3).mentorStatus.status,"reviewed-pass");
 assert.equal(m1RetentionPlan(events,child,freshAt+3).reviewedTransfer,false);
});
