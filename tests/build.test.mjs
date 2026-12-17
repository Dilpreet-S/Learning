import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {writeFileSync,mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
const read=p=>readFileSync(new URL("../dist/"+p,import.meta.url),"utf8");
test("reproducible standalone and PWA build with valid embedded JavaScript",()=>{
 execFileSync(process.execPath,["scripts/build.mjs"]);
 const html=read("course_sandbox.html"),index=read("index.html"),sw=read("sw.js");
 assert.ok(html.includes('id="study"'));assert.ok(html.includes('id="baseline-file"'));assert.ok(!/<link\s+rel="manifest"/i.test(html));
 assert.ok(/<link\s+rel="manifest"/i.test(index));assert.ok(!/<script[^>]+src=|<link[^>]+stylesheet/i.test(html));
 assert.ok(!html.includes("/*INLINE_"));assert.ok(!html.includes("synthetic-test-passphrase"));
 assert.ok(!html.includes("<!--PWA_LINKS-->"));
 const tmp=mkdtempSync(join(tmpdir(),"learning-"));
 try{writeFileSync(join(tmp,"app.mjs"),html.match(/<script type="module">([\s\S]*?)<\/script>/)[1]);writeFileSync(join(tmp,"sw.js"),sw);for(const f of ["app.mjs","sw.js"])execFileSync(process.execPath,["--check",join(tmp,f)]);}finally{rmSync(tmp,{recursive:true,force:true});}
 const hash=()=>createHash("sha256").update(read("course_sandbox.html")+read("index.html")+read("sw.js")).digest("hex");
 const before=hash();execFileSync(process.execPath,["scripts/build.mjs"]);assert.equal(hash(),before);
});
