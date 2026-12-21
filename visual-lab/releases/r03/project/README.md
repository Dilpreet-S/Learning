# Month 1 checkout project

**From Bit to Intelligence.** This is the reference implementation; copy it into your own work folder before modifying it. The same R02 basket (six apples at 25 cents and two bread items at 40 cents) totals 230 cents, with a ten-cent member discount at 200 cents or more. Currency USD, all amounts integer cents. APP/BRD are synthetic SKUs. No inventory is modified. Unknown SKU (even at zero), negative/boolean/noninteger quantities and invalid prices are rejected. Known zero contributes no line; duplicate input SKUs aggregate. A receipt is an immutable snapshot; exported dictionaries are independent copies. The SQLite store rejects a duplicate receipt ID, not an upsert.

## Run the real project (Python 3.10+, standard library only)

```sh
python -m unittest -v
python checkout_app.py --receipt-id R001
python checkout_app.py --receipt-id R001 --read
python sql_lab.py
python sql_lab.py --query "SELECT COUNT(*), SUM(total_cents) FROM receipts"
```

Run from this project directory. The demo creates `checkout-data/checkout.sqlite3`, `receipt.json` and `receipt-lines.csv`. The DB is the authoritative persistent record; the JSON/CSV files are separate exports, not part of its atomic transaction. A failed export does not undo a committed sale. Use a unique receipt ID for another sale, or `--read` to re-export an existing receipt. Supply `--apple 4 --bread 1 --no-member` to change inputs. Supply `--r01 path/to/synthetic-checkout-r01.json` to carry forward a genuine R01 receipt. Use your R02 workspace export to preserve your earlier drafts; the reference is not your learner-owned code.

## SQL intuition and real SQLite

A receipt header is one row, each line is another row. `receipt_id` is a primary key in `receipts`; the matching field in `receipt_lines` is a foreign key. `SELECT receipt_id,total_cents FROM receipts WHERE total_cents >= 100 ORDER BY total_cents DESC` selects columns, filters rows and sorts the result. `COUNT(*)` counts rows and `SUM(total_cents)` adds their values. Bind external values with `?` placeholders in Python, not string concatenation. `INSERT` adds a row, `UPDATE` changes selected rows. Both header and lines are inserted within a transaction; a failure rolls back the header. Actual constraints and a duplicate ID are tested in `test_checkout.py`.

`sql_lab.py` opens a new in-memory synthetic database each run. The interactive local classroom's SQL panel (start `python server.py` in the parent kit) uses a bounded read-only SQL query endpoint on synthetic data and a separate parameterized commit/rollback demo. It does not expose your personal database, filesystem or a cloud service. Hosted browser SQL still needs a compatible pinned SQLite WASM package; its Python relational/transaction examples are labeled models, not SQL execution.

## Design and data contract (for M2)

- `checkout_core.py`: product/line/receipt schemas, input validation, aggregation, integer-cent calculations, JSON and CSV conversions, R01 import.
- `checkout_db.py`: SQLite schema, parameterized queries, atomic save and load. One receipt ID per transaction, one line per SKU. No inventory or concurrent service semantics claimed.
- `checkout_app.py`: parse inputs, call core, store result, export receipt. `sql_lab.py`: independent SQL practice. `test_checkout.py`: native boundary and integration tests.
- Receipt JSON `schema:2`, `source:vll-m1-checkout`, `currency:USD`, `receipt_id`, `member`, `lines` (each `sku`, `quantity`, `unit_price_cents`, `total_cents`), `subtotal_cents`, `discount_cents`, `total_cents`. Validate with `from_record`/`from_json` before ingest. CSV is line-level interchange: header metadata (receipt ID, member and discount policy) is separate; not a full receipt by itself. Integer limits and pricing policy are documented in core. The current model is single-store and local; M2 may add catalog/inventory/dispatch without altering historical receipt prices.

## Actual Git and terminal exercise

Use a new disposable directory with a copy of the `.py` files. `pwd` (PowerShell `Get-Location`) shows where you are. `ls` (`Get-ChildItem`) lists files; `cd` changes working directory. `python checkout_app.py` starts a process. `git init -b main` starts a local repository. Set a local practice identity if needed: `git config user.name "Practice"` and `git config user.email "practice@example.invalid"`. `git add checkout_core.py` then `git commit -m "Working checkout"` stores the initial snapshot. `git switch -c discount-experiment` makes a branch. Edit the discount boundary, inspect `git diff`, run tests, copy your edited file to a separate draft if you want to keep it, then `git restore checkout_core.py` restores the committed file (discarding the unstaged edit). `git status` shows the state. Do not initialize inside your existing private repository or commit secrets, personal progress or generated databases. No push is required.
