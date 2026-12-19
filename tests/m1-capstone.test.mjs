import test from "node:test";
import assert from "node:assert/strict";
import {m1CapstoneSnapshot} from "../src/learning-engine/m1-transfer.mjs";
import {sprintProgress} from "../src/learning-engine/sprint.mjs";

test("M1 capstone saves original reasoning, code, confidence and feedback provenance without granting credit",()=>{
 const input={source:"print(1)",reasoning:"An empty input is valid.",confidence:3,assisted:false,ranChecks:true};
 const first=m1CapstoneSnapshot(input);
 input.source="print(2)";
 assert.equal(first.build.source,"print(1)");
 assert.equal(first.body,"An empty input is valid.");
 assert.deepEqual([first.build.confidence,first.build.assisted,first.build.ranChecks],[3,false,true]);
 assert.equal(first.build.evidence,"public-formative-ungraded");
 const state=sprintProgress([{id:"fixture",at:1,text:JSON.stringify(first)}]);
 assert.equal(state.journal.length,1);
 assert.equal(state.completed.size,0);
 assert.equal(state.attempts.length,0);
 assert.throws(()=>m1CapstoneSnapshot({...input,confidence:0}),/confidence/);
 assert.throws(()=>m1CapstoneSnapshot({...input,reasoning:" "}),/explanation/);
 assert.throws(()=>m1CapstoneSnapshot({...input,source:String.fromCharCode(34).repeat(5000),reasoning:String.fromCharCode(34).repeat(1000)}),/too long/);
});
