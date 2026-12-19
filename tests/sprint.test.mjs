import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {SPRINT_STOPS,SPRINT_QUESTIONS,SPRINT_INTERVALS,SPRINT_REVIEW_CAP,sprintProgress,sprintGrade,sprintSchedule,sprintWarmup,sprintBooster,sprintRunMini,sprintCheckBuild,SPRINT_CHECKPOINT,sprintCheckpointGrade,sprintCheckpointProgress,sprintAssessmentSpec,FOUNDATION_CHECKPOINT,SPRINT_WEEKS,SPRINT_MONTH_IDS} from "../src/learning-engine/sprint.mjs";
import {FOUNDATION_UNITS,COURSE_UNITS,foundationModel,foundationProgram} from "../src/learning-engine/foundation.mjs";
const day=86400000,base=Date.UTC(2026,0,10,12);
let seq=0;
const event=(data,at=base)=>({id:"fixture-"+(++seq),kind:"practice",module:"python-foundations",at,text:JSON.stringify(data),provenance:"self-reported"});
const done=id=>event({format:"sprint-stop-v1",stop:id,build:{correct:true}});
const attempt=(q,at=base,opts={})=>event({format:"sprint-attempt-v1",q,score:2,answer:0,reason:0,confidence:4,assisted:false,mode:"lesson",...opts},at);
test("connected stops and question contract",()=>{
 assert.equal(SPRINT_STOPS.length,67);assert.deepEqual(SPRINT_STOPS.map((s,i)=>s.requires),SPRINT_STOPS.map((s,i)=>i?[SPRINT_STOPS[i-1].id]:[]));
 assert.equal(new Set(SPRINT_QUESTIONS.map(q=>q.id)).size,402);
 for(const s of SPRINT_STOPS){assert.equal(s.trace.length,3);assert.equal(SPRINT_QUESTIONS.filter(q=>q.topic===s.id&&q.level===1).length,3);for(const f of s.trace)for(const i of f.changed)assert.ok(i>=0&&i<f.cells.length);}
 for(const q of SPRINT_QUESTIONS){assert.ok(q.correct>=0&&q.correct<q.choices.length);assert.ok(q.reason>=0&&q.reason<q.mechanisms.length);}
 assert.equal(sprintProgress([]).next.id,"computation-01");assert.equal(sprintProgress([done("computation-01")]).next.id,"execution-02");
});
test("four answer and reasoning combinations; no confidence inflation",()=>{
 const q=SPRINT_QUESTIONS[0],badAnswer=(q.correct+1)%q.choices.length,badReason=(q.reason+1)%q.mechanisms.length;
 assert.equal(sprintGrade(q,q.correct,q.reason,5,false).score,2);
 assert.equal(sprintGrade(q,badAnswer,q.reason,5,false).score,1);
 assert.equal(sprintGrade(q,q.correct,badReason,1,false).score,1);
 assert.equal(sprintGrade(q,badAnswer,badReason,1,true).score,0);
 assert.throws(()=>sprintGrade(q,q.correct,q.reason,0,false));
});
test("expanding recall intervals and reset on weak or assisted response",()=>{
 const events=[attempt("c-p1")];let due=base+day;
 for(const interval of [3,7,16,35]){assert.equal(sprintSchedule(sprintProgress(events).attempts).get("c-p1").dueAt,due);events.push(attempt("c-p1",due,{mode:"review"}));due+=interval*day;}
 assert.equal(sprintSchedule(sprintProgress(events).attempts).get("c-p1").dueAt,due);
 events.push(attempt("c-p1",due,{mode:"review",confidence:2}));assert.equal(sprintSchedule(sprintProgress(events).attempts).get("c-p1").dueAt,due+day);
 events.push(attempt("c-p1",due+day,{mode:"review",assisted:true}));assert.equal(sprintSchedule(sprintProgress(events).attempts).get("c-p1").stage,0);
 assert.deepEqual(SPRINT_INTERVALS,[1,3,7,16,35]);
});
test("review cap and weak priorities, early practice does not postpone",()=>{
 const events=SPRINT_QUESTIONS.slice(0,8).map((q,i)=>attempt(q.id,base,{score:i===7?0:2}));
 const queue=sprintWarmup(events,base+day+1);assert.equal(queue.length,SPRINT_REVIEW_CAP);assert.equal(queue[0].id,SPRINT_QUESTIONS[7].id);
 events.push(attempt(queue[0].id,base+day+1,{mode:"review"}));assert.equal(sprintWarmup(events,base+day+2).length,SPRINT_REVIEW_CAP-1);
 const early=[attempt("c-p1"),attempt("c-p1",base+3600000,{mode:"booster"})];assert.equal(sprintSchedule(sprintProgress(early).attempts).get("c-p1").dueAt,base+day);
});
test("booster stays inside learned topics and adapts from real attempts",()=>{
 assert.equal(sprintBooster([],base),null);
 const events=[done("computation-01")];const q=sprintBooster(events,base);assert.equal(q.topic,"computation-01");assert.equal(q.level,1);
 events.push(attempt(q.id,base,{mode:"booster"}));assert.equal(sprintBooster(events,base),null);
 assert.equal(sprintBooster(events,base+day).level,2);
 events.push(done("execution-02"));for(let i=0;i<5;i++){const at=base+(i+1)*day;const next=sprintBooster(events,at);assert.ok(["computation-01","execution-02"].includes(next.topic));events.push(attempt(next.id,at,{mode:"booster"}));}
 assert.ok(sprintProgress(events).attempts.some(a=>a.q.startsWith("x-")));
});
test("authored Python snippets execute in actual Python 3",()=>{
 for(const q of SPRINT_QUESTIONS.filter(q=>q.py!==null)){const p=spawnSync("python3",["-c",q.py],{encoding:"utf8",timeout:3000});assert.equal(p.status,0,q.id+": "+p.stderr);assert.equal(p.stdout,q.stdout,q.id);}
 for(const [src,out] of [["print(8 + 5)\nprint(2 + 3)","13\n5\n"],["print('8' + '5')","85\n"],["print(int('8') + int('5'))","13\n"],["print(9 + 4)\nprint(4)","13\n4\n"],["print(int('7') + int('6'))","13\n"]]){const p=spawnSync("python3",["-c",src],{encoding:"utf8",timeout:3000});assert.equal(p.status,0);assert.equal(p.stdout,out);assert.equal(sprintRunMini(src).join("\n")+"\n",out);}
 const p=spawnSync("python3",["-c","print(int('eight'))"],{encoding:"utf8",timeout:3000});assert.notEqual(p.status,0);assert.match(p.stderr,/ValueError/);
});
test("restricted practice checker rejects hardcoded output, mixed types and unsupported syntax",()=>{
 assert.equal(sprintCheckBuild("computation-01","13").correct,true);
 assert.equal(sprintCheckBuild("execution-02","print(9 + 4)\nprint(4)").correct,true);
 assert.equal(sprintCheckBuild("execution-02","print(13)\nprint(4)").correct,false);
 assert.equal(sprintCheckBuild("representation-03","print(int('7') + int('6'))").correct,true);
 assert.equal(sprintCheckBuild("representation-03","print('7' + '6')").correct,false);
 assert.throws(()=>sprintRunMini("print('7' + 6)"),/TypeError/);assert.throws(()=>sprintRunMini("print(int('seven'))"),/ValueError/);
 assert.throws(()=>sprintRunMini("import os"),/print/);
});

