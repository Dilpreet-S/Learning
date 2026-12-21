import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";import {M2_SCENES,m2Experiment} from "../src/learning-engine/m2-depth.mjs";import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
test("M2 semantic models cover all twelve groups and agree with Python",()=>{assert.equal(Object.keys(M2_SCENES).length,12);let cases=0;for(const [topic,scenes] of Object.entries(M2_SCENES)){assert.ok(SPRINT_STOPS.some(s=>s.id===topic));for(const [kind] of scenes)for(const v of [0,1]){const m=m2Experiment(topic,kind,v);assert.ok(m.frames.length);assert.ok(m.frames.every(f=>f.view&&f.caption));const p=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:5000});assert.equal(p.status,0,topic+" "+kind+" "+v+" "+p.stderr);assert.equal(p.stdout.trim(),m.output,topic+" "+kind+" "+v);cases++;}}assert.equal(cases,88);});

test("M2 closure mechanisms verify custom arrays, topology, trie and unions against CPython",()=>{
 const cases=[["search-sort-19","merge-sort",[8,3,5,1]],["search-sort-19","merge-sort",[]],["search-sort-19","merge-sort",[4,-2,4,0,8,1,3,2]],["search-sort-19","quick-sort",[1,1,1]],["search-sort-19","quick-sort",[-2,9,1,1]],["graphs-22","path",[]],["graphs-22","path",[0,5]],["trees-21","trie","ca"],["trees-21","trie","dog"],["trees-21","trie","z"],["trees-21","union-find",[[0,1],[1,2],[3,4],[2,4],[0,4]]]];
 for(const [topic,kind,value] of cases){const m=m2Experiment(topic,kind,0,value),r=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:5000});assert.equal(r.status,0,kind+" "+r.stderr);assert.equal(r.stdout.trim(),m.output,kind);assert.ok(m.frames.length);}
 assert.throws(()=>m2Experiment("search-sort-19","merge-sort",0,[100]));
 const m=m2Experiment("search-sort-19","merge-sort",0,[8,3,5,1]);assert.equal(m.output,"[1, 3, 5, 8]");assert.ok(m.frames.some(f=>f.caption.startsWith("Split")));assert.ok(m.frames.some(f=>f.caption.startsWith("Take")));assert.equal(m.frames.at(-1).view.nodes.length,7);
 const path=m2Experiment("graphs-22","path",0,[0,5]);assert.equal(path.output,"['A', 'B', 'E']");assert.deepEqual(path.frames.at(-1).view.path,["A","B","E"]);
});

test("stable merge exposes identity, key-only comparison and left-first ties",()=>{
 const input=[[2,"Z"],[1,"A"],[2,"B"],[1,"Y"]], m=m2Experiment("search-sort-19","merge-sort",1,input);
 assert.equal(m.output,"[[1, 'A'], [1, 'Y'], [2, 'Z'], [2, 'B']]");
 assert.ok(m.frames.some(f=>f.view.type==="merge-runs"&&f.caption.startsWith("Equal priorities")));
 const tie=m.frames.findIndex(f=>f.view.type==="merge-runs"&&f.caption.startsWith("Equal priorities"));
 assert.equal(m.frames[tie].view.chosen,null);assert.equal(m.frames[tie+1].view.chosen,m.frames[tie].view.left[0][1]);
 assert.match(m.frames[tie+1].caption,/left-first keeps earlier arrival/);
 const p=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:5000});
 assert.equal(p.status,0,p.stderr);assert.equal(p.stdout.trim(),m.output);
 const allEqual=m2Experiment("search-sort-19","merge-sort",0,[[0,"Z"],[0,"A"],[0,"Q"]]);
 assert.equal(allEqual.output,"[[0, 'Z'], [0, 'A'], [0, 'Q']]");
 for(const invalid of [[[2,"Z"],[1,"Z"]],[[1,"a"]],[1,[2,"A"]],[[1,"bad"]],[[100,"A"]]])assert.throws(()=>m2Experiment("search-sort-19","merge-sort",0,invalid));
 assert.throws(()=>m2Experiment("search-sort-19","quick-sort",0,input));
});

