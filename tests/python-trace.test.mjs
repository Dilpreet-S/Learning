import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";import {pythonTraceScript,parsePythonTrace} from "../src/learning-engine/python-trace.mjs";
function run(s,references=false){const r=spawnSync("python3",["-c",pythonTraceScript(s,{references})],{encoding:"utf8",timeout:5000});assert.equal(r.status,0,r.stderr);return parsePythonTrace(r.stdout);}
test("Recorded Python events preserve pre-line locals, calls, returns and exceptions",()=>{const r=run("def f(x):\n    y = x+2\n    return y\nprint(f(3))");assert.equal(r.error,null);const call=r.frames.find(f=>f.event==="call"&&f.function==="f");assert.equal(call.locals.x,"3");assert.equal(call.depth,1);const line=r.frames.find(f=>f.event==="line"&&f.function==="f"&&f.line===2);assert.equal(line.locals.y,undefined);const ret=r.frames.find(f=>f.event==="return"&&f.function==="f");assert.equal(ret.detail,"5");assert.equal(ret.locals.y,"5");const e=run("def f():\n    return 1/0\nf()");assert.match(e.error,/ZeroDivisionError/);assert.ok(e.frames.some(f=>f.event==="exception"&&f.detail==="ZeroDivisionError"));const syntax=run("if");assert.match(syntax.error,/SyntaxError/);assert.equal(syntax.frames.length,0);const long=run("for i in range(100):\n    x=i");assert.equal(long.frames.length,40);assert.equal(long.truncated,true);assert.throws(()=>parsePythonTrace("no trace"));});

test("Actual events distinguish rebinding and nested copy from mutation and aliasing",()=>{
 const r=run("from copy import deepcopy\noriginal = [[1]]\nalias = original\nshallow = original.copy()\nseparate = deepcopy(original)\nshallow[0].append(9)\nalias = []\nprint(original, separate)",true);
 const [names,nodes]=r.frames.find(f=>f.event==="line"&&f.line===6).refs;
 assert.equal(names.original,names.alias);
 assert.notEqual(names.original,names.shallow);
 const shared=nodes[names.original][1][0][1];
 const other=nodes[names.separate][1][0][1];
 assert.equal(nodes[names.shallow][1][0][1],shared);
 assert.notEqual(shared,other);
 const [afterNames,afterNodes]=r.frames.at(-1).refs;
 assert.notEqual(afterNames.original,afterNames.alias);
 assert.deepEqual(nodes[shared][1],[["0","1"]],"Captured frames must not change after mutation");
 assert.deepEqual(afterNodes[shared][1],[["0","1"],["1","9"]]);
 assert.deepEqual(afterNodes[other][1],[["0","1"]]);
});
test("Reference snapshots terminate on cycles, preserve identity through dict and tuple, and label clipped data",()=>{
 const r=run("cycle = []\ncycle.append(cycle)\nrow = (cycle,)\nobj = {'row': row}\nwide = [1,2,3,4,5]\nprint(0)",true);
 const [names,nodes,limited]=r.frames.at(-1).refs;
 assert.deepEqual(nodes[names.cycle],["list",[["0",names.cycle]]]);
 assert.deepEqual(nodes[names.obj],["dict",[["'row'",names.row]]]);
 assert.deepEqual(nodes[names.row],["tuple",[["0",names.cycle]]]);
 assert.equal(nodes[names.wide][1].length,4);
 assert.equal(limited,true);
 assert.throws(()=>parsePythonTrace('LEARNING_TRACE_JSON:{"frames":[{"event":"line","line":1,"function":"f","depth":0,"locals":{},"detail":"","refs":[{"x":9},{},false]}],"truncated":false,"error":null}'),/Invalid reference/);
});
test("Replay reserves bounded space under repeated large snapshots",()=>{
 const r=run("items = [['a'*35]*4,['b'*35]*4,['c'*35]*4,['d'*35]*4]\nfor i in range(50):\n    n = i",true);
 assert.equal(r.truncated,true);
 assert.ok(r.frames.length>2 && r.frames.length<40);
});

test("Ordinary execution replay does not hold references for the inspector",()=>{
 const plain=run("items = []\nprint(len(items))");
 assert.ok(plain.frames.some(f=>f.locals.items==="list (0 items)"));
 assert.ok(plain.frames.every(f=>f.refs===undefined));
});
test("Truncated actual replay preserves a separate post-run state without fabricated line events",()=>{
 const r=run("stock = [0]\nfor i in range(100):\n    stock[0] = i\nfinal_count = stock[0]",true);
 assert.equal(r.truncated,true);assert.equal(r.frames.length,40);
 assert.equal(r.final.event,"final");assert.equal(r.final.line,0);assert.equal(r.final.locals.final_count,"99");
 assert.equal(r.final.locals.i,"99");
 const [names,nodes]=r.final.refs;assert.deepEqual(nodes[names.stock],[ "list", [["0","99"]] ]);
 assert.equal(run("x=1").final,null);
 const failure=run("for i in range(100):\n    last=i\nraise ValueError('bad')");
 assert.match(failure.error,/ValueError/);assert.equal(failure.final.locals.last,"99");
 assert.throws(()=>parsePythonTrace('LEARNING_TRACE_JSON:{"frames":[],"truncated":false,"error":null,"final":{"event":"final","line":0,"depth":0,"function":"<module>","locals":{},"detail":""}}'),/Invalid final snapshot/);
});
test("Actual optional caller snapshots show recursion depth and unwind without inventing frames",()=>{
 const src="def f(n):\n    if n == 0: return 1\n    return n * f(n-1)\nprint(f(3))";
 const out=spawnSync("python3",["-c",pythonTraceScript(src,{references:true,stack:true})],{encoding:"utf8",timeout:5000});
 assert.equal(out.status,0,out.stderr);const r=parsePythonTrace(out.stdout);
 const deep=r.frames.find(f=>f.function==="f"&&f.depth===4&&f.event==="call");assert.ok(deep);
 assert.deepEqual(deep.stack.map(x=>x.function),["<module>","f","f","f","f"]);
 assert.deepEqual(deep.stack.slice(1).map(x=>x.locals.n),["3","2","1","0"]);
 const returns=r.frames.filter(f=>f.event==="return"&&f.function==="f");assert.deepEqual(returns.map(f=>f.detail),["1","1","2","6"]);
 assert.equal(run("print(1)").frames.some(x=>x.stack!==undefined),false);
});
test("Optional actual caller snapshot distinguishes a shared container across named scopes",()=>{
 const r=spawnSync("python3",["-c",pythonTraceScript("cart = [1]\ndef edit(rows):\n    rows.append(2)\nedit(cart)",{references:true,stack:true})],{encoding:"utf8",timeout:5000});
 assert.equal(r.status,0,r.stderr);const parsed=parsePythonTrace(r.stdout);
 const f=parsed.frames.find(x=>x.function==="edit"&&x.event==="line");assert.ok(f.refs);assert.equal(f.refs[0].rows,f.refs[0]["caller 1 cart"]);
});