test("chapter checkpoint progress is earned separately from practice and previews",()=>{
 const answers=Object.fromEntries(SPRINT_CHECKPOINT.map(q=>[q.id,{answer:q.correct,reason:q.reason,confidence:3}]));
 assert.equal(SPRINT_CHECKPOINT.length,6);
 assert.ok(SPRINT_CHECKPOINT.every(q=>!SPRINT_QUESTIONS.some(p=>p.id===q.id)));
 assert.equal(sprintCheckpointGrade(answers).score,12);
 assert.throws(()=>sprintCheckpointGrade({}));
 const recorded=()=>event({format:"sprint-checkpoint-v1",chapter:"chapter-1-released",answers:Object.entries(answers).map(([id,a])=>({id,...a}))});
 assert.equal(sprintCheckpointProgress([]).percent,0);
 assert.equal(sprintCheckpointProgress([done("computation-01")]).percent,25);
 assert.equal(sprintCheckpointProgress([recorded()]).passed,false);
 const events=SPRINT_STOPS.map(s=>done(s.id));assert.equal(sprintCheckpointProgress(events).percent,75);
 const q=SPRINT_CHECKPOINT[0];answers[q.id].answer=(q.correct+1)%q.choices.length;assert.equal(sprintCheckpointGrade(answers).passed,true);
 answers[q.id].reason=(q.reason+1)%q.mechanisms.length;assert.equal(sprintCheckpointGrade(answers).passed,false);
 events.push(recorded());assert.equal(sprintCheckpointProgress(events).percent,75);
 answers[q.id].reason=q.reason;events.push(recorded());assert.equal(sprintCheckpointProgress(events).percent,100);assert.equal(sprintCheckpointProgress(events).best,11);
 assert.equal(sprintProgress(events).attempts.length,0);
});

