function m2ProjectBridgePanel(root,s,d){
 const matching=M2_PROJECT_BRIDGE_IDS.filter(id=>id.startsWith(s.id+"."));
 if(!matching.length)return;const c=m2ProjectBridge(matching[0],M1_PROJECT_THREAD);if(!c)return;
 const p=sprintEl("details",undefined,"sprint-panel");p.id="m2-checkout-bridge";p.append(sprintEl("summary","Continue the M1 checkout project"));root.append(p);
 sprintText(p,c.limitation);sprintText(p,"The actual M1 receipt schema (SKU, quantity, integer cents, membership) is reused here. This in-memory model is not a database transaction or production service.");
 sprintText(p,c.experiment);
 p.append(sprintButton("Continue my checkout project",()=>openProjectWorkspace(c,d),"primary"));
 p.append(sprintButton("Run the extended reference",()=>openCheckoutScriptLab(c.source,{traceReferences:true,prediction:c.experiment})),sprintButton("Test the changed boundary",()=>openCheckoutScriptLab(c.changedSource,{traceReferences:true,prediction:c.experiment})),sprintButton("Test unknown zero-quantity SKU",()=>openCheckoutScriptLab(c.unknownSource,{traceReferences:true,prediction:"A valid earlier line and an unknown SKU with zero quantity enter the same reservation. Predict stock and dispatch; unknown SKUs are rejected even at zero."})));
}
