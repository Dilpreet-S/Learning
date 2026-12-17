import {FOUNDATION_UNITS,COURSE_UNITS,foundationUnit,foundationStop,foundationCheck} from "./foundation.mjs";
// Original, generic curriculum. No personal data or external runtime.
export const SPRINT_INTERVALS=[1,3,7,16,35];
export const SPRINT_REVIEW_CAP=6;
// Chapter thread is intentionally distinct from assessment IDs and stored learner progress.
export const SPRINT_CHAPTER={
 title:"How a computer turns an idea into a result",
 promise:"Build a tiny lab counter, then look inside the machine that makes it work.",
 steps:[
 {id:"computation-01",label:"1 · The goal",question:"Why does a machine need exact instructions?",context:"A lab processes samples in two shifts. Every day someone has to add the counts by hand. Your mission: make a little computer program do the reporting.",carry:"Start with the human request, not code.",next:"You have a rule. How do you get a machine to carry it out?",takeaway:"You turned a human goal into inputs, a rule and a result."},
 {id:"execution-02",label:"2 · The instructions",question:"How does the machine carry out our rule?",context:"The lab's total is now a precise calculation. Turn that rule into Python instructions so the computer can repeat it. The second line reports the afternoon count.",carry:"Earlier: two shift counts and a rule for the total.",next:"What happens when the counts arrive as text instead of numbers?",takeaway:"You turned a rule into an executable program and followed the output."},
 {id:"representation-03",label:"3 · The information",question:"How does a computer know what its data means?",context:"The same lab starts receiving its counts from a text file. The digits look identical, but adding text joins the characters. Fix the report by converting them to numbers.",carry:"Earlier: Python runs a rule and displays the result.",next:"Our program still repeats literal values. Next, give values names so we can reuse them.",takeaway:"You fixed a real data-type bug in the same report."},
 {id:"variables-04",label:"4 · Remember values",question:"How can we reuse a value without typing it again?"}
 ]};
export function sprintChapterStep(id){const u=foundationUnit(id);return u?{...u,label:String(4+COURSE_UNITS.indexOf(u))+" · "+u.title}:SPRINT_CHAPTER.steps.find(x=>x.id===id)??null;}

