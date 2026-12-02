/* ══════════════════ THE BOOK CARD — "READING ROOM" ══════════════════
   Version 4 · last updated 2026-12-01 18:58 PST — the number reads "Nº 119"
   Served as assets/reccard/reccard.js?v=4 — keep the two numbers equal.
   Before: Version 3 — phone: the number moves in front of the title
   Before: Version 2 · 2026-12-01 18:45 PST (round Close and enlarge); Version 1 · 18:35 PST

   The book's record (desktop: .rec, the window; phone: .sheet) in the
   Reading Room style chosen on 2026-12-01: the site's black, a deep-gold
   "Read the story" button, quiet outlined Listen / PDF / Share, the three
   dials as small cards with dots, and Door / Room / Key beneath.

   THE HEADER IS NOT TOUCHED. The desktop line ("119 · Title · words ·
   time") with Close, and the phone's pinned top (No., Close, cover pair,
   title, meta), stay exactly as they were.

   WHY THIS IS A SEPARATE FILE
   library/roya-library.js draws the record and is generated. Like
   assets/libbar/ and assets/lrstage/, this rearranges what it draws from
   outside; delete this file's two lines in index.html and the old record
   comes back. It MOVES the library's own elements (the action buttons, the
   dials) — it never copies them — so every click still runs through
   roya-library.js exactly as before.

   WHAT IT DOES, ON EVERY DRAW
   desktop: the actions move from under the cover to just under the
            synopsis; the dials move out to a full-width row under both
            columns.
   phone:   the actions move up to just under the synopsis.
   both:    "Read story" becomes "Read the story" with an open-book icon;
            Close becomes a round button with a fine cross (the word stays
            for screen readers); the enlarge button on the cover gets an
            outward-arrows icon.
   phone:   (v3) the number moves from the top-left corner to just in front
            of the title; Close floats over the cover's top-right corner,
            which lets the cover run larger.
   Idempotent: running it twice changes nothing. */
(function () {
  "use strict";
  var BOOK = '<svg class="rc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5c3-1.2 6-1 9 1 3-2 6-2.2 9-1v13c-3-1.2-6-1-9 1-3-2-6-2.2-9-1z"/><path d="M12 6.5v13"/></svg>';

  var CROSS = '<svg class="rc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4l-6.5 6.5"/><path d="M10 20H4v-6"/><path d="M4 20l6.5-6.5"/></svg>';

  function chrome(scope) {
    var x = scope.querySelectorAll(".rec-x, .sheet-x");
    for (var i = 0; i < x.length; i++) {
      if (x[i].getAttribute("data-rc") === "1") continue;
      x[i].innerHTML = CROSS + '<span class="rc-sr">Close</span>';
      x[i].setAttribute("aria-label", "Close");
      x[i].setAttribute("data-rc", "1");
    }
    var z = scope.querySelectorAll(".rec-pair .bcard-zoom, .sheet-pair .bcard-zoom");
    for (var j = 0; j < z.length; j++) {
      if (z[j].getAttribute("data-rc") === "1") continue;
      z[j].innerHTML = EXPAND;
      z[j].setAttribute("data-rc", "1");
    }
  }

  function label(scope) {
    var r = scope.querySelectorAll(".bcard-read[data-read]");
    for (var i = 0; i < r.length; i++) {
      if (r[i].getAttribute("data-rc") === "1") continue;
      r[i].innerHTML = BOOK + "<span>Read the story</span>";
      r[i].setAttribute("data-rc", "1");
    }
  }

  function apply() {
    var root = document.getElementById("royaLibrary");
    if (!root) return;

    var rec = root.querySelector(".rec");
    if (rec) {
      rec.classList.add("rc");
      var text = rec.querySelector(".rec-text"), syn = rec.querySelector(".rec-syn");
      var acts = rec.querySelector(".rec-side .bcard-acts");
      if (text && syn && acts) syn.insertAdjacentElement("afterend", acts);
      var cols = rec.querySelector(".rec-cols"), dials = rec.querySelector(".rec-text .dials");
      if (cols && dials) cols.insertAdjacentElement("afterend", dials);
      label(rec);
      chrome(rec);
    }

    var sh = root.querySelector(".sheet");
    if (sh) {
      sh.classList.add("rc");
      var ssyn = sh.querySelector(".sheet-scroll > .syn"), sacts = sh.querySelector(".sheet-acts");
      if (ssyn && sacts && ssyn.nextElementSibling !== sacts) ssyn.insertAdjacentElement("afterend", sacts);
      label(sh);
      chrome(sh);
      var h3 = sh.querySelector(".sheet-fixed h3"), no = sh.querySelector(".sheet-top b");
      if (h3 && no && !h3.querySelector(".rc-no")) {
        var n = document.createElement("span");
        n.className = "rc-no";
        n.textContent = no.textContent.trim().replace(/^No\.\s*/, "N\u00BA\u00A0");
        h3.insertBefore(n, h3.firstChild);
      }
    }
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; apply(); });
  }

  function start() {
    var root = document.getElementById("royaLibrary");
    if (!root) return;
    apply();
    new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
