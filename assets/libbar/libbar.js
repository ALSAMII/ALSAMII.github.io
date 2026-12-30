/* ══════════════════ THE LIBRARY'S CONTROL BAR ══════════════════
   Version 16 · last updated 2026-12-30 07:14 PST — the 18+ pill's number in its own span, so it can be set a little larger without making the pill taller
   Before: Version 15 · last updated 2026-12-30 07:05 PST — phone: the 18+ pill is given exactly Newest's width, measured (the fonts decide it)
   Before: Version 14 · last updated 2026-12-30 06:28 PST — an 18+ pill after the sort pills, desktop and phone: on, the Library shows only the books for adult readers (ChewZ, 2026-12-30)
   Before: Version 13 · last updated 2026-12-25 12:35 PST — desktop: the series rail is gone, so the Series menu (deskSeries) is back in the Library's own bar, as on the phone
   Before: Version 12 · last updated 2026-12-23 21:41 PST — typing in the search is smooth: the Library redraws
   once you pause (about a quarter second), not on every letter; a search that finds nothing says so
   Served as assets/libbar/libbar.js?v=16 — keep the two numbers equal.
   Before: Version 11 · 2026-12-23 21:37 PST — desktop: the search moves up onto the Sort line,
   stretched to fill the space between the sort pills and grid/list
   Before: Version 10 · 2026-12-23 21:31 PST — phone: one line — Series, Newest, Shortest, a round
   magnifier that opens the search across the line, and grid/list
   Before: Version 9 · 2026-12-23 20:35 PST — no Series menu on a desktop (the rail is the list); on a
   phone the Series button stands out (three covers fanned, "All series"), its list shows each series as a fan
   of covers with "N books", Stand alone second, and Sort offers Newest and Shortest
   Before: Version 8 · 2026-12-22 14:56 PST — the count becomes the Library's title, above the
   line; the search sits in the bar under Series, desktop and phone (no more magnifier)
   Before: Version 7 · 2026-12-22 11:08 PST — the search stays in the rail on a desktop; a magnifier on a phone
   Before: Version 6 · 2026-11-06 04:30 PST

   Gives the Library the same opening Listen has: one line, then one bar.

     Every story here has a secret behind it. Some you'll guess by the end. Some you'll wish you hadn't.
     119 Stories      [ Search titles… ]  SERIES [All ▾]  SORT (Newest)(Number)(Shortest)  ▦ ☰

   WHY THIS IS A SEPARATE FILE

   The Library is drawn by library/roya-library.js, which is generated and
   must not be hand-edited (the next build overwrites it). Like
   assets/lrseries/ and assets/intro/, this rearranges what the library
   draws from outside, and taking it off again is deleting its two lines in
   index.html.

   IT MOVES THE LIBRARY'S OWN CONTROLS — IT DOES NOT COPY THEM

   The search box (#libSearch), the phone's series picker, the grid/list
   toggle: each is the library's own element, lifted into the bar, so every
   keystroke, filter and toggle still runs through roya-library.js exactly
   as before. The sort pills are buttons carrying data-sortpick, and the
   desktop series menu's rows carry data-filter — the library's own
   document-level handlers act on both. Nothing here keeps a copy of the
   library's state; it reads it back off the page after every draw.

   WHAT STAYS ON SCREEN WHEN YOU SCROLL

   Only the bar (and the section tabs above it, as on every page). The
   opening line scrolls away. On a phone the library froze its whole
   header — logo, tabs, opening line and controls, over 380px of a
   852px screen — so the opening line and the bar are lifted out of that
   frozen block to sit just under it, the way Listen's do, and the bar
   sticks on its own at the foot of the tabs. --lb-top is where that
   foot is, measured, because the tabs' height follows the screen width.

   HOW IT SURVIVES A REDRAW

   The library rewrites the whole stage on every change — every search
   keystroke included — so the bar is rebuilt after every draw. The
   MutationObserver runs apply() synchronously, before the browser paints,
   so the library's own layout is never shown for a frame; and when the
   search box was the focused element, focus and the caret are put back.
   ──────────────────────────────────────────────────────────────────── */

