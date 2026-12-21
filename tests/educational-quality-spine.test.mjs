import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const quality=read("../curriculum/educational-quality-spine.json"), catalog=read("../curriculum/catalog.json");
test("quality contract covers every sprint group in original order with an explicit story hand-off",()=>{
 const ids=quality.groups.map(g=>g.id);
 assert.equal(ids.length,67);
 assert.deepEqual(ids,SPRINT_STOPS.map(s=>s.id));
 assert.equal(new Set(ids).size,67);
 assert.deepEqual([1,2,3,4,5].map(m=>quality.groups.filter(g=>g.month===m).length),[13,12,15,12,15]);
 for(const [i,g] of quality.groups.entries()){
  for(const k of ["obstacle","mechanism","exit_artifact","unfamiliar_transfer","entry_artifact","arc"]) assert.ok(g[k]?.trim().length>13,g.id+" missing "+k);
  if(i) assert.equal(g.entry_artifact,quality.groups[i-1].exit_artifact,g.id+" lost preceding artifact");
  assert.ok(["requires-concept-evidence","pending-depth-review"].includes(g.review_status),g.id+" overstates acceptance");
 }
});
test("long-term requirements preserve source milestones and prerequisite graph, not fabricated coverage",()=>{
 const long=catalog.filter(x=>x.milestone>5);
 assert.deepEqual(quality.long_term.map(x=>x.id).sort(),long.map(x=>x.id).sort());
 for(const ref of long){
  const e=quality.long_term.find(x=>x.id===ref.id);
  assert.deepEqual(e.requires,ref.requires);
  assert.equal(e.milestone,ref.milestone);
  assert.equal(e.review_status,"planned");
  for(const k of ["obstacle","mechanism","unfamiliar_transfer"])assert.ok(e[k].length>25);
 }
 assert.ok(quality.contract.warning.includes("no test count"));
});
import {inspectEducationalReview,M1_SCOPE,CONCEPT_FIELDS} from "../scripts/check-educational-review.mjs";
test("layout pass and reference execution alone cannot clear educational release admission",()=>{
 const sha="a".repeat(40), r=inspectEducationalReview({source_commit:sha,scope:"M1",artifact_sha256:"b".repeat(64),gates:{full_regression:{status:"pass",evidence:"synthetic CI log"}}},sha);
 assert.equal(r.ready,false);
 assert.ok(r.missing.includes("gate.physical_android"));
 assert.ok(r.missing.includes("gate.learner_acceptance"));
 assert.ok(r.missing.includes("gate.mentor_review"));
 assert.ok(r.missing.includes("loops-08.for.mechanism"));
 assert.ok(r.missing.includes("loops-08.for.changed_state"));
 assert.ok(r.missing.includes("loops-08.for.unfamiliar_transfer"));
 assert.ok(r.missing.includes("loops-08.for.retention"));
});
test("exact source identity, complete concept evidence and human gates are all structurally required",()=>{
 // Synthetic complete record solely for testing the admission schema;
 // not used, exported or represented as a real learner review.
 const sha="c".repeat(40), pass={status:"pass",evidence:"synthetic test evidence"};
 const rec={source_commit:sha,scope:"M1",artifact_sha256:"d".repeat(64),concepts:M1_SCOPE.map(c=>({id:c.id,...Object.fromEntries(CONCEPT_FIELDS.map(f=>[f,pass]))})),gates:Object.fromEntries(["full_regression","exact_artifact","runtime_and_license","offline_update_and_sync","physical_android","mentor_review","learner_acceptance","deployment_authorization"].map(f=>[f,pass]))};
 assert.equal(inspectEducationalReview(rec,sha).ready,true);
 assert.equal(inspectEducationalReview(rec,"e".repeat(40)).ready,false);
 rec.concepts[0]={...rec.concepts[0],rendered_evidence:{status:"pending",evidence:""}};
 assert.equal(inspectEducationalReview(rec,sha).ready,false);
});

import {CHECKOUT_FOUNDATIONS} from "../src/learning-engine/checkout-foundations.mjs";
import {REPRESENTATION_SCENES} from "../src/learning-engine/representation.mjs";
const sceneMap=read("../curriculum/m1-rendered-scene-map.json");
test("every M1 atomic concept is mapped to real authored discovery scenes, not a representative group label",()=>{
 assert.deepEqual(sceneMap.concepts.map(c=>c.id).sort(),M1_SCOPE.map(c=>c.id).sort());
 const seen=new Set();
 for(const c of sceneMap.concepts){
  assert.equal(c.group,c.id.split(".")[0]);
  assert.ok(c.scenes.length);
  for(const loc of c.scenes){
   const rows=c.group==="representation-03"?REPRESENTATION_SCENES:CHECKOUT_FOUNDATIONS[c.group]?.scenes;
   if(!rows){assert.ok(loc.kind.startsWith("checkout:"));continue;}
   const row=rows[loc.index];assert.ok(row,loc.kind);
   assert.equal(Array.isArray(row)?row[2]:row.kind,loc.kind);
   seen.add(c.group+":"+loc.index);
  }
 }
 for(const [group,data] of Object.entries(CHECKOUT_FOUNDATIONS))for(const [i] of data.scenes.entries())assert.ok(seen.has(group+":"+i),group+" missing scene "+i);
 for(const [i] of REPRESENTATION_SCENES.entries())assert.ok(seen.has("representation-03:"+i),"unmapped representation "+i);
});
import {educationalScope} from "../scripts/check-educational-review.mjs";
test("future scoped admission uses M2 atomic scope, and blocks months without an atomic map",()=>{
 assert.equal(educationalScope("M2").concepts.length,44);
 assert.equal(educationalScope("M2").groups.length,12);
 for(const scope of ["M3","M4","M5","M12","M16","M24"]){
  const r=inspectEducationalReview({scope,source_commit:"a".repeat(40),artifact_sha256:"b".repeat(64)},"a".repeat(40));
  assert.ok(r.groups.length>0);assert.ok(r.conceptCount>0);assert.equal(educationalScope(scope).scopeStatus,"planned-not-authored-or-reviewed");assert.equal(r.ready,false);
  assert.ok(r.missing.some(x=>x.startsWith("atomic_scope_map")));
 }
});
