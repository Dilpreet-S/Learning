// Local-only optional SQLite module. Never enable network inside the runner.
import {readFile,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const filename="sqlite3-1.0.0-cp313-cp313-pyodide_2025_0_wasm32.whl",digest="aab7214b987a3803fca283a8221e4b9d3274abc05d0cf506ea1a2ae7e09e3bf0";
const lockBytes=await readFile(new URL("../offline-python/runtime/pyodide-lock.json",import.meta.url));
if(createHash("sha256").update(lockBytes).digest("hex")!=="3256ffc76388de0e37f4b34d42ab484268d1afc675179ff97b2a5bb14f84ccac")throw Error("Unexpected runtime lock");
const pkg=JSON.parse(lockBytes).packages.sqlite3;
if(pkg.file_name!==filename||pkg.sha256!==digest||pkg.depends.length)throw Error("Unexpected SQLite package");
const response=await fetch("https://cdn.jsdelivr.net/pyodide/v0.29.3/full/"+filename,{redirect:"error"});
if(!response.ok)throw Error("SQLite download: "+response.status);
const bytes=Buffer.from(await response.arrayBuffer());
if(bytes.length!==566301||createHash("sha256").update(bytes).digest("hex")!==digest)throw Error("SQLite integrity mismatch");
await writeFile(new URL("../offline-python/runtime/"+filename,import.meta.url),bytes);
console.log("Verified optional SQLite wheel",bytes.length,digest);
