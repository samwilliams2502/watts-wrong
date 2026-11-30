// Loads the Tally form embed on the Sell page. Kept in its own file (not inline) so the
// Content Security Policy can block any inline script that wasn't put there by us.
(function () {
  var d = document, w = "https://tally.so/widgets/embed.js";
  var v = function () {
    if (typeof Tally !== "undefined") Tally.loadEmbeds();
    else d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach(function (e) { e.src = e.dataset.tallySrc; });
  };
  if (typeof Tally !== "undefined") v();
  else if (d.querySelector('script[src="' + w + '"]') == null) {
    var s = d.createElement("script"); s.src = w; s.onload = v; s.onerror = v; d.body.appendChild(s);
  }
})();
