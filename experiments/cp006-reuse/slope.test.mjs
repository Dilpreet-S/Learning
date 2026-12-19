import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser=await chromium.launch();
try {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("http://127.0.0.1:8770/slope.html");
 await page.waitForFunction(()=>document.body.dataset.ready==="true");
 assert.deepEqual(await page.evaluate(()=>proof()),{a:[1,1],b:[2,4],slope:3});
 await page.locator("#h").fill("0.25");
 assert.deepEqual(await page.evaluate(()=>proof()),{a:[1,1],b:[1.25,1.5625],slope:2.25});
 await page.locator("#x").fill("-1");
 assert.deepEqual(await page.evaluate(()=>proof()),{a:[-1,1],b:[-0.75,0.5625],slope:-1.75});
 assert.match(await page.locator("#numbers").textContent(),/Tangent slope: -2.00/);
 await page.locator("#x").fill("2");await page.locator("#h").fill("2");
 assert.deepEqual(await page.evaluate(()=>proof()),{a:[2,4],b:[4,16],slope:6});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);
 await page.screenshot({path:"slope-mobile.png",fullPage:true});
 console.log("PASS: real JSXGraph geometry, negative and positive coordinates, native controls, numeric agreement and narrow viewport.");
} finally {await browser.close();}
