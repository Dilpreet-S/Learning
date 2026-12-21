# Visual Learning Lab — current checkpoint

**Updated:** 2026-12-21  
**Scope:** Fresh Visual Learning Lab, From Bit to Intelligence.  
**Reference branch:** `visual-learning-lab-reference`  
**Governing requirements:** [Master Blueprint](../VISUAL_LEARNING_LAB_REFERENCE.md)  
**Resume or reproduce:** [HANDOVER.md](HANDOVER.md)  
**Educational feedback:** [FEEDBACK.md](FEEDBACK.md)  
**Numbered round commands:** [prompt index](prompts/README.md) and [shared contract](prompts/00-DEVELOPMENT-RULES.md)

This is the canonical current-state record for the fresh project, not the historical CP-021 classroom. Update it before ending a development session and after each preview, feedback decision, acceptance, or rollback. Keep historical evidence in Git; never invent completion.

## Current release state

| Field | Verified or recorded state |
|---|---|
| Current checkpoint | VLL-000 — reference prototype archived; ready for M1/R01 |
| Roadmap | 5 months, 3 cumulative development rounds each |
| Accepted/deployed rounds | 0 of 15 |
| Next development round | M1 / R01 — number representation, binary arithmetic, logic gates, CPU and memory; execute [Prompt 01](prompts/01-M1-COMPUTER-FOUNDATIONS.md) |
| Current accepted teaching reference | Lab 01, positively reviewed locally; not an accepted cumulative R01 release |
| Current source | [labs/lab-01.html](labs/lab-01.html) |
| Exact prototype commit | `4eb4150c034efd41de23c5e67600113824f5ac70` |
| Exact prototype Git blob | `3823c8cd2c89ea50ab5e0b9ec60d67cd839050ad` |
| Prototype SHA-256 (raw bytes) | `2e9d1e660c03acc006a983dd220a1d879b17a82a8923a9e434d84b941039f985` |
| Fresh preview URL / deployment ID | None yet |
| Fresh accepted production URL / deployment ID | None yet |
| Deployment target | Existing Cloudflare Pages free-tier infrastructure; isolated fresh preview, verify configuration and quotas first |
| Previous classroom | CP-021 and prior history preserved; its preview/production are NOT fresh lab deployments |
| Technical evidence | Prior browser checks reported at desktop and mobile viewport sizes. Exact archived source matches local reference bytes. This checkpoint did not rerun those browser tests. |
| Educational evidence | Positive learner feedback on revised explanations and charge-to-binary/software-meaning interaction; details in feedback log |
| Still unverified | Fresh hosted deployment, physical mobile use, accessibility beyond prototype checks, real Python/SQL, encrypted sync, independent mastery, delayed retention |
| Cost | Documentation and source commits only; no new services provisioned; actual account billing not independently audited |

## Reproduce the current reference locally

```sh
git clone --branch visual-learning-lab-reference https://github.com/Dilpreet-S/Learning.git
cd Learning
git rev-parse HEAD
```

Open `visual-lab/labs/lab-01.html` in a browser. It is a self-contained HTML artifact with no required external assets. To use a local HTTP origin, run `python -m http.server 8766 --bind 127.0.0.1 --directory visual-lab` and open `http://127.0.0.1:8766/labs/lab-01.html`. The file itself is the reproducible visual standard; no build/install is required for it. Local storage is browser/origin dependent and currently plaintext; do not treat it as encrypted or cross-device synchronized. Use synthetic data and separate browser test profiles. Check the recorded SHA-256 with `sha256sum` or PowerShell `Get-FileHash -Algorithm SHA256` when exact reproduction matters.

## Round tracker

| Round | Month | Status | Source/review/deployment evidence |
|---|---|---|---|
| R01 | M1 | Next; reference prototype exists | Lab 01 archived above; no round deployment |
| R02 | M1 | Planned | — |
| R03 | M1 | Planned | — |
| R04 | M2 | Planned | — |
| R05 | M2 | Planned | — |
| R06 | M2 | Planned | — |
| R07 | M3 | Planned | — |
| R08 | M3 | Planned | — |
| R09 | M3 | Planned | — |
| R10 | M4 | Planned | — |
| R11 | M4 | Planned | — |
| R12 | M4 | Planned | — |
| R13 | M5 | Planned | — |
| R14 | M5 | Planned | — |
| R15 | M5 | Planned | — |

## Next actions

1. Start from the exact Lab 01 artifact and master blueprint, keeping the positively reviewed mechanisms and design. Work on a dedicated fresh development branch, not the old classroom or production.
2. Implement R01 as a connected story: remembered apple quantities → binary carries and arithmetic → gates and half/full adders → conceptual CPU/register/memory instruction flow → the checkout's need to calculate a total. Explain every bridge, include meaningful experiments, mistakes, and independent recall; don't introduce unrelated complexity or real-Python claims before actual runtime integration.
3. Verify rendered desktop and mobile layouts, actual input changes, arithmetic/logic correctness, step controls, reduced-motion/keyboard behavior, feedback and regression of Lab 01. Use existing free-tier resources only; document exact source and build output. Keep accepted learner work intact.
4. Publish an isolated cumulative R01 preview when authorized and technically possible. Record immutable source commit, artifact/build ID and checksum, verified URL, deployment ID/date, configuration and cost constraints, test evidence, known limitations and rollback pointer. Provide a concise personal review guide.
5. Record learner feedback and fix blocking educational issues; only advance to R02 after explicit acceptance of the round. Studying and mentoring can continue while development is being reviewed.

## Required checkpoint fields for every future round

Record the date, round and month; exact branch and source commit; scope implemented versus planned; runnable local reproduction commands and version-pinned dependencies; build/manifest identity; preview/accepted URLs and actual deployment identifiers; latest verified live checks; privacy and cost constraints; technical/educational/physical/offline test evidence; open blockers and feedback IDs; learner acceptance decision and date; previous accepted rollback source/artifact; data migration and recovery notes; next unblocked action.

State transitions: planned → implementing → technical validation → preview deployed → learner review → fixes/review → accepted/versioned. A blocker may keep a round in its current state. An accepted engineering release does not imply mastery of its curriculum. A live preview is not necessarily production. Preserve prior entries and immutable source references; never silently advance, weaken the blueprint, or confuse these states.

## History

- VLL-000, 2026-12-21: Master Blueprint v2.0 consolidated after the Lab 01 prototype feedback. Reference HTML archived byte-for-byte. Fifteen-round governance introduced; fresh preview and accepted release still absent.

- VLL-000 operational refinement, 2026-12-21: shared development contract and all fifteen individual round prompts added. Numbered commands now resolve through HANDOVER.md and prompts/README.md. No learning implementation, deployment, review or acceptance state advanced. R01 is still the next development round.
