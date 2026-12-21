/* VLL R03 SQL core. All data is synthetic; SQL and JS are distinct. */
(function(root){
'use strict';
const SCHEMA="\nCREATE TABLE IF NOT EXISTS receipts (\n  receipt_id TEXT PRIMARY KEY NOT NULL,\n  member INTEGER NOT NULL CHECK(member IN (0,1)),\n  subtotal_cents INTEGER NOT NULL CHECK(subtotal_cents >= 0),\n  discount_cents INTEGER NOT NULL CHECK(discount_cents >= 0),\n  total_cents INTEGER NOT NULL CHECK(total_cents = subtotal_cents - discount_cents AND total_cents >= 0)\n);\nCREATE TABLE IF NOT EXISTS receipt_lines (\n  receipt_id TEXT NOT NULL REFERENCES receipts(receipt_id),\n  sku TEXT NOT NULL,\n  quantity INTEGER NOT NULL CHECK(quantity > 0),\n  unit_price_cents INTEGER NOT NULL CHECK(unit_price_cents >= 0),\n  total_cents INTEGER NOT NULL CHECK(total_cents = quantity * unit_price_cents),\n  PRIMARY KEY(receipt_id, sku)\n);\n",MAX=1048576;
function rows(db,sql,args=[]){
 const s=db.prepare(sql);try{s.bind(args);const columns=s.getColumnNames();if(columns.length>30)throw Error('At most 30 columns');
 const rows=[];let truncated=false;while(s.step()){if(rows.length===100){truncated=true;break;}rows.push(s.get().map(v=>v instanceof Uint8Array?'[binary '+v.length+' bytes]':typeof v==='string'&&v.length>400?v.slice(0,400)+'…':v));}
 return {columns,rows,truncated};}finally{s.free();}
}
function fixture(SQL){const db=new SQL.Database();db.run('PRAGMA foreign_keys=ON');db.run(SCHEMA);
 for(const r of [['R001',1,230,10,220],['R002',0,100,0,100],['R003',0,40,0,40]])db.run('INSERT INTO receipts VALUES(?,?,?,?,?)',r);
 for(const l of [['R001','APP',6,25,150],['R001','BRD',2,40,80],['R002','APP',4,25,100],['R003','BRD',1,40,40]])db.run('INSERT INTO receipt_lines VALUES(?,?,?,?,?)',l);return db;}
function schemaRows(db){return db.exec('SELECT type,name,tbl_name,sql FROM sqlite_master ORDER BY name')[0]?.values||[];}
function open(SQL,bytes){if(!bytes)return fixture(SQL);
 if(bytes.length<100||bytes.length>MAX)throw Error('Choose a checkout database under 1 MiB');
 const db=new SQL.Database(bytes),ref=fixture(SQL);
 try{
 if(JSON.stringify(schemaRows(db))!==JSON.stringify(schemaRows(ref)))throw Error('Wrong checkout schema');
 db.run('PRAGMA foreign_keys=ON');
 if(db.exec('PRAGMA quick_check')[0]?.values[0][0]!=='ok'||db.exec('PRAGMA foreign_key_check').length)throw Error('Database integrity check failed');
 for(const table of ['receipts','receipt_lines'])if(db.exec('SELECT count(*) FROM '+table)[0].values[0][0]>1000)throw Error('Import at most 1,000 rows per table');
 const invalid=db.exec("SELECT r.receipt_id FROM receipts r LEFT JOIN receipt_lines l ON l.receipt_id=r.receipt_id GROUP BY r.receipt_id HAVING r.subtotal_cents<>coalesce(sum(l.total_cents),0) OR r.discount_cents<>CASE WHEN r.member=1 AND r.subtotal_cents>=200 THEN 10 ELSE 0 END");
 if(invalid.length)throw Error('Receipt totals do not reconcile');
 return db;
 }catch(e){db.close();throw e;}finally{ref.close();}
}
function validate(text){if(typeof text!=='string'||text.length>2000||!/^SELECT\b/i.test(text.trim()))throw Error('Use one SELECT query up to 2,000 characters. Writes are in the transaction experiment.');
 let q='',ended=false,code='';
 for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1];if(q){if(c===q){if(n===q&&q!==']'){i++;continue;}q='';}continue;}
 if(/\s/.test(c))continue;if(ended)throw Error('Run one statement at a time.');
 if(c==="'"||c==='"'||c.charCodeAt(0)===96||c==='['){q=c==='['?']':c;continue;}
 if((c==='-'&&n==='-')||(c==='/'&&n==='*'))throw Error('Remove SQL comments for this introductory editor.');
 if(c===';'){ended=true;continue;}code+=c;
 }
 if(q)throw Error('Close the quoted value or identifier.');
 if(/load_extension|readfile|writefile|zeroblob|randomblob|printf|format|fts[345]_tokenizer/i.test(code))throw Error('This function is outside the bounded lab.');
}
function query(db,sql,params){validate(sql);if(!Array.isArray(params)||params.length>20||params.some(x=>x!==null&&!(typeof x==='number'&&Number.isFinite(x))&&!(typeof x==='string'&&x.length<=200)))throw Error('Parameters must be an array of short strings, numbers or null.');
 db.run('PRAGMA query_only=ON');try{return rows(db,sql,params);}finally{db.run('PRAGMA query_only=OFF');}}
