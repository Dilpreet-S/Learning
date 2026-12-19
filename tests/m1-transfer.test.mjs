import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {M1_TRANSFER_TASKS,m1TransferScript} from "../src/learning-engine/m1-transfer.mjs";
import {SPRINT_STOPS,sprintAssessmentSpec} from "../src/learning-engine/sprint.mjs";
test("M1 atomic transfer bank has unique IDs and genuine Python reference outputs",()=>{
 assert.equal(M1_TRANSFER_TASKS.length,40);assert.equal(M1_TRANSFER_TASKS.filter(t=>t.priority==="P0").length,35);
 assert.equal(new Set(M1_TRANSFER_TASKS.map(t=>t.id)).size,40);
 assert.equal(new Set(M1_TRANSFER_TASKS.map(t=>t.topic)).size,13);
 assert.deepEqual(M1_TRANSFER_TASKS.filter(t=>t.priority==="P0").map(t=>t.child).sort(),sprintAssessmentSpec("month-1-depth").bank.map(q=>q.child).sort());
 for(const t of M1_TRANSFER_TASKS){assert.ok(SPRINT_STOPS.some(s=>s.id===t.topic));assert.ok(t.tests.length>=3);assert.ok(t.trap&&t.why);const p=spawnSync("python3",["-c",m1TransferScript(t,t.solution)],{encoding:"utf8",timeout:5000});assert.equal(p.status,0,t.child+" "+p.stderr+" "+p.stdout);assert.match(p.stdout,/Passed 3\/3 visible tests/);}
 const bad=spawnSync("python3",["-c",m1TransferScript(M1_TRANSFER_TASKS[0],"print(99)")],{encoding:"utf8",timeout:5000});assert.notEqual(bad.status,0);assert.match(bad.stdout,/Passed 0\/3 visible tests/);
});
