# sql.js browser engine candidate — acquired 2026-12-21

Official upstream repository: https://github.com/sql-js/sql.js
Official gh-pages distribution pinned at 3067bdf1a0e292d5ad2bf2835358a5379fe878b4; deployment commit message identifies source revision 848ebd0a420191143abb45feba5cae2f8043d96a. Upstream package.json declares version 1.17.0 and MIT license. Original LICENSE and AUTHORS retained. Source and distribution are accessible at the exact upstream revisions; no unpinned CDN runtime. Review any additional transitive notices before distribution.

The five files were retrieved using GitHub base64 content and archived as exact binary-safe Git blobs; each newly created blob SHA matches the original upstream blob. No modification to vendor files.
```json
[
  {
    "path": "sql-wasm.js",
    "upstream_path": "dist/sql-wasm.js",
    "git_blob": "55a9fb8b422b5fb666d571c095295b797706a1ef",
    "bytes": 63692
  },
  {
    "path": "sql-wasm.wasm",
    "upstream_path": "dist/sql-wasm.wasm",
    "git_blob": "8563cbb6a0cdff3d4f448a562141921c0bdb3a55",
    "bytes": 688280
  },
  {
    "path": "LICENSE",
    "upstream_path": "LICENSE",
    "git_blob": "d5c3c98341738da8ae57423fd52e7d4b9dd9ba4c",
    "bytes": 2199
  },
  {
    "path": "AUTHORS",
    "upstream_path": "AUTHORS",
    "git_blob": "58de7763d8fc048d3c064f774fe33bda4e0ac216",
    "bytes": 133
  },
  {
    "path": "upstream-package.json",
    "upstream_path": "package.json",
    "git_blob": "6102033c012d07157066c4614ae2b74f6e6da0e3",
    "bytes": 1852
  }
]
```

Local environment cannot resolve npm or raw.githubusercontent.com; this acquisition used the authorized repository connection. Acquisition resolves the missing-file blocker but does not prove initialization, SQLite version, isolation, query behavior, persistence, mobile or offline readiness. Before deploying: execute the pinned engine, verify against native SQLite fixtures, review redistribution notices and implement bounded worker, query/transaction labs, database export/import, and tests as required by VFB-015. Existing R03 index and deployed preview are unchanged. No new billed services.
