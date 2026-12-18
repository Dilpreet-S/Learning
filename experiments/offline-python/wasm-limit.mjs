// CP-003A experimental build-time cap on the original module's defined wasm32 memory.
// No JS heap, worker/process-wide or adversarial resource guarantee.
export const HEAP_MIB = 128;
export const HEAP_PAGES = HEAP_MIB * 16;
const HEADER = Buffer.from([0,97,115,109,1,0,0,0]);
function readU32(b,p,end){
 let n=0;
 for(let i=0;i<5;i++){
  if(p>=end)throw Error("Truncated WASM u32");
  const x=b[p++];if(i===4&&x>15)throw Error("Invalid WASM u32");
  n+=(x&127)*2**(7*i);
  if(!(x&128))return {value:n,next:p};
 }
 throw Error("Invalid WASM u32");
}
function encodeU32(n){
 if(!Number.isSafeInteger(n)||n<0||n>0xffffffff)throw Error("Invalid u32");
 const a=[];do{const x=n%128;n=Math.floor(n/128);a.push(x+(n?128:0));}while(n);
 return Buffer.from(a);
}
export function capDefinedMemory(input,cap=HEAP_PAGES){
 const b=Buffer.from(input);
 if(!b.subarray(0,8).equals(HEADER))throw Error("Unexpected WASM header");
 if(!Number.isInteger(cap)||cap<1||cap>65536)throw Error("Invalid page cap");
 const original=new WebAssembly.Module(b);
 if(WebAssembly.Module.imports(original).some(x=>x.kind==="memory"))throw Error("Imported memory unsupported; refusing uncapped build");
 let p=8,found=null;
 while(p<b.length){
  const start=p,id=b[p++],size=readU32(b,p,b.length),end=size.next+size.value;
  if(end>b.length)throw Error("Truncated section");
  if(id===5){
   if(found)throw Error("Multiple memory sections");
   const count=readU32(b,size.next,end),flags=readU32(b,count.next,end);
   if(count.value!==1||flags.value!==1)throw Error("Expected one non-shared wasm32 memory with declared maximum");
   const min=readU32(b,flags.next,end),max=readU32(b,min.next,end);
   if(max.next!==end||min.value>cap||max.value<cap)throw Error("Incompatible memory limits");
   const payload=Buffer.concat([b.subarray(size.next,min.next),encodeU32(cap)]);
   const output=Buffer.concat([b.subarray(0,start),Buffer.from([5]),encodeU32(payload.length),payload,b.subarray(end)]);
   found={bytes:output,initialPages:min.value,originalMaximumPages:max.value,maximumPages:cap};
  }
  p=end;
 }
 if(!found)throw Error("No defined memory section; refusing uncapped build");
 if(!WebAssembly.validate(found.bytes))throw Error("Capped WASM validation failed");
 return found;
}