(function libBar() {
  "use strict";

  var ROOT = document.getElementById("royaLibrary");
  if (!ROOT) return;

  var deskOpen = false;        /* the desktop series menu (the phone uses the library's own) */

  /* Version 14: the 18+ filter. The Library itself knows nothing of it: a
     book for adult readers carries the 18+ seal (.bm-18) on its card, so
     the pill sets one class on the Library and libbar.css hides every card
     without the seal. Remembered for the visit (sessionStorage), so it
     survives the Library's redraws and a reload, and is off on a new visit. */
  var adultOnly = false;
  try { adultOnly = sessionStorage.getItem("roya-18only") === "1"; } catch (e) {}
  ROOT.classList.toggle("lb-18only", adultOnly);
  /* which books are for adult readers comes from stories.js (adult: true),
     not from the seal on the card: the seal is added by bookmeta.js after
     the Library draws, so it is not there yet when the bar is rebuilt */
  var ADULT = {};
  (typeof STORIES !== "undefined" ? STORIES : []).forEach(function (b) { if (b.adult) ADULT[b.num] = 1; });
  function isAdultCard(c) {
    var n = c.getAttribute("data-rec") || c.getAttribute("data-sheet");
    return !!ADULT[n];
  }
  var busy = false;

  /* the opening line: the library's own ("All {n} stories, in one place.")
     repeated the count the bar shows right under it */
  var LEDE = "Every story here has a secret behind it. Some you\u2019ll guess by the end. Some you\u2019ll wish you hadn\u2019t.";

  var SORTS = [["newest", "Newest"], ["number", "Number"], ["shortest", "Shortest"]];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function currentSort() {
    var b = ROOT.querySelector(".sortbox");
    var t = b ? b.textContent.replace(/^\s*Sort:\s*/i, "").trim().toLowerCase() : "newest";
    for (var i = 0; i < SORTS.length; i++) if (SORTS[i][1].toLowerCase() === t) return SORTS[i][0];
    return "newest";
  }

  function sortPills(phone) {
    var wrap = el("span", "lr-sorts lb-sorts");
    wrap.appendChild(el("span", "lr-sortlab", "Sort"));
    var on = currentSort();
    /* Version 9: a phone offers Newest and Shortest only — Number is
       Newest read backwards, and its room goes to the Series button. It
       still shows while it is the sort in use, so it can be switched off. */
    SORTS.filter(function (s) { return !phone || s[0] !== "number" || on === "number"; }).forEach(function (s) {
      var b = el("button", "lr-sort" + (s[0] === on ? " is-on" : ""), s[1]);
      b.type = "button";
      b.setAttribute("data-sortpick", s[0]);         /* the library's own handler */
      b.setAttribute("aria-pressed", String(s[0] === on));
      wrap.appendChild(b);
    });
    return wrap;
  }

  /* Version 14: the 18+ pill — a sort pill in size and shape (same class),
     in a group of its own after Sort, because it filters rather than sorts */
  function adultPill() {
    var wrap = el("span", "lr-sorts lb-sorts lb-adult");
    var b = el("button", "lr-sort lb-18" + (adultOnly ? " is-on" : ""));
    /* v16: the number in a span of its own; libbar.css sets it a step
       larger than the pill's type, since "18+" reads smaller than a word */
    b.appendChild(el("span", "lb-18t", "18+"));
    b.type = "button";
    b.setAttribute("data-lb18", "1");
    b.setAttribute("aria-pressed", String(adultOnly));
    b.setAttribute("aria-label", "Show only books for adult readers");
    b.title = "Only books for adult readers";
    wrap.appendChild(b);
    return wrap;
  }

  /* Version 15: on the phone the 18+ pill is exactly as wide as Newest. The
     width is measured rather than written down, because it depends on the
     font the phone ends up with; measured again once the fonts arrive. */
  function matchAdultWidth() {
    var a = ROOT.querySelector(".lb-one .lb-18");
    var nw = ROOT.querySelector('.lb-one .lr-sort[data-sortpick="newest"]');
    if (!a || !nw) { if (a) a.style.minWidth = ""; return; }
    a.style.minWidth = "";
    var w = nw.getBoundingClientRect().width;
    if (w) a.style.minWidth = w.toFixed(2) + "px";
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(matchAdultWidth);
  /* v16: and whenever a font finishes loading later (a slow connection) */
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", matchAdultWidth);
  window.addEventListener("resize", matchAdultWidth);

  /* desktop: the rail's series rows are the list, read back off the page */
  function deskSeries() {
    var rows = [].slice.call(ROOT.querySelectorAll(".side [data-filter]"));
    var box = el("span", "lrs lb-series");
    box.appendChild(el("span", "lr-sortlab lrs-lab", "Series"));
    var pick = el("span", "pickbox lrs-box" + (deskOpen ? " is-open" : ""));
    var on = rows.filter(function (r) { return r.getAttribute("aria-pressed") === "true"; })[0];
    var name = on ? (on.querySelector(".side-nm") || on).textContent.trim() : "All";
    var isAll = !on || on.getAttribute("data-filter") === "all";
    if (!isAll) box.classList.add("is-set");
    var btn = el("button", "pick-btn lrs-btn");
    btn.type = "button";
    btn.setAttribute("data-lbpick", "1");
    btn.setAttribute("aria-expanded", String(deskOpen));
    btn.setAttribute("aria-haspopup", "listbox");
    btn.appendChild(el("span", null, isAll ? "All" : name));
    btn.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
    pick.appendChild(btn);
    if (deskOpen) {
      var list = el("div", "pick-list lrs-list");
      list.setAttribute("role", "listbox");
      list.setAttribute("aria-label", "Browse by series");
      rows.forEach(function (r) {
        var o = el("button");
        o.type = "button";
        o.setAttribute("role", "option");
        o.setAttribute("data-filter", r.getAttribute("data-filter"));   /* the library's own handler */
        o.setAttribute("aria-selected", String(r.getAttribute("aria-pressed") === "true"));
        var nm = r.querySelector(".side-nm"), ct = r.querySelector(".side-ct");
        o.appendChild(el("span", null, nm ? nm.textContent.trim() : r.textContent.trim()));
        o.appendChild(el("i", null, ct ? ct.textContent.trim() : ""));
        list.appendChild(o);
      });
      pick.appendChild(list);
    }
    box.appendChild(pick);
    return box;
  }

  /* Version 9: three covers of a series, fanned, for the phone's series
     list and its button. The books come from stories.js (TRILOGIES and
     STORIES are page-wide), newest first; "all" is the whole catalogue and
     "Standalone" the books in no series. Small 400px covers, lazily. */
  function booksFor(key) {
    var all = (typeof STORIES !== "undefined" ? STORIES : []).map(function (b) { return b.num; });
    var tri = typeof TRILOGIES !== "undefined" ? TRILOGIES : [];
    var nums;
    if (key === "all") nums = all;
    else if (key === "Standalone") {
      var inS = {};
      tri.forEach(function (t) { t.books.forEach(function (n) { inS[n] = 1; }); });
      nums = all.filter(function (n) { return !inS[n]; });
    } else {
      var t = tri.filter(function (t) { return t.title === key || t.title.split(" \u00b7 ")[0] === key; })[0];
      nums = t ? t.books.slice() : [];
    }
    return nums.sort(function (a, b) { return b - a; }).slice(0, 3);
  }
  function fan(key) {
    var f = el("span", "lbf-fan");
    f.setAttribute("aria-hidden", "true");
    booksFor(key).forEach(function (n) {
      var im = el("img");
      im.alt = ""; im.loading = "lazy"; im.decoding = "async";
      im.src = "library/covers-400/" + (n < 10 ? "0" + n : n) + ".webp";
      f.appendChild(im);
    });
    return f;
  }
  /* the button shows the series' rail name; back to its key */
  function keyFor(name) {
    if (!name || name === "All" || name === "All series") return "all";
    if (/^stand\s*alone$/i.test(name)) return "Standalone";
    var tri = typeof TRILOGIES !== "undefined" ? TRILOGIES : [];
    var t = tri.filter(function (t) { return t.title === name || t.title.indexOf(name) === 0; })[0];
    return t ? t.title.split(" \u00b7 ")[0] : "all";
  }

  /* phone: the library's own picker, relabelled "All" with SERIES beside it */
  function phoneSeries(pickbox) {
    var box = el("span", "lrs lb-series");
    box.appendChild(el("span", "lr-sortlab lrs-lab", "Series"));
    pickbox.classList.add("lrs-box");
    var btn = pickbox.querySelector(".pick-btn");
    if (btn) {
      btn.classList.add("lrs-btn");
      var sp = btn.querySelector("span");
      if (sp) {
        var v = sp.textContent.replace(/^\s*Series:\s*/i, "").trim();
        sp.textContent = v || "All";
        if (v && v !== "All") box.classList.add("is-set");
      }
    }
    var list = pickbox.querySelector(".pick-list");
    if (list) {
      list.classList.add("lrs-list", "lbf-list");
      /* Stand alone second, under All series, as in the desktop rail */
      var solo = list.querySelector('[data-filter="Standalone"]');
      var all = list.querySelector('[data-filter="all"]');
      if (solo && all && all.nextElementSibling !== solo) all.after(solo);
      [].forEach.call(list.querySelectorAll("[data-filter]"), function (o) {
        if (o.querySelector(".lbf-fan")) return;
        var key = o.getAttribute("data-filter");
        var ct = o.querySelector("i");
        var n = ct ? ct.textContent.trim() : "";
        var nm = o.querySelector("span");
        if (nm && n) {
          nm.classList.add("lbf-nm");
          nm.appendChild(el("small", null, n + (n === "1" ? " book" : " books")));
        }
        if (ct) ct.remove();
        o.insertBefore(fan(key), o.firstChild);
      });
    }
    if (btn) {
      btn.classList.add("lbf-btn");
      var label = btn.querySelector("span");
      /* Version 14: "All" (as on a desktop), not "All series": the 18+ pill
         takes the room the longer word had on the phone's one line */
      if (label && (label.textContent === "All" || !label.textContent)) label.textContent = "All";
      if (label && label.textContent === "Standalone") label.textContent = "Stand alone";
      if (!btn.querySelector(".lbf-fan")) {
        var shown = label ? label.textContent.trim() : "All series";
        btn.insertBefore(fan(keyFor(shown)), btn.firstChild);
      }
    }
    box.appendChild(pickbox);
    return box;
  }

  function apply() {
    var lede = ROOT.querySelector(".lib-lede");
    var phone = !!ROOT.querySelector(".mob-ctrl");
    var desk = !!ROOT.querySelector(".main-bar");
    if (!lede || (!phone && !desk)) { ROOT.classList.remove("lb-on"); return; }
    /* Version 14: mark the cards without the 18+ seal, for the 18+ pill
       (a class rather than :has(), which older iPhones do not understand) */
    [].forEach.call(ROOT.querySelectorAll(".main .grid > .bcard, .mob-grid > .mcard"), function (c) {
      c.classList.toggle("lb-no18", !isAdultCard(c));
    });
    if (lede.textContent !== LEDE) lede.textContent = LEDE;
    /* the film card (assets/intro) sits between the line and the bar */
    var after = lede.nextElementSibling && lede.nextElementSibling.classList.contains("rvi-sec") ? lede.nextElementSibling : lede;
    if (after.nextElementSibling && after.nextElementSibling.classList.contains("lb-bar")) return;

    var search = document.getElementById("libSearch");
    var hadFocus = search && document.activeElement === search;
    var s0 = hadFocus ? search.selectionStart : 0, s1 = hadFocus ? search.selectionEnd : 0;

    var cards = [].slice.call(ROOT.querySelectorAll(phone ? ".mob-grid > .mcard" : ".main .grid > .bcard"));
    var n = adultOnly ? cards.filter(isAdultCard).length : cards.length;

    var bar = el("div", "lb-bar");
    /* Version 8: the count is no longer in the bar. It heads the Library,
       above "Every story here has a secret behind it", as a title: the
       number in Cormorant italic, "stories" in spaced capitals, between two
       gold rules (library-overrides.css v11). It still counts what is shown,
       so a search or a series reads "8 stories". */
    var old = ROOT.querySelector(".lb-title"); if (old) old.remove();
    var title = el("div", "lb-title");
    title.appendChild(el("span", "lb-n", String(n)));
    title.appendChild(el("span", "lb-w", n === 1 ? "story" : "stories"));
    title.setAttribute("aria-label", n + (n === 1 ? " story" : " stories"));

    var ctrls = el("span", "lb-ctrls");
    var sbox = search && search.parentElement;                   /* .side-search or .mob-search */
    /* Version 8: on desktop and phone alike the search sits in the bar on a
       line of its own, directly under Series. On a desktop the rail's empty
       "Search titles" heading is hidden while the Library is shown. */
    var srow = null;
    if (sbox) {
      var lab = sbox.previousElementSibling;
      if (lab && lab.classList.contains("side-lab")) lab.classList.add("lb-hidelab");
      sbox.classList.add("lb-search");
      /* Version 10: a phone has one line, so the search goes there as a round
         magnifier (see "the phone's magnifier" below); a desktop keeps its own
         line under Sort */
      /* Version 11: a desktop has it on the Sort line too, stretched between
         the sort pills and grid/list (ChewZ, 2026-12-23) */
    }

    if (phone) {
      var pb = ROOT.querySelector(".mob-ctrl .pickbox");
      if (pb) ctrls.appendChild(phoneSeries(pb));
    }
    /* Version 9: no Series menu on a desktop. The rail beside the Library
       is the same list, always open, and the menu's list spread over it. */
    /* sky v1: the rail is gone on a desktop, so the Series menu comes back */
    if (!phone && ROOT.querySelector(".side [data-filter]")) ctrls.appendChild(deskSeries());
    ctrls.appendChild(sortPills(phone));
    ctrls.appendChild(adultPill());

    if (!phone && sbox) ctrls.appendChild(sbox);
    if (phone && sbox) {
      ctrls.appendChild(sbox);
      var x = el("button", "lb-sclose", "\u2715");
      x.type = "button"; x.setAttribute("aria-label", "Close the search");
      ctrls.appendChild(x);
      if (searching || (search && search.value)) bar.classList.add("lb-searching");
    }

    var tog = ROOT.querySelector(phone ? ".mob-ctrl .viewtog" : ".main-bar .viewtog");
    if (tog) { tog.classList.add("lb-view"); ctrls.appendChild(tog); }
    if (phone) bar.classList.add("lb-one");

    bar.appendChild(ctrls);
    if (srow) bar.appendChild(srow);
    /* a plain class for "a series is chosen", so the phone layout does not
       depend on :has(), which older iPhones do not understand */
    if (bar.querySelector(".lb-series.is-set")) bar.classList.add("lb-set");
    /* phone: out of the frozen header, to sit under it */
    var head = phone && lede.parentElement.classList.contains("mob-head") ? lede.parentElement : null;
    if (head) { head.after(lede); if (after !== lede) lede.after(after); }
    lede.before(title);
    after.after(bar);
    /* Version 12: a search that finds nothing says so, instead of leaving the
       page blank under the bar */
    var q = search ? search.value.trim() : "";
    if (n === 0 && q) {
      var em = el("div", "lb-empty");
      em.setAttribute("role", "status");
      em.appendChild(el("p", null, "No story matches \u201c" + q + "\u201d."));
      em.appendChild(el("p", null, "Try a title, a series, or a number from 1 to " + ((typeof STORIES !== "undefined" && STORIES.length) || 130) + "."));
      var cb = el("button", "lb-eclear", "Clear the search");
      cb.type = "button"; cb.setAttribute("data-clear", "1");
      em.appendChild(cb);
      bar.after(em);
    }
    ROOT.classList.add("lb-on");
    measure();
    matchAdultWidth();

    if (hadFocus) {
      search.focus({ preventScroll: true });
      try { search.setSelectionRange(s0, s1); } catch (e) {}
    }
  }

  /* Version 14: the 18+ pill. The cards are only hidden, so nothing has to
     be redrawn: the class goes on the Library, and the pill and the count
     above it are changed where they stand. */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lb18]");
    if (!b || !ROOT.contains(b)) return;
    adultOnly = !adultOnly;
    try { sessionStorage.setItem("roya-18only", adultOnly ? "1" : "0"); } catch (x) {}
    ROOT.classList.toggle("lb-18only", adultOnly);
    /* updated in place: the bar holds the Library's own search, series
       picker and grid/list buttons, so it is never thrown away here */
    b.classList.toggle("is-on", adultOnly);
    b.setAttribute("aria-pressed", String(adultOnly));
    var phone = !!ROOT.querySelector(".mob-ctrl");
    var cards = [].slice.call(ROOT.querySelectorAll(phone ? ".mob-grid > .mcard" : ".main .grid > .bcard"));
    var n = adultOnly ? cards.filter(isAdultCard).length : cards.length;
    var t = ROOT.querySelector(".lb-title");
    if (t) {
      var nn = t.querySelector(".lb-n"), w = t.querySelector(".lb-w");
      if (nn) nn.textContent = String(n);
      if (w) w.textContent = n === 1 ? "story" : "stories";
      t.setAttribute("aria-label", n + (n === 1 ? " story" : " stories"));
    }
  });

  /* where the frozen band above the bar ends */
  /* The phone header is not a fixed height: once the page scrolls, its logo
     row folds down (and the imprint line goes), so it ends ~35px higher than
     it does at the top. Measured once, the bar stuck where the tall header
     ended and cards showed through the gap. A ResizeObserver on the header
     re-measures every time it changes height, folding and unfolding included;
     the header is re-drawn with the stage, so the observer moves to the new one. */
  var watched = null;
  var ro = window.ResizeObserver ? new ResizeObserver(function () { setTop(); }) : null;
  function setTop() {
    var head = watched;
    if (!head || !head.isConnected) return;
    var top = parseFloat(getComputedStyle(head).top) || 0;
    var v = Math.round(top + head.getBoundingClientRect().height) + "px";
    if (ROOT.style.getPropertyValue("--lb-top") !== v) ROOT.style.setProperty("--lb-top", v);
  }
  function measure() {
    var head = ROOT.querySelector(".mob-head") || ROOT.querySelector(".dnav");
    if (!head) return;
    if (head !== watched) {
      if (ro && watched) ro.unobserve(watched);
      watched = head;
      if (ro) ro.observe(head);
    }
    setTop();
  }
  window.addEventListener("resize", measure);
  /* belt and braces where ResizeObserver is missing: check on scroll too */
  if (!ro) ROOT.addEventListener("scroll", setTop, { passive: true });

  /* ── typing (Version 12) ──
     The Library redraws its whole page for every change to the search, and
     that redraw throws the box away and builds a new one, which on an iPhone
     stutters the keyboard and resets its word suggestions after every letter.
     So the letters are held here: the Library hears about them once typing
     pauses for a quarter of a second (or at once when the box is emptied, or
     on Return). Capture phase, so this runs before the Library's own handler. */
  var typeTimer = null;
  function sendSearch() {
    typeTimer = null;
    var f = document.getElementById("libSearch");
    if (!f) return;
    var ev = new Event("input", { bubbles: true });
    ev.lbSent = true;
    f.dispatchEvent(ev);
  }
  document.addEventListener("input", function (e) {
    if (!e.target || e.target.id !== "libSearch" || e.lbSent) return;
    e.stopImmediatePropagation();
    clearTimeout(typeTimer);
    if (!e.target.value) { sendSearch(); return; }
    typeTimer = setTimeout(sendSearch, 260);
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.id === "libSearch" && typeTimer) {
      clearTimeout(typeTimer); sendSearch();
    }
  }, true);

  /* ── the phone's magnifier (Version 10, ChewZ's option 1) ──
     Closed, the search is a round magnifier at the end of the one line; the
     input is still there, invisible over it, so a tap lands in the field and
     the keyboard opens at once. Focus opens it across the line (lb-searching),
     with a ✕ that empties and closes it; leaving it empty closes it. A search
     with words in it stays open. "searching" is kept here because the library
     redraws the bar on every keystroke. (Brought back from Version 7.) */
  var searching = false;
  var closingUntil = 0;   /* the library re-focuses the field after the redraw an emptied search causes */
  function barNow() { return ROOT.querySelector(".lb-bar"); }
  document.addEventListener("focusin", function (e) {
    if (!e.target || e.target.id !== "libSearch") return;
    if (Date.now() < closingUntil) { e.target.blur(); return; }
    var b = barNow();
    if (!b || !b.classList.contains("lb-one")) return;
    searching = true; b.classList.add("lb-searching");
  });
  document.addEventListener("focusout", function (e) {
    if (e.target && e.target.id === "libSearch" && !e.target.value) {
      setTimeout(function () {
        if (document.activeElement && document.activeElement.id === "libSearch") return;
        searching = false; var b = barNow(); if (b) b.classList.remove("lb-searching");
      }, 150);
    }
  });
  document.addEventListener("click", function (e) {
    var x = e.target.closest && e.target.closest(".lb-sclose");
    if (!x) return;
    e.preventDefault();
    var s = document.getElementById("libSearch");
    closingUntil = Date.now() + 600;
    searching = false;
    var b = barNow(); if (b) b.classList.remove("lb-searching");
    if (s) {
      s.blur();                     /* first, so the redraw does not hand focus back */
      clearTimeout(typeTimer); typeTimer = null;
      if (s.value) { s.value = ""; sendSearch(); }
    }
    searching = false;
    b = barNow(); if (b) b.classList.remove("lb-searching");
  });

  function run() {
    if (busy) return;
    busy = true;
    try { apply(); } finally { busy = false; }
  }

  /* the desktop menu is ours: open and close it here, and close it on
     any choice or any press elsewhere */
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-lbpick]");
    if (t) { e.preventDefault(); e.stopPropagation(); deskOpen = !deskOpen; rebuild(); return; }
    if (deskOpen && !(e.target.closest && e.target.closest(".lb-series .pick-list"))) { deskOpen = false; rebuild(); }
    if (deskOpen && e.target.closest && e.target.closest(".lb-series [data-filter]")) deskOpen = false;
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && deskOpen) { deskOpen = false; rebuild(); }
  });

  function rebuild() {
    var old = ROOT.querySelector(".lb-series");
    if (!old || ROOT.querySelector(".mob-ctrl") || !old.querySelector("[data-lbpick]")) return;
    old.replaceWith(deskSeries());
  }

  new MutationObserver(function () { run(); }).observe(ROOT, { childList: true, subtree: true });
  run();
})();
