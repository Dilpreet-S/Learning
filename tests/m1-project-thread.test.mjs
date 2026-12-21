import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {M1_PROJECT_THREAD} from "../src/learning-engine/m1-project-thread.mjs";
import {M1_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";
test("All authored M1 atoms have a prerequisite-ordered worked checkout stage",()=>{
 const map=JSON.parse(readFileSync(new URL("../curriculum/m1-closure-map.json",import.meta.url)));
 const expected=map.concepts.filter(x=>x.scope==="M1");
 assert.equal(M1_PROJECT_THREAD.length,40);
 assert.deepEqual(M1_PROJECT_THREAD.map(x=>x.id).sort(),expected.map(x=>x.id).sort());
 assert.deepEqual(M1_PROJECT_THREAD.map(x=>x.id).sort(),M1_TRANSFER_TASKS.map(x=>x.child).sort());
 const completed=new Set();
 for(const [i,x] of M1_PROJECT_THREAD.entries()){
  assert.equal(x.predecessor,i?M1_PROJECT_THREAD[i-1].id:null);
  assert.ok(expected.find(y=>y.id===x.id).prerequisites.every(id=>completed.has(id)),x.id);
  assert.ok(x.derive.length>=2&&x.limitation&&x.experiment);
  assert.notEqual(x.source,x.changedSource);
  assert.ok(x.source.length<=4000&&x.changedSource.length<=4000);
  completed.add(x.id);
 }
});
test("Every checkout artifact has two independently stated executable console outcomes",()=>{
 for(const c of M1_PROJECT_THREAD)for(const [source,expected] of [[c.source,c.expected],[c.changedSource,c.changedExpected]]){
  const r=spawnSync("python3",["-I","-c",source],{encoding:"utf8",timeout:5000});
  assert.equal(r.status,0,c.id+" "+r.stderr);
  assert.equal(r.stdout.trim(),expected,c.id);
 }
});
import {M1_OWNERSHIP_COUNTEREXAMPLE,M1_LIFETIME_OBSERVATION} from "../src/learning-engine/m1-project-thread.mjs";
test("Deliberate alias defect and separate weakref observation are actually reproducible",()=>{
 for(const [s,expected]of [[M1_OWNERSHIP_COUNTEREXAMPLE,"3 3 True"],[M1_LIFETIME_OBSERVATION,"True\nTrue"]]){const r=spawnSync("python3",["-I","-c",s],{encoding:"utf8",timeout:5000});assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),expected);}
});
