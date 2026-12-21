/* Actual SQLite in a dedicated, disposable worker. */
importScripts('./vendor/sqljs/sql-wasm.js','./sql-core.js');
let used=false;
self.onmessage=async e=>{if(used)return;used=true;try{const m=e.data;if(!m||!(m.wasm instanceof ArrayBuffer))throw Error('Invalid runtime request');
 const SQL=await initSqlJs({wasmBinary:new Uint8Array(m.wasm)});
 const out=VLLSQLCore.execute(SQL,m.request);self.postMessage({ok:true,...out},[out.snapshot.buffer]);
 }catch(error){self.postMessage({ok:false,error:String(error.message||error).slice(0,400)});}};
