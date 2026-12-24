/* ══════════════ BOOK MARKS: PERSIAN TITLES AND ADULT BOOKS ══════════════
   Version 9 · last updated 2026-12-24 13:14 PST — no 18+ mark or Persian title inside a book's own text in the reader (No. 130's poem showed "18+" after "the slave of the moon")
   Before: Version 8 · 2026-12-24 12:58 PST — READ_V 5 → 6: No. 130's reader text gains Rumi's ghazal after the author's note, and its read-along follows the author's reading of it
   Before: Version 7 · 2026-12-24 10:04 PST — READ_V 4 → 5: the read-alongs of Nos. 126 to 130 replaced (the author's openings)
   Before: Version 6 · 2026-12-23 22:40 PST
   Before: Version 5 · 2026-12-15 19:35 PST — a book's Japanese title (ja:, No. 127's 入れ墨) set like the Persian
   Before: Version 4 · 2026-12-11 17:44 PST — READ_V 2 → 3: No. 126's reader text and read-along replaced (text version 81, re-voiced recording)
   Before: Version 3 · 2026-12-11 09:22 PST — the read-along file comes from Backblaze too; the question is asked before an adult book's narration plays
   Before: Version 2 · 2026-12-09 22:12 PST — an adult book's reader text is fetched from Backblaze, not GitHub
   Before: Version 1 · 21:43 PST — new, with No. 126
   Served as assets/bookmeta/bookmeta.js?v=5 — keep the two numbers equal.

   Two optional fields on a book's block in stories.js, read here and
   nowhere else:

     fa:    "خانه دو زبان داشت"   the book's own Persian title. Shown on a
                                  line of its own under the English, wherever
                                  the English title stands alone on the page.
     ja:    "入れ墨"               the same for a Japanese title. It takes the
                                  Persian title's place, size, colour and
                                  line exactly (class bm-fa), set left to
                                  right in a Japanese brush face (bm-ja).
     adult: true                  a book for adult readers. A small 18+ mark
                                  beside its title everywhere, and one plain
                                  question before it opens: in the reader, as
                                  a PDF, or when its narration is played.
                                  Asked once per visit.

   WHY A MODULE. The title is drawn in a dozen places by script.js and by the
   generated library/roya-library.js. Rather than touch each, this finds the
   title wherever it is written: any element whose whole text is exactly
   the book's English title gets the marks appended. It never changes the
   title's own text, so search, sorting, sharing and the feeds are untouched.
   Delete this file's two lines in index.html and the site is as it was.

   The gate is a convenience, not a lock: anyone can open the PDF address
   directly. It is there so nobody stumbles into the book unwarned.

   WHERE AN ADULT BOOK'S TEXT LIVES. The reader's text, read/NN.json, is
   the whole book; for an adult book it is kept off GitHub, beside its PDF
   on Backblaze:  roya-audio/read/NN.json, and its read-along timing
   (which holds the text too) beside it: roya-audio/read/NN.sync.json.
   script.js asks for "read/NN.json" and "read/NN.sync.json" as for any
   book; the fetch below sends those requests to Backblaze instead. The bucket already allows chewzfiction.com to
   fetch from it (checked 2026-12-09). If the file is missing there, the
   reader says so and offers the PDF, as it does for any book.
   REPLACING IT: upload the new file, then raise READ_V by one below and
   this file's ?v= in index.html. */
