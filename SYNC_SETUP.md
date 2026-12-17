# Private sync v1 — staged activation

User-authorized optional single-owner synchronization. Public Git contains only source and synthetic fixtures. The private vault stores AES-256-GCM ciphertext, revision and a SHA-256 verifier of a separate HKDF-derived random bearer. No plaintext learning records, recovery codes or bearer tokens in Git or server storage. The browser generates a 256-bit recovery code; keep it in a password manager. Only the verifier may be given to the administrator for initial provisioning.

## Behavior
- Save locally first; opt-in pairing on each device; queue sync after practice, notes, diagnostic or backup merges. Reconnect, focus, reopen and periodic visible-page retry trigger pulls and pushes. No guarantee when the browser/app is closed.
- Pull/decrypt, validate, union immutable event IDs, reject conflicting content, then compare-and-swap encrypted snapshot by revision. Retry on concurrent writes. Never replace local state on network failure. Sync status indicates last successful revision or pending/error.
- Remembering a recovery code is optional and stores it locally without additional encryption. Use a private window on a borrowed computer, do not remember code, verify sync then close every private window. Forgetting code alone does not erase local records. Browser origin code is trusted; client encryption cannot protect against a malicious future deployment or a compromised device.
- Snapshot plaintext limit 1,000,000 bytes (below D1's 2 MB row limit after base64). Local schema limit remains 5 MB; oversized sync fails visibly and encrypted file export remains available. Future chunking needed for larger histories.
- Recovery code loss makes ciphertext unrecoverable. No public enrollment or server-side password reset. Keep separate encrypted backups; cloud sync is not immutable backup or independent version history. Rotation/revocation, remote deletion, multi-user accounts and security audit are not implemented.

## Activation
1. Confirm Workers Free account plan; D1 and Pages Functions have free quotas (https://developers.cloudflare.com/d1/platform/pricing/ and https://developers.cloudflare.com/pages/functions/pricing/). No paid subscription changes. Existing static classroom remains live until this gate.
2. Dedicated private D1 database prepared; no owner record and no learner data. Provision one row in learning_sync_v1 using only the user's SHA-256 verifier (64 lowercase hex), parameter-bound. Never accept actual recovery code. Do not overwrite a provisioned row.
3. Bind LEARNING_SYNC_DB to production Pages Functions only; do not bind previews. Keep _routes.json limited to /api/sync. Manual deploy after CI. Verify unauthorized requests fail and no-store headers. Test real device sync with synthetic record or explicit user action, never retrieve personal content into Git or logs.
4. User updates installed PWA, pairs phone and computer with same private code, verifies revision, saves offline, reconnects and checks second device. Keep manual backup flow.
