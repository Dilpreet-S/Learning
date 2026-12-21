// Project snapshots are private unscored note events in the existing encrypted
// backup/sync vault. The event union preserves concurrent branches.
export const PROJECT_SOURCE_LIMIT=8000;
export const PROJECT_REPLAY_LIMIT=4000;
export function projectVersionRecord({concept,source,parent=null,basis="learner-workspace"}){
 if(typeof concept!=="string"||!/^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/.test(concept))throw Error("Choose a valid concept");
 if(typeof source!=="string"||!source.trim()||source.length>PROJECT_SOURCE_LIMIT)throw Error("Enter a project script of at most "+PROJECT_SOURCE_LIMIT+" characters");
 if(parent!==null&&(typeof parent!=="string"||!/^[a-zA-Z0-9-]{1,100}$/.test(parent)))throw Error("Invalid version parent");
 if(!["learner-workspace","reference-derived"].includes(basis))throw Error("Invalid version provenance");
 const record={basis,format:"learning-project-version-v1",project:"checkout-commerce",concept,source,parent};
 if(JSON.stringify(record).length>12000)throw Error("Script exceeds the existing private note size limit; download a recovery copy.");
 return record;
}
export function projectVersions(events){
 const versions=[];
 for(const e of events){
  if(e.kind!=="note"||e.module!=="python-foundations")continue;
  try{const r=JSON.parse(e.text);if(r.format!=="learning-project-version-v1"||r.project!=="checkout-commerce")continue;const record=projectVersionRecord(r);versions.push({...record,id:e.id,at:e.at});}catch{}
 }
 return versions.sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
}
export function projectDraftFromVersion(version){
 return {source:version?.source??"",parent:version?.id??null,basis:version?.basis??"learner-workspace",at:Date.now()};
}
export function validateProjectDraft(d){
 return d&&typeof d.source==="string"&&d.source.length<=PROJECT_SOURCE_LIMIT&&(d.parent===null||typeof d.parent==="string"&&/^[a-zA-Z0-9-]{1,100}$/.test(d.parent))&&["learner-workspace","reference-derived"].includes(d.basis)&&Number.isSafeInteger(d.at)&&d.at>=0;
}
