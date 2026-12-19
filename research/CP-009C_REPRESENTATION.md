# CP-009C — seeing the number and text conventions

## Change
The M1 lesson already let the learner flip bits, run Python and choose text presets. Keep that working teaching path. The signed model now places the unsigned sum next to the signed sum for the **same** four-bit pattern. Only the leftmost weight changes: an on bit contributes +8 in one model and −8 in the other. This is not the memory layout of Python integers.

For text, the lesson shows a Unicode code point separately from its one to four UTF-8 bytes. The editable experiment takes a single Unicode scalar, rejects multiple code points instead of silently taking the first, and distinguishes a code point from a visible symbol made of several code points. This demo does not normalize text or count grapheme clusters. Under the optional explanation, the learner can reconstruct the code point by joining the payload bits, ignoring start and continuation marker bits.

## Source and scope
[UTF-8 standard, section 3](https://www.rfc-editor.org/rfc/rfc3629#section-3) specifies marker layouts. The diagram uses browser TextEncoder rather than a second codec; actual Python independently computes the result. Custom input is not persisted with course progress. No change to the runtime boundary, lesson IDs, dependencies, or deployment.

## How to review
- Numbers, text and representation → Characters are not always one byte. Compare `A`, `é`, `₹` and `🙂`. Predict a byte count, expand the marker/value bits, and run the same sample in Python. The output lists the assigned code point, Python string length, encoded byte length, then the actual bytes in hex.
- A signed value needs a convention. Predict what happens when the most significant bit flips in 1111. Explain why the displayed unsigned value changes by −8 but the signed value changes by +8.

The native suite compares all four UTF-8 lengths and boundary scalars to actual Python, including the boundaries around surrogate code points. The classroom browser regression checks two-, three-, and four-byte examples, rejects a multicodepoint input, checks real Python output, tests the signed calculation and covers the narrow viewport. Physical Android, independent educational review, security/licensing clearance and approval remain separate release gates.
