"""R03 additions to exact R02 lesson sequence. Original explanations and examples."""
from r02_lessons import LESSONS as R02

# title, motivation, source, input, origin, rule, alternatives, experiment,
# prediction, expected, explanation, independent transfer
R03 = [
('One store, several files',
 'Our checkout already calculates 220 cents. When the program grows, keeping every function in one file makes changes risky.',
 '''from pathlib import Path
Path("pricing.py").write_text("def line_total(q, p):\\n    return q * p\\n", encoding="utf-8")
import pricing
quantity = 6
print(pricing.line_total(quantity, 25))
print(pricing.__name__)
Path("store").mkdir(exist_ok=True)
Path("store/__init__.py").write_text("NAME = 'checkout'\\n", encoding="utf-8")
import store
print(store.NAME)''', '',
 'A module is a Python file or importable unit with its own names. Splitting a program into coherent modules helps teams change one responsibility without editing unrelated logic.',
 'import locates and initializes a module, usually once per interpreter, and binds its module object. pricing.line_total selects a name from its namespace. A package groups related modules; an __init__.py can initialize a regular package. Here pricing.py is actually written to this run’s temporary filesystem.',
 'A single script is simpler for tiny tasks. A package can be organized by responsibility as the system grows; more files do not automatically make a better design. Avoid wildcard imports and circular dependencies.',
 'Change the source written into pricing.py. The next fresh run imports that version. Download your own module or use the native project files for durable work.',
 'What does pricing.line_total(6, 25) return?', '150',
 'The module contains the same multiplication from R02. Import provides access to its function; it does not change the arithmetic.',
 'Create a temporary module named travel.py with a reusable fare function; import and call it.'),
('A product is more than a number',
 'The store needs to remember a product’s identifier and price together, instead of maintaining several unrelated variables.',
 '''class Product:
    def __init__(self, sku, price):
        self.sku = sku
        self.price = price
    def cost(self, quantity):
        return quantity * self.price
apple = Product("APP", 25)
bread = Product("BRD", 40)
print(apple.cost(6), bread.cost(2))''', '',
 'Object-oriented programming groups state and related operations. A class describes how instances are constructed and behave; different instances can carry different values.',
 'Calling Product creates an instance and invokes its initializer __init__. self is the instance receiving a method call. Its attributes are names associated with that object; this is not a physical RAM layout. Python passes the instance to an ordinary bound method.',
 'Dictionaries plus separate functions also work, and may be preferable for simple data transformations. Classes make sense when coherent behavior and invariants belong with state. An initializer is not itself the low-level allocator.',
 'Change apple.price after creating bread. See why one instance can have a different price from the other.',
 'What is apple.cost(6) at 25 cents?', '150', 'The method reads the price on the apple instance, then multiplies by its argument.',
 'Create a Ticket class with destination and price, and a method for total cost of n tickets.'),
('Who owns the basket?',
 'Two checkout counters must not accidentally share a customer’s basket. A class attribute is not a fresh attribute on every instance.',
 '''class Basket:
    items = []
a = Basket()
b = Basket()
a.items.append("APP")
print(b.items)
class SafeBasket:
    def __init__(self):
        self.items = []
c = SafeBasket()
d = SafeBasket()
c.items.append("BRD")
print(d.items)''', '',
 'Shared mutable objects are a source of bugs when callers expect independence. The same issue appeared with R02 aliases and mutable defaults.',
 'Basket.items belongs to the class. When an instance lacks its own items attribute, lookup finds the class attribute; both instances reach the same list. SafeBasket creates a separate instance list in __init__. Rebinding an instance attribute is distinct from mutating a shared list.',
 'Sharing is intentional for constants and selected resources. For per-customer state, instance-owned collections or immutable snapshots are safer. A shallow copy does not recursively isolate nested mutable values.',
 'Add a.items = [] before append and compare. Then create two SafeBasket objects and mutate only one.',
 'How many items does b see after a appends one item?', '1', 'Both refer to the same class-level list. Giving each instance its own list fixes the ownership mistake.',
 'Create two playlists that should be independent; demonstrate and repair a shared-class-list bug.'),
('Compose a receipt from smaller parts',
 'A receipt contains line items. We need independent records, and sometimes a different pricing policy, without copying an entire checkout program.',
 '''class Line:
    def __init__(self, sku, q, p):
        self.sku, self.q, self.p = sku, q, p
    def total(self):
        return self.q * self.p
class Receipt:
    def __init__(self, lines):
        self.lines = tuple((x.sku, x.q, x.p) for x in lines)
    def subtotal(self):
        return sum(q*p for sku,q,p in self.lines)
line = Line("APP", 6, 25)
receipt = Receipt([line])
line.q = 9
print(receipt.subtotal())
class MemberReceipt(Receipt):
    def total(self):
        subtotal = self.subtotal()
        return subtotal - (10 if subtotal >= 200 else 0)
member = MemberReceipt([Line("APP",8,25)])
print(member.total())''', '',
 'Composition means an object contains or uses other values. Inheritance means a subclass specializes a base class. A receipt has line items; it is not a kind of line item.',
 'This example copies primitive fields into immutable tuples. Later changes to line.q do not mutate the saved snapshot. An alternative pricing policy can be a function, a separate object or a subclass when the subtype genuinely satisfies the base contract.',
 'Composition often avoids brittle inheritance hierarchies. Inheritance is useful when subclasses can substitute for the base abstraction. A tuple containing a list is not deeply immutable; validate the fields we copy.',
 'Replace the tuple snapshot with tuple(lines), then mutate line.q. Compare the ownership behavior (adapt subtotal accordingly).',
 'What is the saved subtotal after line.q changes to 9?', '150', 'The receipt copied the original primitive values, not a reference to the mutable Line.',
 'Build a trip summary that preserves a snapshot when the original mutable itinerary changes.'),
('A mistake must not destroy the checkout',
 'A cashier types an invalid quantity. Rather than crash or silently bill the wrong amount, the program should explain the failure and recover.',
 '''def quantity(text):
    q = int(text)
    if q < 0:
        raise ValueError("Quantity cannot be negative")
    return q
try:
    q = quantity("-3")
except ValueError as error:
    print("Rejected:", error)
else:
    print("Accepted:", q)
finally:
    print("Checkout ready")''', '',
 'Exceptions separate the normal result from a failure that a caller must address. They propagate through calls until a matching handler or the runtime handles them.',
 'try runs the risky operation. raise creates a failure. except handles a selected exception type; else runs if the try block finishes without exception; finally runs on normal or exceptional exit. Avoid swallowing unknown errors. The finally block is a common cleanup mechanism.',
 'A returned status or result object can express expected failures explicitly. Exceptions suit invalid operations that cannot return their promised result; either approach needs a clear contract. A broad bare except hides important failures.',
 'Try "4", "apple", and "-3". Compare which path runs and the cleanup line. Follow the actual exception event.',
 'Which message runs in every case?', 'Checkout ready', 'finally executes as control exits the try structure in these examples.',
 'Validate a travel booking count and recover from text or negative input without printing a successful booking.'),
('An assertion is not input validation',
 'A program must reject invalid sales even if debugging features are disabled. We need to separate checks for users from checks for developers.',
 '''def line_total(q, p):
    if type(q) is not int or q < 0:
        raise ValueError("Bad quantity")
    if type(p) is not int or p < 0:
        raise ValueError("Bad price")
    total = q * p
    assert total >= 0
    return total
print(line_total(6,25))
try:
    line_total(True,25)
except ValueError:
    print("Rejected")''', '',
 'Input validation protects an operation’s contract. An assertion expresses an internal assumption that should hold if the code is correct.',
 'Python bool is a subclass of int, so type(q) is int deliberately rejects True. assert can be disabled by optimized Python execution. Use explicit exceptions for required validation; use assertions in tests and for internal invariants where appropriate.',
 'Static type checking helps detect mistakes early, but annotations do not automatically enforce values at runtime. Schema validation libraries can reduce repetitive code later; a small explicit validator is easier to study now.',
 'Try q = -1, 0, "6", or True. Explain why accepting bool as a quantity is a business error even though arithmetic permits it.',
 'Does the function accept True as quantity? (yes/no)', 'no', 'The strict type check rejects a truth value before performing arithmetic.',
 'Write a validator for a nonnegative integer count and test 0, 1, -1, True and "1".'),
('Find the bug before customers do',
 'A discount should begin at exactly 200 cents. If a developer writes > instead of >=, most ordinary sales still look correct.',
 '''def discount(subtotal, member):
    return 10 if member and subtotal > 200 else 0
cases = [(199,True,0),(200,True,10),(201,True,10),(200,False,0)]
for amount, member, expected in cases:
    actual = discount(amount, member)
    if actual != expected:
        print("FAIL", amount, actual, expected)
    else:
        print("PASS", amount)''', '',
 'A test compares observed behavior to an independently specified expectation. Boundary tests target the point where a rule changes; this catches errors random happy-path examples can miss.',
 'The specification uses >= 200. The faulty > excludes 200. Trace amount, member, expected and actual to locate the first differing state. Unit tests should isolate the operation; integration tests verify cooperating components and data.',
 'Print debugging and stepping help investigate failures. Automated unittest or pytest repeats a known test suite; a passing suite does not prove all possible inputs correct. Add counterexamples and regression tests.',
 'Predict the failing case, run, fix > to >=, and rerun. The reference project includes an actual native unittest suite.',
 'Which subtotal fails with the faulty operator?', '200', 'At the boundary, > is false but >= should be true for a member.',
 'Test a free-shipping rule at 49, 50 and 51 units and both membership values.'),
('One scan at a time',
 'The checkout processes a sequence of barcodes. It needs a way to get the next value without manually managing an index.',
 '''scans = ["APP", "BRD"]
reader = iter(scans)
print(next(reader))
print(next(reader))
try:
    print(next(reader))
except StopIteration:
    print("End of scans")
print(list(reader))''', '',
 'The iterator protocol separates obtaining values from how a collection stores them. It makes loops work across lists, files, ranges and custom streams.',
 'iter obtains an iterator. next asks for one value; exhaustion raises StopIteration. A for loop performs this protocol automatically. The list remains reusable but this iterator is consumed. __iter__ and __next__ are the underlying special methods.',
 'Indexing works for sequences but not every iterable. An iterator enables a stream without known length; it is stateful, so repeated consumption may produce nothing.',
 'Create reader2 = iter(scans) after exhaustion and print its first value. Compare the original exhausted reader.',
 'How many values remain after the second next call?', '0', 'Both stored entries have already been yielded by this iterator.',
 'Use iter and next on a tuple of bus stops; catch exhaustion and create a new iterator.'),
('Produce work only when requested',
 'A warehouse eventually sends thousands of scan records. Instead of constructing every transformed item at once, we can calculate one item when the consumer asks for it.',
 '''def scan_totals():
    for q,p in [(6,25),(2,40)]:
        print("Calculating", q)
        yield q*p
stream = scan_totals()
print("Created")
print(next(stream))
print("Pause between requests")
print(next(stream))
print(list(stream))''', '',
 'Lazy evaluation postpones work until a result is needed. A generator is a convenient Python iterator whose function body can suspend and resume.',
 'Calling a generator function creates the generator without running its body. next resumes until yield, returns the yielded value and preserves local state. The captured return event at yield is a suspension, not a normal final return; the trace is a bounded line snapshot.',
 'A list is easier when repeated access or the whole result is needed. A generator can reduce memory use and delay expensive work, but does not cache prior results and is usually one-shot. The source collection itself may still use memory.',
 'Remove the second next and see that the second calculation is delayed until list(stream). Try an empty source.',
 'What is printed first: Created or Calculating 6?', 'Created', 'The generator body waits until the first next request.',
 'Write a generator yielding squared sensor readings one at a time; demonstrate that creation does no work.'),
('When does an object stop being needed?',
 'After printing a receipt, the checkout can release temporary data. Removing one variable does not necessarily destroy the object it referred to.',
 '''basket = ["APP"]
saved = basket
del basket
print(saved)
saved.append("BRD")
print(saved)
del saved
print("No learner name remains")''', '',
 'Automatic memory management frees programmers from manually releasing most objects. Python defines object lifetime by reachability and implementation behavior, not by a guarantee that del returns memory immediately.',
 'del removes a binding, not necessarily the object. CPython primarily uses reference counting with cyclic garbage collection; cycles need extra handling. This trace deliberately holds references to observed objects so labels remain stable; it cannot measure real deallocation timing or total heap size.',
 'Manual memory management in C offers explicit lifetime control but requires careful ownership; garbage collectors trade implementation complexity and overhead for convenience. Files and sockets still need explicit cleanup.',
 'Make another alias before del saved. Observe that it still reaches the list. Do not interpret the snapshot as an actual garbage-collector trace.',
 'Does deleting basket delete the shared list? (yes/no)', 'no', 'saved still refers to it. A name and an object are different things.',
 'Create aliases to a mutable schedule, remove one name, and show which data remains accessible.'),
('A receipt must outlive the program',
 'A quantity in RAM disappears when the checkout stops. Save an encoded record to a named file, then read it back.',
 '''from pathlib import Path
path = Path("receipt.txt")
with path.open("w", encoding="utf-8") as f:
    f.write("APP,6,150\\n")
with path.open("r", encoding="utf-8") as f:
    text = f.read()
print(text.strip())
print(path.exists())''', '',
 'A file is a named sequence of bytes provided by a filesystem. Paths organize files. Text encodings bridge Unicode strings and bytes, just as in R01.',
 'Path describes a location. open creates a file object; w overwrites, r reads, a appends. with uses a context manager and closes the file even on exceptions. UTF-8 converts text to bytes. This browser runner uses a fresh temporary virtual filesystem each run, not a durable disk.',
 'A relative path is interpreted against a working directory; an absolute path starts at a filesystem root. JSON, CSV and databases organize data differently. For durable work, export data to a real file or use the local checkout project.',
 'Change w to a and write twice in one run. Read the file. Restarting the browser execution starts a new sandbox, so do not mistake it for persistent storage.',
 'What does path.exists() report after the write?', 'True', 'The file was created in the current temporary filesystem. Closing the handle does not delete the file.',
 'Write a UTF-8 travel note in a temporary file, read it with a context manager, and print it.'),
('A shared schema makes data trustworthy',
 'A receipt must be understood by another program tomorrow. A free-form sentence is ambiguous; use named fields and validate their meaning.',
 '''import json
record = {"sku":"APP", "quantity":6, "unit_price_cents":25, "total_cents":150}
text = json.dumps(record)
loaded = json.loads(text)
valid = type(loaded["quantity"]) is int and loaded["quantity"] >= 0
valid = valid and loaded["total_cents"] == loaded["quantity"]*loaded["unit_price_cents"]
print(text)
print(valid)''', '',
 'JSON is a standardized text format for structured values. A schema is an agreement about fields, types, constraints and version; it is not guaranteed merely because JSON parses.',
 'json.dumps serializes Python objects to JSON text, loads parses the text into new objects. Syntax validity is separate from business validation. Our actual receipt schema also records currency, version, member rule, lines and recomputed totals.',
 'CSV works well for tabular rows; JSON preserves nested structures; binary formats may be smaller or more typed. Validate unknown fields, duplicate keys, ranges and type mismatches at boundaries. Do not use eval for untrusted data.',
 'Set total_cents to 149 and rerun. The JSON is still syntactically valid but the arithmetic contract fails.',
 'Is the default record valid? (True/False)', 'True', '6 × 25 equals 150 and the count is a nonnegative integer.',
 'Serialize a sensor record and reject it if its reported sum differs from its component measurements.'),
('Rows are convenient, but text is not typed',
 'The accountant needs receipt lines in a spreadsheet or another data pipeline. CSV (comma-separated values) is a common exchange format.',
 '''import csv, io
buffer = io.StringIO(newline="")
writer = csv.writer(buffer)
writer.writerow(["sku","quantity","unit_price_cents"])
writer.writerow(["APP,RED",6,25])
text = buffer.getvalue()
print(text)
row = list(csv.DictReader(io.StringIO(text)))[0]
print(row["sku"], type(row["quantity"]).__name__)
print(int(row["quantity"])*int(row["unit_price_cents"]))''', '',
 'Tabular interchange predates modern databases; plain text is portable and easy to inspect. CSV has conventions for delimiters, quoting and newlines, with dialect differences.',
 'The writer quotes a field containing a comma. The reader reconstructs field boundaries, but returns strings; convert and validate numbers. newline="" lets the CSV module manage line endings. A line export needs receipt header metadata separately.',
 'JSON naturally holds nested receipt and line structures. Parquet later offers typed columnar storage; it is not necessary for a two-line checkout. Avoid splitting CSV with str.split(",") because quoted delimiters are data.',
 'Change the SKU to include a comma or a quote. Try an invalid numeric field, and see conversion fail.',
 'What type does CSV return for quantity?', 'str', 'CSV stores text fields, so its reader returns strings unless an explicit dialect/conversion changes that behavior.',
 'Create a CSV table of train tickets with a quoted station name; read and calculate totals.'),
('Why a database instead of a pile of files?',
 'When several receipts exist, we want to find and summarize them without writing a new file-scanning algorithm for every question.',
 '''receipts = [("R001",220),("R002",100),("R003",40)]
threshold = 100
# Real Python equivalent of a relational selection; not SQL execution.
selected = [r for r in receipts if r[1] >= threshold]
selected.sort(key=lambda r:r[1], reverse=True)
print(selected)
print(sum(total for rid,total in selected))''', '',
 'Relational databases represent facts as tables of rows and named columns. SQL (Structured Query Language) describes operations over them. The relational model dates to Edgar F. Codd’s 1970 work; SQLite is a small embedded database engine, not a separate required server.',
 'A primary key identifies a row; a foreign key links a line to its receipt. SELECT chooses output columns; WHERE filters rows; ORDER BY defines ordering; SUM/COUNT aggregate. Here the visual Python equivalent is real Python, not a SQL engine. The downloadable desktop SQL lab runs genuine SQLite with the same rows and query.',
 'CSV is portable but does not enforce unique keys or atomic multi-row writes. A database can enforce constraints, persist transactions and run queries. SQLite is useful for local single-user applications; concurrent distributed services need different trade-offs.',
 'Change threshold to 200 or 0. In the native SQL lab run SELECT receipt_id, total_cents FROM receipts WHERE total_cents >= 100 ORDER BY total_cents DESC; compare exact results.',
 'What is the selected total at threshold 100?', '320', '220 + 100 = 320; R003 is below the filter. ORDER BY changes order, not sum.',
 'Using the native SQL lab, select receipts above 50 cents, order by total, then calculate COUNT(*) and SUM(total_cents).'),
('Save the whole receipt, or none of it',
 'A receipt header is useless without all its line items. If saving the second part fails, the first part must not remain as a broken transaction.',
 '''# Conceptual transaction model in real Python, not SQL.
committed = {"R001":220}
working = dict(committed)
fail = True
try:
    working["R002"] = 100
    if fail:
        raise ValueError("Line insert failed")
except ValueError:
    print("Rollback")
else:
    committed = working
    print("Commit")
print(committed)''', '',
 'A database transaction groups operations into one logical unit. Atomicity means the changes are committed together or rolled back. Databases also provide consistency constraints and isolation/durability guarantees within defined configurations.',
 'This Python model stages a new mapping and chooses commit or rollback. Real SQLite uses transaction machinery: BEGIN/commit/rollback, INSERT/UPDATE with bound parameters, constraints, and durable files. The native project actually saves a header plus lines in one transaction and tests a failure after the header.',
 'A simple in-memory copy is not durable, concurrent, or a database. A database transaction solves a different problem from a Python try block alone. Bind values using ? placeholders rather than constructing SQL strings from user data; table/column identifiers need a separate allowlist.',
 'Set fail=False. In the native project run python -m unittest -v test_checkout.CheckoutTests.test_sql_transaction to see real rollback, duplicate rejection and parameterized ID tests.',
 'Does R002 remain in committed when fail=True? (yes/no)', 'no', 'The working copy is discarded; the original committed dictionary remains unchanged. Real SQLite rollback is tested separately.',
 'Create a two-part booking operation; use native SQLite to insert both rows and roll back on a constraint failure.'),
('Your program runs somewhere',
 'The checkout has code files, output files and a running program. We need to understand what the terminal is actually asking the operating system to do.',
 '''from pathlib import Path
import sys, os
work = Path("checkout-data")
work.mkdir(exist_ok=True)
(work/"receipt.txt").write_text("150", encoding="utf-8")
print((work/"receipt.txt").as_posix())
print((work/"receipt.txt").read_text())
print("Python",sys.version.split()[0])''', '',
 'A shell interprets commands and starts processes. A terminal is the interface to that shell. Filesystem paths, the current directory and process environment determine what a command can access.',
 'pwd shows a working directory, ls lists entries, cd changes the shell’s working directory, mkdir creates a directory, and python filename.py starts a Python process. Windows PowerShell has equivalent commands. Here pathlib calls act on the sandbox virtual filesystem; a real OS process is different from a browser Python worker.',
 'A GUI file manager is useful; command-line commands are reproducible and scriptable. Use relative paths within a project and avoid hardcoded machine-specific locations. Never run destructive commands on important files for practice.',
 'Change the folder name. In the native project, use pwd (or Get-Location) and ls (or Get-ChildItem), then python checkout_app.py. Compare actual output paths.',
 'What number is read from the example file?', '150', 'The text written to receipt.txt is read from the same relative path.',
 'Create a new local practice folder, write a note using Python, then list and read the file from the terminal.'),
('A change should be recoverable',
 'We fixed the discount, but a later change might break it. Git tracks versions so we can compare changes and recover known working code.',
 '''import difflib
before = ["discount = 10 if total > 200 else 0\\n"]
after = ["discount = 10 if total >= 200 else 0\\n"]
print("".join(difflib.unified_diff(before, after, fromfile="before.py", tofile="after.py")))''', '',
 'Version control preserves snapshots and relationships between revisions. Git was created for distributed development; a commit identifies a snapshot and its history, not just a copied file.',
 'This is actual Python diff output, not a Git repository. In a disposable native project: git init creates a repository; git add stages a file; git commit records a snapshot; git diff compares edits; git branch/switch create and select lines of work; git restore can replace an uncommitted edit. Save before restoring. Git status explains current state.',
 'Manual copies can work for small experiments but lose structured history. Git branches make separate experiments easier; they are not automatically backups or secure storage. Do not commit credentials, databases with private receipts, or personal progress to public Git.',
 'Change the comparison and inspect the + and - lines. Follow the actual local Git exercise in the project README; it uses an isolated temporary practice repository.',
 'Which operator fixes the threshold?', '>=', 'The added line includes exactly 200 while the removed > comparison excludes it.',
 'In a disposable local repo, commit a correct function, edit it, inspect git diff, save the edit separately and restore the committed version.'),
('Finish the checkout system',
 'Our store has moved from counting apples in binary to running Python, validating purchases and producing records that another system can trust.',
 '''from checkout_core import CATALOG, checkout, to_json
basket = [("APP",6),("BRD",2)]
receipt = checkout(CATALOG,basket,"R001",True)
print(to_json(receipt))''', '',
 'A system separates responsibilities: input validates the request, application logic computes a receipt, storage persists it, and presentation exports it. A stable schema lets next month’s inventory and analytics consume the same data.',
 'The actual reference module aggregates duplicate SKUs, validates count and integer-cent price, rejects unknown SKU even at zero, and returns an isolated receipt snapshot. Known zero quantity contributes no line. Member discount is 10 cents when subtotal is at least 200. No inventory is changed. The native project uses SQLite header/lines in one transaction and JSON/CSV exports.',
 'A script with pure functions can be enough; classes organize stable data and invariants. Keeping persistence outside calculation allows testing without a database. JSON is the complete receipt; CSV is a line export with separate metadata. Browser execution is temporary; exported files or the native project preserve data.',
 'Change quantities, add a duplicate SKU, try an unknown SKU and compare member=False. Export the actual valid JSON from the run. Download the full native project and run its tests and SQL lab. Preserve your own implementation separately from the reference.',
 'What is the default final total in cents?', '220', '6×25 + 2×40 = 230; membership subtracts 10 cents. Receipt lines retain the actual price snapshot.',
 'Write your own checkout function from scratch for a ticket kiosk, including strict validation, immutable saved records, a discount boundary and tests. Then adapt it to the store schema.')
]
LESSONS = list(R02) + R03
CORE_R03 = [
 'One module owns a calculation. Another file imports it by name. We can change the recipe without rewriting its callers.',
 'A class defines the product’s behavior. Each instance has its own fields; a method reads the fields on the instance receiving the call.',
 'If two customers reach the same list, they share changes. Create a list for each instance instead of putting the mutable list on the class.',
 'A receipt is made of line items. Copy the actual primitive values into an immutable snapshot so later catalog changes cannot rewrite history.',
 'Raise a clear error when input breaks the contract. Handle the expected failure and leave the checkout ready for the next customer.',
 'Reject invalid values before calculating. An assertion checks an internal assumption; it is not a substitute for validation.',
 'The rule changes at 200 cents. Test just below, at, and above that boundary; find the exact failing case and fix it.',
 'An iterator remembers how far it has progressed. next requests one more item; a for loop repeats this until exhaustion.',
 'A generator suspends at yield and resumes on the next request. Work happens only as values are consumed.',
 'A binding can disappear while an object is still reachable through another name. The visualization retains observed objects, so it is not a lifetime measurement.',
 'RAM is temporary. A file is a sequence of bytes with a path; encoding and context managers help write and read it safely.',
 'JSON carries structured data. Parsing proves syntax, not that a receipt is valid. Check types and recalculate totals.',
 'CSV carries rows as text. Let a real CSV parser handle quoting, then convert and validate the fields.',
 'A database organizes rows and keys. SQL describes which rows and columns we want. Compare the Python model with actual native SQLite in the project.',
 'Stage the header and lines together. Only publish changes on success; otherwise roll back. The local SQLite project executes the real transaction.',
 'Code, files and a running process are separate things. Paths tell the program where its files are; a shell can start it.',
 'A version is a recoverable snapshot. A diff shows what changed. Git records history; the browser workspace saves drafts separately.',
 'The same basket now becomes a validated receipt. Keep the calculation, storage, interface and exported data separate so the next engineer can reuse them.'
]
