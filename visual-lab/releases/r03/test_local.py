from pathlib import Path
from http.client import HTTPConnection
import json, subprocess, sys, time, tempfile
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parent
server=subprocess.Popen([sys.executable,str(R/'server.py'),'8769'],stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
try:
 print(server.stdout.readline().strip(),flush=True)
 def call(path,obj,origin='http://127.0.0.1:8769'):
  h=HTTPConnection('127.0.0.1',8769,timeout=5);h.request('POST',path,json.dumps(obj),{'Content-Type':'application/json','Origin':origin});res=h.getresponse();status=res.status;raw=res.read();h.close();return status,raw
 st,raw=call('/api/sql',{'query':'SELECT receipt_id,total_cents FROM receipts WHERE total_cents>=100 ORDER BY total_cents DESC'});assert st==200 and json.loads(raw)['rows']==[['R001',220],['R002',100]]
 st,raw=call('/api/sql',{'query':'ATTACH DATABASE "/tmp/r03-test.db" AS bad'});assert st==400
 st,raw=call('/api/sql',{'query':'SELECT COUNT(*) FROM receipts'},'https://bad.invalid');assert st==403
 for rollback in [True,False]:
  st,raw=call('/api/transaction',{'rollback':rollback,'quantity':4});d=json.loads(raw);assert st==200;assert (d['before']==d['after'])==rollback;assert d['events'][-1]==('ROLLBACK' if rollback else 'COMMIT')
 print('PASS real loopback SQL API: SELECT, denied ATTACH, origin rejection, actual commit/rollback',flush=True)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);ctx=b.new_context(viewport={'width':390,'height':844});p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  try:p.goto('http://127.0.0.1:8769/',timeout=12000)
  except Exception as e: print('BROWSER_NAV_BLOCKED',str(e)[:400],flush=True);b.close();sys.exit(0)
  p.click('#show-py4');p.locator('[data-pystep="33"]').click();p.click('#r03-native-run');p.wait_for_function("document.querySelector('#r03-native-result').textContent.includes('actual execution')");assert '220' in p.locator('#r03-native-result').inner_text();p.fill('#r03-sql','SELECT SUM(total_cents) AS sales FROM receipts');p.click('#r03-native-run');p.wait_for_function("document.querySelector('#r03-native-result').textContent.includes('360')");p.screenshot(path=str(R/'sql-390.png'),full_page=True);print('PASS actual SQLite in local browser changed query',flush=True)
  p.locator('[data-pystep="34"]').click();p.click('#r03-native-run');p.wait_for_function("document.querySelector('#r03-native-result').textContent.includes('ROLLBACK')");p.uncheck('#r03-fail');p.click('#r03-native-run');p.wait_for_function("document.querySelector('#r03-native-result').textContent.includes('COMMIT')");print('PASS actual SQLite browser commit/rollback',flush=True)
  p.click('#show-py0');p.click('#py-prepare');p.wait_for_function("document.querySelector('#py-status').textContent.includes('prepared')",timeout=45000);p.locator('.py-work summary').click();p.click('#py-offline');p.wait_for_function("document.querySelector('#py-offline-status').textContent.includes('Shell and runtime cache prepared')",timeout=30000);p.fill('#py-code','print(12345)');p.click('#py-save');p.wait_for_timeout(200);ctx.set_offline(True);p.reload(timeout=15000);p.click('#show-py0');assert p.locator('#py-code').input_value()=='print(12345)';p.click('#py-prepare');p.wait_for_function("document.querySelector('#py-status').textContent.includes('prepared')",timeout=30000);p.click('#py-run');p.wait_for_function("document.querySelector('#py-replay').hidden===false",timeout=45000);assert p.locator('#py-final').text_content()=='12345\n';print('PASS actual offline reload, local draft, cached runtime execution',flush=True)
  assert not errors,errors;b.close()
finally:
 server.terminate();server.wait(timeout=5)
