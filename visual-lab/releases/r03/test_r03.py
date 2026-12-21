from pathlib import Path
import sys, subprocess, json, tempfile
from playwright.sync_api import sync_playwright
from lessons import LESSONS
ROOT=Path(__file__).resolve().parent
PORTABLE=ROOT.parent/'visual-learning-lab-r03-portable.html'
def native(i):
    with tempfile.TemporaryDirectory() as d:
        Path(d,'checkout_core.py').write_text((ROOT/'project'/'checkout_core.py').read_text())
        p=subprocess.run([sys.executable,'-c',LESSONS[i][2]],input=LESSONS[i][3],text=True,capture_output=True,cwd=d,timeout=8)
        if p.returncode: raise AssertionError((i,p.stderr))
        return p.stdout
if __name__=='__main__':
 start,end=(map(int,sys.argv[1:3]) if len(sys.argv)>2 else (20,38))
 with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);p=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');errors=[];req=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda r:req.append(r.url));p.set_content(PORTABLE.read_text(),timeout=45000)
    def goto(i):
      g=0 if i<6 else 1 if i<15 else 2 if i<20 else 3 if i<30 else 4 if i<35 else 5
      p.click('#show-py'+str(g));p.locator(f'[data-pystep="{i}"]').click()
    def run():
      p.click('#py-run');p.wait_for_function("!document.querySelector('#py-run').disabled",timeout=45000)
      assert p.locator('#py-replay').is_visible(),p.locator('#py-status').inner_text()
      return p.locator('#py-final').text_content()
    goto(start);p.click('#py-prepare');p.wait_for_function("document.querySelector('#py-status').textContent.includes('prepared')",timeout=40000)
    for i in range(start,end):
      goto(i);actual=run();expected=native(i)
      if i==35: assert actual.splitlines()[:2]==expected.splitlines()[:2] and actual.splitlines()[-1].startswith('Python 3.13.'),(i,actual,expected)
      elif i==32: assert actual.replace('\r\n','\n')==expected.replace('\r\n','\n'),(i,actual,expected)
      else: assert actual==expected,(i,actual,expected)
      assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(i,'overflow')
      print('PASS',i+16,LESSONS[i][0],flush=True)
      if i in (21,22,28):
        for _ in range(6):
          if p.locator('#py-forward').is_disabled():break
          p.click('#py-forward')
        p.screenshot(path=str(ROOT/f'lesson-{i+16}-390.png'),full_page=True)
      if i==37:
        with p.expect_download() as d:p.click('#r03-export-receipt')
        receipt=json.loads(Path(d.value.path()).read_text());assert receipt['total_cents']==220
        print('PASS actual browser receipt export',flush=True)
        p.screenshot(path=str(ROOT/'checkout-390.png'),full_page=True)
    assert not errors,errors
    print('EXTERNAL', [x for x in req if x.startswith('http')],flush=True);b.close()
