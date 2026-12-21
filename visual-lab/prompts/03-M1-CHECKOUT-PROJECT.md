# R03 · M1 · Complete checkout project

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R02, verified Python runtime and versioned checkout functions. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The store needs maintainable code, recoverable transactions and reliable records rather than a single working calculation.

## Required learning mechanisms
- Teach modules/imports, packages, namespaces, exceptions (try/except/else/finally, raise), debugging, assertions vs validation, tests and meaningful boundary conditions, OOP (class/instance, constructor, methods, instance/class state, composition, inheritance when justified, ownership and aliasing), iterators, generators, lazy evaluation and practical Python internals (object lifetime/references and limits of inspection). Use readable documentation and error messages.
- Explain files, paths, encodings, context managers, CSV/JSON, schemas and validation; distinguish memory from persistent storage. Introduce SQL tables, rows/columns, keys, SELECT/WHERE/ORDER BY, INSERT/UPDATE, aggregation and a simple transactional persistence path. Teach relational motivation and parameterized queries; no dynamic unsafe string concatenation.
- Introduce practical Git commit/diff/restore/branch workflow, basic Linux/Bash paths, process/terminal basics and test-driven modular separation; basic system design: input, application logic, persistence, responsibility boundaries. Keep local development reproducible and learner code recoverable.

## Targeted resources and stack
[Futurecoder](https://github.com/alexmojaki/futurecoder), [Exercism](https://github.com/exercism), [Project-Based Learning](https://github.com/practical-tutorials/project-based-learning), [Awesome Python](https://github.com/vinta/awesome-python), registry SQL and Quarto Live evidence. Use pinned Pyodide and SQLite WASM (or verified compatible SQLite runtime), local Python/pytest/Git for real project work; no external server required.

## Approved browser SQL refinement (VFB-015)
- Close the hosted SQL gap before proposing M1 closure. Prefer pinned [sql.js](https://github.com/sql-js/sql.js) independently of Pyodide; official SQLite WASM is fallback subject to evidence. Obtain official distribution, record exact version/hash/license, keep assets same-origin and cacheable. Run learner queries in a bounded worker with timeout/reset, synthetic data, size/result caps and no network access for untrusted execution.
- Real editable query editor, table results, schema, SELECT/FROM/WHERE, ORDER BY/LIMIT, INSERT/UPDATE, simple aggregates, keys/constraints, bound parameters and transaction/rollback using the actual receipt schema. Introduce SQL written versus logical execution order through real intermediate queries, explicitly label logical visual replay versus physical optimizer plan. Show motivation, origin, alternatives and failure cases. Keep native checkout and all earlier content.
- Database import/export and recovery; do not call memory-only state durable. Validate actual browser SQLite version, expected fixture results against native SQLite, constraint errors, parameter binding, atomic rollback, stop/recovery, bounded results, mobile and offline behavior. Preserve earlier project versions and report outstanding issues. No simulated SQL in place of required execution.

## Cumulative deliverables
Complete an actual checkout/transaction system with typed or validated product/receipt schema, immutable or isolated receipt snapshots, integer-cent totals, inventory-neutral transaction output, CSV/JSON and relational storage, tests and documented commands. Provide editable learner project versions, safe export/restore and a separate reference implementation; preserve actual prior work. Include independent receipt, error handling, SQL and debugging exercises.

## Round-specific evidence and handoff
Test empty/invalid products, zero/negative quantities according to documented rules, duplicate SKUs, discount/boundary totals, shared-reference mutation, malformed JSON/CSV, round-trip persistence, parameterized SQL, exception recovery, transaction rollback and actual generator behavior. Verify cumulative R01/R02 interactions and offline/core persistence where in scope. M1 closure requires complete topic mapping, learner acceptance and reproducible project/data/test contract for R04–R06.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
