// All records stay in the current browser. No network access.
const STATE_KEY="learning-state-v1";
export async function openLocalStore(){
  let db;
  try{
    if(!globalThis.indexedDB)throw new Error("IndexedDB unavailable");
    db=await new Promise((resolve,reject)=>{
      const req=indexedDB.open("learning-classroom",1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("state"))req.result.createObjectStore("state");};
      req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
      req.onblocked=()=>reject(new Error("Database upgrade blocked"));
    });
  }catch{
    // Explicit fallback; one active tab only, no atomic cross-tab merge.
    try{localStorage.setItem(STATE_KEY+"-probe","1");localStorage.removeItem(STATE_KEY+"-probe");}catch{throw new Error("Browser storage unavailable; progress cannot be saved");}
    const read=()=>validateState(JSON.parse(localStorage.getItem(STATE_KEY)||JSON.stringify(emptyState())));
    return {mode:"localStorage fallback (one tab only)",read:async()=>read(),merge:async incoming=>{
      const merged=mergeStates(read(),incoming);localStorage.setItem(STATE_KEY,JSON.stringify(merged));return merged;
    }};
  }
  function transact(incoming){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("state",incoming?"readwrite":"readonly"),store=tx.objectStore("state");
      let result, failure;
      tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(failure||tx.error);tx.onabort=()=>reject(failure||tx.error||new Error("Storage transaction aborted"));
      const req=store.get(STATE_KEY);
      req.onsuccess=()=>{try{
        const old=validateState(req.result??emptyState());
        result=incoming?mergeStates(old,incoming):old;
        if(incoming)store.put(result,STATE_KEY);
      }catch(e){failure=e;tx.abort();}};
    });
  }
  return {mode:"IndexedDB",read:()=>transact(),merge:incoming=>transact(validateState(incoming))};
}
