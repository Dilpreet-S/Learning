import test from "node:test";import assert from "node:assert/strict";import {spawnSync} from "node:child_process";
import {M1_PROJECT_THREAD} from "../src/learning-engine/m1-project-thread.mjs";import {M2_PROJECT_BRIDGE_IDS,m2ProjectBridge} from "../src/learning-engine/m2-project-bridge.mjs";
test("M2 uses the actual M1 receipt artifact and prevents partial reservation",()=>{
 const base=M1_PROJECT_THREAD.find(x=>x.id==="modules-13.integration");
 for(const [i,id] of M2_PROJECT_BRIDGE_IDS.entries()){
  const c=m2ProjectBridge(id,M1_PROJECT_THREAD);assert.ok(c.source.startsWith(base.source));
  for(const [variant,source] of [["base",c.source],["changed",c.changedSource]]){
   const r=spawnSync("python3",["-I","-c",source],{encoding:"utf8",timeout:5000});assert.equal(r.status,0,r.stderr);
   const lines=r.stdout.trim().split("\n"),receipt=JSON.parse(lines[0]);assert.deepEqual(receipt.lines,[{sku:"A",quantity:2,unit_cents:130},{sku:"B",quantity:1,unit_cents:175}]);assert.equal(receipt.payable,410);
   assert.equal(lines[1],variant==="changed"&&i<2?"False {'A': 1, 'B': 3}":"True {'A': 8, 'B': 2}");
   if(i>=1)assert.equal(lines[2],variant==="changed"&&i===1?"no dispatch":"receipt-001 410");
   if(i===2)assert.equal(lines[3],variant==="changed"?"unreachable":"['store', 'hub', 'door']");
  }
 }
});
test("A rejected reservation cannot dispatch or route when the route example inputs are edited",()=>{
 const c=m2ProjectBridge("graphs-22.path",M1_PROJECT_THREAD);
 const r=spawnSync("python3",["-I","-c",c.source.replace("stock = {'A': 10, 'B': 3}","stock = {'A': 1, 'B': 3}")],{encoding:"utf8"});
 assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/False \{'A': 1, 'B': 3\}\nno dispatch\nno route without dispatch/);
});
