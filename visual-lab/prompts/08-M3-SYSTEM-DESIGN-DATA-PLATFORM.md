# R08 · M3 · System design and data platform

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R07, earlier modular checkout, inventory and data pipeline. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
Hundreds of stores now send concurrent transactions. The single application/database becomes a bottleneck; the business needs a reliable centralized platform.

## Required learning mechanisms
- Make system design a dedicated track now: client/server, HTTP request/response and API contracts, basic DNS/network/latency intuition, sync vs async work, throughput/latency/capacity estimation, queues/backpressure, retries/idempotency, caches/invalidation, database indexes and query plans, transactions/isolation and workload trade-offs. Show measured local behavior separately from modeled 100-store load.
- Teach dimensional modeling (facts/dimensions, grain, keys, slowly changing dimension intuition), CTEs, indexes, EXPLAIN/query plans, transactions/rollback, warehouse vs lake vs lakehouse, batch scheduling/orchestration and dependency DAGs; pipeline testing, monitoring, retries, late data and data contracts. Integrate the actual previous transaction, stock and dispatch lineage.
- Visualize request flow, queue buildup, cache hit/miss/stale result, indexing, bottleneck/failure and recovery with adjustable request rate/capacity. Derive why each architectural component is introduced; compare simple direct path versus added complexity. Teach safe API boundaries and validation, not a pile of buzzwords.

## Required SQL internals refinement (VFB-015)
Build from R06 CTE/subquery/window practice. Derive recursive CTE anchor and recursive member, termination and cycle risks; actual query examples on dispatch relationships. Compare nested and CTE formulations with EXPLAIN/EXPLAIN QUERY PLAN in supported engines; explain optimizer inlining/materialization, indexes, scans, join strategies, cardinality, logical versus physical order and measured local performance. Compare PostgreSQL/DuckDB/SQLite dialect and workload trade-offs where appropriate. Use real plans and bounded synthetic workloads; no invented physical traces or guaranteed CTE performance.

## Targeted resources and stack
[Project-Based Learning](https://github.com/practical-tutorials/project-based-learning), [Awesome Python](https://github.com/vinta/awesome-python), [Cytoscape.js](https://github.com/cytoscape/cytoscape.js), registry SQL and graph mechanisms. Use official docs for selected FastAPI, PostgreSQL/DuckDB, dbt and Airflow or lighter local scheduler; verify exact local compatibility and licensing before adding. Do not require cloud warehouses, paid caches or a production cluster.

## Cumulative deliverables
Build a runnable local multi-store ingestion API and pipeline into a dimensional analytics dataset; actual SQL query plans and a small orchestrated DAG with retries and reconciliation. Provide interactive architecture simulator, capacity estimates, failure injection and a versioned decision record explaining trade-offs. Preserve prior artifact interfaces.

## Round-specific evidence and handoff
Exercise actual API valid/invalid inputs, retry/replay, cache behavior, partial pipeline failures, transactional rollback, schema checks, query-plan changes and reconciliation; compare measured vs simulated load explicitly. Validate all M3 data prerequisites for R09. R09 consumes the same curated data and feature-ready schema, not a fresh disconnected dataset.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
