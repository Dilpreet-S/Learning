# R13 · M5 · Distributed data systems

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R12 assistant and prior multi-store platform, system design and data contracts. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The company receives continuous transactions across many stores; single-node batch processing and one service cannot model all reliability and scale requirements.

## Required learning mechanisms
- Teach distributed computation, network latency/failure, horizontal/vertical scaling, load balancing, partitioning/sharding, skew/hot partitions, replication, consistency/availability trade-offs (CAP with partition context), coordination, durability, retries/backpressure, delivery semantics and idempotent consumers. Distinguish guarantees from marketing shorthand such as universal exactly-once.
- Teach batch versus streaming, event time versus processing time, windowing/watermarks, ordering, late/duplicate records, offsets/checkpoints, replay, queue versus log, consumer groups and recovery; distributed data processing partitions, transformations/actions, shuffle, join strategies and aggregation. Derive capacity/throughput/latency from prior M3 design.
- Visualize transactions moving across brokers/partitions, worker processing, shuffle, lag, failures and recovery; vary load, partition count and skew. Include local actual distributed-processing/streaming experiment and clearly labeled scale simulation, not claims of a real enterprise cluster.

## Targeted resources and stack
[Project-Based Learning](https://github.com/practical-tutorials/project-based-learning), [Awesome Python](https://github.com/vinta/awesome-python), official [Apache Spark](https://spark.apache.org/docs/latest/) and [Apache Kafka](https://kafka.apache.org/documentation/) docs. Prefer local-mode PySpark and a resource-bounded local Kafka setup where feasible; lighter local equivalents permitted with an explicit semantic comparison and unverified Spark/Kafka-specific behavior identified. Use native visuals and actual small fixtures. No paid clusters.

## Cumulative deliverables
Extend the same transaction pipeline with versioned events, partitions, incremental consumer and reconciliation; actual local batch/stream processing demonstration, failure/replay lab, architecture decisions and capacity estimate. Integrate with the prior curated dataset and agent-facing read API without breaking their contracts. Preserve historical data and learner versions.

## Round-specific evidence and handoff
Verify partition mapping/skew, ordering assumptions, late/duplicate handling, replay/idempotency, aggregate reconciliation, worker/consumer failure recovery and bounded local resource use. Compare actual local outputs with single-process oracle; identify which distributed guarantees are only simulated. R14 receives pipeline/service contracts, failure cases, performance evidence and reproducible startup instructions.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
