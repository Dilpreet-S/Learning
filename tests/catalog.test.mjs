import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateCatalog} from "../src/learning-engine/core.mjs";
const modules=JSON.parse(readFileSync(new URL("../curriculum/catalog.json",import.meta.url),"utf8"));
test("catalog has valid unique IDs and an acyclic dependency graph",()=>assert.equal(validateCatalog(modules),true));
test("catalog covers all four milestones",()=>{for(const month of [5,12,16,24])assert.ok(modules.some(m=>m.milestone===month));});
test("unimplemented modules are not represented as tested",()=>assert.ok(modules.every(m=>m.coverage==="planned")));
