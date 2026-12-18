import assert from "node:assert/strict";
import {capDefinedMemory} from "./wasm-limit.mjs";
// (module (memory (export "m") 1 4))
const fixture=Buffer.from([0,97,115,109,1,0,0,0,5,4,1,1,1,4,7,5,1,1,109,2,0]);
const capped=capDefinedMemory(fixture,2);
assert.equal(capped.initialPages,1);
assert.equal(capped.originalMaximumPages,4);
assert.equal(capped.maximumPages,2);
const mem=new WebAssembly.Instance(new WebAssembly.Module(capped.bytes)).exports.m;
assert.equal(mem.grow(1),1);
assert.throws(()=>mem.grow(1),RangeError);
assert.throws(()=>capDefinedMemory(fixture,5),/Incompatible/);
assert.throws(()=>capDefinedMemory(Buffer.from([0,97,115,109,1,0,0,0])),/No defined memory/);
// (module (import "e" "m" (memory 1 4)))
const imported=Buffer.from([0,97,115,109,1,0,0,0,2,9,1,1,101,1,109,2,1,1,4]);
assert.throws(()=>capDefinedMemory(imported,2),/Imported memory unsupported/);
console.log("PASS: WASM binary cap, engine-enforced growth refusal and fail-closed unsupported cases");
