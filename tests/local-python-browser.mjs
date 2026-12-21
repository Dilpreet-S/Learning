import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {chromium} from "playwright";
import {ensureLocalPythonReady} from "./local-python-ready.mjs";
import {SPRINT_STOPS} from "../src/learning-engine/sprint.mjs";
import {M1_FINAL_DEPTH,CHECKOUT_FOUNDATIONS} from "../src/learning-engine/checkout-foundations.mjs";
const server=spawn(process.execPath,["scripts/serve-local-python.mjs"],{env:{...process.env,PORT:"0"},stdio:["ignore","pipe","inherit"]});
let browser;
try{
 const [data]=await once(server.stdout,"data");const url=String(data).match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];assert.ok(url,String(data));
 browser=await chromium.launch();
 const context=await browser.newContext({viewport:{width:390,height:844}});
 const pageErrors=[];
 // Race each initial boot against a page exception, and check all later exceptions.
 async function ready(page){
  let fail;
  const error=new Promise((_,reject)=>{fail=e=>reject(new Error("Classroom page error: "+e.message));page.once("pageerror",fail);});
  try{await Promise.race([page.goto(url).then(()=>page.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"))),error]);}
  finally{page.off("pageerror",fail);}
 }
 context.on("page",page=>page.on("pageerror",e=>pageErrors.push(e.message)));
 async function checkFinalScene(page,topic,index){
  const kind=CHECKOUT_FOUNDATIONS[topic]?.scenes[index]?.[2],scene=M1_FINAL_DEPTH[topic]?.[kind];
  if(!scene)return;
  for(const c of scene.cases){
   await page.getByRole("button",{name:c.label,exact:true}).click();
   assert.equal(await page.locator("#m1-depth-expected").textContent(),c.error?"Expected error: "+c.error:"Expected console: "+c.output,kind);
  }
 }
 async function open(page,fromLesson=false){
  await ready(page);
  if(fromLesson){
   if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
   const month=page.locator('#sprint-map details[data-map-key="m0"]');
   if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
   const week=page.locator('#sprint-map details[data-map-key="w4"]');
   if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
   await week.getByRole("button",{name:/Functions, scope and return/}).click();
   assert.match(await page.locator(".representation-scene").textContent(),/One recipe, many calls/);
   for(let i=1;i<22;i++){await page.getByRole("button",{name:"Next →",exact:true}).click();await checkFinalScene(page,"functions-11",i);}
   await page.getByRole("button",{name:"Trace →",exact:true}).click();
   for(let i=1;i<5;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();
   assert.equal(await page.locator("#checkout-foundation-output").textContent(),"7");
   await page.getByRole("button",{name:"Print only",exact:true}).click();
   assert.equal(await page.locator("#checkout-foundation-output").textContent(),"7\nNone");
   await page.getByRole("button",{name:"← Back",exact:true}).click();
   assert.equal(await page.locator("#checkout-foundation-output").textContent(),"7");
   await page.getByRole("button",{name:"Open coding transfer · Clamp a value"}).click();
  }else{
  await page.getByRole("button",{name:"Coding Challenges",exact:true}).click();
  const easy=page.locator("#coding-challenge-content details").nth(1);
  if(!(await easy.evaluate(e=>e.open)))await easy.locator("summary").click();
  await page.getByRole("button",{name:/Clamp a value/}).click();
  }
  assert.match(await page.locator("#coding-challenge-content").textContent(),/TRIAL · no credit/);
 }
 async function run(page,source,expected){
  await page.locator("#coding-source").fill(source);
  await page.getByRole("button",{name:"Run visible tests"}).click();
  await page.waitForFunction(()=>!document.querySelector("#local-python-lab button:nth-of-type(2)").disabled,{},{timeout:45000});
  assert.match(await page.locator("#local-python-output").textContent(),expected);
 }
 const page=await context.newPage();
 await ready(page);
 await page.getByRole("button",{name:"Start next lesson"}).click();
 assert.match(await page.locator(".sprint-lesson-head").textContent(),/How does a checkout know what to charge/);
 await page.getByRole("slider",{name:"Quantity for contract"}).fill("0");assert.match(await page.locator("#checkout-contract-result").textContent(),/= 0 cents/);
 await page.getByRole("slider",{name:"Quantity for contract"}).fill("3");assert.match(await page.locator("#checkout-contract-result").textContent(),/= 750 cents/);
 await page.getByRole("button",{name:"Average price",exact:true}).click();await page.getByRole("button",{name:"Calculate bill"}).click();assert.match(await page.locator("#checkout-output").textContent(),/Goal not met/);
 await page.getByRole("button",{name:"Total cost",exact:true}).click();await page.getByRole("button",{name:"Calculate bill"}).click();assert.match(await page.locator("#checkout-output").textContent(),/425 cents/);
 await page.getByRole("button",{name:"See how it works →"}).click();await page.getByRole("button",{name:"Next trace frame"}).click();await page.getByRole("button",{name:"Next trace frame"}).click();assert.match(await page.locator("#checkout-output").textContent(),/425 cents/);
 await page.getByRole("button",{name:"Pause & return"}).click();
 if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
 await page.getByRole("button",{name:/How a program follows instructions/}).click();await page.getByRole("button",{name:"Expression only",exact:true}).click();assert.match(await page.locator("#checkout-expression-result").textContent(),/Console: empty/);await page.getByRole("button",{name:"Print the value",exact:true}).click();assert.equal(await page.locator("#checkout-expression-result").textContent(),"Console: 5");await page.getByRole("button",{name:"See how it works →"}).click();
 for(let i=0;i<4;i++)await page.getByRole("button",{name:"Next trace frame"}).click();assert.match(await page.locator("#checkout-output").textContent(),/425 then 175/);
 await page.getByRole("button",{name:"Previous trace frame"}).click();assert.match(await page.locator("#checkout-output").textContent(),/425$/);
 await page.getByRole("button",{name:"Try real Python"}).click();await page.getByRole("button",{name:"Prepare local Python"}).click();await page.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python ready"),{},{timeout:90000});
 await page.getByRole("button",{name:"Run Python",exact:true}).click();await page.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python finished"),{},{timeout:45000});assert.equal(await page.locator("#local-python-output").textContent(),"425\n175\n");
 await page.locator('[data-close="coding-challenge-dialog"]').click();await page.getByRole("button",{name:"Exit trial"}).click();
 console.log("PASS: checkout goal, evaluation/console trace, rewind, script execution without function wrapper");
 if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
 await page.getByRole("button",{name:/Numbers, text and representation/}).click();assert.match(await page.locator(".representation-scene").textContent(),/Before the scanner/);
 for(let i=0;i<3;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();
 await page.getByRole("button",{name:"Toggle bit 4",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/Value = 7/);
 for(let i=0;i<5;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/code 51/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();await page.getByRole("button",{name:"é",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/11000011/);
 await page.setViewportSize({width:360,height:780});
 const utf=page.locator("#representation-utf8-result");
 assert.match(await utf.textContent(),/U\+00E9 → C3 A9 \(2 bytes\)/);
 await page.getByRole("button",{name:"🙂",exact:true}).click();
 assert.equal(await utf.textContent(),"U+1F642 → F0 9F 99 82 (4 bytes).");
 assert.equal(await page.locator(".representation-scene").evaluate(e=>e.scrollWidth<=e.clientWidth+1),true);
 await page.getByText("Try another code point / see how bytes are built",{exact:true}).click();
 await page.getByLabel("One code point").fill("e\u0301");
 await page.getByRole("button",{name:"Encode sample"}).click();
 assert.match(await page.locator(".representation-scene").textContent(),/Some visible symbols combine several code points/);
 assert.match(await utf.textContent(),/F0 9F 99 82/);
 await page.getByLabel("One code point").fill("₹");
 await page.getByLabel("One code point").press("Enter");
 assert.equal(await utf.textContent(),"U+20B9 → E2 82 B9 (3 bytes).");
 assert.match(await page.locator(".representation-scene").textContent(),/Byte 2: marker 10/);
 await page.getByRole("button",{name:"Check UTF-8 in Python"}).click();
 await ensureLocalPythonReady(page);
 await page.getByRole("button",{name:"Run Python",exact:true}).click();
 await page.waitForFunction(()=>document.querySelector("#local-python-output").textContent.includes("E2 82 B9"),{},{timeout:45000});
 assert.equal(await page.locator("#local-python-output").textContent(),"U+20B9\n1\n3\nE2 82 B9\n");
 await page.locator('[data-close="coding-challenge-dialog"]').click();
 await page.setViewportSize({width:390,height:844});

 await page.getByRole("button",{name:"Next →",exact:true}).click();await page.getByRole("button",{name:"Text",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/35/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();assert.match(await page.locator(".representation-scene svg").getAttribute("aria-label"),/unsigned using positive eight is 15; signed using negative eight is -1/);assert.match(await page.locator("#signed-weight-comparison").textContent(),/−8 \+ 4 \+ 2 \+ 1 = -1/);await page.getByRole("button",{name:"Flip 8",exact:true}).click();assert.match(await page.locator(".representation-scene svg").getAttribute("aria-label"),/unsigned using positive eight is 7; signed using negative eight is 7/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();await page.getByRole("button",{name:"256",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/256/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();await page.getByRole("button",{name:"Integer cents",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/30 · True/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();await page.getByRole("button",{name:"Convert to int",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/Converted quantity/);
 await page.getByRole("button",{name:"Next →",exact:true}).click();await page.getByRole("button",{name:"Raw literal",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/Four characters/);
 await page.getByRole("button",{name:"Trace →",exact:true}).click();for(let i=0;i<3;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();assert.equal(await page.getByRole("button",{name:"Practice →",exact:true}).isEnabled(),false);
 await page.getByRole("textbox",{name:"Binary recall answer"}).fill("5");await page.getByRole("button",{name:"Check recall"}).click();assert.equal(await page.getByRole("button",{name:"Practice →",exact:true}).isEnabled(),true);
 await page.getByRole("button",{name:"Exit trial"}).click();console.log("PASS: sequential foundations, bit toggles, character codes, UTF-8, Python types and formative recall");
 for(const [title,expected,last,output] of [["Names and variables","Why use names?",8,"5 7"],["Operators and data types","A price is not a rule",13,"1 1"],["Boolean logic","A question with two answers",9,"True"],["Conditions and branching","A Boolean is not an action",8,"DISCOUNT\nRECEIPT"]]){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();const week=page.locator('#sprint-map details[data-map-key="'+(title==="Names and variables"?"w1":"w2")+'"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:new RegExp(title)}).click();assert.ok((await page.locator(".representation-scene").textContent()).includes(expected));
  const expectedCore=async s=>assert.equal(await page.locator("#checkout-core-expected").textContent(),s);
  for(let i=1;i<last;i++){
   await page.getByRole("button",{name:"Next →",exact:true}).click();
   if(title==="Names and variables"&&i===6){await page.getByRole("button",{name:"2price",exact:true}).click();await expectedCore("Expected error: SyntaxError");}
   if(title==="Names and variables"&&i===7){await page.getByRole("button",{name:"Swap both names",exact:true}).click();await expectedCore("Expected console: 4 5");}
   if(title==="Operators and data types"&&i===8)await expectedCore("Expected console: 1");
   if(title==="Operators and data types"&&i===9)await expectedCore("Expected console: 1 1 2");
   if(title==="Operators and data types"&&i===10){await page.getByRole("button",{name:"Divide by zero",exact:true}).click();await expectedCore("Expected error: ZeroDivisionError");}
   if(title==="Boolean logic"&&i===6){await page.getByRole("button",{name:"!=",exact:true}).click();await expectedCore("Expected console: False");}
   if(title==="Boolean logic"&&i===7)await expectedCore("Expected console: True True False");
   if(title==="Boolean logic"&&i===8){await page.getByRole("button",{name:"MILK not in",exact:true}).click();await expectedCore("Expected console: True");}
   if(title==="Conditions and branching"&&i===6)await expectedCore("Expected console: 4.0");
   if(title==="Conditions and branching"&&i===7)await expectedCore("Expected console: DISCOUNT");
   if(title==="Operators and data types")await checkFinalScene(page,"operators-05",i);
  }
  await page.getByRole("button",{name:"Trace →",exact:true}).click();
  for(let i=0;i<(title==="Names and variables"?4:title==="Boolean logic"?2:3);i++)await page.getByRole("button",{name:"Next →",exact:true}).click();assert.equal(await page.locator("#checkout-foundation-output").textContent(),output);await page.getByRole("button",{name:"Exit trial"}).click();
 }console.log("PASS: four sequential checkout foundation stops and reversible code traces");
 for(const [title,expected,scenes,frames,output] of [["Loops and accumulation","A new shopper arrives",12,5,"11"],["Strings, lists and indexing","Positions in a basket",18,4,"5 2"],["References, mutation and copying","Two labels, one basket",7,4,"[5, 4] [5, 4, 9]"]]){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();const week=page.locator('#sprint-map details[data-map-key="w3"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:new RegExp(title)}).click();assert.ok((await page.locator(".representation-scene").textContent()).includes(expected));
  if(title==="Strings, lists and indexing"){await page.getByRole("button",{name:"Index 3",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/IndexError/);}
  const expectCollection=async s=>assert.equal(await page.locator("#checkout-collection-expected").textContent(),s);
  if(title==="Loops and accumulation"){
   const scene=page.locator(".representation-scene"), result=scene.locator("#bridge-result");
   await page.setViewportSize({width:360,height:780});
   assert.equal(await scene.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true);
   assert.doesNotMatch(await scene.locator(".foundation-code").textContent(),/for price/);
   await scene.getByLabel("Index to read").selectOption("2");
   await scene.getByRole("button",{name:"Check index"}).click();
   assert.match(await result.textContent(),/Index 2 selects apples, price \$2/);
   assert.match(await scene.locator("svg").getAttribute("aria-label"),/Apples, index 2, \$2.*Index 2 returns 2/);
   await scene.getByLabel("Index to read").selectOption("3");
   assert.match(await result.textContent(),/Will this index/);
   await scene.getByRole("button",{name:"Check index"}).click();
   assert.match(await result.textContent(),/IndexError.*last valid index is 2/);
   await scene.getByLabel("Basket size").selectOption("0");
   await scene.getByLabel("Index to read").selectOption("0");
   await scene.getByRole("button",{name:"Check index"}).click();
   assert.match(await result.textContent(),/empty list has no valid index/);
   await scene.getByRole("button",{name:"Try real Python"}).click();
   await ensureLocalPythonReady(page);
   await page.getByRole("button",{name:"Run Python",exact:true}).click();
   await page.waitForFunction(()=>document.querySelector("#local-python-output").textContent.includes("IndexError"),{},{timeout:45000});
   await page.locator('[data-close="coding-challenge-dialog"]').click();
   await scene.getByLabel("Basket size").selectOption("3");
   await page.setViewportSize({width:390,height:844});
  }
  for(let i=1;i<scenes;i++){
   await page.getByRole("button",{name:"Next →",exact:true}).click();
   if(title==="Loops and accumulation"&&i===1){
    const scene=page.locator(".representation-scene");
    assert.match(await scene.locator(".foundation-code").textContent(),/for price in prices/);
    await scene.getByRole("button",{name:"Scan next grocery"}).click();
    assert.match(await scene.textContent(),/index 0, price 5/);
    assert.match(await scene.locator("svg").getAttribute("aria-label"),/Bread \$5.*1 item\(s\) scanned. Total 5/);
    console.log("PASS: interactive list bounds precede the first loop, genuine Python empty-list error, distinct index and value");
   }
   if(title==="Loops and accumulation"&&i===9){await page.getByRole("button",{name:"5 to 0 by −2",exact:true}).click();await expectCollection("Expected console: [5, 3, 1]");}
   if(title==="Loops and accumulation"&&i===10){await page.getByRole("button",{name:"Visit next cell",exact:true}).click();assert.match(await page.locator(".representation-scene").textContent(),/1 of 6 visits/);}
   if(title==="Loops and accumulation"&&i===11){await page.getByRole("button",{name:"Start at 1",exact:true}).click();await expectCollection("Expected console: [[1, 5], [2, 4], [3, 2]]");}
   if(title==="Strings, lists and indexing"&&i===9){await page.getByRole("button",{name:"Reverse",exact:true}).click();await expectCollection("Expected console: [4, 8, 2, 4, 5]");}
   if(title==="Strings, lists and indexing"&&i===10){await page.getByRole("button",{name:"Extend",exact:true}).click();await expectCollection("Expected console: [5, 4, 4, 8, 9]\nNone");}
   if(title==="Strings, lists and indexing"&&i===11){await page.getByRole("button",{name:"Filter ≥ 4",exact:true}).click();await expectCollection("Expected console: [10, 8, 16]");}
   if(title==="Strings, lists and indexing"&&i===12){await page.getByRole("button",{name:"Missing quantity",exact:true}).click();await expectCollection("Expected console: [[5, 2], [4, 1]]");}
   if(title==="Strings, lists and indexing"&&i===13){await page.getByRole("button",{name:"Get default",exact:true}).click();await expectCollection("Expected console: 0");}
   if(title==="Strings, lists and indexing"&&i===14){await page.getByRole("button",{name:"List key",exact:true}).click();await expectCollection("Expected error: TypeError");}
   if(title==="Strings, lists and indexing"&&i===15){await page.getByRole("button",{name:"Intersection &",exact:true}).click();await expectCollection("Expected console: ['MILK']");}
   if(title==="Strings, lists and indexing"&&i===16){await page.getByRole("button",{name:"Clean and join",exact:true}).click();await expectCollection("Expected console: EGG | MILK");}
   if(title==="Strings, lists and indexing"&&i===17){await page.getByRole("button",{name:"Append inside list",exact:true}).click();await expectCollection("Expected console: ('EGG', [5, 4, 8])");}
  }
  await page.getByRole("button",{name:"Trace →",exact:true}).click();
  for(let i=1;i<frames;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();assert.equal(await page.locator("#checkout-foundation-output").textContent(),output);
  if(title==="References, mutation and copying"){
   await page.getByRole("button",{name:"Use shared reference",exact:true}).click();
   assert.equal(await page.locator("#checkout-foundation-output").textContent(),"[5, 4, 9] [5, 4, 9]");
   await page.getByRole("button",{name:"Trace nested basket copies"}).click();
   await ensureLocalPythonReady(page);
   await page.getByRole("button",{name:"Run Python",exact:true}).click();
   await page.locator("#debug-trace-event").waitFor({timeout:45000});
   await page.getByRole("button",{name:"Last event",exact:true}).click();
   const graph=page.locator("#debug-trace-references");
   const bindings=await graph.locator("details > ul > li").allTextContents();
   const target=name=>bindings.find(x=>x.startsWith(name+" → ")).split(" → ")[1];
   const card=label=>graph.locator('[data-trace-object="'+label.split(" ").at(-1)+'"]');
   assert.equal(target("original"),target("alias"));
   assert.notEqual(target("original"),target("shallow"));
   const child=async label=>(await card(label).locator("li").first().textContent()).split(" → ")[1];
   const shared=await child(target("original")),deep=await child(target("separate"));
   assert.equal(await child(target("shallow")),shared);
   assert.notEqual(shared,deep);
   assert.match(await card(shared).textContent(),/\[1\] → 9/);
   assert.doesNotMatch(await card(deep).textContent(),/→ 9/);
   assert.equal(await page.locator("#local-python-output").textContent(),"[[1, 9], [2]] [[1], [2]]");
   await page.getByRole("button",{name:"Previous event",exact:true}).click();
   await page.getByRole("button",{name:"Previous event",exact:true}).click();
   assert.doesNotMatch(await card(shared).textContent(),/→ 9/);
   assert.equal(await graph.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true);
   await page.getByText("Edit source and rerun",{exact:true}).click();await page.locator("#debug-trace-source").fill("print(42)");
   assert.equal(await graph.isVisible(),false);
   await page.getByRole("button",{name:"Run Python",exact:true}).click();
   await page.locator("#debug-trace-event").waitFor({timeout:45000});
   assert.equal(await page.locator("#local-python-output").textContent(),"42");
   assert.equal(await graph.count(),0);
   await page.locator('[data-close="coding-challenge-dialog"]').click();
   console.log("PASS: actual alias and nested copy inspection, mutation rewind, separate console, editable rerun");
  }
  await page.getByRole("button",{name:"← Back",exact:true}).click();assert.equal(await page.locator("#checkout-foundation-output").textContent(),"Not displayed yet");await page.getByRole("button",{name:"Exit trial"}).click();
 }console.log("PASS: loops, indexing, shared and copied list traces");
 for(const [title,expected,scenes,output] of [["Exceptions and testing","A mistake is not always a crash",15,"5\ndone"],["Modular programs","Separate responsibilities",30,"9"]]){
  if(await page.locator("#sprint-sidebar").evaluate(e=>e.hidden))await page.locator("#sprint-map-toggle").click();
  const month=page.locator('#sprint-map details[data-map-key="m0"]');if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();const week=page.locator('#sprint-map details[data-map-key="w4"]');if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
  await week.getByRole("button",{name:new RegExp(title)}).click();assert.ok((await page.locator(".representation-scene").textContent()).includes(expected));
  for(let i=1;i<scenes;i++){await page.getByRole("button",{name:"Next →",exact:true}).click();await checkFinalScene(page,title==="Exceptions and testing"?"exceptions-12":"modules-13",i);}
  await page.getByRole("button",{name:"Trace →",exact:true}).click();
  for(let i=1;i<4;i++)await page.getByRole("button",{name:"Next →",exact:true}).click();assert.equal(await page.locator("#checkout-foundation-output").textContent(),output);
  if(title==="Exceptions and testing"){await page.getByRole("button",{name:"Use invalid text",exact:true}).click();assert.equal(await page.locator("#checkout-foundation-output").textContent(),"invalid\ndone");}
  await page.getByRole("button",{name:"Exit trial"}).click();
 }console.log("PASS: exceptions and modular program sequences");
 await open(page,true);
 await ensureLocalPythonReady(page);
 await run(page,"return -1",/Passed 0\/3 visible tests/);
 await run(page,"return max(low, min(x, high))",/Passed 3\/3 visible tests/);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.close();await context.setOffline(true);
 const offline=await context.newPage();await open(offline);
 await offline.waitForFunction(()=>document.querySelector("#local-python-status").textContent.startsWith("Python ready"),{},{timeout:45000});
 await run(offline,"return max(low, min(x, high))",/Passed 3\/3 visible tests/);
 assert.equal(await offline.locator("#coding-passed").count(),0,"Trial must not allow saving a score");
 console.log("PASS: connected function-call trace, return vs print, rewind, lesson-to-challenge transfer, genuine integrated Python visible tests, incorrect/correct solution feedback, offline cold reload, non-recording trial");
 const review=await browser.newContext({viewport:{width:390,height:844}});
 const cap=await review.newPage();cap.on("pageerror",error=>pageErrors.push(error.message));await ready(cap);
 await cap.evaluate(async stops=>{
  const db=await new Promise((ok,fail)=>{const req=indexedDB.open("learning-classroom",1);req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error);});
  try{await new Promise((ok,fail)=>{const tx=db.transaction("state","readwrite");tx.oncomplete=ok;tx.onerror=()=>fail(tx.error);
   tx.objectStore("state").put({schema:1,events:stops.map((stop,i)=>({id:"synthetic-"+i,at:i,kind:"assessment",module:"python-foundations",provenance:"self-reported",text:JSON.stringify({format:"sprint-stop-v1",stop})}))},"learning-state-v1");
  });}finally{db.close();}
 },SPRINT_STOPS.slice(0,12).map(s=>s.id));
 await cap.reload();await cap.waitForFunction(()=>document.getElementById("storage-status").textContent.includes("IndexedDB"));
 if(await cap.locator("#sprint-sidebar").evaluate(e=>e.hidden))await cap.locator("#sprint-map-toggle").click();
 const month=cap.locator('#sprint-map details[data-map-key="m0"]');
 if(!(await month.evaluate(e=>e.open)))await month.locator(":scope > summary").click();
 const week=cap.locator('#sprint-map details[data-map-key="w4"]');
 if(!(await week.evaluate(e=>e.open)))await week.locator(":scope > summary").click();
 await week.getByRole("button",{name:/Modular programs/}).click();
 await cap.getByRole("button",{name:"Explain",exact:true}).click();
 await cap.locator("#m1-transfer-select").selectOption("m1-modules-13.integration");
 await cap.getByRole("button",{name:"Open script transfer",exact:true}).click();
 await cap.getByText("Save a first attempt for your mentor",{exact:true}).click();
 await cap.getByRole("button",{name:"Save first capstone snapshot"}).click();
 await cap.getByText("Add your script, a short explanation and your confidence.",{exact:true}).waitFor();
 await cap.locator("#m1-transfer-source").fill("print('synthetic first attempt')");
 await cap.getByLabel("Capstone reasoning").fill("Reject invalid rows before aggregation.");
 await cap.getByLabel("Capstone confidence").selectOption("3");
 await cap.getByRole("button",{name:"Save first capstone snapshot"}).click();
 await cap.getByText("First snapshot saved in your private journal.",{exact:false}).waitFor();
 await cap.locator("#m1-transfer-source").fill("print('later edit')");
 await cap.locator('[data-close="coding-challenge-dialog"]').click();
 await cap.locator("#sprint-journal").click();
 const saved=cap.locator(".sprint-journal-row").filter({hasText:"M1 capstone first snapshot"});
 assert.equal(await saved.count(),1);
 assert.match(await saved.textContent(),/Reject invalid rows before aggregation/);
 assert.match(await saved.textContent(),/synthetic first attempt/);
 assert.doesNotMatch(await saved.textContent(),/later edit/);
 await review.close();
 console.log("PASS: private ungraded capstone snapshot preserves first code and explanation");
 assert.deepEqual(pageErrors,[],"Unexpected browser page errors");
 await context.close();
}finally{if(browser)await browser.close();server.kill();}
