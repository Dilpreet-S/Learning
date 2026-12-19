import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {M1_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";
import {M1_DEPTH_CHECKPOINT,SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
import {CHECKOUT_FOUNDATIONS} from "../src/learning-engine/checkout-foundations.mjs";

const map=JSON.parse(readFileSync(new URL("../curriculum/m1-closure-map.json",import.meta.url),"utf8"));
test("M1 prerequisites form a closed, acyclic concept map without promises of mastery",()=>{
 const nodes=new Map(map.concepts.map(c=>[c.id,c]));
 assert.equal(nodes.size,map.concepts.length);
 const done=new Set(),active=new Set();
 function visit(id){
  assert.ok(nodes.has(id),"Unknown prerequisite "+id);
  assert.ok(!active.has(id),"Circular prerequisite "+id);
  if(done.has(id))return;
  active.add(id);for(const d of nodes.get(id).prerequisites)visit(d);active.delete(id);done.add(id);
 }
 for(const id of nodes.keys())visit(id);
 assert.deepEqual(nodes.get("loops-08.for").prerequisites,["collections-09.sequence","conditions-07.branch"]);
 assert.deepEqual(CHECKOUT_FOUNDATIONS["loops-08"].scenes.slice(0,2).map(x=>x[2]),["basket","visit"]);
 assert.equal(nodes.get("functions-11.recursion").scope,"M2");
 assert.equal(nodes.get("modules-13.async").scope,"later");
});
test("Every M1 concept has one authored script and every core concept has its own checkpoint question",()=>{
 const m1=map.concepts.filter(c=>c.scope==="M1");
 const core=m1.filter(c=>c.priority==="P0");
 assert.equal(new Set(M1_TRANSFER_TASKS.map(t=>t.child)).size,M1_TRANSFER_TASKS.length);
 assert.deepEqual(m1.map(c=>c.id).sort(),M1_TRANSFER_TASKS.map(t=>t.child).sort());
 assert.deepEqual(core.map(c=>c.id).sort(),M1_DEPTH_CHECKPOINT.map(q=>q.child).sort());
 assert.deepEqual([...new Set(m1.map(c=>c.id.split(".")[0]))].sort(),SPRINT_STOPS.slice(0,13).map(s=>s.id).sort());
});
