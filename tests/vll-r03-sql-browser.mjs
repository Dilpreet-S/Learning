// Actual browser SQLite test of the exact cumulative R03 HTML, served locally.
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=new URL('../visual-lab/releases/r03/',import.meta.url);
const allowed=new Map([
 ['index.html','text/html'],['sql-lab.js','text/javascript'],['sql-core.js','text/javascript'],['sql-worker.js','text/javascript'],
 ['vendor/sqljs/sql-wasm.js','text/javascript'],['vendor/sqljs/sql-wasm.wasm','application/wasm'],
 ['manifest.webmanifest','application/manifest+json'],['icon.svg','image/svg+xml'],['sw.js','text/javascript'],
 ['vendor/sqljs/LICENSE','text/plain'],['vendor/sqljs/AUTHORS','text/plain'],['vendor/sqljs/PROVENANCE.md','text/plain']
]);
const server=createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
 if(!allowed.has(path)){res.writeHead(404).end();return;}
 try{res.writeHead(200,{'Content-Type':allowed.get(path),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(await readFile(new URL(path,root)));}catch{res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const width of [1280,390,320]){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true,reducedMotion:'reduce'});
  try{const page=await context.newPage(),errors=[],external=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin+'/'))external.push(r.url());});
   const ready=()=>page.waitForFunction(()=>document.getElementById('vsql-status')?.textContent.startsWith('Actual SQLite '),{},{timeout:15000});
   const failed=()=>page.waitForFunction(()=>document.getElementById('vsql-status')?.textContent.startsWith('SQLite:'),{},{timeout:15000});
   await page.goto(origin+'/');await page.locator('#show-py4').click();await page.locator('[data-pystep="33"]').click();
   await page.locator('#vsql-stages').click();await ready();
   assert.match(await page.locator('#vsql-stage').textContent(),/Step 1 of 5/);
   for(let i=0;i<4;i++)await page.locator('#vsql-next').click();
   assert.match(await page.locator('#vsql-stage').textContent(),/R001.*220.*R002.*100/s);
   assert.equal(await page.locator('#vsql-stage tbody tr').count(),2);
   await page.locator('#vsql-back').click();assert.match(await page.locator('#vsql-stage').textContent(),/Step 4 of 5/);
   await page.locator('#vsql-threshold').fill('221');await page.locator('#vsql-stages').click();await ready();
   for(let i=0;i<4;i++)await page.locator('#vsql-next').click();assert.equal(await page.locator('#vsql-stage tbody tr').count(),0);
   await page.locator('summary').filter({hasText:'Write and run your own query'}).click();
   await page.locator('#vsql-sum').click();await page.locator('#vsql-run').click();await ready();
   assert.deepEqual(await page.locator('#vsql-result tbody td').allTextContents(),['2','320']);
   await page.locator('#vsql-code').fill('SELECT 1; DROP TABLE receipts');await page.locator('#vsql-params').fill('[]');await page.locator('#vsql-run').click();await failed();
   await page.locator('[data-pystep="34"]').click();await page.locator('#vsql-transaction').click();await ready();
   assert.match(await page.locator('#vsql-result').textContent(),/Rolled back/);
   await page.locator('#vsql-fail').uncheck();await page.locator('#vsql-transaction').click();await ready();
   assert.match(await page.locator('#vsql-result').textContent(),/Committed/);
   assert.match(await page.locator('#vsql-result').textContent(),/APP4100/);
   const downloading=page.waitForEvent('download');await page.locator('#vsql-export').click();const dl=await downloading;
   const file=await dl.path();assert.ok(file);
   const bytes=await readFile(file);assert.equal(bytes.subarray(0,16).toString(),'SQLite format 3\0');
   await page.locator('[data-pystep="33"]').click();
   await page.locator('summary').filter({hasText:'Write and run your own query'}).click();
   await page.locator('#vsql-code').fill('SELECT total_cents FROM receipts WHERE receipt_id=?');await page.locator('#vsql-params').fill('["R004"]');await page.locator('#vsql-run').click();await ready();
   assert.deepEqual(await page.locator('#vsql-result tbody td').allTextContents(),['100']);
   page.once('dialog',d=>d.accept());await page.locator('#vsql-reset').click();await ready();
   page.once('dialog',d=>d.accept());await page.locator('#vsql-import').setInputFiles({name:'roundtrip.sqlite3',mimeType:'application/vnd.sqlite3',buffer:bytes});await ready();
   await page.locator('#vsql-run').click();await ready();assert.deepEqual(await page.locator('#vsql-result tbody td').allTextContents(),['100']);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow');
   await page.locator('#show-py0').click();assert.match(await page.locator('#py-eye').textContent(),/16 \/ 53/);
   await page.locator('#show-lab1').count(); // retain previous shell; button ID is not assumed for navigation.
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   console.log('R03 actual browser SQLite passed at '+width+'px');
  }finally{await context.close();}
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
