# R10 · M4 · Deep learning

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R09 neural/autodiff foundations, forecast pipeline and evaluation contract. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The business needs to recognize products in images and learn temporal patterns that simple models may miss.

## Required learning mechanisms
- Teach tensors, shapes, axes, broadcasting, matrix products and computational graphs; MLP, activations (ReLU/sigmoid/tanh and purpose), forward/backward pass, loss, optimizer, batches/epochs, initialization, regularization, learning rates, training/validation and gradient behavior. Bridge manual scalar gradients to tensor autodiff and PyTorch, not just framework calls.
- Derive convolution from sliding filters, multiply/sum, feature maps, stride/padding, pooling and receptive field; teach CNN only after necessary math and image representation. Show local edits to pixels/filters and changing feature maps. Introduce sequence models and temporal dependence, recurrence/unrolling and why long-range dependencies motivate attention; include simple sequence/forecast comparison.
- Distinguish actual model execution/training from illustrative diagrams, quantify parameter counts, latency and memory at appropriate scale. Keep models and datasets small, synthetic or license-cleared, no GPU required.

## Targeted resources and stack
[Karpathy Zero to Hero](https://github.com/karpathy/nn-zero-to-hero), [Micrograd](https://github.com/karpathy/micrograd), [CNN Explainer](https://github.com/poloclub/cnn-explainer), [TensorFlow Playground](https://github.com/tensorflow/playground), [3Blue1Brown](https://www.3blue1brown.com/), official [PyTorch](https://pytorch.org/) docs. Use actual local CPU PyTorch and NumPy; browser causal simulations/recorded verified traces or tiny executable numeric examples, labeled explicitly. Do not require browser PyTorch or huge downloads.

## Cumulative deliverables
Add a tiny product-image recognition model and sequence experiment to the continuing enterprise project; version synthetic fixtures, model, train/evaluate scripts, output contracts, metrics and reproducible instructions. Show editable tensor and CNN experiments, prediction/failure diagnosis, independent implementation and model interpretation.

## Round-specific evidence and handoff
Verify tensor shapes/broadcast, hand-computed forward/convolution/gradient examples against actual framework outputs; train tiny model with fixed seeds, evaluate held-out data, compare baseline and overfitting/error cases. Record actual hardware and runtime. R11 receives token/sequence motivation, model/evaluation metadata and product data, not unverified performance promises.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.
