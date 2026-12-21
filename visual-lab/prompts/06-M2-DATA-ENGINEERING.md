# R06 · M2 · Data engineering

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R05 inventory/dispatch, catalog and transaction schema, mathematical experiments. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
More stores send transactions and stock changes in different formats. Management needs trustworthy data, not disconnected spreadsheets.

## Required learning mechanisms
- Teach relational modeling: entities, primary/foreign/unique keys, cardinality, normalization and joins (inner/left/right/full conceptual distinctions and actual supported dialect), NULL/three-valued logic, aggregates, GROUP BY/HAVING, subqueries and window functions. Visualize row matching, partitioning, duplicate multiplication, missing rows and output.
- Teach ingestion, schemas/types, validation, CSV/JSON/Parquet and row/column layout; batch ETL vs ELT, incremental processing, watermarks/late records, deduplication, idempotency, rejects/quarantine and reconciliation. Show record lineage from checkout to analytics-ready fact rows; don't imply CSV preserves types or Parquet is inherently a database.
- Apply descriptive/probability/statistical foundations from R05 to sales summaries, demand variability, sampling and bias. Introduce data contracts, schema evolution, testing, component interfaces and database responsibility. Connect real M1 records and M2 stock/dispatch, not generated disconnected lesson examples.

## Required analytical SQL refinement (VFB-015)
Build on R03 real browser SQL and its receipt schema. Explicitly teach written vs logical query processing order: FROM/JOIN, WHERE, grouping/aggregates, HAVING, window expressions over the remaining rows, result projection/DISTINCT, ORDER BY, LIMIT, with dialect and optimizer caveats. Use editable tables and real intermediate SQL results, not invented physical traces. Cover scalar/derived/correlated subqueries, EXISTS/NOT EXISTS and NULL pitfalls, nonrecursive CTEs versus nested equivalents, UNION/UNION ALL/INTERSECT/EXCEPT, window partition/order/frame semantics, ROW_NUMBER, RANK/DENSE_RANK, LAG/LEAD, running totals, ties and ROWS/RANGE. Compare equivalent outputs, readability and plan trade-offs; CTE is not inherently faster. Independent analytical tasks using unfamiliar data. Evaluate DuckDB WASM with pinned assets/license and actual Parquet if justified, preserve SQLite relational skills and no paid backend.

## Targeted resources and stack
[Project-Based Learning](https://github.com/practical-tutorials/project-based-learning), [Awesome Python](https://github.com/vinta/awesome-python), [Exercism](https://github.com/exercism), [Quarto Live](https://github.com/r-wasm/quarto-live), registry SQLite evidence. Use actual SQLite SQL, local Python/pandas or NumPy, DuckDB/PostgreSQL/Polars only where justified; PyArrow or verified alternative for actual Parquet, local dbt introduction where useful. Pin compatible versions; offline small fixtures plus desktop extensions.

## Cumulative deliverables
Build reproducible ingestion and transformation from checkout, stock and dispatch into an analytics-ready relational dataset; actual SQL editor/query outputs, schema/lineage diagrams and input/failure experiments. Version schemas, data dictionary, fixtures, learner transformations, tests and recovery. Independent joins, window and pipeline tasks use unfamiliar datasets.

## Round-specific evidence and handoff
Verify join cardinalities and NULL semantics, aggregate and window results against small hand-computed fixtures; actual file round trips and schema checks; retry/replay without duplicate rows, rejected-record handling, late arrival and reconciliation. Preserve stock/receipt integrity, not just totals. R07–R09 receive the same validated datasets, schemas, pipeline contracts and metrics; M2 acceptance requires mapped prior scope.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
