# R12 · M4 · Agentic AI and MCP

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R11 grounded retrieval assistant, R08 data/API contracts and R09/R10 evaluation foundations. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
Staff need multi-step assistance: check stock, find relevant policy, propose replenishment and report exceptions. Single-answer chat is insufficient.

## Required learning mechanisms
- Teach difference between deterministic workflow, model-assisted tool selection and autonomous agent; structured outputs/schema validation, tool contracts, planner/executor or state-machine patterns, state/checkpoints, context versus durable memory, bounded loops, retries/timeouts, idempotency, error recovery, human approval and stop conditions.
- Teach MCP purpose and boundaries: client/host/server roles, initialization/capabilities, tools/resources/prompts, request/response and errors, local transport and authorized connection, schemas, least privilege and trust. Use actual local SDK interaction; do not equate MCP with intelligence, general access or an unrestricted agent.
- Visualize each step from request → decision → validated tool call → observed result → updated state → grounded response. Distinguish actual execution from modeled steps and do not claim to display hidden model reasoning. Demonstrate malicious retrieved/tool text, malformed arguments, tool failure, stale data, disallowed write and safe recovery. Keep approval gates for consequential actions.

## Targeted resources and stack
[Project-Based Learning](https://github.com/practical-tutorials/project-based-learning), [Awesome Python](https://github.com/vinta/awesome-python), official [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) and [MCP specification](https://modelcontextprotocol.io/), optional [LangGraph](https://github.com/langchain-ai/langgraph) after native Python workflow justification. Use local Python, synthetic read-only/mock tools, actual local MCP client/server, R11 local model or explicit deterministic planner baseline. Pin protocols/versions; no production accounts or external paid API.

## Cumulative deliverables
Build the intelligent commerce assistant using R11 retrieval and R08 inventory/data APIs, with at least one real local MCP round-trip, validated read-only tools, a bounded recoverable workflow and simulated/proposed writes requiring explicit approval. Produce tool schema, state diagram, tests, evaluation cases and audit log without secrets or private inputs. Include independent workflow and security/debug challenges.

## Round-specific evidence and handoff
Verify valid/invalid MCP/tool schema, actual protocol exchange, retries/idempotency, timeout/stop, duplicate calls, context limits, authorization and denial, injection resistance fixtures, no unsupported answer, and recovery after failed tool. Compare task success and groundedness using held-out synthetic cases; label deterministic versus model-based evidence. M4 closure includes all deep learning/LLM/RAG/agentic scope. R13 receives stable service/tool interfaces and event contracts.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
