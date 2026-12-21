# R11 · M4 · Transformers and RAG

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R10 deep learning and sequence-model experiments, R08 curated enterprise data. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The business must answer product, inventory and operational questions using language and its own trustworthy documentation.

## Required learning mechanisms
- Teach tokens versus characters/words, tokenization and vocabulary, embeddings and similarity, positional information, Q/K/V projections, dot-product scores/scaling, softmax, causal masking, attention and multi-head intuition, residuals/normalization and feed-forward blocks, next-token training versus autoregressive inference, context limits and decoding (temperature/top-k/top-p). Derive small numeric examples from M2 linear algebra and R09/R10 neural fundamentals.
- Visualize token IDs → embeddings → attention scores/weights → contextual vectors → logits/probability → generated token, with editable small inputs. Distinguish an explanatory miniature transformer from actual model output; attention weights alone are not explanations of intent or correctness.
- Teach retrieval before generation: document preparation, chunking, metadata, sparse BM25, dense embeddings/cosine, vector indexing, hybrid retrieval, reranking, context assembly, grounded answers/citations, no-answer behavior, freshness, leakage and retrieval/generation evaluation. Show how changing chunk size, query and top-k affects evidence. Explain prompt injection and treat retrieved text as untrusted data.

## Targeted resources and stack
[Transformer Explainer](https://github.com/poloclub/transformer-explainer), [Karpathy Zero to Hero](https://github.com/karpathy/nn-zero-to-hero), [3Blue1Brown](https://www.3blue1brown.com/), official [Hugging Face Transformers](https://huggingface.co/docs/transformers/) docs. Local miniature NumPy/PyTorch model; optional license-cleared small model via Transformers or llama.cpp if feasible. Use simple exact retrieval first, FAISS or pgvector only if justified. No paid APIs or compulsory external model inference.

## Cumulative deliverables
Extend the enterprise assistant using actual versioned synthetic product/policy/warehouse documents derived from R08 data. Implement a runnable retrieval and grounded-answer baseline; where local generative inference is available demonstrate it and document exact model, weights/license and limits. Where not, use an explicitly labeled deterministic baseline, not a fake LLM. Version the corpus, chunk IDs, indexes, evaluation cases and tool/data interfaces for R12.

## Round-specific evidence and handoff
Verify hand-computed attention/softmax/mask and embedding similarity against actual code with tolerances; check tokenization and local inference if included. Test known-answer retrieval, irrelevant queries, no-answer cases, duplicate chunks, stale/conflicting documents, citation support, retrieval ranking and prompt-injection handling. Record baseline versus changed configuration, latency/footprint and actual model limits. R12 receives reproducible RAG interface, corpus and evaluation fixtures.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
