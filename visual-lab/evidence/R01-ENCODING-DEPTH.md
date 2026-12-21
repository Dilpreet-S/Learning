# R01 — encoding and progressive depth refinement (VFB-012)
Date: 2026-12-21. Local review candidate, not hosted deployment or acceptance.

## Motivation and changes
Learner identified the encoding screen as confusing: the information existed, but the motivation, history, meaning, derivation and reasons for choosing hexadecimal, Unicode and UTF-8 over alternatives were missing. The learner explicitly requested this depth throughout the program, with "Go a little deeper" as the optional explanatory layer.

The encoding chapter now presents four connected interactive substeps:
1. Shared code: an actual eight-bit pattern for 65, an agreed ASCII interpretation and a deliberately incompatible invented mapping to show why standards matter.
2. Hexadecimal: change each of eight bits, split into two groups of four, derive 16 possible digits and positional arithmetic; compare decimal and octal in deeper notes.
3. Unicode identifiers: select or enter a label; show individual code points in decimal and hexadecimal, explain U+ notation, ASCII compatibility and why a character identifier is distinct from storage and glyph rendering.
4. UTF-8: actual browser TextEncoder and TextDecoder, prefix versus payload bits for the first scalar value, whole-label bytes, correct and malformed decoding example, and calculated byte-size comparisons with UTF-16 and UTF-32 (excluding BOM). UTF-16/32 comparison is not actual encoding execution.

Expanded the optional depth sections for all nine calculation chapters, including motivation, mechanisms/derivation, alternatives/trade-offs and applications; retained the six earlier Lab 01 scenes and signed-number and playback refinements. Corrected an explanatory typo in instruction count (seven, not six). No new dependencies or external runtime services.

## Reference material
Original explanatory copy, not imported third-party course content. Consulted these standards/explanations for technical correctness:
- Unicode Consortium, Technical Introduction: https://unicode.org/standard/principles.html
- Unicode Consortium, UTF FAQ: https://www.unicode.org/faq/utf_bom.html
- IETF RFC 3629: https://www.rfc-editor.org/info/rfc3629/
- University of Virginia/University of Vermont teaching references not adopted as runtime; base-16 mapping verified using the derivation 2^4 = 16 and reference https://web.stanford.edu/class/cs107a/notes/integer-bases
No third-party code/assets copied. Browser-native encoding; diagrams and explanatory text authored for this lab.

## Exact artifact
Commit `515a247a9ed1f180af3df3ed67738e4f7ef626a2`, branch `visual-lab-r01`, file `visual-lab/releases/r01/index.html`, blob `232974a0cc9bede155050c1e5a51f9cd9efc58cd`, SHA-256 `e6ff4e709428c1005da41f3886ca4607309d465aeb7cf554130e45d32c74ab57`, 122684 bytes. Remote update returned identical Git blob to locally tested file.

## Targeted tests actually executed
Node syntax check for both embedded scripts; local Chromium via Playwright page.set_content, reduced motion, viewports 1280×900, 390×844, 320×720. At each size:
- Sender/receiver mismatch and restoration.
- Hex derivation 65, FF for 255, bit toggle to FE, AD for 173; open deeper note.
- Unicode identifiers and actual UTF-8 bytes/payload reconstruction: A U+0041 (41); é U+00E9 (C3 A9); ਕ U+0A15 (E0 A8 95); 🍎 U+1F34E (F0 9F 8D 8E).
- Combined label Aéਕ🍎 yields 10 bytes, invalid E9 replaced and C3 A9 decoded correctly.
- Nine calculation chapters navigate with four depth subsections, CPU remains 3-second default with manual stepping; return to original Lab 01.
- No page horizontal overflow, uncaught page errors or observed network requests.
- Inspected rendered 390px hex and UTF-8 full-page screenshots.

This targeted pass is not a new exhaustive arithmetic regression, actual browser navigation/offline reload, physical-device check, accessibility audit, learner acceptance or retention proof. Core HTML remains self-contained. Full R01 coverage audit and hosted preview remain outstanding. Previous source remains recoverable.
