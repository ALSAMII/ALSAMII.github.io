/* ══════════════════ THE SECTION MENU — "ICON TILES" ══════════════════
   Version 2 · last updated 2026-12-23 06:07 PST — the icons go in as soon as this file runs, not at DOMContentLoaded, so the menu no longer grows under the reader after the Library appears
   Before: Version 1 · 2026-12-02 04:24 PST — first version
   Served as assets/navicons/navicons.js?v=2 — keep the two numbers equal.

   The five-section menu (About, Library, Listen, Songs, Notes) in the
   Icon Tiles style chosen on 2026-12-02: a small line drawing with each
   section, the open section marked by a soft gold tile instead of an
   underline. Words and captions are unchanged.

   WHY THIS IS A SEPARATE FILE
   library/roya-library.js draws both menus (desktop nav.dnav, phone
   nav.mob-nav) and is generated; script.js adds the Songs button. This
   only ADDS an icon to each button they draw — it never replaces or
   moves them — so every click still runs through their own code. Delete
   this file's two lines in index.html and the old menu comes back.
   Idempotent: a button that already has its icon is left alone.

   ICONS: About an open door, Library a book, Listen headphones, Songs a
   music note, Notes a pen. Keyed on each button's data-view. */
(function () {
  "use strict";
  var P = {
    about:     '<path d="M6 21V4h10v17"/><path d="M4 21h16"/><path d="M16 4l3 1.6V21"/><path d="M13 12.5h.01"/>',
    library:   '<path d="M3 5.5c3-1.3 6-1.1 9 .9 3-2 6-2.2 9-.9v13c-3-1.3-6-1.1-9 .9-3-2-6-2.2-9-.9z"/><path d="M12 6.4v13"/>',
    listening: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
    songs:     '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    notes:     '<path d="M15.5 4.5l4 4L9 19l-5 1 1-5z"/><path d="M13 7l4 4"/>'
  };
  function apply() {
    var root = document.getElementById("royaLibrary");
    if (!root) return;
    var bs = root.querySelectorAll("nav.dnav button[data-view], nav.mob-nav button[data-view]");
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], d = P[b.getAttribute("data-view")];
      if (!d || b.querySelector("svg.ni")) continue;
      b.insertAdjacentHTML("afterbegin",
        '<svg class="ni" viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>");
      b.closest("nav").classList.add("ni-on");
    }
  }
  var tick = 0;
  function schedule() {
    if (tick) return;
    tick = requestAnimationFrame(function () { tick = 0; apply(); });
  }
  function start() {
    apply();
    var root = document.getElementById("royaLibrary");
    if (root) new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
  }
  /* Straight away when the Library is already on the page (this file is
     loaded just after library/roya-library.js), so the icons are in the
     nav before the Library is first shown and the nav doesn't grow under
     the reader. Waiting for DOMContentLoaded made it grow a moment later. */
  if (document.getElementById("royaLibrary") || document.readyState !== "loading") start();
  else document.addEventListener("DOMContentLoaded", start);
})();
