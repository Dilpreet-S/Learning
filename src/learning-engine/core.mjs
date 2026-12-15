export function validateCatalog(modules) {
  if (!Array.isArray(modules)) throw new Error("Catalog must be an array");
  const ids = new Map();
  for (const m of modules) {
    if (!m || typeof m.id !== "string" || !/^[a-z][a-z0-9-]*$/.test(m.id) || ids.has(m.id)) throw new Error("Invalid or duplicate module ID");
    if (typeof m.title !== "string" || !m.title.trim() || !Array.isArray(m.requires) || !["P0","P1","P2"].includes(m.priority) || !["planned","authored","interactive","tested"].includes(m.coverage)) throw new Error("Invalid module metadata: "+m.id);
    if (new Set(m.requires).size !== m.requires.length) throw new Error("Duplicate dependency: "+m.id);
    ids.set(m.id,m);
  }
  const visiting = new Set(), done = new Set();
  function visit(id) {
    if (!ids.has(id)) throw new Error("Unknown dependency: "+id);
    if (visiting.has(id)) throw new Error("Dependency cycle: "+id);
    if (done.has(id)) return;
    visiting.add(id);
    for (const dep of ids.get(id).requires) visit(dep);
    visiting.delete(id); done.add(id);
  }
  for (const id of ids.keys()) visit(id);
  return true;
}

export function nextReview({stage=-1,independent=false,correct=false,at}) {
  const days=[1,3,7,14,30,90];
  if (!Number.isInteger(stage)||stage < -1||stage >= days.length||!Number.isFinite(at)) throw new Error("Invalid review input");
  if (typeof independent !== "boolean" || typeof correct !== "boolean") throw new Error("Invalid recall result");
  const next=independent&&correct?Math.min(stage+1,days.length-1):0;
  const dueAt=at+days[next]*86400000;
  if (!Number.isFinite(dueAt)) throw new Error("Invalid review date");
  return {stage:next,dueAt,intervalDays:days[next],needsRevision:!(independent&&correct)};
}

export function scoreDiagnostic(attempts) {
  if (!Array.isArray(attempts)) throw new Error("Expected attempts");
  const seen=new Set(), byDomain=Object.create(null);
  for (const a of attempts) {
    if (!a || typeof a.id!=="string"||!a.id||seen.has(a.id)||!["python","math","thinking","dsa","sql","ml-ai","systems"].includes(a.domain)||!["independent","assisted","skipped"].includes(a.status)) throw new Error("Invalid or duplicate attempt");
    seen.add(a.id);
    const d=byDomain[a.domain]??={independent:0,assisted:0,skipped:0,correctnessPoints:0,reasoningPoints:0};
    d[a.status]++;
    if(a.status==="skipped") continue;
    if(![0,1,2].includes(a.correctness)||![0,1,2].includes(a.reasoning)) throw new Error("Invalid rubric score");
    if(a.status==="independent"){d.correctnessPoints+=a.correctness;d.reasoningPoints+=a.reasoning;}
  }
  return Object.fromEntries(Object.entries(byDomain).map(([domain,d])=>[domain,{...d,correctnessPercent:d.independent?100*d.correctnessPoints/(2*d.independent):null,reasoningPercent:d.independent?100*d.reasoningPoints/(2*d.independent):null}]));
}
