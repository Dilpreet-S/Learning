import test from "node:test";
import assert from "node:assert/strict";
import {checkoutGoal,checkoutTrace,checkoutContract,checkoutExpressionExample} from "../src/learning-engine/checkout.mjs";
import {spawnSync} from "node:child_process";
test("checkout contract and boundary values",()=>{assert.deepEqual(checkoutGoal(250,175,"sum"),{a:250,b:175,rule:"sum",value:425,correct:true});assert.equal(checkoutGoal(250,175,"average").correct,false);assert.equal(checkoutGoal(0,0,"sum").value,0);assert.throws(()=>checkoutGoal(-1,2,"sum"));});
test("checkout semantic snapshots agree with genuine Python stdout",()=>{for(const [a,b] of [[250,175],[0,0],[0,175],[999,999]]){const frames=Array.from({length:5},(_,i)=>checkoutTrace(a,b,i));assert.deepEqual(frames.map(f=>f.output.length),[0,0,1,1,2]);const p=spawnSync("python3",["-c",frames[4].code.join("\n")],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.deepEqual(p.stdout.trim().split("\n").map(Number),frames[4].output);}});

test("quantity contracts and bare script expressions match actual Python",()=>{
 for(const price of [0,125,250,999])for(let n=0;n<=5;n++){const m=checkoutContract(price,n);const p=spawnSync("python3",["-c",m.code],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(Number(p.stdout),m.total);}
 for(const show of [false,true]){const m=checkoutExpressionExample(show),p=spawnSync("python3",["-c",m.code],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(p.stdout.trim(),m.output);}
 assert.throws(()=>checkoutContract(-1,1));assert.throws(()=>checkoutContract(10,-1));
});