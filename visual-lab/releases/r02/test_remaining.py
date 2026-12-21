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
 for i,l in enumerate(LESSONS[12:],12):
  goto(i);st,out=run();assert 'finished' in st,(i,st);assert out==expected[i]['stdout'],(i,out,expected[i]['stdout']);print('PASS lesson',i+1,repr(out)[:90],flush=True)

 print('PASS remaining examples',flush=True);b.close()