test("Dispatch story preserves all 12 groups; editable vectors derive projection from the supplied direction",async()=>{
 const {M2_STORY}=await import("../src/learning-engine/m2-depth.mjs");
 assert.deepEqual(Object.keys(M2_STORY),Object.keys(M2_SCENES));
 assert.equal(Object.values(M2_SCENES).flat().length,44);
 const z=m2Experiment("vectors-23","dot",0,[[3,-2],[0,0]]);
 assert.match(z.frames.at(-1).caption,/undefined/);assert.equal(String(z.output),"0");
 assert.equal(z.frames.at(-1).view.arrows.some(a=>a.label==="proj"),false);
 const d=m2Experiment("vectors-23","dot",0,[[3,-2],[0,2]]);
 assert.equal(String(d.output),"-4");
 assert.deepEqual(d.frames.at(-1).view.arrows.find(a=>a.label==="proj").b.map(x=>x+0),[0,-2]);
 assert.deepEqual(d.frames.at(-1).view.arrows.find(a=>a.label==="residual").b,[3,-2]);
 assert.throws(()=>m2Experiment("vectors-23","dot",0,[[4,0],[0,2]]),/integer coordinates/);
});
test("CP015 matrix experiments derive columns, rectangular composition, invalid dimensions, exact fair-coin distribution",async()=>{
 const {M2_CONCEPT_BRIDGES}=await import("../src/learning-engine/m2-depth.mjs");
 assert.deepEqual(Object.keys(M2_CONCEPT_BRIDGES).sort(),Object.values(M2_SCENES).flat().map(s=>s[0]).sort());
 const matrix=m2Experiment("vectors-23","matrix",0,[[[0,-1],[1,0]],[2,1]]);
 assert.equal(matrix.output,"[-1, 2]");assert.deepEqual(matrix.frames.at(-1).view.arrows.at(-1).b,[-1,2]);
 const product=m2Experiment("vectors-23","matrix-product",0,[[[1,2,3]],[[1,0],[0,1],[1,1]]]);
 assert.equal(product.output,"[[4, 5]]");assert.deepEqual(product.frames[0].view.result,[[null,null]]);
 assert.deepEqual(product.frames.at(-1).view.result,[[4,5]]);
 assert.throws(()=>m2Experiment("vectors-23","matrix-product",0,[[[1,2]],[[1,2]]]),/dimensions/);
 assert.throws(()=>m2Experiment("vectors-23","matrix",0,[[[1,2,3],[1,2,3]],[1,2]]),/2×2/);
 const sampling=m2Experiment("probability-24","sampling",0,[4,16,64]);
 for(const f of sampling.frames)assert.ok(Math.abs(f.view.bins.reduce((a,b)=>a+b,0)-1)<1e-12);
 assert.ok(sampling.frames.at(-1).view.bins[5]>sampling.frames[0].view.bins[5]);
 assert.throws(()=>m2Experiment("probability-24","sampling",0,[0,1,3]),/sample sizes/);
 for(const m of [matrix,product,sampling,m2Experiment("probability-24","sampling",0,[3,17,256])]){
  const p=spawnSync("python3",["-c",m.code],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(p.stdout.trim(),m.output);
 }
});
test("CP015 arrays and hash experiments support changed and empty inputs with concrete collision highlights",()=>{
 const cases=[["growth-14","bounds",[[],5],"0"],["arrays-15","scan",[[3,3,5],3],"0"],["arrays-15","scan",[[],1],"-1"],["arrays-15","shift",[[],0,9],"[9]"],["arrays-15","shift",[[2,4],2,9],"[2, 4, 9]"],["hashing-16","bucket",[[1,5,5,9],4],"[[], [1, 5, 5, 9], [], []]"],["hashing-16","rehash",[[1,5,9],3],"[[9], [1], [5]]"]];
 for(const [topic,kind,value,expected] of cases){const m=m2Experiment(topic,kind,0,value),p=spawnSync("python3",["-c",m.code],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);assert.equal(m.output,expected);assert.equal(p.stdout.trim(),expected);}
 const h=m2Experiment("hashing-16","bucket",0,[[1,5,5],4]);
 assert.ok(h.frames.some(f=>f.caption.includes("Collision")));assert.ok(h.frames.some(f=>f.caption.includes("Repeated key")));
 assert.equal(h.frames.at(-1).view.bucket,1);
 assert.throws(()=>m2Experiment("hashing-16","rehash",0,[[1],0]),/capacity/);
 assert.throws(()=>m2Experiment("arrays-15","shift",0,[[1],2,9]),/insertion index/);
});
