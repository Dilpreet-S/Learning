/**
 * Release audit helper. This validates completeness and provenance of an
 * explicitly supplied review record, not the truth of human judgments.
 * Real acceptance records are private and must never be committed.
 */
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {resolve} from "node:path";
import {M2_TRANSFER_TASKS} from "../src/learning-engine/m1-transfer.mjs";
import {LATER_SCOPE} from "../curriculum/cp014-later-scope.mjs";
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
export const QUALITY_SPINE=read("../curriculum/educational-quality-spine.json");
export const M1_SCOPE=read("../curriculum/m1-closure-map.json").concepts.filter(c=>c.scope==="M1");
export const M2_SCOPE=M2_TRANSFER_TASKS.map(t=>({id:t.child,objective:t.title}));
export function educationalScope(scope){
 const match=/^M(1|2|3|4|5|12|16|24)$/.exec(scope??"");
 if(!match)return {concepts:[],groups:[],atomicReady:false};
 const month=Number(match[1]);
 const groups=(month<=5?QUALITY_SPINE.groups.filter(g=>g.month===month):QUALITY_SPINE.long_term.filter(g=>g.milestone===month)).map(g=>g.id);
 const planned=LATER_SCOPE.filter(group=>groups.includes(group.group)).flatMap(g=>g.concepts.map(c=>({id:c.id,objective:c.id.split("/").at(-1).replaceAll("-"," "),status:"planned",prerequisites:c.prerequisites})));
 return {concepts:month===1?M1_SCOPE:month===2?M2_SCOPE:planned,groups,atomicReady:month<=2,scopeStatus:month<=2?"mapped":"planned-not-authored-or-reviewed"};
}
export const CONCEPT_FIELDS=["story","mechanism","changed_state","counterexample","derivation","execution_provenance","unfamiliar_transfer","retention","rendered_evidence","accessibility"];
const GLOBAL_FIELDS=["full_regression","exact_artifact","runtime_and_license","offline_update_and_sync","physical_android","mentor_review","learner_acceptance","deployment_authorization"];
const nonempty=v=>typeof v==="string"&&v.trim().length>=8;
function passed(v){return v&&v.status==="pass"&&nonempty(v.evidence);}
export function inspectEducationalReview(record,expectedCommit){
 const missing=[],scope=record?.scope??"M1",inventory=educationalScope(scope);
 if(!inventory.atomicReady)missing.push("atomic_scope_map: "+scope+" has a planned atomic map; authorship and actual concept review are still required");
 if(!/^[0-9a-f]{40}$/.test(expectedCommit??"")||record?.source_commit!==expectedCommit)missing.push("source_commit: use exact reviewed source commit");
 if(!inventory.groups.length)missing.push("scope: select a defined curriculum milestone");
 if(!/^[0-9a-f]{64}$/.test(record?.artifact_sha256??""))missing.push("artifact_sha256: exact candidate archive");
 const byId=new Map();
 for(const c of Array.isArray(record?.concepts)?record.concepts:[]){
  if(!c||typeof c.id!=="string"){missing.push("invalid concept record");continue;}
  if(byId.has(c.id))missing.push("duplicate concept: "+c.id);
  byId.set(c.id,c);
 }
 for(const c of inventory.concepts){
  const e=byId.get(c.id);
  for(const f of CONCEPT_FIELDS)if(!passed(e?.[f]))missing.push(c.id+"."+f);
 }
 for(const id of byId.keys())if(!inventory.concepts.some(c=>c.id===id))missing.push("unexpected concept: "+id);
 for(const f of GLOBAL_FIELDS)if(!passed(record?.gates?.[f]))missing.push("gate."+f);
 // Never substitute passed references, self-reports or a layout counter for
 // human acceptance. Assessment evidence belongs in the learner's own journal.
 return {scope,conceptCount:inventory.concepts.length,groups:inventory.groups,ready:missing.length===0,missing,warning:"Structurally complete evidence is not proof of accuracy, independent mastery, identity or permission. Inspect every cited artifact and confirm actual user authorization separately."};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [mode,path,expectedCommit]=process.argv.slice(2);
 if(mode==="--inventory"){
  const scope=path??"M1",inventory=educationalScope(scope);
  console.log(JSON.stringify({scope,atomicScopeReady:inventory.atomicReady,scopeStatus:inventory.scopeStatus,groups:inventory.groups,concepts:inventory.concepts.map(c=>({id:c.id,objective:c.objective,...(c.status?{status:c.status,prerequisites:c.prerequisites}:{}),...Object.fromEntries(CONCEPT_FIELDS.map(f=>[f,{status:"pending",evidence:""}]))})),gates:Object.fromEntries(GLOBAL_FIELDS.map(f=>[f,{status:"pending",evidence:""}]))},null,2));
 }else if(mode==="--verify"&&path){
  const report=inspectEducationalReview(JSON.parse(readFileSync(path,"utf8")),expectedCommit);
  console.log(JSON.stringify(report,null,2));if(!report.ready)process.exitCode=1;
 }else{console.error("Usage: node scripts/check-educational-review.mjs --inventory [M1|M2|M3|M4|M5|M12|M16|M24] OR --verify <private-review-record.json> <exact-source-commit>");process.exitCode=2;}
}
