/* ══════════════════ THE LIBRARY'S FEATURE ROW (Option D) ══════════════════
   Version 5 · last updated 2026-12-17 08:34 PST — the enlarged view's filmstrip (enlargedStrip): numbers, the gold track, a smooth glide; the ripple is gone with the column
   Before: Version 4 · 2026-12-17 08:09 PST — on a phone held sideways the enlarged view fits the visible screen (fitZoom, at the end)
   Before: Version 3 · 2026-12-17 07:59 PST — Read the story carries a text arrow, as Start the series does
   Before: Version 2 · 2026-12-17 07:13 PST — the enlarged view's cover column ripples under the pointer (stripRipple, at the end)
   Before: Version 1 · 2026-12-17 07:09 PST — the feature row
   Served as assets/libfeat/libfeat.js?v=5 — keep the two numbers equal.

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

  /* one wall: [grid, card selector, open attribute, title, hook, meta] */
  var WALLS = [
    [".grid:not(.is-list)", ".bcard", "rec", ".bcard-ti", ".bcard-hook", ".bcard-meta"],
    [".mob-grid:not(.is-rows)", ".mcard", "sheet", ".mcard-ti", ".mcard-hook", ".mcard-meta"]
  ];

  function build(w, grid) {
    var card = grid.querySelector(w[1]);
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

    var kick = (n === MAX ? "New \u00b7 " : "") + "No. " + n +
               (rt ? " \u00b7 " + rt : "") +
               (series && !/^stand ?alone$/i.test(series) ? " \u00b7 " + series : "");

    var f = document.createElement("div");
    f.className = "rl-feat";
    f.dataset.n = String(n);
    f.innerHTML =
      '<button class="rl-feat-cov" type="button" data-' + w[2] + '="' + n + '" aria-label="Open ' + title.replace(/"/g, "&quot;") + '">' +
        '<img alt="" src="' + (img ? img.getAttribute("src") : "") + '">' +
      '</button>' +
      '<div class="rl-feat-body">' +
        '<p class="rl-feat-k"></p>' +
        '<h3 class="rl-feat-t"><span class="rl-feat-tl" role="button" tabindex="0" data-' + w[2] + '="' + n + '"></span></h3>' +
        '<p class="rl-feat-h"></p>' +
        '<div class="rl-feat-acts">' +
          '<span class="rl-feat-read" role="button" tabindex="0" data-read="' + n + '">Read the story<span class="rl-arr" aria-hidden="true">\u2192</span></span>' +
          (listen ? '<span class="rl-feat-listen" role="button" tabindex="0" data-listen="' + n + '">' + LISTEN + ' Listen</span>' : '') +
        '</div>' +
      '</div>';
    f.querySelector(".rl-feat-k").textContent = kick;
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
      var first = grid.querySelector(w[1]);
      if (!first) return;
      var n = first.dataset[w[2]];
      if (have && have.dataset.n === n && first.classList.contains("rl-featured")) { keep.push(have); return; }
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
  apply();
}());

/* ── The enlarged view's filmstrip ──
   Added in v5 (replaces v2's ripple on the old column). style.css and
   libfeat.css lay the library's own strip of covers out as a slim filmstrip
   along the foot; this adds what CSS cannot:
     · each cover's number in a <span class="rl-fs-n" data-zoom> after it
       (the data-zoom makes a click on the number do what a click on the cover
       does, through the library's own handler);
     · the fine track with the gold marker (.rl-fs-prog), moved as the strip
       scrolls;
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
  function prog(st) {
    var z = st.closest(".zoom"), bar = z && z.querySelector(".rl-fs-prog i");
    if (!bar) return;
    var max = st.scrollWidth - st.clientWidth, f = max > 0 ? st.scrollLeft / max : 0;
    bar.style.left = "calc(" + (f * 100).toFixed(2) + "% - " + (f * bar.offsetWidth).toFixed(1) + "px)";
  }
  function dress(st) {
    if (st.dataset.rlFs) return;
    st.dataset.rlFs = "1";
    st.querySelectorAll("img[data-zoom]").forEach(function (im) {
      var n = document.createElement("span");
      n.className = "rl-fs-n"; n.dataset.zoom = im.dataset.zoom; n.setAttribute("aria-hidden", "true");
      n.textContent = im.dataset.zoom;
      im.insertAdjacentElement("afterend", n);
    });
    var z = st.closest(".zoom");
    if (z && !z.querySelector(".rl-fs-prog")) {
      var pr = document.createElement("div"); pr.className = "rl-fs-prog"; pr.innerHTML = "<i></i>";
      z.appendChild(pr);
    }
    st.addEventListener("scroll", function () { lastLeft = st.scrollLeft; prog(st); }, { passive: true });

    /* glide from where the strip was to the new book */
    var n = curOf(st);
    requestAnimationFrame(function () {
      if (!st.isConnected) return;
      var want = st.scrollLeft;   /* where script.js just put it */
      if (lastLeft != null && n != null && lastN != null && n !== lastN && Math.abs(want - lastLeft) > 1) {
        st.scrollLeft = lastLeft;
        requestAnimationFrame(function () { st.scrollTo({ left: want, behavior: "smooth" }); });
      }
      lastN = n; prog(st);
    });
  }
  function scan() {
    var st = ROOT.querySelector(".zoom.is-full .zoom-strip");
    if (st) dress(st); else { lastN = null; }
  }
  new MutationObserver(scan).observe(ROOT, { childList: true, subtree: true });
  scan();

  /* a mouse wheel: an eased sideways glide */
  var target = null, raf = 0, wst = null;
  document.addEventListener("wheel", function (e) {
    var st = e.target.closest && e.target.closest("#royaLibrary .zoom.is-full .zoom-strip");
    if (!st || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (st !== wst) { wst = st; target = null; }
    var max = st.scrollWidth - st.clientWidth;
    var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
    target = Math.max(0, Math.min(max, (target == null ? st.scrollLeft : target) + dy * 1.1));
    if (!raf) raf = requestAnimationFrame(function step() {
      if (!wst || !wst.isConnected) { raf = 0; target = null; return; }
      var d = target - wst.scrollLeft;
      if (Math.abs(d) < .5) { wst.scrollLeft = target; target = null; raf = 0; return; }
      wst.scrollLeft += d * .18; raf = requestAnimationFrame(step);
    });
  }, { passive: false, capture: true });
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
