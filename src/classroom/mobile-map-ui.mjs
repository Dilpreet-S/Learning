// Presentation-only helpers. No lesson, data, runtime, sync, or assessment
// behavior is changed. A phone reader should see the lesson, not a tall map.
let mobileMapReturnToBrowse=false;
function mobileMapBeforeEntry({restoreBrowse=false}={}){
 if(!matchMedia("(max-width: 760px)").matches)return;
 const side=$("sprint-sidebar"),toggle=$("sprint-map-toggle");if(!side||!toggle)return;
 mobileMapReturnToBrowse=!!restoreBrowse&&(!side.hidden||mobileMapReturnToBrowse);
 side.hidden=true;toggle.setAttribute("aria-expanded","false");
}
function mobileMapViewChanged(view){
 if(view!=="today"||!mobileMapReturnToBrowse)return;
 mobileMapReturnToBrowse=false;
 if(!matchMedia("(max-width: 760px)").matches||document.body.classList.contains("sprint-focus-active"))return;
 const side=$("sprint-sidebar"),toggle=$("sprint-map-toggle");if(!side||!toggle)return;
 side.hidden=false;toggle.setAttribute("aria-expanded","true");
}
function m1PlaceNearVisual(frame,controls,canvas){
 // Preserve one contiguous scene and the same controls. On a phone the
 // learner sees the actual model before reaching its adjacent controls.
 if(matchMedia("(max-width: 500px)").matches)canvas.after(controls);
 else frame.insertBefore(controls,canvas);
}
