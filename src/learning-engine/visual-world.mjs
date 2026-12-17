// Original, deterministic teaching models. Not a physical CPU or a Python interpreter.
export function visualInputs(a=8,b=5){const digit=n=>Number.isInteger(n)&&n>=0&&n<=9?n:0;return {a:digit(a),b:digit(b)};}
export function visualBits(n){if(!Number.isInteger(n)||n<0||n>255)throw Error("Expected an unsigned byte");return Array.from({length:8},(_,i)=>(n>>(7-i))&1);}
export function visualCompute(a,b,operation="sum"){({a,b}=visualInputs(a,b));return operation==="average"?(a+b)/2:a+b;}
export function visualPython(a,b,frame){({a,b}=visualInputs(a,b));const code=["print("+a+" + "+b+")","print("+b+")"];return {code,active:frame===2?1:0,expression:frame===2?String(b):a+" + "+b,value:frame===0?null:frame===1?a+b:b,output:frame===0?[]:frame===1?[a+b]:[a+b,b]};}
export function visualRepresentation(a,b,frame){({a,b}=visualInputs(a,b));return frame===1?{left:String(a),right:String(b),kind:"text",operation:"join",output:String(a)+String(b),bytes:[48+a,48+b]}:{left:a,right:b,kind:"integer",operation:frame===2?"convert then add":"add",output:a+b,bytes:[a,b]};}
// An invented unsigned accumulator CPU, one instruction per cycle, no timing claims.
// RAM cells 0 and 1 contain the input; cell 2 contains the result after STORE.
export function visualCPU(a,b,step){({a,b}=visualInputs(a,b));const program=["LOAD 0","ADD 1","STORE 2","OUT","HALT"];const s={program,pc:0,acc:0,ram:[a,b,0],output:null,active:null,halted:false,phase:"Ready"};
 for(let i=0;i<Math.max(0,Math.min(15,step));i++){
  if(s.halted)break;
  const phase=i%3;
  if(phase===0){s.active=s.pc;s.phase="Fetch";}
  if(phase===1)s.phase="Decode";
  if(phase===2){s.phase="Execute";switch(s.active){case 0:s.acc=s.ram[0];break;case 1:s.acc+=s.ram[1];break;case 2:s.ram[2]=s.acc;break;case 3:s.output=s.acc;break;case 4:s.halted=true;break;}if(!s.halted)s.pc++;}
 }
 return s;
}
