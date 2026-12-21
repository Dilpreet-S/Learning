import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";import {M2_TRANSFER_TASKS,m1TransferScript} from "../src/learning-engine/m1-transfer.mjs";import {M2_SCENES} from "../src/learning-engine/m2-depth.mjs";import {sprintAssessmentSpec,sprintCheckpointGrade,SPRINT_QUESTIONS} from "../src/learning-engine/sprint.mjs";
test("M2 complete-script transfer bank covers all modeled scenes and passes reference fixtures",()=>{assert.equal(M2_TRANSFER_TASKS.length,44);assert.deepEqual(M2_TRANSFER_TASKS.map(t=>t.child).sort(),Object.entries(M2_SCENES).flatMap(([topic,scenes])=>scenes.map(s=>topic+"."+s[0])).sort());for(const t of M2_TRANSFER_TASKS){assert.equal(t.tests.length,3);const p=spawnSync("python3",["-c",m1TransferScript(t,t.solution)],{encoding:"utf8",timeout:5000});assert.equal(p.status,0,t.id+" "+p.stderr+" "+p.stdout);assert.match(p.stdout,/Passed 3\/3 visible tests/);}});

test("M2 depth assessment has separate stable IDs and matches each authored child",()=>{const s=sprintAssessmentSpec("month-2-depth-v2");assert.equal(s.bank.length,44);assert.equal(s.pass,80);assert.equal(sprintAssessmentSpec("month-2-depth").bank.length,39);assert.deepEqual(s.bank.map(q=>q.child).sort(),M2_TRANSFER_TASKS.map(t=>t.child).sort());assert.ok(s.bank.every(q=>!SPRINT_QUESTIONS.some(x=>x.id===q.id)));const answers=Object.fromEntries(s.bank.map(q=>[q.id,{answer:q.correct,reason:q.reason,confidence:4}]));const r=sprintCheckpointGrade(answers,false,s.id);assert.equal(r.score,88);assert.equal(r.passed,true);assert.equal(sprintAssessmentSpec("month-2").bank.length,12);});

test("stable merge fixtures reject two convincing but incorrect implementations",()=>{
 const task=M2_TRANSFER_TASKS.find(t=>t.id==="m2-search-sort-19.merge-sort");
 const incorrect=[task.solution.replace("left[i][0] <= right[j][0]","left[i][0] < right[j][0]"),task.solution.replace("left[i][0] <= right[j][0]","left[i] <= right[j]")];
 for(const source of incorrect){
  const result=spawnSync("python3",["-c",m1TransferScript(task,source)],{encoding:"utf8",timeout:5000});
  assert.equal(result.status,1);assert.match(result.stdout,/FAIL case 1/);assert.match(result.stdout,/FAIL case 3/);
 }
});
