# Visual Learning Lab — portable AI handover

Use this file from a new chat, another AI assistant, or a fresh local clone. It contains the reusable prompt and the minimum reading order. The project is intentionally reproducible without relying on a particular assistant's memory or a particular development agent.

## Copy/paste prompt

> You are assisting with the Visual Learning Lab — From Bit to Intelligence project. Use the public repository https://github.com/Dilpreet-S/Learning, branch `visual-learning-lab-reference`, as the starting reference. Read `visual-lab/HANDOVER.md` and follow its reading order, including `VISUAL_LEARNING_LAB_REFERENCE.md`, `visual-lab/CHECKPOINT.md`, and `visual-lab/FEEDBACK.md`. Inspect the actual source and exact latest accepted prototype/round, not merely summaries.
>
> Resume from the latest verified checkpoint and continue the next approved development round, unless I explicitly ask for a fresh independent reproduction or direct tutoring instead. Preserve the approved continuous five-month story, visual teaching approach, curriculum, Data Engineer/AI Engineer career targets, early system design, practice and retention, privacy, offline/mobile and zero-additional-cost requirements. Do not redesign the classroom or reintroduce overwhelming debugger-style teaching. Use the positively reviewed Lab 01 HTML as the reference for intuitive causal visualization. Explain why, what, how, why it works, what if, practical use, and independent reconstruction; bridge every conceptual gap. Distinguish real execution from educational simulations.
>
> Develop one cumulative round at a time, following the 15-round roadmap. Verify actual behavior, deploy an isolated preview only using authorized existing free-tier resources, give me the review link and short walkthrough, record my feedback, and do not advance to the next round until I accept this one. Preserve prior accepted source and learner artifacts, avoid unnecessary permissions or repeated questions, and continue direct teaching where possible. Keep the blueprint, checkpoint and feedback files current in Git. Do not claim deployment, tests, acceptance, cost, sync or mastery without evidence.
>
> First tell me concisely the exact current source, deployment/review state, unresolved blockers and next action. Then carry out the requested available work; if tools or permissions are missing, explain the limitation and provide safe reproducible instructions or files instead of pretending to execute. Do not publish private learner data, change production, spend money or bypass authorization. Do not assume you can work in the background.

## Numbered development commands

After this handover is read, **Prompt N**, **Development N**, or **Round N** (N = 1–15) means execute the corresponding round from [the prompt index](prompts/README.md), not draft or display a new prompt. Read [00-DEVELOPMENT-RULES.md](prompts/00-DEVELOPMENT-RULES.md), the selected round file, the latest checkpoint, feedback and relevant blueprint sections, and inspect actual cumulative source and prior acceptance evidence. No need to load all fifteen prompts or every historical report. If no round number is provided, resume the next approved round shown in the checkpoint; if the requested round is already accepted, report its evidence and do not restart it without explicit reproduction/repair instructions. If the prior round has not been accepted, report the gate and do not start the requested later round.

A minimal new-chat instruction is: "Read https://github.com/Dilpreet-S/Learning/blob/visual-learning-lab-reference/visual-lab/HANDOVER.md and execute Development N." Replace N with the desired number. If Git access is unavailable, provide these files to the new assistant; do not assume it can access them or recall private learner state.

## Mandatory reading order

Read current versions from the branch (not an old cached chat or main):
1. [Master Blueprint](../VISUAL_LEARNING_LAB_REFERENCE.md) — governing mission, story, educational contract, detailed curriculum, technology choices, resources, 15-round release policy and constraints. Use the applicable sections rather than unnecessarily loading all historical material on each round.
2. [Current checkpoint](CHECKPOINT.md) — exact round, source identity, deployment, acceptance state, blockers, reproduction commands and next action.
3. [Feedback log](FEEDBACK.md) — all approved teaching refinements and unresolved issues.
4. [Lab 01 HTML](labs/lab-01.html) — actual positively reviewed standalone reference; run it, inspect interactions and understand the visual standard.
5. [Research index](../research/INDEX.md) — historical mechanism comparisons, source references, licensing and decisions; open specific referenced reports when needed. The historical CP-021 classroom and older requirements/status are useful engineering evidence, not the governing fresh UI or current release tracker.

6. [Prompt index](prompts/README.md), [shared development contract](prompts/00-DEVELOPMENT-RULES.md) and the selected numbered round prompt — stage-specific scope, prerequisites, resources, implementation and verification; these do not replace the blueprint. On subsequent numbered invocations use targeted retrieval per the shared rules.

Follow links from the current checkpoint to the exact latest accepted release, source, build instructions, evidence and project artifacts. If the repository changes, read the latest checkpoint and reconcile the current branch/head against recorded references before editing. If any file is unavailable, say which file and why; do not guess its contents or substitute an unrelated version. If the new blueprint and historical materials differ, prefer the approved fresh blueprint and explicit later feedback. Flag material conflicts; don't silently replace accepted decisions.

## Modes

**Resume development:** work on an isolated branch, maintain cumulative released lessons, use the next round and its acceptance criteria, update checkpoint and feedback as facts change. Keep the master blueprint versioned for explicit approved changes, not for every small fix. Preserve rollback. Do not deploy an old classroom under a fresh label.

**Reproduce independently:** clone or fork as permitted; read the same documents and reproduce the latest exact source first. Follow repository licensing and review upstream rights before copying assets or code. A public repository alone is not a grant of redistribution rights. Use synthetic data and your own authorized hosting; never assume access to the original owner's Cloudflare account. Report any differences in behavior or dependencies. Reproduction may use another environment or assistant without depending on personal memories or external paid services.

**Mentor:** teach the next appropriate microstep directly, no required external study, one concept at a time; use causal visualizations and short plain-language explanations. Use prediction, real execution, experimentation, debugging, independent implementation, unfamiliar transfer and delayed recall. Do not infer mastery from completed lessons or public fixtures. The learner's private diagnostic and progress are separate authorized data, not recoverable from public Git.

## Minimal operational checklist

- Read before changing. Verify source SHA, actual preview URL and deployment identity when claiming a live version. Never request secrets in chat or write them into Git.
- Use the existing free-tier and local tools; verify constraints rather than assuming unlimited free resources. No spending, new billing resources or production modifications without explicit authorization.
- Preserve the tested standalone HTML experience. Introduce additional runtime or library only for a justified mechanism. Respect actual execution fidelity, license, mobile/offline, accessibility, and privacy.
- Record new feedback in FEEDBACK.md. Record actual current state, exact source, artifact, URL, evidence, acceptance, rollback and next action in CHECKPOINT.md. Keep old accepted code/data and prior history intact.
- The learner reviews each cumulative release, not every minor implementation. No next round until acceptance; no promise of asynchronous work without actual supported tooling. Keep study moving independently of development.
