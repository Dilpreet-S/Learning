// Single owner vault. No public signup. Only a provisioned derived token can access it.
const MAX_BODY=1_350_000;
const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const response=(status,body)=>new Response(JSON.stringify(body),{status,headers});
async function sha256(value){const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");}
async function boundedJson(req){
 const declared=req.headers.get("Content-Length");if(declared!==null&&Number(declared)>MAX_BODY)throw new Error("too-large");
 if(!req.body)throw new Error("bad-body");
 const reader=req.body.getReader();let count=0;const chunks=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>MAX_BODY){await reader.cancel();throw new Error("too-large");}chunks.push(value);}}
 finally{reader.releaseLock();}
 const bytes=new Uint8Array(count);let pos=0;for(const c of chunks){bytes.set(c,pos);pos+=c.length;}
 return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
}
export async function onRequest({request,env}){
 const origin=request.headers.get("Origin");if(origin&&origin!==new URL(request.url).origin)return response(403,{error:"Origin rejected"});
 if(!["GET","PUT"].includes(request.method))return response(405,{error:"Method not allowed"});
 const token=/^Bearer ([a-f0-9]{64})$/.exec(request.headers.get("Authorization")||"")?.[1];
 if(!token)return response(401,{error:"Unauthorized"});
 if(!env.LEARNING_SYNC_DB)return response(503,{error:"Sync not activated"});
 try{
 const hash=await sha256(token),db=env.LEARNING_SYNC_DB;
 const row=await db.prepare("SELECT revision, payload FROM learning_sync_v1 WHERE slot=1 AND auth_hash=?").bind(hash).first();
 if(!row)return response(401,{error:"Unauthorized"});
 if(request.method==="GET")return response(200,{revision:row.revision,payload:row.payload===null?null:JSON.parse(row.payload)});
 if(!request.headers.get("Content-Type")?.startsWith("application/json"))return response(415,{error:"Expected JSON"});
 let body;try{body=await boundedJson(request);}catch(e){return response(e.message==="too-large"?413:400,{error:"Invalid or oversized request"});}
 const p=body?.payload;
 if(!Number.isSafeInteger(body?.revision)||body.revision<0||body.revision>=Number.MAX_SAFE_INTEGER||!p||Object.keys(p).length!==3||p.version!==1||typeof p.nonce!=="string"||! /^[A-Za-z0-9+/]{16}$/.test(p.nonce)||typeof p.ciphertext!=="string"||p.ciphertext.length<24||p.ciphertext.length>1_340_000||! /^[A-Za-z0-9+/]+={0,2}$/.test(p.ciphertext))return response(400,{error:"Invalid encrypted snapshot"});
 if(body.revision!==row.revision)return response(409,{conflict:true});
 const result=await db.prepare("UPDATE learning_sync_v1 SET revision=revision+1,payload=?,updated_at=? WHERE slot=1 AND auth_hash=? AND revision=?").bind(JSON.stringify(p),Date.now(),hash,body.revision).run();
 if(result.meta?.changes!==1)return response(409,{conflict:true});
 return response(200,{revision:body.revision+1});
 }catch{return response(503,{error:"Sync temporarily unavailable"});}
}
