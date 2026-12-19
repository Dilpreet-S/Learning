import test from "node:test";
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {reuseObservedTrace} from "../src/classroom/reuse-proof-ui.mjs";
const run=s=>execFileSync("python3",["-c",reuseObservedTrace(s)],{encoding:"utf8"});
test("observed CPython line, call, return and exception events are not semantic predictions",()=>{
 const ret=run("def add_fee(price):\n    return price + 2\nresult = add_fee(5)\nprint(result)");
 assert.match(ret,/CALL \| add_fee/);assert.match(ret,/RETURN \| add_fee .* -> 7/);assert.match(ret,/CONSOLE:\n7\n/);
 const out=run("def add_fee(price):\n    print(price + 2)\nresult = add_fee(5)\nprint(result)");
 assert.match(out,/RETURN \| add_fee .* -> None/);assert.match(out,/CONSOLE:\n7\nNone\n/);
 const err=run("print(2 / 0)");assert.match(err,/EXCEPTION .*ZeroDivisionError/);assert.match(err,/ERROR: ZeroDivisionError/);
});
