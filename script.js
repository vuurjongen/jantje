// Disable right-click and dragging of images
document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
