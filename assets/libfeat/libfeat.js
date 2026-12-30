/* ══════════════════ THE LIBRARY'S FEATURE ROW (Option D) ══════════════════
   Version 14 · last updated 2026-12-30 06:59 PST — with the 18+ pill on, the row features the first book for adult readers, not a book the pill has hidden (assets/libbar v14)
   Before: Version 13 · last updated 2026-12-26 07:08 PST — one quiet line: the label says only "New", the number leads the title ("130 · Slave of the Moon"), the length, series and what it follows sit in one grey line under it
   Before: Version 12 · last updated 2026-12-24 18:31 PST — the enlarged view steps from cover to cover without a black frame: the next and previous pictures are fetched ahead, and a new picture fades in over the one it replaces (zoomSmooth, at the end)
   Before: Version 11 · 2026-12-20 07:02 PST — the first book a sequel follows says "Book 1 of N" (No. 126)
   Before: Version 10 · 2026-12-20 06:59 PST — a sequel's small line ends "Follows No. NN" (follows: in stories.js)
   Before: Version 9 · 2026-12-17 18:16 PST — the feature row says New only on the whole catalogue, not with a series picked
   Before: Version 8 · 2026-12-17 12:19 PST — the filmstrip starts at the arrows (no half-width gap at the ends); no fade over an end cover; the strip only picks a book by resting away from its ends
   Before: Version 7 · 2026-12-17 09:23 PST — no track along the foot of the filmstrip
   Before: Version 6 · 2026-12-17 09:03 PST — the filmstrip scrolls smoothly (a trackpad 1:1, a wheel eased, no back-and-forth), picks the book it comes to rest on, and a swipe on the picture steps books; the strip follows the finger on a phone held upright
   Before: Version 5 · 2026-12-17 08:34 PST — the enlarged view's filmstrip (enlargedStrip): numbers, the gold track, a smooth glide; the ripple is gone with the column
   Before: Version 4 · 2026-12-17 08:09 PST — on a phone held sideways the enlarged view fits the visible screen (fitZoom, at the end)
   Before: Version 3 · 2026-12-17 07:59 PST — Read the story carries a text arrow, as Start the series does
   Before: Version 2 · 2026-12-17 07:13 PST — the enlarged view's cover column ripples under the pointer (stripRipple, at the end)
   Before: Version 1 · 2026-12-17 07:09 PST — the feature row
   Served as assets/libfeat/libfeat.js?v=14 — keep the two numbers equal.

   In the cards view the first book of the list stands on its own above the
   wall: its cover, a small line (New · No. · reading time · series), the
   title in Cormorant, the hook in italic, and Read the story (and Listen,
   when it has a narration). Sorted Newest with no filter that is the newest
   book; sorted or filtered any other way it is whichever book comes first.
   The book is then left out of the wall below so it is not shown twice.

   WHY THIS IS A SEPARATE FILE
   Like assets/libbar, it rearranges what library/roya-library.js draws
   (generated; must not be hand-edited) from outside. Every control here
   carries the library's own data- attributes (data-rec, data-sheet,
   data-read, data-listen, data-zoom), so the library's document-level click
   handler does the work exactly as it does on a card. The title is plain
   text, so assets/bookmeta adds the 18+ seal and the Persian or Japanese
   line to it the same way it does everywhere else.

   HOW IT SURVIVES A REDRAW
   The library rewrites the stage on every change, so after each draw the
   row is put back (a MutationObserver, synchronous, before paint). Putting
   it back is idempotent: if the row already shows the right book nothing
   is touched, which is also what stops it answering its own mutations.
   Taking it off again is deleting its two lines in index.html.
   ──────────────────────────────────────────────────────────────────── */

