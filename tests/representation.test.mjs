import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";import {REPRESENTATION_SCENES,representationBits,representationEncoding,representationUtf8,representationSignedWeights,representationPython,representationSigned,representationPrecision} from "../src/learning-engine/representation.mjs";
test("binary group weights and all one-byte patterns",()=>{for(let w=1;w<=8;w++)for(let n=0;n<2**w;n++){const a=representationBits(n,w);assert.equal(a.reduce((s,x)=>s+x.bit*x.weight,0),n);assert.equal(a.map(x=>x.bit).join(""),n.toString(2).padStart(w,"0"));}assert.throws(()=>representationBits(256,8));});
test("character code and UTF-8",()=>{assert.deepEqual(representationEncoding("3"),{point:51,hex:"U+0033",bytes:[51]});assert.deepEqual(representationEncoding("é").bytes,[195,169]);assert.deepEqual(representationEncoding("₹").bytes,[226,130,185]);});
test("all three Python examples match real stdout",()=>{for(const m of ["number","text","convert"]){const x=representationPython(3,5,m);const p=spawnSync("python3",["-c",x.code],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(p.stdout,x.output+"\n");}assert.equal(REPRESENTATION_SCENES.length,16);});

test("signed interpretation and precision examples agree with Python",()=>{
 for(let n=0;n<16;n++){const m=representationSigned(n);const p=spawnSync("python3",["-c","print(int('"+m.bits+"',2) - "+(n>=8?16:0)+")"],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(Number(p.stdout),m.signed);}
 for(const mode of ["float","cents","decimal"]){const m=representationPrecision(mode),p=spawnSync("python3",["-c",m.code],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(p.stdout.trim(),m.output);}
});
test("UTF-8 marker and payload breakdown round-trips scalars and matches CPython at length boundaries",()=>{
 const points=[0,51,127,128,233,2047,2048,0x20b9,0xd7ff,0xe000,0xffff,0x10000,0x1f642,0x10ffff];
 for(const point of points){
  const m=representationUtf8(String.fromCodePoint(point));
  const result=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:5000});
  assert.equal(result.status,0,result.stderr);
  assert.equal(result.stdout,m.hex+"\n1\n"+m.bytes.length+"\n"+m.rows.map(x=>x.hex).join(" ")+"\n");
  assert.equal(parseInt(m.rows.map(x=>x.payload).join(""),2),point);
  assert.equal(m.rows[0].prefix,["","0","110","1110","11110"][m.bytes.length]);
  assert.ok(m.rows.slice(1).every(row=>row.prefix==="10"&&row.payload.length===6));
 }
 for(const input of ["","AB","e\u0301","\ud800"])assert.throws(()=>representationUtf8(input));
});
test("Signed and unsigned calculations use the same bits with a different leftmost weight",()=>{
 const m=representationSignedWeights(15);
 assert.equal(m.unsignedExpression,"8 + 4 + 2 + 1");
 assert.equal(m.signedExpression,"−8 + 4 + 2 + 1");
 assert.equal(m.unsigned,15);
 assert.equal(m.signed,-1);
 assert.equal(representationSignedWeights(8).signedExpression,"−8");
 assert.equal(representationSignedWeights(7).signedExpression,"4 + 2 + 1");
});
