import {validateState,emptyState} from "./state.mjs";
// Cloud sync uses a high-entropy recovery code, never a human password.
// The server receives only a separate derived bearer token and AES-GCM ciphertext.
export const SYNC_MAX_BYTES=1_000_000;
export function normalizeSyncCode(code){
 const clean=String(code??"").trim().replace(/-/g,"").toLowerCase();
 if(!/^[a-f0-9]{64}$/.test(clean))throw new Error("Enter the 64-character recovery code from your private setup file.");
 return clean;
}
export async function syncKeys(code){
 const clean=normalizeSyncCode(code),raw=Uint8Array.from(clean.match(/../g),x=>parseInt(x,16)),encoder=new TextEncoder();
 const material=await crypto.subtle.importKey("raw",raw,"HKDF",false,["deriveBits","deriveKey"]);
 const params=info=>({name:"HKDF",hash:"SHA-256",salt:encoder.encode("learning-sync-v1"),info:encoder.encode(info)});
 const auth=await crypto.subtle.deriveBits(params("bearer-token"),material,256);
 const key=await crypto.subtle.deriveKey(params("aes-gcm"),material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
 return {token:Array.from(new Uint8Array(auth),b=>b.toString(16).padStart(2,"0")).join(""),key};
}
function syncB64(bytes){let s="";for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
function syncUnb64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
const syncAAD=new TextEncoder().encode("learning-sync-snapshot-v1");
export async function sealSyncState(s,key){
 validateState(s);
 const plain=new TextEncoder().encode(JSON.stringify(s));
 if(plain.length>SYNC_MAX_BYTES)throw new Error("Sync size limit reached. Your local progress is safe; export an encrypted backup.");
 const nonce=crypto.getRandomValues(new Uint8Array(12));
 const ciphertext=await crypto.subtle.encrypt({name:"AES-GCM",iv:nonce,additionalData:syncAAD},key,plain);
 return {version:1,nonce:syncB64(nonce),ciphertext:syncB64(new Uint8Array(ciphertext))};
}
export async function openSyncState(p,key){
 if(!p||p.version!==1||typeof p.nonce!=="string"||p.nonce.length!==16||typeof p.ciphertext!=="string"||p.ciphertext.length>1_340_000)throw new Error("Invalid encrypted sync data");
 try{
 const nonce=syncUnb64(p.nonce),cipher=syncUnb64(p.ciphertext);
 if(nonce.length!==12||cipher.length<16||cipher.length>SYNC_MAX_BYTES+16)throw new Error("Invalid encrypted sync size");
 const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:nonce,additionalData:syncAAD},key,cipher);
 return validateState(JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(plain)));
 }catch{throw new Error("Cannot decrypt cloud progress. Local data was not replaced.");}
}
// Compare-and-swap revision protects concurrent devices. A conflict forces another pull/merge.
export async function syncVault({store,keys,request,signal}){
 const check=()=>{if(signal?.aborted)throw new Error("Sync canceled");};
 for(let attempt=0;attempt<5;attempt++){
 check();const remote=await request("GET",null,keys.token,signal);
 if(!remote||!Number.isSafeInteger(remote.revision)||remote.revision<0||!("payload" in remote))throw new Error("Invalid sync response");
 const cloud=remote.payload===null?emptyState():await openSyncState(remote.payload,keys.key);
 check();const merged=await store.merge(cloud);check();
 // Merge rejects conflicting IDs; an equal event count means all local events exist remotely.
 if(merged.events.length===cloud.events.length)return {state:await store.read(),revision:remote.revision};
 const payload=await sealSyncState(merged,keys.key);check();
 const result=await request("PUT",{revision:remote.revision,payload},keys.token,signal);
 if(result?.conflict===true)continue;
 if(result?.revision!==remote.revision+1)throw new Error("Invalid sync acknowledgement");
 return {state:await store.read(),revision:result.revision};
 }
 throw new Error("Concurrent sync busy. Local changes remain saved; retry shortly.");
}