(function libFeat() {
  "use strict";

  var ROOT = document.getElementById("royaLibrary");
  if (!ROOT) return;

  var MAX = 0;
  try { STORIES.forEach(function (s) { if (s.num > MAX) MAX = s.num; }); } catch (e) {}

  var LISTEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/></svg>';

  function txt(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }

  /* is a series (or the stand-alones) picked? The library bar's series
     control (assets/libbar) carries .is-set when one is, on desktop and phone
     alike; without that module, the rail's pressed row or the phone button. */
  function filtered() {
    var lb = ROOT.querySelector(".lb-series");
    if (lb) return lb.classList.contains("is-set");
    var on = ROOT.querySelector('.side [data-filter][aria-pressed="true"]');
    if (on) return on.getAttribute("data-filter") !== "all";
    var pb = ROOT.querySelector(".pick-btn span");
    return !!pb && !/:\s*All\s*$/.test(pb.textContent);
  }

  /* one wall: [grid, card selector, open attribute, title, hook, meta] */
  var WALLS = [
    [".grid:not(.is-list)", ".bcard", "rec", ".bcard-ti", ".bcard-hook", ".bcard-meta"],
    [".mob-grid:not(.is-rows)", ".mcard", "sheet", ".mcard-ti", ".mcard-hook", ".mcard-meta"]
  ];

  /* Version 14: the first book the Library is showing — with the 18+ pill on
     (assets/libbar), the cards it hides carry .lb-no18 and are passed over */
  function firstCard(w, grid) {
    return grid.querySelector(w[1] + (ROOT.classList.contains("lb-18only") ? ":not(.lb-no18)" : ""));
  }

  function build(w, grid) {
    var card = firstCard(w, grid);
    if (!card) return null;
    var n = +card.dataset[w[2]];
    var img = card.querySelector("img");
    var title = txt(card.querySelector(w[3]));
    /* the card's title may already carry bookmeta's marks; take the bare title */
    var t0 = card.querySelector(w[3]);
    if (t0 && t0.firstChild && t0.firstChild.nodeType === 3) title = t0.firstChild.nodeValue.trim();
    var hook = txt(card.querySelector(w[4])).replace(/\.$/, "");
    var meta = card.querySelectorAll(w[5] + " span");
    var rt = meta.length ? txt(meta[0]) : "";
    var series = meta.length > 2 ? txt(meta[meta.length - 1]) : "";
    var listen = card.querySelector("[data-listen]");

    /* "New" only on the whole catalogue: with a series (or the stand-alones)
       picked, the row is simply that list's first book */
    /* v13: one quiet line. The small label says only "New" (on the whole
       catalogue's newest book); the number leads the title ("130 · Slave of
       the Moon"); the length, the series and what it follows sit in one grey
       line under the title */
    var kick = (n === MAX && !filtered()) ? "New" : "";
    var line = (rt ? rt : "") +
               (series && !/^stand ?alone$/i.test(series) ? (rt ? " \u00b7 " : "") + series : "");
    /* a sequel names the book it follows (follows: in stories.js, v10) */
    var bk = (typeof STORIES !== "undefined" && STORIES.filter) ?
             STORIES.filter(function (b) { return b && b.num === n; })[0] : null;
    if (bk && bk.follows) line += (line ? " \u00b7 " : "") + "Follows No. " + bk.follows;
    /* ...and the first book of such a pair or chain says which of how many
       (No. 126: "Book 1 of 2"), counted from the follows: fields */
    else if (bk && typeof STORIES !== "undefined") {
      var len = 1, cur = n, nx;
      while ((nx = STORIES.filter(function (b) { return b && b.follows === cur; })[0])) { len++; cur = nx.num; }
      if (len > 1) line += (line ? " \u00b7 " : "") + "Book 1 of " + len;
    }

    var f = document.createElement("div");
    f.className = "rl-feat";
    f.dataset.n = String(n);
    f.dataset.f = filtered() ? "1" : "0";
    f.innerHTML =
      '<button class="rl-feat-cov" type="button" data-' + w[2] + '="' + n + '" aria-label="Open ' + title.replace(/"/g, "&quot;") + '">' +
        '<img alt="" src="' + (img ? img.getAttribute("src") : "") + '">' +
      '</button>' +
      '<div class="rl-feat-body">' +
        '<p class="rl-feat-k"></p>' +
        '<h3 class="rl-feat-t"><span class="rl-feat-no">' + n + '<i aria-hidden="true"> \u00b7 </i></span><span class="rl-feat-tl" role="button" tabindex="0" data-' + w[2] + '="' + n + '"></span></h3>' +
        '<p class="rl-feat-m"></p>' +
        '<p class="rl-feat-h"></p>' +
        '<div class="rl-feat-acts">' +
          '<span class="rl-feat-read" role="button" tabindex="0" data-read="' + n + '">Read the story<span class="rl-arr" aria-hidden="true">\u2192</span></span>' +
          (listen ? '<span class="rl-feat-listen" role="button" tabindex="0" data-listen="' + n + '">' + LISTEN + ' Listen</span>' : '') +
        '</div>' +
      '</div>';
    f.querySelector(".rl-feat-k").textContent = kick;
    if (!kick) f.querySelector(".rl-feat-k").hidden = true;
    f.querySelector(".rl-feat-m").textContent = line;
    if (!line) f.querySelector(".rl-feat-m").hidden = true;
    f.querySelector(".rl-feat-tl").textContent = title;
    f.querySelector(".rl-feat-h").textContent = hook;
    card.classList.add("rl-featured");
    return f;
  }

  function apply() {
    var keep = [];
    WALLS.forEach(function (w) {
      var grid = ROOT.querySelector(w[0]);
      if (!grid) return;
      var prev = grid.previousElementSibling;
      var have = prev && prev.classList.contains("rl-feat") ? prev : null;
      var first = firstCard(w, grid);   /* v14: skips books the 18+ pill hides */
      if (!first) return;
      var n = first.dataset[w[2]];
      if (have && have.dataset.n === n && have.dataset.f === (filtered() ? "1" : "0") && first.classList.contains("rl-featured")) { keep.push(have); return; }
      if (have) have.remove();
      grid.querySelectorAll(".rl-featured").forEach(function (c) { c.classList.remove("rl-featured"); });
      var f = build(w, grid);
      if (f) { grid.parentNode.insertBefore(f, grid); keep.push(f); }
    });
    /* rows left from a wall that is no longer drawn (list view, a search with no results) */
    ROOT.querySelectorAll(".rl-feat").forEach(function (x) { if (keep.indexOf(x) < 0) x.remove(); });
  }

  var busy = false;
  var mo = new MutationObserver(function () {
    if (busy) return;
    busy = true;
    try { apply(); } finally { busy = false; }
  });
  mo.observe(ROOT, { childList: true, subtree: true });
  /* Version 14: the 18+ pill only changes a class on the Library (no redraw),
     so the row is looked at again when the Library's own classes change */
  new MutationObserver(function () {
    if (busy) return;
    busy = true;
    try { apply(); } finally { busy = false; }
  }).observe(ROOT, { attributes: true, attributeFilter: ["class"] });
  apply();
}());

/* ── The enlarged view's filmstrip ──
   Added in v5 (replaces v2's ripple on the old column). style.css and
   libfeat.css lay the library's own strip of covers out as a slim filmstrip
   along the foot; this adds what CSS cannot:
     · each cover's number in a <span class="rl-fs-n" data-zoom> after it
       (the data-zoom makes a click on the number do what a click on the cover
       does, through the library's own handler);
     · a smooth glide: the library redraws the whole window on every step and
       script.js puts the new strip straight onto the new book, which reads as
       a jump; the strip is put back where it was and glides there instead;
     · a mouse wheel moves the strip sideways in an eased glide (a trackpad
       or a finger already scrolls it natively). */
(function enlargedStrip() {
  "use strict";
  var ROOT = document.getElementById("royaLibrary");
  if (!ROOT) return;
  var lastLeft = null, lastN = null;

  function curOf(st) { var c = st.querySelector('img[aria-current="true"]'); return c ? +c.dataset.zoom : null; }
  function dress(st) {
    if (st.dataset.rlFs) return;
    st.dataset.rlFs = "1";
    drawnAt = Date.now();
    var from = lastLeft, fromN = lastN;   /* where the previous strip was, before this one scrolls at all */
    if (from != null) st.scrollLeft = from;   /* no frame of the new strip anywhere else */
    st.querySelectorAll("img[data-zoom]").forEach(function (im) {
      var n = document.createElement("span");
      n.className = "rl-fs-n"; n.dataset.zoom = im.dataset.zoom; n.setAttribute("aria-hidden", "true");
      n.textContent = im.dataset.zoom;
      im.insertAdjacentElement("afterend", n);
    });
    function edge() {
      var max = st.scrollWidth - st.clientWidth, a = st.scrollLeft <= 2, b = st.scrollLeft >= max - 2;
      var v = a && b ? "both" : a ? "start" : b ? "end" : "";
      if (st.dataset.edge !== v) { if (v) st.dataset.edge = v; else delete st.dataset.edge; }
    }
    st.addEventListener("scroll", function () { lastLeft = st.scrollLeft; edge(); }, { passive: true });
    edge();

    /* glide from where the strip was to the new book */
    var n = curOf(st);
    requestAnimationFrame(function () {
      if (!st.isConnected) return;
      var want = st.scrollLeft;   /* where script.js just put it */
      if (from != null && n != null && fromN != null && n !== fromN && Math.abs(want - from) > 1) {
        st.dataset.rlTouched = "1";   /* script.js's settle loop stands down */
        st.scrollLeft = from;
        requestAnimationFrame(function () { st.scrollTo({ left: want, behavior: "smooth" }); });
      }
      lastN = n; edge();
    });
  }
  function scan() {
    var st = ROOT.querySelector(".zoom.is-full .zoom-strip");
    if (st) dress(st); else { lastN = null; }
  }
  new MutationObserver(scan).observe(ROOT, { childList: true, subtree: true });
  scan();

  /* ── wheels ──
     A trackpad sends a stream of small pixel deltas, sideways and up-down
     mixed; easing those towards a target while the sideways ones scroll
     natively pulled the strip back and forth. So a trackpad moves the strip
     directly, 1:1, whichever way the fingers go; only a mouse wheel's notches
     (line mode, or big pixel jumps) get the eased glide. */
  var target = null, raf = 0, wst = null;
  function glideStop() { target = null; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  document.addEventListener("wheel", function (e) {
    var st = e.target.closest && e.target.closest("#royaLibrary .zoom.is-full .zoom-strip");
    if (!st) return;
    byUser();
    var ax = Math.abs(e.deltaX), ay = Math.abs(e.deltaY);
    var notch = e.deltaMode === 1 || (ax < 1 && ay >= 50 && Number.isInteger(e.deltaY));
    if (!notch) {                       /* trackpad: direct */
      glideStop();
      if (ax >= ay) return;            /* sideways: the browser scrolls it natively */
      e.preventDefault();
      st.scrollLeft += e.deltaY;
      return;
    }
    e.preventDefault();
    if (st !== wst) { wst = st; target = null; }
    var max = st.scrollWidth - st.clientWidth;
    var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
    target = Math.max(0, Math.min(max, (target == null ? st.scrollLeft : target) + dy * 1.1));
    if (!raf) raf = requestAnimationFrame(function step() {
      if (!wst || !wst.isConnected || target == null) { raf = 0; target = null; return; }
      var d = target - wst.scrollLeft;
      if (Math.abs(d) < 1) { wst.scrollLeft = target; target = null; raf = 0; return; }
      /* at least a whole pixel a frame: the browser rounds smaller steps away,
         and the glide would never arrive */
      var stp = d * .2;
      if (Math.abs(stp) < 1) stp = d > 0 ? 1 : -1;
      var before = wst.scrollLeft;
      wst.scrollLeft = before + stp;
      if (wst.scrollLeft === before) { target = null; raf = 0; return; }   /* at an end */
      raf = requestAnimationFrame(step);
    });
  }, { passive: false, capture: true });

  /* ── scrolling picks the book ──
     When the strip comes to rest, the cover nearest its middle glides to the
     centre and is shown, as if it had been clicked: no click needed. Not while
     a finger is still down, and not for the glides we start ourselves. */
  var restT = 0, down = false, userAt = 0, drawnAt = 0;
  function byUser() { userAt = Date.now(); }
  function nearest(st) {
    var mid = st.scrollLeft + st.clientWidth / 2, best = null, bd = 1e9;
    st.querySelectorAll("img[data-zoom]").forEach(function (im) {
      var d = Math.abs(im.offsetLeft + im.offsetWidth / 2 - mid);
      if (d < bd) { bd = d; best = im; }
    });
    return best;
  }
  function rest(st) {
    if (down || target != null || !st.isConnected) return;
    /* only a scroll the reader made: not the library's own centring, not a
       glide we started, and not in the moment after the window was redrawn */
    if (Date.now() - userAt > 3000 || Date.now() - drawnAt < 500) return;
    userAt = 0;
    /* at either end the first or last books cannot reach the middle, so the
       strip is left where it is and a click picks them */
    var max = st.scrollWidth - st.clientWidth;
    if (st.scrollLeft <= 1 || st.scrollLeft >= max - 1) return;
    var im = nearest(st);
    if (!im || im.getAttribute("aria-current") === "true") return;
    var left = im.offsetLeft + im.offsetWidth / 2 - st.clientWidth / 2;
    st.scrollTo({ left: left, behavior: "smooth" });
    setTimeout(function () { if (im.isConnected) im.click(); }, 260);
  }
  document.addEventListener("scroll", function (e) {
    var st = e.target;
    if (!st || !st.classList || !st.classList.contains("zoom-strip") || !st.closest("#royaLibrary .zoom.is-full")) return;
    clearTimeout(restT);
    restT = setTimeout(function () { rest(st); }, 180);
  }, { passive: true, capture: true });
  document.addEventListener("touchstart", function (e) { if (e.target.closest && e.target.closest(".zoom-strip")) { down = true; byUser(); } }, { passive: true, capture: true });
  document.addEventListener("touchmove", function (e) { if (down) byUser(); }, { passive: true, capture: true });
  document.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.target.classList && e.target.classList.contains("zoom-strip")) byUser(); }, { passive: true, capture: true });
  document.addEventListener("touchend", function (e) {
    if (!down) return; down = false;
    var st = ROOT.querySelector(".zoom.is-full .zoom-strip");
    if (st) { clearTimeout(restT); restT = setTimeout(function () { rest(st); }, 220); }
  }, { passive: true, capture: true });

  /* ── the strip on a phone held upright ──
     There the whole window is turned a quarter (style.css), and the browser
     will not scroll a turned strip under a finger. So the strip follows the
     finger itself — along the window's own axis — and coasts to a stop when
     it is let go, after which it settles on a book as any scroll does.
     libfeat.css gives the turned strip touch-action:none for this. */
  function isTurned(z) {
    var t = z && getComputedStyle(z).transform;
    return !!t && t !== "none" && /matrix\([^,]+,\s*-?1(\.0+)?,/.test(t);
  }
  var tst = null, tp = 0, tv = 0, tt = 0, coast = 0;
  document.addEventListener("touchstart", function (e) {
    var st = e.target.closest && e.target.closest("#royaLibrary .zoom.is-full .zoom-strip");
    if (!st || e.touches.length !== 1 || !isTurned(st.closest(".zoom"))) { tst = null; return; }
    if (coast) { cancelAnimationFrame(coast); coast = 0; }
    tst = st; tp = e.touches[0].clientY; tv = 0; tt = performance.now();
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", function (e) {
    if (!tst) return;
    var y = e.touches[0].clientY, now = performance.now();
    var d = y - tp;                    /* the window's +x is the screen's +y */
    tst.scrollLeft -= d;
    tv = -d / Math.max(1, now - tt);   /* px per ms */
    tp = y; tt = now; byUser();
  }, { passive: true, capture: true });
  document.addEventListener("touchend", function () {
    if (!tst) return;
    var st = tst; tst = null;
    var v = tv * 16;                   /* px per frame */
    if (Math.abs(v) < 1) return;
    coast = requestAnimationFrame(function go() {
      if (!st.isConnected) { coast = 0; return; }
      var before = st.scrollLeft;
      st.scrollLeft = before + v; v *= 0.94; byUser();
      if (Math.abs(v) < 0.6 || st.scrollLeft === before) { coast = 0; return; }
      coast = requestAnimationFrame(go);
    });
  }, { passive: true, capture: true });

  /* ── a swipe on the picture steps to the next or previous book ──
     One finger, mostly sideways, at least 45px, and only while the picture
     is not magnified (then a drag pans it, script.js). In a phone held
     upright the window is turned a quarter, so the swipe is read along the
     window's own axis. */
  var sx = 0, sy = 0, sOn = false;
  document.addEventListener("touchstart", function (e) {
    sOn = false;
    if (e.touches.length !== 1) return;
    var pl = e.target.closest && e.target.closest("#royaLibrary .zoom.is-full .zoom-plate");
    if (!pl || pl.closest(".zoom").dataset.rlZoom === "1") return;
    sOn = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true, capture: true });
  document.addEventListener("touchend", function (e) {
    if (!sOn) return; sOn = false;
    var z = ROOT.querySelector(".zoom.is-full"); if (!z) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    var t = getComputedStyle(z).transform;
    var turned = !!t && t !== "none" && /matrix\([^,]+,\s*-?1(\.0+)?,/.test(t);   /* turned a quarter */
    var along = turned ? dy : dx, across = turned ? dx : dy;
    if (Math.abs(along) < 45 || Math.abs(along) < Math.abs(across) * 1.3) return;
    var nav = z.querySelector(along < 0 ? ".zoom-nav.rot-l" : ".zoom-nav.rot-r");
    if (nav) nav.click();
  }, { passive: true, capture: true });
}());

/* ── The enlarged view fits the part of the screen you can see ──
   Added in v4. On an iPhone held sideways Safari keeps a band at each side
   for the camera and the rounded corners, and the page (initial-scale 0.85,
   no width) is laid out wider than what is shown between them: the overlay,
   sized to the page, ran past the right-hand band and the column of covers
   was cut off. When the visible area (visualViewport) is smaller than the
   page's, the overlay's fixed box is set to exactly that area; when they
   match (every desktop, and phones held upright) nothing is touched. The box
   is the overlay itself, or the phone layout's .phone-over that holds it. */
(function fitZoom() {
  "use strict";
  var ROOT = document.getElementById("royaLibrary");
  var vv = window.visualViewport;
  if (!ROOT || !vv) return;
  var PROPS = ["left", "top", "width", "height", "right", "bottom", "inset"];
  var touched = null;

  function box(z) {
    if (getComputedStyle(z).position === "fixed") return z;
    var p = z.closest(".phone-over");
    return p && getComputedStyle(p).position === "fixed" ? p : null;
  }
  function reset() {
    if (touched) PROPS.forEach(function (k) { touched.style.removeProperty(k); });
    touched = null;
  }
  function fit() {
    var z = ROOT.querySelector(".zoom.is-full");
    if (!z) { reset(); return; }
    var b = box(z);
    if (!b) { reset(); return; }
    var de = document.documentElement;
    var lw = de.clientWidth, lh = window.innerHeight;
    var off = vv.offsetLeft || vv.offsetTop;
    var smaller = vv.width < lw - 2 || vv.height < lh - 2;
    if (!off && !smaller) { reset(); return; }
    if (touched && touched !== b) reset();
    touched = b;
    b.style.setProperty("inset", "auto");
    b.style.setProperty("left", vv.offsetLeft + "px");
    b.style.setProperty("top", vv.offsetTop + "px");
    b.style.setProperty("width", vv.width + "px");
    b.style.setProperty("height", vv.height + "px");
  }
  var raf = 0;
  function soon() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; fit(); }); }
  new MutationObserver(soon).observe(ROOT, { childList: true, subtree: true });
  vv.addEventListener("resize", soon);
  vv.addEventListener("scroll", soon);
  window.addEventListener("orientationchange", function () { setTimeout(soon, 250); });
}());

