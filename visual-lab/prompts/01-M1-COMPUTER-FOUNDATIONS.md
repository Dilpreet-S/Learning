# R01 · M1 · Computer foundations

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
VLL-000; archived Lab 01, not an accepted R01 deployment. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The shopkeeper can count apples, but the machine must represent the count, remember it, calculate with it and follow a sequence of instructions.

## Required learning mechanisms
- Preserve all Lab 01 interactions and feedback fixes: quantity conservation during bundling, decimal/binary place values and why they double, bit width (including why widths need not be eight), carry, memory read/write, charge → sensed digital signal → bit pattern → interpretation. Add signed numbers/two's complement and overflow at appropriate depth; hexadecimal, character encoding and UTF-8 as bridges from bits to data; distinguish bits, bytes and units.
- Derive NOT, AND, OR, XOR and truth tables from input signals, Boolean reasoning and real need. Build half/full adders from gates; animate carry propagation for multi-bit addition, subtraction using a defined representation, and multiplication as repeated/shift-add intuition. Explain fixed-width results versus arbitrary-precision integers. Show how quantity and price lead to a checkout total; do not conflate decimal currency with floating-point representation.
- Show a toy machine with registers, memory addresses, data/control paths, arithmetic unit and program counter; fetch/decode/execute a small explicitly defined instruction set; trace a tiny addition/load/store sequence and the resulting display. Explain the machine's limitations, memory refresh at appropriate depth, and why a software interpreter is a different abstraction. Do not depict a toy simulation as real CPU execution.

## Targeted resources and stack
Use the archived Lab 01 source first; [Nand2Tetris Web IDE](https://github.com/nand2tetris/web-ide), [Bret Victor](https://worrydream.com/LearnableProgramming/), [PhET](https://phet.colorado.edu/), [3Blue1Brown](https://www.3blue1brown.com/) and the registry's visual learning decisions. Adapt pedagogy, not unreviewed assets. Native HTML/CSS/JS and SVG/Canvas; no Python runtime or heavy framework required.

## Cumulative deliverables
Produce a cumulative lab sequence with a tiny editable instruction program and a synthetic checkout calculation artifact (quantity, unit price in integer cents, total); preserve the original reference separately. Provide prediction, switch/carry/encoding experiments, wrong-bit and overflow feedback, and independent representation/arithmetic challenges.

## Round-specific evidence and handoff
Check every gate truth table and full-adder input combination; compare carry/signed/width results against arithmetic across boundary values; demonstrate write/read isolation and identical bits interpreted differently; verify a changed toy program's actual simulator state and final result. Inspect that signal paths and why/meaning are visible rather than metadata. Regression-test Lab 01. R02 receives the same quantity/price example, toy instruction model, encoding and numeric assumptions.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
