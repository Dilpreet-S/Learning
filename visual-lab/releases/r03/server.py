"""Local-only R03 browser classroom + genuine SQLite exercises on synthetic data.
Run: python server.py. No authentication, external binding or existing DB access.
"""
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import json, sqlite3, sys
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'project'))
from checkout_core import CATALOG, checkout
from checkout_db import connect, save_receipt

def fixture():
    db=connect(':memory:')
    for rid,basket,member in [('R001',[('APP',6),('BRD',2)],True),('R002',[('APP',4)],False),('R003',[('BRD',1)],False)]:
        save_receipt(db,checkout(CATALOG,basket,rid,member))
    return db

def query_sql(text):
    if type(text) is not str or not text.strip() or len(text)>2000:
        raise ValueError('Enter a query of 1–2000 characters')
    db=fixture()
    try:
        # Read-only sandbox over three synthetic receipts. No ATTACH, file access,
        # DDL, arbitrary functions, recursion or persistent database allowed.
        def auth(action,a,b,dbname,trigger):
            if action==sqlite3.SQLITE_SELECT:return sqlite3.SQLITE_OK
            if action==sqlite3.SQLITE_READ and a in ('receipts','receipt_lines'):return sqlite3.SQLITE_OK
            if action==sqlite3.SQLITE_FUNCTION and (b or '').lower() in ('count','sum','avg','min','max','round','length','upper','lower','coalesce','abs'):return sqlite3.SQLITE_OK
            return sqlite3.SQLITE_DENY
        db.set_authorizer(auth)
        db.setlimit(sqlite3.SQLITE_LIMIT_LENGTH,100000)
        db.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH,2000)
        db.setlimit(sqlite3.SQLITE_LIMIT_COLUMN,30)
        db.setlimit(sqlite3.SQLITE_LIMIT_COMPOUND_SELECT,4)
        calls=0
        def progress():
            nonlocal calls
            calls+=1
            return 1 if calls>500 else 0
        db.set_progress_handler(progress,100)
        cur=db.execute(text)
        if not cur.description:raise ValueError('Use SELECT to read these tables')
        rows=cur.fetchmany(101)
        return dict(engine='SQLite '+sqlite3.sqlite_version,columns=[d[0] for d in cur.description],rows=rows[:100],truncated=len(rows)>100)
    finally: db.close()

def transaction_demo(rollback, quantity):
    if type(rollback) is not bool or type(quantity) is not int or not 0<=quantity<=15:
        raise ValueError('Quantity must be an integer 0–15')
    db=fixture()
    try:
        before=db.execute('SELECT receipt_id,total_cents FROM receipts ORDER BY receipt_id').fetchall()
        events=[]
        try:
            with db:
                # Real parameterized DML on a synthetic database; no stock or private data.
                r=checkout(CATALOG,[('APP',quantity)],'R004',False)
                db.execute('INSERT INTO receipts VALUES(?,?,?,?,?)',('R004',0,0,0,0))
                events.append('INSERT receipt header R004')
                db.execute('UPDATE receipts SET subtotal_cents=?, total_cents=? WHERE receipt_id=?',(r.total_cents,r.total_cents,'R004'))
                events.append('UPDATE header totals using bound parameters')
                if rollback:raise RuntimeError('Intentional failure before lines')
                db.executemany('INSERT INTO receipt_lines VALUES(?,?,?,?,?)',[('R004',line.sku,line.quantity,line.unit_price_cents,line.total_cents) for line in r.lines])
                events.append('INSERT all receipt lines')
            events.append('COMMIT')
        except RuntimeError as e:events.extend([str(e),'ROLLBACK'])
        after=db.execute('SELECT receipt_id,total_cents FROM receipts ORDER BY receipt_id').fetchall()
        lines=db.execute('SELECT sku,quantity,total_cents FROM receipt_lines WHERE receipt_id=?',('R004',)).fetchall()
        return dict(engine='SQLite '+sqlite3.sqlite_version,before=before,events=events,after=after,lines=lines)
    finally:db.close()

STATIC={'index.html','runtime-notices.txt','runtime-source-recipe.zip','project.zip','sw.js','manifest.webmanifest','icon.svg'}
STATIC.update(['sql-lab.js','sql-core.js','sql-worker.js','vendor/sqljs/sql-wasm.js','vendor/sqljs/sql-wasm.wasm','vendor/sqljs/LICENSE','vendor/sqljs/AUTHORS','vendor/sqljs/PROVENANCE.md'])
STATIC.update('runtime/'+n for n in ('pyodide-lock.json','pyodide.asm.js','pyodide.asm.wasm','pyodide.js','python_stdlib.zip'))
MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.wasm':'application/wasm','.zip':'application/zip','.txt':'text/plain; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'}
class Handler(BaseHTTPRequestHandler):
    def valid_host(self):return self.headers.get('Host')==f'127.0.0.1:{self.server.server_port}'
    def send_bytes(self, data, mime, status=200):
        self.send_response(status);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(len(data)));self.send_header('X-Content-Type-Options','nosniff');self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(data)
    def send_json(self, data, status=200):self.send_bytes(json.dumps(data,ensure_ascii=True).encode(),'application/json',status)
    def do_GET(self):
        if not self.valid_host():self.send_error(403);return
        name=urlsplit(self.path).path.lstrip('/') or 'index.html'
        if name not in STATIC or not (ROOT/name).is_file():self.send_error(404);return
        self.send_bytes((ROOT/name).read_bytes(),MIME.get((ROOT/name).suffix,'application/octet-stream'))
    def do_POST(self):
        if not self.valid_host() or self.headers.get('Origin')!=f'http://127.0.0.1:{self.server.server_port}' or self.headers.get('Content-Type')!='application/json':
            self.send_error(403);return
        try:
            length=int(self.headers.get('Content-Length','0'))
            if not 0<length<=6000:raise ValueError('Invalid body length')
            data=json.loads(self.rfile.read(length))
            if self.path=='/api/sql':out=query_sql(data['query'])
            elif self.path=='/api/transaction':out=transaction_demo(data['rollback'],data['quantity'])
            else:self.send_error(404);return
            self.send_json(out)
        except (ValueError,KeyError,TypeError,sqlite3.Error) as e:self.send_json({'error':str(e)[:400]},400)
if __name__=='__main__':
    port=int(sys.argv[1]) if len(sys.argv)>1 else 8766
    server=ThreadingHTTPServer(('127.0.0.1',port),Handler)
    print(f'Local classroom: http://127.0.0.1:{port}/',flush=True)
    server.serve_forever()
