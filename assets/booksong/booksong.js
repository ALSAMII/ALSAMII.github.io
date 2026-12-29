/* ══════════════ THE SONG FOR A BOOK ══════════════
   Version 6 · last updated 2026-12-28 20:19 PST — a song with book: N (taken from a book, not inspired by one) also puts the Song pill on No. N
   Before: Version 5 · last updated 2026-12-24 18:25 PST — the Listening Room's Song pill drawn like the outlined Listen pill (css)
   Before: Version 4 · 2026-12-24 18:21 PST — the Listening Room: the Song pill after the Listen pill, which now carries the running time
   Before: Version 3 · 2026-12-24 18:15 PST — the Song pill also beside Listen on the Listening Room's book (.lst-info)
   Before: Version 2 · 2026-12-23 09:44 PST — the Song pill also beside Listen on About's Pick a door rows (.ab-row)
   Before: Version 1 · 2026-12-23 09:24 PST — new: a Song button on a book's page, for the books a song was written from
   Served as assets/booksong/booksong.js?v=6 — keep the two numbers equal.

   WHAT. On a book's page in the Library (the desktop card, .rec, and the
   phone sheet, .sheet) a "Song" button sits right after Listen, drawn like it,
   when a song in songs.js names that book in its `from` field (or `book`). Pressing
   it plays the song in the player bar at the foot of the page
   (#recDock) — the reader stays on the book; Songs does not open.
   Pressing it again pauses or resumes it.

   WHICH SONG. The first song in songs.js whose `from` is the book's
   number. Nothing to keep up by hand: a new song with `from: N` puts the
   button on No. N the next time the page loads.

   HOW. The Library redraws itself with innerHTML, so the button is put
   back by an observer after every redraw; the book's number is read off
   the Share button beside it (data-share). The click is caught on the
   way down, before the Library's own handlers see it, and handed to
   window.recordRoom.play() in script.js. */
(function () {
  "use strict";

  if (typeof SONGS === "undefined") return;
  var LIB = document.getElementById("royaLibrary");
  if (!LIB) return;

  var SONG_FOR = {};
  SONGS.forEach(function (s) {
    var n = s.from || s.book;   /* a song from a book (book:) gets the pill too */
    if (n && !SONG_FOR[n] && s.audio) SONG_FOR[n] = s;
  });
  if (!Object.keys(SONG_FOR).length) return;

  var NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"' +
    ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>';

  function songName(s) { return s.en ? s.en : s.title; }

  function paintStates() {
    var now = window.recordRoom && window.recordRoom.playing ? window.recordRoom.playing() : null;
    LIB.querySelectorAll(".bs-song").forEach(function (b) {
      b.classList.toggle("is-playing", b.dataset.song === now);
      b.setAttribute("aria-pressed", String(b.dataset.song === now));
    });
  }

  function apply() {
    LIB.querySelectorAll(".rec .bcard-acts, .sheet .sheet-acts").forEach(function (acts) {
      if (acts.querySelector(".bs-song")) return;
      var share = acts.querySelector("[data-share]");
      var s = share && SONG_FOR[Number(share.dataset.share)];
      if (!s) return;
      /* beside Listen, drawn as Listen is; after Read the story when the
         book has no narration */
      var anchor = acts.querySelector(".bcard-read.is-listen") ||
                   acts.querySelector(".bcard-reads .bcard-read") ||
                   acts.querySelector(".bcard-read");
      if (!anchor) return;
      var b = document.createElement("span");
      b.className = "bcard-read is-listen bs-song";
      b.setAttribute("role", "button");
      b.setAttribute("tabindex", "0");
      b.dataset.song = s.cat;
      b.title = "Play the song for this book: " + songName(s);
      b.setAttribute("aria-label", "Play the song for this book: " + songName(s));
      b.innerHTML = NOTE + " Song";
      anchor.after(b);
    });
    /* About · Pick a door: the same song as a pill beside the row's Listen
       pill (or, for a book with no narration, after its reading time) */
    LIB.querySelectorAll(".ab-row[data-rec]").forEach(function (row) {
      var time = row.querySelector(".ab-time");
      if (!time || time.querySelector(".bs-song")) return;
      var s = SONG_FOR[Number(row.dataset.rec)];
      if (!s) return;
      var lsn = time.querySelector(".ab-lsn");
      if (!lsn) {
        var rule = document.createElement("i");
        rule.className = "ab-lsn-rule";
        rule.setAttribute("aria-hidden", "true");
        time.appendChild(rule);
      }
      var p = document.createElement("i");
      p.className = "ab-lsn bs-song";
      p.setAttribute("role", "button");
      p.setAttribute("tabindex", "0");
      p.dataset.song = s.cat;
      p.title = "Play the song for this book: " + songName(s);
      p.setAttribute("aria-label", "Play the song for this book: " + songName(s));
      p.innerHTML = NOTE + "<b>Song</b>";
      if (lsn) lsn.after(p); else time.appendChild(p);
    });
    /* The Listening Room: the book on show gets a Song pill beside its
       Listen pill. The stage swaps books without redrawing this row, so a
       pill left from the previous book is taken off first. */
    LIB.querySelectorAll(".lst-info .lr-lsn").forEach(function (lsn) {
      var listen = lsn.querySelector(".lr-listen[data-listen]");
      var have = lsn.querySelector(".bs-song");
      var s = listen && SONG_FOR[Number(listen.dataset.listen)];
      if (have && (!s || have.dataset.song !== s.cat)) { have.remove(); have = null; }
      if (!s || have) return;
      var p = document.createElement("button");
      p.type = "button";
      p.className = "ab-lsn lr-song bs-song";
      p.dataset.song = s.cat;
      p.title = "Play the song for this book: " + songName(s);
      p.setAttribute("aria-label", "Play the song for this book: " + songName(s));
      p.innerHTML = NOTE + "<b>Song</b>";
      listen.after(p);
    });
    paintStates();
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    Promise.resolve().then(function () { queued = false; apply(); });
  }

  function press(e) {
    var b = e.target.closest && e.target.closest(".bs-song");
    if (!b || !LIB.contains(b)) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    if (window.recordRoom && window.recordRoom.play) window.recordRoom.play(b.dataset.song);
    setTimeout(paintStates, 60);
  }
  /* capture, on the Library's own root: ahead of its click handlers on the
     card, which would otherwise open or step the book */
  LIB.addEventListener("click", press, true);
  LIB.addEventListener("keydown", press, true);
  ["play", "pause", "ended"].forEach(function (t) {
    document.addEventListener(t, function () { setTimeout(paintStates, 0); }, true);
  });

  apply();
  new MutationObserver(schedule).observe(LIB, { childList: true, subtree: true });
})();
