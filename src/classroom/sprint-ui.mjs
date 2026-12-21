// First three connected stops. Uses the existing local-first event store and encrypted sync.
const sprintRoot=()=> $("sprint-content");
let sprintSession=null,sprintTimer=null,sprintEnd=0,sprintBusy=false,sprintDrafts={},sprintExplore=false,sprintBeforePreview=null;
const SPRINT_DRAFT="learning-sprint-draft-v1";
let sprintDisplayedContext=null,sprintParkContext=null,sprintJournalFilter="";
const sprintTaskKey=d=>d.mode==="checkpoint"?"checkpoint:"+(d.checkpointId??"chapter-1-released"):d.mode+":"+(d.mode==="lesson"?d.stop:d.ids[0]);
const sprintEl=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
function sprintButton(label,fn,cls=""){const b=sprintEl("button",label,cls);b.type="button";b.onclick=fn;return b;}
function sprintPanel(root,title){const p=sprintEl("div",undefined,"panel sprint-card");if(title)p.append(sprintEl("h2",title));root.append(p);return p;}
function sprintText(root,text,cls=""){root.append(sprintEl("p",text,cls));}
function sprintPersist(){if(sprintSession?.preview)return;try{if(sprintSession)sprintDrafts[sprintTaskKey(sprintSession)]=sprintSession;localStorage.setItem(SPRINT_DRAFT,JSON.stringify({active:sprintSession?sprintTaskKey(sprintSession):null,drafts:sprintDrafts}));}catch{setText("sprint-save-status","Draft could not be saved. Completed work remains in your learning store.");}}
function sprintRestore(){
 try{const raw=JSON.parse(localStorage.getItem(SPRINT_DRAFT)||"null");const d=raw?.drafts?raw.drafts[raw.active]:raw;if(raw?.drafts&&typeof raw.drafts==="object")sprintDrafts=raw.drafts;
 if(d?.mode==="checkpoint"&&!d.preview&&Number.isInteger(d.index)&&d.index>=0&&d.index<sprintAssessmentSpec(d.checkpointId).bank.length&&d.quizAnswers&&typeof d.quizAnswers==="object"){sprintSession=d;return true;}
 if(d&&["lesson","review","booster"].includes(d.mode)&&SPRINT_STOPS.some(s=>s.id===d.stop)&&Number.isInteger(d.stage)&&d.stage>=0&&d.stage<=3&&Number.isInteger(d.trace)&&d.trace>=0&&d.trace<=(typeof localCheckoutWorld==="function"&&d.stop==="execution-02"?4:typeof localRepresentationWorld==="function"&&d.stop==="representation-03"?3:typeof localFoundationTraceLimit==="function"?localFoundationTraceLimit(d.stop)-1:2)&&Number.isInteger(d.index)&&d.index>=0&&d.index<=3&&Array.isArray(d.ids)&&d.ids.length>0&&d.ids.length<=3&&d.ids.every(id=>SPRINT_QUESTIONS.some(q=>q.id===id))&&d.answers&&typeof d.answers==="object"&&typeof d.journal==="string"&&d.journal.length<=4000){sprintSession=d;sprintDrafts[sprintTaskKey(d)]=d;return true;}}
 catch{}return false;
}
function sprintLeavePreview(){if(sprintSession?.preview){sprintSession=sprintBeforePreview;sprintBeforePreview=null;}}
function sprintPreviewLesson(id){
 const s=SPRINT_STOPS.find(x=>x.id===id);if(!s)return;
 if(!sprintSession?.preview){sprintPersist();sprintBeforePreview=sprintSession;}
 mobileMapBeforeEntry({restoreBrowse:true});
 sprintSession={mode:"lesson",preview:true,stop:id,stage:0,trace:0,index:0,ids:SPRINT_QUESTIONS.filter(q=>q.topic===id&&q.level===1).map(q=>q.id),answers:{},journal:"",edge:false,help:false};
 show("sprint");renderSprint();
}
function sprintOpen(mode,id){
 sprintLeavePreview();
 const p=sprintProgress(state.events);
 if(mode==="lesson"){
  const s=SPRINT_STOPS.find(x=>x.id===id);
  if(!s||!s.requires.every(x=>p.completed.has(x)))return;
  mobileMapBeforeEntry();
  if(sprintSession?.mode==="lesson"&&sprintSession.stop===id){show("sprint");renderSprint();return;}
  if(sprintSession)sprintPersist();
  sprintSession=sprintDrafts[mode+":"+id]??{mode,stop:id,stage:0,trace:0,index:0,ids:SPRINT_QUESTIONS.filter(q=>q.topic===id&&q.level===1).map(q=>q.id),answers:{},journal:"",edge:false,help:false};
 }else{
  const q=SPRINT_QUESTIONS.find(x=>x.id===id);
  if(!q)return;
  if(sprintSession?.mode===mode&&sprintSession.ids[0]===id){show("sprint");renderSprint();return;}
  if(sprintSession)sprintPersist();
  sprintSession=sprintDrafts[mode+":"+id]??{mode,stop:q.topic,stage:2,trace:0,index:0,ids:[id],answers:{},journal:"",edge:false,help:false};
 }
 sprintPersist();show("sprint");renderSprint();
}
function sprintMove(stage){if(!sprintSession||sprintBusy||!Number.isInteger(stage)||stage<0||stage>3)return;sprintSession.stage=stage;sprintPersist();renderSprint();}
function sprintBack(){
 const d=sprintSession;if(!d)return;
 if(d.stage===2&&d.index>0){d.index--;sprintPersist();renderSprint();return;}
 if(d.mode!=="lesson"){if(d.stage===3)sprintMove(2);else{sprintRefresh();show("today");}return;}
 if(d.stage>0)sprintMove(d.stage-1);else{sprintLeavePreview();sprintRefresh();show("today");}
}
function sprintStatusFor(stop,p){if(p.completed.has(stop.id))return "Practice completed";if(stop.id===p.next?.id)return "Current stop";return "Available to preview";}
function sprintPlanned(topic,w,heading){
 sprintLeavePreview();sprintPersist();mobileMapBeforeEntry({restoreBrowse:true});show("sprint");const root=sprintRoot();root.replaceChildren();sprintDisplayedContext={stop:"planned-w"+w+"-"+topic,topic,week:w,heading,mode:"planned"};
 const p=sprintPanel(root,topic);sprintText(p,"Week "+w+" · "+heading,"sprint-eyebrow");
 sprintText(p,"Planned · lesson not authored yet");sprintText(p,"This topic is on your five-month roadmap. It does not yet have a visual lab, exercises or a quiz.","muted");
 p.append(sprintButton("Back to Today",()=>{sprintRefresh();show("today");},"primary"));sprintOutlineRefresh();window.scrollTo(0,0);
}
function renderSprintMap(){
 const root=$("sprint-map");if(!root)return;const p=sprintProgress(state.events);const open=new Set([...root.querySelectorAll("details[open]")].map(e=>e.dataset.mapKey));const initial=!root.childElementCount;root.replaceChildren();
 const explore=sprintButton(sprintExplore?"Explore mode: ON":"Explore mode: OFF",()=>{sprintExplore=!sprintExplore;renderSprintMap();renderSprintToday();},"sprint-explore-toggle");explore.setAttribute("aria-pressed",String(sprintExplore));root.append(explore);sprintText(root,sprintExplore?"Try lessons without recording progress.":"Future lessons can be previewed.","muted");
 SPRINT_MONTHS.forEach(([title,start,end],i)=>{
 const month=sprintEl("details");month.dataset.mapKey="m"+i;month.open=initial?i===0:open.has(month.dataset.mapKey);
 month.append(sprintEl("summary","M"+(i+1)+" · "+title));
 for(const [w,heading,topics] of SPRINT_WEEKS.filter(x=>x[0]>=start&&x[0]<=end)){
 const week=sprintEl("details");week.dataset.mapKey="w"+w;week.open=initial?w===1:open.has(week.dataset.mapKey);
 week.append(sprintEl("summary","W"+w+" · "+heading));
 topics.forEach(topic=>{
 const s=SPRINT_STOPS.find(x=>x.title===topic);
 if(s){const unlocked=s.requires.every(x=>p.completed.has(x));const b=sprintButton(topic,()=>sprintExplore||!unlocked?sprintPreviewLesson(s.id):sprintOpen("lesson",s.id),"sprint-map-stop");b.classList.toggle("current",s.id===p.next?.id);b.append(sprintEl("small",sprintStatusFor(s,p)));week.append(b);const n=p.journal.filter(j=>j.mode==="scratch"&&j.stop===s.id).length;if(n)week.append(sprintButton(n+" parked thought"+(n===1?"":"s"),()=>sprintShowJournal(s.id),"sprint-topic-note"));}
 else {const line=sprintButton(topic,()=>sprintPlanned(topic,w,heading),"sprint-planned");line.append(sprintEl("small","Planned · outline only"));week.append(line);const key="planned-w"+w+"-"+topic,n=p.journal.filter(j=>j.mode==="scratch"&&j.stop===key).length;if(n)week.append(sprintButton(n+" parked thought"+(n===1?"":"s"),()=>sprintShowJournal(key),"sprint-topic-note"));}
 });if(w===1){const cp=sprintCheckpointProgress(state.events);const b=sprintButton("Chapter 1 checkpoint",()=>sprintOpenCheckpoint(sprintExplore||!cp.ready),"sprint-map-stop");b.append(sprintEl("small",cp.passed?"Passed":cp.ready?"Ready · 6 questions":"Preview available"));week.append(b);const count=p.journal.filter(j=>j.stop==="checkpoint-chapter-1"&&j.mode==="scratch").length;if(count)week.append(sprintButton(count+" parked thought"+(count===1?"":"s"),()=>sprintShowJournal("checkpoint-chapter-1"),"sprint-topic-note"));sprintText(week,cp.percent+"% · released chapter","muted");}if(w===4){const m1=sprintCheckpointProgress(state.events,"month-1-foundations");const b=sprintButton("Month 1 foundation checkpoint",()=>sprintOpenCheckpoint(sprintExplore||!m1.ready,"month-1-foundations"),"sprint-map-stop");b.append(sprintEl("small",m1.passed?"Passed":m1.ready?"Ready · 13 questions":"Preview available"));week.append(b);sprintText(week,m1.percent+"% · Month 1","muted");if(typeof M1_TRANSFER_TASKS!=="undefined"){const depth=sprintCheckpointProgress(state.events,"month-1-depth"),db=sprintButton("Month 1 depth checkpoint",()=>sprintOpenCheckpoint(sprintExplore||!depth.ready,"month-1-depth"),"sprint-map-stop");db.append(sprintEl("small",depth.passed?"Passed":depth.ready?"Ready · 35 questions":"Preview available"));week.append(db);}}if(i>0&&w===end){const id=SPRINT_MONTH_IDS[i],spec=sprintAssessmentSpec(id),cp=sprintCheckpointProgress(state.events,id),b=sprintButton(spec.title,()=>sprintOpenCheckpoint(sprintExplore||!cp.ready,id),"sprint-map-stop");b.append(sprintEl("small",cp.passed?"Passed":cp.ready?"Ready · "+spec.bank.length+" questions":"Preview available"));week.append(b);sprintText(week,cp.percent+"% · Month "+(i+1),"muted");if(i===1&&typeof M2_SCENES!=="undefined"){const m2=sprintCheckpointProgress(state.events,"month-2-depth-v2"),db=sprintButton("Month 2 depth checkpoint",()=>sprintOpenCheckpoint(sprintExplore||!m2.ready,"month-2-depth-v2"),"sprint-map-stop");db.append(sprintEl("small",m2.passed?"Passed":m2.ready?"Ready · 44 questions":"Preview available"));week.append(db);}}month.append(week);
 }root.append(month);
 });
}
function sprintChapterPath(root,id){
 const wrap=sprintEl("details",undefined,"chapter-path");const unit=foundationUnit(id),week=unit?.week??1;wrap.append(sprintEl("summary",week===1?"Chapter 1 · "+(typeof CHECKOUT_CHAPTER!=="undefined"?CHECKOUT_CHAPTER.title:SPRINT_CHAPTER.title):"Week "+week+" · "+SPRINT_WEEKS.find(x=>x[0]===week)?.[1]));
 const list=sprintEl("ol",undefined,"chapter-steps");for(const step of (week===1?SPRINT_CHAPTER.steps:COURSE_UNITS.filter(u=>u.week===week).map(u=>sprintChapterStep(u.id)))){const item=sprintEl("li",undefined,step.id===id?"chapter-current":"");item.append(sprintEl("strong",step.label),sprintEl("small",step.id==="variables-planned"?"Planned":(typeof localCheckoutChapter==="function"?localCheckoutChapter(step.id)?.question??step.question:step.question)));if(step.id===id)item.setAttribute("aria-current","step");list.append(item);}
 wrap.append(list);root.append(wrap);
}
function renderSprintToday(){
 const p=sprintProgress(state.events),root=$("sprint-today-content");if(!root)return;root.replaceChildren();
 const active=sprintSession?.preview?sprintBeforePreview:sprintSession;
 const next=p.next,warm=sprintWarmup(state.events),boost=sprintBooster(state.events),today=sprintDay(),daily=p.attempts.filter(a=>sprintDay(a.at)===today);
 const card=sprintPanel(root,"5-Month Sprint");const week=foundationUnit(active?.stop??next?.id)?.week??1;sprintText(card,"MONTH "+sprintMonth(week)+" · WEEK "+week,"sprint-eyebrow");sprintText(card,week===1?(typeof CHECKOUT_CHAPTER!=="undefined"?CHECKOUT_CHAPTER.title:SPRINT_CHAPTER.title):SPRINT_WEEKS.find(x=>x[0]===week)?.[1]??"Foundations","chapter-title");sprintText(card,week===1?(typeof CHECKOUT_CHAPTER!=="undefined"?CHECKOUT_CHAPTER.promise:SPRINT_CHAPTER.promise):week<=4?(typeof CHECKOUT_CHAPTER!=="undefined"?"Continue the everyday technology journey.":"Continue building the lab reporting program."):week<=13?"Build efficient programs and measurable models.":week<=17?"Connect neural models, retrieval and tools.":"Design reliable systems and demonstrate your reasoning.","muted");
 if(active){const s=SPRINT_STOPS.find(x=>x.id===active.stop);sprintText(card,"Resume: "+(active.mode==="checkpoint"?sprintAssessmentSpec(active.checkpointId).title:s?.title??"Practice"),"sprint-title");sprintText(card,active.mode==="lesson"?["Discover the problem","Trace the mechanism","Practice and verify","Explain and apply"][active.stage]:"Finish your "+active.mode);card.append(sprintButton("Resume where I stopped",()=>{sprintLeavePreview();show("sprint");renderSprint();},"primary"));if(active.mode!=="lesson"&&next){sprintText(card,"Next lesson: "+next.title,"muted");card.append(sprintButton("Continue course",()=>sprintOpen("lesson",next.id)));}}
 else if(next){sprintText(card,next.title,"sprint-title");sprintText(card,next.objective);sprintText(card,next.minutes+" min · one small step","muted");card.append(sprintButton("Start next lesson",()=>sprintOpen("lesson",next.id),"primary"));}
 else{sprintText(card,"All available course lessons completed.");sprintText(card,"Continue independent coding, cumulative quizzes, projects and mentor-led mocks. Completion is not mastery.");}
 const cp=sprintCheckpointProgress(state.events),checkpoint=sprintPanel(root,"Chapter 1 progress");sprintText(checkpoint,cp.completed+" / "+cp.lessonCount+" available lessons completed · "+cp.percent+"%","sprint-title");
 const bar=document.createElement("progress");bar.max=100;bar.value=cp.percent;bar.setAttribute("aria-label","Released chapter progress");checkpoint.append(bar);
 sprintText(checkpoint,cp.passed?"Checkpoint passed.":cp.ready?"End quiz ready. Pass with 11 / 12 points.":"Finish the available lessons to unlock the recorded end quiz.");
 if(cp.latest)sprintText(checkpoint,"Latest quiz: "+cp.latest.score+" / "+cp.latest.total+" · Best: "+cp.best+" / "+cp.latest.total,"muted");
 checkpoint.append(sprintButton(cp.ready&&!sprintExplore?(cp.attempts.length?"Retake chapter quiz":"Start chapter quiz"):"Preview chapter quiz",()=>sprintOpenCheckpoint(sprintExplore||!cp.ready),cp.ready&&!cp.passed?"primary":""));
 sprintText(checkpoint,"100% refers to this released chapter, not the full course or mastery.","muted");
 const m1=sprintCheckpointProgress(state.events,"month-1-foundations"),m1card=sprintPanel(root,"Month 1 foundation progress");sprintText(m1card,m1.completed+" / "+m1.lessonCount+" lessons · "+m1.percent+"%","sprint-title");
 const m1bar=document.createElement("progress");m1bar.max=100;m1bar.value=m1.percent;m1bar.setAttribute("aria-label","Month 1 foundation progress");m1card.append(m1bar);sprintText(m1card,m1.passed?"Foundation checkpoint passed.":m1.ready?"Month 1 quiz ready · 24 / 26 points to pass.":"Complete the thirteen foundation stops to earn this checkpoint.");
 if(m1.latest)sprintText(m1card,"Latest: "+m1.latest.score+" / "+m1.latest.total+" · Best: "+m1.best+" / "+m1.latest.total,"muted");
 m1card.append(sprintButton(m1.ready&&!sprintExplore?(m1.attempts.length?"Retake Month 1 quiz":"Start Month 1 quiz"):"Preview Month 1 quiz",()=>sprintOpenCheckpoint(sprintExplore||!m1.ready,"month-1-foundations")));
 if(typeof M1_TRANSFER_TASKS!=="undefined"){const depth=sprintCheckpointProgress(state.events,"month-1-depth");sprintText(m1card,depth.passed?"Depth checkpoint passed.":depth.ready?"Depth checkpoint ready · 63/70 points to pass.":"Expanded M1 depth checkpoint · 35 questions, separate from earlier credit.","muted");m1card.append(sprintButton(depth.ready&&!sprintExplore?(depth.attempts.length?"Retake M1 depth quiz":"Start M1 depth quiz"):"Preview M1 depth quiz",()=>sprintOpenCheckpoint(sprintExplore||!depth.ready,"month-1-depth")));}
 const course=sprintPanel(root,"Five-month course progress");sprintText(course,p.completed.size+" / "+SPRINT_STOPS.length+" stops completed · 22 weeks","sprint-title");const overview=sprintEl("details");overview.append(sprintEl("summary","Months 2–5 · progress and quizzes"));for(let i=1;i<SPRINT_MONTH_IDS.length;i++){const id=SPRINT_MONTH_IDS[i],spec=sprintAssessmentSpec(id),cp=sprintCheckpointProgress(state.events,id),group=sprintEl("div",undefined,"sprint-word");group.append(sprintEl("strong","M"+(i+1)+" · "+SPRINT_MONTHS[i][0]));sprintText(group,cp.completed+" / "+cp.lessonCount+" lessons · "+cp.percent+"%");const meter=document.createElement("progress");meter.max=100;meter.value=cp.percent;meter.setAttribute("aria-label","Month "+(i+1)+" progress");group.append(meter);sprintText(group,cp.passed?"Checkpoint passed.":cp.ready?"Quiz ready · pass "+spec.pass+" / "+(spec.bank.length*2):"Complete this month's lessons to record the quiz.","muted");group.append(sprintButton(cp.ready&&!sprintExplore?(cp.attempts.length?"Retake Month "+(i+1)+" quiz":"Start Month "+(i+1)+" quiz"):"Preview Month "+(i+1)+" quiz",()=>sprintOpenCheckpoint(sprintExplore||!cp.ready,id)));overview.append(group);}if(typeof M2_SCENES!=="undefined"){const m2=sprintCheckpointProgress(state.events,"month-2-depth-v2");const dp=sprintEl("div",undefined,"sprint-word");dp.append(sprintEl("strong","M2 · expanded depth assessment"));sprintText(dp,m2.passed?"Depth checkpoint passed.":m2.ready?"Ready · 80/88 points to pass.":"44 questions · separate from earlier credit.");dp.append(sprintButton(m2.ready&&!sprintExplore?(m2.attempts.length?"Retake M2 depth quiz":"Start M2 depth quiz"):"Preview M2 depth quiz",()=>sprintOpenCheckpoint(sprintExplore||!m2.ready,"month-2-depth-v2")));overview.append(dp);}course.append(overview);sprintText(course,"All roadmap topics have first-pass lessons. Guided completion does not measure independent mastery.","muted");
 const warmCard=sprintPanel(root,"Memory warm-up");
 const mentorFirst=typeof m1RetentionWarmup==="function"&&m1RetentionWarmup(warmCard,sprintExplore,true);
 if(!mentorFirst){
 if(warm.length){sprintText(warmCard,"A few short recall cards are ready. Stop after any card.");warmCard.append(sprintButton("Start a warm-up",()=>sprintOpen("review",warm[0].id),"primary"));}
 else {const due=sprintNextReview(state.events);sprintText(warmCard,due&&due>Date.now()?"Next memory check: "+new Date(due).toLocaleDateString(undefined,{month:"short",day:"numeric"})+".":"No warm-up needed right now.");}
 if(typeof dueDepthRecall==="function"){const due=dueDepthRecall(state.events);if(due){sprintText(warmCard,"Concept due: "+due.task.title,"muted");warmCard.append(sprintButton("Review due concept",()=>openDepthRecall(due.task,"review",sprintExplore)));}}
 if(typeof m1RetentionWarmup==="function")m1RetentionWarmup(warmCard,sprintExplore);}
 const b=sprintPanel(root,"Daily Brain Booster"),rec=challengeRecommendation(state.events,p.completed);
 if(rec.task){sprintText(b,rec.done?"Today's coding practice is recorded.":rec.task.title+" · "+CHALLENGE_LEVELS[rec.task.level-1]+" · 10–15 min");
 b.append(sprintButton(rec.done?"Review coding practice":"Open today's coding challenge",()=>codingOpen(rec.task.id,true),"primary"));
 sprintText(b,"Local Python tests · recommendations use self-reported results, not certified mastery.","muted");
 if(boost)b.append(sprintButton("Optional concept puzzle",()=>sprintOpen("booster",boost.id)));
 }else if(boost){sprintText(b,"One 10–15 minute prerequisite puzzle from topics you have learned. Hints are optional.");b.append(sprintButton("Try today's challenge",()=>sprintOpen("booster",boost.id),"primary"));}
 else sprintText(b,daily.some(a=>a.mode==="booster")?"Today's Brain Booster is done.":"Complete your first lesson to unlock a challenge.");
 const done=sprintPanel(root,"A good stopping point");const n=new Set(daily.filter(a=>a.mode==="lesson").map(a=>a.q)).size;
 sprintText(done,n+" short lesson drill"+(n===1?"":"s")+" done today · "+p.completed.size+" / "+SPRINT_STOPS.length+" available stops completed.");
 sprintText(done,"Take a break whenever you need. No streaks, no catch-up penalty.","muted");
 done.append(sprintButton("Done for today",()=>{stopSprintTimer();$("sprint-done").showModal();}));
 setText("sprint-status-label",p.next?"Month "+sprintMonth(foundationUnit(p.next.id)?.week??1)+" · Week "+(foundationUnit(p.next.id)?.week??1):"Course lessons complete");
}
function sprintRefresh(){
 if(!window.__sprintReady)return;
 renderSprintToday();renderSprintMap();renderSprintJournal();
 const noteButton=$("sprint-current-notes");if(noteButton&&sprintDisplayedContext)noteButton.textContent="Topic notes ("+sprintProgress(state.events).journal.filter(j=>j.stop===sprintDisplayedContext.stop).length+")";
}
function sprintCode(root,text){root.append(sprintEl("pre",text,"sprint-code"));}
function sprintCells(root,cells,changed=[]){
 const grid=sprintEl("div",undefined,"sprint-cells");
 cells.forEach(([label,value],i)=>{const cell=sprintEl("div",undefined,"sprint-cell"+(changed.includes(i)?" changed":""));cell.append(sprintEl("small",label),sprintEl("pre",value));grid.append(cell);});root.append(grid);
}
function sprintNav(root,backLabel="Previous step"){const row=sprintEl("div",undefined,"sprint-actions");row.append(sprintButton("← "+backLabel,sprintBack));root.append(row);return row;}
function sprintQuestionLabel(q){return {predict:"Predict the output",flaw:"Spot the flaw",explain:"Choose the explanation"}[q.kind];}
function sprintFeedback(root,q,a){
 const g=sprintGrade(q,a.answer,a.reason,a.confidence,a.assisted);
 const card=sprintEl("div",undefined,"sprint-feedback "+(g.score===2?"good":g.score===0?"bad":"partial"));card.setAttribute("role","status");
 card.append(sprintEl("strong",g.score===2?"Correct · 2/2":g.score===1?"Partially correct · 1/2":"Incorrect · 0/2"));
 for(const [label,actual,correct,ok] of [["Answer",q.choices[a.answer],q.choices[q.correct],g.answerCorrect],["Reason",q.mechanisms[a.reason],q.mechanisms[q.reason],g.reasonCorrect]]){
  const part=sprintEl("div",undefined,"sprint-result "+(ok?"good":"bad"));part.append(sprintEl("strong",label+" · "+(ok?"Correct":"Incorrect")),sprintEl("p","Your choice: "+actual));
  if(!ok)part.append(sprintEl("p","Correct: "+correct,"sprint-correct-text"));card.append(part);
 }
 sprintText(card,q.why);const scheduled=sprintSchedule(sprintProgress(state.events).attempts).get(q.id);sprintText(card,sprintSession?.preview?"Trial feedback · no review or score saved.":(g.score<2||g.confidence<3||g.assisted?"Revision scheduled":"Recall scheduled")+(scheduled?" · "+new Date(scheduled.dueAt).toLocaleDateString(undefined,{month:"short",day:"numeric"}):"")+". This will appear in your warm-up.","muted");root.append(card);return g;
}
function sprintChoice(root,label,choices,key,a,onChange,correctIndex){
 const fs=sprintEl("fieldset");fs.append(sprintEl("legend",label));
 choices.forEach((choice,i)=>{const l=sprintEl("label",undefined,"sprint-choice");const input=document.createElement("input");input.type="radio";input.name="sprint-"+key;input.value=String(i);input.checked=a[key]===i;input.disabled=!!a.checked;
 input.onchange=()=>{a[key]=i;sprintPersist();onChange();};l.append(input,sprintEl("span",choice));if(a.checked&&(a[key]===i||i===correctIndex)){const correct=i===correctIndex;l.classList.add(correct?"choice-good":"choice-bad");l.append(sprintEl("small",a[key]===i?(correct?"Your choice · Correct":"Your choice · Incorrect"):"Correct choice",correct?"sprint-correct-text":""));}fs.append(l);});root.append(fs);
}
// The page outline tracks actual DOM sections, not assessment completion.
let sprintOutlineItems=[],sprintOutlineFrame=0,sprintLastPageKey="";
function sprintOutlineMark(){
 sprintOutlineFrame=0;const rail=$("sprint-outline");if(!rail||rail.hidden||!sprintOutlineItems.length)return;
 const line=$("classroom-top").getBoundingClientRect().bottom+105;
 let active=0;for(let i=0;i<sprintOutlineItems.length;i++){if(sprintOutlineItems[i].target.getBoundingClientRect().top<=line)active=i;}
 const bottom=document.documentElement.scrollHeight-innerHeight-window.scrollY;
 if(bottom<=3&&window.scrollY>0){for(let i=active;i<sprintOutlineItems.length;i++){if(sprintOutlineItems[i].target.getBoundingClientRect().top<innerHeight-40)active=i;}}
 sprintOutlineItems.forEach((item,i)=>{if(i===active)item.button.setAttribute("aria-current","location");else item.button.removeAttribute("aria-current");});
 setText("sprint-outline-position",(active+1)+" / "+sprintOutlineItems.length);
}
function sprintOutlineQueue(){if(!sprintOutlineFrame)sprintOutlineFrame=requestAnimationFrame(sprintOutlineMark);}
function sprintOutlineRefresh(){
 const rail=$("sprint-outline"),root=sprintRoot(),links=$("sprint-outline-links");sprintOutlineItems=[];links.replaceChildren();
 if($("sprint").hidden||!root.childElementCount){rail.hidden=true;return;}
 const selectors=[
 // Include learning sections, not individual controls, feedback widgets or redundant subheadings.
 [".sprint-lesson-head","Lesson overview"],[".visual-world","Interactive visual"],
 [".vw-deeper",null],[".sprint-card > h2",null],[".sprint-card > details",null],["[data-outline]",null],[".chapter-transition","What comes next"]
 ];
 const nodes=new Map();for(const [selector,label] of selectors){for(const el of root.querySelectorAll(selector)){if(nodes.has(el))continue;if(el.matches(".sprint-card > h2")&&el.parentElement.querySelector(".visual-world")&&!el.parentElement.querySelector(".chapter-story"))continue;const name=label??el.dataset.outline??el.querySelector(":scope > summary, :scope > legend")?.textContent??el.textContent;if(name&&name.trim())nodes.set(el,name.trim().slice(0,80));}}
 const ordered=[...nodes.entries()].sort(([a],[b])=>a===b?0:a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
 ordered.forEach(([target,label],i)=>{
 const button=sprintButton(label,()=>{if(target.tagName==="DETAILS")target.open=true;if(!matchMedia("(min-width: 1100px)").matches)$("sprint-outline-details").open=false;target.scrollIntoView({block:"start",behavior:"instant"});sprintOutlineQueue();},"sprint-outline-link");
 target.classList.add("sprint-outline-target");target.id=target.id||"sprint-page-part-"+i;button.setAttribute("aria-controls",target.id);links.append(button);sprintOutlineItems.push({target,button});
 });
 rail.hidden=!sprintOutlineItems.length||document.body.classList.contains("sprint-focus-active");sprintOutlineQueue();
}
function sprintOutlineView(view){if(view!=="sprint"){$("sprint-outline").hidden=true;sprintLastPageKey="";sprintDisplayedContext=null;}else sprintOutlineRefresh();}
function renderSprint(){
 if(!sprintSession)return;const d=sprintSession;
 const key=[d.mode,d.stop,d.stage,d.mode==="checkpoint"||d.stage===2?d.index:"",!!d.preview,!!d.result].join(":");
 sprintDisplayedContext=d.mode==="checkpoint"?{stop:(d.checkpointId==="month-1-foundations"?"checkpoint-month-1":d.checkpointId?.startsWith("month-")?"checkpoint-"+d.checkpointId:"checkpoint-chapter-1"),topic:sprintAssessmentSpec(d.checkpointId).title,checkpointId:d.checkpointId,mode:"checkpoint",question:d.index+1,trial:!!d.preview}:{stop:d.stop,topic:SPRINT_STOPS.find(s=>s.id===d.stop)?.title??d.stop,mode:d.mode,stage:d.stage,trace:d.trace,questionId:d.ids?.[d.index],trial:!!d.preview};
 renderSprintContent();sprintOutlineRefresh();
 if(key!==sprintLastPageKey){sprintLastPageKey=key;window.scrollTo(0,0);sprintOutlineQueue();}
}
function renderSprintContent(){
 if(!sprintSession)return;if(sprintSession.mode==="checkpoint"){renderSprintCheckpoint();return;}const d=sprintSession,s=SPRINT_STOPS.find(x=>x.id===d.stop),root=sprintRoot();root.replaceChildren();
 if(d.preview){const notice=sprintEl("div",undefined,"sprint-preview-banner");notice.append(sprintEl("strong","EXPLORE MODE · trial only"),sprintEl("small","No progress recorded. Trial resets on reload."),sprintButton("Exit trial",()=>{sprintLeavePreview();sprintRefresh();show("today");}));root.append(notice);}
 const labels=["Discover","Trace","Practice","Explain"],originalChapter=sprintChapterStep(s.id),compact=typeof localCheckoutChapter==="function",chapter=compact?{...originalChapter,...localCheckoutChapter(s.id)}:originalChapter;const head=sprintEl("div",undefined,"sprint-lesson-head");
 if(d.mode==="lesson"&&!compact)sprintChapterPath(head,s.id);
 head.append(sprintEl("small",d.mode==="lesson"?("MONTH "+sprintMonth(foundationUnit(s.id)?.week??1)+" · WEEK "+(foundationUnit(s.id)?.week??1)+" · STOP ")+(SPRINT_STOPS.indexOf(s)+1):d.mode==="review"?"MEMORY WARM-UP":"DAILY BRAIN BOOSTER"),sprintEl("h1",s.title));if(!compact||d.mode!=="lesson")head.append(sprintEl("p",s.objective,"muted"));
 if(d.mode==="lesson"){sprintText(head,chapter.question,"chapter-question");if(!compact&&d.stage===0)sprintText(head,chapter.carry,"muted");const progress=sprintEl("nav",undefined,"sprint-progress");progress.setAttribute("aria-label","Lesson stages");labels.forEach((l,i)=>{const button=sprintButton(l,()=>sprintMove(i),i===d.stage?"active":"");if(i===d.stage)button.setAttribute("aria-current","step");progress.append(button);});head.append(progress);if(!compact)sprintText(head,"Next: "+(d.stage===0?"explore how it works":d.stage===1?"predict and verify":d.stage===2?"explain and apply":chapter.next),"muted");}
 const actions=sprintEl("div",undefined,"sprint-lesson-actions");actions.append(sprintButton("Pause & return",()=>{sprintLeavePreview();sprintPersist();sprintRefresh();show("today");}));const notes=sprintButton("Topic notes ("+sprintProgress(state.events).journal.filter(j=>j.stop===s.id).length+")",()=>sprintShowJournal(s.id));notes.id="sprint-current-notes";actions.append(notes);head.append(actions);if(compact&&d.mode==="lesson"){const overview=sprintEl("details",undefined,"chapter-path");overview.append(sprintEl("summary","Chapter overview"));sprintText(overview,s.objective);if(typeof cp013CheckoutBridge==="function"){const path=cp013CheckoutBridge(s.id);if(path){sprintText(overview,path.before);sprintText(overview,path.after);}}sprintChapterPath(overview,s.id);head.append(overview);}root.append(head);
 if(d.stage===0||d.stage===1){visualWorld(root,s,d,d.stage===0);if(d.stage===1&&d.mode==="lesson"&&typeof m1ProjectPanel==="function")m1ProjectPanel(root,s,d);if(d.stage===1&&d.mode==="lesson"&&typeof m2ProjectBridgePanel==="function")m2ProjectBridgePanel(root,s,d);if(d.stage===0&&typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF){if(s.id==="loss-37")reuseSlopeLab(root);if(s.id==="weighted-31")reuseGraphLab(root);}return;}
 if(d.stage===2){
 const q=SPRINT_QUESTIONS.find(x=>x.id===d.ids[d.index]);if(!q){sprintMove(3);return;}
 const a=d.answers[q.id]??={answer:null,reason:null,confidence:null,assisted:false,checked:false};
 const p=sprintPanel(root,sprintQuestionLabel(q));sprintText(p,d.mode==="lesson"?(d.index+1)+" / "+d.ids.length+" · "+q.prompt:q.prompt,"sprint-prompt");sprintCode(p,q.code);
 let check;
 const update=()=>{if(check)check.disabled=sprintBusy||a.checked||a.answer===null||a.reason===null||a.confidence===null;};
 sprintChoice(p,"Choose your answer",q.choices,"answer",a,update,q.correct);sprintChoice(p,"Which mechanism explains it?",q.mechanisms,"reason",a,update,q.reason);
 const conf=sprintEl("fieldset");conf.append(sprintEl("legend","Confidence before reveal"));const buttons=sprintEl("div",undefined,"sprint-actions");
 for(let i=1;i<=5;i++){const b=sprintButton("C"+i,()=>{a.confidence=i;sprintPersist();for(const n of buttons.children)n.setAttribute("aria-pressed",String(n===b));update();});b.setAttribute("aria-pressed",String(a.confidence===i));b.disabled=a.checked;buttons.append(b);}conf.append(buttons);sprintText(conf,"C1 guessing · C5 certain","muted");p.append(conf);
 if(!a.checked){const help=sprintEl("details");help.open=!!a.help;help.append(sprintEl("summary","Need a hint?"));sprintText(help,s.rule);sprintText(help,"Trace the input, operation and result. Compare the rule with your choices.");const learn=sprintButton("Show visual explanation",()=>{a.assisted=true;a.help=true;sprintPersist();const v=visualState(d);if(s.id==="computation-01")visualComputation(help,v,2);else if(s.id==="execution-02")visualExec(help,v,2);else if(foundationUnit(s.id))foundationExplainVisual(help,s,d);else visualTypes(help,v,1);help.append(sprintEl("p",q.why,"sprint-rule"));learn.disabled=true;});help.append(learn);help.ontoggle=()=>{if(help.open){a.assisted=true;a.help=true;sprintPersist();}};p.append(help);
 check=sprintButton("Check answer",async()=>{if(sprintBusy)return;sprintBusy=true;update();try{const g=sprintGrade(q,a.answer,a.reason,a.confidence,a.assisted);if(!d.preview)await add(d.mode==="review"?"review":"practice","python-foundations",JSON.stringify({format:"sprint-attempt-v1",q:q.id,mode:d.mode,...g,answer:a.answer,reason:a.reason}));a.checked=true;sprintPersist();}catch(e){sprintText(p,e.message,"bad");}finally{sprintBusy=false;update();}if(a.checked&&sprintSession===d)renderSprint();},"primary");p.append(check);update();}
 else {const g=sprintFeedback(p,q,a);if(g.score<2){p.append(sprintButton("Relearn this idea",()=>{if(d.mode==="lesson"){d.stage=1;d.trace=0;sprintPersist();renderSprint();}else{const x=sprintEl("div",undefined,"sprint-rule");const v=visualState(d);if(s.id==="computation-01")visualComputation(x,v,2);else if(s.id==="execution-02")visualExec(x,v,2);else if(foundationUnit(s.id))foundationExplainVisual(x,s,d);else visualTypes(x,v,1);sprintText(x,q.why);p.append(x);}}));}
 p.append(sprintButton(d.mode==="lesson"?(d.index<d.ids.length-1?"Next drill →":"Explain and apply →"):"Finish challenge →",()=>{if(d.mode==="lesson"){if(d.index<d.ids.length-1){d.index++;sprintPersist();renderSprint();}else sprintMove(3);}else sprintMove(3);},"primary"));}
 sprintNav(root,d.index>0?"Previous drill":"Previous step");return;
 }
 const p=sprintPanel(root,d.mode==="lesson"?"Explain and apply":"Quick explain");
 if(d.mode==="lesson"){
 const worked=compact&&typeof cp013CheckoutWorked==="function"?cp013CheckoutWorked(s.id,d):null;
 sprintText(p,worked?.context??s.apply);sprintCode(p,worked?.code??s.example);
 sprintText(p,worked?"Worked example · the practice below may use a different setting to check transfer.":"Worked example · use it to solve a new problem.","muted");
 const originalTask=SPRINT_BUILD[s.id],task=compact&&s.id==="computation-01"?{...originalTask,prompt:"Independent transfer: a bus ticket costs 9 dollars and another costs 4 dollars. What is the total fare? Enter the number."}:compact&&s.id==="execution-02"?{...originalTask,prompt:"Independent transfer: print the total fare for two tickets costing 9 and 4 dollars, then print the second ticket price on its own line."}:originalTask;const taskTitle=sprintEl("h3","Try it yourself");taskTitle.dataset.outline="Applied exercise";p.append(taskTitle);sprintText(p,task.prompt);if(task.kind==="guided"){sprintCode(p,task.template);sprintText(p,"Enter only the missing line. The app checks recognized solutions; download the script to run or experiment in real Python.","muted");p.append(sprintButton("Download Python exercise",()=>sprintDownloadPython(task,d.buildCode??"")));}
 const editor=document.createElement("textarea");editor.id="sprint-build-code";editor.rows=3;editor.maxLength=500;editor.spellcheck=false;editor.className="sprint-code";editor.setAttribute("aria-label","Your applied solution");editor.value=d.buildCode??task.starter;editor.oninput=()=>{d.buildCode=editor.value;d.buildChecked=false;d.buildResult=null;sprintPersist();result.replaceChildren();finish.disabled=true;};p.append(editor);
 if(compact&&["execution-02","representation-03"].includes(s.id))p.append(sprintButton("Run my script in Python",()=>openCheckoutScriptLab(editor.value)));
 if(compact&&typeof CHECKOUT_FOUNDATIONS!=="undefined"&&CHECKOUT_FOUNDATIONS[s.id]&&task.kind==="guided")p.append(sprintButton("Run completed script in Python",()=>openCheckoutScriptLab(task.template.replace("# YOUR LINE",editor.value))));
 sprintText(p,task.kind==="guided"?"Guided line check · not a Python runtime.":task.kind==="code"?"Small syntax checker: print, integer literals, strings, + and int only. Not a full Python runtime.":"Enter the numeric result.","muted");
 const result=sprintEl("div");p.append(result);const showResult=()=>{result.replaceChildren();if(!d.buildResult)return;const g=d.buildResult;const box=sprintEl("div",undefined,"sprint-feedback "+(g.correct?"good":"bad"));box.append(sprintEl("strong",g.correct?"Correct":"Incorrect"),sprintEl("p",g.why));if(task.kind==="guided"&&g.correct)box.append(sprintEl("pre","Verified reference output: "+g.expected.join(" · ")));else if(g.output)box.append(sprintEl("pre","Your output: "+g.output.join(" · ")+"\\nExpected: "+g.expected.join(" · ")));result.append(box);};
 p.append(sprintButton("Check my solution",()=>{try{d.buildResult=sprintCheckBuild(s.id,editor.value);}catch(e){d.buildResult={correct:false,why:e.message};}d.buildChecked=true;sprintPersist();showResult();finish.disabled=!d.buildResult.correct||!d.ids.every(id=>d.answers[id]?.checked);},"primary"));
 const hint=sprintEl("details");hint.append(sprintEl("summary","Small hint"),sprintEl("p",task.hint));hint.ontoggle=()=>{if(hint.open){d.buildAssisted=true;sprintPersist();}};p.append(hint);showResult();
 }
 if(d.mode==="lesson"&&typeof m1TransferPanel==="function")m1TransferPanel(root,s,d);
 if(d.mode==="lesson"&&compact&&typeof cp013CheckoutBridge==="function"&&cp013CheckoutBridge(s.id)){const bridge=cp013CheckoutBridge(s.id);sprintText(p,bridge.explain);sprintText(p,bridge.after,"muted");}else sprintText(p,s.explain);
 const ladder={"computation-01":["I know what goes in and what should come out.","I define inputs, a rule and an output.","I specify the algorithm against the required result.","I clarify the output contract before choosing a computation and validating the result."],"execution-02":["The program follows the lines one by one.","The script evaluates expressions and calls print in statement order.","I trace evaluation separately from display to verify behavior.","In straight-line code, expression evaluation precedes the function call; I check the observable output against the specification."],"representation-03":["Numbers and quoted text behave differently.","Integers add; strings concatenate.","I convert valid numeric strings before performing arithmetic.","I inspect operand types, convert explicitly and account for invalid input rather than assuming textual data is numeric."]}[s.id]??foundationUnit(s.id)?.ladder??[];
 const vocabulary=sprintEl("details");vocabulary.append(sprintEl("summary","Technical vocabulary"));
 for(const [i,value] of ladder.entries()){const line=sprintEl("p");line.append(sprintEl("strong",["Everyday","Technical","Engineering","Interview"][i]+": "),document.createTextNode(value));vocabulary.append(line);}
 for(const [term,meaning,usage] of s.vocab){const r=sprintEl("div",undefined,"sprint-word");r.append(sprintEl("strong",term),sprintEl("p",meaning),sprintEl("small",usage));vocabulary.append(r);}p.append(vocabulary);
 const label=sprintEl("label","Your explanation (optional private journal)");label.htmlFor="sprint-journal-entry";label.dataset.outline="Explain in your words";p.append(label);
 const area=document.createElement("textarea");area.id="sprint-journal-entry";area.rows=4;area.maxLength=4000;area.value=d.journal;area.placeholder="The input is… The rule is… The result is…";area.oninput=()=>{d.journal=area.value;sprintPersist();};p.append(area);
 sprintText(p,d.preview?"Trial note · not saved.":"Private note, not auto-graded. Export it from Journal if you want mentor feedback.","muted");
 if(d.mode==="lesson"){const transition=sprintEl("div",undefined,"chapter-transition");transition.append(sprintEl("strong",chapter.takeaway),sprintEl("p",chapter.next));p.append(transition);}
 const finish=sprintButton(d.mode==="lesson"?"Finish this stop":"Finish for today",async()=>{if(sprintBusy)return;sprintBusy=true;finish.disabled=true;try{
 if(d.mode==="lesson"&&(!d.buildResult?.correct||!d.ids.every(id=>d.answers[id]?.checked)))throw Error("Complete the practice questions and correct applied solution first.");
 if(d.preview){sprintLeavePreview();sprintRefresh();show("today");return;}
 if((d.journal.trim()||d.mode==="lesson")&&!d.journalSaved){await add("note","python-foundations",JSON.stringify({format:"sprint-journal-v1",stop:s.id,mode:d.mode,body:d.journal.trim(),...(d.mode==="lesson"?{build:{source:d.buildCode??"",correct:!!d.buildResult?.correct,assisted:!!d.buildAssisted}}:{})}));d.journalSaved=true;sprintPersist();}
 if(d.mode==="lesson"&&!sprintProgress(state.events).completed.has(s.id)){if(!d.buildResult?.correct)throw Error("Correct your applied solution first.");if(!d.ids.every(id=>d.answers[id]?.checked))throw Error("Complete the practice questions first.");await add("practice","python-foundations",JSON.stringify({format:"sprint-stop-v1",stop:s.id,build:{source:d.buildCode??"",correct:!!d.buildResult?.correct,assisted:!!d.buildAssisted}}));}
 delete sprintDrafts[sprintTaskKey(d)];sprintSession=Object.values(sprintDrafts).find(x=>x.mode==="lesson")??Object.values(sprintDrafts)[0]??null;sprintPersist();sprintRefresh();show("today");
 }catch(e){sprintText(p,e.message,"bad");finish.disabled=d.mode==="lesson"&&(!d.buildResult?.correct||!d.ids.every(id=>d.answers[id]?.checked));}finally{sprintBusy=false;}},"primary");finish.disabled=d.mode==="lesson"&&(!d.buildResult?.correct||!d.ids.every(id=>d.answers[id]?.checked));if(d.mode==="lesson"&&!d.ids.every(id=>d.answers[id]?.checked)){sprintText(p,"Finish the practice questions before completing this stop.","muted");p.append(sprintButton("Go to unfinished practice",()=>{d.index=d.ids.findIndex(id=>!d.answers[id]?.checked);sprintMove(2);}));}p.append(finish);sprintNav(root);
}
function sprintOpenCheckpoint(preview=false,id="chapter-1-released"){
 const spec=sprintAssessmentSpec(id),cp=sprintCheckpointProgress(state.events,spec.id);
 if(!preview&&!cp.ready)return;
 mobileMapBeforeEntry({restoreBrowse:preview});
 if(preview){if(!sprintSession?.preview){sprintPersist();sprintBeforePreview=sprintSession;}sprintSession={mode:"checkpoint",checkpointId:spec.id,preview:true,index:0,quizAnswers:{}};}
 else{sprintLeavePreview();if(sprintSession)sprintPersist();sprintSession=sprintDrafts["checkpoint:"+spec.id]??{mode:"checkpoint",checkpointId:spec.id,index:0,quizAnswers:{}};}
 sprintPersist();show("sprint");renderSprint();
}
function renderSprintCheckpoint(){
 const d=sprintSession,spec=sprintAssessmentSpec(d.checkpointId),bank=d.preview?spec.preview:spec.bank,root=sprintRoot();root.replaceChildren();
 const p=sprintPanel(root,spec.id==="chapter-1-released"?"Chapter 1 · end quiz":spec.title+" · end quiz");
 sprintText(p,d.preview?"EXPLORE MODE · sample questions · no progress recorded":bank.length+" questions · "+(bank.length*2)+" points · pass at "+spec.pass+" / "+(bank.length*2),"sprint-eyebrow");
 sprintText(p,"Choose an answer, a reason and confidence. Feedback appears after submission. This checks concepts, not interview mastery.","muted");
 const history=sprintCheckpointProgress(state.events,spec.id);if(!d.preview&&history.attempts.length)sprintText(p,"Retake uses the same question bank; not an unseen assessment.","muted");
 if(d.result){
 const result=d.result,box=sprintEl("div",undefined,"sprint-feedback "+(result.passed?"good":"bad"));
 box.append(sprintEl("strong",(result.passed?"Passed":"Not passed yet")+" · "+result.score+" / "+result.total));
 sprintText(box,d.preview?"Trial result only. No completion recorded.":result.passed?(spec.id==="chapter-1-released"?"Released chapter completed.":spec.title+" passed."):"Review the orange components, then retry.");p.append(box);
 for(const a of result.items){const q=bank.find(x=>x.id===a.id),detail=sprintEl("details");detail.open=!a.score||a.score===1;detail.append(sprintEl("summary",q.prompt+" · "+a.score+"/2"));
 for(const [label,selected,correct,ok] of [["Answer",q.choices[a.answer],q.choices[q.correct],a.answerCorrect],["Reason",q.mechanisms[a.reason],q.mechanisms[q.reason],a.reasonCorrect]]){const part=sprintEl("div",undefined,"sprint-result "+(ok?"good":"bad"));part.append(sprintEl("strong",label+" · "+(ok?"Correct":"Incorrect")),sprintEl("p","Your choice: "+selected));if(!ok)part.append(sprintEl("p","Correct: "+correct,"sprint-correct-text"));detail.append(part);}
 sprintText(detail,q.why);p.append(detail);}
 p.append(sprintButton("Return to Today",()=>{if(d.preview)sprintLeavePreview();else{delete sprintDrafts[sprintTaskKey(d)];sprintSession=Object.values(sprintDrafts).find(x=>x.mode==="lesson")??Object.values(sprintDrafts)[0]??null;sprintPersist();}sprintRefresh();show("today");},"primary"));return;
 }
 const q=bank[d.index],a=d.quizAnswers[q.id]??={answer:null,reason:null,confidence:null};
 sprintText(p,"Question "+(d.index+1)+" / "+bank.length,"sprint-eyebrow");p.append(sprintEl("h2",q.prompt));sprintCode(p,q.code);
 let next;
 const ready=()=>a.answer!==null&&a.reason!==null&&a.confidence!==null;
 const update=()=>{if(next)next.disabled=sprintBusy||!ready();};
 sprintChoice(p,"Choose your answer",q.choices,"answer",a,update,q.correct);sprintChoice(p,"Choose the reason",q.mechanisms,"reason",a,update,q.reason);
 const f=sprintEl("fieldset");f.append(sprintEl("legend","Confidence before reveal"));const buttons=sprintEl("div",undefined,"sprint-actions");for(let i=1;i<=5;i++){const b=sprintButton("C"+i,()=>{a.confidence=i;sprintPersist();for(const n of buttons.children)n.setAttribute("aria-pressed",String(n===b));update();});b.setAttribute("aria-pressed",String(a.confidence===i));buttons.append(b);}f.append(buttons);sprintText(f,"C1 guessing · C5 certain","muted");p.append(f);
 const row=sprintEl("div",undefined,"sprint-actions");const prev=sprintButton("← Previous question",()=>{d.index--;sprintPersist();renderSprint();});prev.disabled=d.index===0;
 next=sprintButton(d.index===bank.length-1?"Submit quiz":"Next question →",async()=>{if(sprintBusy||!ready())return;if(d.index<bank.length-1){d.index++;sprintPersist();renderSprint();return;}sprintBusy=true;update();try{const result=sprintCheckpointGrade(d.quizAnswers,!!d.preview,spec.id);if(!d.preview){if(!sprintCheckpointProgress(state.events,spec.id).ready)throw Error("Finish the lessons before recording the quiz.");await add("assessment","python-foundations",JSON.stringify({format:"sprint-checkpoint-v1",chapter:spec.id,answers:result.items.map(({id,answer,reason,confidence})=>({id,answer,reason,confidence}))}));}d.result=result;sprintPersist();renderSprint();}catch(e){sprintText(p,e.message,"bad");}finally{sprintBusy=false;update();}},"primary");row.append(prev,next);p.append(row);update();
 p.append(sprintButton(d.preview?"Exit trial":"Pause & return",()=>{sprintLeavePreview();sprintPersist();sprintRefresh();show("today");}));
}
function sprintThoughtContext(){
 if($("sprint").hidden||!sprintDisplayedContext)return {stop:"parked-thought",topic:"General thought",mode:"general"};
 const context={...sprintDisplayedContext};
 if(context.mode!=="planned"&&sprintSession){context.stage=sprintSession.stage;context.trace=sprintSession.trace;if(context.stop==="representation-03"&&context.stage===0&&Number.isInteger(sprintSession.representationVisual?.scene))context.scene=sprintSession.representationVisual.scene;if(context.stage===0&&typeof CHECKOUT_FOUNDATIONS!=="undefined"&&CHECKOUT_FOUNDATIONS[context.stop]&&Number.isInteger(sprintSession.checkoutFoundation?.scene))context.scene=sprintSession.checkoutFoundation.scene;context.questionId=sprintSession.ids?.[sprintSession.index];if(context.mode==="checkpoint")context.question=sprintSession.index+1;}
 return context;
}
function sprintNoteTopic(j){return j.context?.topic??SPRINT_STOPS.find(s=>s.id===j.stop)?.title??"General / older thought";}
function sprintContextLabel(context){
 if(!context)return "";
 const stage=["Discover","Trace","Practice","Explain"][context.stage];
 return [context.topic,stage,context.stage===0&&Number.isInteger(context.scene)?"Scene "+(context.scene+1):null,context.stage===1&&Number.isInteger(context.trace)?"Frame "+(context.trace+1):null,context.question?"Question "+context.question:null,context.trial?"Trial":null].filter(Boolean).join(" · ");
}
function sprintShowJournal(stop=""){
 sprintJournalFilter=stop;renderSprintJournal();if(!$("sprint-journal-dialog").open)$("sprint-journal-dialog").showModal();
}
function sprintJumpToNote(j){
 const context=j.context??{},s=SPRINT_STOPS.find(x=>x.id===j.stop);
 $("sprint-journal-dialog").close();
 if(s){
  sprintPreviewLesson(s.id);const d=sprintSession;
  if(Number.isInteger(context.stage)&&context.stage>=0&&context.stage<=3)d.stage=context.stage;
  if(Number.isInteger(context.trace)&&context.trace>=0&&context.trace<(typeof localCheckoutWorld==="function"&&s.id==="execution-02"?5:typeof localRepresentationWorld==="function"&&s.id==="representation-03"?4:typeof CHECKOUT_FOUNDATIONS!=="undefined"&&CHECKOUT_FOUNDATIONS[s.id]?localFoundationTraceLimit(s.id):s.trace.length))d.trace=context.trace;
  if(s.id==="representation-03"&&typeof REPRESENTATION_SCENES!=="undefined"&&Number.isInteger(context.scene)&&context.scene>=0&&context.scene<REPRESENTATION_SCENES.length)d.representationVisual={scene:context.scene,value:3,width:4,char:"3",mode:"number"};
  if(typeof CHECKOUT_FOUNDATIONS!=="undefined"&&CHECKOUT_FOUNDATIONS[s.id]&&Number.isInteger(context.scene)&&context.scene>=0&&context.scene<CHECKOUT_FOUNDATIONS[s.id].scenes.length)d.checkoutFoundation={scene:context.scene,n:5,member:true,variant:0};
  if(context.questionId){const q=SPRINT_QUESTIONS.find(x=>x.id===context.questionId&&x.topic===s.id);if(q){const index=d.ids.indexOf(q.id);if(index>=0)d.index=index;else if(context.mode==="review"||context.mode==="booster"){d.mode=context.mode;d.ids=[q.id];d.index=0;}}}
  renderSprint();window.scrollTo(0,0);
 }else if(context.mode==="planned"&&typeof context.topic==="string"){sprintPlanned(context.topic,context.week,context.heading);}
 else if(context.mode==="checkpoint"){sprintOpenCheckpoint(true,context.checkpointId);}
}
function renderSprintJournal(){
 const root=$("sprint-journal-list");if(!root)return;root.replaceChildren();const p=sprintProgress(state.events),filter=$("sprint-journal-filter");
 const topics=new Map(p.journal.map(j=>[j.stop,sprintNoteTopic(j)]));
 filter.replaceChildren();const all=sprintEl("option","All topics");all.value="";filter.append(all);
 for(const [id,title] of topics){const o=sprintEl("option",title);o.value=id;filter.append(o);}
 if(sprintJournalFilter&&!topics.has(sprintJournalFilter)){const o=sprintEl("option",SPRINT_STOPS.find(s=>s.id===sprintJournalFilter)?.title??"Selected topic");o.value=sprintJournalFilter;filter.append(o);}filter.value=sprintJournalFilter;
 const rows=p.journal.filter(j=>!sprintJournalFilter||j.stop===sprintJournalFilter);
 if(!rows.length){sprintText(root,"No journal entries yet.");return;}
 for(const j of [...rows].reverse()){const row=sprintEl("div",undefined,"sprint-journal-row");row.append(sprintEl("strong",sprintNoteTopic(j)+" · "+new Date(j.at).toLocaleDateString()),sprintEl("small",sprintContextLabel(j.context)|| (j.mode==="scratch"?"Parked thought":"Learning entry"),"muted"),sprintEl("p",String(j.body??"")));if(j.build?.source)row.append(sprintEl("pre",j.build.source,"sprint-code"));if(SPRINT_STOPS.some(s=>s.id===j.stop)||j.context?.mode==="planned"||j.context?.mode==="checkpoint")row.append(sprintButton("Revisit topic",()=>sprintJumpToNote(j)));row.append(sprintButton("Export this entry",()=>exportSprintJournal(j)));root.append(row);}
}
function sprintDownloadPython(task,line){
 const source="# Learning guided exercise. Replace the missing line, run with Python 3, and compare output.\n# Expected: "+task.expected.join(" | ")+"\n"+foundationProgram(task,line.trim()||"# YOUR LINE")+"\n";const url=URL.createObjectURL(new Blob([source],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download="learning-exercise.py";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function sprintDownloadReview(data,name){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function sprintReviewAttempts(p){return p.attempts.map(a=>{const q=SPRINT_QUESTIONS.find(q=>q.id===a.q);return {topic:q.topic,questionId:q.id,question:q.prompt,code:q.code,answer:q.choices[a.answer],correctAnswer:q.choices[q.correct],reason:q.mechanisms[a.reason],correctReason:q.mechanisms[q.reason],score:a.score,confidence:a.confidence,assisted:a.assisted,mode:a.mode,at:a.at};});}
function exportSprintJournal(j){
 const p=sprintProgress(state.events);sprintDownloadReview({format:"learning-review-submission-v1",topic:j.stop,context:j.context??null,mode:j.mode,explanation:j.body,appliedSolution:j.build??null,at:j.at,attempts:sprintReviewAttempts(p).filter(a=>a.topic===j.stop&&a.at<=j.at)},"learning-review-private.json");
}
function sprintExportMentorReview(){
 const p=sprintProgress(state.events),cp=sprintCheckpointProgress(state.events);
 const attempts=sprintReviewAttempts(p),schedule=[...sprintSchedule(p.attempts).values()].map(({q,dueAt,weak,stage})=>({questionId:q,dueAt,weak,stage}));
 const data={format:"learning-mentor-review-v1",exportedAt:new Date().toISOString(),scope:"Committed learning history on this device, including synced records already received. No unsaved drafts, credentials or recovery codes. Guided evidence is not independent mastery.",completed:[...p.completed],availableLessons:SPRINT_STOPS.map(s=>({id:s.id,title:s.title})),next:p.next?.id??null,checkpoint:cp,foundationCheckpoint:sprintCheckpointProgress(state.events,"month-1-foundations"),monthlyCheckpoints:SPRINT_MONTH_IDS.map(id=>({id,...sprintCheckpointProgress(state.events,id)})),...(typeof M1_TRANSFER_TASKS!=="undefined"?{m1DepthCheckpoint:sprintCheckpointProgress(state.events,"month-1-depth"),...(typeof M2_SCENES!=="undefined"?{m2DepthCheckpoint:sprintCheckpointProgress(state.events,"month-2-depth"),m2ExpandedDepthCheckpoint:sprintCheckpointProgress(state.events,"month-2-depth-v2")}:{})}:{ }),codingChallenges:challengeHistory(state.events),...(typeof m1RetentionPlan==="function"?{transferRetention:Object.keys(TRANSFER_RETENTION_BANK).map(child=>{const p=m1RetentionPlan(state.events,child,Date.now());return {child,dueAt:p.dueAt,stage:p.stage,pending:!!p.pending,last:p.last,mentorStatus:p.mentorStatus,reviewedRetentionDays:p.reviewedRetentionDays,reviewedRetentionIntervals:p.reviewedRetentionIntervals,mentorReceipts:p.mentorReceipts,externalAttempts:p.externalAttempts,publicPracticeOnly:true};}),transferRetentionWarning:"Practice scheduling and recorded external mentor feedback, not independently authenticated mastery. Original attempt events are included below."}:{}),...(typeof depthEvidence==="function"?{conceptRecall:depthEvidence(state.events),conceptSchedule:[...depthSchedule(depthEvidence(state.events)).values()]}:{}),attempts,recallSchedule:schedule,journal:p.journal,events:state.events};
 sprintDownloadReview(data,"learning-mentor-review-"+sprintDay()+".json");
}

let codingDrafts={},codingActive=null;
try{codingDrafts=JSON.parse(localStorage.getItem("learning-coding-drafts-v1")||"{}")||{};}catch{}
function codingPersist(){try{localStorage.setItem("learning-coding-drafts-v1",JSON.stringify(codingDrafts));}catch{}}
function codingOpen(id=null,daily=false,forceTrial=false){
 const p=sprintProgress(state.events),rec=challengeRecommendation(state.events,p.completed),root=$("coding-challenge-content");
 if(typeof localPythonLabCleanup==="function")localPythonLabCleanup();
 root.replaceChildren();codingActive=null;
 if(!id){
  sprintText(root,rec.eligible.length+" / "+CODING_CHALLENGES.length+" tasks unlocked · recommended "+CHALLENGE_LEVELS[rec.level-1],"sprint-title");
  sprintText(root,typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF?"Write your own solution and run visible tests using real local Python. SQL challenges use the optional verified SQLite module. Recorded scores remain self-reported; this is not a hidden-test judge.":"Write your own solution and run the downloadable tests on your computer with Python 3. All tests are visible. This is not an online judge; reported results are private and self-reported.","muted");
  if(rec.task)root.append(sprintButton("Today's challenge · "+rec.task.title,()=>codingOpen(rec.task.id,true),"primary"));
  for(let level=1;level<=4;level++){const d=sprintEl("details");d.open=level===rec.level;d.append(sprintEl("summary",CHALLENGE_LEVELS[level-1]));for(const t of CODING_CHALLENGES.filter(x=>x.level===level)){
   const unlocked=rec.eligible.some(x=>x.id===t.id),b=sprintButton(t.title,()=>codingOpen(t.id,false),"sprint-map-stop");
   b.dataset.challengeId=t.id;
   const topic=SPRINT_STOPS.find(s=>s.id===t.requires[0]);b.append(sprintEl("small",unlocked?"Available · "+topic.title:"Preview · after "+topic.title));d.append(b);
  }root.append(d);}
 }else{
  const t=CODING_CHALLENGES.find(t=>t.id===id);if(!t)return;
  const unlocked=rec.eligible.some(x=>x.id===t.id),trial=!unlocked||sprintExplore||forceTrial;
  const d=trial?{source:"",reason:"",assisted:false}:codingDrafts[id]??={source:"",reason:"",assisted:false};
  codingActive={id,trial};
  root.append(sprintButton("← All coding challenges",()=>codingOpen()));
  sprintText(root,(trial?"TRIAL · no credit · ":"")+CHALLENGE_LEVELS[t.level-1]+" · "+SPRINT_STOPS.find(s=>s.id===t.requires[0]).title,"sprint-eyebrow");
  root.append(sprintEl("h3",t.title));sprintText(root,t.prompt);if(t.provenance){const source=sprintEl("a","Adapted exercise fixtures · Exercism (MIT)");source.href=t.provenance.url;source.target="_blank";source.rel="noopener noreferrer";root.append(source);}sprintText(root,"Example input: "+JSON.stringify(t.tests[0][0])+" → "+JSON.stringify(t.tests[0][1]));
  sprintText(root,"The harness provides def solve("+t.args+"): for you. Edit the body only; return the result. Input values must remain unchanged.","muted");
  const editor=sprintEl("textarea");editor.id="coding-source";editor.rows=7;editor.maxLength=5000;editor.spellcheck=false;editor.className="sprint-code";editor.setAttribute("aria-label","Your Python solution body");editor.value=d.source;editor.placeholder="return ...";editor.oninput=()=>{d.source=editor.value;if(!trial)codingPersist();};root.append(editor);
  if(typeof mountLocalPythonLab==="function")mountLocalPythonLab(root,editor,t);
  if(typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF&&["ch41","ch42"].includes(t.id))sprintText(root,"SQL practice uses a real SQLite database in Python. Prepare its optional module once, then run offline. Downloadable tests remain available.","muted");
  if(typeof REUSE_PROOF!=="undefined"&&REUSE_PROOF&&/^ch(0[1-9]|1[012])$/.test(t.id)){const bridge=sprintEl("details");bridge.append(sprintEl("summary","What does return mean in this exercise?"));sprintText(bridge,"The harness wraps your instructions in a named recipe. Its input names already contain the supplied values. return hands your calculated value to the test; print only displays it. We will study function definitions, calls and scope in depth in Week 4. You do not need to write def here.");root.append(bridge);}
  const btn=sprintButton("Download Python tests",()=>{const url=URL.createObjectURL(new Blob([challengeScript(t,editor.value)],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download=t.id+".py";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},"primary");root.append(btn);
  sprintText(root,"Run: python "+t.id+".py (or python3). Change the code and rerun until the tests pass. Press Ctrl+C to interrupt a stuck local run.","muted");
  const hints=sprintEl("details");hints.append(sprintEl("summary","Small hint"),sprintEl("p",t.hint));hints.ontoggle=()=>{if(hints.open){d.assisted=true;if(!trial)codingPersist();}};root.append(hints);
  const tests=sprintEl("details");tests.append(sprintEl("summary","Visible test cases ("+t.tests.length+")"));for(const [args,expected] of t.tests)sprintCode(tests,JSON.stringify(args)+" → "+JSON.stringify(expected));root.append(tests);
  const reference=sprintEl("details");reference.append(sprintEl("summary","Reference solution and complexity"),sprintEl("pre",t.solution,"sprint-code"),sprintEl("p",t.complexity));reference.ontoggle=()=>{if(reference.open){d.assisted=true;if(!trial)codingPersist();}};root.append(reference);
  const explanation=sprintEl("textarea");explanation.id="coding-reason";explanation.rows=3;explanation.maxLength=1500;explanation.placeholder="How did you derive the solution? What is its cost?";explanation.setAttribute("aria-label","Your technical explanation");explanation.value=d.reason;explanation.oninput=()=>{d.reason=explanation.value;if(!trial)codingPersist();};root.append(explanation);
  if(trial)sprintText(root,"Trial: no result, journal entry or difficulty change is recorded.","muted");
  else {
   const score=sprintEl("select");score.id="coding-passed";score.setAttribute("aria-label","Number of local tests passed");const empty=sprintEl("option","Select actual local test result");empty.value="";score.append(empty);for(let i=0;i<=t.tests.length;i++){const o=sprintEl("option",i+" / "+t.tests.length+" passed");o.value=String(i);score.append(o);}root.append(score);
   const help=sprintEl("label");const cb=sprintEl("input");cb.type="checkbox";cb.checked=d.assisted;cb.onchange=()=>{if(cb.checked)d.assisted=true;cb.checked=d.assisted;codingPersist();};help.append(cb,document.createTextNode(" Used assistance (including hints/reference)"));root.append(help);
   const status=sprintEl("p",undefined,"muted"),save=sprintButton("Save local result",async()=>{if(!editor.value.trim()||score.value===""){status.textContent="Enter your actual solution and select the local test result.";return;}save.disabled=true;try{
     const current=challengeRecommendation(state.events,sprintProgress(state.events).completed);
     const isDaily=!!daily||current.task?.id===id;
     await add("practice","python-foundations",JSON.stringify({format:"coding-local-v1",id,source:editor.value,reason:explanation.value,passed:Number(score.value),total:t.tests.length,assisted:!!d.assisted||cb.checked,daily:isDaily}));
     status.textContent="Saved locally as self-reported evidence for mentor review.";score.value="";
    }catch(e){status.textContent=e.message;}finally{save.disabled=false;}
   },"primary");root.append(save,status);sprintText(root,"Only report tests you actually ran. This does not certify independent mastery; your mentor can review the code and test new inputs.","muted");
  }
 }
 if(!$("coding-challenge-dialog").open)$("coding-challenge-dialog").showModal();
}

function stopSprintTimer(){if(sprintTimer!==null)clearInterval(sprintTimer);sprintTimer=null;sprintEnd=0;setText("sprint-timer-status","Timer off");}
function initSprint(){
 window.__sprintReady=true;sprintRestore();
 const top=$("classroom-top");const measure=()=>{document.documentElement.style.setProperty("--classroom-top-height",top.getBoundingClientRect().height+"px");sprintOutlineQueue();};measure();new ResizeObserver(measure).observe(top);window.addEventListener("scroll",sprintOutlineQueue,{passive:true});window.addEventListener("resize",sprintOutlineQueue,{passive:true});sprintRoot().addEventListener("toggle",sprintOutlineQueue,true);$("sprint-outline-details").open=matchMedia("(min-width: 1100px)").matches;
 $("sprint-map-toggle").onclick=()=>{const side=$("sprint-sidebar");side.hidden=!side.hidden;$("sprint-map-toggle").setAttribute("aria-expanded",String(!side.hidden));if(!side.hidden&&document.body.classList.contains("sprint-focus-active")){document.body.classList.remove("sprint-focus-active");$("sprint-focus").textContent="Focus mode";$("sprint-focus").setAttribute("aria-pressed","false");sprintOutlineRefresh();}};
 let mapWasHidden=false;$("sprint-focus").setAttribute("aria-pressed","false");$("sprint-focus").onclick=()=>{const side=$("sprint-sidebar"),on=!document.body.classList.contains("sprint-focus-active");if(on)mapWasHidden=side.hidden;document.body.classList.toggle("sprint-focus-active",on);side.hidden=on||mapWasHidden;$("sprint-map-toggle").setAttribute("aria-expanded",String(!side.hidden));$("sprint-focus").textContent=on?"Exit focus":"Focus mode";$("sprint-focus").setAttribute("aria-pressed",String(on));sprintOutlineRefresh();};
 if(matchMedia("(max-width: 760px)").matches){$("sprint-sidebar").hidden=true;$("sprint-map-toggle").setAttribute("aria-expanded","false");}
 $("sprint-park").onclick=()=>{sprintParkContext=sprintThoughtContext();try{const raw=localStorage.getItem("learning-park-draft-v1");if(raw){let draft;try{draft=JSON.parse(raw);}catch{}if(draft&&typeof draft.body==="string"&&draft.context?.stop){$("sprint-thought").value=draft.body;sprintParkContext=draft.context;}else $("sprint-thought").value=raw;}else $("sprint-thought").value="";}catch{}setText("sprint-park-context",sprintContextLabel(sprintParkContext));$("sprint-park-dialog").showModal();};
 $("sprint-thought").oninput=()=>{try{localStorage.setItem("learning-park-draft-v1",JSON.stringify({body:$("sprint-thought").value,context:sprintParkContext}));}catch{}};
 $("sprint-park-save").onclick=async()=>{const body=$("sprint-thought").value.trim();if(!body)return;$("sprint-park-save").disabled=true;try{await add("note","python-foundations",JSON.stringify({format:"sprint-journal-v1",stop:sprintParkContext?.stop??"parked-thought",mode:"scratch",body,context:sprintParkContext}));$("sprint-thought").value="";try{localStorage.removeItem("learning-park-draft-v1");}catch{}$("sprint-park-dialog").close();}catch(e){setText("sprint-park-error",e.message);}finally{$("sprint-park-save").disabled=false;}};
 $("sprint-challenges").onclick=()=>codingOpen();$("sprint-journal").onclick=()=>sprintShowJournal();$("sprint-journal-filter").onchange=()=>{sprintJournalFilter=$("sprint-journal-filter").value;renderSprintJournal();};$("sprint-journal-all").onclick=()=>sprintShowJournal();$("sprint-review-export").onclick=sprintExportMentorReview;
 $("sprint-timer-start").onclick=()=>{stopSprintTimer();const minutes=Number($("sprint-timer-minutes").value);if(![10,15,25].includes(minutes))return;sprintEnd=Date.now()+minutes*60000;setText("sprint-timer-status","Focus sprint running");sprintTimer=setInterval(()=>{if(Date.now()>=sprintEnd){stopSprintTimer();setText("sprint-timer-status","Time for a short break, if you want.");}},500);};
 $("sprint-timer-stop").onclick=stopSprintTimer;
 $("sprint-timer-toggle").onclick=()=>{$("sprint-timer-dialog").showModal();};
 sprintRefresh();if(sprintSession){show("sprint");renderSprint();}
}
initSprint();
