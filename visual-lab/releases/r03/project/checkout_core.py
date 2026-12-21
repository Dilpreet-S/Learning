"""Month 1 reference implementation: validated, inventory-neutral receipts.
All money values are integer USD cents. APP and BRD carry R02 prices.
"""
from dataclasses import dataclass, asdict
import csv, io, json

MAX_QTY = 10000
MAX_PRICE = 1000000
MAX_LINES = 100


def whole(name, value, maximum):
    if type(value) is not int or not 0 <= value <= maximum:
        raise ValueError(f'{name} must be an integer from 0 to {maximum}')
    return value


def text_id(name, value):
    if type(value) is not str or not value or len(value) > 64 or value != value.strip():
        raise ValueError(f'{name} must be a nonempty trimmed string of at most 64 characters')
    return value


@dataclass(frozen=True)
class Product:
    sku: str
    unit_price_cents: int
    def __post_init__(self):
        text_id('sku', self.sku)
        whole('unit price', self.unit_price_cents, MAX_PRICE)


@dataclass(frozen=True)
class Line:
    sku: str
    quantity: int
    unit_price_cents: int
    @property
    def total_cents(self):
        return self.quantity * self.unit_price_cents


@dataclass(frozen=True)
class Receipt:
    receipt_id: str
    member: bool
    lines: tuple
    subtotal_cents: int
    discount_cents: int
    total_cents: int
    def record(self):
        return {'schema': 2, 'source': 'vll-m1-checkout', 'currency': 'USD',
                'receipt_id': self.receipt_id, 'member': self.member,
                'lines': [dict(asdict(line), total_cents=line.total_cents) for line in self.lines],
                'subtotal_cents': self.subtotal_cents, 'discount_cents': self.discount_cents,
                'total_cents': self.total_cents}


CATALOG = {'APP': Product('APP', 25), 'BRD': Product('BRD', 40)}


def checkout(catalog, basket, receipt_id='R001', member=False):
    """Validate all input before returning an immutable, independent snapshot.
    Basket entries are (SKU, quantity); duplicates aggregate, known zero allowed.
    Unknown SKU rejected even at zero. No stock is changed.
    """
    text_id('receipt id', receipt_id)
    if type(member) is not bool:
        raise ValueError('member must be True or False')
    if not isinstance(catalog, dict) or not isinstance(basket, (tuple, list)) or len(basket) > MAX_LINES:
        raise ValueError('Invalid catalog or basket (maximum 100 input lines)')
    counts = {}
    for sku, quantity in basket:
        text_id('sku', sku)
        p = catalog.get(sku)
        if not isinstance(p, Product) or p.sku != sku:
            raise ValueError('Unknown or invalid SKU: ' + sku)
        whole('quantity', quantity, MAX_QTY)
        counts[sku] = whole('aggregated quantity', counts.get(sku, 0) + quantity, MAX_QTY)
    lines = tuple(Line(sku, qty, catalog[sku].unit_price_cents) for sku, qty in sorted(counts.items()) if qty)
    subtotal = sum(line.total_cents for line in lines)
    discount = 10 if member and subtotal >= 200 else 0
    return Receipt(receipt_id, member, lines, subtotal, discount, subtotal - discount)


def from_record(record):
    if type(record) is not dict or record.get('schema') != 2 or record.get('source') != 'vll-m1-checkout' or record.get('currency') != 'USD':
        raise ValueError('Unsupported receipt schema')
    rows = record.get('lines')
    if not isinstance(rows, list) or len(rows) > MAX_LINES:
        raise ValueError('Invalid receipt lines')
    catalog, basket = {}, []
    for row in rows:
        if type(row) is not dict:
            raise ValueError('Invalid line')
        sku = text_id('sku', row.get('sku'))
        if sku in catalog:
            raise ValueError('Receipt must have one aggregated line per SKU')
        catalog[sku] = Product(sku, row.get('unit_price_cents'))
        basket.append((sku, whole('quantity', row.get('quantity'), MAX_QTY)))
    expected = checkout(catalog, basket, record.get('receipt_id'), record.get('member'))
    # JSON equality includes strict number/type representation (bool is not int).
    if json.dumps(expected.record(), sort_keys=True, allow_nan=False) != json.dumps(record, sort_keys=True, allow_nan=False):
        raise ValueError('Receipt totals, lines or fields do not match contract')
    return expected


def from_json(text):
    if type(text) is not str or len(text) > 1000000:
        raise ValueError('Invalid JSON input size')
    def no_duplicates(pairs):
        result = {}
        for key, value in pairs:
            if key in result:
                raise ValueError('Duplicate JSON key: ' + key)
            result[key] = value
        return result
    return from_record(json.loads(text, object_pairs_hook=no_duplicates))


def to_json(receipt):
    return json.dumps(from_record(receipt.record()).record(), ensure_ascii=False, sort_keys=True)


CSV_FIELDS = ('receipt_id', 'sku', 'quantity', 'unit_price_cents', 'total_cents')


def to_csv(receipt):
    receipt = from_record(receipt.record())
    stream = io.StringIO(newline='')
    writer = csv.DictWriter(stream, fieldnames=CSV_FIELDS)
    writer.writeheader()
    for line in receipt.lines:
        writer.writerow(dict(receipt_id=receipt.receipt_id, **asdict(line), total_cents=line.total_cents))
    return stream.getvalue()


def from_csv(text, receipt_id, member=False):
    """CSV is a line export; caller supplies the separate receipt header/member flag."""
    text_id('receipt id', receipt_id)
    if type(text) is not str or len(text) > 1000000:
        raise ValueError('Invalid CSV input size')
    reader = csv.DictReader(io.StringIO(text, newline=''), strict=True)
    if reader.fieldnames != list(CSV_FIELDS):
        raise ValueError('Unexpected CSV header')
    catalog, basket = {}, []
    for row in reader:
        if len(basket) >= MAX_LINES or None in row or None in row.values() or row['receipt_id'] != receipt_id:
            raise ValueError('Malformed CSV row or wrong receipt id')
        sku = text_id('sku', row['sku'])
        if sku in catalog:
            raise ValueError('Duplicate CSV SKU')
        qty = whole('quantity', int(row['quantity']), MAX_QTY)
        price = whole('price', int(row['unit_price_cents']), MAX_PRICE)
        if not qty or qty * price != int(row['total_cents']):
            raise ValueError('Invalid CSV line total or zero quantity')
        catalog[sku] = Product(sku, price)
        basket.append((sku, qty))
    return checkout(catalog, basket, receipt_id, member)


def from_r01(record, sku='APP'):
    if type(record) is not dict or record.get('schema') != 1 or record.get('source') != 'vll-r01-toy-cpu' or record.get('currency') != 'USD':
        raise ValueError('Invalid R01 receipt')
    qty = whole('quantity', record.get('quantity'), 15)
    price = whole('price', record.get('unit_price_cents'), 999)
    if type(record.get('total_cents')) is not int or record['total_cents'] != qty * price:
        raise ValueError('R01 total mismatch')
    return {sku: Product(sku, price)}, [(sku, qty)]