test("every new foundation visual model produces real Python reference output for all inputs",()=>{
 for(const u of COURSE_UNITS){for(let n=0;n<=9;n++){for(let v=0;v<(u.variants?2:1);v++){const m=foundationModel(u.id,n,v);assert.equal(m.frames.length,3);for(const frame of m.frames){assert.ok(frame.line>=0&&frame.line<m.code.split("\n").length);assert.ok(frame.nodes.length);const names=new Set(frame.nodes.map(x=>x.name));assert.equal(names.size,frame.nodes.length);for(const [a,b] of frame.links){assert.ok(names.has(a)&&names.has(b)&&a!==b);}}
 const p=spawnSync("python3",["-c",m.code],{encoding:"utf8",timeout:3000});assert.equal(p.status,0,u.id+": "+p.stderr);assert.equal(p.stdout.trim(),String(m.frames[2].output),u.id+" input "+n+" variant "+v);
 }}for(const line of u.task.accepted){assert.equal(sprintCheckBuild(u.id,line).correct,true);const p=spawnSync("python3",["-c",foundationProgram(u.task,line)],{encoding:"utf8",timeout:3000});assert.equal(p.status,0,u.id+": "+p.stderr);assert.equal(p.stdout.trim(),u.task.expected.join("\n"),u.id);}
 assert.equal(sprintCheckBuild(u.id,"print('wrong')").correct,false);assert.equal(sprintCheckBuild(u.id,u.task.reference+"\nprint(0)").correct,false);}
});
test("Month 1 checkpoint has distinct scope, unique bank and independently earned progress",()=>{
 const spec=sprintAssessmentSpec("month-1-foundations");assert.equal(spec.bank.length,13);assert.equal(spec.preview.length,13);assert.equal(new Set(spec.bank.map(q=>q.topic)).size,13);
 assert.ok(spec.bank.every(q=>!SPRINT_QUESTIONS.some(x=>x.id===q.id)&&!SPRINT_CHECKPOINT.some(x=>x.id===q.id)));
 const answers=Object.fromEntries(FOUNDATION_CHECKPOINT.map(q=>[q.id,{answer:q.correct,reason:q.reason,confidence:4}]));
 const result=sprintCheckpointGrade(answers,false,spec.id);assert.equal(result.score,26);assert.equal(result.passed,true);
 const events=SPRINT_STOPS.slice(0,13).map(s=>done(s.id));assert.equal(sprintCheckpointProgress(events,spec.id).percent,93);
 events.push(event({format:"sprint-checkpoint-v1",chapter:spec.id,answers:result.items.map(({id,answer,reason,confidence})=>({id,answer,reason,confidence}))}));assert.equal(sprintCheckpointProgress(events,spec.id).percent,100);assert.equal(sprintCheckpointProgress(events).percent,75);
 for(let i=0;i<3;i++){const q=spec.bank[i];answers[q.id].answer=(q.correct+1)%3;}assert.equal(sprintCheckpointGrade(answers,false,spec.id).passed,false);
});