export const SPRINT_STOPS=[
{id:"computation-01",title:"From problem to computation",minutes:12,requires:[],objective:"Turn an everyday problem into inputs, rules and an output.",why:"Before writing code, an engineer must know exactly what the result should mean.",story:"A lab processes samples in two shifts. Its daily report needs the total number of processed samples. A computer cannot infer the intended goal; we specify the inputs, the rule and the output.",rule:"Computation transforms inputs into outputs by following explicit rules.",bridge:"Next, express the lab counter rule as a Python program.",vocab:[["input","Information supplied to a computation","The two record counts are inputs."],["algorithm","A finite, well-defined sequence of steps for solving a problem","Read counts, add them, report the total."],["output","The result produced by the computation","The total is the output."]],trace:[
{label:"Input",code:"Morning: 8\nAfternoon: 5",cells:[["Morning","8"],["Afternoon","5"],["Rule","Not applied"],["Output","Not computed"]],changed:[0,1],caption:"The two counts are given. No result exists yet."},
{label:"Process",code:"Add the two counts: 8 + 5",cells:[["Morning","8"],["Afternoon","5"],["Rule","Add"],["Output","13"]],changed:[2,3],caption:"Addition transforms the two inputs into one total."},
{label:"Output",code:"Report total: 13",cells:[["Morning","8"],["Afternoon","5"],["Rule","Add"],["Output","13 records"]],changed:[3],caption:"The result is now reported with its meaning: a count of records."}],
edge:{question:"What if the request asks for the average instead?",explanation:"The same inputs can produce different outputs. The rule must match the goal: add then divide by the number of counts. A total and an average answer different questions.",cells:[["Total","13"],["Average","6.5"]]},
apply:"A monitoring service has 4 successful checks and 3 failed checks. The requirement is total checks, not successful checks.",example:"Input: 4 successful, 3 failed. Rule: add both. Output: 7 checks.",explain:"Explain why defining the output before writing the algorithm prevents a wrong result."},
{id:"execution-02",title:"How a program follows instructions",minutes:14,requires:["computation-01"],objective:"Predict the output of a short Python program by tracing its execution.",why:"An algorithm is an idea; a program expresses that idea as instructions a machine can execute.",story:"We have the rule for totaling records. Now we need Python to evaluate it and display the result. print is a built-in function (a reusable operation) that displays a value. Python evaluates the expression inside print(), then calls print with that value. In a script, writing an expression alone does not display it. In these simple straight-line programs, statements execute in order.",rule:"Trace straight-line code in order; Python evaluates an expression before passing its value to print().",bridge:"Next, repair the lab report when its counts arrive as text.",vocab:[["program","Instructions written in a form a computer can execute","A Python program implements an algorithm."],["expression","Code evaluated to produce a value","8 + 5 evaluates to 13."],["function call","An instruction to invoke a function","print(13) displays 13."]],trace:[
{label:"Read line 1",code:"print(8 + 5)\nprint(2 + 3)",cells:[["Current line","1"],["Expression","8 + 5"],["Value","Not evaluated"],["Displayed output","—"]],changed:[0,1],caption:"Python starts with the first statement. The parentheses contain the expression to evaluate."},
{label:"Evaluate and print",code:"print(8 + 5)\nprint(2 + 3)",cells:[["Current line","1"],["Expression","8 + 5"],["Value","13"],["Displayed output","13"]],changed:[2,3],caption:"The expression evaluates to 13; print displays it."},
{label:"Next statement",code:"print(8 + 5)\nprint(2 + 3)",cells:[["Current line","2"],["Expression","2 + 3"],["Value","5"],["Displayed output","13\n5"]],changed:[0,1,2,3],caption:"The next statement runs. print normally ends with a newline."}],
edge:{question:"Does writing 8 + 5 alone display 13?",explanation:"In a Python script, an expression statement can evaluate to a value without printing it. An interactive REPL may echo the value; our examples model a script. Use print(8 + 5) to display it.",cells:[["Script: 8 + 5","No displayed output"],["Script: print(8 + 5)","13"]]},
apply:"A monitoring script must display the total number of checks first, then the number of failures.",example:"print(4 + 3)\nprint(3)",explain:"Explain the difference between evaluating an expression and displaying its result."},
{id:"representation-03",title:"Numbers, text and representation",minutes:15,requires:["execution-02"],objective:"Distinguish numeric values from text and explain why their operations differ.",why:"Data arrives from systems in different forms. Treating a number as text can silently produce a wrong result.",story:"Two counts arrive as text: '8' and '5'. The characters look like numbers, but Python treats quoted values as strings. An unquoted whole number is an integer. At a lower level, computers encode information using bits (binary digits, 0 or 1). A type gives a value its interpretation; this lesson focuses on Python values, not their exact physical memory layout. Python uses the types of operands to determine what + does. int('8') converts valid numeric text to an integer; int('eight') raises ValueError because the text cannot represent an integer.",rule:"With two integers, + adds; with two strings, + concatenates (joins the text).",bridge:"Next, names and variables will let our lab report reuse values without repeating them.",vocab:[["integer","A whole-number value","8 is an integer."],["string","An ordered sequence of Unicode characters","'8' is a string containing one character."],["type","A category of value that determines supported operations","int and str support different forms of +."],["conversion","Creating a value of a different type when valid","int('8') produces the integer 8."]],trace:[
{label:"Integers",code:"print(8 + 5)",cells:[["Left operand","8 · int"],["Right operand","5 · int"],["Operation","Numeric addition"],["Output","13"]],changed:[0,1,2,3],caption:"Two integer operands produce an integer sum."},
{label:"Strings",code:"print('8' + '5')",cells:[["Left operand","'8' · str"],["Right operand","'5' · str"],["Operation","String concatenation"],["Output","85"]],changed:[0,1,2,3],caption:"Quotes make string literals. The plus operator joins these two strings."},
{label:"Convert then add",code:"print(int('8') + int('5'))",cells:[["Left operand","8 · int"],["Right operand","5 · int"],["Operation","Convert, then add"],["Output","13"]],changed:[0,1,2,3],caption:"int converts each numeric string before addition. This changes the type of the resulting value."}],
edge:{question:"What if a value cannot be converted?",explanation:"int('eight') raises ValueError because 'eight' is not a valid integer literal for int. A robust program needs to validate or handle bad input. We will learn exception handling later.",cells:[["int('8')","8"],["int('eight')","ValueError"]]},
apply:"A CSV file contains the counts '12' and '3' as text. Display the numeric total, not the joined text.",example:"print(int('12') + int('3'))",explain:"Explain why adding two quoted counts can silently produce the wrong result and how conversion fixes it."}
];
SPRINT_STOPS.push(...COURSE_UNITS.map(foundationStop));
export const SPRINT_WEEKS=[
[1,"Computation and Python execution",["From problem to computation","How a program follows instructions","Numbers, text and representation","Names and variables"]],
[2,"Expressions and decisions",["Operators and data types","Boolean logic","Conditions and branching"]],
[3,"Repetition and collections",["Loops and accumulation","Strings, lists and indexing","References, mutation and copying"]],
[4,"Functions and debugging",["Functions, scope and return","Exceptions and testing","Modular programs"]],
[5,"Arrays and hashing",["Complexity and growth","Arrays and strings","Hash maps and sets"]],
[6,"Linear structures",["Stacks and queues","Linked lists","Binary search and sorting"]],
[7,"Recursive structures",["Recursion and call stack","Trees and heaps","Graphs and traversal"]],
[8,"Math and cumulative practice",["Vectors and matrices","Probability and statistics","DSA review"]],
[9,"Algorithm patterns",["Two pointers and sliding window","Prefix sums and intervals","Greedy and binary search"]],
[10,"Search and optimization",["Backtracking","Dynamic programming","Graph algorithms"]],
[11,"SQL and data",["Joins and aggregation","Window functions and query plans","Data pipelines"]],
[12,"ML foundations",["Features and targets","Regression and classification","Loss and gradients"]],
[13,"Evaluation and statistics",["Metrics and validation","Overfitting and leakage","ML practice"]],
[14,"Neural networks",["Neurons and activation","Backpropagation","Training"]],
[15,"Language models",["Tokenization and embeddings","Attention and transformers","Inference"]],
[16,"Retrieval and RAG",["Indexing and ranking","Chunking and retrieval","Evaluation and grounding"]],
[17,"Agents and integration",["Tool calls and state","MCP and permissions","Failure handling"]],
[18,"Systems foundations",["HTTP and APIs","Databases and caches","Queues and scaling"]],
[19,"Deployment and MLOps",["Packaging and deployment","Monitoring and drift","Reliability and security"]],
[20,"Project implementation",["Problem and baseline","Implementation and experiments","Testing and documentation"]],
[21,"Interview consolidation",["Coding and SQL mocks","ML and system design mocks","Weak-area revision"]],
[22,"Interview readiness",["Timed practice","Project explanation","Applications and next steps"]]
];
export const SPRINT_MONTHS=[["Foundations",1,4],["Data structures and math",5,8],["Algorithms, SQL and ML",9,13],["Applied AI and LLMs",14,17],["Systems and interview readiness",18,22]];
// Prompts use separate objective answer and mechanism checks. All are original.
const Q=(id,topic,kind,level,prompt,code,choices,correct,mechanisms,reason,why,py=null,stdout=null)=>{const shift=[...id].reduce((s,c)=>s+c.charCodeAt(0),0)%mechanisms.length;return {id,topic,kind,level,prompt,code,choices,correct,mechanisms:[...mechanisms.slice(shift),...mechanisms.slice(0,shift)],reason:(reason-shift+mechanisms.length)%mechanisms.length,why,py,stdout};};
export const SPRINT_QUESTIONS=[
Q("c-p1","computation-01","predict",1,"What is the total number of checks?","4 successful checks, 3 failed checks",["4","7","3"],1,["Add both counts because both are included in total.","Use only the successful checks.","Subtract failures from successes."],0,"Total checks includes both categories: 4 + 3 = 7."),
Q("c-f1","computation-01","flaw",1,"The goal is total records. What is wrong?","Inputs: 6 valid records, 2 invalid records\nRule: report only valid records",["The rule excludes part of the required total.","The inputs must be strings.","The rule must use multiplication."],0,["A rule must implement the requested output.","All algorithms require multiplication.","Outputs are always equal to inputs."],0,"The output definition says total, so the rule must include both counts."),
Q("c-e1","computation-01","explain",1,"Which statement correctly describes an algorithm?","Goal: count records from two batches",["A programming language","A defined sequence of steps to solve the problem","Only the final number"],1,["An algorithm is distinct from its implementation.","An algorithm must be Python code.","An algorithm is a stored output."],0,"An algorithm specifies the steps; a program can implement them."),
Q("c-p2","computation-01","predict",2,"Choose a rule for the remaining checks.","Total checks: 14\nCompleted checks: 9\nGoal: remaining checks",["14 + 9","9 - 14","14 - 9"],2,["Remaining equals total minus completed.","Always add input values.","Subtract total from completed."],0,"The goal determines the operation: 14 - 9 = 5."),
Q("c-f2","computation-01","flaw",2,"What is missing from this problem specification?","Inputs: 10, 5\nRule: calculate the result",["The output goal and the operation","A different pair of numbers","A Python installation"],0,["Inputs alone do not determine what to compute.","Every two-number problem is addition.","The computer chooses the goal."],0,"We need a precise goal and rule, not just numbers."),
Q("c-p3","computation-01","predict",3,"A system counts 9 and 6 records. Find the average per batch.","Two batches; equal weight; average = total divided by the number of batches",["15","7.5","3"],1,["Add the two counts, then divide by two.","Subtract one count from the other.","Report the total only."],0,"The mean of two equally weighted values is their sum divided by two."),
Q("x-p1","execution-02","predict",1,"What is displayed, in order?","print(4 + 3)\nprint(3)",["7 then 3","3 then 7","4 then 3"],0,["Each expression is evaluated, then printed in statement order.","Python runs the second statement first.","print displays only the first operand."],0,"First 4 + 3 evaluates to 7; then the next statement prints 3.","print(4 + 3)\nprint(3)","7\n3\n"),
Q("x-f1","execution-02","flaw",1,"Why does this script show no output?","8 + 5",["The expression is invalid.","The value is evaluated but not passed to print.","Python cannot add integers."],1,["Evaluation and display are different actions.","All expressions automatically display in scripts.","The plus sign always causes an error."],0,"An expression statement can evaluate without displaying. A script needs print here.","8 + 5",""),
Q("x-e1","execution-02","explain",1,"What happens before print displays a result?","print(2 + 6)",["Python displays the source code.","Python evaluates the expression 2 + 6.","Python executes the line twice."],1,["A function receives evaluated argument values.","print receives the unevaluated characters.","A plus expression is a statement order marker."],0,"The argument expression is evaluated before the function call.","print(2 + 6)","8\n"),
Q("x-p2","execution-02","predict",2,"Which output appears first?","print(9 + 1)\nprint(4 + 2)",["6","10","9"],1,["Straight-line statements run in order.","Smaller expressions always run first.","The last statement always runs first."],0,"Line one displays 10; line two displays 6.","print(9 + 1)\nprint(4 + 2)","10\n6\n"),
Q("x-f2","execution-02","flaw",2,"Which instruction should replace the first line to show the total?","4 + 6\nprint(2)",["print(4 + 6)","4 + 6","print(2)"],0,["The expression must be passed to print to display its result.","A bare expression always prints in a script.","The second line prints the first result."],0,"Use print(4 + 6) before printing 2.","print(4 + 6)\nprint(2)","10\n2\n"),
Q("x-p3","execution-02","predict",3,"Which two lines display total records, then failed records?","Successful: 11; failed: 4",["print(4)\nprint(11 + 4)","print(11 + 4)\nprint(4)","11 + 4\nprint(4)"],1,["The first statement must print the total and the second the failures.","The first statement needs no display call.","Display failures before the total."],0,"The output order is part of the requirement.","print(11 + 4)\nprint(4)","15\n4\n"),
Q("r-p1","representation-03","predict",1,"What does Python display?","print('8' + '5')",["13","85","Error"],1,["Both operands are strings, so + joins them.","Quotes do not affect type.","+ always performs arithmetic."],0,"The string values are joined, so the displayed characters are 85.","print('8' + '5')","85\n"),
Q("r-f1","representation-03","flaw",1,"How do you produce a numeric total?","print('12' + '3')",["print(int('12') + int('3'))","print('12' + '3')","print('12' + 3)"],0,["Convert both strings to integers before adding.","Convert only one operand.","Two strings are automatically numbers."],0,"Convert both operands so + uses integer addition.","print(int('12') + int('3'))","15\n"),
Q("r-e1","representation-03","explain",1,"Why is 8 different from '8' in Python?","8     '8'",["They always behave identically.","The quotes create a string literal rather than an integer literal.","Quotes are comments."],1,["The types determine supported operations.","The font determines the type.","Python cannot store text."],0,"8 is an int value; '8' is a str value."),
Q("r-p2","representation-03","predict",2,"Predict the displayed value.","print(int('9') + int('4'))",["94","13","Error"],1,["int creates integer values from valid numeric strings.","int joins two strings.","int displays its input without conversion."],0,"Both strings convert successfully and integer addition returns 13.","print(int('9') + int('4'))","13\n"),
Q("r-f2","representation-03","flaw",2,"What happens when this script runs?","print(int('eight'))",["It displays 8.","It displays eight.","It raises ValueError."],2,["The text is not a valid integer representation for int.","All words automatically convert to numbers.","print turns invalid text into zero."],0,"The conversion fails before print receives a value."),
Q("r-p3","representation-03","predict",3,"Select the program that displays the numeric total first, then the original text joined.","Text inputs: '6', '4'",["print('6' + '4')\nprint(int('6') + int('4'))","print(int('6') + int('4'))\nprint('6' + '4')","print('6' + '4')\nprint('6' + '4')"],1,["Use integer conversion for the first expression and concatenation for the second.","Both statements must use the same operand type.","Print always converts text to an integer."],0,"The first line displays 10; the second displays 64.","print(int('6') + int('4'))\nprint('6' + '4')","10\n64\n")
];
// Keep old question IDs stable. Each new lesson has three guided and three booster questions.
for(const u of COURSE_UNITS){u.drills.forEach((q,i)=>{
 const id=u.id+"-q"+(i+1),shift=(i+u.id.length)%3;
 const answers=[q.answer,...q.wrong];const choices=[...answers.slice(shift),...answers.slice(0,shift)];
 SPRINT_QUESTIONS.push(Q(id,u.id,q.kind,i<3?1:i<5?2:3,q.prompt,q.code,choices,(3-shift)%3,[q.reason,...q.misconceptions],0,q.why,q.py,q.stdout));
});}
export const sprintDay=(at=Date.now())=>{const d=new Date(at);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");};
function sprintRecords(events,format){return events.flatMap(e=>{try{const p=JSON.parse(e.text);return p.format===format?[{...p,at:e.at,eventId:e.id,provenance:e.provenance}]:[];}catch{return [];}}).sort((a,b)=>a.at-b.at||a.eventId.localeCompare(b.eventId));}
export function sprintProgress(events){
 const attempts=sprintRecords(events,"sprint-attempt-v1").filter(a=>SPRINT_QUESTIONS.some(q=>q.id===a.q)&&[0,1,2].includes(a.score)&&[1,2,3,4,5].includes(a.confidence));
 const completed=new Set(sprintRecords(events,"sprint-stop-v1").filter(a=>SPRINT_STOPS.some(s=>s.id===a.stop)).map(a=>a.stop));
 const journal=sprintRecords(events,"sprint-journal-v1");
 const next=SPRINT_STOPS.find(s=>!completed.has(s.id))??null;
 return {attempts,completed,journal,next};
}
export function sprintGrade(q,answer,reason,confidence,assisted){
 if(!q||!Number.isInteger(answer)||answer<0||answer>=q.choices.length||!Number.isInteger(reason)||reason<0||reason>=q.mechanisms.length||![1,2,3,4,5].includes(confidence))throw Error("Choose an answer, a reason and confidence.");
 return {answerCorrect:answer===q.correct,reasonCorrect:reason===q.reason,score:Number(answer===q.correct)+Number(reason===q.reason),confidence,assisted:!!assisted};
}
export function sprintSchedule(attempts){
 const map=new Map();
 for(const a of attempts){const old=map.get(a.q),strong=a.score===2&&a.confidence>=3&&!a.assisted;
  const stage=strong&&old&&a.at>=old.dueAt&&a.mode==="review"?Math.min(old.stage+1,SPRINT_INTERVALS.length-1):strong&&old?old.stage:0;
  // Early practice cannot push a due review into the future; weak attempts reset to one day.
  const dueAt=strong&&old&&!(a.at>=old.dueAt&&a.mode==="review")?old.dueAt:a.at+SPRINT_INTERVALS[stage]*86400000;
  map.set(a.q,{q:a.q,stage,dueAt,weak:!strong,last:a});
 }
 return map;
}
export function sprintWarmup(events,at=Date.now()){
 const p=sprintProgress(events),today=sprintDay(at),used=new Set(p.attempts.filter(a=>a.mode==="review"&&sprintDay(a.at)===today).map(a=>a.q));
 const left=Math.max(0,SPRINT_REVIEW_CAP-used.size);
 return [...sprintSchedule(p.attempts).values()].filter(x=>x.dueAt<=at&&!used.has(x.q)).sort((a,b)=>Number(b.weak)-Number(a.weak)||a.dueAt-b.dueAt||a.q.localeCompare(b.q)).slice(0,left).map(x=>SPRINT_QUESTIONS.find(q=>q.id===x.q));
}
export function sprintBooster(events,at=Date.now()){
 const p=sprintProgress(events);if(p.attempts.some(a=>a.mode==="booster"&&sprintDay(a.at)===sprintDay(at)))return null;
 const pool=SPRINT_QUESTIONS.filter(q=>p.completed.has(q.topic));if(!pool.length)return null;
 const latest=new Map(),levels=new Map(),topicLast=new Map();
 for(const a of p.attempts){latest.set(a.q,a);const q=SPRINT_QUESTIONS.find(x=>x.id===a.q);if(!q)continue;
  if(a.mode==="booster"){topicLast.set(q.topic,a.at);const n=levels.get(q.topic)??1;levels.set(q.topic,a.score===2&&a.confidence>=3&&!a.assisted?Math.min(3,n+1):Math.max(1,n-1));}
 }
 const schedule=sprintSchedule(p.attempts);
 return pool.filter(q=>q.level<=(levels.get(q.topic)??1)).sort((a,b)=>{
  const priority=q=>{const x=schedule.get(q.id);return x?.weak&&x.dueAt<=at?0:!latest.has(q.id)?1:2;};
  return priority(a)-priority(b)||((topicLast.get(a.topic)??0)-(topicLast.get(b.topic)??0))||((latest.get(a.id)?.at??0)-(latest.get(b.id)?.at??0))||b.level-a.level||a.id.localeCompare(b.id);
 })[0]??null;
}
export function sprintNextReview(events){const p=sprintProgress(events);return [...sprintSchedule(p.attempts).values()].sort((a,b)=>a.dueAt-b.dueAt)[0]?.dueAt??null;}

// A tiny, deliberately restricted expression checker, not a general Python interpreter.
// Supports integer literals, quoted digit/text strings, +, int(...), print(...).
export function sprintRunMini(source){
 if(typeof source!=="string"||source.length>500)throw Error("Use at most 500 characters for this small exercise.");
 const lines=source.trim().split(/\r?\n/).filter(x=>x.trim());if(!lines.length||lines.length>4)throw Error("Write one to four print statements.");
 const output=[];
 for(const line of lines){
  let i=0;const t=line.trim();const ws=()=>{while(/\s/.test(t[i]??"")&&i<t.length)i++;};
  function accept(x){ws();if(t.slice(i,i+x.length)===x){i+=x.length;return true;}return false;}
  function atom(depth=0){
   if(depth>8)throw Error("Keep the expression small.");ws();
   if(accept("int(")){const v=expr(depth+1);if(!accept(")"))throw Error("Close int with ).");if(typeof v==="number")return v;if(!/^[+-]?\d+$/.test(v.trim()))throw Error("ValueError: that text is not an integer.");const n=Number(v);if(!Number.isSafeInteger(n))throw Error("Use smaller integers.");return n;}
   const m=/^(?:'([^'\\]*)'|"([^"\\]*)"|(-?\d+))/.exec(t.slice(i));
   if(!m)throw Error("Use an integer, quoted string or int(...).");
   i+=m[0].length;
   if(m[3]!==undefined){if(!/^-?(?:0|[1-9]\d*)$/.test(m[3]))throw Error("Use an integer without leading zeros.");const n=Number(m[3]);if(!Number.isSafeInteger(n))throw Error("Use smaller integers.");return n;}
   return m[1]??m[2];
  }
  function expr(depth=0){let v=atom(depth);while(accept("+")){const next=atom(depth);if(typeof v!==typeof next)throw Error("TypeError: + needs two numbers or two strings here.");v=v+next;if(typeof v==="number"&&!Number.isSafeInteger(v))throw Error("Use smaller integers.");}return v;}
  if(!accept("print("))throw Error("Start each line with print(.");const value=expr();if(!accept(")"))throw Error("Close print with ).");ws();if(i!==t.length)throw Error("Use only the taught expression syntax in this checker.");output.push(String(value));
 }return output;
}
export const SPRINT_BUILD={
 "computation-01":{prompt:"New problem: 9 completed checks and 4 failed checks. The goal is total checks. Write the total as a number.",starter:"",expected:["13"],kind:"number",hint:"Total includes both groups. Add 9 and 4."},
 "execution-02":{prompt:"Write two print statements. Display the sum of 9 and 4 first, then display 4.",starter:"",expected:["13","4"],kind:"code",hint:"Use print(9 + 4), then a separate print call for 4."},
 "representation-03":{prompt:"Two numeric strings arrive: '7' and '6'. Write a print statement that converts both and displays their numeric sum.",starter:"",expected:["13"],kind:"code",hint:"Use int on each quoted count before adding."}
};
for(const u of FOUNDATION_UNITS)SPRINT_BUILD[u.id]={...u.task,kind:"guided",starter:""};
export function sprintCheckBuild(stop,source){
 if(foundationUnit(stop))return foundationCheck(stop,source);
 const b=SPRINT_BUILD[stop];if(!b)throw Error("Unknown exercise.");
 const output=b.kind==="number"?[String(source).trim()]:sprintRunMini(source);
 const correct=output.length===b.expected.length&&output.every((v,i)=>v===b.expected[i]);
 // The task asks for the computation, not a hard-coded answer.
 const usesRule=b.kind==="number"||stop==="execution-02"?b.kind==="number"||/print\(\s*(?:9\s*\+\s*4|4\s*\+\s*9)\s*\)/.test(source):/int\(\s*['"]7['"]\s*\)\s*\+\s*int\(\s*['"]6['"]\s*\)|int\(\s*['"]6['"]\s*\)\s*\+\s*int\(\s*['"]7['"]\s*\)/.test(source);
 return {correct:correct&&usesRule,output,expected:b.expected,why:!correct?"Compare your displayed result with the required output.":!usesRule?"The result matches, but the task requires computing it from the inputs rather than hard-coding it.":"Your calculation produces the requested output."};
}

// Checkpoint bank is separate from the daily practice pool.
export const SPRINT_CHECKPOINT=[
 Q("cp-c1","computation-01","predict",2,"A library needs total returned books. Which rule answers its request?","Morning: 6 books\nEvening: 9 books",["6 + 9","(6 + 9) / 2","9 - 6"],0,["The goal includes both batches.","Every request needs a mean.","Only the larger batch matters."],0,"A total combines both batches: 15."),
 Q("cp-c2","computation-01","flaw",2,"A report correctly calculates 10, but the requested result was the average of 3 and 7. What failed?","Inputs: 3, 7\nRule: addition\nOutput: 10",["The machine cannot add.","The chosen rule did not match the requested result.","The output is necessarily a string."],1,["The computation can be correct while the goal is unmet.","All correct arithmetic satisfies any goal.","Changing the display changes the rule."],0,"The sum is correct arithmetic, but the requested average is 5."),
 Q("cp-x1","execution-02","predict",2,"What appears in the terminal, in order?","print(6 + 7)\nprint(2)",["2 then 13","13 then 2","6 then 7"],1,["Evaluate each argument, then print in statement order.","The second line runs first.","print shows individual operands."],0,"The first expression evaluates to 13; the second prints 2."),
 Q("cp-x2","execution-02","flaw",2,"Which change displays the first expression's result too?","5 + 6\nprint(4)",["Leave it unchanged.","Replace it with print(5 + 6).","Replace it with print(4)."],1,["Evaluation alone does not display a value in a script.","Every expression prints automatically.","The last line prints all earlier values."],0,"The expression must be passed to print to display 11."),
 Q("cp-r1","representation-03","predict",2,"What is displayed?","print('4' + '9')",["13","49","Error"],1,["Two strings concatenate.","The quotes disappear before evaluation.","+ always performs integer addition."],0,"The result is the string 49."),
 Q("cp-r2","representation-03","flaw",3,"Which program prints the numeric sum of the two text inputs?","Counts: '3' and '8'",["print('3' + '8')","print(int('3') + '8')","print(int('3') + int('8'))"],2,["Convert both inputs to integers before adding.","Convert only the first operand.","Adding strings always returns an integer."],0,"Both strings convert to integers, producing 11.")
];
export const SPRINT_CHECKPOINT_PREVIEW=SPRINT_STOPS.slice(0,3).flatMap(s=>SPRINT_QUESTIONS.filter(q=>q.topic===s.id&&q.level>1).slice(0,2));
export const SPRINT_CHECKPOINT_PASS=11;

export const FOUNDATION_CHECKPOINT=[
 Q("m1-c","computation-01","flaw",2,"The customer wants remaining stock, not total deliveries. Which rule matches the goal?","Initial stock 12, shipped 7",["12 + 7","12 - 7","7 - 12"],1,["Remaining means initial minus shipped.","All count problems need addition.","The order never matters for subtraction."],0,"The required remaining stock is 5."),
 Q("m1-x","execution-02","predict",2,"What appears?","print(2 + 9)\n3 + 4\nprint(1)",["11 then 7 then 1","11 then 1","1 then 11"],1,["Only the print calls display their evaluated arguments.","Every expression is printed by a script.","Statements execute in reverse order."],0,"The bare expression does not print."),
 Q("m1-r","representation-03","predict",2,"What appears?","print(int('2') + int('9'))",["29","Error","11"],2,["Both strings become integer values.","int joins text.","Quotes make conversion impossible."],0,"The values are converted before addition."),
 Q("m1-v","variables-04","predict",2,"What prints?","a = 6\nb = a\na = a + 4\nprint(a, b)",["10 6","10 10","6 6"],0,["Reassignment of a leaves b bound to the old integer.","b is a live formula.","Integers mutate in place when added."],0,"Only a is rebound."),
 Q("m1-o","operators-05","predict",2,"How many complete groups and leftovers?","print(23 // 6, 23 % 6)",["4 1","3 5","3 0"],1,["23 = 3 × 6 + 5.","Floor division rounds to nearest.","Modulo returns the quotient."],0,"There are three complete groups and five remaining."),
 Q("m1-b","boolean-06","predict",2,"What is the Boolean result?","print(6 >= 6 and not False)",["False","6","True"],2,["Both conditions evaluate to True.","not False is False.","Equality is excluded by >=."],0,"The threshold is included and negation is true."),
 Q("m1-i","conditions-07","predict",2,"Which line prints?","x = 0\nif x < 0:\n    print('negative')\nelse:\n    print('other')",["negative","other","Both"],1,["The predicate is false at zero, selecting else.","Zero is less than zero.","Both branches always run."],0,"Only the else body runs."),
 Q("m1-l","loops-08","predict",2,"What prints?","n = 0\nfor x in [1, 7, 8]:\n    if x > 5:\n        n = n + 1\nprint(n)",["15","3","2"],2,["Only two items satisfy the predicate; each adds one.","Add the matching item values.","Count every item regardless of condition."],0,"The running count becomes two."),
 Q("m1-s","collections-09","predict",2,"What prints?","items = [9, 4, 8, 2]\nprint(items[len(items)-1])",["2","8","IndexError"],0,["Length minus one is the final nonnegative index.","Length itself is the last index.","The first item is at index one."],0,"Index 3 selects 2."),
 Q("m1-a","references-10","predict",2,"What prints?","a = [2]\nb = a\nb.append(7)\nprint(a, b)",["[2] [2, 7]","[2, 7] [2, 7]","None None"],1,["Both names refer to one mutated list.","Assignment creates a separate list.","append returns the new list into both variables."],0,"Both aliases see the mutation."),
 Q("m1-f","functions-11","predict",2,"What prints?","def twice(x):\n    return x + x\nx = 8\nprint(twice(3), x)",["6 6","16 8","6 8"],2,["The local parameter is 3; the global x is unchanged.","The global x overrides every argument.","Calling a function rebinds the global x."],0,"Return gives 6, caller x remains 8."),
 Q("m1-e","exceptions-12","flaw",2,"Which tests cover both conversion paths?","parse converts valid numeric strings and rejects invalid ones.",["parse('4'), parse('bad')","parse('4'), parse('5')","parse('bad'), parse('word')"],0,["One valid and one invalid case exercise both paths.","All text inputs raise exceptions.","Two valid inputs test the handler."],0,"Include both normal and failure inputs."),
 Q("m1-m","modules-13","explain",2,"Which design lets another caller reuse the arithmetic without displaying anything?","parse → calculate → display",["Put print inside every calculation.","Have calculate return a value.","Store all results in a global variable."],1,["Return separates calculation from presentation.","Printing and returning are identical.","Global state makes every function independent."],0,"The caller decides what to do with the returned value.")
];
export const SPRINT_MONTH_IDS=["month-1-foundations","month-2","month-3","month-4","month-5"];
export function sprintMonth(week){return SPRINT_MONTHS.findIndex(m=>week>=m[1]&&week<=m[2])+1||1;}
export function sprintAssessmentSpec(id="chapter-1-released"){
 if(id==="month-1-foundations"){return {id,title:"Month 1 foundation checkpoint",bank:FOUNDATION_CHECKPOINT,preview:SPRINT_STOPS.slice(0,13).map(s=>SPRINT_QUESTIONS.find(q=>q.topic===s.id&&q.level===2)),pass:24};}
 const month=SPRINT_MONTH_IDS.indexOf(id)+1;
 if(month>=2){const units=COURSE_UNITS.filter(u=>sprintMonth(u.week)===month),bank=units.map(u=>{const q=u.checkpoint;return Q("cp-"+u.id,u.id,q.kind,2,q.prompt,q.code,[q.answer,...q.wrong],0,[q.reason,...q.misconceptions],0,q.why,q.py,q.stdout);});
 return {id,title:"Month "+month+" checkpoint",bank,preview:units.map(u=>SPRINT_QUESTIONS.find(q=>q.topic===u.id&&q.level===2)),pass:Math.ceil(bank.length*2*0.9)};}
 return {id:"chapter-1-released",title:"Chapter 1 checkpoint",bank:SPRINT_CHECKPOINT,preview:SPRINT_CHECKPOINT_PREVIEW,pass:SPRINT_CHECKPOINT_PASS};
}

export function sprintCheckpointGrade(answers,preview=false,id="chapter-1-released"){
 const spec=sprintAssessmentSpec(id),bank=preview?spec.preview:spec.bank;
 if(!answers||typeof answers!=="object")throw Error("Complete all checkpoint questions.");
 const items=bank.map(q=>{const a=answers[q.id];if(!a)throw Error("Complete all checkpoint questions.");return {id:q.id,answer:a.answer,reason:a.reason,confidence:a.confidence,...sprintGrade(q,a.answer,a.reason,a.confidence,false)};});
 const score=items.reduce((n,a)=>n+a.score,0),total=bank.length*2;
 return {items,score,total,passed:score>=spec.pass};
}
export function sprintCheckpointProgress(events,id="chapter-1-released"){
 const spec=sprintAssessmentSpec(id),scope=new Set(spec.bank.map(q=>q.topic));
 const completed=new Set([...sprintProgress(events).completed].filter(id=>scope.has(id)));
 const attempts=sprintRecords(events,"sprint-checkpoint-v1").flatMap(a=>{
  try{if(a.chapter!==spec.id)return [];const result=sprintCheckpointGrade(Object.fromEntries(a.answers.map(x=>[x.id,x])),false,spec.id);return [{...result,at:a.at,eventId:a.eventId}];}catch{return [];}
 });
 const ready=completed.size===scope.size,passed=ready&&attempts.some(a=>a.passed),steps=scope.size+1;
 return {ready,passed,attempts,latest:attempts.at(-1)??null,best:attempts.length?Math.max(...attempts.map(a=>a.score)):null,completed:completed.size,lessonCount:scope.size,steps,percent:Math.round(100*(completed.size+Number(passed))/steps)};
}
