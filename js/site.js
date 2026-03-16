
// simple fade in only – no navigation override so browser back works
document.addEventListener("DOMContentLoaded", function () {
document.body.style.opacity = 0;
document.body.style.transition = "opacity 0.6s";
setTimeout(()=>{document.body.style.opacity=1},50);
});
