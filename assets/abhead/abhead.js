/* ══════════════ ABOUT — "THE STORIES" PANEL ══════════════
   Version 6 · last updated 2026-12-02 21:40 PST — desktop: the three ways in as one bronze band
   Before: Version 5 · 19:40 PST — the top line as one centred sentence:
   "124 stories, each an escape in three parts" (the last words in italics)
   Served as assets/abhead/abhead.js?v=6 — keep the two numbers equal.
   Before: Version 4 · 16:34 PST — no "The stories" heading; one line
   Before: Version 3 · 16:14 PST — the panel; Version 2 · 13:59 PST — two labelled parts; Version 1 · 12:38 PST

   The About page's "124 stories" note and the Door / Room / Key row,
   redrawn as one section:

     ┌──────┬──────────────────────────────────────────────────────┐
     │ 124  │ Most run an hour or two. Each one is an escape in     │
     │stories│ three parts:                                          │
     │      │   Door · Room · Key   (with captions and hover notes) │
     │      │   (Library  Read all 124) (Listen  35 read aloud)     │
     │      │   (Albums  Songs from the stories)                    │
     └──────┴──────────────────────────────────────────────────────┘

   The panel's look is one of four treatments, picked by data-v on .abp
   (see abhead.css). VARIANT below is the one the site uses — 2, Candle glow,
   chosen 2026-12-02; a page opened with ?abp=1 … ?abp=4 shows another, for
   previewing only.

   WHY THIS IS A SEPARATE FILE
   The note comes from library/roya-library.js (generated) and its links
   from script.js's aboutLinks(). This leaves both alone: it adds the panel
   before the note, marks the note so the stylesheet hides it, and MOVES the
   library's own Door / Room / Key row into the panel (the same element, so
   its hover explanations keep working). Delete this file's two lines in
   index.html and the page is as it was.

   The numbers are counted, never typed: books from the note's own count (or
   STORIES), narrated books from STORIES, albums from ALBUMS. Library and
   Listen are buttons with data-view, served by the Library's own click
   handler; Albums opens the record room the way script.js's link does. */
(function () {
  "use strict";
  var VARIANT = "2";
  try {
    var q = /[?&]abp=([1-4])\b/.exec(location.search);
    if (q) VARIANT = q[1];
  } catch (e) {}

  var IC = {
    library:   '<path d="M3 5.5c3-1.3 6-1.1 9 .9 3-2 6-2.2 9-.9v13c-3-1.3-6-1.1-9 .9-3-2-6-2.2-9-.9z"/><path d="M12 6.4v13"/>',
    listening: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
    songs:     '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'
  };
  /* each caption a little fuller, so a new reader can follow without hovering */
  var CAP = { Door: "How they got out of their own head",
              Room: "What waits for them on the other side",
              Key:  "The one thing that opened the door" };

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function btn(view, label, note) {
    var b = el("button", "abp-go");
    b.type = "button";
    b.dataset.view = view;
    b.innerHTML = '<svg class="abp-ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[view] + "</svg>";
    var t = el("span", "abp-txt");
    t.append(el("span", "abp-lab", label), el("span", "abp-note", note));
    b.append(t);
    b.setAttribute("aria-label", label + " — " + note);
    return b;
  }
  function apply() {
    var root = document.getElementById("royaLibrary");
    if (!root) return;
    var note = root.querySelector(".ab-note:not(.ab-note--long)");
    if (!note || note.classList.contains("abh-done")) return;

    var countEl = note.querySelector(".ab-count");
    var books = countEl ? parseInt(countEl.textContent, 10) :
                (typeof STORIES !== "undefined" ? STORIES.length : 0);
    var narrated = typeof STORIES !== "undefined"
      ? STORIES.filter(function (s) { return s.audio; }).length : 0;
    var albums = typeof ALBUMS !== "undefined" ? ALBUMS.length : 0;

    var box = el("section", "abp");
    box.dataset.v = VARIANT;
    /* desktop spacing: 2, centred columns (chosen 2026-12-02);
       ?abs=1 or 3 previews the other two */
    box.dataset.s = "2";
    /* desktop buttons: 1, one bronze band (chosen 2026-12-02); ?abw=2 or 3
       previews the other two */
    box.dataset.w = "1";
    try { var bw = /[?&]abw=([1-3])\b/.exec(location.search); if (bw) box.dataset.w = bw[1]; } catch (e) {}
    try { var sp = /[?&]abs=([1-3])\b/.exec(location.search); if (sp) box.dataset.s = sp[1]; } catch (e) {}
    var panel = el("div", "abp-panel");
    var side = el("div", "abp-side");
    /* one centred sentence: "124 stories, each an escape in three parts" */
    var run = el("span", "abp-run", "stories, ");
    run.append(el("em", "abp-run-em", "each an escape in three parts"));
    side.append(el("b", "abp-num", String(books)), run);
    var main = el("div", "abp-main");

    var terms = root.querySelector(".ab-terms");
    if (terms) {
      terms.classList.add("abp-terms");
      var ts = terms.querySelectorAll(".ab-term");
      for (var i = 0; i < ts.length; i++) {
        var nm = ts[i].querySelector(".ab-t"), d = ts[i].querySelector(".ab-d");
        var k = nm && nm.firstChild ? (nm.firstChild.nodeValue || "").trim() : "";
        if (d && CAP[k]) d.textContent = CAP[k];
      }
      main.append(terms);
    }

    var ways = el("div", "abp-ways");
    ways.append(btn("library", "Library", "Read all " + books),
                btn("listening", "Listen", narrated + " read aloud"));
    if (albums) {
      var s = btn("songs", "Albums", "Songs from the stories");
      s.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        if (window.recordRoom) window.recordRoom.open();
      });
      ways.append(s);
    }
    main.append(ways);
    panel.append(side, main);
    box.append(panel);
    note.parentNode.insertBefore(box, note);
    note.classList.add("abh-done");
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
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
