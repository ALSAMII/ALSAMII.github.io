/* ══════════════ ABOUT — "WHERE TO FIND THE STORIES" / "HOW THEY WORK" ══════════════
   Version 2 · last updated 2026-12-02 13:59 PST — the two parts set alike; new line under How the stories work; fuller captions under Door / Room / Key
   Before: Version 1 · 2026-12-02 12:38 PST — first version
   Served as assets/abhead/abhead.js?v=2 — keep the two numbers equal.

   The About page's "124 stories" note and the Door / Room / Key row,
   redrawn as two labelled parts (Option A, chosen 2026-12-02):

     WHERE TO FIND THE STORIES
     124 stories, most run an hour or two.   [ Library    | Listen        | Albums          ]
                                             [ Read all 124 | 35 read aloud | Songs from the stories ]
     ─────────────────────────────────────────────────────────────
     HOW THE STORIES WORK
     Every story is an escape. Each one has three parts:
       Door | Room | Key   (hover explanations kept; captions a little fuller:
                            How they got out of their own head · What waits
                            for them on the other side · The one thing that opened the door)

   WHY THIS IS A SEPARATE FILE
   The note comes from library/roya-library.js (generated) and its links
   are added by script.js's aboutLinks(). This leaves both alone: it adds
   a new block before the note, marks the note so the stylesheet hides it,
   and adds a heading before .ab-terms. Delete this file's two lines in
   index.html and the page is as it was.

   The numbers are counted, never typed: books from BOOKS (or the
   library's own count in the note), narrated books from STORIES, albums
   from ALBUMS — so they stay right as books and records are added.
   Library and Listen are buttons with data-view, which the Library's own
   click handler already serves; Songs opens the record room the same way
   script.js's link does. */
(function () {
  "use strict";
  var IC = {
    library:   '<path d="M3 5.5c3-1.3 6-1.1 9 .9 3-2 6-2.2 9-.9v13c-3-1.3-6-1.1-9 .9-3-2-6-2.2-9-.9z"/><path d="M12 6.4v13"/>',
    listening: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
    songs:     '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'
  };
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function btn(view, label, note) {
    var b = el("button", "abh-go");
    b.type = "button";
    b.dataset.view = view;
    b.innerHTML = '<svg class="abh-ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[view] + "</svg>";
    var t = el("span", "abh-txt");
    t.append(el("span", "abh-lab", label), el("span", "abh-note", note));
    b.append(t);
    b.setAttribute("aria-label", label + " \u2014 " + note);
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

    var box = el("div", "abh");
    var find = el("div", "abh-find");
    var who = el("div", "abh-who");
    who.append(el("span", "abh-over", "Where to find the stories"));
    var line = el("p", "abh-line");
    line.append(el("b", "abh-num", String(books)), el("span", "abh-expl", "stories, most run an hour or two."));
    who.append(line);
    var seg = el("div", "abh-seg");
    seg.append(btn("library", "Library", "Read all " + books),
               btn("listening", "Listen", narrated + " read aloud"));
    if (albums) {
      var s = btn("songs", "Albums", "Songs from the stories");
      s.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        if (window.recordRoom) window.recordRoom.open();
      });
      seg.append(s);
    }
    find.append(who, seg);
    box.append(find);
    note.parentNode.insertBefore(box, note);
    note.classList.add("abh-done");

    var terms = root.querySelector(".ab-terms");
    if (terms && !(terms.previousElementSibling && terms.previousElementSibling.classList.contains("abh-how"))) {
      var how = el("div", "abh-how");
      var hl = el("p", "abh-line");
      hl.append(el("span", "abh-expl", "Every story is an escape. Each one has three parts:"));
      how.append(el("span", "abh-over", "How the stories work"), hl);
      terms.parentNode.insertBefore(how, terms);
      terms.classList.add("abh-terms");
    }
    /* each caption a little fuller, so a new reader can follow without
       hovering: "How they got out" -> "How they got out of their own head" */
    var CAP = { Door: "How they got out of their own head",
                Room: "What waits for them on the other side",
                Key:  "The one thing that opened the door" };
    if (terms) {
      var ts = terms.querySelectorAll(".ab-term");
      for (var i = 0; i < ts.length; i++) {
        var nm = ts[i].querySelector(".ab-t"), d = ts[i].querySelector(".ab-d");
        var k = nm && nm.firstChild ? (nm.firstChild.nodeValue || "").trim() : "";
        if (d && CAP[k] && d.textContent !== CAP[k]) d.textContent = CAP[k];
      }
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
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
