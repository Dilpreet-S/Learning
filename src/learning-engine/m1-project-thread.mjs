// A single synthetic checkout evolves across the 40 authored M1 atoms.
// Public worked artifacts, not independent assessments. The final three
// deferred/elsewhere concepts remain in the closure/prerequisite registry.
export const M1_PROJECT_THREAD=(()=>{
const initial="print(2 * 125 + 175)";
const named="qty = 2\nprice = 130\nother = 175\ntotal = qty * price + other";
const eligibility=named+"\nmember = True";
const receipt=eligibility+"\nif total >= 400 and member:\n    total -= 25\nprint(total)";
const sequence="prices = [130, 130, 175]";
const scan=sequence+"\ntotal = 0\nfor price in prices:\n    total += price\nprint(total)";
const cart="cart = [['A', 2, 130], ['B', 1, 175]]";
const sumBody="    total = 0\n    for sku, qty, price in rows:\n        total += qty * price\n    return total";
const calc="def subtotal(rows):\n"+sumBody;
const quote=cart+"\n"+calc+"\nprint(subtotal(cart))";
const valid="def subtotal(rows):\n    total = 0\n    for sku, qty, price in rows:\n        if type(sku) is not str or type(qty) is not int or type(price) is not int:\n            raise TypeError('SKU must be text; quantity and price must be integers')\n        if qty < 0 or price < 0:\n            raise ValueError('negative quantity or price')\n        total += qty * price\n    return total";
const checked=cart+"\n"+valid;
const withReceipt=checked+"\ndef paid_total(rows, *, member=True):\n    cents = subtotal(rows)\n    return cents - 25 if member and cents >= 400 else cents";
const integrated="import json, tempfile\nfrom pathlib import Path\ncatalog = {'A': 130, 'B': 175}\ndef parse_line(message):\n    sku, qty = message.strip().split(',')\n    try:\n        price = catalog[sku]\n    except KeyError as error:\n        raise ValueError('unknown product') from error\n    return [sku, int(qty), price]\n"+valid.replace("def subtotal(rows):\n    total = 0","def line_costs(rows):").replace("        total += qty * price\n    return total","        yield qty * price\ndef subtotal(rows):\n    return sum(line_costs(rows))")+"\ndef paid_total(rows, *, member=True):\n    cents = subtotal(rows)\n    return cents - 25 if member and cents >= 400 else cents\nclass Receipt:\n    def __init__(self, rows):\n        self.rows = tuple(tuple(row) for row in rows)\n        subtotal(self.rows)  # validate the scalar line contract\n    def record(self, member=True):\n        if type(member) is not bool:\n            raise TypeError('member must be boolean')\n        return {'schema': 1, 'lines': [{'sku': sku, 'quantity': qty, 'unit_cents': price} for sku, qty, price in self.rows], 'member': member, 'subtotal': subtotal(self.rows), 'payable': paid_total(self.rows, member=member)}\nmessages = [' A,2 ', 'B,1']\ncart = [parse_line(message) for message in messages]\nr = Receipt(cart)\nassert paid_total([]) == 0\nassert paid_total([['A', 1, 400]]) == 375\ntry:\n    parse_line('X,1')\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError('missing product accepted')";
const storedReceipt="\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / 'receipt.json'\n    path.write_text(json.dumps(r.record()), encoding='utf-8')\n    print(path.read_text(encoding='utf-8'))";
const records=[];
function step(id,title,limitation,derive,experiment,source,expected,changedSource,changedExpected){
 const previous=records.at(-1);
 records.push(Object.freeze({id,title,predecessor:previous?.id??null,limitation,derive,experiment,source,expected,changedSource,changedExpected}));
}
// Before statement execution, these are machine demonstrations, not a syntax prerequisite.
step("computation-01.goal","Receipt goal","Our neighborhood store needs a reliable charge, not just any number.",
 ["Two units at 125¢ cost 250¢. One item at 175¢ adds 175¢. The required rule is sum of line costs: 425¢.","A mean price (300¢ ÷ 2) answers a different question; it is not the amount due."],
 "Predict the charge if quantity becomes zero; should the other item disappear?",initial,"425","print(0 * 125 + 175)","175");
step("computation-01.contract","Specify the receipt","A number alone does not tell us units, admissible inputs or empty-cart behavior.",
 ["Contract: nonnegative whole quantities and integer cents. Each line is quantity × cents/unit; the total is their sum.","No purchased units contribute 0¢. The contract rejects negative quantity instead of silently treating it as a sale."],
 "Predict the empty receipt. Here the input is fixed by the human contract; validation comes later.",initial,"425","print(0 * 125 + 0 * 175)","0");
step("execution-02.statement","Make the machine produce it","The clerk needs a repeatable executable receipt, with the line and total distinguished.",
 ["An expression evaluates to a value. A print call sends that value to the console; source text alone is not output.","The second print happens after the first; reversing lines changes display order, not arithmetic."],
 "Predict both lines if their order is reversed.","print(175)\n"+initial,"175\n425",initial+"\nprint(175)","425\n175");
step("execution-02.machine","Separate source and execution","A typo could prevent the output entirely; the scanner must distinguish source from execution.",
 ["Source is parsed/compiled before execution; CPython then executes its bytecode. The OS schedules a process; the CPU executes machine instructions, not Python source directly.","Changing whitespace or a comment need not change behavior; a syntax error is a different failure from a wrong result."],
 "Change only a comment and predict the same output. In the editor, remove a closing parenthesis to observe syntax failure.","# receipt line, then total\nprint(175)\n"+initial,"175\n425","# same computation, different comment\nprint(175)\n"+initial,"175\n425");
step("representation-03.number","Represent the cents","The terminal must encode values rather than confuse characters with quantities.",
 ["125 = 64+32+16+8+4+1 = binary 1111101. Place k represents 2^k; a carry exchanges two at one place for one at the next.","Integer cents avoid binary floating-point approximation; signed representations depend on width, while Python int is not fixed to eight bits."],
 "Switch price from binary 1111101 to 10000010 (unsigned 130); predict the new two-unit total.","print(2 * 0b1111101 + 175)","425","print(2 * 0b10000010 + 175)","435");
step("representation-03.text","Keep the scanner label","Numeric cents and identifier characters have different semantics; leading-zero product codes must survive.",
 ["'00125' is five characters, not the integer 125. UTF-8 encodes these ASCII characters as one byte each; other Unicode characters can require more bytes.","Use the barcode as text and price as an integer; converting an identifier to int destroys leading zeros."],
 "Change only the label to 00007. The charge must not change.","print('00125')\n"+initial,"00125\n425","print('00007')\n"+initial,"00007\n425");
step("variables-04.bind","Name the inputs","Hard-coded arithmetic repeats prices and hides what each number means.",
 ["Assignment evaluates the right side, then binds the name. It is not an algebraic equality that remains true after future assignments.","qty has units items; price has cents/item. Multiplication yields cents, and only amounts with the same units can be added."],
 "Rebind price from 125 to 130, keeping quantity fixed.","qty = 2\nprice = 125\nother = 175\nprint(qty * price + other)","425","qty = 2\nprice = 130\nother = 175\nprint(qty * price + other)","435");
step("operators-05.arithmetic","Pack items and keep the remainder","A cashier must place scanned units into groups without losing a leftover.",
 ["For positive pack size b, q=floor(n/b), r=n-bq, 0≤r<b. With n=2 and b=4, q=0,r=2; no complete pack.","Python floor division rounds toward negative infinity: −1//4=−1 and −1%4=3; truncation toward zero would violate this remainder rule. A zero divisor is invalid."],
 "Change quantity to 5; predict full packs, remainder and subtotal.",
 named.replace("price = 130","price = 125")+"\nprint(qty // 4, qty % 4)\nprint(total)","0 2\n425",named.replace("price = 130","price = 125").replace("qty = 2","qty = 5")+"\nprint(qty // 4, qty % 4)\nprint(total)","1 1\n800");
step("variables-04.state","Handle a price update","The clerk wants to keep the old quote and show the revised total.",
 ["old_price binds the previous immutable integer object. price += 5 computes and rebinds price; it does not change old_price.","Invariant: the receipt subtotal after a price change is old subtotal + qty × change, so 425 + 2×5 = 435."],
 "Make the adjustment negative five; the original quote should be unchanged.",
 "qty = 2\nprice = 125\nother = 175\nold_price = price\nprice += 5\nprint(old_price, qty * price + other)","125 435",
 "qty = 2\nprice = 125\nother = 175\nold_price = price\nprice += -5\nprint(old_price, qty * price + other)","125 415");
step("representation-03.precision","Exact monetary arithmetic","A formatted dollar amount can hide a stored approximation.",
 ["435¢ / 100 = $4.35. Decimal('1.30') represents the explicitly supplied decimal; constructing Decimal from a binary float can preserve its approximation.","For arbitrary prices, round only at the agreed accounting boundary, not after every intermediate multiplication. The Decimal import is a demonstrated library action; modules are taught later."],
 "Change one unit price to $0.10 and the other to $0.20. Exact decimal total is $0.40.",
 "from decimal import Decimal\nprint(2 * Decimal('1.30') + Decimal('1.75'))","4.35","from decimal import Decimal\nprint(2 * Decimal('0.10') + Decimal('0.20'))","0.40");
step("operators-05.format","Print the receipt amount","Raw integer cents are correct but confusing to shoppers seeing dollars.",
 ["Divide cents by 100 with quotient and remainder. The total 435 has 4 whole dollars and 35¢; a 5¢ remainder needs two digits.","Formatting changes display text, not the stored integer. This version assumes nonnegative totals; signed display needs sign handling."],
 "Try subtotal 105¢ (one unit and no other item); preserve a leading zero in the cents.",
 named+"\nprint(f'{total // 100}.{total % 100:02d}')","4.35",named.replace("qty = 2","qty = 1").replace("price = 130","price = 105").replace("other = 175","other = 0")+"\nprint(f'{total // 100}.{total % 100:02d}')","1.05");
step("operators-05.math","Count the packing trips","Full groups alone undercount the trips: the remainder still needs transport.",
 ["For integer n≥0 and b>0, ceil(n/b)=(n+b−1)//b. If n=bq+r, this is q when r=0 and q+1 otherwise.","A ratio compares quantities with agreed units; a percentage is a ratio times 100. Use exact integer cents before a defined rounding policy."],
 "Try four units per four-unit pack; exact multiple needs one trip, not two.",
 named+"\nprint((qty + 3) // 4)\nprint(total)","1\n435",named.replace("qty = 2","qty = 4")+"\nprint((qty + 3) // 4)\nprint(total)","1\n695");
step("boolean-06.compare","Check the promotion threshold","The receipt needs to know whether the basket is large enough before applying the offer.",
 ["A comparison evaluates a truth value; total ≥ 400 is inclusive. 435 ≥ 400 is true, while 399 ≥ 400 is false.","Equality of numeric value is different from object identity. Use comparisons suited to the contract, not textual digit order."],
 "Make the total exactly 400; predict eligibility.",
 named+"\nprint(total >= 400)","True",named.replace("other = 175","other = 140")+"\nprint(total >= 400)","True");
step("boolean-06.logic","Combine eligibility rules","A sufficient total is not enough; the member card must also be valid.",
 ["A and B is true only when both are true. If A is false, Python skips B; a false first guard can avoid an invalid later operation.","and/or may return operands rather than bool, e.g. 0 or 7 yields 7. Use not to invert truthiness and compare the required conditions explicitly."],
 "Turn membership off and predict the combined condition.",
 eligibility+"\nprint(total >= 400 and member)","True",eligibility.replace("member = True","member = False")+"\nprint(total >= 400 and member)","False");
step("conditions-07.branch","Actually apply the promotion","Eligibility is a boolean; the cashier still needs one correct payment branch.",
 ["The mutually exclusive paths are: eligible → subtract 25¢, otherwise keep subtotal; 435−25=410. On both paths the payable amount is defined.","Indentation defines the guarded block. Checking only membership would wrongly discount a small basket; checking total only would discount a nonmember."],
 "Set membership false; the receipt should retain the original total.",
 receipt,"410",receipt.replace("member = True","member = False"),"435");
step("collections-09.sequence","Store each scanned item","Separate price variables cannot represent a basket with unknown length. A sequence orders the scanned prices.",
 ["Index i denotes a position starting at 0; valid positive positions are 0…len−1. Slices [a:b] exclude b; −1 is the last index of a nonempty sequence.","An empty list has no first or last element; inspect length before indexing. This stage previews the ordered basket before general iteration."],
 "Change the first scan to 140 and predict the first, last and count.",
 sequence+"\nprint(prices[0], prices[-1], len(prices))","130 175 3","prices = [140, 130, 175]\nprint(prices[0], prices[-1], len(prices))","140 175 3");
step("loops-08.for","Accumulate every scanned price","Indexing fixed positions will miss additional items. Use one rule for a basket of any length.",
 ["Loop invariant after k visits: total equals the sum of exactly the first k prices. Initially k=0,total=0; adding the next price preserves it; at termination k=len(prices).","An empty basket executes no body and returns the identity 0. Using index as price or resetting total inside the loop breaks the invariant."],
 "Run an empty basket, predict zero before executing.",
 scan,"435",scan.replace(sequence,"prices = []"),"0");
step("loops-08.while","Allow a scanner to stop","A cashier may stop before consuming the entire sequence; make index and termination explicit.",
 ["While i < len(prices), i marks the next unprocessed position; process prices[i], then increment i. With a bound of two, the scan stops after two items.","If the update is omitted, the condition may remain true forever. break exits; continue must not skip the update in an index loop."],
 "Change the scan limit from two to three.",
 sequence+"\ni, total = 0, 0\nwhile i < len(prices) and i < 2:\n    total += prices[i]\n    i += 1\nprint(total)","260",
 sequence+"\ni, total = 0, 0\nwhile i < len(prices) and i < 3:\n    total += prices[i]\n    i += 1\nprint(total)","435");
step("collections-09.list","Edit a pending basket","The scan list needs a correction without recalculating earlier entries by hand.",
 ["append extends the sequence by one value; pop returns/removes an element. Repeated values are distinct positions. Removing by value finds a matching value rather than an index.","After a list edit, recompute using the loop invariant; a comprehension builds a new list, not an automatic update of old references."],
 "Append 50¢ instead of 65¢ after removing the last scan.",
 sequence+"\nprices.pop()\nprices.append(65)\ntotal = 0\nfor price in prices:\n    total += price\nprint(total)","325",
 sequence+"\nprices.pop()\nprices.append(50)\ntotal = 0\nfor price in prices:\n    total += price\nprint(total)","310");
step("collections-09.tuple","Store a fixed line record","Prices alone lose product identity and quantity. Each item line has a known three-field shape.",
 ["A tuple packs a fixed ordered record; unpacking maps its three positions to sku, qty, price. The tuple container is immutable, not necessarily nested objects.","Quantity × unit price recovers the same sum as individual repeated scans; a missing field breaks the unpacking contract."],
 "Change the first line to three units, predict its contribution.",
 "cart = [('A', 2, 130), ('B', 1, 175)]\ntotal = 0\nfor sku, qty, price in cart:\n    total += qty * price\nprint(total)","435",
 "cart = [('A', 3, 130), ('B', 1, 175)]\ntotal = 0\nfor sku, qty, price in cart:\n    total += qty * price\nprint(total)","565");
step("collections-09.map","Look up product prices","A price list repeated in each receipt becomes stale when the store catalog changes.",
 ["A dictionary maps unique keys to values; catalog['A'] gets the price. Missing keys require a contract: get(default), or fail explicitly.","A set records membership/uniqueness, not quantity. Two purchases of A are two units even when there is one unique SKU. Hashability restricts keys."],
 "Change catalog A from 130 to 140; one catalog update should affect both units.",
 "catalog = {'A': 130, 'B': 175}\ncart = [('A', 2), ('B', 1)]\ntotal = 0\nfor sku, qty in cart:\n    total += qty * catalog[sku]\nprint(total, len(set(catalog)))","435 2",
 "catalog = {'A': 140, 'B': 175}\ncart = [('A', 2), ('B', 1)]\ntotal = 0\nfor sku, qty in cart:\n    total += qty * catalog[sku]\nprint(total, len(set(catalog)))","455 2");
step("collections-09.text","Parse scanner messages","The scanner transmits text, not already-typed records. Normalize the transport before arithmetic.",
 ["strip removes surrounding whitespace; split separates fields; int converts a valid numeric token. A text identifier stays text.","The source string is immutable: transformed text is a new value. Unexpected field count or nonnumeric quantity must later become a descriptive error."],
 "Change the quantity in the incoming scanner message.",
 "catalog = {'A': 130, 'B': 175}\nmessage = ' A,2 '\nsku, qty = message.strip().split(',')\nprint(sku, int(qty) * catalog[sku])","A 260",
 "catalog = {'A': 130, 'B': 175}\nmessage = ' A,3 '\nsku, qty = message.strip().split(',')\nprint(sku, int(qty) * catalog[sku])","A 390");
step("references-10.identity","Protect the paid receipt","An editable basket and paid receipt must not accidentally be the same mutable list.",
 ["Assignment copies a reference, not the object. a is b checks identity; a == b compares value. If paid and edit reference the same list, append changes both.","Rebinding edit to a new list changes the name, not the prior object. A shallow copy protects the outer list only."],
 "Compare alias against a new outer list, then append.",
 sequence+"\npaid = prices\nedit = paid\nedit.append(50)\nprint(paid is edit, len(paid))","True 4",
 sequence+"\npaid = prices\nedit = paid.copy()\nedit.append(50)\nprint(paid is edit, len(paid))","False 3");
step("references-10.copy","Protect nested line records","A shallow outer copy still aliases each inner line; editing quantity could alter the historic bill.",
 ["Copying the outer list duplicates its container; child references are shared. A deep copy recursively copies supported children while preserving relationships within the copied graph.","This graph records object identity, not physical addresses. Deep copying arbitrary external resources is not a universal persistence strategy; the library import is demonstrated now."],
 "Modify the same nested quantity using shallow versus deep copy.",
 cart+"\npaid = cart.copy()\ncart[0][1] = 3\nprint(paid[0][1], cart[0][1])","3 3",
 "from copy import deepcopy\n"+cart+"\npaid = deepcopy(cart)\ncart[0][1] = 3\nprint(paid[0][1], cart[0][1])","2 3");
step("functions-11.call","Reuse the subtotal rule","Copying the receipt-calculation loop into every till causes inconsistent fixes.",
 ["def creates a function object. Invocation binds argument cart to local parameter rows; the call frame has a separate total. The return value becomes the caller's result.","print displays a value and normally returns None; returning total allows the promotion rule, tests and other callers to reuse it."],
 "Change the first quantity to zero and run the same function.",
 quote,"435",quote.replace("['A', 2, 130]","['A', 0, 130]"),"175");
step("functions-11.bind","Configure a sale without positional mix-ups","Promotion settings should be explicit rather than guessed from argument order.",
 ["Parameter binding maps arguments to names. Keyword-only member after * demands a named option; default evaluated at definition is safe here because bool is immutable.","Mutable defaults can be shared across calls. Positional-only and varargs are different binding rules; do not use them just to hide a contract."],
 "Run with member=False.",
 cart+"\n"+calc+"\ndef paid_total(rows, *, member=True):\n    cents = subtotal(rows)\n    return cents - 25 if member and cents >= 400 else cents\nprint(paid_total(cart))","410",
 cart+"\n"+calc+"\ndef paid_total(rows, *, member=True):\n    cents = subtotal(rows)\n    return cents - 25 if member and cents >= 400 else cents\nprint(paid_total(cart, member=False))","435");
step("functions-11.scope","Give every receipt its own state","A previous transaction must not leak an accumulator into the next transaction.",
 ["Each call gets its own local total, even though it uses the same function body. Python looks up ordinary names local → enclosing → global → built-in.","Rebinding a local shadows a same-named global; reading a local before assignment can cause UnboundLocalError. global/nonlocal alter binding rules and should be intentional."],
 "Change the second cart while keeping the first calculation intact.",
 quote+"\nprint(subtotal([['B', 1, 175]]))","435\n175",quote+"\nprint(subtotal([]))","435\n0");
step("functions-11.contract","Make the subtotal contract explicit","A malicious or broken scan might contain negative quantity, so a pure calculation needs validation.",
 ["Precondition: each line has nonnegative integer quantity and cents; postcondition: sum of products. With valid records, the pure function does not mutate rows.","A docstring/type hint can explain the interface; hints alone do not enforce values. Test empty input and negative input separately. Exception handling is the next prerequisite."],
 "Check a zero-quantity row and empty cart against the same rule.",
 checked+"\nprint(subtotal(cart))","435",checked+"\nprint(subtotal([]))","0");
step("functions-11.higher","Sort receipt lines by value","The reporting view needs a sort rule without modifying the receipt or mixing identity and price.",
 ["A function is a value that can be passed to sorted as its key. Each key is line cost qty×price; sorted returns a new list with stable order for equal keys.","A lambda is a small callable, not a magic sort algorithm. Closures capture bindings, so late binding can matter if functions are constructed in loops."],
 "Make B's line more expensive and predict the order.",
 checked+"\nordered = sorted(cart, key=lambda row: row[1] * row[2], reverse=True)\nprint([row[0] for row in ordered], subtotal(cart))","['A', 'B'] 435",
 checked.replace("['B', 1, 175]","['B', 2, 175]")+"\nordered = sorted(cart, key=lambda row: row[1] * row[2], reverse=True)\nprint([row[0] for row in ordered], subtotal(cart))","['B', 'A'] 610");
step("functions-11.wrap","Observe a call without changing its result","Audit logging should not be duplicated inside the subtotal rule.",
 ["A decorator transforms a callable into a callable; a wrapper closes over the original, accepts a call, logs and returns the original result.","Without return, the wrapper would replace the subtotal with None. functools.wraps preserves useful metadata; the import is an explicit library preview."],
 "Predict the trace and result for an empty basket.",
 checked+"\nfrom functools import wraps\ndef audited(fn):\n    @wraps(fn)\n    def wrapper(rows):\n        print('receipt')\n        return fn(rows)\n    return wrapper\nsubtotal = audited(subtotal)\nprint(subtotal(cart))","receipt\n435",
 checked+"\nfrom functools import wraps\ndef audited(fn):\n    @wraps(fn)\n    def wrapper(rows):\n        print('receipt')\n        return fn(rows)\n    return wrapper\nsubtotal = audited(subtotal)\nprint(subtotal([]))","receipt\n0");
step("exceptions-12.trace","Locate a failed scan","Runtime failures have a call path and type. The cashier needs to find a specific bad record.",
 ["A traceback identifies the sequence of calls and the line that raised. KeyError means a missing mapping key, ValueError invalid value, TypeError incompatible type.","A syntax error may prevent execution; a logic error may produce plausible wrong output. Compare observable output and mechanism, not just whether the program ran."],
 "Run normal catalog lookup then deliberately change A to a missing code in the editor. The alternate fixture shows the same valid lookup on B.",
 "catalog = {'A': 130, 'B': 175}\nprint(catalog['A'])","130","catalog = {'A': 130, 'B': 175}\nprint(catalog['B'])","175");
step("exceptions-12.handle","Reject the bad record safely","A bad scan must not crash the whole checkout or quietly disappear from the receipt.",
 ["try covers the risky operation; specific except handles expected failures, else runs only on success, finally handles cleanup. Re-raise unexpected failures rather than hide them.","A missing SKU is not zero cents: fail visibly and ask for correction. Assertions are testing/programmer checks, not a reliable substitute for input validation."],
 "Change the scanned code from A to X; predict the error path.",
 "catalog = {'A': 130, 'B': 175}\nsku = 'A'\ntry:\n    print(catalog[sku])\nexcept KeyError:\n    print('unknown product')","130",
 "catalog = {'A': 130, 'B': 175}\nsku = 'X'\ntry:\n    print(catalog[sku])\nexcept KeyError:\n    print('unknown product')","unknown product");
step("exceptions-12.test","Test the receipt rule","A successful example cannot establish correct behavior near a boundary.",
 ["Choose equivalence classes: empty, ordinary valid, exactly 400¢, and invalid input. A test compares expected with actual; a regression repeats a previously failing case.","At the member threshold, 400−25=375; at 399 no discount applies. A test should fail if >= becomes >."],
 "Change the threshold comparison in the editor to >; the exactly-400 assertion should fail.",
 withReceipt+"\nassert paid_total([]) == 0\nassert paid_total([['A', 1, 400]]) == 375\nprint('checks passed', paid_total(cart))","checks passed 410",
 withReceipt+"\nassert paid_total([['A', 1, 399]]) == 399\nprint('checks passed', paid_total(cart, member=False))","checks passed 435");
step("modules-13.import","Use a standard serialization library","The checkout receipt needs a data format shared with the next store component.",
 ["A module groups bindings under a namespace. import json loads the standard library and binds json; json.dumps calls its serializer.","The main guard separates script execution from import. Package/environment management concerns dependency versions; a library import is not a network request."],
 "Change membership, predict the serialized payable amount.",
 withReceipt+"\nimport json\nif __name__ == '__main__':\n    print(json.dumps({'cents': paid_total(cart)}))",'{"cents": 410}',
 withReceipt+"\nimport json\nif __name__ == '__main__':\n    print(json.dumps({'cents': paid_total(cart, member=False)}))",'{"cents": 435}');
step("modules-13.files","Store and reload a receipt","Console output disappears; save a synthetic record and reload its integer cents exactly.",
 ["A file is bytes; text mode encodes/decodes according to an encoding. JSON preserves this record structure; use UTF-8 explicitly and with for resource cleanup.","Writing then reading the record provides a round-trip check. File errors and untrusted paths need handling; this lab uses an isolated temporary directory, never real learner data."],
 "Save a nonmember receipt instead and check the reloaded integer.",
 withReceipt+"\nimport json, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / 'receipt.json'\n    path.write_text(json.dumps({'cents': paid_total(cart)}), encoding='utf-8')\n    record = json.loads(path.read_text(encoding='utf-8'))\n    print(record['cents'])","410",
 withReceipt+"\nimport json, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / 'receipt.json'\n    path.write_text(json.dumps({'cents': paid_total(cart, member=False)}), encoding='utf-8')\n    record = json.loads(path.read_text(encoding='utf-8'))\n    print(record['cents'])","435");
step("modules-13.oop","Represent independent receipts","Multiple transactions need separate rows and payment behavior, not one global mutable basket.",
 ["Assignment self.rows = rows aliases the caller’s list: editing cart can retroactively change two receipts. An owned tuple of tuple rows snapshots the three scalar fields; validate text SKU, integer quantities and cents.","This prevents ordinary nested edits through the caller and row tuples. Python attributes can still be rebound; it is not a security boundary. Shared class-level lists and mutable defaults are different ownership errors."],
 "Construct two receipts from the same cart, then edit the cart. Existing receipt values must stay 410 cents; a new receipt reflects the revised quantity.",
 withReceipt+"\nclass Receipt:\n    def __init__(self, rows):\n        self.rows = tuple(tuple(row) for row in rows)\n        subtotal(self.rows)\n    def cents(self):\n        return paid_total(self.rows)\na = Receipt(cart)\nb = Receipt(cart)\ncart[0][1] = 3\nprint(a.cents(), b.cents(), Receipt(cart).cents())","410 410 540",
 withReceipt+"\nclass Receipt:\n    def __init__(self, rows):\n        self.rows = tuple(tuple(row) for row in rows)\n        subtotal(self.rows)\n    def cents(self):\n        return paid_total(self.rows)\na = Receipt(cart)\ntry:\n    a.rows[0][1] = 3\nexcept TypeError:\n    print('immutable line', a.cents())","immutable line 410");
step("modules-13.iter","Stream line costs","A large receipt archive should not require materializing every intermediate amount.",
 ["An iterable supplies an iterator; next obtains values until StopIteration. yield suspends generator state, resuming at the next request.","The generator consumes lines lazily; sum consumes it once. A second sum over the same exhausted iterator returns zero, unlike recomputing from the list."],
 "Compare a generator's first consumption with a second consumption.",
 cart+"\ndef costs(rows):\n    for sku, qty, price in rows:\n        yield qty * price\nstream = costs(cart)\nprint(sum(stream), sum(stream))","435 0",
 cart.replace("['A', 2, 130]","['A', 0, 130]")+"\ndef costs(rows):\n    for sku, qty, price in rows:\n        yield qty * price\nstream = costs(cart)\nprint(sum(stream), sum(stream))","175 0");
step("modules-13.integration","Deliver a testable checkout","The store now needs one cohesive program: validated calculation, promotion, structured receipt and tests.",
 ["A small program is a composition of contracts: validate each line → integer subtotal → eligible discount → structured output. Check independent units and boundary behavior.","The original basket's 435¢ subtotal leads to 410¢ payable for a member. The same pure rule can support other stores; M2 will address scaling and searchable stock."],
 "Change membership and predict both visible receipt fields.",
 integrated+storedReceipt,'{"schema": 1, "lines": [{"sku": "A", "quantity": 2, "unit_cents": 130}, {"sku": "B", "quantity": 1, "unit_cents": 175}], "member": true, "subtotal": 435, "payable": 410}',integrated+storedReceipt.replace("r.record()","r.record(member=False)"),'{"schema": 1, "lines": [{"sku": "A", "quantity": 2, "unit_cents": 130}, {"sku": "B", "quantity": 1, "unit_cents": 175}], "member": false, "subtotal": 435, "payable": 435}');
step("modules-13.objectprotocol","Make receipt behavior predictable","Other components need a standard way to get a receipt's length without knowing its storage.",
 ["len(receipt) invokes __len__; its result must be a nonnegative integer. Protocols describe supported operations, not a particular class name.","__repr__ is a representation, __str__ a user-facing form. Equality/hash contracts must agree (equal hashable objects have equal hashes); mutable value equality usually should not have a mutable hash."],
 "Use an empty second receipt and compare standard length behavior.",
 integrated.replace("    def record(self, member=True):","    def __len__(self):\n        return len(self.rows)\n    def record(self, member=True):")+"\nprint(len(r), r.record()['payable'])","2 410",
 integrated.replace("    def record(self, member=True):","    def __len__(self):\n        return len(self.rows)\n    def record(self, member=True):")+"\nr = Receipt([])\nprint(len(r), r.record()['payable'])","0 0");
step("modules-13.internals","Measure the limits before scaling","Receipts work, but more stores mean more objects, memory and work; measure rather than guess.",
 ["CPython's dis shows interpreter bytecode, not CPU instructions; getsizeof reports shallow object size, not nested graph size. Reference counting and cyclic GC are implementation mechanisms.","Doubling work or memory is not automatic: compare counted operations and measured sizes for stated inputs; list growth and dict hashing motivate the next module. Exact byte counts vary by runtime."],
 "Compare two and eight synthetic receipts; shallow storage size must be positive, count changes. Do not treat the measurement as total process memory.",
 integrated+"\nimport sys\nreceipts = [Receipt(cart) for _ in range(2)]\nprint(len(receipts), sys.getsizeof(receipts) > 0)","2 True",
 integrated+"\nimport sys\nreceipts = [Receipt(cart) for _ in range(8)]\nprint(len(receipts), sys.getsizeof(receipts) > 0)","8 True");
return Object.freeze(records);
})();

// Safe, synthetic actual observations. The intentionally unsafe example is
// pedagogical only; the admitted Receipt reference owns scalar tuple rows.
export const M1_OWNERSHIP_COUNTEREXAMPLE="class Receipt:\n    def __init__(self, rows):\n        self.rows = rows  # BUG: aliases the caller\ncart = [['A', 2, 130], ['B', 1, 175]]\na = Receipt(cart)\nb = Receipt(cart)\na_rows, b_rows = a.rows, b.rows\ncart[0][1] = 3\nprint(a_rows[0][1], b_rows[0][1], a_rows is b_rows)";
export const M1_LIFETIME_OBSERVATION="import weakref, gc\nclass Ticket: pass\na = Ticket()\nb = a\nwatch = weakref.ref(a)\ndel a\nprint(watch() is not None)\ndel b\ngc.collect()\nprint(watch() is None)";
