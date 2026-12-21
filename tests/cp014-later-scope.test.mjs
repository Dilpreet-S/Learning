import {readFileSync} from "node:fs";
import {test} from "node:test";
import assert from "node:assert/strict";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
import {LATER_SCOPE,VISUAL_CONTRACTS,ADVANCED_HANDOFF,RUBRIC} from "../curriculum/cp014-later-scope.mjs";
const load=name=>JSON.parse(readFileSync(new URL("../curriculum/"+name,import.meta.url)));
const spine=load("educational-quality-spine.json").groups, catalog=load("catalog.json");
const early=new Set(spine.filter(g=>g.month<3).map(x=>x.id));
const grouped=new Map(LATER_SCOPE.map(g=>[g.group,g]));
test("unique exact 42 later sprint groups plus all nine advanced milestones",()=>{
 const sprint=spine.filter(g=>g.month>=3).map(g=>g.id), long=catalog.filter(g=>[12,16,24].includes(g.milestone)).map(g=>g.id);
 assert.equal(sprint.length,42);assert.equal(long.length,9);
 assert.equal(grouped.size,LATER_SCOPE.length);
 assert.deepEqual([...grouped.keys()].sort(),[...sprint,...long].sort());
 assert.deepEqual(SPRINT_STOPS.filter(s=>!early.has(s.id)).map(s=>s.id).sort(),sprint.sort());
 assert.deepEqual(Object.keys(ADVANCED_HANDOFF).sort(),long.sort());
 const ns=LATER_SCOPE.flatMap(g=>g.concepts.map(c=>c.id));assert.equal(new Set(ns).size,ns.length);
});
test("every group is planned, specifies a changed condition, and has a narrative and novel transfer",()=>{
 for (const g of LATER_SCOPE) {
  assert.equal(g.status,"planned");assert.ok(VISUAL_CONTRACTS[g.visual]);assert.ok(g.experiment.length>35);assert.ok(g.concepts.length>=2);
  for(const c of g.concepts) assert.equal(c.status,"planned");
  const s=spine.find(x=>x.id===g.group);
  const [entry,exit,transfer]=s?[s.entry_artifact,s.exit_artifact,s.unfamiliar_transfer]:ADVANCED_HANDOFF[g.group];
  assert.ok(entry && exit && transfer && entry!==exit);
 }
 assert.ok(RUBRIC.retention.includes("Delayed new problem"));
});
test("atomic DAG has no missing dependency/cycles and reaches existing M1/M2 without synthetic placeholders",()=>{
 const deps=new Map([...early].map(id=>[id,SPRINT_STOPS.find(s=>s.id===id).requires]));
 for (const g of LATER_SCOPE){
  deps.set(g.group,g.concepts.map(c=>c.id));
  for (const c of g.concepts) deps.set(c.id,c.prerequisites);
 }
 const memo=new Map();
 const walk=(id,active=new Set())=>{
  assert.ok(deps.has(id),"missing "+id);assert.ok(!active.has(id),"cycle "+id);
  if(early.has(id))return new Set([id]);
  if(memo.has(id))return memo.get(id);
  const next=new Set(active).add(id);
  const leaves=new Set(deps.get(id).flatMap(d=>[...walk(d,next)]));memo.set(id,leaves);return leaves;
 };
 for (const g of LATER_SCOPE) assert.ok(walk(g.group).size,"no early bridge: "+g.group);
});
