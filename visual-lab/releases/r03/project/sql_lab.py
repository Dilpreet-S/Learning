"""Run: python sql_lab.py. Edit query or use --query with an argument.
A fresh in-memory SQLite database is seeded with synthetic checkout receipts.
For persistent storage, use checkout_app.py; this lab never opens that file.
"""
import argparse
from checkout_core import CATALOG, checkout
from checkout_db import connect, save_receipt


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--query', default='SELECT receipt_id, total_cents FROM receipts WHERE total_cents >= 100 ORDER BY total_cents DESC')
    args = parser.parse_args()
    db = connect(':memory:')
    for rid, basket, member in [('R001',[('APP',6),('BRD',2)],True),('R002',[('APP',4)],False),('R003',[('BRD',1)],False)]:
        save_receipt(db, checkout(CATALOG,basket,rid,member))
    print('SQLite', __import__('sqlite3').sqlite_version, '| actual in-memory execution')
    try:
        cur = db.execute(args.query)
        if cur.description:
            print(' | '.join(col[0] for col in cur.description))
            for row in cur:
                print(' | '.join(str(x) for x in row))
        else:
            print('Rows changed:',cur.rowcount)
        db.commit()
    finally:
        db.close()

if __name__ == '__main__':
    main()
