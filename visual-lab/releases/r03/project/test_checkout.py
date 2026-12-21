import unittest, tempfile, sqlite3, json
from pathlib import Path
from dataclasses import FrozenInstanceError
from checkout_core import *
from checkout_db import *

class CheckoutTests(unittest.TestCase):
    def test_default(self):
        r=checkout(CATALOG,[('APP',6),('BRD',2)],member=True)
        self.assertEqual((r.subtotal_cents,r.discount_cents,r.total_cents),(230,10,220))
    def test_empty_and_zero(self):
        for basket in ([],[('APP',0)]):
            r=checkout(CATALOG,basket,member=True)
            self.assertEqual((r.lines,r.total_cents),((),0))
    def test_invalid_quantities_and_sku(self):
        for basket in ([('APP',-1)],[('APP',True)],[('APP',1.5)],[('APP','1')],[('APP',10001)],[('UNKNOWN',0)],[('APP',1),('UNKNOWN',1)],[('UNKNOWN',0),('APP',1)]):
            with self.subTest(basket=basket),self.assertRaises(ValueError): checkout(CATALOG,basket)
    def test_invalid_catalog(self):
        for catalog in ({'APP':None},{'APP':Product('BRD',25)}):
            with self.assertRaises(ValueError): checkout(catalog,[('APP',1)])
        for price in (-1,True,1.1):
            with self.assertRaises(ValueError): Product('APP',price)
    def test_duplicate(self):
        r=checkout(CATALOG,[('APP',2),('APP',3)])
        self.assertEqual((r.lines[0].quantity,r.total_cents),(5,125))
        with self.assertRaises(ValueError): checkout(CATALOG,[('APP',10000),('APP',1)])
    def test_discount_boundary(self):
        for qty, member, discount in ((7,True,0),(8,True,10),(8,False,0)):
            self.assertEqual(checkout(CATALOG,[('APP',qty)],member=member).discount_cents,discount)
    def test_ownership(self):
        catalog=dict(CATALOG); basket=[('APP',6)];r=checkout(catalog,basket)
        basket.append(('BRD',2));catalog['APP']=Product('APP',100)
        d=r.record();d['lines'][0]['quantity']=999
        self.assertEqual((r.lines[0].quantity,r.total_cents),(6,150))
        with self.assertRaises(FrozenInstanceError): r.lines[0].quantity=9
    def test_json_and_csv(self):
        for basket in ([],[('APP',6),('BRD',2)]):
            r=checkout(CATALOG,basket,member=True)
            self.assertEqual(from_json(to_json(r)),r)
            self.assertEqual(from_csv(to_csv(r),r.receipt_id,r.member),r)
        with self.assertRaises(ValueError): from_json('{bad')
        with self.assertRaises(ValueError): from_json('{"schema":2,"schema":2}')
        with self.assertRaises(ValueError): from_csv('wrong,header\na,b','R001')
        with self.assertRaises(ValueError): from_csv('receipt_id,sku,quantity,unit_price_cents,total_cents\nR001,APP,2,25,99\n','R001')
        r=checkout(CATALOG,[('APP',6)]).record();r['total_cents']=99
        with self.assertRaises(ValueError): from_record(r)
    def test_r01(self):
        c,b=from_r01(dict(schema=1,source='vll-r01-toy-cpu',currency='USD',quantity=6,unit_price_cents=25,total_cents=150))
        self.assertEqual(checkout(c,b).total_cents,150)
    def test_sql_transaction(self):
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/'db.sqlite3';db=connect(path)
            r=checkout(CATALOG,[('APP',6),('BRD',2)],"R'; DROP TABLE receipts; --",True)
            save_receipt(db,r)
            with self.assertRaises(sqlite3.IntegrityError): save_receipt(db,r)
            with self.assertRaises(RuntimeError): save_receipt(db,checkout(CATALOG,[('APP',1)],'FAIL'),fail_after_header=True)
            self.assertEqual(db.execute('SELECT COUNT(*) FROM receipts').fetchone()[0],1)
            self.assertEqual(db.execute('SELECT COUNT(*) FROM receipt_lines').fetchone()[0],2)
            db.close();db=connect(path)
            self.assertEqual(load_receipt(db,r.receipt_id),r)
            self.assertIsNone(load_receipt(db,'FAIL'));db.close()
    def test_generator(self):
        consumed=[]
        def scans():
            for sku in ('APP','BRD'):
                consumed.append(sku);yield sku
        g=scans();self.assertEqual(consumed,[]);self.assertEqual(next(g),'APP');self.assertEqual(consumed,['APP']);self.assertEqual(list(g),['BRD']);self.assertEqual(list(g),[])

if __name__=='__main__': unittest.main(verbosity=2)
