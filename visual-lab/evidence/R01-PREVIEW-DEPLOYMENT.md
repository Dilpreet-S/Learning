# R01 isolated preview deployment — 2026-12-21

## Exact source and artifact
Source commit `b30e7603bb2614752a67ca14fcd7b24148ed884e`, path `visual-lab/releases/r01/index.html`; Git blob `0fe6b5346b8fcbb8feac9e8e418048c3a85bf6c9`. Local file: 123470 bytes; SHA-256 `2861b79feb1c9ac8a66c5a77c3a40349156219d94fda58c0e6c8cc8dc9fcd4cd`. Local git hash matched the remote blob. Direct-upload content retrieved from immutable source as base64 (164628 characters). Pages asset hash `2b05755c9fcb8985b485cb149d404e40`, calculated from base64 bytes plus html extension using the documented BLAKE3 convention; local implementation checked against known empty/abc vectors. Manifest maps /index.html to this asset.

## Deployment
- Existing Pages project: learning-classroom-preview; production branch main; automatic previews disabled.
- Direct upload on branch visual-lab-r01, with explicit source commit and no dirty flag; no project setting, production deployment, or billing change.
- Cloudflare deployment ID `13ac40db-1ca5-4367-b947-91478076db2b`; created 2026-12-21T18:57:30.63189Z.
- Immutable preview: https://13ac40db.learning-classroom-preview.pages.dev/
- Branch alias: https://visual-lab-r01.learning-classroom-preview.pages.dev/
- Cloudflare GET deployment: environment preview, deploy stage success at 18:57:31.835012Z, matching source commit. GET project after deployment: unchanged production ID `5dd4e1d9-d3f6-4f00-8a85-2989a3212141`, main, preview deployment setting none.
- One static asset; no paid resource or additional infrastructure created. Existing project had 16 deployments before upload; file within public free-tier limits. Account-wide billing/quota audit not completed.
- Actual public URL fetch attempted through web environment; both URLs inaccessible to that tool. Thus API deployment success is verified, but served-body equality/live browser interaction is not independently verified. Learner should open preview on desktop and phone and report behavior. Do not claim physical or hosted educational acceptance.
- Cloudflare documentation: https://developers.cloudflare.com/pages/configuration/api/ and https://developers.cloudflare.com/pages/get-started/direct-upload/.

## Exact-source checks
Local Chromium/Playwright page.set_content on the archived 123470-byte artifact, reduced motion:
- 262840 deterministic assertions passed: gate and full-adder truth combinations, signed decoding for widths 1–8, exhaustive ripple addition with both carry inputs, modular subtraction across widths 1–8, checkout boundary values, preservation of input memory, overflow and invalid-program errors.
- 1280, 390 and 320px widths: navigated all 15 steps and cross-chapter forward/back; no horizontal overflow in checked steps; executed default checkout and downloaded synthetic-checkout-r01.json; no observed page errors.
- File URL navigation blocked by browser environment (ERR_BLOCKED_BY_ADMINISTRATOR); reran using page.set_content. Not an actual offline reload or origin-local persistence test. Earlier targeted evidence for pacing, encoding, signed numbers and chapter shell remains in reference checkpoint/feedback.
- Full educational depth coverage, actual offline reload/storage migration, physical phone review, independent mastery and final explicit R01 acceptance remain pending. No R02 work started.

## Rollback and next action
Do not overwrite production. Original Lab 01 baseline remains archived and all previous R01 revisions are recoverable by source commit. If preview fails, record exact observed failure, fix on isolated R01 branch, repeat verification/deploy with a new immutable candidate and preserve prior preview evidence. Ask learner to review the live preview and confirm acceptance only after remaining required checks. No private learner information in Git.