function stages(db,min,limit){if(!Number.isInteger(min)||min<0||min>1000000||!Number.isInteger(limit)||limit<1||limit>10)throw Error('Choose whole cents and a limit of 1–10.');
 const specs=[
 ['FROM','Begin with the receipt table.','SELECT * FROM receipts',[], 'SELECT * FROM receipts ORDER BY receipt_id'],
 ['WHERE','Keep only rows meeting the threshold.','SELECT * FROM receipts WHERE total_cents >= ?',[min],'SELECT * FROM receipts WHERE total_cents >= ? ORDER BY receipt_id'],
 ['SELECT','Keep only the requested columns.','SELECT receipt_id, total_cents FROM receipts WHERE total_cents >= ?',[min],'SELECT receipt_id, total_cents FROM receipts WHERE total_cents >= ? ORDER BY receipt_id'],
 ['ORDER BY','Arrange the surviving rows; receipt ID breaks ties.','SELECT receipt_id, total_cents FROM receipts WHERE total_cents >= ? ORDER BY total_cents DESC, receipt_id',[min]],
 ['LIMIT','Take the first requested number of rows.','SELECT receipt_id, total_cents FROM receipts WHERE total_cents >= ? ORDER BY total_cents DESC, receipt_id LIMIT ?',[min,limit]]
 ];return specs.map(([name,explain,sql,params,display])=>({name,explain,sql,params,result:rows(db,display||sql,params)}));}
function transaction(db,id,qty,fail){if(typeof id!=='string'||!/^R[A-Za-z0-9_-]{1,15}$/.test(id)||!Number.isInteger(qty)||qty<0||qty>15||typeof fail!=='boolean')throw Error('Use a receipt ID starting with R and a quantity 0–15.');
 const before=rows(db,'SELECT receipt_id,total_cents FROM receipts ORDER BY receipt_id'),events=[];let committed=false;db.run('BEGIN');events.push('BEGIN');
 try{db.run('INSERT INTO receipts VALUES(?,?,?,?,?)',[id,0,0,0,0]);events.push('INSERT header');
 db.run('UPDATE receipts SET subtotal_cents=?,total_cents=? WHERE receipt_id=?',[qty*25,qty*25,id]);events.push('UPDATE totals');
 if(fail)throw Error('Intentional failure before receipt lines');
 if(qty)db.run('INSERT INTO receipt_lines VALUES(?,?,?,?,?)',[id,'APP',qty,25,qty*25]);events.push(qty?'INSERT receipt line':'No line for zero quantity');
 db.run('COMMIT');events.push('COMMIT');committed=true;}catch(e){db.run('ROLLBACK');events.push(String(e.message).slice(0,200),'ROLLBACK');}
 return {before,after:rows(db,'SELECT receipt_id,total_cents FROM receipts ORDER BY receipt_id'),lines:rows(db,'SELECT sku,quantity,total_cents FROM receipt_lines WHERE receipt_id=?',[id]),events,committed};}
function execute(SQL,r){let db;try{db=open(SQL,r.bytes?new Uint8Array(r.bytes):null);const engine=db.exec('SELECT sqlite_version()')[0].values[0][0];let result;
 switch(r.kind){case 'prepare':case 'import':result=rows(db,'SELECT * FROM receipts ORDER BY receipt_id');break;case 'query':result=query(db,r.sql,r.params);break;case 'stages':result=stages(db,r.threshold,r.limit);break;case 'transaction':result=transaction(db,r.id,r.quantity,r.fail);break;default:throw Error('Unknown operation');}
 const snapshot=db.export();if(snapshot.length>MAX)throw Error('Database exceeds 1 MiB');return {engine,result,snapshot};}finally{if(db)db.close();}}
 const api={execute,fixture,query,stages,transaction};root.VLLSQLCore=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(globalThis);
