// Original, deterministic semantic model. Integer cents, no tax/payment assumptions.
export const CHECKOUT_CHAPTER={
 title:"From groceries to a receipt",
 promise:"Follow a shopper through checkout, then discover how Python turns a rule into a result.",
 steps:{
 "computation-01":{question:"How does a checkout know what to charge?",context:"You scan bread and milk. Before the checkout can calculate anything, it needs to know which result you want.",takeaway:"Inputs + the correct rule produce the requested output.",next:"Now turn the rule into Python instructions."},
 "execution-02":{question:"How does Python turn two prices into a bill?",context:"The total rule is ready. We need a program that displays the bill, then shows the milk price separately so we can verify it.",takeaway:"Evaluate an expression first; print displays its value.",next:"Next, the scanner supplies text instead of numbers. How can the same-looking digits behave differently?"},
 "representation-03":{question:"How does a checkout understand numbers and text?",context:"The checkout received two prices as text. To understand the mistake, go back to how humans and computers represent information.",takeaway:"The encoding represents characters; Python types determine operations.",next:"Give values meaningful names so a checkout can reuse them."}
 }
};
export function checkoutGoal(a,b,rule){
 if(![a,b].every(n=>Number.isInteger(n)&&n>=0&&n<=999)||!["sum","average"].includes(rule))throw Error("Invalid checkout inputs");
 return {a,b,rule,value:rule==="sum"?a+b:(a+b)/2,correct:rule==="sum"};
}
export function checkoutTrace(a,b,step){
 checkoutGoal(a,b,"sum");
 if(!Number.isInteger(step)||step<0||step>4)throw Error("Invalid execution step");
 const code=["print("+a+" + "+b+")","print("+b+")"];
 const captions=["Python reads the first statement. Nothing has been displayed.","Evaluate the expression: "+a+" + "+b+" becomes "+(a+b)+". The console is still empty.","Call print with "+(a+b)+". The first result appears.","Read the second statement. Its argument is already the integer "+b+".","Call print again. The second value appears on its own line."];
 return {code,line:step<3?0:1,expression:step===0?a+" + "+b:step<=2?String(a+b):String(b),output:step<2?[]:step<4?[a+b]:[a+b,b],caption:captions[step],phase:["Read","Evaluate","Display","Read next","Display"][step]};
}

 // Contract model: price in cents per item, nonnegative integer quantities.
export function checkoutContract(price,quantity){
 if(!Number.isInteger(price)||price<0||price>999||!Number.isInteger(quantity)||quantity<0||quantity>5)throw Error("Invalid contract input");
 return {price,quantity,total:price*quantity,code:"print("+price+" * "+quantity+")"};
}
export function checkoutExpressionExample(show){
 if(typeof show!=="boolean")throw Error("Expected Boolean");
 return {code:show?"print(2 + 3)":"2 + 3",output:show?"5":"",value:5};
}
