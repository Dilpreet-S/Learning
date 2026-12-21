from pathlib import Path
from playwright.sync_api import sync_playwright
import json
from trace import vll_run
from lessons import LESSONS
root=Path(__file__).resolve().parent
html=(root.parent/'visual-learning-lab-r02-portable.html').read_text()
expected=[json.loads(vll_run(l[2],l[3])) for l in LESSONS]
assert all(not r['error'] for r in expected)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1280,'height':900},reduced_motion='reduce');errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(html,timeout=30000)
 def goto(i):
  g=0 if i<6 else 1 if i<15 else 2;page.click('#show-py'+str(g));page.locator(f'[data-pystep="{i}"]').click()
 def run(code=None):
  if code is not None:
   if not page.locator('#py-setup').is_visible():page.click('#py-edit')
   page.fill('#py-code',code)
  page.click('#py-run');page.wait_for_function("!document.querySelector('#py-run').disabled",timeout=45000)
  st=page.locator('#py-status').inner_text()
  return st,page.locator('#py-final').text_content() if page.locator('#py-replay').is_visible() else ''
 goto(0);page.click('#py-prepare');page.wait_for_function("document.querySelector('#py-status').textContent.includes('prepared')",timeout=30000)
 for i,l in enumerate(LESSONS):
  goto(i);st,out=run();assert 'finished' in st,(i,st);assert out==expected[i]['stdout'],(i,out,expected[i]['stdout']);print('PASS lesson',i+1,repr(out)[:90],flush=True)
 goto(10);st,out=run('a = [1]\nb = a\nc = a.copy()\nb.append(2)\nprint(a, c, a is b)');assert out=='[1, 2] [1] True\n'
 for _ in range(20):
  if page.locator('#py-forward').is_disabled():break
  page.click('#py-forward')
 assert 'True' in page.locator('#py-output').text_content();page.screenshot(path=str(root/'alias-1280.png'),full_page=True)
 goto(16);st,out=run('def inner(x):\n    return x+2\ndef outer(n):\n    return inner(n)\nprint(outer(5))');assert out=='7\n';found=False
 for _ in range(25):
  if page.locator('.py-frame').count()==3:found=True;page.screenshot(path=str(root/'stack-1280.png'),full_page=True)
  if page.locator('#py-forward').is_disabled():break
  page.click('#py-forward')
 assert found
 for code,err in [('x =','SyntaxError'),('print(1)\nprint(1/0)','ZeroDivisionError'),('print("x"*5000)','Output limit'),('while True:\n    pass','Trace limit')]:
  goto(0);st,out=run(code);assert err in out,(code,st,out);print('PASS failure',err,flush=True)
 goto(0);st,out=run('from js import self\ntry:\n    print(self.localStorage.getItem("secret"))\nexcept Exception:\n    print("blocked")');assert out=='blocked\n',(st,out)
 goto(0);st,out=run('from js import fetch\ntry:\n    fetch("https://example.com/")\nexcept Exception:\n    pass\nprint("done")');assert 'done' in out,(st,out);assert not any('example.com' in x for x in requests),requests;print('PASS storage/network probe')
 goto(0);page.fill('#py-code','sum(range(10**10))');page.click('#py-run');page.wait_for_function("document.querySelector('#py-status').textContent.includes('Executing actual')",timeout=35000);page.click('#py-stop');assert 'Stopped' in page.locator('#py-status').inner_text();page.fill('#py-code','print(42)');st,out=run();assert out=='42\n';print('PASS stop/restart')
 for w in [390,320]:
  page.set_viewport_size({'width':w,'height':844});goto(1);st,out=run();assert out=='6 8\n'
  for _ in range(4):page.click('#py-forward')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');page.screenshot(path=str(root/f'bindings-{w}.png'),full_page=True)
  for i in range(20):
   goto(i);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(w,i)
  goto(0);page.click('#py-prev');assert not page.locator('#r01').is_hidden();assert '15 / 35' in page.locator('#reye').inner_text();page.click('#rnext');assert '16 / 35' in page.locator('#py-eye').inner_text();print('PASS viewport',w,flush=True)
 goto(19);page.locator('#py-receipt').set_input_files({'name':'receipt.json','mimeType':'application/json','buffer':b'{"schema":1,"quantity":4,"unit_price_cents":30,"total_cents":120,"currency":"USD","source":"vll-r01-toy-cpu"}'});page.wait_for_function("document.querySelector('#py-code').value.includes('4, 30')");st,out=run();assert out=='200 10 190\n',out;print('PASS R01 receipt import')
 assert not errors,errors
 print('PASS all actual browser cases; external requests',requests[:10],flush=True);b.close()
