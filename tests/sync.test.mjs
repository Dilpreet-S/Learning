import test from "node:test";
import assert from "node:assert/strict";
import {syncKeys,sealSyncState,openSyncState,syncVault,normalizeSyncCode} from "../src/storage-engine/sync.mjs";
import {emptyState,mergeStates} from "../src/storage-engine/state.mjs";
import {onRequest} from "../functions/api/sync.js";
const code="a1".repeat(32),other="b2".repeat(32);
const event=id=>({id,kind:"note",module:"python-foundations",at:1700000000000,text:"Synthetic "+id,provenance:"self-reported"});
const fixture=(...ids)=>({schema:1,events:ids.map(event)});
function local(s=emptyState()){return {read:async()=>structuredClone(s),merge:async incoming=>{s=mergeStates(s,incoming);return structuredClone(s);}};}
function server(){let revision=0,payload=null;return async(method,body)=>{if(method==="GET")return {revision,payload};if(body.revision!==revision)return {conflict:true};payload=body.payload;return {revision:++revision};};}
test("sync key separation and ciphertext round trip; invalid key rejected",async()=>{
 const k=await syncKeys(code),second=await syncKeys(code);assert.equal(k.token,second.token);assert.notEqual(k.token,code);
 assert.throws(()=>normalizeSyncCode("short"));const s=fixture("one"),a=await sealSyncState(s,k.key),b=await sealSyncState(s,k.key);assert.notEqual(a.nonce,b.nonce);assert.ok(!JSON.stringify(a).includes("Synthetic"));assert.deepEqual(await openSyncState(a,k.key),s);await assert.rejects(openSyncState(a,(await syncKeys(other)).key));
});
test("two offline devices merge without duplicates or lost history, even concurrent uploads",async()=>{
 const keys=await syncKeys(code),request=server(),a=local(fixture("A")),b=local(fixture("B"));
 await Promise.all([syncVault({store:a,keys,request}),syncVault({store:b,keys,request})]);
 await syncVault({store:a,keys,request});await syncVault({store:b,keys,request});
 assert.deepEqual((await a.read()).events.map(e=>e.id),["A","B"]);assert.deepEqual(await a.read(),await b.read());assert.equal((await request("GET")).revision,2);
});
test("network failure and ID conflicts preserve local data",async()=>{
 const keys=await syncKeys(code),store=local(fixture("A"));await assert.rejects(syncVault({store,keys,request:async()=>{throw Error("offline");}}));assert.deepEqual(await store.read(),fixture("A"));
 const conflicting=fixture("A");conflicting.events[0].text="different";
 const payload=await sealSyncState(conflicting,keys.key);await assert.rejects(syncVault({store,keys,request:async()=>({revision:1,payload})}));assert.deepEqual(await store.read(),fixture("A"));
});
test("Pages handler requires provisioned token and rejects stale writes",async()=>{
 const keys=await syncKeys(code),auth=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(keys.token))),x=>x.toString(16).padStart(2,"0")).join("");
 let revision=0,payload=null;
 const db={prepare:sql=>({bind:(...args)=>({first:async()=>args[0]===auth?{revision,payload}:null,run:async()=>{if(args[2]!==auth||args[3]!==revision)return {meta:{changes:0}};payload=args[0];revision++;return {meta:{changes:1}};}})})};
 const send=(method,token,body,origin)=>onRequest({env:{LEARNING_SYNC_DB:db},request:new Request("https://example.test/api/sync",{method,headers:{...(token?{Authorization:"Bearer "+token}:{}),...(body?{"Content-Type":"application/json"}:{}),...(origin?{Origin:origin}:{})},body:body?JSON.stringify(body):undefined})});
 assert.equal((await send("GET")).status,401);assert.equal((await send("GET","f".repeat(64))).status,401);assert.equal((await send("GET",keys.token,null,"https://other.test")).status,403);
 const p=await sealSyncState(fixture("A"),keys.key);assert.equal((await send("PUT",keys.token,{revision:0,payload:p})).status,200);assert.equal((await send("PUT",keys.token,{revision:0,payload:p})).status,409);
 const r=await send("GET",keys.token);assert.equal(r.headers.get("Cache-Control"),"no-store");assert.deepEqual(await r.json(),{revision:1,payload:p});
});
