import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {CODING_CHALLENGES,challengeScript,challengeHistory,challengeRecommendation} from "../src/learning-engine/challenges.mjs";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
test("all original and adapted coding challenge references pass real Python tests",()=>{
 assert.equal(CODING_CHALLENGES.length,57);assert.equal(new Set(CODING_CHALLENGES.map(t=>t.id)).size,57);
 for(const t of CODING_CHALLENGES){
  assert.ok(t.requires.every(id=>SPRINT_STOPS.some(s=>s.id===id)));assert.ok(t.tests.length>=3);
  const r=spawnSync("python3",["-c",challengeScript(t,t.solution)],{encoding:"utf8",timeout:3000});
  assert.equal(r.status,0,t.id+" "+r.stderr+" "+r.stdout);assert.match(r.stdout,new RegExp("Passed "+t.tests.length+"/"+t.tests.length+" visible tests"));
 }
 const t=CODING_CHALLENGES[0];assert.notEqual(spawnSync("python3",["-c",challengeScript(t,"return 13")],{encoding:"utf8",timeout:3000}).status,0);
 const copy=CODING_CHALLENGES.find(t=>t.id==="ch12");const bad=spawnSync("python3",["-c",challengeScript(copy,"source.append(extra)\nreturn source")],{encoding:"utf8",timeout:3000});assert.notEqual(bad.status,0);assert.match(bad.stdout,/Input mutated/);
});
test("daily coding recommendations respect prerequisites and use self-reported evidence conservatively",()=>{
 const base=Date.UTC(2026,0,10,12),day=86400000,all=new Set(SPRINT_STOPS.map(s=>s.id));
 assert.equal(challengeRecommendation([],new Set(),base).task,null);
 const first=challengeRecommendation([],new Set(["execution-02"]),base);assert.equal(first.task.id,"ch01");assert.equal(first.level,1);assert.equal(first.eligible.length,1);
 const ev=(id,at,assisted=false,passed=3,daily=false)=>({at,text:JSON.stringify({format:"coding-local-v1",id,source:"return 0",reason:"fixture",passed,total:CODING_CHALLENGES.find(t=>t.id===id).tests.length,assisted,daily})});
 const events=[ev("ch01",base,false,3,true),ev("ch02",base+day),ev("ch03",base+day)];
 assert.equal(challengeRecommendation(events,all,base+day).level,1);
 events.push(ev("ch01",base+2*day));assert.equal(challengeRecommendation(events,all,base+2*day).level,2);
 events.push(ev("ch02",base+3*day,true),ev("ch03",base+3*day,false,0));assert.equal(challengeRecommendation(events,all,base+3*day).level,1);
 assert.equal(challengeRecommendation(events,all,base).done,true);assert.equal(challengeHistory(events).length,6);
});

test("adapted source fixtures preserve provenance and prerequisite gating",()=>{
 const adapted=CODING_CHALLENGES.filter(t=>t.provenance);assert.equal(adapted.length,7);
 for(const t of adapted){assert.equal(t.provenance.license,"MIT");assert.equal(t.provenance.cases.length,t.tests.length);assert.ok(t.provenance.url.includes("2d081737e4914003f1b4c83781652c4b3fa0e3f5"));assert.ok(challengeScript(t,t.solution).includes("Copyright (c) 2014, 2019, 2021 Exercism"));assert.ok(!challengeRecommendation([],new Set(t.requires.slice(1))).eligible.some(x=>x.id===t.id));}
});
