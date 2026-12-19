// Local comparison only. No private learner state is passed to the renderer.
function reuseCarryMedia(root){
 const details=sprintEl("details",undefined,"vw-deeper");
 details.append(sprintEl("summary","Watch: why 0011 becomes 0100"));
 sprintText(details,"Predict the next four bits before watching. This original Manim clip explains one example; use the interactive counter above for other values.");
 const video=document.createElement("video");video.controls=true;video.preload="none";video.playsInline=true;video.style.cssText="width:100%;max-width:100%;border-radius:10px;display:block";
 video.setAttribute("aria-label","Binary carry animation");video.src="./reuse/binary-carry.mp4";
 const status=sprintEl("p","","muted");status.setAttribute("role","status");video.onerror=()=>{status.textContent="Clip unavailable. Use the interactive counter and explanation.";};
 details.append(video,status);
 sprintText(details,"Text equivalent: 0011 is two plus one. Adding one makes a pair of ones; carry into the twos position. Two groups of two form four, so carry again. The result is 0100 (four).");
 root.append(details);
}
function reuseSlopeLab(root){
 const p=sprintPanel(root,"Explore the slope before gradients");
 sprintText(p,"A squared error is a curve. Before changing model weights, explore how the slope of y = x² varies with position. This is a mathematical precursor, not actual model training.");
 const slot=sprintEl("div"),button=sprintButton("Open interactive slope experiment",()=>{
  if(slot.childElementCount){slot.replaceChildren();button.textContent="Open interactive slope experiment";return;}
  const iframe=document.createElement("iframe");iframe.title="Interactive slope and tangent experiment";iframe.setAttribute("sandbox","allow-scripts");iframe.referrerPolicy="no-referrer";iframe.src="./reuse/slope.html";iframe.style.cssText="width:100%;height:760px;border:0;border-radius:10px;display:block";slot.append(iframe);button.textContent="Close interactive slope experiment";
 });p.append(button,slot);
 const fallback=sprintEl("details");fallback.append(sprintEl("summary","Numeric equivalent (also available offline)"));sprintText(fallback,"At x=1, y=1. At x=2, y=4, so rise/run=(4−1)/(2−1)=3. At x=1.25, y=1.5625, so rise/run=2.25. As the gap approaches zero, the slope approaches 2. More generally ((x+h)²−x²)/h=2x+h for nonzero h, and the limit is 2x.");p.append(fallback);
}
