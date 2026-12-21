# R09 · M3 · ML and neural foundations

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R08 multi-store platform plus R07 calculus/optimization. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
Management wants to forecast demand and understand patterns, not merely report historical transactions.

## Required learning mechanisms
- Teach problem formulation, features/labels, train/validation/test, baselines, leakage (especially time ordering), scaling, regression, classification, clustering, loss, metrics (MAE/RMSE and suitable classification/cluster measures), regularization, generalization and uncertainty. Explain assumptions, limitations and data quality; evaluate on representative synthetic splits, not only training fit.
- Derive linear regression and gradient descent from R07; show residuals and fitting. Introduce neurons, weights, bias, activation and why nonlinearity matters (composition of linear maps remains linear), computation graphs, forward pass, chain-rule backpropagation, scalar autodiff and bridge to tensor operations. Implement small mechanisms by hand before library abstractions.
- Interactive loss surfaces, data/feature changes, train/test divergence, activation plots and gradient propagation; expose actual math/numeric values and actual training results with adjustable parameters. Teach what a model can and cannot learn.

## Targeted resources and stack
[3Blue1Brown](https://www.3blue1brown.com/), [Karpathy Zero to Hero](https://github.com/karpathy/nn-zero-to-hero), [Micrograd](https://github.com/karpathy/micrograd), [TensorFlow Playground](https://github.com/tensorflow/playground), [Khan Academy](https://www.khanacademy.org/), [JSXGraph](https://github.com/jsxgraph/jsxgraph). Use NumPy/scikit-learn with CPU-sized local data; optional pinned PyTorch scalar/tensor bridge. Original derivations and simulations must be distinguished from actual training.

## Cumulative deliverables
Build a reproducible baseline and demand forecast using R08 curated sales, including feature lineage, time-based split, metrics, model/version metadata, error analysis and a tiny independently implementable neural/autodiff example. Include editable experiments and practice on unrelated datasets; store synthetic artifacts only.

## Round-specific evidence and handoff
Verify manual prediction/loss/gradient values against library results with tolerances, gradient checks, deterministic seeded experiments, split/leakage guards, baseline comparison, held-out metrics and failure/overfit examples. No invented accuracy claims. M3 closure requires complete advanced algorithms, data platform, system-design and ML scope; R10 receives data, model/evaluation contracts and gradient implementation.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
