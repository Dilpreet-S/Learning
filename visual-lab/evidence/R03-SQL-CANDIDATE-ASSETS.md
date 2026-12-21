# R03 SQL candidate asset manifest (not deployed)

Exact source: `065be25a57f00e5244d7952411257182c21657cf`. Original seven pinned Python/runtime-notice assets and unchanged icon/manifest inherited from previous verified deployment. New content hashes use BLAKE3 of base64 bytes plus extension, validated against empty/abc vectors and old R03 index key. Browser SQL runtime WASM verified in CI: SHA-256 `6918fd54c1192011b85af0365a819411285bb5579b9ae6a7308778a1750a2765`, engine SQLite 3.54.1. This manifest is not release clearance.

```json
{
  "/index.html": {
    "key": "9ce47afdbadc5df272598e84923b888b",
    "git_blob": "ecba8f33599474158ed387b38524d40c1a20425b",
    "bytes": 273124
  },
  "/sw.js": {
    "key": "af9e0279c57443f38af1c5f1c7ee8a77",
    "git_blob": "1e49c94706defac32f079a2975f4d2f807adee36",
    "bytes": 1959
  },
  "/manifest.webmanifest": {
    "key": "7b3059556bfa59c7ec023236d4afeabb",
    "bytes": 266,
    "sha256": "29ab40802b81e238f658df0dfd3e623c6533c2b830c57f0e7f8af7eb3e020fc1",
    "git_blob": "87a9724302a7a769f562e447d3f822eacf342ac9"
  },
  "/icon.svg": {
    "key": "7b5923665d5658f50f87496b55ad8a07",
    "bytes": 432,
    "sha256": "a1059296f9cba663509fe7f600c95ed2523beb8dd7c044c155cbcfe2f17767cc",
    "git_blob": "471f1099fa6c3bf0a476d6b98f3c3f0b0a3aa9a6"
  },
  "/runtime-notices.txt": {
    "key": "f0cefd35c489463499b5f9cc9a0b3dc8",
    "bytes": 137911,
    "sha256": "27ba917df485705a18078c36f4fccd15f8b4bd809b86b4e15b293c7234f2acdf",
    "git_blob": "81624e95cb04c97a0b9a5d5d2afcd8942cd52d6e"
  },
  "/runtime-source-recipe.zip": {
    "key": "c68e2130230d341b1328d1082f175a75",
    "bytes": 36481,
    "sha256": "ff0928badd4d2d7039d5802300361dc8921a273d4f10a788b13b0e9736d0d716",
    "git_blob": "856a3ed63803a468c5ceac448eee2b3d674df325"
  },
  "/runtime/pyodide-lock.json": {
    "key": "743221a1b1b795ee00665bc7082823d7",
    "bytes": 9441,
    "sha256": "5440ab14136ea768c1758469938cacf294c33899b51893903301edb67185e46c",
    "git_blob": "b9852537caec065452dfe762a35c13d0883c75fe"
  },
  "/runtime/pyodide.asm.js": {
    "key": "a7b4ac32c24a5fa74c42329eb48b3199",
    "bytes": 1058205,
    "sha256": "0b9c7c7c39dda56936c87debd73984bead542396cc8456dfc316b1a1aac89d26",
    "git_blob": "062540dfc8ad535fdcd67b60de4ec9085cfa91e5"
  },
  "/runtime/pyodide.asm.wasm": {
    "key": "34009a4e04b1901cd6e81d91c2f4c456",
    "bytes": 8718629,
    "sha256": "b2ddd8fc9c944933ceb2483edd5d525347a6bd577a08312cd2feb261063a98c2",
    "git_blob": "bb3198baeda3921ef233e5f59e6104a925a27d6e"
  },
  "/runtime/pyodide.js": {
    "key": "08e333a55783ce594e5769604034033c",
    "bytes": 18597,
    "sha256": "e077e7f79dab9b53db5b7ad846c157cd67fb8f95ef756fa87d56871b1ccdf632",
    "git_blob": "f1d2a929f3076cf63611d8b368dad31d4a51b815"
  },
  "/runtime/python_stdlib.zip": {
    "key": "23b65e7825164f011f4026b698b40896",
    "bytes": 2463028,
    "sha256": "4c6190542bad6bee00ff54c5fc376a94a13e2fd37ddc001011e0b1b7f1904b50",
    "git_blob": "100ebfef48d174cf0ec85a04859f71a82d562e8c"
  },
  "/sql-core.js": {
    "key": "30d3b729756b748794cc0bce8088da6d",
    "git_blob": "5fb00accd08cfcd4d626b08702dc9573d31c0d87",
    "bytes": 7389
  },
  "/sql-worker.js": {
    "key": "0a80b0402e28ce62cc7956ec2900330f",
    "git_blob": "f97a73a24b1b8e26347b2f128e39318d15c02769",
    "bytes": 545
  },
  "/sql-lab.js": {
    "key": "0e4845b97999eb6fd7d0df8127af76b3",
    "git_blob": "8d8ed1b75112531c331d468151bb2c779760dad6",
    "bytes": 11475
  },
  "/vendor/sqljs/sql-wasm.js": {
    "key": "89afadd77e299a983303434ecb6aef9a",
    "git_blob": "55a9fb8b422b5fb666d571c095295b797706a1ef",
    "bytes": 63692
  },
  "/vendor/sqljs/sql-wasm.wasm": {
    "key": "2e6c1e487040ab770cbb8e6880dd79db",
    "git_blob": "8563cbb6a0cdff3d4f448a562141921c0bdb3a55",
    "bytes": 688280
  },
  "/vendor/sqljs/LICENSE": {
    "key": "17964f35b2bedb800c7753c650d5b4e2",
    "git_blob": "d5c3c98341738da8ae57423fd52e7d4b9dd9ba4c",
    "bytes": 2199
  },
  "/vendor/sqljs/AUTHORS": {
    "key": "700b0bc95635549548205881ea650459",
    "git_blob": "58de7763d8fc048d3c064f774fe33bda4e0ac216",
    "bytes": 133
  },
  "/vendor/sqljs/PROVENANCE.md": {
    "key": "db074ef5006af3c3d8a16006f24a3c6d",
    "git_blob": "54c71c7d970afdf20abb3c3c897a84de5f908e55",
    "bytes": 2137
  }
}
```
