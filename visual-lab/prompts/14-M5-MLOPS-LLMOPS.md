# R14 · M5 · MLOps, LLMOps and reliability

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R13 distributed data extension and R09–R12 model/assistant evaluation artifacts. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The enterprise must deploy, monitor, reproduce and safely update its data and AI systems while maintaining reliability.

## Required learning mechanisms
- Teach Git-based releases, dependency/version pinning, containers/images, Docker or Podman, CI/CD and test stages, API deployment, config/secrets separation, artifact registry and rollback. Explain network/service boundaries, security, validation, least privilege and supply-chain/license checks.
- Teach MLOps: data/model lineage, reproducible training, model registry, promotion criteria, inference serving, data/concept drift, monitoring and retraining triggers. LLMOps: corpus/prompt/model/tool versions, retrieval and response evaluation, hallucination/grounding checks, agent task reliability and safety, latency/throughput, batching, caching, resource/cost estimates and model trade-offs. Actual local metrics versus modeled capacity/cost must be distinct.
- Visualize data → train/evaluate → registry → deployment → monitor → rollback/retrain; trace request latency and failures through data/API/retrieval/agent components. Demonstrate schema drift, regression, dependency/config failure and rollback. Define service health and alert thresholds as chosen targets, not guaranteed SLAs.

## Targeted resources and stack
Official [MLflow](https://mlflow.org/docs/latest/), [pytest](https://docs.pytest.org/), [Docker](https://docs.docker.com/) or [Podman](https://podman.io/), [GitHub Actions](https://docs.github.com/actions) and [OpenTelemetry](https://opentelemetry.io/docs/) documentation; approved research registry and previous actual evaluation fixtures. Local MLflow or lightweight equivalent with versioned metadata; local container if feasible. No paid monitoring/registry/hosting, no committed secrets, no actual production changes.

## Cumulative deliverables
Build reproducible local end-to-end startup/tests for data platform, model and assistant, versioned model/evaluation artifacts, minimal CI checks, structured logs/metrics, drift and regression checks, release/rollback runbook and documentation. Include independent troubleshooting and architecture trade-off practice; preserve previous accepted artifacts and learner state.

## Round-specific evidence and handoff
Run actual clean build/test/startup, representative end-to-end requests, model/prompt/retrieval regression checks, schema failure and drift fixtures, denied access and rollback exercise, verify no secrets/private records in public artifacts. Record exact environment, measured local latency and limitations; identify optional container/CI capability not executed. R15 receives reproducible integrated system, decisions, evidence and known gaps.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
