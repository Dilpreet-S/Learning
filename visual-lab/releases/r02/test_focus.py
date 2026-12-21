from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
html=(root.parent/'visual-learning-lab-r02-portable.html').read_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];req=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda r:req.append(r.url));p.set_content(html,timeout=30000)
 def goto(i):
  p.click('#show-py'+str(0 if i<6 else 1 if i<15 else 2));p.locator(f'[data-pystep="{i}"]').click()
 def run(code=None):
  if code is not None:p.fill('#py-code',code)
  p.click('#py-run');p.wait_for_function("!document.querySelector('#py-run').disabled",timeout=45000)
  return p.locator('#py-status').inner_text(),p.locator('#py-final').text_content() if p.locator('#py-replay').is_visible() else ''
 goto(10);p.click('#py-prepare');p.wait_for_function("document.querySelector('#py-status').textContent.includes('prepared')",timeout=30000);st,out=run();assert out=='[25, 40, 60]\n[25, 40]\nTrue False\n';
 for _ in range(6):p.click('#py-forward')
 assert p.locator('#py-memory svg').count()==1;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(root/'alias-390.png'),full_page=True);print('PASS actual alias replay and mobile view',flush=True)
 goto(16);st,out=run('def inner(x):\n    return x+2\ndef outer(n):\n    return inner(n)\nprint(outer(5))');assert out=='7\n';found=False
 for _ in range(25):
  if p.locator('.py-frame').count()==3:found=True;p.screenshot(path=str(root/'stack-390.png'),full_page=True);break
  if p.locator('#py-forward').is_disabled():break
  p.click('#py-forward')
 assert found;print('PASS nested actual calls',flush=True)
 for code,err in [('x =','SyntaxError'),('print(1)\nprint(1/0)','ZeroDivisionError'),('print("x"*5000)','Output limit'),('while True:\n    pass','Trace limit')]:
  goto(0);st,out=run(code);assert err in out,(st,out);print('PASS',err,flush=True)
 goto(19);p.locator('#py-receipt').set_input_files({'name':'receipt.json','mimeType':'application/json','buffer':b'{"schema":1,"quantity":4,"unit_price_cents":30,"total_cents":120,"currency":"USD","source":"vll-r01-toy-cpu"}'});p.wait_for_function("document.querySelector('#py-code').value.includes('4, 30')");st,out=run();assert out=='200 10 190\n';print('PASS receipt import',flush=True)
 for w in [1280,390,320]:
  p.set_viewport_size({'width':w,'height':844});
  for i in range(20):
   goto(i);assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,i)
  goto(0);p.click('#py-prev');assert '15 / 35' in p.locator('#reye').inner_text();p.click('#rnext');assert '16 / 35' in p.locator('#py-eye').inner_text();print('PASS navigation',w,flush=True)
 assert not errors,errors
 print('observed external requests:',[r for r in req if r.startswith('http')]);b.close()
