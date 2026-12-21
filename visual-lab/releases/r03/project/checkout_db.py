"""Native SQLite persistence. Local-only educational single-user database."""
import sqlite3
from checkout_core import from_record

SCHEMA = '''
CREATE TABLE IF NOT EXISTS receipts (
  receipt_id TEXT PRIMARY KEY NOT NULL,
  member INTEGER NOT NULL CHECK(member IN (0,1)),
  subtotal_cents INTEGER NOT NULL CHECK(subtotal_cents >= 0),
  discount_cents INTEGER NOT NULL CHECK(discount_cents >= 0),
  total_cents INTEGER NOT NULL CHECK(total_cents = subtotal_cents - discount_cents AND total_cents >= 0)
);
CREATE TABLE IF NOT EXISTS receipt_lines (
  receipt_id TEXT NOT NULL REFERENCES receipts(receipt_id),
  sku TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK(quantity > 0),
  unit_price_cents INTEGER NOT NULL CHECK(unit_price_cents >= 0),
  total_cents INTEGER NOT NULL CHECK(total_cents = quantity * unit_price_cents),
  PRIMARY KEY(receipt_id, sku)
);
'''


def connect(path='checkout.sqlite3'):
    db = sqlite3.connect(path)
    db.execute('PRAGMA foreign_keys=ON')
    db.executescript(SCHEMA)
    return db


def save_receipt(db, receipt, *, fail_after_header=False):
    """Atomic receipt header + lines. Reject duplicate ID, never partially insert."""
    r = from_record(receipt.record())
    with db:
        db.execute('INSERT INTO receipts VALUES (?,?,?,?,?)',
                   (r.receipt_id, int(r.member), r.subtotal_cents, r.discount_cents, r.total_cents))
        if fail_after_header:
            raise RuntimeError('Intentional teaching failure after header')
        db.executemany('INSERT INTO receipt_lines VALUES (?,?,?,?,?)',
                       [(r.receipt_id, line.sku, line.quantity, line.unit_price_cents, line.total_cents) for line in r.lines])


def load_receipt(db, receipt_id):
    header = db.execute('SELECT receipt_id, member, subtotal_cents, discount_cents, total_cents FROM receipts WHERE receipt_id=?', (receipt_id,)).fetchone()
    if header is None:
        return None
    columns = ('sku', 'quantity', 'unit_price_cents', 'total_cents')
    rows = db.execute('SELECT sku, quantity, unit_price_cents, total_cents FROM receipt_lines WHERE receipt_id=? ORDER BY sku', (receipt_id,)).fetchall()
    return from_record(dict(schema=2, source='vll-m1-checkout', currency='USD', receipt_id=header[0], member=bool(header[1]), subtotal_cents=header[2], discount_cents=header[3], total_cents=header[4], lines=[dict(zip(columns,row)) for row in rows]))
