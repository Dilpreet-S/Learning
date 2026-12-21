"""Actual command-line checkout with validated JSON/CSV and SQLite storage."""
import argparse, json
from pathlib import Path
from checkout_core import CATALOG, checkout, to_json, to_csv, from_r01
from checkout_db import connect, save_receipt, load_receipt


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--receipt-id', default='R001')
    p.add_argument('--apple', type=int, default=6)
    p.add_argument('--bread', type=int, default=2)
    p.add_argument('--no-member', action='store_true')
    p.add_argument('--r01', type=Path, help='Optional exported R01 receipt')
    p.add_argument('--directory', type=Path, default=Path('checkout-data'))
    p.add_argument('--read', action='store_true', help='Read an existing receipt')
    args=p.parse_args()
    args.directory.mkdir(parents=True,exist_ok=True)
    db=connect(args.directory/'checkout.sqlite3')
    try:
        if args.read:
            r=load_receipt(db,args.receipt_id)
            if r is None: raise ValueError('Receipt not found')
        else:
            catalog=dict(CATALOG)
            basket=[('APP',args.apple),('BRD',args.bread)]
            if args.r01:
                prior, basket=from_r01(json.loads(args.r01.read_text(encoding='utf-8')))
                catalog.update(prior)
                basket.append(('BRD',args.bread))
            r=checkout(catalog,basket,args.receipt_id,not args.no_member)
            save_receipt(db,r)
        # Avoid using user-provided receipt IDs as paths. Export names are fixed.
        (args.directory/'receipt.json').write_text(to_json(r)+'\n',encoding='utf-8')
        (args.directory/'receipt-lines.csv').write_text(to_csv(r),encoding='utf-8',newline='')
        print(to_json(r))
    finally:
        db.close()

if __name__=='__main__':
    main()
