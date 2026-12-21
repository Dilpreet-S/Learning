// Progressively disclosed worked checkout artifacts; no learner journal or
// mastery changes. Continue to use the independent transfer/retention panels.
function m1ProjectPanel(root,s,d){
 const revisit=s.id==="loops-08"?["collections-09.sequence"]:s.id==="operators-05"?["variables-04.state","representation-03.precision"]:[];
 const stages=M1_PROJECT_THREAD.filter(x=>x.id.startsWith(s.id+".")||revisit.includes(x.id));if(!stages.length)return;
 const panel=sprintEl("details",undefined,"sprint-panel");panel.open=true;panel.id="m1-project";panel.dataset.outline="Build our checkout";panel.append(sprintEl("summary","Build our checkout · derive and experiment"));root.append(panel);
 const select=sprintEl("select");select.id="m1-project-concept";select.setAttribute("aria-label","Checkout project concept");
 for(const c of stages){const opt=sprintEl("option",c.title+(revisit.includes(c.id)?" · prerequisite revisit":""));opt.value=c.id;select.append(opt);}
 select.value=stages.some(c=>c.id===d.projectConcept)?d.projectConcept:stages[0].id;
 const content=sprintEl("div");panel.append(select,content);
 function draw(){
  const c=stages.find(x=>x.id===select.value)??stages[0];d.projectConcept=c.id;
  const i=M1_PROJECT_THREAD.indexOf(c),previous=M1_PROJECT_THREAD[i-1],following=M1_PROJECT_THREAD[i+1];
  content.replaceChildren();content.append(sprintEl("small","CHECKOUT BUILD "+(i+1)+" / "+M1_PROJECT_THREAD.length+" · worked artifact, no credit","sprint-eyebrow"),sprintEl("h3",c.title));
  if(previous)sprintText(content,"Previous capability: "+previous.title,"muted");
  sprintText(content,c.limitation);
  if(!revisit.includes(c.id)&&["representation-03.precision","variables-04.state"].includes(c.id))sprintText(content,"Deeper revisit: first learn arithmetic operators in the next chapter. Explore this worked example now if you wish.","muted");
  const reasoning=sprintEl("details");reasoning.append(sprintEl("summary","Derive the rule · why it works"));c.derive.forEach(t=>sprintText(reasoning,t));content.append(reasoning);
  const variant=sprintEl("select");variant.id="m1-project-case";variant.setAttribute("aria-label","Checkout experiment case");
  for(const [v,label] of [["base","Current checkout"],["changed","Changed input / rule"]]){const o=sprintEl("option",label);o.value=v;variant.append(o);}
  sprintText(content,c.experiment);content.append(variant);
  const source=sprintEl("details");source.append(sprintEl("summary","Inspect working source"));const code=sprintEl("pre","","sprint-code");source.append(code);content.append(source);
  const expected=sprintEl("details");expected.append(sprintEl("summary","Compare expected console after predicting"));const output=sprintEl("pre","","sprint-code");expected.append(output);
  const renderCase=()=>{const changed=variant.value==="changed";code.textContent=changed?c.changedSource:c.source;output.textContent=changed?c.changedExpected:c.expected;expected.open=false;source.open=false;};variant.onchange=renderCase;
  content.append(sprintButton("Continue my checkout project",()=>openProjectWorkspace(c,d),"primary"));
  content.append(sprintButton("Run and experiment in Python",()=>openCheckoutScriptLab(variant.value==="changed"?c.changedSource:c.source,{traceReferences:true,traceStack:c.id.startsWith("functions-11."),prediction:c.experiment})),expected);
  const boundary=M1_BOUNDARY_CASES[c.id];if(boundary){const lab=sprintEl("details");lab.id="m1-boundary-lab";lab.append(sprintEl("summary","Boundary lab · "+boundary.title));sprintText(lab,boundary.prediction);const why=sprintEl("details");why.append(sprintEl("summary","Explain the observed result"),sprintEl("p",boundary.reason));lab.append(sprintButton("Run boundary and debug",()=>openCheckoutScriptLab(boundary.source,{traceReferences:true,traceStack:c.id.startsWith("functions-11."),prediction:boundary.prediction,debugFocus:true})),why);content.append(lab);}
  if(c.id==="modules-13.oop"){const failure=sprintEl("details");failure.append(sprintEl("summary","Debug the unsafe ownership counterexample"));sprintText(failure,"Both receipts incorrectly see the caller's later edit. Predict the shared quantities and compare with the owned tuple reference above.");failure.append(sprintButton("Run unsafe alias example",()=>openCheckoutScriptLab(M1_OWNERSHIP_COUNTEREXAMPLE,{traceReferences:true,prediction:"Do a_rows, b_rows and cart refer to one list?"})));content.append(failure);}
  if(c.id==="modules-13.internals"){const observation=sprintEl("details");observation.append(sprintEl("summary","Observe object reachability (not physical memory)"));sprintText(observation,"A weak reference does not keep this synthetic object alive. Removing one name leaves its alias; after the final alias is removed, observe weakref after gc.collect. The trace inspector can hold references, so run this without tracing; GC timing and physical memory reclamation are not inferred.");observation.append(sprintButton("Run reachability observation",()=>openCheckoutScriptLab(M1_LIFETIME_OBSERVATION)));content.append(observation);}
  if(previous){const prior=sprintEl("details");prior.append(sprintEl("summary","Revisit the prior checkout capability"));sprintCode(prior,previous.source);prior.append(sprintButton("Run previous artifact",()=>openCheckoutScriptLab(previous.source,{traceReferences:true})));content.append(prior);}
  if(following){sprintText(content,"Next limitation: "+following.limitation,"muted");if(stages.includes(following))content.append(sprintButton("Next checkout capability →",()=>{select.value=following.id;draw();sprintPersist();select.focus();}));}
  else sprintText(content,"Next: searchable inventory, dispatch queues and measured algorithms. Explore mode and these public examples do not establish independent competence.","muted");
  renderCase();
 }
 select.onchange=()=>{draw();sprintPersist();};draw();
}
