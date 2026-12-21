import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";import {CHECKOUT_FOUNDATIONS,checkoutFoundationTrace,checkoutSequenceBridge,checkoutCoreExample,checkoutCollectionExample,M1_FINAL_DEPTH,m1FinalExample} from "../src/learning-engine/checkout-foundations.mjs";
test("ten foundation topics have connected sequential scenes",()=>{assert.equal(Object.keys(CHECKOUT_FOUNDATIONS).length,10);assert.equal(Object.values(CHECKOUT_FOUNDATIONS).reduce((n,s)=>n+s.scenes.length,0),142);});
test("semantic trace stdout agrees with Python for boundaries and flags",()=>{for(const [id,s] of Object.entries(CHECKOUT_FOUNDATIONS))for(const n of [0,4,5,10,15])for(const member of (["boolean-06","references-10","functions-11","exceptions-12"].includes(id)?[false,true]:[true])){const frames=Array.from({length:s.traceCount},(_,i)=>checkoutFoundationTrace(id,n,member,i));const m=frames.at(-1),p=spawnSync("python3",["-c",m.lines.join("\n")],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(p.stdout,m.output+"\n");assert.ok(frames.every(f=>f.line>=0&&f.line<f.lines.length));}});
test("binding and branch traces preserve previous values and skipped output",()=>{const a=checkoutFoundationTrace("variables-04",5,true,2);assert.equal(a.old,5);assert.equal(a.price,5);assert.equal(a.result,7);assert.equal(checkoutFoundationTrace("variables-04",5,true,3).price,7);assert.equal(checkoutFoundationTrace("conditions-07",4,true,2).output,"REGULAR");assert.equal(checkoutFoundationTrace("conditions-07",5,true,2).output,"DISCOUNT");});

test("loop prefix total and shared versus separate list mutation",()=>{for(let step=0;step<5;step++){const m=checkoutFoundationTrace("loops-08",5,true,step);assert.equal(m.total,m.items.slice(0,m.k).reduce((a,b)=>a+b,0));}const a=checkoutFoundationTrace("references-10",5,false,2),b=checkoutFoundationTrace("references-10",5,true,2);assert.deepEqual(a.raw,[5,4,9]);assert.deepEqual(b.raw,[5,4]);assert.deepEqual(b.work,[5,4,9]);});

test("function return differs from print and error handler continues",()=>{assert.equal(checkoutFoundationTrace("functions-11",5,true,3).output,"");assert.equal(checkoutFoundationTrace("functions-11",5,false,4).output,"7\nNone");assert.equal(checkoutFoundationTrace("exceptions-12",5,false,3).output,"invalid\ndone");});

test("CP-007 core examples: all choices and representative boundaries agree with real Python",()=>{
 const kinds={"p-identifier":4,"p-unpack":2,"p-subtract":1,"p-ceil":1,"p-divzero":2,"p-comparisons":7,"p-truthtable":1,"p-membership":4,"p-guard":2,"p-conditional":1};
 for(const [kind,variants] of Object.entries(kinds))for(let v=0;v<variants;v++)for(const n of [0,4,5,10,15])for(const member of ["p-truthtable","p-conditional"].includes(kind)?[false,true]:[true]){
  const m=checkoutCoreExample(kind,n,member,v),p=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:3000});
  if(m.error){assert.notEqual(p.status,0,kind);assert.match(p.stderr,new RegExp(m.error));}
  else{assert.equal(p.status,0,kind+" "+p.stderr);assert.equal(p.stdout.trim(),m.output,kind+" "+n+" "+v);}
 }
});

test("Week 3 collection models match actual Python outputs and errors",()=>{
 const kinds={"c-range":4,"c-nested":2,"c-enumerate":2,"c-slice":4,"c-edit":4,"c-comp":2,"c-zip":2,"c-dict":4,"c-hash":3,"c-set":3,"c-text":3,"c-tuple":2};
 for(const [kind,variants] of Object.entries(kinds))for(let v=0;v<variants;v++)for(const n of [0,4,5,15]){
  const m=checkoutCollectionExample(kind,n,v),p=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:3000});
  if(m.error){assert.notEqual(p.status,0,kind);assert.match(p.stderr,new RegExp(m.error));}
  else{assert.equal(p.status,0,kind+" "+p.stderr);assert.equal(p.stdout.trim(),m.output,kind+" "+n+" "+v);}
 }
});

test("consolidated M1 final depth examples match CPython",()=>{for(const [id,g] of Object.entries(M1_FINAL_DEPTH))for(const [kind,scene] of Object.entries(g))for(const [i] of scene.cases.entries()){const m=m1FinalExample(id,kind,i),p=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:5000});if(m.error){assert.notEqual(p.status,0,kind);assert.match(p.stderr,new RegExp(m.error));}else{assert.equal(p.status,0,kind+" "+p.stderr);assert.equal(p.stdout.trim(),m.output,kind+" "+i);}}});

test("Lists and bounds come before visiting items; the editable bridge matches CPython",()=>{
 const scenes=CHECKOUT_FOUNDATIONS["loops-08"].scenes;
 assert.deepEqual(scenes.slice(0,2).map(s=>s[2]),["basket","visit"]);
 for(const first of [0,5,15])for(const count of [0,1,2,3])for(const index of [0,1,2,3]){
  const m=checkoutSequenceBridge(first,count,index);
  const r=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:5000});
  assert.equal(r.status,m.found?0:1);
  assert.equal(r.stdout,m.found?count+"\n"+m.value+"\n":count+"\n");
  if(!m.found)assert.match(r.stderr,/IndexError/);
  assert.doesNotMatch(m.code,/\bfor\b/);
 }
 assert.throws(()=>checkoutSequenceBridge(5,4,0),/Invalid/);
});

test("checkout story basket size carries through the trace and actual Python",()=>{
 for(const count of [0,1,2,3]){
  const frames=Array.from({length:count+2},(_,i)=>checkoutFoundationTrace("loops-08",5,true,i,count));
  assert.equal(frames[0].items.length,count);assert.equal(frames[0].total,0);
  const end=frames.at(-1);assert.equal(end.output,String([5,4,2].slice(0,count).reduce((a,b)=>a+b,0)));
  const p=spawnSync("python3",["-c",end.lines.join("\n")],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(p.stdout.trim(),end.output);
  assert.throws(()=>checkoutFoundationTrace("loops-08",5,true,count+2,count));
 }
});
