import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";import {M1_BOUNDARY_CASES} from "../src/learning-engine/m1-boundary-cases.mjs";import {M1_PROJECT_THREAD} from "../src/learning-engine/m1-project-thread.mjs";
test("All 40 authored M1 concepts have one explicit executable boundary or failure with independently stated outcome",()=>{
 assert.deepEqual(Object.keys(M1_BOUNDARY_CASES).sort(),M1_PROJECT_THREAD.map(c=>c.id).sort());
 for(const c of Object.values(M1_BOUNDARY_CASES)){const r=spawnSync("python3",["-I","-c",c.source],{encoding:"utf8",timeout:5000});if(c.error){assert.notEqual(r.status,0,c.id);assert.match(r.stderr,new RegExp(c.expected),c.id);assert.equal(r.stdout.trim(),c.stdoutBeforeError,c.id+" prior output");}else{assert.equal(r.status,0,c.id+" "+r.stderr);assert.equal(r.stdout.trim(),c.expected,c.id);}}
});
import {focusBoundaryTraceback} from "../src/learning-engine/m1-boundary-cases.mjs";
test("Focused boundary display preserves printed output and actual user traceback without invented frames",()=>{
 const raw='-1 3\nPythonError: Traceback (most recent call last):\n  File "/lib/python313.zip/_pyodide/_base.py", line 411\n  File "<exec>", line 2, in <module>\nZeroDivisionError: integer division or modulo by zero';
 const focus=focusBoundaryTraceback(raw);assert.match(focus,/-1 3\n\nActual traceback excerpt:/);assert.match(focus,/File "<exec>", line 2/);assert.match(focus,/ZeroDivisionError/);assert.doesNotMatch(focus,/_pyodide/);
 assert.equal(focusBoundaryTraceback("ordinary output"),"ordinary output");
});
