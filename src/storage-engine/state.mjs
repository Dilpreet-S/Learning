// Generic learner-state contract; all examples and tests are synthetic.
export const SCHEMA = 1;
export const MAX_BYTES = 5_000_000;
export function emptyState() { return { schema: SCHEMA, events: [] }; }
export function validateState(s) {
  if (!s || s.schema !== SCHEMA || !Array.isArray(s.events) || Object.keys(s).some(k=>!["schema","events"].includes(k)) || s.events.length > 20000) throw new Error("Unsupported or malformed learning state");
  const ids=new Set();
  for (const e of s.events) {
    if (!e || typeof e.id!=="string" || !/^[a-zA-Z0-9-]{1,100}$/.test(e.id) || ids.has(e.id) ||
        !["practice","review","assessment","note"].includes(e.kind) ||
        typeof e.module!=="string" || !/^[a-z][a-z0-9-]{0,100}$/.test(e.module) ||
        !Number.isSafeInteger(e.at) || e.at<0 || typeof e.text!=="string" || e.text.length>12000 ||
        !["independent","assisted","self-reported","unscored"].includes(e.provenance) ||
        Object.keys(e).some(k=>!["id","kind","module","at","text","provenance"].includes(k))) throw new Error("Invalid or duplicate event");
    ids.add(e.id);
  }
  if(new TextEncoder().encode(JSON.stringify(s)).length>MAX_BYTES) throw new Error("State exceeds size limit");
  return s;
}
export function mergeStates(a,b) {
  validateState(a); validateState(b);
  const events=new Map(a.events.map(e=>[e.id,e]));
  for(const e of b.events) {
    const old=events.get(e.id);
    if(old && ["id","kind","module","at","text","provenance"].some(k=>old[k]!==e[k])) throw new Error("Conflicting event ID; no data changed");
    if(!old) events.set(e.id,e);
  }
  return validateState({schema:SCHEMA,events:[...events.values()].sort((x,y)=>x.at-y.at||x.id.localeCompare(y.id))});
}
const enc=new TextEncoder(), dec=new TextDecoder("utf-8",{fatal:true});
const FORMAT="learning-backup", VERSION=1, ITERATIONS=600000;
function b64(bytes){let s=""; for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
function unb64(s){if(typeof s!=="string"||s.length>MAX_BYTES*2)throw new Error("Invalid backup");return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
async function keyFor(password,salt){
  if(typeof password!=="string"||password.length<12||password.length>1024)throw new Error("Use a passphrase of at least 12 characters");
  const material=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt,iterations:ITERATIONS},material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
function header(salt,nonce){return {format:FORMAT,version:VERSION,kdf:"PBKDF2-SHA256",iterations:ITERATIONS,cipher:"AES-256-GCM",salt,nonce};}
export async function encryptState(s,password){
  validateState(s);
  const salt=crypto.getRandomValues(new Uint8Array(16)),nonce=crypto.getRandomValues(new Uint8Array(12));
  const h=header(b64(salt),b64(nonce));
  const ciphertext=await crypto.subtle.encrypt({name:"AES-GCM",iv:nonce,additionalData:enc.encode(JSON.stringify(h))},await keyFor(password,salt),enc.encode(JSON.stringify(s)));
  return {...h,ciphertext:b64(new Uint8Array(ciphertext))};
}
export async function decryptState(backup,password){
  if(!backup || backup.format!==FORMAT||backup.version!==VERSION||backup.kdf!=="PBKDF2-SHA256"||backup.iterations!==ITERATIONS||backup.cipher!=="AES-256-GCM"||Object.keys(backup).length!==8)throw new Error("Unsupported backup format");
  const salt=unb64(backup.salt),nonce=unb64(backup.nonce),cipher=unb64(backup.ciphertext);
  if(salt.length!==16||nonce.length!==12||cipher.length<16||cipher.length>MAX_BYTES+16)throw new Error("Invalid backup lengths");
  const h=header(backup.salt,backup.nonce);
  try {
    const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:nonce,additionalData:enc.encode(JSON.stringify(h))},await keyFor(password,salt),cipher);
    return validateState(JSON.parse(dec.decode(plain)));
  }catch{throw new Error("Unable to restore: wrong passphrase, damaged backup or unsupported state");}
}
