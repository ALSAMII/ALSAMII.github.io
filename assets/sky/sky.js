/* ============================================================
   Version 2 · last updated 2026-12-25 17:20 PST — the tabs get a dark ground while they stick
   Before: Version 1 · last updated 2026-12-25 12:35 PST — the sky: tells the page
   which section is open, so sky.css can give it its stage of the
   night-to-daylight palette.
     html[data-sky]       about | library | listening | songs | notes,
                          from the tab marked aria-current
     html[data-sky-read]  "listen" while a book is being read aloud
                          (Listen here pressed, or the reader's recording
                          started); cleared when the reader closes
   Served as assets/sky/sky.js?v=2
   ============================================================ */
(function () {
  "use strict";
  var HTML = document.documentElement;
  var ROOT = document.getElementById("royaLibrary");
  if (!ROOT) return;

  function mark() {
    var b = ROOT.querySelector('.dnav [aria-current="true"], .mob-nav [aria-current="true"]');
    var v = b ? b.getAttribute("data-view") : "library";
    if (HTML.dataset.sky !== v) HTML.dataset.sky = v;
    if (ROOT.dataset.sky !== v) ROOT.dataset.sky = v;
  }
  new MutationObserver(mark).observe(ROOT, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] });
  mark();

  function listen(on) {
    if (on) HTML.dataset.skyRead = "listen";
    else delete HTML.dataset.skyRead;
  }
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest && e.target.closest("[data-listenplay]");
    if (t) listen(true);
  }, true);
  document.addEventListener("play", function (e) {
    if (e.target && e.target.closest && e.target.closest("#reader")) listen(true);
  }, true);
  /* the tabs stick to the top of the page as it scrolls; while they are
     stuck they get their own dark ground (sky.css nav.is-stuck), so the
     covers sliding under them do not show through */
  function stuck() {
    var navs = ROOT.querySelectorAll("nav.dnav");
    for (var i = 0; i < navs.length; i++) {
      var n = navs[i], on = n.getBoundingClientRect().top <= 0.5 && ROOT.scrollTop > 4;
      if (n.classList.contains("is-stuck") !== on) n.classList.toggle("is-stuck", on);
    }
  }
  ROOT.addEventListener("scroll", stuck, { passive: true });
  stuck();

  var reader = document.getElementById("reader");
  if (reader) {
    new MutationObserver(function () {
      /* the reader can drop "show" for a moment while it opens: only a
         reader that stays shut ends the read-aloud hour */
      if (!reader.classList.contains("show")) setTimeout(function () {
        if (!reader.classList.contains("show")) listen(false);
      }, 600);
    }).observe(reader, { attributes: true, attributeFilter: ["class"] });
  }
}());