test("all 22 roadmap weeks have real lesson IDs and distinct monthly checkpoint scopes",()=>{
 const titles=SPRINT_WEEKS.flatMap(x=>x[2]);assert.equal(titles.length,67);assert.deepEqual(SPRINT_STOPS.map(s=>s.title),titles);
 const seen=new Set();for(const id of SPRINT_MONTH_IDS){const spec=sprintAssessmentSpec(id);assert.equal(spec.bank.length,spec.preview.length);assert.ok(spec.bank.every(q=>!SPRINT_QUESTIONS.some(p=>p.id===q.id)));for(const q of spec.bank){assert.ok(!seen.has(q.topic));seen.add(q.topic);assert.equal(new Set(q.choices).size,q.choices.length);if(q.py){const p=spawnSync("python3",["-c",q.py],{encoding:"utf8",timeout:3000});assert.equal(p.status,0,q.id+": "+p.stderr);assert.equal(p.stdout,q.stdout,q.id);}}
 const events=spec.bank.map(q=>done(q.topic));const answers=Object.fromEntries(spec.bank.map(q=>[q.id,{answer:q.correct,reason:q.reason,confidence:4}]));const result=sprintCheckpointGrade(answers,false,id);assert.equal(result.passed,true);assert.equal(sprintCheckpointProgress(events,id).passed,false);
 events.push(event({format:"sprint-checkpoint-v1",chapter:id,answers:result.items.map(({id,answer,reason,confidence})=>({id,answer,reason,confidence}))}));assert.equal(sprintCheckpointProgress(events,id).percent,100);}
 assert.equal(seen.size,67);
});

test("versioned M1 depth bank covers each foundational child without altering previous scores",()=>{
 const spec=sprintAssessmentSpec("month-1-depth");assert.equal(spec.bank.length,35);assert.equal(new Set(spec.bank.map(q=>q.child)).size,35);assert.equal(new Set(spec.bank.map(q=>q.topic)).size,13);assert.equal(spec.pass,63);assert.ok(spec.bank.every(q=>!SPRINT_QUESTIONS.some(x=>x.id===q.id)&&!FOUNDATION_CHECKPOINT.some(x=>x.id===q.id)));
 const events=SPRINT_STOPS.slice(0,13).map(s=>done(s.id)),old=sprintAssessmentSpec("month-1-foundations"),oldAnswers=Object.fromEntries(old.bank.map(q=>[q.id,{answer:q.correct,reason:q.reason,confidence:4}])),oldResult=sprintCheckpointGrade(oldAnswers,false,old.id);
 events.push(event({format:"sprint-checkpoint-v1",chapter:old.id,answers:oldResult.items.map(({id,answer,reason,confidence})=>({id,answer,reason,confidence}))}));assert.equal(sprintCheckpointProgress(events,old.id).passed,true);assert.equal(sprintCheckpointProgress(events,spec.id).passed,false);
 const answers=Object.fromEntries(spec.bank.map(q=>[q.id,{answer:q.correct,reason:q.reason,confidence:4}])),result=sprintCheckpointGrade(answers,false,spec.id);assert.equal(result.score,70);assert.equal(result.passed,true);events.push(event({format:"sprint-checkpoint-v1",chapter:spec.id,answers:result.items.map(({id,answer,reason,confidence})=>({id,answer,reason,confidence}))}));assert.equal(sprintCheckpointProgress(events,spec.id).passed,true);assert.equal(sprintCheckpointProgress(events,old.id).passed,true);
});
