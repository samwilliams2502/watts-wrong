// Sell page backdrop: pan slowly down the photo as the page scrolls,
// so more of the workbench shows than a fixed crop would allow.
(function () {
  var main = document.getElementById("main");
  var img = document.querySelector(".page-bg img");
  if (!main || !img) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var START = 5;  // % down the photo at the top of the page
  var END = 45;   // % down the photo at the bottom of the page (stops before the sandpaper)
  var ticking = false;

  function update() {
    ticking = false;
    var rect = main.getBoundingClientRect();
    var travel = rect.height - window.innerHeight;
    var progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
    img.style.objectPosition = "center " + (START + (END - START) * progress).toFixed(1) + "%";
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