/* ── zoomSmooth (Version 12) ──
   The enlarged view is redrawn whole on every step, so the big front-and-back
   picture was a new <img> each time, black until its file arrived — on a
   phone, a second or so of black between two covers. Two things stop that:
   the pictures either side of the one on show (two each way, in the order of
   the strip) are fetched ahead, so a step usually finds its file waiting;
   and when it does not, the plate keeps the previous picture painted behind
   the new one, which fades in over it once it has loaded. */
(function zoomSmooth() {
  "use strict";
  var ROOT = document.getElementById("royaLibrary");
  if (!ROOT) return;
  var last = "", warm = {};
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function pairOf(src, n) { return src.replace(/\/pairs\/\d+\.webp/, "/pairs/" + pad2(n) + ".webp"); }
  function ahead(z, src) {
    var ims = [].slice.call(z.querySelectorAll(".zoom-strip img[data-zoom]"));
    var i = ims.findIndex(function (im) { return im.getAttribute("aria-current") === "true"; });
    if (i < 0) return;
    [-1, 1, -2, 2].forEach(function (d) {
      var im = ims[(i + d + ims.length) % ims.length];
      if (!im) return;
      var u = pairOf(src, +im.dataset.zoom);
      if (warm[u]) return;
      var pre = new Image(); pre.decoding = "async"; pre.src = u; warm[u] = pre;
    });
  }
  function check() {
    var z = ROOT.querySelector(".zoom.is-full");
    if (!z) { last = ""; return; }
    var img = z.querySelector(".zoom-plate img");
    if (!img) return;
    var src = img.currentSrc || img.src;
    if (img.dataset.smDone === src) return;
    img.dataset.smDone = src;
    if (last && last !== src && !(img.complete && img.naturalWidth)) {
      var plate = img.closest(".zoom-plate");
      plate.style.backgroundImage = 'url("' + last + '")';
      plate.classList.add("sm-under");
      img.classList.add("sm-wait");
      var done = function () {
        img.classList.remove("sm-wait");
        setTimeout(function () { plate.style.backgroundImage = ""; plate.classList.remove("sm-under"); }, 320);
      };
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    }
    last = src;
    ahead(z, src);
  }
  new MutationObserver(check).observe(ROOT, { childList: true, subtree: true });
}());
