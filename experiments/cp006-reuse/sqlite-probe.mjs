// Isolated compatibility check. Does not change the classroom's pinned sandbox.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {loadPyodide} from "pyodide";
import {CODING_CHALLENGES,challengeScript} from "../../src/learning-engine/challenges.mjs";
const indexURL=fileURLToPath(new URL("./node_modules/pyodide/",import.meta.url));
const lockBytes=await readFile(new URL("./node_modules/pyodide/pyodide-lock.json",import.meta.url));
assert.equal(createHash("sha256").update(lockBytes).digest("hex"),"3256ffc76388de0e37f4b34d42ab484268d1afc675179ff97b2a5bb14f84ccac");
const lock=JSON.parse(lockBytes);
assert.ok(lock.packages.sqlite3?.file_name&&lock.packages.sqlite3?.sha256);
console.log("Pinned SQLite package",JSON.stringify(lock.packages.sqlite3));
const packageBaseUrl="https://cdn.jsdelivr.net/pyodide/v0.29.3/full/";
const response=await fetch(new URL(lock.packages.sqlite3.file_name,packageBaseUrl));
assert.ok(response.ok,"SQLite package download: "+response.status);
const bytes=Buffer.from(await response.arrayBuffer());
assert.equal(createHash("sha256").update(bytes).digest("hex"),lock.packages.sqlite3.sha256);
console.log("Verified SQLite package bytes:",bytes.length);
const output=[];
const py=await loadPyodide({indexURL,packageBaseUrl,fullStdLib:false,stdout:s=>output.push(s)});
await py.loadPackage("sqlite3");
console.log("SQLite engine:",py.runPython("import sqlite3\nsqlite3.sqlite_version"));
for(const task of CODING_CHALLENGES.filter(t=>["ch41","ch42"].includes(t.id))){
 output.length=0;
 const script=challengeScript(task,task.solution);
 const ending="raise SystemExit(0 if passed == len(tests) else 1)\n";
 assert.ok(script.endsWith(ending));
 py.runPython(script.slice(0,-ending.length)+"assert passed == len(tests)\n");
 assert.match(output.join("\n"),new RegExp("Passed "+task.tests.length+"/"+task.tests.length+" visible tests"));
 console.log("PASS actual Pyodide SQLite:",task.id,task.title);
}
console.log("Node compatibility only; sandboxed browser/offline package handling remains unvalidated.");
