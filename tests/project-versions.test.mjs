import test from "node:test";import assert from "node:assert/strict";
import {projectVersionRecord,projectVersions,projectDraftFromVersion,validateProjectDraft} from "../src/learning-engine/project-versions.mjs";
import {mergeStates,encryptState,decryptState} from "../src/storage-engine/state.mjs";
import {sealSyncState,openSyncState,syncKeys} from "../src/storage-engine/sync.mjs";
const event=(id,record,at)=>({id,kind:"note",module:"python-foundations",at,text:JSON.stringify(record),provenance:"self-reported"});
test("Project snapshots preserve private branches, source, provenance and parents under merge, encrypted backup and sync",async()=>{
 const a=event("a",projectVersionRecord({concept:"computation-01.goal",source:"print(425)"}),1);
 const b=event("b",projectVersionRecord({concept:"computation-01.contract",source:"print(0)",parent:"a"}),2);
 const c=event("c",projectVersionRecord({concept:"computation-01.contract",source:"print(175)",parent:"a",basis:"reference-derived"}),3);
 const merged=mergeStates({schema:1,events:[a,b]},{schema:1,events:[a,c]});const versions=projectVersions(merged.events);
 assert.deepEqual(versions.map(v=>[v.id,v.parent]),[["a",null],["b","a"],["c","a"]]);
 assert.equal(versions[2].basis,"reference-derived");
 assert.deepEqual(projectVersions((await decryptState(await encryptState(merged,"test-long-passphrase"),"test-long-passphrase")).events),versions);
 const {key}=await syncKeys("ab".repeat(32));assert.deepEqual(projectVersions((await openSyncState(await sealSyncState(merged,key),key)).events),versions);
 const draft=projectDraftFromVersion(versions[1]);assert.ok(validateProjectDraft(draft));draft.source="changed";assert.equal(versions[1].source,"print(0)");
 assert.throws(()=>projectVersionRecord({concept:"computation-01.goal",source:"x".repeat(8001)}));assert.throws(()=>projectVersionRecord({concept:"computation-01.goal",source:"x",parent:"/bad"}));
 assert.equal(projectVersions([{kind:"practice",module:"python-foundations",text:a.text}]).length,0);
});

test("Larger workspace scripts fit the existing event envelope without weakening replay or archive bounds",()=>{
 const source="print(425)\n# "+"x".repeat(7500);const record=projectVersionRecord({concept:"modules-13.integration",source});assert.equal(record.source,source);assert.ok(JSON.stringify(record).length<12000);assert.throws(()=>projectVersionRecord({concept:"modules-13.integration",source:"\\\"".repeat(3500)}),/note size limit|at most/);
});