(function () {
  "use strict";
  if (typeof STORIES === "undefined") return;
  var BOOKS = STORIES.filter(function (s) { return s.fa || s.ja || s.adult; });
  if (!BOOKS.length) return;

  var byTitle = {};
  BOOKS.forEach(function (s) { byTitle[norm(s.title)] = s; });
  var ADULT_NUMS = BOOKS.filter(function (s) { return s.adult; })
                        .map(function (s) { return String(s.num).padStart(2, "0"); });

  var READ_BASE = "https://f005.backblazeb2.com/file/roya-audio/read/";
  var READ_V = "6";                          /* raise when a text is replaced */

  function norm(t) { return String(t || "").replace(/\s+/g, " ").trim().toLowerCase(); }
  var SKIP = /^(SCRIPT|STYLE|OPTION|TITLE|TEXTAREA|INPUT|SELECT|NOSCRIPT|META)$/;

  /* ── the marks ── */
  /* the second-language title: Persian (right to left) or Japanese */
  function second(s) {
    var f = document.createElement("span");
    if (s.fa) { f.className = "bm-fa"; f.lang = "fa"; f.dir = "rtl"; f.textContent = s.fa; }
    else { f.className = "bm-fa bm-ja"; f.lang = "ja"; f.dir = "ltr"; f.textContent = s.ja; }
    return f;
  }
  function mark(el, s) {
    if (el.dataset.bm) return;
    el.dataset.bm = "1";
    if (s.adult) {
      var a = document.createElement("span");
      a.className = "bm-18";
      a.textContent = "18+";
      a.title = "For adult readers";
      a.setAttribute("aria-label", "for adult readers");
      el.appendChild(a);
    }
    if (s.fa || s.ja) {
      var f = second(s);
      el.appendChild(f);
      centre(el, f);
    }
  }
  /* a centred title keeps its Persian centred under it */
  function centre(el, f) {
    try { if (getComputedStyle(el).textAlign === "center") f.classList.add("bm-c"); } catch (e) {}
  }

  function scan(root) {
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
    var whole = [], inline = [], n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue;
      if (!v || v.length > 200) continue;
      var el = n.parentElement;
      if (!el || el.dataset.bm || SKIP.test(el.tagName) || el.closest(".bm-gate, .bm-fa, .bm-18, .reader-page")) continue;
      var s = byTitle[norm(v)];
      if (s) { whole.push([el, s]); continue; }
      /* a line that carries the title among other things:
         "126 · The House Had Two Languages · 57,500 words · 5 hours read" */
      for (var i = 0; i < BOOKS.length; i++) {
        var t = BOOKS[i].title, at = v.toLowerCase().indexOf(t.toLowerCase());
        if (at < 0) continue;
        var before = v.charAt(at - 1), after = v.charAt(at + t.length);
        if (/[A-Za-z]/.test(before) || /[A-Za-z]/.test(after)) continue;
        inline.push([n, el, BOOKS[i], at + t.length]);
        break;
      }
    }
    whole.forEach(function (h) { mark(h[0], h[1]); });
    inline.forEach(function (h) {
      var node = h[0], el = h[1], s = h[2];
      if (el.dataset.bm) return;
      el.dataset.bm = "1";
      el.classList.add("bm-in");
      var rest = node.splitText(h[3]);
      if (s.adult) {
        var a = document.createElement("span");
        a.className = "bm-18"; a.textContent = "18+";
        a.title = "For adult readers"; a.setAttribute("aria-label", "for adult readers");
        el.insertBefore(a, rest);
      }
      if (s.fa || s.ja) {
        var f = second(s);
        el.appendChild(f);
        centre(el, f);
      }
    });
  }

  var tick = 0;
  function schedule() {
    if (tick) return;
    tick = setTimeout(function () { tick = 0; scan(document.body); readerCheck(); }, 200);
  }

  /* ── the gate ── */
  var ok = false;
  try { ok = sessionStorage.getItem("bm-adult-ok") === "1"; } catch (e) {}
  function agree() { ok = true; try { sessionStorage.setItem("bm-adult-ok", "1"); } catch (e) {} }

  var gate = null;
  function ask(s, onYes, onNo) {
    if (gate) gate.remove();
    gate = document.createElement("div");
    gate.className = "bm-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "bmGateT");
    gate.innerHTML =
      '<div class="bm-gate-card">' +
        '<span class="bm-gate-seal" aria-hidden="true">18+</span>' +
        '<p class="bm-gate-k">For adult readers</p>' +
        '<h2 class="bm-gate-t" id="bmGateT"></h2>' +
        '<p class="bm-gate-p">This book contains explicit sexual content and themes some readers will find disturbing. All characters are adults.</p>' +
        '<div class="bm-gate-acts">' +
          '<button type="button" class="bm-gate-yes">I’m 18 or over — open it</button>' +
          '<button type="button" class="bm-gate-no">Go back</button>' +
        '</div>' +
      '</div>';
    gate.querySelector(".bm-gate-t").textContent = s.title;
    document.body.appendChild(gate);
    var yes = gate.querySelector(".bm-gate-yes");
    var close = function () { if (gate) { gate.remove(); gate = null; } };
    yes.addEventListener("click", function () { agree(); close(); if (onYes) onYes(); });
    gate.querySelector(".bm-gate-no").addEventListener("click", function () { close(); if (onNo) onNo(); });
    gate.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); if (onNo) onNo(); } });
    yes.focus();
  }

  function adultPdf(url) {
    var m = /pdfs\/(\d+)\.pdf/.exec(String(url || ""));
    if (!m) return null;
    var p = m[1].padStart(2, "0");
    if (ADULT_NUMS.indexOf(p) < 0) return null;
    return STORIES.filter(function (s) { return String(s.num).padStart(2, "0") === p; })[0] || null;
  }

  /* a PDF link or button, or the narration's download link */
  document.addEventListener("click", function (e) {
    if (ok) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var s = adultPdf(a.getAttribute("href")) || AUDIO[a.href.split("?")[0]];   /* the PDF, or the recording's download */
    if (!s) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var href = a.href, dl = a.hasAttribute("download");
    ask(s, function () {
      if (dl) { var x = document.createElement("a"); x.href = href; x.download = ""; x.rel = "noopener"; document.body.appendChild(x); x.click(); x.remove(); }
      else window.open(href, "_blank", "noopener");
    });
  }, true);

  /* the Library opens some PDFs with window.open */
  var open0 = window.open;
  window.open = function (url) {
    var s = !ok && adultPdf(url);
    if (!s) return open0.apply(window, arguments);
    var args = arguments;
    ask(s, function () { open0.apply(window, args); });
    return null;
  };

  /* an adult book's reader text comes from Backblaze */
  var fetch0 = window.fetch;
  if (fetch0) window.fetch = function (input, init) {
    var u = typeof input === "string" ? input : (input && input.url) || "";
    var m = /(?:^|\/)read\/(\d+)(\.sync)?\.json(?:[?#].*)?$/.exec(u);
    if (m && ADULT_NUMS.indexOf(m[1].padStart(2, "0")) >= 0 && u.indexOf(READ_BASE) !== 0) {
      return fetch0.call(window, READ_BASE + m[1].padStart(2, "0") + (m[2] || "") + ".json?v=" + READ_V, init);
    }
    return fetch0.apply(window, arguments);
  };

  /* an adult book's narration: the question before it plays, from the
     Listening Room or anywhere else (the Listen player is an Audio object
     outside the page, so this sits on play() itself) */
  var AUDIO = {};
  BOOKS.forEach(function (s) { if (s.adult && s.audio) AUDIO[s.audio.split("?")[0]] = s; });
  var MP = window.HTMLMediaElement && HTMLMediaElement.prototype;
  if (MP && MP.play) {
    var play0 = MP.play;
    MP.play = function () {
      var el = this, s = !ok && AUDIO[String(el.currentSrc || el.src || "").split("?")[0]];
      if (!s) return play0.apply(el, arguments);
      return new Promise(function (resolve, reject) {
        ask(s, function () {
          var r = play0.call(el);
          if (r && r.then) r.then(resolve, reject); else resolve();
        }, function () {
          var e; try { e = new DOMException("Not now", "AbortError"); } catch (x) { e = new Error("Not now"); }
          reject(e);
        });
      });
    };
  }

  /* the reader */
  var reader = document.getElementById("reader");
  var readerTitle = document.getElementById("readerTitle");
  var asked = null;
  function readerCheck() {
    if (!reader || !readerTitle) return;
    if (reader.hidden) { asked = null; return; }
    var s = byTitle[norm(readerTitle.firstChild ? readerTitle.firstChild.nodeValue : readerTitle.textContent)];
    if (!s || !s.adult || ok || asked === s.num) return;
    asked = s.num;
    ask(s, null, function () {
      var c = document.getElementById("readerClose");
      if (c) c.click();
    });
  }

  function start() {
    scan(document.body);
    readerCheck();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    if (reader) new MutationObserver(schedule).observe(reader, { attributes: true, attributeFilter: ["hidden", "class"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
