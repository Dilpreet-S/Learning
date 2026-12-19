import assert from "node:assert/strict";

// The runtime first checks the cache asynchronously. A disabled Prepare button
// during that check does not mean Python has been prepared.
export async function ensureLocalPythonReady(page){
 const status=page.locator("#local-python-status");
 const settled=()=>page.waitForFunction(()=>{
  const text=document.getElementById("local-python-status")?.textContent??"";
  return text.startsWith("Python ready")||text.startsWith("One-time online preparation required")||text.startsWith("Preparation failed");
 },{},{timeout:30000});
 await settled();
 const initial=await status.textContent();
 if(initial.startsWith("One-time online preparation required")){
  await page.getByRole("button",{name:"Prepare local Python",exact:true}).click();
  await page.waitForFunction(()=>{
   const text=document.getElementById("local-python-status")?.textContent??"";
   return text.startsWith("Python ready")||text.startsWith("Preparation failed");
  },{},{timeout:90000});
 }
 const result=await status.textContent();
 assert.ok(result.startsWith("Python ready"),"Python preparation did not succeed: "+result);
}
