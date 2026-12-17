# Visual-first learning: source review and adoption decisions (2026-12-17)

Purpose: replace passive text-box traces with manipulable visual models that run on a phone offline. Review covered public repository READMEs and project documentation; it was not a full upstream code/security audit. We adopted design principles, not copied source/assets or embedded external services.

| Reference | Public license evidence | Adopt | Avoid |
|---|---|---|---|
| [Chip3](https://github.com/zenoamaro/chip3) | MIT in repo | Reversible inspectable CPU/memory phases, clear active instruction | Full architecture complexity in the first lesson |
| [CircuitVerse](https://github.com/CircuitVerse/CircuitVerse) | MIT repository LICENSE | Bit switches and visible state changes | Full circuit editor before prerequisites |
| [Nand2Tetris Web IDE](https://github.com/nand2tetris/web-ide) / [course license](https://www.nand2tetris.org/license) | Course site specifies CC BY-NC-SA 3.0; upstream package rights require separate checks | Build mental model from hardware to software, separate layers | Reusing course text, assets, solutions or bundling the full IDE |
| [Python Tutor](https://pythontutor.com/articles/python-visualizer.html) / [futurecoder](https://github.com/alexmojaki/futurecoder) | Free visualizer and open-source course; check exact upstream code license before importing | Current line, forward/back stepping, state + output, debugging in context | Server execution or large runtime dependency for these simple stops |
| [Algorithm Visualizer](https://github.com/algorithm-visualizer/algorithm-visualizer) | MIT repository LICENSE | State-driven animation, active operation, eventually data structure tracers | Full React/server stack for current single-page offline classroom |
| [Awesome Explorable Explanations](https://github.com/blob42/awesome-explorables) | Curated reference list, linked projects have individual terms | Change input, observe causal result, try counterexample | Treating curated links as a blanket reuse license |

## First three worlds
1. Computation: change two batches of tokens, select total or average, follow animated dataflow into rule and output. Goal chooses computation.
2. Execution: live editable digit inputs update source, active Python statement, expression evaluation and accumulated printed output. Optional toy CPU illustrates separate fetch/decode/execute phases, accumulator, program counter and RAM; no claim one Python statement maps to one hardware instruction.
3. Representation: compare integers and text with illustrative unsigned-byte / ASCII digit encodings; switch individual bits and inspect place value. Convert text then add. Python objects are not represented by these toy byte diagrams.

All UI and model code are original and standalone, use native SVG/DOM, no third-party assets or runtime requests. Input range 0–9 intentionally keeps the first model simple. The toy CPU uses invented instructions, not x86/ARM/RISC-V or actual CPU timing. Existing private events and draft identifiers remain unchanged; new visual controls are device-local draft state. For future lessons: references/calls/loops/arrays require state diagrams, not prose arranged into boxes; provide interactive inputs and reversible steps, preserve keyboard and reduced-motion behavior. Evaluate fuller runtimes or reusable permissively licensed components independently before bundling.

## Release gate
Correctness of all digit combinations, byte weights, CPU steps; desktop/mobile interactions and previous/next, reset, offline and sync regression. Human visual acceptance remains necessary.
