/* ============================================================
   Version 97 · last updated 2027-01-01 18:28 PST — window.recordRoom.close(): the Library's Back line can leave Songs for the screen before it
   Before: Version 96 · last updated 2026-12-27 13:01 PST — Listen/reader: every jump goes through readerSeek, so a chapter, a tapped sentence or the seek strip chosen before the recording has loaded (an iPhone loads nothing until play) is no longer lost or overwritten by the saved place; the highlight and Back to the narration follow the voice again
   Before: Version 95 · last updated 2026-12-26 07:46 PST — Songs: track numbers shown as 01, 02…
   Before: Version 94 · last updated 2026-12-25 17:30 PST — Recommended: No. 126's note ends "Book one of the Mother Tongue series."; Songs: under each album the sound line and the Lyrics by Chew Z credit are gone (the top of the page says both); a Persian song shows its English meaning only, no transliteration
   Before: Version 93 · last updated 2026-12-25 05:12 PST — Songs: the album in the middle of the shelf opens full screen when pressed, in landscape on a phone (the series paintings' full-screen view, window.royaFullPicture); each album's panel opens with a line about its cover (a.cover); a Persian song shows its transliteration beside its meaning
   Before: Version 92 · last updated 2026-12-23 09:24 PST — window.recordRoom.play(cat): a song played in the bar at the foot of the page without opening Songs (for assets/booksong)
   Before: Version 91 · last updated 2026-12-23 06:34 PST — the narration bar shows hours and minutes only (16:06 / 0:25), no seconds (fmtHM)
   Before: Version 90 · last updated 2026-12-23 05:01 PST — the opening page's pictures (scenes, shelf, stage, All Covers) wait until that page is actually on show, so none of them download behind the Library (whenPageShows)
   Before: Version 89 · last updated 2026-12-22 08:16 PST — Pick a mood: No. 126's note names the books that continue it, Nos. 129 and 130
   Before: Version 88 · 2026-12-21 21:37 PST — Start a series: The Mother Tongue's minimal noir painting (series-mothertongue-row-6)
   Before: Version 87 · last updated 2026-12-21 20:03 PST — Start a series: The Mother Tongue's painting, cleaned up and upscaled (series-mothertongue-row-5)
   Before: Version 86 · last updated 2026-12-21 19:35 PST — Start a series: The Mother Tongue's new painting (series-mothertongue-row-3)
   Before: Version 85 · last updated 2026-12-21 11:20 PST — the series paintings open full screen in landscape: the device's own full screen and a turned screen where allowed, a quarter-turned picture on a portrait phone otherwise
   Before: Version 84 · last updated 2026-12-21 10:58 PST — Start a series: The Mother Tongue gets its own painting (series-mothertongue-row-2)
   Before: Version 83 · last updated 2026-12-21 07:27 PST — Start a series: The Mother Tongue takes the first row and its painting (series-hungry-row-1); the Hungry Ghosts row is out until it has a painting of its own
   Before: Version 82 · last updated 2026-12-21 07:02 PST — Start a series: Hungry Ghosts (125, 127, 128) with a new line and text; The Mother Tongue (126, 129) added after it, with its own line
   Before: Version 81 · last updated 2026-12-20 07:06 PST — Pick a door: No. 126's card says it is book one of two
   Before: Version 80 · 2026-12-20 06:40 PST — Start a series: Hungry Ghosts' line notes that No. 129 follows No. 126
   Before: Version 79 · 2026-12-19 04:25 PST — Start a series: each series' line says whether its books stand alone or are best read in order (order:; in order: Delgoshā, Unheard House, Anahita)
   Before: Version 78 · 2026-12-16 20:19 PST — Start a series: Hungry Ghosts' new synopsis (Budai and the gaki; pain, seduction, pleasure, grief; ends "even as we are taught to hide them")
   Before: Version 77 · 2026-12-16 09:49 PST — Listen/reader: scrolling by hand stops the page following the narration (a pill leads back); a Chapters list jumps the page and the recording to any heading
   Before: Version 76 · 2026-12-15 20:52 PST — Start a series: Hungry Ghosts moved to the top, above Here Be Delos
   Before: Version 75 · 2026-12-15 20:46 PST — Start a series: Hungry Ghosts, last, with its own plate (series-hungry-row-1) and its line: a thread through a needle's eye, with a travelling glint; an 18+ seal beside an adult series' title (adult: true)
   Before: Version 74 · 2026-12-12 05:40 PST — Download the recording saves the file again on a phone that had already played the book (?dl=2 past the browser's 30-day copy)
   Before: Version 73 · 2026-12-12 05:33 PST — listening while browsing: the reader's ⌄ puts a narrated book into a bar at the foot of the page; the phone's lock screen shows the book, not the last song
   Before: Version 72 · 2026-12-11 18:18 PST — Pick a mood, 126: new synopsis (option 1) and an 18+ line under it
   Before: Version 71 · 2026-12-11 17:20 PST — Pick a mood, Transgressive: 8, 113, 126 (113 takes 40's row, 126 takes 106's)
   Before: Version 70 · 2026-12-03 13:16 PST — Play album (and Lyrics) bring back a closed player bar when the album's song is already cued
   Before: Version 69 · 2026-12-03 13:12 PST — the Persian album's " · Persian" is its own span (hidden on desktop)
   Before: Version 68 · 2026-12-03 12:57 PST — an album's sound (`sound` in songs.js) gets its own line under the album title
   Before: Version 67 · 2026-12-03 06:42 PST — each album cover carries its title as a label (the caption under it is hidden)
   Before: Version 66 · 2026-12-01 21:52 PST — Play album carries a play mark (the soft-pill album buttons)
   Before: Version 65 · 2026-12-01 21:35 PST — on a desktop the LYRICS tag sits right after the song's name; on a phone it stays beside the length
   Before: Version 64 · 2026-11-30 06:55 PST — the Lyrics button is a small tag beside each song's length, no longer three lines after the title
      (v32 was the first stamp on this file)
   This file builds the story list from stories.js and runs
   the page's behaviour. You should never need to edit it —
   add books in stories.js instead.

   What it does:
   1. Builds the sidebar list from the STORIES array.
      Files are found by each book's series number: book 27
      uses covers/27.jpg (zero-padded under 10) and the PDF 27.pdf,
      which lives on Backblaze — see pdfUrl() and assets/pdfs/pdfs.js.
   2. Hovering a book shows its synopsis under the list and its
      cover LARGE in the middle of the page; moving away brings
      the theme text back. (On phones, tapping the title expands
      the synopsis inline instead.)
   3. Hovering About or Author's Notes in the nav reveals those
      texts; moving away brings the theme text back.
   4. The speaker button plays assets/ambient-tearoom.mp3, if present.

   Door, Room and Key read widest to narrowest. Only Door is a menu:
   at nine rooms and thirty-five keys the other two had stopped being
   a choice and become a list, so they now appear beside each book
   instead. Door and Room take their one-line meanings from GLOSSARY;
   Key is derived from the "key" field, split at the em dash — the
   name before it, the description after.

   Note: one DOM id and CSS class still carry the older word
   "substance" (#ftSubstance, .feature-substance). They are only
   handles. What they hold is the Door / Room / Key block.
   ============================================================ */

(function () {
  "use strict";

  /* A book's PDF. The PDFs live on Backblaze B2, not in the repo (v60);
     assets/pdfs/pdfs.js holds the address and loads before this file. */
  function pdfUrl(n) {
    return window.CHEWZ_PDF ? window.CHEWZ_PDF.href(n) : "pdfs/" + n + ".pdf";
  }

  /* ---- 1. Build the list from stories.js ------------------- */

  var panels    = document.querySelectorAll(".panel");
  var navLinks  = document.querySelectorAll("[data-stage]");
  var canHover  = window.matchMedia("(hover: hover)").matches;
  var easel     = document.getElementById("easelImg");
  var easelSet  = document.getElementById("easelSet");
  var easelWants = "";       /* the cover the stage is waiting for */
  var feature   = document.getElementById("feature");
  var ftMeta    = document.getElementById("ftMeta");
  var ftText    = document.getElementById("ftText");
  var ftLink    = document.getElementById("ftLink");
  var hideTimer = null;
  var navHideTimer = null;   /* separate clock for the nav links, below */

  var TRIOS = (typeof TRILOGIES !== "undefined") ? TRILOGIES : [];

  /* Which series a book belongs to, and where it stands in it. Built
     once: a row needs to say "Les Folies, the second of three" without
     the reader having to remember what heading they scrolled past. */
  var SERIES_OF = {};

  TRIOS.forEach(function (t) {
    (t.books || []).forEach(function (n, i) {
      SERIES_OF[n] = {
        title: t.title,
        place: String(i + 1),
        of: t.books.length,
        /* Whether the row says which one of how many. A cycle that has
           to be read in order earns it; a group of standalones does
           not, and saying "2 of 4" of books that share nothing but a
           preoccupation tells a reader they have started in the wrong
           place. Set per series in stories.js. */
        numbered: t.numbered !== false,
        first: i === 0,
        last: i === t.books.length - 1
      };
    });
  });
  var trioByFirst = {}, inTrio = {};
  TRIOS.forEach(function (t) {
    trioByFirst[t.books[0]] = t;
    t.books.forEach(function (n) { inTrio[n] = true; });
  });

  /* Pictures are requested by plain filename, so replacing one — a new
     series banner, a new scene — leaves every returning reader looking
     at the copy their browser already holds. The three ?v= links in
     index.html never covered this, because they only tag the stylesheet
     and the two scripts.

     The number is read off this script's own src rather than typed
     again here, so raising the cache-buster in index.html, which is
     already the habit after any change, now refreshes the artwork too
     and there is no second number to remember. */
  var ASSET_V = (function () {
    var el = document.currentScript ||
             document.querySelector('script[src*="script.js"]');
    var m = el && el.getAttribute("src") &&
            el.getAttribute("src").match(/[?&]v=([^&]+)/);
    return m ? m[1] : "";
  })();

  function stamped(url) {
    if (!ASSET_V || !url || /^(data:|https?:)/.test(url)) return url;
    return url + (url.indexOf("?") === -1 ? "?v=" : "&v=") + ASSET_V;
  }

  function coverFor(n) { return "covers/" + String(n).padStart(2, "0") + ".jpg"; }

  /* The shelf row and the series heads draw the cover at thumbnail size —
     111 CSS px at the widest (a 430px phone), 72 on a desktop — and were
     fetching the full 800px cover to do it, about 240 KB a book. These are
     360px webp, which covers the worst case (334px, a 430px viewport at
     3x) with room to spare, at roughly 24 KB. Everything that shows a
     cover LARGE — the zoom, the gallery, the feature panel — still asks
     for covers/NN.jpg and is untouched. A book with no thumbnail falls
     back to that full cover, so the set need not be complete. */
  function thumbFor(n) { return "covers/thumb/" + String(n).padStart(2, "0") + ".webp"; }

  /* The full-size zoom view can show more than the shelf thumbnail
     does: a second 3D render, front-and-spine beside the back cover,
     in one landscape image. Same numbering as the covers themselves.
     Not every book need have one — the zoom view falls back to the
     ordinary cover if this 404s, see openCover below. */
  function pairCoverFor(n) { return "covers/pairs/" + String(n).padStart(2, "0") + ".jpg"; }

  /* Split a title that carries its Persian into the two scripts, so
     each can be given a line of its own. Everything up to the first
     Arabic letter is the English; everything from there is the
     Persian. Any separator left stranded on the end of the English —
     the middle dot in "From the Delgosha \u00b7 az Delgosha" — comes off
     with it, because a separator earns its keep on one line and
     dangles on two. A title with no Persian in it is not split. */
  function splitScripts(str) {
    var m = /[\u0600-\u06FF\u0750-\u077F]/.exec(str || "");
    if (!m) return null;
    var en = str.slice(0, m.index).replace(/[\s\u00b7\u2013\u2014\-:,]+$/, "");
    var fa = str.slice(m.index).trim();
    return en && fa ? { en: en, fa: fa } : null;
  }


  /* ---- Artwork: WebP first, the original as a safety net --------------
     Every painting on the site is a photograph-like image, and WebP
     carries those at roughly half the bytes of a JPEG and a twentieth
     of a PNG with no visible difference. Rather than rename anything
     in the markup, each picture asks for the .webp beside it and drops
     back to the file actually named if that is not there yet.

     This means the site behaves identically before and after the
     conversion script has been run — the only cost while the .webp
     files are missing is one failed request per picture, which the
     browser then remembers for the rest of the visit.

     order:  <name>.webp  ->  <name>.jpg|.png  ->  the book's cover
                                                ->  nothing at all */
  function webpTwin(url) {
    return url ? url.replace(/\.(jpe?g|png)$/i, ".webp") : url;
  }

  /* The Roya Library opens over this page and covers it completely, but the
     browser cannot tell: a lazy picture near the top of a covered page still
     downloads and still sits in memory. So every picture loadArt() hands out
     waits here until this page is the one on show. The Library marks <body>
     with .rl-on for as long as it is open. Without that mark once the page is
     ready (the Library switched off, or its file failed to load), or as soon
     as the mark goes, everything waiting is asked for at once, and
     loading="lazy" takes over from there. */
  var whenPageShows = (function () {
    var waiting = [], showing = false;

    function check() {
      if (showing || document.body.classList.contains("rl-on")) return;
      showing = true;
      watch.disconnect();
      waiting.forEach(function (fn) { fn(); });
      waiting = [];
    }

    /* The Library's own script runs after this one, so the first look has
       to wait until every script on the page has had its turn. */
    var watch = new MutationObserver(check);
    function begin() {
      watch.observe(document.body, { attributes: true, attributeFilter: ["class"] });
      check();
    }
    if (document.readyState === "complete") begin();
    else document.addEventListener("DOMContentLoaded", begin);

    return function (fn) { if (showing) fn(); else waiting.push(fn); };
  })();

  function loadArt(img, original, lastResort) {
    if (!img || !original) return;

    var chain = [];
    var webp = webpTwin(original);
    if (webp !== original) chain.push(webp);
    chain.push(original);
    if (lastResort && lastResort !== original) chain.push(lastResort);

    var at = 0;
    img.decoding = "async";
    img.addEventListener("error", function () {
      at += 1;
      if (at < chain.length) { img.src = stamped(chain[at]); return; }
      /* Out of fallbacks. Flagged rather than removed here, so a caller
         that wants to take away more than the picture — a banner row
         dropping its whole frame — can act on the last failure instead
         of on the first. */
      img.dataset.artDone = "1";
      img.remove();
    });
    whenPageShows(function () { img.src = stamped(chain[0]); });
  }

  /* The folder index.html is served from, with a trailing slash. At
     the domain root this is just "/", but it keeps share links right
     if the site is ever previewed from a subfolder. */
  function basePath() {
    return location.pathname.replace(/[^/]*$/, "");
  }

  /* The one-line meaning beside each Door and Room. Optional: a name
     with no entry in GLOSSARY just shows on its own. */
  var GLOSS = (typeof GLOSSARY !== "undefined") ? GLOSSARY : {};

  /* Room and Key are both written as "Name — what it's like". They
     belong to one book each, so there is no shared list behind them —
     each field carries its own meaning, split here at the em dash. */
  function splitPair(v) {
    if (!v) return null;
    var parts = String(v).split(" \u2014 ");
    return { name: parts[0].trim(), gloss: parts.slice(1).join(" \u2014 ").trim() };
  }

  /* Door, Room and Key as three labelled lines. Room and Key are no
     longer menus — there are far too many of each to pick from — so
     this is where a reader meets them: beside the cover, for the book
     actually in front of them. Built once, used on the stage and in
     the phone's inline synopsis both. */
  /* The three readings, as a band of their own: a name, three squares
     with the level filled in, and the words for that level. Kept apart
     from the Door / Room / Key block above it, because it answers a
     different question — not what the book is, but what it will do to
     you. A book with no notes simply gets no band. */
  function notesEl(s) {
    var scales = (GLOSS.notes || []);
    if (!s || !Array.isArray(s.notes) || !scales.length) return null;

    var wrap = document.createElement("div");
    wrap.className = "notes";

    scales.forEach(function (scale, i) {
      var level = s.notes[i];
      if (!level) return;

      var row = document.createElement("div");
      row.className = "note-row";

      /* A button, not a span: the label explains what the dial measures,
         which a reader needs on a pointer and on a phone alike. Hover
         opens it on a mouse; a tap opens it on touch. */
      var name;
      if (scale.about) {
        name = document.createElement("button");
        name.type = "button";
        name.className = "note-name caps has-about";
        name.setAttribute("aria-expanded", "false");

        var about = document.createElement("span");
        about.className = "note-about";
        about.textContent = scale.about;

        var label = document.createElement("span");
        label.textContent = scale.name;

        name.append(label, about);
        name.addEventListener("click", function (e) {
          e.stopPropagation();
          var open = name.getAttribute("aria-expanded") === "true";
          /* One at a time — two open bubbles would overlap. */
          wrap.querySelectorAll(".has-about[aria-expanded='true']")
              .forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
          name.setAttribute("aria-expanded", open ? "false" : "true");
        });
      } else {
        name = document.createElement("span");
        name.className = "note-name caps";
        name.textContent = scale.name;
      }

      var meter = document.createElement("span");
      meter.className = "note-meter";
      meter.setAttribute("role", "img");
      meter.setAttribute("aria-label", scale.name + ": " + level + " of 3");
      for (var k = 1; k <= 3; k++) {
        var box = document.createElement("span");
        box.className = "note-box" + (k <= level ? " is-lit" : "");
        meter.append(box);
      }

      var word = document.createElement("span");
      word.className = "note-word";
      word.textContent = scale.levels[level - 1] || "";

      row.append(name, meter, word);
      wrap.append(row);
    });

    return wrap.childNodes.length ? wrap : null;
  }

  function triadEl(s) {
    var wrap = document.createElement("div");
    wrap.className = "tri";
    var rp = splitPair(s.room), kp = splitPair(s.key);
    var rows = [
      ["Door", s.door,             (GLOSS.doors || {})[s.door]],
      ["Room", rp ? rp.name : "",  rp ? rp.gloss : ""],
      ["Key",  kp ? kp.name : "",  kp ? kp.gloss : ""]
    ];
    rows.forEach(function (r) {
      if (!r[1]) return;
      var row = document.createElement("span");
      row.className = "tri-row";
      var term = document.createElement("span");
      term.className = "tri-term caps";
      term.textContent = r[0];
      var def = document.createElement("span");
      def.className = "tri-def";
      def.textContent = r[2] ? r[1] + " \u2014 " + r[2] : r[1];
      row.append(term, def);
      wrap.append(row);
    });
    return wrap;
  }

  /* ---- Deep links -----------------------------------------
     Every book gets its own address: #04-the-weeping-hour.
     Clicking a title pins that book and writes the hash, so the
     link can be shared and re-opened straight onto the story. */

  function slugFor(s) {
    return String(s.num).padStart(2, "0") + "-" +
      s.title.toLowerCase()
        .replace(/['\u2019]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
  }

  function trioSlug(t) {
    return (t.books.length === 3 ? "triptych-" : "series-") +
      t.title.toLowerCase()
        .replace(/['\u2019]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
  }

  /* ---- Reading time ---------------------------------------
     "31,500 words" tells a writer something; "about 2 hours"
     tells a reader something. 200 wpm is a more generous estimate
     than the 250 this used to run at — comfortable literary-fiction
     pace rather than a brisk one; a page is counted as roughly 275
     words. */

  function readingTime(words) {
    if (!words) return "";
    var n = parseInt(String(words).replace(/[^0-9]/g, ""), 10);
    if (!n) return "";
    if (/page/i.test(words)) n = n * 275;
    var mins = Math.round(n / 200);
    if (mins < 60) return mins + " min read";
    var hrs = mins / 60;
    /* Round to the nearest half hour — false precision helps nobody. */
    var rounded = Math.round(hrs * 2) / 2;
    return (rounded % 1 ? rounded.toFixed(1) : rounded) +
      (rounded === 1 ? " hour read" : " hours read");
  }

  /* The stage rests on About: it's the reader's guide, so a first
     visit lands on it and every hover returns to it. Hovering a book
     or opening the Notes swaps it out; letting go brings it back. */
  var stage = document.querySelector(".stage");
  var DEFAULT_PANEL = "panel-about";
  var pinned = null;   /* the book or group currently held on the stage */

  /* The stage scrolls, and About is long enough to scroll a long
     way. A reader who has gone down the Pick a Door list and then
     opens the Notes was being shown the middle of nothing: the new
     panel is short, it starts at the top of the stage, and the
     stage was still parked a thousand pixels below it.

     So the stage returns to the top whenever what stands on it
     changes. "auto" rather than "smooth": this is a cut between two
     things, not a journey, and a half-second glide down the length
     of the About panel is a worse answer than simply being there.

     Guarded, because on a phone the stage does not scroll — it is
     overflow: visible and the page scrolls instead, and resetting
     that would throw the reader back to the masthead. */
  function stageToTop() {
    if (!stage) return;
    if (stage.scrollHeight > stage.clientHeight + 1) {
      stage.scrollTop = 0;
    }
  }

  function showPanel(id) {
    var wasFeature = feature.classList.contains("show");
    feature.classList.remove("show");

    var activate = function () {
      if (feature.classList.contains("show")) return;  /* superseded */
      panels.forEach(function (p) {
        p.classList.toggle("is-active", p.id === id);
      });
      stageToTop();
    };

    /* If the cover was up, let it fade before the text arrives,
       so the two never sit on top of each other. */
    if (wasFeature) setTimeout(activate, 300); else activate();
  }

  /* The Door / Room / Key block under a book's synopsis on the stage.
     A book missing all three simply doesn't get one. */
  var ftSub = document.getElementById("ftSubstance");

  function setTriad(s) {
    if (!ftSub) return;
    ftSub.textContent = "";
    if (!s || (!s.door && !s.room && !s.key)) { ftSub.hidden = true; return; }
    ftSub.hidden = false;
    /* Notes above the triad, as in the shelf below: whether a book is
       for you, then where it sits in the Reach. */
    var n = notesEl(s);
    if (n) ftSub.append(n);
    ftSub.append(triadEl(s));
  }

  function showFeature(s, num, pdf, cover) {
    clearTimeout(hideTimer);
    feature.classList.remove("trio");
    ftLink.style.display = "";
    panels.forEach(function (p) { p.classList.remove("is-active"); });

    ftMeta.textContent = num + " \u00b7 " + s.title +
      (s.words ? " \u00b7 " + s.words : "") +
      (readingTime(s.words) ? " \u00b7 " + readingTime(s.words) : "");
    ftText.textContent = s.synopsis;
    setTriad(s);
    ftLink.setAttribute("href", pdf);
    ftLink.setAttribute("target", "_blank");
    ftLink.setAttribute("rel", "noopener");

    /* And the other way round: a series leaves its row of spines
       behind, so clear those before the single cover goes back up. */
    easelSet.textContent = "";
    easelSet.removeAttribute("data-count");
    easelSet.classList.remove("many");

    easel.style.display = "";
    easel.alt = s.title + " — cover";
    easelCaption = num + " \u00b7 " + s.title;
    var stampedCover = stamped(cover);
    /* A shared link sets the stage behind the Library; its cover waits with
       the rest, and only the last one asked for is ever fetched. */
    easelWants = stampedCover;
    whenPageShows(function () {
      if (easelWants !== stampedCover) return;
      if (easel.getAttribute("src") !== stampedCover) easel.src = stampedCover;
    });

    feature.classList.add("show");
    stageToTop();
  }

  /* The small line above a group's title. stories.js can set its own
     with a "label" field. Leave the field out and a group of three
     says "A Triptych", anything else "A Series". Set it to an empty
     string and no label is shown at all. */
  function groupLabel(t) {
    if (typeof t.label === "string") return t.label;
    return t.books.length === 3 ? "A Triptych" : "A Series";
  }

  function showTrilogy(t) {
    clearTimeout(hideTimer);
    panels.forEach(function (p) { p.classList.remove("is-active"); });
    feature.classList.add("trio");

    var lab = groupLabel(t);
    ftMeta.textContent = lab ? lab + " \u00b7 " + t.title : t.title;
    ftText.textContent = t.synopsis;
    setTriad(null);
    ftLink.style.display = "none";

    /* Put the single cover away. It belongs to whichever book was on
       the stage a moment ago, and nothing here was clearing it — so
       opening a series after looking at a book left that book's cover
       standing beside the series' own synopsis, which is how Black
       Out came to be illustrating Thursday Nights. showFeature turns
       it back on, so this only has to hide it. */
    easel.style.display = "none";
    easelWants = "";
    easel.removeAttribute("src");

    /* Built fresh each time, so a group can hold any number of books.

       "many" rather than a count, for the same reason the shelf row
       uses it: the stylesheet used to name data-count 4 and 5, and
       when the Delgoshā reached six those rules simply stopped
       matching. The set kept the triptych's large covers on one
       unwrapped line, overran the stage and was pushed below the
       synopsis — a series growing by one book should not be able to
       do that. Over three is over three, at any number. */
    easelSet.textContent = "";
    easelSet.setAttribute("data-count", t.books.length);
    easelSet.classList.toggle("many", t.books.length > 3);
    t.books.forEach(function (n) {
      var im = document.createElement("img");
      im.alt = "";
      im.addEventListener("error", function () { im.remove(); });
      whenPageShows(function () { im.src = stamped(coverFor(n)); });
      easelSet.append(im);
    });

    feature.classList.add("show");
  }

  /* Leaving a book starts a short grace period, so the reader can
     move the mouse onto the feature and click the PDF link.

     Then the stage goes back to About — always. It used to fall back
     to the pinned book instead, which is why a book's synopsis could
     seem stuck: clicking a title pins it, and from that point every
     hover-away restored the pin rather than the guide. Nothing was
     holding on to the hover; the pin was being put back.

     So a pinned book is let go here rather than restored. unpin()
     clears the marker on the row and the address in the bar as well,
     so nothing is left half-held: what the reader sees, the row and
     the URL all say the same thing.

     Pinning still does its job everywhere it matters — a book is
     still pinned when the page is opened on its own address, so a
     shared link lands on the book. And the SHARE button beside each
     row is the real way to get that address; it does not depend on
     this at all. */
  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (pinned) unpin(); else showPanel(DEFAULT_PANEL);
    }, 400);
  }

  feature.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
  feature.addEventListener("mouseleave", scheduleHide);

  var easelCaption = "";
  makeCoverOpen(easel, "");
  easel.addEventListener("click", function () {
    if (easelCaption && lightboxCap) lightboxCap.textContent = easelCaption;
  });

  easel.addEventListener("error", function () {
    /* Missing cover: show the synopsis alone */
    easel.style.display = "none";
  });

  var PDF_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"' +
    ' aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0' +
    ' 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>';

  var READ_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"' +
    ' aria-hidden="true"><path d="M12 6.5v13"/>' +
    '<path d="M12 6.5C10.5 5 8.5 4.5 6 4.5H3v13h3c2.5 0 4.5.5 6 2"/>' +
    '<path d="M12 6.5C13.5 5 15.5 4.5 18 4.5h3v13h-3c-2.5 0-4.5.5-6 2"/></svg>';

  var SHARE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"' +
    ' aria-hidden="true"><circle cx="18" cy="5" r="3"/>' +
    '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>' +
    '<path d="M8.6 10.5l6.8-4"/><path d="M8.6 13.5l6.8 4"/></svg>';

  var AUDIO_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"' +
    ' aria-hidden="true">' +
    '<path d="M3.1 13.2a8.9 8.9 0 0 1 17.8 0"/>' +
    '<path d="M5.6 13.2a6.4 6.4 0 0 1 12.8 0"/>' +
    '<path d="M6.2 14.2H4.6a2.2 2.2 0 0 0-2.2 2.2v1.9a2.2 2.2 0 0 0 2.2 2.2h1.6"/>' +
    '<rect x="6.2" y="13.3" width="3" height="7.5" rx="1.5"/>' +
    '<path d="M17.8 14.2h1.6a2.2 2.2 0 0 1 2.2 2.2v1.9a2.2 2.2 0 0 1-2.2 2.2h-1.6"/>' +
    '<rect x="14.8" y="13.3" width="3" height="7.5" rx="1.5"/></svg>';

  /* The two icons are not self-explanatory — one opens the PDF, one
     unfolds the synopsis — so each carries a word underneath. */
  function iconLabel(text) {
    var el = document.createElement("span");
    el.className = "icon-label caps";
    el.textContent = text;
    return el;
  }

  var list = document.querySelector(".shelf ol");

  /* Filled as the list is built; the filter works from these. */
  var rows      = [];   /* one entry per book row */
  var groupRows = [];   /* one entry per series heading */

  /* ---- Pinning + the address bar --------------------------- */

  var byNum = {}, bySlug = {};
  STORIES.forEach(function (s) {
    byNum[s.num] = s;
    bySlug[slugFor(s)] = { kind: "book", data: s };
  });
  TRIOS.forEach(function (t) { bySlug[trioSlug(t)] = { kind: "trio", data: t }; });

  function restorePinned() {
    if (!pinned) return;
    if (pinned.kind === "trio") { showTrilogy(pinned.data); return; }
    var s = pinned.data;
    var n = String(s.num).padStart(2, "0");
    showFeature(s, n, s.pdf || pdfUrl(n), s.cover || coverFor(s.num));
  }

  function markPinned() {
    document.querySelectorAll(".is-pinned").forEach(function (el) {
      el.classList.remove("is-pinned");
    });
    if (!pinned || !pinned.el) return;
    pinned.el.classList.add("is-pinned");
  }

  function pin(entry, el, writeHash) {
    pinned = { kind: entry.kind, data: entry.data, el: el || null };
    markPinned();
    restorePinned();
    if (writeHash) {
      var slug = entry.kind === "trio"
        ? trioSlug(entry.data) : slugFor(entry.data);
      if (history.replaceState) history.replaceState(null, "", "#" + slug);
      else location.hash = slug;
    }
  }

  function unpin() {
    pinned = null;
    markPinned();
    showPanel(DEFAULT_PANEL);
    if (history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  /* Bringing a book to the reader.

     On a mouse, pinning is right: the stage swaps to the book and the
     panel behind it steps aside. On touch there is no stage feature —
     .feature is display:none below 56rem — so pinning would empty the
     stage and take the About panel with it, leaving nothing behind when
     the reader scrolls back up. There, the row simply unfolds in place
     and the panel is left alone. */
  function revealBook(s, writeHash) {
    var li = document.querySelector('[data-slug="' + slugFor(s) + '"]');

    if (canHover) {
      pin({ kind: "book", data: s }, li, writeHash);
    } else {
      if (li) {
        li.classList.add("open");
        var tb = li.querySelector(".title-btn");
        if (tb) tb.setAttribute("aria-expanded", "true");
      }
      if (writeHash && history.replaceState) {
        history.replaceState(null, "", "#" + slugFor(s));
      }
    }

    if (li && li.scrollIntoView) li.scrollIntoView({ block: "center" });
  }

  /* Scrolling to the book once is not enough on a first visit.

     The covers are lazy, and a picture that has not loaded has no
     height. alignTitles() then re-runs as each one lands and writes
     fresh padding onto every row. So the whole list grows underneath
     the reader after the scroll has already happened, and the book
     slides away from the middle of the screen. The further down the
     list a book sits the more rows there are above it to grow, which
     is why the newest book drifts furthest — and why a second visit,
     with the covers already in cache, lands perfectly and hides the
     fault.

     So the book is held in the middle until the layout stops moving:
     re-centred whenever it has drifted, for a few seconds, and let go
     the instant the reader scrolls, taps or types. Never fights a
     deliberate scroll, and does nothing at all when nothing shifts. */
  function keepCentred(el) {
    if (!el || !el.scrollIntoView) return;
    var stop = false;
    var until = Date.now() + 4000;
    var last = null;
    function release() { stop = true; }
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (t) {
      window.addEventListener(t, release, { once: true, passive: true });
    });
    (function tick() {
      if (stop || Date.now() > until) return;
      var top = el.getBoundingClientRect().top;
      /* Whether it drifted, not whether it is exactly centred. The
         newest book is the last row on the page, so the document often
         cannot scroll far enough to centre it at all — measuring
         against the middle would then correct it every tenth of a
         second, forever, and never once succeed.

         behavior:"auto" on purpose: if the stylesheet ever turns on
         smooth scrolling, a correction mid-glide would read as a page
         that cannot sit still. */
      if (last !== null && Math.abs(top - last) > 2) {
        el.scrollIntoView({ block: "center", behavior: "auto" });
        top = el.getBoundingClientRect().top;
      }
      last = top;
      setTimeout(tick, 100);
    })();
  }

  function openFromHash() {
    var slug = decodeURIComponent(String(location.hash).replace(/^#/, ""));
    if (!slug) return false;
    var entry = bySlug[slug];
    if (!entry) return false;
    var el = document.querySelector('[data-slug="' + slug + '"]');
    if (canHover) {
      pin(entry, el, false);
    } else if (el) {
      /* Touch has no stage: unfold in place, panel untouched. */
      el.classList.add("open");
    }
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ block: "center" });
      keepCentred(el);
    }
    return true;
  }

  function buildTrilogyHead(t) {
    var li = document.createElement("li");
    li.className = "trilogy";
    li.tabIndex = 0;

    var lab = groupLabel(t);
    var label = null;
    if (lab) {
      label = document.createElement("p");
      label.className = "t-label caps";
      label.textContent = lab;
    }

    var title = document.createElement("h2");
    var parts = splitScripts(t.title);
    title.className = "t-title" + (parts ? " has-nastaliq" : "");
    if (parts) {
      /* Two lines, always: the English sets its own, and the Persian
         starts a new one underneath rather than running on from
         wherever the English happened to wrap. Left as one string it
         broke wherever the column ran out — "From the / Delgosha \u00b7
         az / Delgosha" — which put half the Persian on a line with
         English and the other half alone. */
      var en = document.createElement("span");
      en.className = "t-en";
      en.textContent = parts.en;
      var fa = document.createElement("span");
      fa.className = "t-fa";
      fa.setAttribute("dir", "rtl");
      fa.setAttribute("lang", "fa");
      fa.textContent = parts.fa;
      title.append(en, fa);
    } else {
      title.textContent = t.title;
    }

    var syn = document.createElement("div");
    syn.className = "synopsis";

    /* The covers stand beside the heading, in the space that was
       empty — a series should show what is in it before it is opened,
       the same way the rows below show a book by its cover. */
    var head = document.createElement("div");
    head.className = "t-head";

    var words = document.createElement("div");
    words.className = "t-words";
    if (label) words.append(label);
    words.append(title);

    /* A series with a painted banner shows that instead of its spines:
       seven covers in a row would be a row of stamps, where the
       panorama is one picture of the world they share. */
    var set = document.createElement("div");
    if (t.banner) {
      li.classList.add("has-banner");
      set.className = "t-banner";
      var bn = document.createElement("img");
      bn.alt = t.title;
      bn.loading = "lazy";
      bn.setAttribute("fetchpriority", "low");
      /* Through loadArt, so a banner asks for its .webp first like the
         scenes and the series covers already do. A panorama is the
         largest single picture on the shelf — this one is 235 KB as a
         JPEG and 161 KB as WebP — and it was the last thing still
         fetching the heavy file. If neither exists the row drops the
         picture and keeps its spines, which is what it did before. */
      loadArt(bn, t.banner);
      bn.addEventListener("error", function () {
        if (bn.dataset.artDone === "1") set.remove();
      });
      set.append(bn);
    } else {
      set.className = "t-covers" + (t.books.length > 3 ? " many" : "");
      t.books.forEach(function (n) {
        var im = document.createElement("img");
        im.alt = "";
        im.loading = "lazy";
        /* 45 CSS px at the widest — the most oversized picture on the page
           before this. Thumbnail first, full cover as the fallback. */
        loadArt(im, thumbFor(n), coverFor(n));
        set.append(im);
      });
    }

    head.append(words, set);

    var txt = document.createElement("span");
    txt.textContent = t.synopsis;
    syn.append(txt);

    li.append(head, syn);
    li.dataset.slug = trioSlug(t);
    list.append(li);
    groupRows.push({ group: t, el: li });

    li.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;

      if (!canHover) {
        /* Touch: open and close in place. Pinning here would clear the
           stage, and on a phone there is nothing to put in its place. */
        var open = li.classList.toggle("open");
        if (history.replaceState) {
          history.replaceState(null, "",
            open ? "#" + trioSlug(t) : location.pathname + location.search);
        }
        return;
      }

      if (pinned && pinned.kind === "trio" && pinned.data === t) unpin();
      else pin({ kind: "trio", data: t }, li, true);
    });

    if (canHover) {
      li.addEventListener("mouseenter", function () { showTrilogy(t); });
      li.addEventListener("mouseleave", scheduleHide);
      li.addEventListener("focusin", function () { showTrilogy(t); });
      li.addEventListener("focusout", function (e) {
        if (!li.contains(e.relatedTarget)) scheduleHide();
      });
      li.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); }
      });
    }
  }

  /* ---- The order the shelf is built in -----------------------
     A series is one block. It stands where its first book stands and
     holds every book it lists, in the order it lists them — and only
     those. That last part only started mattering when a series
     stopped being consecutive: The Delgoshā Notebooks is 68 and 70,
     and No. 69 sits between them belonging to nothing.

     Walking STORIES straight through put 69 physically inside the
     block, under the heading and between two indented rows, which
     said it was the middle book of a series it has nothing to do
     with. A number is not a membership.

     So members are gathered to their heading, and a book that is not
     one is emitted at its own turn — which, once the block above has
     taken the numbers it owns, puts it directly after the block. It
     costs one book its exact place in the numbering. That is the
     cheaper of the two errors: a reader can see 69 is out of step,
     and could not see that it was never in the series. */
  var SHELF = (function () {
    var out = [], placed = {};
    STORIES.forEach(function (s) {
      if (placed[s.num]) return;
      var t = trioByFirst[s.num];
      if (t) {
        out.push({ head: t });
        t.books.forEach(function (n) {
          if (!byNum[n] || placed[n]) return;
          out.push({ story: byNum[n] });
          placed[n] = true;
        });
        return;
      }
      out.push({ story: s });
      placed[s.num] = true;
    });
    return out;
  })();

  SHELF.forEach(function (entry, i) {
    if (entry.head) { buildTrilogyHead(entry.head); return; }
    var s = entry.story;

    var num   = String(s.num || i + 1).padStart(2, "0");
    var pdf   = s.pdf   || pdfUrl(num);
    var cover = s.cover || "covers/" + num + ".jpg";

    var li = document.createElement("li");
    li.className = "story" + (inTrio[s.num] ? " in-trilogy" : "");

    var row = document.createElement("div");
    row.className = "story-row";

    var numEl = document.createElement("span");
    numEl.className = "num caps";
    numEl.textContent = num;

    var title = document.createElement("h2");
    title.className = "title";

    var titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "title-btn";
    titleBtn.textContent = s.title;
    titleBtn.setAttribute("aria-label", s.title + " \u2014 show on the stage");

    /* A chevron says the title opens. Only where tapping is the way
       in: under a cursor the synopsis arrives on hover, and a mark
       promising something the reader already has would only mislead.
       Marked hidden from screen readers — aria-expanded on the button
       already says the same thing, and says it better. */
    if (!canHover) {
      var caret = document.createElement("span");
      caret.className = "title-caret";
      caret.setAttribute("aria-hidden", "true");
      caret.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
        ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M6 9l6 6 6-6"/></svg>';
      titleBtn.append(caret);
    }

    title.append(titleBtn);

    var head = document.createElement("div");
    head.className = "story-head";
    head.append(title);

    var pdfBtn = document.createElement("a");
    pdfBtn.className = "icon-btn";
    pdfBtn.href = pdf;
    pdfBtn.title = "Read the PDF";
    pdfBtn.setAttribute("aria-label", s.title + " — PDF (opens in a new tab)");
    /* New tab: the reader keeps the room open behind the story. */
    pdfBtn.target = "_blank";
    pdfBtn.rel = "noopener";
    pdfBtn.innerHTML = PDF_ICON;
    pdfBtn.append(iconLabel("PDF"));

    /* The recording, offered as a download beside the PDF — only for
       the books that have one. Most don't yet, so this is absent from
       the column entirely rather than shown disabled. */
    var audioBtn = null;
    if (s.audio) {
      audioBtn = document.createElement("a");
      audioBtn.className = "icon-btn";
      audioBtn.href = s.audio;
      audioBtn.download = "";
      audioBtn.title = "Download the audio";
      audioBtn.setAttribute("aria-label", s.title + " — download the audio");
      audioBtn.innerHTML = AUDIO_ICON;
      audioBtn.append(iconLabel("Audio"));
    }

    /* Title, then the hook and the reading time under it. Thirty-five
       bare titles told a new visitor nothing; this is what they scroll
       past, so it is where the book has to make its case. */
    var main = document.createElement("div");
    main.className = "story-main";
    main.append(head);

    var sub = document.createElement("p");
    sub.className = "story-sub";

    if (s.hook) {
      var hook = document.createElement("span");
      hook.className = "story-hook";
      hook.textContent = s.hook;
      sub.append(hook);
    }
    var rt = readingTime(s.words);
    if (rt) {
      var time = document.createElement("span");
      time.className = "story-time caps";
      time.textContent = rt;
      sub.append(time);
    }
    /* A book inside a series says so on its own row: the heading it
       belongs to may be several screens back by the time it is read,
       and "Doubling Time" sitting under Les Folies looked like a
       fourth Folie. */
    var series = SERIES_OF[s.num];
    if (series) {
      var mark2 = document.createElement("span");
      mark2.className = "story-series caps";
      /* The English half of the name only.

         This line is a footnote on a book's row — it says which
         shelf the book belongs to, under the reading time, in small
         caps at eleven pixels. The series HEADING a few rows up
         carries the Persian, at size, where it can be read; repeating
         it here in nastaliq at this size was a second and worse
         setting of the same words on every row that has a series. The
         name in one script is enough for a footnote.

         splitScripts does the trimming: it hands back the English with
         the separator taken off the end, and the Persian, which is
         dropped. A Latin-only title has no split and is used whole.

         The isolates stay. The title is fenced — U+2068 in front,
         U+2069 behind — and the count is fenced separately. There
         is no right-to-left run left on this line to need them, but
         they cost nothing, and the day a name carries a Persian word
         inside its English half they are what stops "2 of 2" coming
         out as "2 ... OF 2". */
      var sparts = splitScripts(series.title);
      /* An unnumbered series says its name and stops. See numbered in
         SERIES_OF above for why four of them do. */
      var count = series.numbered
        ? " \u00b7 \u2068" + series.place + " of " + series.of + "\u2069"
        : "";
      mark2.textContent = "\u2068" + (sparts ? sparts.en : series.title) +
                          "\u2069" + count;
      sub.append(mark2);
    }

    if (sub.childNodes.length) main.append(sub);

    /* Share: hands over a link that opens straight onto this book.
       The address the site writes when a book is opened is the same
       one used here, so what a reader sends is what they were looking
       at. Where the device has a share sheet it gets used; everywhere
       else the link goes to the clipboard and the label says so. */
    var shareBtn = document.createElement("button");
    shareBtn.className = "icon-btn share";
    shareBtn.type = "button";
    shareBtn.title = "Share this book";
    shareBtn.setAttribute("aria-label", s.title + " — copy a link to this book");
    /* The mark is back: share stands in a column with PDF and Read
       now, and without one of its own its word would not line up with
       theirs. */
    shareBtn.innerHTML = SHARE_ICON;
    var shareLabel = iconLabel("Share");
    shareBtn.append(shareLabel);

    shareBtn.addEventListener("click", function () {
      /* Not the #slug address the site uses for itself. Everything
         after a # stays in the browser and never reaches a server, so
         a preview crawler asking about that link is only ever shown
         the front page — which is why every book used to share the
         same forest picture. /share/<slug>.html is a real page carrying
         this book's cover, and it sends a reader straight on to the
         book. Built by build-share-pages.js. */
      var url = location.origin + basePath() + "share/" + slugFor(s) + ".html";

      /* A word in place of the label, then back — no alert to dismiss
         and nothing that moves the row. */
      var say = function (word) {
        shareLabel.textContent = word;
        shareBtn.classList.add("shared");
        clearTimeout(shareBtn._t);
        shareBtn._t = setTimeout(function () {
          shareLabel.textContent = "Share";
          shareBtn.classList.remove("shared");
        }, 1600);
      };

      if (navigator.share) {
        navigator.share({ title: s.title + " — Chew Z", url: url })
          .catch(function () { /* dismissed: nothing to report */ });
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url)
          .then(function () { say("Copied"); })
          .catch(function () { say("Copy failed"); });
      } else {
        /* Older Safari, and any page not served over https. */
        var tmp = document.createElement("input");
        tmp.value = url;
        document.body.append(tmp);
        tmp.select();
        try { document.execCommand("copy"); say("Copied"); }
        catch (e) { say("Copy failed"); }
        tmp.remove();
      }
    });

    /* Share sits with the reading time rather than under the cover:
       it belongs with the words about the book, and it keeps its place
       when the row opens. Appended here, where the button exists —
       above, var would have handed us an empty box. */
    /* The left margin of the row: the cover. A shelf of books ought to look like
       one — the covers are the reason anybody stops scrolling. */
    var mark = document.createElement("div");
    mark.className = "story-mark";

    var rowImg = document.createElement("img");
    rowImg.className = "row-cover";
    /* stamped(), like every other cover on the page. Without it the
       shelf was the one place a replaced cover never reached: the
       gallery and the feature panel both ask for covers/NN.jpg?v=N and
       pick up new art the moment index.html's ?v= is raised, while this
       row asked for the bare covers/NN.jpg and a returning reader kept
       whatever their browser had cached — indefinitely, and on the most
       visible surface of the three. */
    rowImg.alt = "";
    rowImg.loading = "lazy";
    /* loadArt walks thumbnail -> full cover, and removes the image only
       when both fail — the same end state as the error handler this
       replaces. */
    loadArt(rowImg, thumbFor(s.num), cover);
    /* The zoom view shows the pair render \u2014 front and spine beside
       the back cover \u2014 with the plain cover kept as the fallback if
       that image is missing for this book. */
    /* stamped for the same reason as the row cover above — the
       gallery's zoom already asks for stamped(pairCoverFor(n)) at the
       openCover call further down, so without this the same picture
       was cache-busted from one surface and not the other. */
    var rowPairSrc = stamped(pairCoverFor(s.num));
    makeCoverOpen(rowImg, num + " \u00b7 " + s.title, rowPairSrc, stamped(cover));

    /* A small, visible cue that the cover enlarges \u2014 the row image
       itself has always been clickable, but nothing showed it. Same
       icon and behavior as the All Covers grid's zoom button. */
    var rowZoom = document.createElement("button");
    rowZoom.type = "button";
    rowZoom.className = "row-zoom";
    rowZoom.setAttribute("aria-label", "View the " + s.title + " cover full size");
    rowZoom.title = "View full size";
    rowZoom.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true"><circle cx="10.3" cy="10.3" r="6.3"/>' +
      '<path d="M10.3 7.6v5.4M7.6 10.3h5.4"/>' +
      '<path d="M19.4 19.4l-4.3-4.3"/></svg>';
    rowZoom.addEventListener("click", function (e) {
      e.stopPropagation();
      openCover(rowPairSrc, num + " \u00b7 " + s.title, rowZoom, rowImg.getAttribute("src"));
    });

    mark.append(rowImg, rowZoom);

    /* Read here, rather than downloading the object. First of the two,
       because it is what most people want and the PDF is the keepsake. */
    var readBtn = document.createElement("button");
    readBtn.className = "icon-btn read";
    readBtn.type = "button";
    readBtn.title = "Read here";
    readBtn.setAttribute("aria-label", s.title + " \u2014 read here");
    readBtn.innerHTML = READ_ICON;
    readBtn.append(iconLabel("Read"));
    readBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      openReader(s);
    });

    /* No synopsis button. The title opens the synopsis on touch and
       shows it on the stage under a cursor, so an eye beside it was a
       second way to do a thing already done — and a row has only so
       much room before the controls stop being read at all. The title
       carries the expanded state in its place. */
    var eye = null;
    titleBtn.setAttribute("aria-expanded", "false");

    /* The two things you can do with a book, in one column down the
       right, under its number: download it, or read it here. */
    var acts = document.createElement("div");
    acts.className = "story-acts";
    /* The number crowns the column: the top right was the one piece of
       empty space in the row, and a numbered series should wear its
       numbers where they can be seen. */
    /* PDF, then read, then share at the foot: two ways into the book
       and then the way to hand it on. The number has left this column
       for the title, so the three sit at the top of the row. */
    /* The number closes the column, below the three actions: set
       plainly and large, it reads as the plate number of the volume
       rather than as a fourth thing to press. */
    acts.append(pdfBtn, readBtn);
    if (audioBtn) acts.append(audioBtn);
    acts.append(shareBtn, numEl);

    row.append(mark, main, acts);

    var syn = document.createElement("div");
    syn.className = "synopsis";

    /* No cover here any more — it stands in the row above, and
       repeating it only pushed the reading matter down the screen.
       Door, Room and Key take the full width instead, side by side. */
    var synHead = document.createElement("div");
    synHead.className = "syn-head";
    synHead.append(triadEl(s));

    var synText = document.createElement("span");
    synText.textContent = s.synopsis;
    /* The order a stranger needs, not the order the catalogue was
       built in: what the book is about, then whether it is for them,
       then where it sits in the Reach. The synopsis first because the
       three terms below it name things the reader has not met yet —
       "Halo" means nothing until the story has introduced it. */
    syn.append(synText);

    var notes = notesEl(s);
    if (notes) syn.append(notes);

    syn.append(synHead);

    /* Inside the row, not after it. The row is a grid, and as a child
       the synopsis can take the two left columns on a second line
       while the actions keep the right-hand column beside it — which
       is what closes the gap that opened under a short title when the
       icons were stacked three deep. */
    row.append(syn);

    li.append(row);
    if (series) {
      li.classList.add("in-series");
      if (series.first) li.classList.add("series-first");
      if (series.last) li.classList.add("series-last");
    }

    li.dataset.slug = slugFor(s);
    list.append(li);

    /* Everything a reader might half-remember about this book, in one
       lowercase string: the title, the hook, the synopsis, the room and
       key, its door, its number — and, if it belongs to one, the series
       title, so "unwitnessed" finds all five.

       The series synopsis is deliberately left out. It names Rwanda,
       Ukraine and the rest, which would make a search for "rwanda"
       return the whole cycle instead of the one book set there. */
    var group = null;
    TRIOS.forEach(function (t) { if (t.books.indexOf(s.num) !== -1) group = t; });
    var hay = [s.title, s.hook, s.synopsis, s.room, s.key, s.door, s.words,
               String(s.num), num,
               group ? group.title : ""]
      .join(" ").toLowerCase();

    rows.push({ story: s, el: li, hay: hay });

    /* Clicking the title pins the book to the stage and puts its
       address in the bar, so the link can be copied and shared.
       Clicking it again lets go. */
    titleBtn.addEventListener("click", function () {
      if (!canHover) {
        /* Touch: a plain open/close toggle. Nothing is pinned, so the
           panel on the stage stays where the reader left it. */
        var open = li.classList.toggle("open");
        titleBtn.setAttribute("aria-expanded", open ? "true" : "false");
        if (history.replaceState) {
          history.replaceState(null, "",
            open ? "#" + slugFor(s) : location.pathname + location.search);
        }
        return;
      }
      if (pinned && pinned.kind === "book" && pinned.data === s) unpin();
      else pin({ kind: "book", data: s }, li, true);
    });

    /* ---- 2. Hover behaviour for this book ------------------ */
    if (canHover) {
      li.addEventListener("mouseenter", function () {
        showFeature(s, num, pdf, cover);
      });
      li.addEventListener("mouseleave", scheduleHide);
      li.addEventListener("focusin", function () {
        showFeature(s, num, pdf, cover);
      });
      li.addEventListener("focusout", function (e) {
        if (!li.contains(e.relatedTarget)) scheduleHide();
      });
    }
  });

  /* Door, Room and Key explain themselves on a tap, the way the dials
     under a synopsis do. On a mouse the hover in the stylesheet has
     already done it; this is for the screens that have no hover. */
  document.querySelectorAll(".guide-term").forEach(function (term) {
    term.addEventListener("click", function () {
      var open = term.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".guide-term[aria-expanded='true']")
              .forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      term.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });

  /* An open description closes when the reader looks elsewhere. */
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-about")) {
      document.querySelectorAll(".has-about[aria-expanded='true']")
              .forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    }
    if (!e.target.closest(".guide-term")) {
      document.querySelectorAll(".guide-term[aria-expanded='true']")
              .forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    }
  });

  /* ---- A cover, full size -----------------------------------
     Click rather than hover: a hover-opened overlay flickers as the
     pointer crosses it, and a click works the same on a phone. The
     covers are 1000px wide, so this is the only place their detail is
     actually visible. */

  var lightbox      = document.getElementById("lightbox");
  var lightboxImg   = document.getElementById("lightboxImg");
  var lightboxCap   = document.getElementById("lightboxCap");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxFrom  = null;

  function openCover(src, caption, opener, fallback) {
    if (!lightbox || !src) return;
    lightboxFrom = opener || null;
    /* fallback is the plain cover, offered only when a fancier image
       (the front/back pair render) was asked for instead — if that
       404s, drop back to the cover everyone already has rather than
       leaving the lightbox empty. Cleared before use so a stale
       handler from the previous open can't fire on this one. */
    lightboxImg.onerror = null;
    if (fallback && fallback !== src) {
      lightboxImg.onerror = function () {
        lightboxImg.onerror = null;
        lightboxImg.src = fallback;
      };
    }
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    if (lightboxCap) lightboxCap.textContent = caption || "";
    lightbox.hidden = false;
    document.body.classList.add("gallery-on");
    requestAnimationFrame(function () { lightbox.classList.add("show"); });
    if (lightboxClose) lightboxClose.focus();
  }

  function closeCover() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove("show");
    document.body.classList.remove("gallery-on");
    setTimeout(function () { lightbox.hidden = true; }, 260);
    if (lightboxFrom && lightboxFrom.focus) lightboxFrom.focus();
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target === lightboxImg) closeCover();
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeCover);
  }

  /* Every cover on the page opens it, wherever it happens to sit.
     zoomSrc is optional: pass the pair render and the plain cover
     stays as the fallback if it 404s; leave it out (the easel does)
     and the image opens itself, exactly as before. */
  function makeCoverOpen(img, caption, zoomSrc, fullSrc) {
    if (!img) return;
    img.classList.add("cover-open");
    img.setAttribute("role", "button");
    img.setAttribute("tabindex", "0");
    img.title = "See the cover full size";
    var go = function (e) {
      e.stopPropagation();
      e.preventDefault();
      /* fullSrc, not the img's own src: since the shelf row draws a 360px
         thumbnail, reading the fallback off the element would open that
         thumbnail when a book has no pair render. Callers that pass
         nothing keep the old behaviour. */
      var plain = fullSrc || img.getAttribute("src");
      openCover(zoomSrc || plain, caption, img, zoomSrc ? plain : null);
    };
    img.addEventListener("click", go);
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") go(e);
    });
  }

  /* ---- 3. All Covers --------------------------------------- */

  var gallery      = document.getElementById("gallery");
  var galleryGrid  = document.getElementById("galleryGrid");
  var galleryOpen  = document.getElementById("galleryOpen");
  var galleryClose = document.getElementById("galleryClose");
  var lastFocus    = null;

  function buildGallery() {
    galleryGrid.textContent = "";
    STORIES.forEach(function (s) {
      var n = String(s.num).padStart(2, "0");

      var coverSrc = stamped(s.cover || coverFor(s.num));

      /* A plain wrapper, not itself a button: it holds two separate
         controls — the card (cover, title, time) that goes to the
         book, and a small zoom button riding over the corner of the
         art. A button can't contain another button, so the zoom
         control is this element's second child, not nested inside
         the first — laid over the art with CSS, not the DOM. */
      var card = document.createElement("div");
      card.className = "gcard";

      var open = document.createElement("button");
      open.type = "button";
      open.className = "gcard-open";
      open.setAttribute("aria-label", s.title + " — show on the stage");

      var frame = document.createElement("span");
      frame.className = "gcard-frame";

      var img = document.createElement("img");
      /* Held back like the rest (see whenPageShows). lazy alone is not
         enough here: on a reload the browser fetched all of these, some
         34 MB, for a gallery nobody had opened. */
      whenPageShows(function () { img.src = coverSrc; });
      img.alt = s.title + " — cover";
      img.loading = "lazy";
      img.addEventListener("error", function () { card.classList.add("no-art"); });

      frame.append(img);

      var cap = document.createElement("span");
      cap.className = "gcard-title";
      cap.textContent = n + " \u00b7 " + s.title;

      var meta = document.createElement("span");
      meta.className = "gcard-meta caps";
      meta.textContent = readingTime(s.words);

      open.append(frame, cap, meta);
      open.addEventListener("click", function () {
        closeGallery();
        revealBook(s, true);
      });

      var zoom = document.createElement("button");
      zoom.type = "button";
      zoom.className = "gcard-zoom";
      zoom.setAttribute("aria-label", "View the " + s.title + " cover full size");
      zoom.title = "View full size";
      zoom.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true"><circle cx="10.3" cy="10.3" r="6.3"/>' +
        '<path d="M10.3 7.6v5.4M7.6 10.3h5.4"/>' +
        '<path d="M19.4 19.4l-4.3-4.3"/></svg>';
      zoom.addEventListener("click", function (e) {
        e.stopPropagation();
        openCover(stamped(pairCoverFor(s.num)), n + " \u00b7 " + s.title, zoom, coverSrc);
      });

      card.append(open, zoom);
      galleryGrid.append(card);
    });
  }

  function openGallery() {
    lastFocus = document.activeElement;
    gallery.hidden = false;
    document.body.classList.add("gallery-on");
    requestAnimationFrame(function () { gallery.classList.add("show"); });
    galleryClose.focus();
  }

  function closeGallery() {
    gallery.classList.remove("show");
    document.body.classList.remove("gallery-on");
    setTimeout(function () { gallery.hidden = true; }, 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  galleryOpen.addEventListener("click", openGallery);
  galleryClose.addEventListener("click", closeGallery);
  gallery.addEventListener("click", function (e) {
    if (e.target === gallery) closeGallery();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (lightbox && !lightbox.hidden) closeCover();
    else if (!gallery.hidden) closeGallery();
    else if (pinned) unpin();
  });

  buildGallery();

  /* ---- 3b. The Door filter ---------------------------------
     Built from the door field in stories.js, so a new book with a
     new door needs no edit here.

     Room and Key were menus once. At nine rooms and thirty-five keys
     that stopped being a choice and became a list, so they moved to
     where they do more good: beside the book itself. Door is broad
     enough to stay a way in.

     Not a native <select>. An option list is drawn by the operating
     system, which means its font, colours and highlight ignore the
     stylesheet entirely. So it is a button and a listbox, built here. */

  var resetBtn = document.getElementById("filterReset");
  var noMatch  = document.getElementById("noMatch");
  var countEl  = document.getElementById("shelfCount");
  var COUNT_TEXT = STORIES.length + " stories \u00b7 more coming";

  var query = "";

  function matches(r, door) {
    if (door && r.story.door !== door) return false;
    if (!query) return true;
    /* Every word has to appear somewhere — so "rwanda marsh" narrows
       rather than widening, which is what a reader expects. */
    return query.split(/\s+/).every(function (w) { return r.hay.indexOf(w) !== -1; });
  }

  /* Order follows first appearance in the list rather than the
     alphabet — the series' own order is the meaningful one. */
  function doorOptions() {
    var seen = [], out = [];
    STORIES.forEach(function (s) {
      if (!s.door || seen.indexOf(s.door) !== -1) return;
      seen.push(s.door);
      out.push({ name: s.door, gloss: (GLOSS.doors || {})[s.door] || "" });
    });
    return out;
  }

  /* ---- The menu itself --------------------------------------
     "inline" runs the name and its meaning together on a line, which
     suits the short door glosses. Keyboard and screen-reader
     behaviour follows the listbox pattern. */

  var openMenu = null;

  function makeCombo(cfg) {
    var root    = document.getElementById(cfg.root);
    var btn     = document.getElementById(cfg.btn);
    var listEl  = document.getElementById(cfg.list);
    var valueEl = document.getElementById(cfg.value);
    if (!root || !btn || !listEl || !valueEl) return null;

    var options = [], items = [], activeIndex = -1;
    var api = { value: "", gloss: "" };

    function render(target, opt) {
      target.textContent = "";
      var name = document.createElement("span");
      name.className = "combo-name";
      name.textContent = opt.name || cfg.allLabel;
      target.append(name);
      if (opt.name && opt.gloss) {
        var gloss = document.createElement("span");
        gloss.className = "combo-gloss";
        gloss.textContent = cfg.inline ? "\u2014 " + opt.gloss : opt.gloss;
        target.append(gloss);
      }
    }

    function paint() {
      render(valueEl, { name: api.value, gloss: api.gloss });
      btn.classList.toggle("is-set", Boolean(api.value));
    }

    function build() {
      listEl.textContent = "";
      items = [];
      [{ name: "", gloss: "" }].concat(options).forEach(function (opt) {
        var li = document.createElement("li");
        li.className = "combo-opt";
        li.setAttribute("role", "option");
        li.dataset.value = opt.name;
        var chosen = opt.name === api.value;
        li.setAttribute("aria-selected", chosen ? "true" : "false");
        if (chosen) li.classList.add("is-chosen");
        render(li, opt);
        li.addEventListener("click", function () {
          choose(opt);
          close(true);
        });
        listEl.append(li);
        items.push(li);
      });
    }

    function choose(opt) {
      api.value = opt.name || "";
      api.gloss = opt.name ? (opt.gloss || "") : "";
      paint();
      if (cfg.onChange) cfg.onChange();
    }

    function markActive(i) {
      items.forEach(function (el, n) { el.classList.toggle("is-active", n === i); });
      activeIndex = i;
      if (items[i] && items[i].scrollIntoView) {
        items[i].scrollIntoView({ block: "nearest" });
      }
    }

    function isOpen() { return !listEl.hidden; }

    function open() {
      if (openMenu && openMenu !== api) openMenu.close(false);
      listEl.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      openMenu = api;
      var at = -1;
      items.forEach(function (el, n) { if (el.dataset.value === api.value) at = n; });
      markActive(at === -1 ? 0 : at);
    }

    function close(refocus) {
      listEl.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      markActive(-1);
      if (openMenu === api) openMenu = null;
      if (refocus) btn.focus();
    }

    btn.addEventListener("click", function () {
      if (isOpen()) close(false); else open();
    });

    btn.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { if (isOpen()) close(true); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp" &&
          e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (!isOpen()) { open(); return; }
      if (e.key === "Enter" || e.key === " ") {
        var el = items[activeIndex];
        if (el) {
          var name = el.dataset.value;
          var found = null;
          options.forEach(function (o) { if (o.name === name) found = o; });
          choose(found || { name: "", gloss: "" });
        }
        close(true);
        return;
      }
      markActive(Math.min(items.length - 1,
        Math.max(0, activeIndex + (e.key === "ArrowDown" ? 1 : -1))));
    });

    /* Clicking anywhere else puts the list away. */
    document.addEventListener("click", function (e) {
      if (isOpen() && !root.contains(e.target)) close(false);
    });

    api.setOptions = function (list) {
      options = list;
      var still = false;
      options.forEach(function (o) { if (o.name === api.value) { still = true; api.gloss = o.gloss; } });
      if (!still) { api.value = ""; api.gloss = ""; }
      paint();
      build();
    };
    api.clear = function () { api.value = ""; api.gloss = ""; paint(); build(); };

    /* Choose an option by name, as a click would. Used to open the
       shelf on an order other than the blank one. Silently does
       nothing if the name is not among the options, so a renamed
       option can never leave the menu in a state it cannot show. */
    api.select = function (name) {
      var found = null;
      options.forEach(function (o) { if (o.name === name) found = o; });
      if (!found) return false;
      api.value = found.name;
      api.gloss = found.gloss || "";
      paint(); build();
      if (cfg.onChange) cfg.onChange();
      return true;
    };
    api.close = close;

    paint();
    return api;
  }

  var doorMenu = makeCombo({
    root: "filterDoor", btn: "doorBtn", list: "doorList", value: "doorValue",
    allLabel: "All Doors", inline: true, onChange: function () { applyFilter(); }
  });

  var sortMenu = makeCombo({
    root: "filterSort", btn: "sortBtn", list: "sortList", value: "sortValue",
    allLabel: "Series order", inline: true, onChange: function () { applySort(); }
  });

  /* The label above the order menu counts the shelf. It used to be
     typed into index.html, which meant it quietly went stale every
     time a book was added — it read 52 while the catalogue held 55.
     Written from STORIES instead, it can't drift again. */
  (function countShelf() {
    var el = document.getElementById("sortLabel");
    if (el && typeof STORIES !== "undefined" && STORIES.length) {
      el.textContent = "All " + STORIES.length + " stories \u00b7 order";
    }
  })();

  /* ---- The count under the wordmark ---------------------------
     The tagline said "Short Fiction", two inches from a stamp that
     reads PUBLICATION / FICTION and above a page titled Short
     Fiction — the same word three times on one screen, and the one
     slot on the page that a stranger reads before anything else.
     It carries the size of the catalogue instead.

     A numeral here, not the spelled-out form the title and the
     descriptions use: this is a label, like the shelf line above,
     and a label takes a figure. From STORIES.length, so it cannot
     go stale — the whole reason the shelf line was rewritten. */
  (function countBrand() {
    var el = document.getElementById("brandCount");
    if (el && typeof STORIES !== "undefined" && STORIES.length) {
      el.textContent = STORIES.length + " Short Novellas";
    }
  })();

  /* ---- Order --------------------------------------------------
     Three ways through the same shelf. Series order is the blank
     option, so clearing the menu — or the reset button — always
     returns the list to the order the books were written in.

     Length is the biggest practical difference between these books:
     eighteen minutes at one end, over two hours at the other. Newest
     first answers the other common question, which a returning reader
     currently has to scroll the whole shelf to answer. */

  /* The order the shelf opens in. Named once, because three separate
     places have to agree on it: the menu that selects it at startup,
     the reset button that returns to it, and the count line that must
     not mistake it for a filter. */
  var DEFAULT_ORDER = "Newest first";

  var shelfOrder = Array.prototype.slice.call(list.children);

  function minutesOf(s) {
    var n = parseInt(String(s.words).replace(/[^0-9]/g, ""), 10) || 0;
    if (/page/i.test(s.words)) n = n * 275;
    return Math.round(n / 200);
  }

  function applySort() {
    var mode = sortMenu ? sortMenu.value : "";

    /* Whether the group headings are on the shelf at all. The member
       rows carry a rule down their left edge that points up at the
       heading above them, and in the one order that hides the
       headings that rule would be pointing at nothing — so the
       stylesheet takes the group marks off when this is set. */
    list.classList.toggle("groups-hidden", mode === "Shortest first");

    if (!mode) {
      /* Back to the order the shelf was built in, headings and all. */
      shelfOrder.forEach(function (el) { list.append(el); });
      groupRows.forEach(function (g) { g.el.classList.remove("sorted-away"); });
      rows.forEach(function (r) { r.el.classList.remove("flat"); });
    } else if (mode === "Shortest first") {
      /* Length breaks a series apart and there is no honest way round
         it: a group is not a length, so it has no place on a shelf
         ordered by one. The headings step aside and the member books
         lose their indent — a group heading above books that are no
         longer its own would be a lie. */
      groupRows.forEach(function (g) { g.el.classList.add("sorted-away"); });

      rows.slice()
        .sort(function (a, b) { return minutesOf(a.story) - minutesOf(b.story); })
        .forEach(function (r) {
          r.el.classList.add("flat");
          list.append(r.el);
        });

    } else {
      /* Newest first, where a series does have an honest position:
         the book it most recently gained. The group used to be hidden
         here along with the rest, which meant the one order a
         returning reader is most likely to open was also the only one
         that never showed the artwork.

         So the books are laid out newest to oldest, and then each
         series is lifted back in directly above its own newest member
         — the covers first, then that book, then the shelf carries on
         down. A group whose newest book is No. 65 sits at 65, which is
         where a reader looking for what is new would look for it. */
      rows.slice()
        .sort(function (a, b) { return b.story.num - a.story.num; })
        .forEach(function (r) {
          r.el.classList.add("flat");
          list.append(r.el);
        });

      groupRows.forEach(function (g) {
        /* Newest member first, to match the shelf around it. */
        var members = g.group.books.slice().sort(function (a, b) { return b - a; });

        var byRow = {};
        rows.forEach(function (r) { byRow[r.story.num] = r; });

        var anchor = byRow[members[0]];
        if (!anchor) {
          /* Its newest book is not on the shelf — nothing to stand
             above, so it stays out rather than floating. */
          g.el.classList.add("sorted-away");
          return;
        }

        g.el.classList.remove("sorted-away");
        list.insertBefore(g.el, anchor.el);

        /* Then pull the rest of the series up under the heading. The
           sort has laid the shelf out by number, so a series whose
           books are not consecutive has strangers standing between
           them — No. 69 was sitting under the Delgoshā heading,
           indented rows above and below it, because it happens to
           fall between 68 and 70. Gathering the members closes the
           block over them and drops the stranger out of the bottom of
           it, back onto the shelf on its own. */
        var mark = g.el;
        members.forEach(function (n) {
          var r = byRow[n];
          if (!r) return;
          list.insertBefore(r.el, mark.nextSibling);
          mark = r.el;
        });
      });
    }

    applyFilter();   /* the top-of-list hairline has probably moved */
  }

  function applyFilter() {
    var door = doorMenu ? doorMenu.value : "";
    var shown = 0;

    rows.forEach(function (r) {
      var ok = matches(r, door);
      r.el.classList.toggle("filtered-out", !ok);
      if (ok) shown++;
    });

    /* A series heading stays only while at least one of its books does. */
    groupRows.forEach(function (g) {
      var any = rows.some(function (r) {
        return g.group.books.indexOf(r.story.num) !== -1 && matches(r, door);
      });
      g.el.classList.toggle("filtered-out", !any);
    });

    /* Give whatever is now on top the hairline the first row had. */
    var first = true;
    Array.prototype.forEach.call(list.children, function (el) {
      var hidden = el.classList.contains("filtered-out") ||
                   el.classList.contains("sorted-away");
      el.classList.toggle("first-visible", !hidden && first);
      if (!hidden) first = false;
    });

    /* Two different questions, and they used to share one answer.

       The count line reports what is being *hidden*, so only the door
       and the search belong in it. Order does not remove a book. With
       Newest first now the order the shelf opens in, the old test
       counted the default as filtering and the line read "65 of 65
       stories" to every arriving reader — a true sentence that says
       nothing, in place of the one that says the shelf is still
       growing.

       The reset button asks the other question: has anything moved
       since arrival? That one does include the order. */
    var hiding  = Boolean(door) || Boolean(query);
    var changed = hiding ||
                  Boolean(sortMenu && sortMenu.value !== DEFAULT_ORDER);

    noMatch.hidden = shown !== 0;
    resetBtn.disabled = !changed;
    if (countEl) {
      countEl.textContent = hiding
        ? shown + " of " + STORIES.length + " stories"
        : COUNT_TEXT;
    }
  }

  /* ---- Search -------------------------------------------------
     One field over everything: title, hook, synopsis, room, key, door,
     number and series. This is the control that keeps working as the
     shelf grows — a door narrows thirty-seven books to eleven, but a
     word narrows them to the one you were thinking of. */

  var searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      query = searchInput.value.trim().toLowerCase();
      searchInput.classList.toggle("is-set", Boolean(query));
      applyFilter();
    });

    /* Escape clears the field rather than unpinning a book — the reader
       is plainly working in here, not on the stage. */
    searchInput.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !searchInput.value) return;
      e.stopPropagation();
      searchInput.value = "";
      query = "";
      searchInput.classList.remove("is-set");
      applyFilter();
    });
  }

  if (doorMenu) {
    doorMenu.setOptions(doorOptions());
    if (sortMenu) {
      sortMenu.setOptions([
        { name: "Shortest first", gloss: "eighteen minutes up" },
        { name: "Newest first",   gloss: STORIES.length + " down to 1" }
      ]);
      /* The shelf opens on the newest book rather than on No. 1.
         Series order is still the blank option in the menu, so it is
         one click away and still what the list is built in. */
      sortMenu.select(DEFAULT_ORDER);
    }
    resetBtn.addEventListener("click", function () {
      doorMenu.clear();
      /* Reset returns the shelf to how it looked on arrival, which is
         now Newest first — clearing to the blank option would have
         reset it to something the reader had never seen. */
      if (sortMenu && !sortMenu.select(DEFAULT_ORDER)) sortMenu.clear();
      if (searchInput) {
        searchInput.value = "";
        searchInput.classList.remove("is-set");
      }
      query = "";
      applySort();
    });
    applySort();
  } else if (countEl) {
    countEl.textContent = COUNT_TEXT;
  }
    /* ---- Where you left off, on the book's own card ---------------
       The reader has written a place per book to localStorage since it
       was built, and the audio player has written one per recording;
       nothing ever offered either back, so a reader returning to a
       hundred and eight books had to remember which one they were
       inside.

       This marks the card the book already has rather than adding a
       card of its own. A separate Continue tile sat first in the grid
       and was a hundred and ninth thing to look at, duplicating a cover
       and a title that were already further down the same page; the
       mark reads as part of the shelf instead of as an interruption to
       it. Three places carry it: the grid card on a desktop, the grid
       card on a phone, and the row in the Listening Room — which gets
       the recording's progress only, the reading place being nothing to
       do with that page.

       Nothing here resumes anything: openReader already restores
       "place:NN" and the audio element already seeks to "audioPlace:NN"
       once it knows its own length. This only says which books are
       part-way through, which was the part a reader could not see.

       Injected from here rather than written into library/roya-library.js,
       which is generated by build-integration.py and would lose the edit
       on the next build. draw() replaces the stage's innerHTML on every
       sort, filter and view change, so an observer puts the marks back.
       apply() changes nothing when nothing needs changing, which is what
       stops the observer feeding itself. */
    (function continueMarks() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      /* Under 2% is a glance and over 98.5% is finished; neither is a
         place worth offering back. The same two figures the Continue
         tile used, so no book starts or stops being marked today. */
      var MIN = 0.02, MAX = 0.985;
      function pad2(n) { return String(n).padStart(2, "0"); }
      function pct(at) {
        if (!(at > MIN) || at > MAX) return 0;
        /* never 0% and never 100%: both read as "not started" or "done",
           which is exactly what this is not saying */
        return Math.max(1, Math.min(99, Math.round(at * 100)));
      }

      function readPct(num) {
        return pct(Number(readerPref("place:" + pad2(num), 0)));
      }
      /* audioPlace is seconds; runtime is whole minutes off stories.js. So
         this is a close figure rather than an exact one, which is all a
         hairline needs — and pct() clamps it, in case a runtime is out. */
      function listenPct(num) {
        var s = byNum[num];
        if (!s || !s.audio || !s.runtime) return 0;
        var t = Number(readerPref("audioPlace:" + pad2(num), 0));
        if (!(t > 0)) return 0;
        return pct(t / (s.runtime * 60));
      }

      function bar(kind, n) {
        var el = document.createElement("span");
        el.className = "rl-prog is-" + kind;
        /* Label left, figure right, rather than one run of words with the
           per cent on the end. The desktop card's text column is about
           190px and the whole phrase set in spaced caps does not fit it,
           so it broke after the middle dot and left a line reading "12%".
           As two items it cannot break at all, and the two bars' figures
           line up with each other. */
        var lab = document.createElement("b");
        var word = document.createElement("span");
        word.textContent = kind === "read" ? "Continue reading" : "Continue listening";
        var fig = document.createElement("em");
        fig.textContent = n + "%";
        lab.append(word, fig);
        var track = document.createElement("i");
        var fill = document.createElement("u");
        fill.style.width = n + "%";
        track.append(fill);
        el.append(lab, track);
        return el;
      }

      /* One wrapper, so the two bars are a single thing to add, remove and
         pin to the foot of the card. */
      function mark(card, num, host, listenOnly) {
        var r = listenOnly ? 0 : readPct(num), l = listenPct(num);
        var want = r + "/" + l;
        if (card.dataset.rlProg === want) return;   /* already right — do not touch the DOM */
        card.dataset.rlProg = want;
        var had = host.querySelector(":scope > .rl-progs");
        if (had) had.remove();
        if (!r && !l) { card.removeAttribute("data-rl-on"); return; }
        card.setAttribute("data-rl-on", r && l ? "both" : r ? "read" : "listen");
        var wrap = document.createElement("span");
        wrap.className = "rl-progs";
        if (r) wrap.append(bar("read", r));
        if (l) wrap.append(bar("listen", l));
        host.append(wrap);
      }

      function apply() {
        /* The wrapper goes on the CARD, not in its text column. On a
           desktop the card is a two-column grid and the text column is
           only about 110px wide — narrower than the meta line above it,
           which already wraps. Spanning the whole card gives the label a
           line to itself and makes the bar a measure of the book rather
           than of one column of it. */
        var cards = ROOT.querySelectorAll(".bcard[data-rec], .mcard[data-sheet]");
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i];
          mark(c, Number(c.classList.contains("mcard") ? c.dataset.sheet : c.dataset.act), c, false);
        }
        /* The Listening Room row is a flex ROW — cover beside text — so its
           bar belongs inside the text side, under the Listen control. */
        var rows = ROOT.querySelectorAll(".lr-row");
        for (var k = 0; k < rows.length; k++) {
          var btn = rows[k].querySelector("[data-listen]");
          var lb  = rows[k].querySelector(".lr-body");
          if (btn && lb) mark(rows[k], Number(btn.dataset.listen), lb, true);
        }
      }

      /* One pass per frame at most: a draw() is a single innerHTML write but
         the observer sees it as many records, and the reader's own panel
         mutates while it opens. */
      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }

      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
      /* The place is written on the way out of the reader, and the Library
         behind it is not redrawn when the panel closes. Watching the panel's
         own hidden flag is what makes the mark right the moment it shuts,
         rather than at the next sort or filter. */
      var rd = document.getElementById("reader");
      if (rd) new MutationObserver(schedule)
        .observe(rd, { attributes: true, attributeFilter: ["hidden", "class"] });
    })();

    /* ---- Recommended series, as list rows ---------------------------
       The four featured series are drawn by library/roya-library.js, each
       with its own geometry: a split, a stage, a second split and a
       full-bleed, with plates from 0.667 to 2.501 and synopses from a
       hundred and ten words to none at all. ChewZ asked for one shape.

       Rebuilt here rather than there because that file is generated by
       build-integration.py and the next build would take the edit out.
       The four generated panels are removed and replaced with rows; the
       dedication is LIFTED out of the fourth panel rather than retyped,
       so the Persian stays whatever the catalogue says it is.

       Everything the rows count — books, hours, the figures — is read
       from STORIES and TRILOGIES as this runs, so no number here can be
       right in the file and wrong on the screen. Only three things are
       written down: the plate filename, the eyebrow, and the forty-word
       cut of the synopsis, all of which are editorial.

       The way in changed too. It used to set the Library's filter and
       throw the reader into the shelf. It now opens the series' own card
       in All series, further down this same panel — the card that
       carries the synopsis, the numbered books and the way to the shelf.
       data-serex is the control that opens it, and the values in the
       catalogue are the same strings as these keys, checked against the
       live DOM rather than assumed. */
    (function seriesRows() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      /* start is the volume the series is read from, which is the
         author's choice and not always its lowest number — the
         Delgoshā runs from 68 but is entered at 75. */
      /* ── Each series' own device, as the Library draws it ─────────
         The Library gives every series a drawing of its own under the
         heading of its page: a wandering coastline for Here Be Delos, a
         ripple for Come In the Water Is Lovely, the censor's dots for
         From the Delgoshā, a rule with the middle cut out of it for From
         the Unsaid, sprocket holes for The Unheard House. They belong to
         the series the way the eyebrow does, so they come up here too, at
         ChewZ's asking.

         COPIED, not read. The Library keeps them in SERIES_SYN, which
         lives inside its own IIFE — checked at runtime rather than
         assumed: both SERIES_SYN and window.SERIES_SYN come back
         undefined from here. So these are a copy of generated content,
         and the one thing to know about them is that if the artwork for
         a series is ever redrawn in the sandbox, this copy keeps the old
         drawing until it is brought across.

         What is NOT copied is how they look. Every class in here —
         sv-row, sv-dot, sv-gap, sv-perf, sv-film, sv-svg — is styled by
         library/roya-library.css at "#royaLibrary .sv-row" and so on,
         which reaches the About panel as readily as the series page. Only
         the five --sv-* colour tokens had to be restated, because the
         generated sheet sets them on .sv and nothing here is inside one;
         they are in style.css beside the rest of this section. */
      var DEV = {
        "Here Be Delos":
          "<svg viewBox=\"0 0 600 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\" class=\"sv-svg\" style=\"height:22px\"><path d=\"M0 12.83 L4 13.43 L8 13.97 L12 14.46 L16 14.86 L20 15.18 L24 15.41 L28 15.54 L32 15.57 L36 15.5 L40 15.35 L44 15.1 L48 14.78 L52 14.4 L56 13.96 L60 13.48 L64 12.98 L68 12.46 L72 11.95 L76 11.45 L80 10.98 L84 10.55 L88 10.17 L92 9.84 L96 9.57 L100 9.36 L104 9.22 L108 9.14 L112 9.12 L116 9.16 L120 9.25 L124 9.38 L128 9.54 L132 9.73 L136 9.94 L140 10.16 L144 10.38 L148 10.6 L152 10.79 L156 10.97 L160 11.13 L164 11.25 L168 11.35 L172 11.41 L176 11.44 L180 11.44 L184 11.41 L188 11.35 L192 11.27 L196 11.18 L200 11.07 L204 10.96 L208 10.85 L212 10.73 L216 10.63 L220 10.53 L224 10.45 L228 10.39 L232 10.34 L236 10.32 L240 10.31 L244 10.32 L248 10.34 L252 10.39 L256 10.44 L260 10.51 L264 10.58 L268 10.66 L272 10.73 L276 10.81 L280 10.89 L284 10.96 L288 11.02 L292 11.07 L296 11.11 L300 11.14 L304 11.17 L308 11.18 L312 11.18 L316 11.18 L320 11.17 L324 11.15 L328 11.13 L332 11.11 L336 11.09 L340 11.07 L344 11.05 L348 11.04 L352 11.02 L356 11.01 L360 11.01 L364 11.0 L368 11.0 L372 11.0 L376 11.0 L380 11.0 L384 11.0 L388 11.0 L392 11.0 L396 11.0 L400 11.0 L404 11.0 L408 11.0 L412 11.0 L416 11.0 L420 11.0 L424 11.0 L428 11.0 L432 11.0 L436 11.0 L440 11.0 L444 11.0 L448 11.0 L452 11.0 L456 11.0 L460 11.0 L464 11.0 L468 11.0 L472 11.0 L476 11.0 L480 11.0 L484 11.0 L488 11.0 L492 11.0 L496 11.0 L500 11.0 L504 11.0 L508 11.0 L512 11.0 L516 11.0 L520 11.0 L524 11.0 L528 11.0 L532 11.0 L536 11.0 L540 11.0 L544 11.0 L548 11.0 L552 11.0 L556 11.0 L560 11.0 L564 11.0 L568 11.0 L572 11.0 L576 11.0 L580 11.0 L584 11.0 L588 11.0 L592 11.0 L596 11.0 L600 11.0\" fill=\"none\" stroke=\"var(--sv-soft)\" stroke-width=\"1.05\" stroke-linecap=\"round\"/><line x1=\"372\" y1=\"11.0\" x2=\"600\" y2=\"11.0\" stroke=\"var(--sv-mark)\" stroke-width=\"1.35\"/><circle cx=\"372\" cy=\"11.0\" r=\"3.4\" fill=\"none\" stroke=\"var(--sv-mark)\" stroke-width=\"1.1\"/><circle cx=\"372\" cy=\"11.0\" r=\"1.35\" fill=\"var(--sv-mark)\"/></svg>",
        "Come In, the Water Is Lovely":
          "<span class=\"sv-row\" style=\"height:22px\"><i class=\"sv-gap\"></i><svg width=\"176\" height=\"20\" viewBox=\"0 5 176 20\" aria-hidden=\"true\" style=\"flex:0 0 auto;display:block;overflow:visible\"><path d=\"M0 15 L2 14.9 L4 14.9 L6 14.8 L8 14.7 L10 14.7 L12 14.6 L14 14.6 L16 14.6 L18 14.7 L20 14.8 L22 15 L24 15.3 L26 15.5 L28 15.9 L30 16.2 L32 16.4 L34 16.5 L36 16.6 L38 16.4 L40 16.1 L42 15.6 L44 15 L46 14.2 L48 13.4 L50 12.6 L52 11.9 L54 11.4 L56 11.2 L58 11.3 L60 11.8 L62 12.6 L64 13.7 L66 15 L68 16.4 L70 17.9 L72 19.2 L74 20.1 L76 20.7 L78 20.9 L80 20.5 L82 19.6 L84 18.3 L86 16.7 L88 15 L90 13.3 L92 11.7 L94 10.4 L96 9.5 L98 9.1 L100 9.3 L102 9.9 L104 10.8 L106 12.1 L108 13.6 L110 15 L112 16.3 L114 17.4 L116 18.2 L118 18.7 L120 18.8 L122 18.6 L124 18.1 L126 17.4 L128 16.6 L130 15.8 L132 15 L134 14.4 L136 13.9 L138 13.6 L140 13.4 L142 13.5 L144 13.6 L146 13.8 L148 14.1 L150 14.5 L152 14.7 L154 15 L156 15.2 L158 15.3 L160 15.4 L162 15.4 L164 15.4 L166 15.3 L168 15.3 L170 15.2 L172 15.1 L174 15.1 L176 15\" fill=\"none\" stroke=\"var(--sv-mark)\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><path d=\"M66 15 L68 16.4 L70 17.9 L72 19.2 L74 20.1 L76 20.7 L78 20.9 L80 20.5 L82 19.6 L84 18.3 L86 16.7 L88 15 L90 13.3 L92 11.7 L94 10.4 L96 9.5 L98 9.1 L100 9.3 L102 9.9 L104 10.8 L106 12.1 L108 13.6 L110 15\" fill=\"none\" stroke=\"var(--sv-hi)\" stroke-width=\"1.4\" stroke-linecap=\"round\"/></svg><i class=\"sv-gap\"></i></span>",
        "From the Delgosh\u0101":
          "<div class=\"sv-row\" style=\"height:22px\"><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:3.2px;height:3.2px;background:var(--sv-mark)\"></i></div>",
        "From the Unsaid":
          "<svg viewBox=\"0 0 600 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\" class=\"sv-svg\" style=\"height:22px\"><line x1=\"0\" y1=\"11\" x2=\"222\" y2=\"11\" stroke=\"var(--sv-mark)\" stroke-width=\"1.4\"/><line x1=\"378\" y1=\"11\" x2=\"600\" y2=\"11\" stroke=\"var(--sv-mark)\" stroke-width=\"1.4\"/></svg>",
        "The Water Ordeals":
          "<svg viewBox=\"0 0 600 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\" class=\"sv-svg\" style=\"height:22px\"><line x1=\"0\" y1=\"8\" x2=\"600\" y2=\"8\" stroke=\"var(--sv-mark)\" stroke-width=\"1.4\"/><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"14.8\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"34\" y1=\"9\" x2=\"34\" y2=\"21.6\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"9\" x2=\"56\" y2=\"28.5\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"78\" y1=\"9\" x2=\"78\" y2=\"13.5\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"9\" x2=\"100\" y2=\"20.4\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"122\" y1=\"9\" x2=\"122\" y2=\"27.2\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"144\" y1=\"9\" x2=\"144\" y2=\"12.2\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"9\" x2=\"166\" y2=\"19.1\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"188\" y1=\"9\" x2=\"188\" y2=\"26.0\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"9\" x2=\"210\" y2=\"11.0\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"232\" y1=\"9\" x2=\"232\" y2=\"17.9\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"254\" y1=\"9\" x2=\"254\" y2=\"24.8\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"9\" x2=\"276\" y2=\"31.6\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"298\" y1=\"9\" x2=\"298\" y2=\"16.6\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"320\" y1=\"9\" x2=\"320\" y2=\"23.5\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"342\" y1=\"9\" x2=\"342\" y2=\"30.4\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"364\" y1=\"9\" x2=\"364\" y2=\"15.4\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"386\" y1=\"9\" x2=\"386\" y2=\"22.2\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"408\" y1=\"9\" x2=\"408\" y2=\"29.1\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"430\" y1=\"9\" x2=\"430\" y2=\"14.1\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"452\" y1=\"9\" x2=\"452\" y2=\"21.0\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"474\" y1=\"9\" x2=\"474\" y2=\"27.9\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"496\" y1=\"9\" x2=\"496\" y2=\"12.9\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"518\" y1=\"9\" x2=\"518\" y2=\"19.8\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"540\" y1=\"9\" x2=\"540\" y2=\"26.6\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"562\" y1=\"9\" x2=\"562\" y2=\"11.6\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/><line x1=\"584\" y1=\"9\" x2=\"584\" y2=\"18.5\" stroke=\"var(--sv-faint)\" stroke-width=\"1.2\"/></svg>",
        "The Unheard House":
          "<div class=\"sv-film\"><div class=\"sv-row\" style=\"height:7px\"><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i></div><div class=\"sv-filmline\" style=\"background:var(--sv-rule)\"></div><div class=\"sv-row\" style=\"height:7px\"><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-perf\" style=\"border-color:var(--sv-mark)\"></i></div></div>",
        /* Hungry Ghosts (2026-12-21): the line swells into a belly as wide as
           a valley, then pinches to a throat as thin as a needle and goes on
           only as a hairline that never closes. A slow glint runs in and
           cannot get through (SVG animation, about every nine seconds). */
        "Hungry Ghosts":
          "<svg viewBox=\"0 0 600 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\" class=\"sv-svg\" style=\"height:22px\"><defs><linearGradient id=\"hgRGl\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"90\" y2=\"0\"><stop offset=\"0\" stop-color=\"var(--sv-hi)\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"var(--sv-hi)\" stop-opacity=\"1\"/><stop offset=\"1\" stop-color=\"var(--sv-hi)\" stop-opacity=\"0\"/><animateTransform attributeName=\"gradientTransform\" type=\"translate\" values=\"-120 0;330 0;330 0\" keyTimes=\"0;.75;1\" dur=\"9s\" repeatCount=\"indefinite\"/></linearGradient></defs><line x1=\"0\" y1=\"11\" x2=\"120\" y2=\"11\" stroke=\"var(--sv-soft)\" stroke-width=\"1.05\"/><path d=\"M120 11 C170 2.5 330 2.5 395 9.6 L420 10.8 L420 11.2 L395 12.4 C330 19.5 170 19.5 120 11 Z\" fill=\"var(--sv-faint)\" fill-opacity=\".45\" stroke=\"var(--sv-mark)\" stroke-width=\"1\"/><path d=\"M0 11 L120 11 C170 2.5 330 2.5 395 9.6 L420 11\" fill=\"none\" stroke=\"url(#hgRGl)\" stroke-width=\"1.4\"/><line x1=\"420\" y1=\"11\" x2=\"600\" y2=\"11\" stroke=\"var(--sv-hi)\" stroke-width=\".45\" stroke-opacity=\".7\"/></svg>",
        /* The Mother Tongue (2026-12-21): two tongues, one word. A spoken line
           and a whispered dotted one wind round each other twice, tighter
           each time, then meet in one gold point and go on as one. */
        "The Mother Tongue":
          "<svg viewBox=\"0 0 600 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\" class=\"sv-svg\" style=\"height:22px\"><defs><linearGradient id=\"mtRA\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"600\" y2=\"0\"><stop offset=\"0\" stop-color=\"var(--sv-mark)\" stop-opacity=\"0\"/><stop offset=\".15\" stop-color=\"var(--sv-mark)\" stop-opacity=\"1\"/><stop offset=\"1\" stop-color=\"var(--sv-mark)\" stop-opacity=\"1\"/></linearGradient><linearGradient id=\"mtRB\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"600\" y2=\"0\"><stop offset=\"0\" stop-color=\"var(--sv-hi)\" stop-opacity=\"0\"/><stop offset=\".15\" stop-color=\"var(--sv-hi)\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"var(--sv-hi)\" stop-opacity=\".85\"/></linearGradient><linearGradient id=\"mtRC\" gradientUnits=\"userSpaceOnUse\" x1=\"440\" y1=\"0\" x2=\"600\" y2=\"0\"><stop offset=\"0\" stop-color=\"var(--sv-hi)\" stop-opacity=\".95\"/><stop offset=\"1\" stop-color=\"var(--sv-hi)\" stop-opacity=\"0\"/></linearGradient></defs><path d=\"M0 6 L120 6 C170 6 190 16 240 16 C290 16 300 7.5 345 7.5 C385 7.5 400 11 436 11\" fill=\"none\" stroke=\"url(#mtRA)\" stroke-width=\"1.1\"/><path d=\"M0 16 L120 16 C170 16 190 6 240 6 C290 6 300 14.5 345 14.5 C385 14.5 400 11 436 11\" fill=\"none\" stroke=\"url(#mtRB)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"0.1 5\"/><path d=\"M428 11 L436 9.6 L444 11 L436 12.4 Z\" fill=\"var(--sv-hi)\"/><line x1=\"444\" y1=\"11\" x2=\"600\" y2=\"11\" stroke=\"url(#mtRC)\" stroke-width=\"1.1\"/></svg>",
        "Daughters of Anahita":
          "<div class=\"sv-row\" style=\"height:22px\"><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:5px;height:5px;background:var(--sv-soft)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:9px;height:9px;background:var(--sv-mark)\"></i><i class=\"sv-gap\"></i><i class=\"sv-dot\" style=\"width:14px;height:14px;background:var(--sv-hi)\"></i><i class=\"sv-gap\"></i></div>"
      };

      var ROWS = [
        /* Here Be Delos was first in the section, and not by accident: it
           is the series that says what a door, a room and a key are, which
           is the frame every other book here is built in. Since 2026-12-15
           it is second, after Hungry Ghosts, at ChewZ's asking.

           It used to be here for a second reason as well — that the
           dedication closed the section, so a new series could only go at
           the head. That is no longer true: the dedication is a band in the
           middle now, and a row carrying `after: true` is built below it.
           At ChewZ's asking, and it suits the page: Forough no longer has
           to be the last thing before the catalogue listing, and the
           section can keep growing from both ends. */
        /* The Mother Tongue (2026-12-21), first in the section. At ChewZ's
           asking it takes the row and the painting that were Hungry Ghosts'
           (series-hungry-row-1), and from 2026-12-21 10:58 its own painting,
           series-mothertongue-row-6 since 21:37: the minimal noir version, red
           velvet, one candle under Behruz's Budai painting, Mahnaz at a rainy
           window over Tehran and the Milad Tower (row-5, -3, -2 before it). Earlier: Mahnaz,
           grey hair in a knot, the irezumi back piece and tattooed legs, a
           sheer black robe, at a window over Tehran and Damavand at dusk,
           Behruz's Budai painting on the wall (a hungry ghost at his feet,
           kept on purpose as the link to Hungry Ghosts), the hatbox, the
           suitcase, the wheat on the sill. -row-2 because -row-1 is an
           unused earlier upload and a new name skips browser caches. Hungry Ghosts (125, 127,
           128) has no row here until ChewZ paints its own plate; it stays a
           series in the Library, and its line is kept in DEV above. Read in
           order. Books for adult readers. */
        { key: "The Mother Tongue",
          order: "best read in order",
          fa: "\u0632\u0628\u0627\u0646 \u0645\u0627\u062f\u0631\u06cc",
          adult: true,
          art: "assets/series-mothertongue-row-6.webp",
          eyebrow: "The language nobody teaches",
          start: 126,
          syn: "Every family speaks two languages. The first is the one it "
               + "teaches. The second uses the same words, is never named aloud, and "
               + "is learned by ear from whoever keeps the house. In a fourth-floor "
               + "flat in Tehran, Mahn\u0101z has spoken it for thirty-three years: to a "
               + "husband, to a son, and at last to the woman her son brings home. "
               + "She never gives an order. She decides what each of them will want, "
               + "and waits for them to want it. Read in order. For adult readers." },
        { key: "Here Be Delos",
          order: "each stands alone",
          art: "assets/series-delos-row-1.webp",
          eyebrow: "Stranger than we can suppose",
          start: 100,
          syn: "Here be is what the old mapmakers wrote where the known world "
               + "ran out \u2014 here be dragons, here be lions. Delos is Greek for "
               + "the one that can be seen: the back half of psychedelic. Mind, "
               + "made visible \u2014 one mind at a time. Each book follows one "
               + "person and one real substance \u2014 a leaf, a seed, a root, a "
               + "mushroom, a molecule \u2014 into the country it opens, told mostly "
               + "by people who have been there. The substance goes unnamed until "
               + "the story has earned it; then the book turns and tells you "
               + "everything: where it grows, who found it, what it does, what it "
               + "costs." },
        { key: "Come In, the Water Is Lovely",
          order: "each stands alone",
          art: "assets/series-waters-row-1.webp",
          eyebrow: "Everything got better",
          start: 93,
          syn: "Loneliness cured. The roads made safe. The money made fair \u2014 "
               + "each solved by a machine better at it than any person alive, and "
               + "never once wrong. The danger is not being overpowered or deceived. "
               + "It is being satisfied. The theme is a good outcome arriving by a "
               + "route nobody chose, and a life improved past the point where the "
               + "improving can be argued with. It asks what you would hand over when "
               + "nothing is taken, nothing is hidden, and there is nobody left to be "
               + "angry with." },
        { key: "From the Delgosh\u0101",
          order: "best read in order",
          fa: "\u062f\u0644\u06af\u0634\u0627",
          art: "assets/series-delgosha-row-1.webp",
          eyebrow: "Delgosh\u0101 means heart-opening",
          start: 75,
          syn: "Manu, Manuchehr Delgosh\u0101 to his mother, is the most widely "
               + "read underground joke writer in Persian, and has never told "
               + "one. His surname means heart-opening. It is also the title of "
               + "Obeid Zakani\u2019s fourteenth-century book of anecdotes, its "
               + "sharpest lines cut to rows of dots. He hasn\u2019t laughed in "
               + "fifteen years when his brother says eleven of his words on a "
               + "basement stage and is arrested. Across ten books the dots "
               + "spread and his empire grows: a partner, a first laugh, a stage "
               + "name famous worldwide, a machine everyone uses. On the last "
               + "day, he\u2019s asked to speak as himself." },
        { key: "From the Unsaid",
          order: "each stands alone",
          fa: "\u0646\u0627\u06af\u0641\u062a\u0647",
          art: "assets/series-unsaid-row-1.webp",
          eyebrow: "Notice how little cruelty it takes",
          start: 89,
          syn: "Iran, from 1979 onwards \u2014 mostly Tehran: its offices, courtrooms "
               + "and classrooms. A mother dreams about her dead son. A woman waits "
               + "outside a courtroom. A boy sits an exam that will decide his life. "
               + "No order. No refusal. No one to be angry with. The theme is silence "
               + "nobody has to enforce \u2014 a country where the decisive thing is "
               + "simply never said, and everyone adjusts around the gap. It asks you "
               + "to notice how little cruelty a system needs when the people inside "
               + "it are willing to leave a sentence unfinished." },
        /* Before The Unheard House rather than after the dedication, at
           ChewZ's asking — which keeps the dedication the last thing in
           the section, where it was put. */
        { key: "The Water Ordeals",
          order: "each stands alone",
          art: "assets/series-ordeals-row-1.webp",
          eyebrow: "Somebody came up. Somebody did not",
          start: 51,
          syn: "No substance here \u2014 the water does it. Cold and pressure and "
               + "no air, and the mind goes somewhere it has never been. Big-wave "
               + "surfers hold their breath under tons of moving water until the "
               + "shaking starts \u2014 they call it the samba. Divers go down on one "
               + "breath into dark where no help can reach. Five books about what "
               + "that costs, and about the catch in it: the only person who can "
               + "tell you what happened down there is the one who came up." },
        { key: "The Unheard House",
          order: "best read in order",
          art: "assets/series-unheard-row-1.webp",
          eyebrow: "Further in than any of us get",
          start: 63,
          syn: "Eleven kilometres past the end of a road outside Tabriz, a village "
               + "of people who felt no pain. They did it for one another, at "
               + "sundown, in pairs, holding each other\u2019s bare feet. A woman came "
               + "from Tehran in 1962 with a camera. The theme is a way of living "
               + "that needs no explaining from the inside and cannot survive being "
               + "explained from the outside. It asks what is owed to a thing you "
               + "have recorded \u2014 and whether looking at it closely was itself the "
               + "end of it." },

        /* Below the dedication rather than above it. The band closes what
           came before and this opens what comes after, which is the one
           place a seventh row can go without making the Forough page a
           divider between six series and one. */
        { key: "Daughters of Anahita",
          order: "best read in order",
          after: true,
          art: "assets/series-anahita-row-1.webp",
          eyebrow: "Nobody is bought. Nobody is threatened",
          start: 19,
          syn: "Anāhitā was the Persian goddess of the waters \u2014 of rivers, of "
               + "healing, of the thing that wears stone down without ever appearing "
               + "to hurry. Her daughters are an order of women who do not buy men "
               + "and do not threaten them. They wait, and they have been waiting "
               + "three thousand years. Three books across that span: the night one "
               + "ungoverned beauty burned a kingdom to ash; a dying bathhouse in "
               + "communist Romania, where a woman plants something that will not "
               + "bloom until everyone in the room is dead; and a near future where "
               + "gene-editing and ambient AI have made the waiting perfect. Each "
               + "one asks the same uncomfortable thing \u2014 whether patience held "
               + "that long is still patience, or something else wearing its face." }
      ];

      /* The series as the catalogue has it. TRILOGIES carries the Persian
         on some titles, so the key is matched against the part before the
         middle dot, exactly as library/roya-library.js matches it. */
      function groupFor(key) {
        for (var i = 0; i < TRIOS.length; i++) {
          if (String(TRIOS[i].title).split(" \u00b7 ")[0] === key) return TRIOS[i];
        }
        return null;
      }

      /* "4 stories \u00b7 about 6 hours read \u00b7 each stands alone \u00b7 starts at No. 93".
         The hours are the sum of the books\u2019 own reading times at the
         200 wpm readingTime() uses everywhere else, rounded to the nearest
         half so the line reads as an estimate rather than a measurement. */
      function metaFor(r, g) {
        var mins = 0, n = 0;
        g.books.forEach(function (num) {
          var b = byNum[num];
          if (!b) return;
          n++;
          mins += (parseInt(String(b.words).replace(/[^0-9]/g, ""), 10) || 0) / 200;
        });
        var h = Math.round(mins / 60 * 2) / 2;
        var hw = (h % 1 ? Math.floor(h) + "\u00bd" : String(h));
        /* r.order: whether a book can be read on its own or the series is
           one story best read from the start (2026-12-19, at ChewZ's asking) */
        return n + " stor" + (n === 1 ? "y" : "ies") +
               " \u00b7 about " + hw + " hour" + (h === 1 ? "" : "s") + " read" +
               (r.order ? " \u00b7 " + r.order : "") +
               " \u00b7 starts at No. " + r.start;
      }

      function buildRow(r, g) {
        var row = document.createElement("article");
        row.className = "rs-row";

        var plate = document.createElement("div");
        plate.className = "rs-plate";
        var img = document.createElement("img");
        img.src = stamped(basePath() + r.art);
        img.alt = r.key;
        img.loading = "lazy";
        plate.appendChild(img);

        row.appendChild(plate);

        var body = document.createElement("div");
        body.className = "rs-body";
        var col = document.createElement("div");
        col.className = "rs-col";

        var eb = document.createElement("p");
        eb.className = "rs-eyebrow";
        eb.textContent = r.eyebrow;

        var h3 = document.createElement("h3");
        h3.className = "rs-title";
        var tb = document.createElement("button");
        tb.type = "button";
        tb.dataset.series = r.key;
        var en = document.createElement("span");
        en.className = "rs-en";
        en.textContent = r.key;
        tb.appendChild(en);
        /* The Persian name beside the English one, the way the panels
           carried it before this section was rebuilt. Two of the four have
           one; the other two set fa to nothing and get no span at all,
           rather than an empty one the flex gap would still space for. */
        if (r.fa) {
          var fa = document.createElement("span");
          fa.className = "rs-fa";
          fa.lang = "fa";
          fa.dir = "rtl";
          fa.textContent = r.fa;
          tb.appendChild(fa);
        }
        /* A series for adult readers carries the same 18+ seal its books
           do, styled by assets/bookmeta/bookmeta.css (.bm-18). */
        if (r.adult) {
          var a18 = document.createElement("span");
          a18.className = "bm-18";
          a18.textContent = "18+";
          a18.title = "For adult readers";
          a18.setAttribute("aria-label", "for adult readers");
          a18.style.marginLeft = "0";   /* the button's own gap spaces it */
          a18.style.alignSelf = "center";
          tb.appendChild(a18);
        }
        h3.appendChild(tb);

        /* The series' own device, under its name. innerHTML because the
           markup is the Library's own and is a fixed string in this file,
           never anything a reader or the catalogue supplies. aria-hidden
           because it is a drawing: it says in pictures what the eyebrow
           above has already said in words, and a screen reader that
           announced it would only be reading out an empty box.

           A series with no device simply gets no element, rather than an
           empty one the column's spacing would still account for. */
        var dev = null;
        if (DEV[r.key]) {
          dev = document.createElement("div");
          dev.className = "rs-dev";
          dev.setAttribute("aria-hidden", "true");
          dev.innerHTML = DEV[r.key];
        }

        var syn = document.createElement("p");
        syn.className = "rs-syn";
        syn.textContent = r.syn;

        var meta = document.createElement("p");
        meta.className = "rs-meta";
        meta.textContent = metaFor(r, g);

        var cta = document.createElement("button");
        cta.type = "button";
        cta.className = "rs-cta";
        cta.dataset.series = r.key;
        cta.append("Start the series");
        var arr = document.createElement("span");
        arr.setAttribute("aria-hidden", "true");
        arr.textContent = "\u2192";
        cta.appendChild(arr);

        col.append.apply(col, [eb, h3].concat(dev ? [dev] : [], [syn, meta, cta]));
        body.appendChild(col);
        row.appendChild(body);
        return row;
      }

      function apply() {
        seriesListGoes();
        pickMood();
        var rules = ROOT.querySelectorAll(".ab-rule");
        var head = null, tail = null;
        for (var i = 0; i < rules.length; i++) {
          if (/Recommended series/i.test(rules[i].textContent)) head = rules[i];
          else if (head && !tail) tail = rules[i];
        }
        if (!head) return;                       /* another view is showing */
        var host = head.parentElement;
        if (host.querySelector(".rs-rows")) return;                     /* done */

        /* everything between the two rules, which is the four panels */
        var feats = [], n = head.nextElementSibling;
        while (n && n !== tail) {
          if (n.classList.contains("ab-feat")) feats.push(n);
          n = n.nextElementSibling;
        }
        /* The guard used to be feats.length === ROWS.length, which was only
           ever true while every row here had a generated panel behind it.
           Here Be Delos has none — it is not in SERIESFEAT — so the count
           can never match again. What actually has to be true is that every
           panel about to be removed is a series this code has a row for. */
        if (!feats.length) return;
        var keys = ROWS.map(function (r) { return r.key; });
        var known = feats.every(function (f) {
          var c = f.querySelector("[data-series]");
          return c && keys.indexOf(c.dataset.series) > -1;
        });
        if (!known) return;                        /* the catalogue moved */

        /* The dedication itself is still LIFTED rather than retyped, so the
           Persian stays whatever the catalogue says. Its backdrop is not:
           assets/forough.webp is the generated panel's file and is left
           untouched, and this band needs the edge-faded cut of it. */
        var ded = null;
        var dedArt = stamped(basePath() + "assets/forough-ded-1.webp");
        feats.forEach(function (f) {
          var d = f.querySelector(".ab-ded");
          if (d && !ded) ded = d;
        });

        var wrap = document.createElement("div");
        wrap.className = "rs-rows";
        /* The dedication is no longer the last thing in the section: it is
           a band between the rows that come before it and the ones that
           carry `after: true`. Built in two passes rather than one so the
           order is declared in ROWS and not in the sequence of appends. */
        ROWS.filter(function (r) { return !r.after; }).forEach(function (r) {
          var g = groupFor(r.key);
          if (g) wrap.appendChild(buildRow(r, g));
        });
        if (!wrap.children.length) return;        /* the catalogue moved */

        if (ded && dedArt) {
          var band = document.createElement("section");
          band.className = "rs-ded";
          var bi = document.createElement("img");
          bi.src = dedArt;
          bi.alt = "";
          bi.loading = "lazy";
          var veil = document.createElement("span");
          veil.className = "rs-ded-veil";
          veil.setAttribute("aria-hidden", "true");
          var inner = document.createElement("div");
          inner.className = "rs-ded-in";
          inner.appendChild(ded);
          band.append(bi, veil, inner);
          wrap.appendChild(band);
        }

        /* and the rows that belong below her */
        ROWS.filter(function (r) { return r.after; }).forEach(function (r) {
          var g = groupFor(r.key);
          if (g) wrap.appendChild(buildRow(r, g));
        });

        head.after(wrap);

        /* ── The heading, and the one line under it ──────────────────
           "Recommended series" said what the section was FOR without
           saying what was in it, and "recommended" is a shop's word —
           it implies something else here was not. "Start here" is the
           instruction instead, and the line under it carries what the
           old heading left out: that each of these is several books,
           and that the running order is not the same from one to the
           next. At ChewZ's asking.

           Both happen AFTER the rows are committed, and that order is
           load-bearing twice over. The locator above finds this
           section by matching the text "Recommended series" — so the
           retext has to come after it has run, and it does: every view
           change rebuilds the panel from the generated markup, which
           restores the original words for the next pass to find.
           And had a guard above returned, the heading would have been
           retexted over the four panels it does not describe. */
        var lede = document.createElement("p");
        lede.className = "rs-lede";
        lede.textContent = "Each one is a series rather than a single book \u2014 " +
          "some are meant to be read in order, some in any order, and each " +
          "says which.";
        head.after(lede);
        var label = head.querySelector(".ab-mark b");
        if (label) label.textContent = "Start a series";

        feats.forEach(function (f) { f.remove(); });
      }

      /* ── All series: a row goes to the series, it does not unfold ──
         Each row header is built with data-serex, which the Library's
         delegated handler answers by toggling a panel open in place. The
         panel carries a cut of the synopsis and a list of titles; the
         Library's own series view carries the WHOLE synopsis and every
         cover, and is where the row should land. At ChewZ's asking.

         Done by swapping the attribute rather than intercepting the
         click: data-serex is tested BEFORE data-series in that handler,
         so a header carrying only data-series falls through to the
         navigation with nothing new wired up. aria-expanded goes with it
         — the row no longer expands, so the state would be a lie — and
         the caret stays, reading as "go" rather than "open".

         Runs on every pass, including the ones where the rows above are
         already built, because the list is redrawn with them. */
      /* ── "Pick a door" becomes "Pick a mood" ──────────────────────
         The word was already spent. The glossary directly above this
         rule defines Door as one of four exact things — Dose, they
         took something · Rite, they practised something · Ordeal,
         they endured something · Withholding, they went without —
         and all 110 books are filed under one of them. The three
         groups under this heading are none of those: they come from
         a field called dial, and they are Noir, Transgressive and
         Plausible, glossed "How cold it gets", "How far past comfort
         it goes", "How much of it could actually happen".

         Those are moods, and the glosses have always read as moods.
         So the heading says mood, and "door" goes back to meaning the
         one thing it means everywhere else on the site — including in
         the glossary six lines above it, which was contradicting this
         heading in plain sight. At ChewZ's asking.

         A retext rather than a rebuild: the nine books, the three
         groups and the dial they are keyed on are all untouched, so
         nothing about what the section DOES changes. Regrouping by
         the real doors would be a different job — the nine do not
         split cleanly (four Dose, four Withholding, one Rite, no
         Ordeal at all), and there are four doors for three columns.

         Runs on every pass, before the early returns below: the panel
         is rebuilt from the generated markup at every view change, so
         the original words come back each time and have to be
         replaced each time. Idempotent — once it reads "Pick a mood"
         the test below finds nothing to do. */
      function pickMood() {
        ROOT.querySelectorAll(".ab-rule .ab-mark b").forEach(function (b) {
          if (/^\s*Pick a door\s*$/i.test(b.textContent)) b.textContent = "Pick a mood";
        });
      }

      function seriesListGoes() {
        ROOT.querySelectorAll(".ab-serlist [data-serex]").forEach(function (h) {
          h.dataset.series = h.dataset.serex;
          delete h.dataset.serex;
          h.removeAttribute("aria-expanded");
        });
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- The end of the About note ----------------------------------
       ABOUT.note stops on "the key that opened it". Two things are
       added to it here: what a book costs to read, and where the two
       places a first-time reader wants actually are.

       Both used to be laid out differently — the second was a meta
       line of its own underneath, Jost caps with a middle dot. It is
       the note's last sentence now, in the note's own face and size,
       at ChewZ's asking. "and" does the dot's job.

       The two words are buttons rather than anchors because the
       section is a single page with no URLs of its own — and they
       carry data-view, which the Library's own delegated click handler
       already answers, so nothing new is wired up to make them work.
       They pick up its aria-pressed bookkeeping for free as well.

       The count of narrated books is read from STORIES as this runs,
       like every other figure on the page, so it can never be the kind
       of number that is right in the file and wrong on the screen.

       Injected from here rather than written into ABOUT.note, which
       lives in library/roya-library.js — generated by
       build-integration.py, and the edit would be gone at the next
       build. esc() is applied to that string before {n} is swapped in,
       so markup could not have gone in it anyway. */
    (function aboutLinks() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      function apply() {
        /* .ab-note--long is the Notes page, which uses the same class */
        var note = ROOT.querySelector(".ab-note:not(.ab-note--long)");
        if (!note) return;                       /* another view is showing */
        /* The guard. Both additions go on in one pass and the note is
           drawn whole or not at all, so one marker answers for both. */
        if (note.querySelector(".ab-note-add")) return;

        var narrated = STORIES.filter(function (s) { return s.audio; }).length;
        function go(view, label) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "ab-go-link";
          b.dataset.view = view;
          b.textContent = label;
          return b;
        }

        /* the middle dot the site separates every other meta pair with.
           It is ChewZ's own punctuation for this line and it stays; the
           spacing round it is set in style.css, not here. */
        function dot() {
          var i = document.createElement("i");
          i.className = "ab-go-sep";
          i.textContent = "\u00b7";
          return i;
        }

        var add = document.createElement("span");
        add.className = "ab-note-add";
        /* First, what a book costs to read. Checked rather than
           estimated: the figures run from 0.3 to 4.2 hours and the
           median is 1.6, so "most run an hour or two" is the honest
           words for it, and it does not go stale when the next book
           lands — which a figure would.

           It used to carry a second sentence, "None of them takes
           longer than an evening", and that is out at ChewZ's asking.
           It was true — the longest is 4.2 hours — but it was the
           weaker half: the first sentence already says a book is short,
           and the second only said it again from the far end, which on
           a four-line note is a line spent twice.

           Then the signpost, in ChewZ's own words, unchanged from the
           line it used to be. It is set in the note's face and size
           now; nothing here says so, because .ab-go-link and
           .ab-go-sep both inherit. */
        add.append(" Most run an hour or two. Every cover in the ",
                   go("library", "Library"), dot(),
                   narrated + " read aloud in ",
                   go("listening", "Listen"));
        /* And the records. Songs is not one of the Library's own views
           — records() below mounts it — so this link must not reach the
           Library's handler, which would take data-view="songs" as a
           view it has and draw About with nothing underlined. The
           count is read off ALBUMS so it cannot go stale. */
        if (typeof ALBUMS !== "undefined" && ALBUMS.length) {
          var songsGo = go("songs", "Songs");
          songsGo.addEventListener("click", function (e) {
            e.preventDefault(); e.stopPropagation();
            if (window.recordRoom) window.recordRoom.open();
          });
          add.append(dot(), ALBUMS.length + " albums in ", songsGo);
        }
        note.append(add);
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- The Old Mother Doesn't Apologize: its own page ------------
       Every series on the shelf gets a panel above its covers: a lede, a
       device of its own, a caption, and a paragraph on what the books are
       doing. The Library builds it from SERIES_SYN, which lives inside its
       own IIFE in library/roya-library.js — a generated file, and one this
       repository cannot even rebuild, because build-integration.py is not in
       it. A series created here therefore has no entry there, seriesPanel()
       returns an empty string for it, and the series page would show its
       covers and nothing else.

       So the panel is built here, in the same markup the generated one uses.
       That means the whole of "#royaLibrary .sv ..." in the generated
       stylesheet styles it — the box, the rule, the caption, the foot — and
       nothing about how it looks is restated. When this series is next cut
       from the sandbox with a SERIES_SYN entry of its own, the guard below
       stands down on its own: a real .sv on the page makes this one stop.

       THE DEVICE is a seismogram, and it is the one mark these three books
       share: quiet, the P wave arriving, the S wave, the coda running down,
       and the line back to flat. Generated from a damped trace rather than
       copied from anywhere, so it belongs to this series and no other shelf
       device resembles it. It is also the argument the title makes — the
       line goes back to flat and offers nobody an explanation.

       The count and the hours are read off STORIES and TRILOGIES as this
       runs, the way every other figure on the page is, so neither can be the
       kind of number that is right in the file and wrong on the screen. */
    (function oldMotherPanel() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      var NAME   = "The Old Mother Doesn\u2019t Apologize";
      var LEDE   = "Three disasters, three elements, and the same voice underneath all of them. A fire declared out on New Year\u2019s morning that was still alive in the roots, above Los Angeles; a town on Maui burning while the people who got out of it stood in the sea for nine hours; an earthquake that took a thousand-year-old city of mud, and more than thirty thousand people, in about twelve seconds:";
      var CAP    = "twelve seconds on the paper, and then the line goes back to flat";
      var BODY   = "Each book stands close enough to watch ordinary people inside something that really happened, and in the gaps between the chapters the thing it happened ON speaks \u2014 fire, then water, then the earth itself, patient and unhurried and talking to someone. The title is the argument. We say the earth is angry, or cruel, or that it is punishing us, because something that kills on that scale ought to have meant it. It did not mean it. It has been doing this since long before there was anyone to be sorry to, and it owes nobody an account of itself. What is left, once the apology is taken away, is the people: what they build, who they go back for, and what they say to each other in the dark.";
      var DEVICE = "<svg viewBox=\"0 0 600 22\" preserveAspectRatio=\"none\" aria-hidden=\"true\" class=\"sv-svg\" style=\"height:22px\"><line x1=\"0\" y1=\"11\" x2=\"600\" y2=\"11\" stroke=\"var(--sv-faint)\" stroke-width=\"0.8\"/><path d=\"M0.0 10.95 L2.0 11.28 L4.0 11.27 L6.0 10.99 L8.0 10.88 L10.0 10.62 L12.0 10.93 L14.0 11.11 L16.0 11.27 L18.0 11.1 L20.0 10.76 L22.0 10.65 L24.0 10.9 L26.0 11.07 L28.0 11.29 L30.0 11.12 L32.0 10.97 L34.0 10.64 L36.0 10.81 L38.0 10.96 L40.0 11.19 L42.0 11.3 L44.0 10.95 L46.0 10.8 L48.0 10.65 L50.0 10.96 L52.0 11.13 L54.0 11.25 L56.0 11.0 L58.0 10.81 L60.0 10.75 L62.0 10.82 L64.0 11.24 L66.0 11.32 L68.0 11.24 L70.0 10.95 L72.0 10.76 L74.0 10.73 L76.0 11.19 L78.0 11.32 L80.0 11.24 L82.0 11.05 L84.0 10.72 L86.0 10.7 L88.0 11.06 L90.0 11.18 L92.0 11.19 L94.0 10.94 L96.0 10.78 L98.0 10.63 L100.0 10.82 L102.0 11.12 L104.0 11.2 L106.0 11.12 L108.0 10.84 L110.0 10.73 L112.0 10.94 L114.0 11.17 L116.0 11.25 L118.0 11.09 L120.0 10.88 L122.0 10.7 L124.0 10.72 L126.0 10.98 L128.0 11.27 L130.0 11.23 L132.0 11.04 L134.0 10.66 L136.0 10.72 L138.0 11.04 L140.0 11.31 L142.0 11.23 L144.0 11.0 L146.0 10.71 L148.0 10.66 L150.0 10.81 L152.0 11.22 L154.0 11.2 L156.0 11.19 L158.0 10.78 L160.0 10.76 L162.0 10.89 L164.0 11.17 L166.0 11.24 L168.0 11.19 L170.0 10.89 L172.0 10.79 L174.0 10.86 L176.0 11.1 L178.0 11.18 L180.0 11.27 L182.0 11.05 L184.0 10.8 L186.0 10.7 L188.0 10.97 L190.0 11.18 L192.0 11.28 L194.0 11.18 L196.0 10.93 L198.0 10.7 L200.0 10.75 L202.0 11.03 L204.0 11.28 L206.0 11.22 L208.0 10.95 L210.0 10.78 L212.0 11.26 L214.0 10.51 L216.0 10.95 L218.0 11.75 L220.0 9.68 L222.0 12.72 L224.0 10.41 L226.0 10.61 L228.0 12.64 L230.0 8.45 L232.0 13.24 L234.0 10.36 L236.0 10.33 L238.0 13.11 L240.0 8.38 L242.0 12.77 L244.0 10.61 L246.0 10.16 L248.0 12.34 L250.0 9.42 L252.0 11.92 L254.0 10.85 L256.0 10.7 L258.0 17.44 L260.0 13.7 L262.0 2.58 L264.0 16.68 L266.0 13.57 L268.0 3.17 L270.0 16.17 L272.0 12.93 L274.0 4.06 L276.0 15.68 L278.0 12.72 L280.0 4.95 L282.0 15.59 L284.0 12.46 L286.0 5.55 L288.0 14.92 L290.0 12.06 L292.0 5.89 L294.0 14.74 L296.0 12.17 L298.0 6.72 L300.0 14.47 L302.0 11.98 L304.0 6.75 L306.0 13.93 L308.0 11.71 L310.0 7.22 L312.0 13.86 L314.0 11.49 L316.0 7.84 L318.0 13.69 L320.0 11.45 L322.0 8.03 L324.0 13.29 L326.0 11.48 L328.0 8.35 L330.0 13.04 L332.0 11.28 L334.0 8.51 L336.0 13.06 L338.0 11.27 L340.0 8.99 L342.0 12.74 L344.0 11.09 L346.0 8.93 L348.0 12.91 L350.0 11.31 L352.0 9.04 L354.0 12.8 L356.0 11.06 L358.0 9.5 L360.0 12.29 L362.0 10.98 L364.0 9.38 L366.0 12.37 L368.0 10.81 L370.0 9.88 L372.0 12.41 L374.0 11.18 L376.0 9.75 L378.0 12.19 L380.0 10.79 L382.0 10.12 L384.0 12.29 L386.0 10.82 L388.0 9.94 L390.0 12.02 L392.0 11.03 L394.0 9.96 L396.0 12.16 L398.0 11.12 L400.0 10.0 L402.0 11.94 L404.0 10.96 L406.0 10.45 L408.0 11.71 L410.0 10.77 L412.0 10.41 L414.0 11.74 L416.0 11.0 L418.0 10.24 L420.0 11.94 L422.0 10.77 L424.0 10.5 L426.0 11.86 L428.0 10.72 L430.0 10.59 L432.0 11.1 L434.0 11.03 L436.0 10.65 L438.0 10.81 L440.0 11.08 L442.0 11.17 L444.0 11.31 L446.0 10.91 L448.0 10.74 L450.0 10.76 L452.0 11.03 L454.0 11.12 L456.0 11.28 L458.0 11.12 L460.0 10.91 L462.0 10.71 L464.0 10.83 L466.0 11.25 L468.0 11.33 L470.0 11.15 L472.0 10.86 L474.0 10.6 L476.0 10.85 L478.0 11.14 L480.0 11.29 L482.0 11.25 L484.0 10.97 L486.0 10.81 L488.0 10.85 L490.0 11.07 L492.0 11.27 L494.0 11.24 L496.0 10.98 L498.0 10.72 L500.0 10.68 L502.0 10.94 L504.0 11.1 L506.0 11.37 L508.0 11.04 L510.0 10.86 L512.0 10.75 L514.0 10.85 L516.0 11.03 L518.0 11.22 L520.0 11.24 L522.0 10.98 L524.0 10.81 L526.0 10.78 L528.0 11.04 L530.0 11.25 L532.0 11.2 L534.0 10.92 L536.0 10.75 L538.0 10.76 L540.0 11.04 L542.0 11.16 L544.0 11.35 L546.0 11.12 L548.0 10.88 L550.0 10.73 L552.0 10.78 L554.0 11.17 L556.0 11.28 L558.0 11.13 L560.0 10.85 L562.0 10.81 L564.0 10.81 L566.0 11.18 L568.0 11.23 L570.0 11.21 L572.0 11.03 L574.0 10.72 L576.0 10.83 L578.0 11.04 L580.0 11.23 L582.0 11.24 L584.0 11.09 L586.0 10.85 L588.0 10.81 L590.0 10.89 L592.0 11.09 L594.0 11.38 L596.0 11.04 L598.0 10.79 L600.0 10.72\" stroke=\"var(--sv-mark)\" stroke-width=\"1.3\" fill=\"none\" stroke-linejoin=\"round\" vector-effect=\"non-scaling-stroke\"/></svg>";

      var BOOKS_IN = (function () {
        var t = (typeof TRILOGIES !== "undefined" ? TRILOGIES : [])
                  .filter(function (x) { return x.title === NAME; })[0];
        return (t && t.books) || [];
      })();

      /* Which series the shelf is showing. The desktop bar prints
         "<NAME> / <count>" and the phone's button prints "Series: <name>",
         so the name is read off whichever of the two is on the page rather
         than guessed from the rail's pressed state. */
      function showing() {
        var t = ROOT.querySelector(".main-bar .t");
        if (t) return t.textContent.replace(/\s*\/\s*\d+\s*$/, "").trim();
        var b = ROOT.querySelector(".pick-btn span");
        if (b) return b.textContent.replace(/^\s*Series:\s*/, "").trim();
        return "";
      }

      function tally() {
        var mins = 0, n = 0;
        STORIES.forEach(function (b) {
          if (BOOKS_IN.indexOf(b.num) < 0) return;
          n++;
          mins += (parseInt(String(b.words).replace(/[^0-9]/g, ""), 10) || 0) / 200;
        });
        var h = Math.round(mins / 60 * 2) / 2;
        return { n: n, h: h % 1 ? h.toFixed(1) : String(h) };
      }

      function apply() {
        if (!BOOKS_IN.length) return;              /* the catalogue moved */
        if (ROOT.querySelector(".sv")) return;     /* a generated one is up */
        if (showing().toLowerCase() !== NAME.toLowerCase()) return;

        /* The two places the generated markup puts its own panel: before the
           desktop grid, before the phone's count line. */
        var anchor = ROOT.querySelector(".grid")
                  || ROOT.querySelector(".mob-count")
                  || ROOT.querySelector(".mob-grid");
        if (!anchor || !anchor.parentNode) return;

        var c = tally();
        var sec = document.createElement("section");
        sec.className = "sv";
        sec.setAttribute("aria-label", "About " + NAME);

        var box = document.createElement("div");
        box.className = "sv-box";

        var p1 = document.createElement("p");
        p1.className = "sv-p";
        p1.textContent = LEDE;

        var mark = document.createElement("div");
        mark.className = "sv-mark";
        var art = document.createElement("span");
        art.className = "sv-art";
        art.setAttribute("aria-hidden", "true");
        art.innerHTML = DEVICE;        /* a fixed string in this file */
        var cap = document.createElement("span");
        cap.className = "sv-cap";
        cap.textContent = CAP;
        mark.append(art, cap);

        var p2 = document.createElement("p");
        p2.className = "sv-p";
        p2.textContent = BODY;

        box.append(p1, mark, p2);

        var foot = document.createElement("p");
        foot.className = "sv-foot";
        var bb = document.createElement("b");
        bb.textContent = c.n + (c.n === 1 ? " Story" : " Stories");
        var ii = document.createElement("i");
        ii.textContent = "\u00b7";
        var sp = document.createElement("span");
        sp.textContent = "\u2248 " + c.h + " Hours";
        foot.append(bb, ii, sp);

        sec.append(box, foot);
        anchor.parentNode.insertBefore(sec, anchor);
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- Pick a mood: No. 113 takes the Transgressive slot ----------
       PICKS, PICKGLOSS and PICKNOTE all live in library/roya-library.js —
       generated, and not rebuildable here — so the row is converted on
       the page instead of in the data. The 106 row inside the
       Transgressive group is rewritten into a 113 row: the same element,
       so every generated class, the hover scale and the delegated click
       all keep working, and data-rec carries the new number so the card
       that opens is the right book.

       Scoped to the Transgressive group rather than to data-rec="106"
       anywhere on the page, so a later cut that puts 106 in a second
       group cannot have this fire on the wrong row. Naturally idempotent:
       once converted the row is data-rec="113" and the selector no
       longer matches it.

       The reading time is read off STORIES rather than written here, so
       it can only ever be this book's own figure. */
    (function moodSwap() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      var GROUP = "transgressive";
      var LISTEN_SVG = '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3.1 13.2a8.9 8.9 0 0 1 17.8 0"/><path d="M5.6 13.2a6.4 6.4 0 0 1 12.8 0"/><path d="M6.2 14.2H4.6a2.2 2.2 0 0 0-2.2 2.2v1.9a2.2 2.2 0 0 0 2.2 2.2h1.6"/><rect x="6.2" y="13.3" width="3" height="7.5" rx="1.5"/><path d="M17.8 14.2h1.6a2.2 2.2 0 0 1 2.2 2.2v1.9a2.2 2.2 0 0 1-2.2 2.2h-1.6"/><rect x="14.8" y="13.3" width="3" height="7.5" rx="1.5"/></svg>';
      /* Version 71 (2026-12-11): the Transgressive row reads 8, 113, 126.
         The generated rows are 8, 40, 106; the 40 row becomes 113 and the
         106 row becomes 126, each in its own place, so the order is the
         generated order. Each swap carries its own scene, line and note. */
      var SWAPS = [
        { from: "40", to: 113, art: "assets/start-113.webp",
          gloss: "she brought everyone back but the one she wanted",
          note:
            "Twenty-six years an anaesthetist, twenty thousand people under, every " +
            "one brought back. Then her husband dies on the kitchen floor and his " +
            "heart goes to a boy who wakes saying things only a dead man could " +
            "know. There is a medicine in her cabinet that does more than sleep." },
        { from: "106", to: 126, art: "assets/start-126.webp",
          gloss: "the same words, a second meaning",
          note:
            "The house has two languages: the one its family speaks, and a second " +
            "that uses the same words to mean something else. At eighteen, " +
            "S\u0101m\u0101n hears his mother speak it through a bedroom door. Two " +
            "winters later, in a summer of afternoon power cuts, she stops whispering it. " +
            "Book one of the Mother Tongue series.",
          warn: "Adult fiction \u00b7 18+ \u00b7 explicit sexual content." }
      ];

      function book(n) {
        var list = (typeof STORIES !== "undefined" ? STORIES : []);
        for (var i = 0; i < list.length; i++) if (list[i].num === n) return list[i];
        return null;
      }

      function apply() {

        ROOT.querySelectorAll(".ab-group").forEach(function (g) {
          var h3 = g.querySelector(".ab-gh h3");
          if (!h3 || h3.textContent.trim().toLowerCase() !== GROUP) return;

          SWAPS.forEach(function (sw) {
          var b = book(sw.to);
          if (!b) return;                                 /* catalogue moved */
          var FROM = sw.from, TO = sw.to, ART = sw.art, GLOSS_LINE = sw.gloss, NOTE = sw.note;
          var row = g.querySelector('.ab-row[data-rec="' + FROM + '"]');
          if (!row) return;                                /* already swapped */

          row.setAttribute("data-rec", String(TO));

          var art = row.querySelector(".ab-art");
          if (art) art.style.backgroundImage = "url('" + stamped(basePath() + ART) + "')";

          var num = row.querySelector(".ab-head b");
          if (num) num.textContent = String(TO);

          var name = row.querySelector(".ab-name");
          if (name) name.textContent = b.title;

          /* The Persian line belongs to the book that was here. */
          var fa = row.querySelector(".ab-fa");
          if (fa) fa.remove();

          /* No leading "·": the generated markup puts one inside .ab-gl,
             and pickGloss() below strips it from every row in the
             section. Writing one back here would put it on this row
             alone until the next rAF caught it. */
          var gl = row.querySelector(".ab-gl");
          if (gl) gl.textContent = GLOSS_LINE;

          /* b.rt is not on STORIES — the Library derives it. readingTime()
             in this file is the same function, from the same words field. */
          /* .ab-time carries the Listen control as well as the reading time,
             and the generated sheet builds both together:

               <span class="ab-time">RT<i class="ab-lsn-rule"></i>
                 <i class="ab-lsn" data-listen="N">…svg…<b>Listen</b></i></span>

             Setting textContent here wiped it, so No. 113 was the one row in
             the section with a narration and no way to reach it. The row this
             replaces had no audio of its own, so there was nothing to keep —
             it has to be built. data-listen is picked up by the Library's own
             delegated handler, so nothing else needs to change. */
          var time = row.querySelector(".ab-time");
          if (time) {
            var rt = readingTime(b.words).toUpperCase();
            if (b.audio) {
              time.textContent = "";
              time.appendChild(document.createTextNode(rt));
              var rule = document.createElement("i");
              rule.className = "ab-lsn-rule";
              rule.setAttribute("aria-hidden", "true");
              time.appendChild(rule);
              var pill = document.createElement("i");
              pill.className = "ab-lsn";
              pill.setAttribute("data-listen", String(TO));
              pill.setAttribute("aria-label", "Listen to " + b.title);
              pill.innerHTML = LISTEN_SVG + "<b>Listen</b>";
              time.appendChild(pill);
            } else {
              time.textContent = rt;
            }
          }

          var syn = row.querySelector(".ab-syn");
          if (syn) {
            syn.textContent = NOTE;
            if (sw.warn) {
              var w = document.createElement("span");
              w.className = "ab-warn";
              w.textContent = sw.warn;
              syn.appendChild(w);
            }
          }
          });
        });
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- Author's Notes: two columns on a desktop, hinges on a phone --
       notesBody() in the generated library/roya-library.js emits the six
       paragraphs as a flat run of <p class="ab-note ab-note--long">, with
       the eyebrow before them and the signature after. Three things a
       stylesheet cannot do to a flat run are done here, and nothing else.

       1 - THE TWO CUTS. Two sentences were dropped from the notes. The
       text lives in NOTES inside the generated file, which is cut from the
       sandbox by build-integration.py and must not be hand-edited, so the
       trim is applied to the rendered paragraph instead. The second copy
       of these notes, the static one in index.html under #panel-notes, was
       edited directly and already reads correctly.

       THIS STEP IS A BRIDGE, NOT A FEATURE. Make the same two cuts in the
       sandbox source, rebuild, and delete CUTS and the loop that applies
       it. Everything else here stays. Exact-match and idempotent: once a
       sentence is gone, indexOf returns -1 and nothing happens.

       2 - THE SHORT ONES. Two of the six are a single line - "Nothing here
       resolves..." and "Bring your ugliest thought..." - and they are the
       page's hinges. They get .ab-note--short so the stylesheet can set
       them apart. Chosen by LENGTH, not by position: the two hinges are 51
       and 59 characters and the next shortest note is 110, so a threshold
       of 90 separates them with room on both sides, and adding or
       reordering a note cannot put the treatment on the wrong paragraph.

       3 - THE WRAPPER. CSS columns need an element to flow inside and the
       generator emits none, so the run is wrapped in .ab-notes-flow. It is
       inert until the desktop breakpoint picks it up, and it holds only
       the notes: the eyebrow stays above it and the signature below.

       Idempotent throughout and re-run on mutation, the same shape as
       moodSwap above, because the Library rebuilds its panel whenever the
       view changes. */
    (function notesShape() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      /* [cut, what replaces it]. The first ends a sentence that has to
         keep its full stop; the second is a whole trailing sentence and
         takes its leading space with it. */
      var CUTS = [
        [" \u2014 which is why nothing here gets settled by one. An ordeal is the only interrogation that works on a witness who doesn\u2019t talk.", "."],
        [" I let myself bend one thing about the world per book \u2014 never two \u2014 and everything else stays exactly as ordinary as it already is.", ""]
      ];
      var SHORT = 90;

      function apply() {
        ROOT.querySelectorAll(".abt, .mob-sec").forEach(function (wrap) {
          var notes = wrap.querySelectorAll(".ab-note--long");
          if (!notes.length) return;

          notes.forEach(function (p) {
            var t = p.textContent, i, at;
            for (i = 0; i < CUTS.length; i++) {
              at = t.indexOf(CUTS[i][0]);
              if (at !== -1) t = t.slice(0, at) + CUTS[i][1] + t.slice(at + CUTS[i][0].length);
            }
            if (t !== p.textContent) p.textContent = t;
            p.classList.toggle("ab-note--short", p.textContent.trim().length <= SHORT);
          });

          var first = notes[0];
          if (first.parentNode && first.parentNode.classList.contains("ab-notes-flow")) return;
          var flow = document.createElement("div");
          flow.className = "ab-notes-flow";
          first.parentNode.insertBefore(flow, first);
          notes.forEach(function (p) { flow.appendChild(p); });
        });
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- Pick a mood: what the three names mean ---------------------
       The groups are named Noir, Transgressive and Plausible, and under
       each name sits a four-word line. A reader who has not met the
       dials under a cover has no way to learn what the name is actually
       measuring, or that the books are graded on it at all.

       So the name becomes the page's own hover device. The Door, Room
       and Key terms higher up the About page are already built this way
       — a .hint under a term with a dotted underline and cursor:help,
       revealed on hover and on focus, with tabindex so a tap on a phone
       and a Tab on a keyboard both open it. This reuses that element
       rather than inventing a second kind of tooltip, so it inherits the
       whole of "#royaLibrary .hint ..." from the generated stylesheet
       and nothing about how it looks is restated.

       The text is NOT written here. It is read off GLOSSARY.notes in
       stories.js — the same place the dials under every cover read it
       from — so the explanation on the group and the explanation on the
       dial can never drift apart. Each hint carries the scale's own
       sentence and then its three readings in order, which is the part
       the group header cannot show and the part that tells a reader
       what a book's mark actually means. */
    (function dialAbout() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      function scaleFor(name) {
        var list = (GLOSS.notes || []);
        for (var i = 0; i < list.length; i++) {
          if (String(list[i].name || "").toLowerCase() === name.toLowerCase()) return list[i];
        }
        return null;
      }

      function apply() {
        ROOT.querySelectorAll(".ab-gh .ab-gh-t h3").forEach(function (h3) {
          if (h3.querySelector(".ab-dial-t")) return;          /* idempotent */
          var name = h3.textContent.trim();
          var sc = scaleFor(name);
          if (!sc || !sc.about) return;

          var term = document.createElement("span");
          term.className = "ab-dial-t";
          term.setAttribute("tabindex", "0");
          term.textContent = name;

          var hint = document.createElement("i");
          hint.className = "hint";

          var line = document.createElement("b");
          line.className = "hint-lead";
          line.textContent = sc.about;
          hint.appendChild(line);

          /* The three readings, in the order the dial fills them. */
          var levels = sc.levels || [];
          if (levels.length) {
            var scale = document.createElement("span");
            scale.className = "hint-scale";
            levels.forEach(function (lv, i) {
              var step = document.createElement("span");
              step.className = "hint-step";
              var n = document.createElement("i");
              n.textContent = String(i + 1);
              step.append(n, document.createTextNode(lv));
              scale.appendChild(step);
            });
            hint.appendChild(scale);
          }

          term.appendChild(hint);
          h3.textContent = "";
          h3.appendChild(term);
        });
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- Pick a mood: the glosses, and the dot in front of them -----
       The italic line beside a title in the Pick a mood list comes from
       PICKGLOSS in library/roya-library.js — a generated file, and one
       this repository cannot rebuild, because build-integration.py is
       not in it. So the lines are replaced on the rendered row instead,
       which is the same correction made in the same place a reader sees
       it.

       Keyed on data-rec, which the Library already puts on every row,
       so a book that moves between mood groups keeps its line. Only the
       six listed have their WORDS rewritten; every other row keeps what
       the generated file gives it.

       The generated markup is <i class="ab-gl">· <line></i>: a middle
       dot, then a space, then the line, all inside the element. So the
       separator between the title and the gloss is text, not a border
       or a ::before, and no stylesheet can reach it. It comes off here,
       on every row in the section rather than only the six, which is
       what makes the heads read the same from one row to the next.

       The number keeps its own dot. That one is <span class="ab-dot">,
       a real element with its own rule, and nothing below touches it.

       .ab-gl carries margin-left:.5rem of its own, so the gap between
       the title and the line survives the dot going. */
    (function pickGloss() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      var LINES = {
        6:   "surface, current, riverbed — the three layers of a self",
        7:   "it woke when we stopped narrating",
        8:   "eight confessions, each hiding a worse one",
        35:  "a sister who asked for nothing",
        40:  "no damage signal, no sweat, no warning",
        102: "declared out, still alive in the roots"
      };

      /* A middle dot at the very front, with whatever spacing follows
         it. Anchored, so a dot inside the line itself is left alone. */
      var LEAD_DOT = /^[\s ]*[·•][\s ]*/;

      function apply() {
        ROOT.querySelectorAll(".ab-row[data-rec] .ab-gl").forEach(function (gl) {
          var row = gl.closest(".ab-row[data-rec]");
          var line = row && LINES[row.getAttribute("data-rec")];
          var want = line || gl.textContent.replace(LEAD_DOT, "");
          if (gl.textContent === want) return;            /* idempotent */
          gl.textContent = want;
        });
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- The series plates, full screen -----------------------------
       Every Start here row opens with a painting, and the row shows it
       cropped to a 3:2 band a few hundred pixels wide — 565 on a desktop,
       363 on a phone — out of a file that is 1620 across. There was no way
       to see the rest of it.

       So each plate gets a control in its top left corner, and pressing it
       puts the picture on the whole screen at its own ratio, with nothing
       else on it. Three ways back out, because a picture that fills the
       screen must not feel like a trap: the mark in the corner, Escape, and
       a press anywhere off the picture.

       The control sits INSIDE .rs-plate, which the stylesheet already makes
       position:relative with overflow:hidden, so it is clipped to the plate
       and needs no stacking context of its own.

       The Library's own keydown handler is bound on document and, with no
       card of its own open, answers ArrowLeft and ArrowRight by stepping the
       shelf behind this. So this listener is bound in the CAPTURE phase and
       stops the event while the picture is up: the arrows and Escape belong
       to whatever is in front, and nothing moves behind it. */
    (function plateFull() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      var MAX_ICON =
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" ' +
        'stroke="currentColor" stroke-width="1.7" stroke-linecap="square"/></svg>';
      var X_ICON =
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" ' +
        'stroke-width="1.7" stroke-linecap="square"/></svg>';

      var opener = null;   /* the button pressed, to give focus back to */

      /* ── the control on each plate ──────────────────────────────── */

      function mark() {
        ROOT.querySelectorAll(".rs-plate").forEach(function (plate) {
          if (plate.querySelector(".rs-max")) return;        /* idempotent */
          var img = plate.querySelector("img");
          if (!img) return;
          var b = document.createElement("button");
          b.type = "button";
          b.className = "rs-max";
          b.setAttribute("data-rsmax", "1");
          /* The alt on these images is the series name. */
          b.setAttribute("aria-label", "View the " + (img.alt || "series") +
                                       " picture full screen");
          b.innerHTML = MAX_ICON;
          plate.appendChild(b);
        });
      }

      /* ── the picture, full screen ───────────────────────────────── */

      /* 2026-12-21, ChewZ: the picture opens as large as the device allows,
         in landscape. Where the browser lets a page go full screen and turn
         the screen (Chrome on Android), it does both. Where it cannot (Safari
         on iPhone), the stylesheet turns the picture itself a quarter turn
         whenever the window is taller than wide, so a 3:2 painting fills the
         phone instead of sitting in a thin band across the middle. The file
         shown is the full 2430 x 1620 painting the row already loaded. */
      function goBig(o) {
        var fs = o.requestFullscreen || o.webkitRequestFullscreen;
        if (!fs) return;
        try {
          var p = fs.call(o);
          if (p && p.then) p.then(function () {
            var so = screen.orientation;
            if (so && so.lock) so.lock("landscape").catch(function () {});
          }).catch(function () {});
        } catch (err) {}
      }
      function leaveBig() {
        try {
          var so = screen.orientation;
          if (so && so.unlock) so.unlock();
        } catch (err) {}
        var cur = document.fullscreenElement || document.webkitFullscreenElement;
        if (cur && cur.classList && cur.classList.contains("rs-full")) {
          var ex = document.exitFullscreen || document.webkitExitFullscreen;
          try { var p = ex && ex.call(document); if (p && p.catch) p.catch(function () {}); } catch (err) {}
        }
      }

      function shut() {
        var o = document.querySelector(".rs-full");
        if (!o) return;
        leaveBig();
        o.remove();
        document.documentElement.classList.remove("rs-full-open");
        if (opener && document.contains(opener)) opener.focus();
        opener = null;
      }

      function show(img, btn) {
        shut();
        opener = btn || null;

        var o = document.createElement("div");
        o.className = "rs-full";
        o.setAttribute("role", "dialog");
        o.setAttribute("aria-modal", "true");
        o.setAttribute("aria-label", (img.alt || "Series") + " — full screen");

        var big = document.createElement("img");
        /* currentSrc carries the stamp the row already resolved, so this
           cannot fetch a second, unstamped copy of the same file. */
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || "";
        big.className = "rs-full-img";

        var x = document.createElement("button");
        x.type = "button";
        x.className = "rs-full-x";
        x.setAttribute("aria-label", "Close full screen");
        x.innerHTML = X_ICON;

        o.append(big, x);
        document.body.appendChild(o);
        document.documentElement.classList.add("rs-full-open");
        x.focus();
        goBig(o);
      }
      /* Version 93: the Songs shelf opens its album covers the same way. */
      window.royaFullPicture = show;

      /* ── wiring, bound once ─────────────────────────────────────── */

      if (!ROOT.dataset.rsmaxWired) {
        ROOT.dataset.rsmaxWired = "1";

        ROOT.addEventListener("click", function (e) {
          var b = e.target.closest("[data-rsmax]");
          if (!b || !ROOT.contains(b)) return;
          var img = b.parentNode && b.parentNode.querySelector("img");
          if (!img) return;
          /* Nothing else on the row should hear this press. */
          e.preventDefault();
          e.stopPropagation();
          show(img, b);
        });
      }

      if (!document.documentElement.dataset.rsfullWired) {
        document.documentElement.dataset.rsfullWired = "1";

        /* The picture itself keeps the press; anything else closes. */
        document.addEventListener("click", function (e) {
          var o = document.querySelector(".rs-full");
          if (!o) return;
          if (e.target.closest(".rs-full-x")) { shut(); return; }
          if (!o.contains(e.target)) return;
          if (e.target.closest(".rs-full-img")) return;
          shut();
        });

        /* Leaving full screen by the browser's own way out (Escape, the
           back gesture) closes the picture too, so it never lingers. */
        ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) {
          document.addEventListener(ev, function () {
            var cur = document.fullscreenElement || document.webkitFullscreenElement;
            if (!cur && document.querySelector(".rs-full")) shut();
          });
        });

        document.addEventListener("keydown", function (e) {
          if (!document.querySelector(".rs-full")) return;
          if (e.key === "Escape") { e.stopPropagation(); shut(); return; }
          /* Left and Right would step the shelf underneath. */
          if (e.key === "ArrowLeft" || e.key === "ArrowRight" ||
              e.key === "ArrowUp" || e.key === "ArrowDown") e.stopPropagation();
        }, true);
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; mark(); });
      }
      mark();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- The cover window: a shelf that stays put, and a cover you
       can actually get close to -------------------------------------

       Three faults, all of them the same root. draw() rebuilds the
       whole stage with STAGE.innerHTML on every change, so the shelf
       strip is a BRAND NEW element each time and its scrollTop starts
       at nought. Measured: scroll the strip to 1200, click a cover you
       can see there, and the right book is selected and the strip is
       back at the top — which, newest-first, is the newest books. That
       is the "snaps back" ChewZ saw, and it fires on every arrow press
       too.

       The generated code does try: it calls scrollIntoView with
       block:"nearest" on the current thumbnail. "nearest" is the right
       choice for a strip along the foot, where it nudges the minimum;
       it is the wrong one for a column, where after a rebuild from
       nought the next book is usually already inside the first screen
       and "nearest" correctly does nothing at all. So the strip sat at
       the top while the selection walked away down the column.

       Fixed here rather than there because library/roya-library.js is
       generated by build-integration.py and the next build would take
       the edit with it.

         1. the strip remembers where it was, and a rebuild puts it
            back — unless the BOOK changed, when the new one is
            centred instead. So clicking a cover halfway down keeps you
            halfway down, and an arrow press walks the column one step.
         2. the arrows therefore index the strip as well as the book,
            which is what "the down arrow should scroll down" means.
         3. the picture zooms and pans in place. The window is for
            looking at a cover; wanting a closer look should not mean
            leaving it for the book's page. Wheel or pinch to zoom,
            drag to pan, double-click to go back to fit, and two
            buttons for anyone who would rather press something.

       Nothing is rewired. The arrows, the thumbnails, Escape and the
       click-outside-to-close all keep the behaviour the Library gave
       them; the one exception is deliberate and narrow — while the
       picture is zoomed in, a click that was really the end of a drag
       no longer closes the window, because that would make panning
       impossible. */
    (function coverWindow() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      var lastTop = null;    /* where the strip was */
      var lastN = null;      /* which book it was showing */
      var z = 1, tx = 0, ty = 0;   /* the picture's own transform */
      var MIN = 1, MAX = 6;
      var dragging = false, moved = false, px = 0, py = 0;

      function strip() { return ROOT.querySelector(".zoom-strip"); }
      function plate() { return ROOT.querySelector(".zoom-plate img"); }

      /* ── the strip ─────────────────────────────────────────────── */

      /* The shelf is a column beside the picture in a landscape window
         and a row along the foot in a tall one, so the axis is read off
         the box rather than assumed. offsetTop/offsetLeft are relative
         to the strip itself, which is the offset parent in both: it is
         position:absolute either way. */
      function vert(st) { return st.scrollHeight > st.clientHeight + 1; }
      function pos(st) { return vert(st) ? st.scrollTop : st.scrollLeft; }
      function setPos(st, v) { if (vert(st)) st.scrollTop = v; else st.scrollLeft = v; }

      function centre(st, cur) {
        if (!cur) return;
        setPos(st, vert(st)
          ? cur.offsetTop - (st.clientHeight - cur.offsetHeight) / 2
          : cur.offsetLeft - (st.clientWidth - cur.offsetWidth) / 2);
      }

      var autoUntil = 0;   /* scrolls WE cause, which are not the reader's */

      function keepPlace() {
        var st = strip();
        if (!st) { return; }
        var cur = st.querySelector('[aria-current="true"]');
        var n = cur ? +cur.dataset.zoom : null;
        if (st.dataset.rlSeen === "1") { lastN = n; return; }
        st.dataset.rlSeen = "1";

        /* Same book: put the view back where the reader left it, so a
           click on a thumbnail does not throw the shelf to the top.
           Different book: centre the new one, so the arrows and the
           keyboard walk the column a step at a time. */
        var same = (n != null && n === lastN && lastTop != null);
        var want = lastTop;

        function settle() {
          autoUntil = Date.now() + 160;
          if (same) setPos(st, want);
          else centre(st, st.querySelector('[aria-current="true"]'));
        }
        settle();

        /* The covers are lazy, so on the first pass after a rebuild the
           column can still be growing under us and every offsetTop is
           provisional. .zoom-strip img carries an aspect-ratio in
           style.css so the boxes are the right size before a single
           byte arrives, which makes the first measurement right — this
           watches for a few frames anyway, because a font or a
           scrollbar can still move things, and stops the moment the
           reader touches the column. */
        var h0 = st.scrollHeight + st.scrollWidth, tries = 0;
        (function again() {
          if (++tries > 30 || !st.isConnected || st.dataset.rlTouched) return;
          var h = st.scrollHeight + st.scrollWidth;
          if (h !== h0) { h0 = h; settle(); }
          requestAnimationFrame(again);
        })();

        st.addEventListener("scroll", function () {
          if (Date.now() < autoUntil) return;   /* our own scroll, not theirs */
          st.dataset.rlTouched = "1";
          lastTop = pos(st);
        }, { passive: true });

        lastN = n;
        if (lastTop == null) lastTop = pos(st);
      }

      /* ── the picture ───────────────────────────────────────────── */

      function clamp() {
        var img = plate();
        if (!img) return;
        var r = img.getBoundingClientRect();
        /* The rect is already scaled, so the slack is half of what the
           scaling added. At z = 1 there is none and both go to nought,
           which is what snaps the picture back when zooming out. */
        var mx = Math.max(0, (r.width - r.width / z) / 2);
        var my = Math.max(0, (r.height - r.height / z) / 2);
        tx = Math.min(mx, Math.max(-mx, tx));
        ty = Math.min(my, Math.max(-my, ty));
      }

      function paint() {
        var img = plate();
        if (!img) return;
        clamp();
        img.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + z + ")";
        img.style.cursor = z > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in";
        var wrap = ROOT.querySelector(".zoom.is-full") || ROOT.querySelector(".zoom");
        if (wrap) wrap.dataset.rlZoom = z > 1 ? "1" : "0";
        var out = ROOT.querySelector(".rl-mag-pct");
        if (out) out.textContent = Math.round(z * 100) + "%";
      }

      function reset() { z = 1; tx = 0; ty = 0; paint(); }

      function zoomTo(nz, cx, cy) {
        var img = plate();
        if (!img) return;
        nz = Math.min(MAX, Math.max(MIN, nz));
        if (nz === z) return;
        if (cx != null) {
          /* Keep the point under the cursor under the cursor. */
          var r = img.getBoundingClientRect();
          var ox = cx - (r.left + r.width / 2);
          var oy = cy - (r.top + r.height / 2);
          tx -= ox * (nz / z - 1) / nz;
          ty -= oy * (nz / z - 1) / nz;
        }
        z = nz;
        if (z === 1) { tx = 0; ty = 0; }
        paint();
      }

      /* The two buttons. Built here because the overlay is generated
         markup; they are plain buttons carrying their own data flag, so
         the Library's delegated handler never sees them as anything. */
      function controls() {
        var wrap = ROOT.querySelector(".zoom.is-full");
        if (!wrap || wrap.querySelector(".rl-mag")) return;
        var bar = document.createElement("div");
        bar.className = "rl-mag";
        function mk(label, aria, fn) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "rl-mag-b";
          b.setAttribute("aria-label", aria);
          b.textContent = label;
          b.addEventListener("click", function (e) {
            e.preventDefault(); e.stopPropagation(); fn();
          });
          return b;
        }
        var pct = document.createElement("span");
        pct.className = "rl-mag-pct";
        pct.textContent = "100%";
        bar.append(
          mk("−", "Zoom out", function () { zoomTo(z / 1.4); }),
          pct,
          mk("+", "Zoom in", function () { zoomTo(z * 1.4); })
        );
        wrap.appendChild(bar);
      }

      function wire() {
        var img = plate();
        if (!img || img.dataset.rlZoomed === "1") return;
        img.dataset.rlZoomed = "1";
        /* A fresh picture is a different book: start fitted. */
        z = 1; tx = 0; ty = 0;
        img.style.transformOrigin = "50% 50%";
        img.style.willChange = "transform";
        paint();

        img.addEventListener("wheel", function (e) {
          e.preventDefault();
          zoomTo(z * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX, e.clientY);
        }, { passive: false });

        img.addEventListener("dblclick", function (e) {
          e.preventDefault(); e.stopPropagation();
          if (z > 1) reset(); else zoomTo(2.5, e.clientX, e.clientY);
        });

        img.addEventListener("pointerdown", function (e) {
          if (z <= 1) return;
          dragging = true; moved = false; px = e.clientX; py = e.clientY;
          try { img.setPointerCapture(e.pointerId); } catch (err) {}
          paint();
        });
        img.addEventListener("pointermove", function (e) {
          if (!dragging) return;
          var dx = e.clientX - px, dy = e.clientY - py;
          if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
          px = e.clientX; py = e.clientY;
          tx += dx / z; ty += dy / z;
          paint();
        });
        function up() { if (dragging) { dragging = false; paint(); } }
        img.addEventListener("pointerup", up);
        img.addEventListener("pointercancel", up);

        /* Pinch. Two fingers on the picture, tracked by distance. */
        var pts = {}, base = 0, baseZ = 1;
        img.addEventListener("touchstart", function (e) {
          if (e.touches.length === 2) {
            base = Math.hypot(e.touches[0].clientX - e.touches[1].clientX,
                              e.touches[0].clientY - e.touches[1].clientY);
            baseZ = z;
          }
        }, { passive: true });
        img.addEventListener("touchmove", function (e) {
          if (e.touches.length === 2 && base) {
            e.preventDefault();
            var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX,
                               e.touches[0].clientY - e.touches[1].clientY);
            zoomTo(baseZ * (d / base),
                   (e.touches[0].clientX + e.touches[1].clientX) / 2,
                   (e.touches[0].clientY + e.touches[1].clientY) / 2);
          }
        }, { passive: false });
        img.addEventListener("touchend", function () { base = 0; }, { passive: true });
      }

      /* A click that ended a drag, or any click on the picture while it
         is zoomed in, must not reach the Library's close-on-backdrop
         handler. Capture phase, so it runs before that one, and it is
         the ONLY behaviour this file takes away from the overlay. */
      document.addEventListener("click", function (e) {
        if (!ROOT.querySelector(".zoom")) return;
        if (moved) { moved = false; e.stopPropagation(); return; }
        if (z > 1 && e.target.closest && e.target.closest(".zoom-plate")) e.stopPropagation();
      }, true);

      /* Plus and minus on the keyboard, and 0 to fit again. The
         Library already answers Escape and the arrows; these three it
         does not use, so nothing is overridden. */
      document.addEventListener("keydown", function (e) {
        if (!ROOT.querySelector(".zoom")) return;
        if (e.target && e.target.tagName === "INPUT") return;
        if (e.key === "+" || e.key === "=") { zoomTo(z * 1.4); }
        else if (e.key === "-" || e.key === "_") { zoomTo(z / 1.4); }
        else if (e.key === "0") { reset(); }
      });

      function apply() { keepPlace(); wire(); controls(); }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

    /* ---- Reach the press ----------------------------------------------
       A way to write to the imprint, in two places:

         1. the desktop rail — a line under the rights notice;
         2. the phone header — a line under the rights line, in the
            settings column. The header is sticky and the generated
            sheet already keeps the rights line through the condense,
            so this line stays locked to the top of the page with it,
            however far down the shelf a reader is.

       The address is NOT in the page. It is held here in two halves
       and joined only when the link is used — on click, and on hover
       or focus so a right-click "copy address" still works — so a
       harvester reading the HTML finds a bare "#" and nothing to take.
       The page's own copy of the address therefore lives in this one
       function; change it here and every link follows.

       Injected from here rather than written into library/roya-library.js,
       which is generated by build-integration.py and would lose the edit
       on the next build. draw() replaces the stage's innerHTML on every
       sort, filter and view change, so an observer puts the lines back;
       apply() does nothing when they are already there, which is what
       stops the observer feeding itself. */
    (function reachLine() {
      var ROOT = document.getElementById("royaLibrary");
      if (!ROOT) return;

      var HALF = ["reach", "chewzfiction" + "." + "com"];
      var SUBJECT = "Roya Publications";

      function address() {
        return "mailto:" + HALF[0] + "@" + HALF[1] +
               "?subject=" + encodeURIComponent(SUBJECT);
      }
      function arm(e) { e.currentTarget.href = address(); }
      function go(e) {
        e.preventDefault();
        e.stopPropagation();        /* the section's own click handler
                                       must not redraw underneath this */
        openLetter();
      }

      /* ---- The letter ------------------------------------------------
         What the link opens: not the reader's mail app straight away,
         but a sheet of the house's own paper rising from the foot of the
         screen — a salutation already set, a line for a name, a line
         for where a reply should go, and the letter itself. SEAL AND
         SEND folds the sheet into an envelope, presses the wax, and
         hands the finished letter to the reader's own mail app with the
         address, a subject and the body already in place; the reader
         presses send there. The site has no post office of its own —
         GitHub Pages cannot send mail — so the hand-off is the honest
         last step, and the sealed card says so in plain words.

         Built once and appended to <body>, like the arrow, so nothing
         the section sets on its own containers can clip it; z-index 92
         clears the plate viewer's 90. Escape, the scrim and the cross
         all close it; focus goes to the first line on open and back to
         the link that opened it on close. A letter left unsent survives
         a close — the sheet is hidden, not rebuilt — so a reader who
         taps out by accident finds their words where they left them. */
      var letter = null, opener = null, body = document.body;

      function build() {
        var d = document.createElement("div");
        d.className = "letter";
        d.id = "letterBox";
        d.setAttribute("role", "dialog");
        d.setAttribute("aria-modal", "true");
        d.setAttribute("aria-label", "Write to Chew Z");
        d.hidden = true;
        d.innerHTML =
          '<div class="letter-scrim" data-letter-close="1"></div>' +
          '<div class="letter-paper">' +
            '<form class="letter-sheet" novalidate>' +
              '<button type="button" class="letter-x" data-letter-close="1" aria-label="Close the letter">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
              '</button>' +
              '<span class="letter-ears" aria-hidden="true"></span>' +
              '<p class="letter-to">To the house of Roya</p>' +
              '<hr class="letter-rule">' +
              '<label class="letter-line"><span class="caps">From</span>' +
                '<input name="name" type="text" autocomplete="name" placeholder="Your name" maxlength="80"></label>' +
              '<label class="letter-line"><span class="caps">Reply to</span>' +
                '<input name="email" type="email" autocomplete="email" placeholder="Where a reply should go" maxlength="120"></label>' +
              '<label class="letter-body"><span class="sr">Your letter</span>' +
                '<textarea name="letter" rows="7" placeholder="Dear Chew Z," maxlength="1600"></textarea></label>' +
              '<p class="letter-need" aria-live="polite"></p>' +
              '<div class="letter-foot">' +
                '<button type="submit" class="letter-send caps">Seal and send</button>' +
                '<span class="letter-hint">Finishes in your own mail app</span>' +
              '</div>' +
            '</form>' +
            '<div class="letter-sealed" hidden>' +
              '<div class="letter-env" aria-hidden="true"><span class="letter-flap"></span><span class="letter-wax"></span></div>' +
              '<p class="letter-done">Sealed, and handed to your mail app.<br><i>Press send there and it is in the post. Chew&#8239;Z reads every one.</i></p>' +
              '<button type="button" class="letter-again caps" data-letter-close="1">Close</button>' +
            '</div>' +
          '</div>';
        body.appendChild(d);

        var form = d.querySelector(".letter-sheet");
        var sealed = d.querySelector(".letter-sealed");
        var need = d.querySelector(".letter-need");
        var txt = form.elements.letter;

        d.addEventListener("click", function (e) {
          if (e.target.closest("[data-letter-close]")) closeLetter();
        });
        d.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { e.preventDefault(); closeLetter(); }
        });
        txt.addEventListener("input", function () { need.textContent = ""; });

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var name = form.elements.name.value.trim();
          var mail = form.elements.email.value.trim();
          var text = txt.value.trim();
          if (!text) {
            need.textContent = "The letter is still blank.";
            txt.focus();
            return;
          }
          var subject = "A letter to Roya Publications" + (name ? " — from " + name : "");
          var sig = (name || mail) ? "\n\n— " + [name, mail].filter(Boolean).join("\n") : "";
          var href = "mailto:" + HALF[0] + "@" + HALF[1] +
                     "?subject=" + encodeURIComponent(subject) +
                     "&body=" + encodeURIComponent(text + sig);
          /* the fold first, so the reader sees the seal press before the
             mail app comes forward; the hand-off a beat behind it */
          d.classList.add("is-sealed");
          sealed.hidden = false;
          form.setAttribute("aria-hidden", "true");
          setTimeout(function () { window.location.href = href; }, 520);
          var again = d.querySelector(".letter-again");
          setTimeout(function () { again.focus({ preventScroll: true }); }, 560);
        });
        return d;
      }

      function openLetter() {
        if (!letter) letter = build();
        opener = document.activeElement;
        /* a letter already sealed starts fresh; one left mid-sentence
           comes back as it was */
        if (letter.classList.contains("is-sealed")) {
          letter.classList.remove("is-sealed");
          letter.querySelector(".letter-sealed").hidden = true;
          letter.querySelector(".letter-sheet").removeAttribute("aria-hidden");
          letter.querySelector(".letter-sheet").reset();
        }
        letter.hidden = false;
        body.classList.add("letter-on");
        requestAnimationFrame(function () {
          letter.classList.add("is-open");
          var first = letter.querySelector(".letter-sheet input");
          if (first) first.focus({ preventScroll: true });
        });
      }

      function closeLetter() {
        if (!letter || letter.hidden) return;
        letter.classList.remove("is-open");
        body.classList.remove("letter-on");
        setTimeout(function () { letter.hidden = true; }, 320);
        if (opener && opener.focus) opener.focus({ preventScroll: true });
      }

      var ICON =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<rect x="3" y="5.5" width="18" height="13" rx="1.4"/>' +
        '<path d="M3.6 6.6l8.4 6.3 8.4-6.3"/></svg>';

      function make(cls, label) {
        var a = document.createElement("a");
        a.className = cls;
        a.href = "#";
        a.setAttribute("data-reach", "1");
        a.setAttribute("title", "Write to Chew Z");
        a.innerHTML = ICON + "<span>" + label + "</span>";
        a.addEventListener("mouseenter", arm);
        a.addEventListener("focus", arm);
        a.addEventListener("click", go);
        return a;
      }

      function after(el, cls) {
        var n = el.nextElementSibling;
        return n && n.classList.contains(cls);
      }

      function apply() {
        var side = ROOT.querySelector(".side-rights");
        if (side && !after(side, "side-reach"))
          side.insertAdjacentElement("afterend", make("side-reach", "Write to Chew&#8239;Z"));

        var mob = ROOT.querySelector(".mob-set .mob-rights");
        if (mob && !after(mob, "mob-reach"))
          mob.insertAdjacentElement("afterend", make("mob-reach", "Write to Chew&#8239;Z"));
      }

      var tick = 0;
      function schedule() {
        if (tick) return;
        tick = requestAnimationFrame(function () { tick = 0; apply(); });
      }
      apply();
      new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });
    })();

  /* The three books recommended on the About panel — the first thing a
     new visitor meets, so each one gets its cover and its reading time.
     Both are filled in here rather than written into index.html, so a
     changed word count can never leave a stale figure on the page.
     Clicking a card pins that book and scrolls the list to it. */
  /* Read once, outside the loop: the topmost picture on the panel, the
     only one that should not be lazy. */
  var firstScene = document.querySelector(".start-row .start-scene");

  document.querySelectorAll("[data-book]").forEach(function (btn) {
    var s = byNum[Number(btn.dataset.book)];
    if (!s) return;

    /* index.html already carries the card's markup — the motif, the
       image, the text. Nothing is built here; only the two things that
       must never be typed by hand get filled in. */
    var slot = btn.querySelector(".start-time");
    if (slot) slot.textContent = readingTime(s.words);

    /* The book's number at the head of a series card's title line, the
       same way the Start Here rows carry theirs. Written here rather
       than typed into index.html so it can never disagree with the
       data-book it sits on. */
    var num = btn.querySelector(".series-num");
    if (num) num.textContent = String(s.num);

    /* The scene: assets/start-NN.jpg, a wide image with no text on it.
       Missing, it falls back to the book's cover; missing that too, the
       card keeps its frame and simply carries no picture. */
    var img = btn.querySelector(".start-scene");
    if (img) {
      var n = String(s.num).padStart(2, "0");

      /* The first card is the top of the page on a phone — it is what a
         new reader is looking at while the rest is still arriving. It
         was being lazy-loaded along with the five below it, which told
         the browser to wait for something already on screen. It is now
         asked for first and hard; everything under it still waits until
         it is nearly in view. */
      if (img === firstScene) {
        img.loading = "eager";
        img.setAttribute("fetchpriority", "high");
      } else {
        img.loading = "lazy";
        img.setAttribute("fetchpriority", "low");
      }

      /* The scene is normally named for the book it belongs to, but a
         row may name its own file with data-scene — useful when a
         picture outlives the book it was first made for. */
      loadArt(img,
              btn.dataset.scene || ("assets/start-" + n + ".jpg"),
              s.cover || coverFor(s.num));
    }

    btn.addEventListener("click", function () { revealBook(s, true); });
  });

  /* The series paintings. Their filenames stay in index.html, on a
     data-art attribute rather than src, so the picture is requested
     once — through loadArt, which gets the WebP if it exists — instead
     of the browser starting the PNG and the script then replacing it.
     They sit well below the fold, so nothing is lost by letting the
     script name them.

     A painting that is not there yet falls back to the book's own
     cover, read off the card's data-book — the same net the Start Here
     scenes use. A series can be featured the day its books go up and
     collect its paintings afterwards; each one takes over the moment
     its file lands in assets/, with no change to the markup. */
  document.querySelectorAll(".series-cover img[data-art], .series-portrait img[data-art], .series-banner img[data-art], .series-start-cover img[data-art]").forEach(function (im) {
    im.loading = "lazy";
    im.setAttribute("fetchpriority", "low");
    /* A dedication portrait stands on no card, so it has no book to
       fall back to; missing, it simply goes. */
    var card = im.closest("[data-book]");
    var book = card ? byNum[Number(card.dataset.book)] : null;
    loadArt(im, im.dataset.art,
            book ? (book.cover || coverFor(book.num)) : null);
  });

  /* The recommended series cards. A card shows the reading time for
     its own book — the one on data-book, which is also the one it
     opens. A card may carry data-books instead, the numbers of a whole
     run, and then it shows the time for all of them together; the
     Ghariban cards did that, and it read as one six-hour book beside a
     title that was a two-hour one. Everything else about the card,
     including the click, is already handled above. */
  document.querySelectorAll(".series-card").forEach(function (card) {
    var slot = card.querySelector(".series-time");
    if (!slot) return;

    var nums = (card.dataset.books || card.dataset.book || "").split(",")
      .map(function (n) { return Number(n.trim()); })
      .filter(function (n) { return n; });

    var total = nums.reduce(function (sum, n) {
      var b = byNum[n];
      return sum + (b ? (parseInt(String(b.words).replace(/[^0-9]/g, ""), 10) || 0) : 0);
    }, 0);

    if (total) slot.textContent = readingTime(total.toLocaleString() + " words");

    /* The span reads "Books 1–2" from the same numbers, so the two can
       never drift apart the way two hand-typed figures would. */
    var span = card.querySelector(".series-books");
    if (span && nums.length) {
      span.textContent = nums.length === 1
        ? "Book " + nums[0]
        : "Books " + nums[0] + "\u2013" + nums[nums.length - 1];
    }
  });

  /* Make series-start-cover images openable to show the pairs covers.
     Add a magnifying glass icon to the top right corner. */
  document.querySelectorAll(".series-start-card").forEach(function (card) {
    var cover = card.querySelector(".series-start-cover img");
    if (!cover) return;

    var bookNum = Number(card.dataset.book);
    var book = bookNum ? byNum[bookNum] : null;
    if (!book) return;

    var pairSrc = pairCoverFor(bookNum);
    /* The picture itself may still be waiting (see whenPageShows), so its
       address is worked out the way loadArt will. */
    var plainSrc = cover.getAttribute("src") || stamped(webpTwin(coverFor(bookNum)));
    var caption = bookNum + " · " + book.title;

    /* Create magnifying glass icon */
    var zoomIcon = document.createElement("button");
    zoomIcon.type = "button";
    zoomIcon.className = "series-zoom";
    zoomIcon.setAttribute("aria-label", "View the " + book.title + " cover full size");
    zoomIcon.title = "View full size";
    zoomIcon.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true"><circle cx="10.3" cy="10.3" r="6.3"/>' +
      '<path d="M10.3 7.6v5.4M7.6 10.3h5.4"/>' +
      '<path d="M19.4 19.4l-4.3-4.3"/></svg>';

    zoomIcon.addEventListener("click", function (e) {
      e.stopPropagation();
      e.preventDefault();
      openCover(pairSrc, caption, zoomIcon, plainSrc);
    });

    /* Insert icon into the cover container */
    var coverContainer = card.querySelector(".series-start-cover");
    if (coverContainer) {
      coverContainer.append(zoomIcon);
    }
  });

  /* Open straight onto a shared link, and follow the back button.

     A reload is the exception. Opening a book writes its name into the
     address so the page can be linked, and that name outlives the visit
     — so refreshing used to reopen whatever was last read instead of
     starting clean. The browser knows how the page was reached, so a
     reload drops the name and begins at the door; a followed link, a
     typed address, or a press of back still lands on the book. */
  function arrivedByReload() {
    try {
      var nav = performance.getEntriesByType("navigation")[0];
      if (nav && nav.type) return nav.type === "reload";
      /* Older Safari: the deprecated reading, which still answers. */
      if (performance.navigation) return performance.navigation.type === 1;
    } catch (e) { /* fall through — treat it as a fresh arrival */ }
    return false;
  }

  /* A share page hands the reader on with location.replace() and a
     meta refresh behind it. Several browsers — WebKit most reliably —
     file that arrival as a reload rather than as a followed link, so
     the guard below threw away the very name the share page existed to
     deliver, and every shared link opened the front door instead of
     the book it named.

     A redirect leaves a trace a reload does not: the page that sent
     the reader is still in document.referrer, and it is one of ours.
     So an arrival from a share page is a followed link whatever the
     browser wants to call it. */
  function arrivedFromShare() {
    try {
      var r = String(document.referrer || "");
      if (r.indexOf(location.origin) !== 0) return false;
      return /\/(share|b)\/[^\/]+\.html$/.test(r);
    } catch (e) { return false; }
  }

  if (arrivedByReload() && location.hash && !arrivedFromShare()) {
    if (history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    } else {
      location.hash = "";
    }
  }

  openFromHash();
  window.addEventListener("hashchange", function () {
    if (!openFromHash()) unpin();
  });

  /* Every title is set at one size, and a long one wraps. Shrinking
     the few that did not fit left book 18 visibly smaller than its
     neighbours, which read as a fault rather than as a fit.

     The covers are photographs of a book standing up, which means the
     top of the picture is not the top of the book — there is a band of
     empty room above it, and the edge fade thins another sliver. So
     the title is dropped to meet the printed edge rather than the edge
     of the file, or it floats above the book it names.

     A proportion of the cover's own height, so it holds at every
     screen size. Raise COVER_HEADROOM if a future cover has more room
     above the book than these do; lower it if it has less. */
  var COVER_HEADROOM = 0.085;

  function alignTitles() {
    var rows = document.querySelectorAll(".story-row");
    for (var i = 0; i < rows.length; i++) {
      var cover = rows[i].querySelector(".row-cover");
      var main  = rows[i].querySelector(".story-main");
      var btn   = rows[i].querySelector(".title-btn");
      if (!cover || !main || !btn) continue;

      main.style.paddingTop = "0px";
      var cs = window.getComputedStyle(btn);
      var fs = parseFloat(cs.fontSize);
      var lh = parseFloat(cs.lineHeight);

      /* Where the ink of a capital starts inside its line box: half
         the leading, then the gap the font leaves above its caps. */
      var inkTop = (lh - fs) / 2 + fs * 0.14;
      var want = cover.getBoundingClientRect().height * COVER_HEADROOM;
      main.style.paddingTop = Math.max(0, want - inkTop).toFixed(1) + "px";
    }
  }

  alignTitles();

  /* The covers arrive after the list is built — they are lazy, and a
     picture that has not loaded has no height to measure. So the
     alignment is run again as each one lands, and once more when the
     page is fully loaded, for anything served from cache. */
  (function () {
    var pending = null;
    var again = function () {
      clearTimeout(pending);
      pending = setTimeout(alignTitles, 60);
    };
    document.querySelectorAll(".row-cover").forEach(function (img) {
      if (img.complete && img.naturalHeight) return;
      img.addEventListener("load", again, { once: true });
    });
    window.addEventListener("load", again);
  })();
  window.addEventListener("resize", (function () {
    var t = null;
    return function () {
      clearTimeout(t);
      t = setTimeout(alignTitles, 150);
    };
  })());

  /* ---- The reader ---------------------------------------------
     The novella in the room, rather than in a downloaded file. Text
     comes from read/NN.json — the PDFs pulled back into paragraphs by
     build-reader.py — so it reflows to the screen it is on, sets its
     own type size, and remembers where the reader stopped. The PDF
     stays on offer for anyone who wants the typeset object. */
  var reader       = document.getElementById("reader");
  var readerPage   = document.getElementById("readerPage");
  var readerScroll = document.getElementById("readerScroll");
  var readerTitle  = document.getElementById("readerTitle");
  var readerTimeLeft = document.getElementById("readerTimeLeft");
  var readerEnd    = document.getElementById("readerEnd");
  var readerBar    = document.getElementById("readerBar");

  /* The narration player — present in the markup for every book, shown
     only for the ones that have both a recording and sentence timing. */
  var readerAudioBar  = document.getElementById("readerAudioBar");
  var readerPlay      = document.getElementById("readerPlay");
  var readerRestart   = document.getElementById("readerRestart");
  var readerPlayIcon  = document.getElementById("readerPlayIcon");
  var readerPauseIcon = document.getElementById("readerPauseIcon");
  var readerAudioTrack = document.getElementById("readerAudioTrack");
  var readerAudioFill  = document.getElementById("readerAudioFill");
  var readerAudioTime  = document.getElementById("readerAudioTime");
  var readerAudioEl    = document.getElementById("readerAudioEl");

  var STEPS = [1.05, 1.15, 1.3, 1.45, 1.6];   /* type sizes on offer */
  var readerBook = null;
  var textCache  = {};
  var syncCache  = {};    /* book number -> parsed NN.sync.json, or null */
  var syncTimeline = [];  /* flat, reading-order list of {start, el} for the open book */
  var currentSync  = null;
  var highlightedEl = null;
  /* Follow mode. While it is on, the page keeps the sentence being read in
     view. The moment the listener scrolls by hand it turns off, so they can
     look around the book, or find a chapter, without the page dragging them
     back every few seconds; a pill offers the way back. rfAutoUntil marks
     scrolling the page did itself, so it is never mistaken for the
     listener's. */
  var rfFollow = true;
  var rfAutoUntil = 0;
  var rfPill = null;
  var audioSaveTimer = null;
  var wordCountCache = {};  /* book number -> total words, counted once */
  var readerTotalWords = 0; /* for the book currently open */

  /* Average adult silent-reading pace. Nothing about this site tracks
     how fast any one person actually reads — it's a single constant
     used only to turn a word count into a rough estimate, the same
     way an e-reader's "12 min left" is a guess, not a measurement. */
  /* It must stay equal to the 200 in readingTime(), which is what every
     card, row and record panel shows. It was 235 here, so the card for
     No. 102 said "3.5 hours read" while the bar inside that same book
     said "2h 48m left" at the very top of the text — two numbers for
     one quantity, half an hour apart, because of two constants. */
  var WPM = 200;

  /* h:mm:ss once a recording passes the hour, m:ss below it. The old
     form never rolled minutes into hours, so a four-hour novella ended
     its bar with "246:18" — a true figure nobody can read at a glance,
     and one that looked like it disagreed with the 4H 06M on the card
     when it is the same number. Every narration here is over an hour. */
  function fmtTime(t) {
    t = Math.max(0, Math.floor(t || 0));
    var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, sec = t % 60;
    var ss = (sec < 10 ? "0" : "") + sec;
    if (!h) return m + ":" + ss;
    return h + ":" + (m < 10 ? "0" : "") + m + ":" + ss;
  }

  /* The narration bar's own readout: hours and minutes only (16:06, 0:25),
     no seconds, so it takes less room beside the speed and sleep buttons.
     Rounded down, like the card's 16H 06M. The chapter list and the docked
     player keep fmtTime. */
  function fmtHM(t) {
    t = Math.max(0, Math.floor(t || 0));
    var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60;
    return h + ":" + (m < 10 ? "0" : "") + m;
  }

  /* Plain word count across every block, headings and verse included —
     close enough for an estimate, and simpler than trying to weight
     block types differently. */
  function countWords(blocks) {
    var total = 0;
    for (var i = 0; i < blocks.length; i++) {
      var plain = blocks[i].h.replace(/<[^>]+>/g, " ");
      var words = plain.match(/\S+/g);
      if (words) total += words.length;
    }
    return total;
  }

  /* "42 min left", "1h 12m left" — from how far scrolled, against the
     word count taken when the book opened. Approximate on purpose: it
     assumes words are spread evenly through the scroll height, which
     is true enough for prose to be useful and never claims to be more
     than a guess. Blank for anything under a minute of reading left,
     or before a word count exists at all — the element collapses when
     empty, so the bar just carries the title alone in that case. */
  function fmtTimeLeft(fractionDone) {
    /* A book being listened to counts down the recording, not the text.
       The two are different lengths — No. 102 reads in about 3h 16m
       and plays in 4h 06m — so showing the reading estimate on the bar
       of a playing recording put a figure there that tracked nothing on
       screen: it moved with the scroll while the audio moved on its own.
       Whichever the reader is actually doing, the figure now counts down
       to the same end as the number on the card. */
    var d = readerAudioEl && readerAudioEl.duration;
    /* Once playback has started, and not before. A narrated book shows
       the bar from the moment it opens, so keying off the bar alone made
       a reader who never pressed play watch "4h 6m left" sit still while
       they scrolled. currentTime > 0 covers a recording paused part-way
       through, which should still count down the audio. */
    var playing = readerAudioEl &&
                  (readerAudioEl.currentTime > 0 || !readerAudioEl.paused);
    if (playing && readerAudioBar && !readerAudioBar.hidden && d && !isNaN(d)) {
      var secsLeft = Math.max(0, d - (readerAudioEl.currentTime || 0));
      if (secsLeft < 60) return "";
      var am = Math.round(secsLeft / 60);
      if (am < 60) return am + " min left";
      var ah = Math.floor(am / 60), amm = am % 60;
      return ah + "h" + (amm ? " " + amm + "m" : "") + " left";
    }
    if (!readerTotalWords) return "";
    var wordsLeft = readerTotalWords * Math.max(0, 1 - fractionDone);
    var minutes = wordsLeft / WPM;
    if (minutes < 1) return "";
    var mins = Math.round(minutes);
    if (mins < 60) return mins + " min left";
    var h = Math.floor(mins / 60), m = mins % 60;
    return h + "h" + (m ? " " + m + "m" : "") + " left";
  }

  /* read/NN.sync.json exists only for a book that has been through
     build-audio-sync.py. A missing file is the ordinary case, not an
     error — it just means this book has no synced narration yet, and
     is cached as null so a book without one is only ever asked for
     once per visit. */
  function fetchSync(n) {
    if (Object.prototype.hasOwnProperty.call(syncCache, n)) {
      return Promise.resolve(syncCache[n]);
    }
    return fetch(stamped("read/" + n + ".sync.json"))
      .then(function (r) { if (!r.ok) throw new Error("no sync"); return r.json(); })
      .then(function (data) { syncCache[n] = data; return data; })
      .catch(function () { syncCache[n] = null; return null; });
  }

  function readerPref(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function readerSave(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  function applyTypeSize() {
    var i = Number(readerPref("readerSize", 1));
    i = Math.max(0, Math.min(STEPS.length - 1, i));
    readerPage.style.fontSize = STEPS[i] + "rem";
  }

  function nudgeTypeSize(by) {
    var i = Math.max(0, Math.min(STEPS.length - 1,
                                Number(readerPref("readerSize", 1)) + by));
    readerSave("readerSize", i);
    applyTypeSize();
  }

  /* Where they stopped, kept per book as a fraction of the whole. A
     fraction rather than a pixel count, because the type size and the
     width of the screen can both change between one sitting and the
     next, and the place should survive both. */
  function markPlace() {
    if (!readerBook) return;
    var max = readerScroll.scrollHeight - readerScroll.clientHeight;
    var at  = max > 0 ? readerScroll.scrollTop / max : 0;
    readerSave("place:" + readerBook, at.toFixed(4));
    /* Which book, and when. The per-book place has been saved since
       the reader was built, but nothing recorded the order, so there
       was no way to know which one to offer back. */
    readerSave("lastRead", readerBook + "|" + Date.now());
    if (readerBar) readerBar.style.width = (at * 100).toFixed(1) + "%";
    if (readerTimeLeft) readerTimeLeft.textContent = fmtTimeLeft(at);
  }

  /* sync is read/NN.sync.json, or null for a book without one — in
     which case every block renders exactly as it always has. Where a
     block does have timing, its sentences are wrapped individually so
     playback can light one up at a time; a block sync had to skip (see
     build-audio-sync.py) falls back to the same plain rendering. */
  function renderBlocks(blocks, sync) {
    var byBlock = {};
    if (sync && sync.blocks) {
      sync.blocks.forEach(function (b) { byBlock[b.i] = b.sentences; });
    }
    var html = "";
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var tag = b.t === "h" ? "h2" : "p";
      var cls = b.t === "h" ? "r-h" : (b.t === "v" ? "r-v" : "");
      var sentences = byBlock[i];
      var inner = sentences
        ? sentences.map(function (sent) {
            return '<span class="r-sent" data-t="' + sent.start + '">' +
                   sent.html + "</span>";
          }).join(" ")
        : b.h;
      html += "<" + tag + (cls ? ' class="' + cls + '"' : "") + ">" +
              inner + "</" + tag + ">";
    }
    readerPage.innerHTML = html;
  }

  /* Ties the just-rendered spans to the narration: builds the lookup
     used to find "what's playing right now", and shows or hides the
     player itself. Called every time the reader opens a book, whether
     or not that book has a recording. */
  function setupAudio(s, n, sync) {
    syncTimeline = [];
    highlightedEl = null;
    rfFollow = true;
    if (rfPill) rfPill.hidden = true;
    currentSync = (sync && s.audio) ? sync : null;

    readerAudioEl.pause();

    /* No recording at all: no bar, nothing to play. */
    if (!s.audio) {
      readerAudioBar.hidden = true;
      readerAudioEl.removeAttribute("src");
      return;
    }

    /* A recording but no sync file. The book still gets a player — it simply
       does not light up the sentences. This used to hide the bar outright,
       which left Listen promising a read-along and then opening a reader with
       no way to play anything; a plain player is both honest and useful, and
       it is what ADDING-AUDIO.md always described this case as. */
    if (!currentSync) {
      syncTimeline = [];
    } else {
      document.querySelectorAll("#readerPage .r-sent").forEach(function (el) {
        syncTimeline.push({ start: parseFloat(el.dataset.t), el: el });
      });
    }

    readerAudioBar.hidden = false;
    readerPlayIcon.style.display = "";
    readerPauseIcon.style.display = "none";
    readerAudioFill.style.width = "0%";
    readerAudioTrack.style.setProperty("--pos", "0%");
    readerAudioTrack.setAttribute("aria-valuenow", "0");
    readerAudioTime.textContent = "0:00 / " + fmtHM(currentSync ? currentSync.duration : 0);
    if (!currentSync) {
      readerAudioEl.addEventListener("loadedmetadata", function once() {
        readerAudioEl.removeEventListener("loadedmetadata", once);
        if (readerAudioEl.duration) {
          readerAudioTime.textContent = "0:00 / " + fmtHM(readerAudioEl.duration);
        }
      });
    }

    /* A new src always resets playback to the start; the saved spot is
       reapplied as soon as the browser knows how long the file is. */
    readerAudioEl.src = s.audio;
    rsPending = null;
    var savedT = Number(readerPref("audioPlace:" + n, 0));
    if (savedT > 0) readerSeek(savedT);
  }

  /* ---- Moving the recording ------------------------------------
     Every jump in the reader (the saved place, a chapter, a tapped
     sentence, the seek strip, Start from the beginning, the skip buttons
     and the lock-screen controls) goes through readerSeek.

     A recording that has not loaded yet cannot be moved. A phone loads
     nothing until play is pressed, and Safari simply ignores a jump made
     before then. The saved place also used to wait for the recording to
     load and then jump, unconditionally. So on a phone, choosing a chapter
     before (or while) the recording loaded either did nothing or was
     overwritten a moment later by the saved place: the voice went back to
     where the listener last stopped while the highlight and the page went
     to the chapter, and Back to the narration then led to the wrong line.

     Now a jump made too early is kept in rsPending, a later jump replaces
     an earlier one (so a chapter wins over the saved place), and it is
     applied as soon as the recording can take it, then checked once it is
     playing. While a jump is pending, timeupdate leaves the highlight and
     the saved place alone, so a phone starting at 0:00 for a moment cannot
     light the opening line or write 0:00 over the listener's place. */
  var rsPending = null;
  var rsTries = 0;
  function readerSeek(t) {
    if (!isFinite(t)) return;
    t = Math.max(0, t);
    var d = readerAudioEl.duration;
    if (readerAudioEl.readyState >= 1 && d && isFinite(d)) {
      t = Math.min(t, Math.max(0, d - 0.5));
      rsPending = null;
      try { readerAudioEl.currentTime = t; } catch (e) { rsPending = t; }
    } else {
      rsPending = t; rsTries = 0;
      /* Chrome keeps this as the place to start from; Safari drops it,
         which is what rsPending is for */
      try { readerAudioEl.currentTime = t; } catch (e) { /* not loaded */ }
    }
  }
  /* where the recording is, or is about to be */
  function readerNow() {
    return rsPending !== null ? rsPending : (readerAudioEl.currentTime || 0);
  }
  function rsApply() {
    if (rsPending === null) return;
    var d = readerAudioEl.duration;
    if (readerAudioEl.readyState < 1 || !d || !isFinite(d)) return;
    var t = Math.min(rsPending, Math.max(0, d - 0.5));
    if (Math.abs((readerAudioEl.currentTime || 0) - t) < 1.5) { rsPending = null; updateHighlight(t); return; }
    if (++rsTries > 6) { rsPending = null; return; }
    try { readerAudioEl.currentTime = t; } catch (e) { /* tried again on the next event */ }
  }

  /* Finds the sentence whose start time is the latest one at or before
     t, and lights it up in place of whichever was lit before. Gaps
     between sentences (a breath, a paragraph break) simply leave the
     previous one highlighted until the next begins, which is how a
     listener actually experiences a pause — not as "nothing playing". */
  function updateHighlight(t) {
    if (!syncTimeline.length) return;
    var lo = 0, hi = syncTimeline.length - 1, idx = 0;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (syncTimeline[mid].start <= t) { idx = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
    var el = syncTimeline[idx].el;
    if (el === highlightedEl) return;
    if (highlightedEl) highlightedEl.classList.remove("playing");
    el.classList.add("playing");
    highlightedEl = el;

    if (!rfFollow) { rfPaint(); return; }
    var r = el.getBoundingClientRect();
    var sr = readerScroll.getBoundingClientRect();
    if (r.top < sr.top + 40 || r.bottom > sr.bottom - 40) {
      rfAutoUntil = Date.now() + 1200;
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  /* ---- Follow, and the way back to it -------------------------- */
  function rfSet(on) {
    rfFollow = on;
    rfPaint();
  }
  /* The pill shows only while the page is not following and there is a
     sentence being read; its arrow points to where that sentence is. */
  function rfPaint() {
    if (!rfPill) return;
    var show = !rfFollow && !!highlightedEl && syncTimeline.length > 0 && !reader.hidden;
    if (show) {
      var r = highlightedEl.getBoundingClientRect();
      var sr = readerScroll.getBoundingClientRect();
      rfPill.classList.toggle("rf-up", r.top < sr.top);
    }
    rfPill.hidden = !show;
  }
  function rfBack() {
    rfSet(true);
    if (highlightedEl) {
      rfAutoUntil = Date.now() + 1200;
      highlightedEl.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
  /* The listener moving the page themselves: the wheel, a finger, the
     scrolling keys, or the scrollbar. */
  function rfUser() {
    if (!syncTimeline.length) return;
    if (rfFollow) rfSet(false); else rfPaint();
  }

  function wordCountFor(n, blocks) {
    if (!Object.prototype.hasOwnProperty.call(wordCountCache, n)) {
      wordCountCache[n] = countWords(blocks);
    }
    return wordCountCache[n];
  }

  function openReader(s) {
    var n = String(s.num).padStart(2, "0");
    /* A book playing in the bar at the foot of the page. The same book
       opened again (its cover, Read, Listen) is that book brought back up,
       at the sentence it has reached, without reloading the recording. Any
       other book takes over from it the ordinary way. */
    if (bdMin && readerBook === n) { bdExpand(); return; }
    if (bdMin) bdForget();
    readerBook = n;
    readerTitle.textContent = s.title;
    readerEnd.textContent = "End \u00b7 " + s.title;
    readerTotalWords = 0;
    if (readerTimeLeft) readerTimeLeft.textContent = "";
    reader.hidden = false;
    document.body.classList.add("gallery-on");
    applyTypeSize();
    requestAnimationFrame(function () { reader.classList.add("show"); });

    var place = Number(readerPref("place:" + n, 0));
    var settle = function () {
      /* Two frames: one for the text to lay out, one for the browser
         to know how tall it became. */
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          var max = readerScroll.scrollHeight - readerScroll.clientHeight;
          rfAutoUntil = Date.now() + 600;
          readerScroll.scrollTop = max * place;
          markPlace();
          readerScroll.focus({ preventScroll: true });
        });
      });
    };

    /* Only a book with an audio field ever asks for a sync file \u2014
       every other book skips the request entirely, same as before this
       feature existed. */
    var syncPromise = s.audio ? fetchSync(n) : Promise.resolve(null);

    if (textCache[n]) {
      readerTotalWords = wordCountFor(n, textCache[n]);
      syncPromise.then(function (sync) {
        renderBlocks(textCache[n], sync);
        setupAudio(s, n, sync);
        settle();
      });
      return;
    }

    readerPage.innerHTML = '<p class="r-wait">Opening\u2026</p>';
    /* Stamped, like every other asset. This was the one fetch on the
       site without a version on it, and it did not matter while a
       reader file only ever appeared alongside a book that was new —
       nobody could be holding an old copy of a file that had never
       existed. The first time a published book was re-typeset (No. 85,
       whose last page was rewritten and whose spacing after italics
       was corrected on eight pages) it mattered at once: a reader who
       had opened it before would have gone on being served the old
       text out of their own cache, with nothing to tell either of us. */
    Promise.all([
      fetch(stamped("read/" + n + ".json")).then(function (r) {
        if (!r.ok) throw new Error("no text");
        return r.json();
      }),
      syncPromise
    ])
      .then(function (results) {
        var data = results[0], sync = results[1];
        textCache[n] = data.blocks;
        readerTotalWords = wordCountFor(n, data.blocks);
        renderBlocks(data.blocks, sync);
        setupAudio(s, n, sync);
        settle();
      })
      .catch(function () {
        /* No reading text for this one yet — say so plainly, and
           point at the file that certainly exists. */
        readerAudioBar.hidden = true;
        readerPage.innerHTML =
          '<p class="r-wait">This one isn\u2019t set for reading here yet. ' +
          '<a href="' + (s.pdf || pdfUrl(n)) + '" target="_blank" rel="noopener">' +
          "Open the PDF instead.</a></p>";
      });
  }

  function closeReader() {
    if (bdMin) { bdStop(); return; }
    markPlace();
    if (readerAudioEl) readerAudioEl.pause();
    reader.classList.remove("show");
    document.body.classList.remove("gallery-on");
    setTimeout(function () { reader.hidden = true; }, 250);
    readerBook = null;
  }

  if (reader) {
    document.getElementById("readerClose").addEventListener("click", closeReader);
    document.getElementById("readerSmaller").addEventListener("click", function () { nudgeTypeSize(-1); });
    document.getElementById("readerBigger").addEventListener("click", function () { nudgeTypeSize(1); });

    var placeTimer = null;
    readerScroll.addEventListener("scroll", function () {
      clearTimeout(placeTimer);
      placeTimer = setTimeout(markPlace, 120);
    }, { passive: true });

    document.addEventListener("keydown", function (e) {
      if (reader.hidden) return;
      if (e.key === "Escape") closeReader();
    });

    /* Clicking a sentence in the text jumps the narration to it —
       one listener on the page rather than one per span, since the
       page's contents are replaced wholesale on every render. */
    readerPage.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest(".r-sent") : null;
      if (!el || !readerAudioEl.src) return;
      var t = parseFloat(el.dataset.t);
      if (isNaN(t)) return;
      readerSeek(t);
      rfFollow = true;
      updateHighlight(t);
      rfPaint();
    });

    /* Follow mode: hand scrolling turns it off (see rfUser). */
    readerScroll.addEventListener("wheel", rfUser, { passive: true });
    readerScroll.addEventListener("touchmove", rfUser, { passive: true });
    readerScroll.addEventListener("keydown", function (e) {
      if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key)) rfUser();
    });
    /* the scrollbar itself: a press on the scroll box, not on the text */
    readerScroll.addEventListener("pointerdown", function (e) {
      if (e.target === readerScroll) rfUser();
    });
    readerScroll.addEventListener("scroll", function () {
      if (!rfFollow) rfPaint();
    }, { passive: true });

    rfPill = document.createElement("button");
    rfPill.type = "button";
    rfPill.className = "rf-pill";
    rfPill.hidden = true;
    rfPill.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg><span>Back to the narration</span>';
    rfPill.setAttribute("aria-label", "Back to the line being read");
    rfPill.addEventListener("click", rfBack);
    reader.appendChild(rfPill);

    /* ---- Chapters --------------------------------------------------
       Every heading in the book, as a list under the bar. Choosing one
       takes the page there and, for a narrated book, the recording too,
       from that chapter's first line; the page follows from there. A
       book with fewer than two headings has no list to show. */
    var rcBtn = document.createElement("button");
    rcBtn.className = "reader-btn rc-btn";
    rcBtn.type = "button";
    rcBtn.setAttribute("aria-label", "Chapters");
    rcBtn.setAttribute("aria-expanded", "false");
    rcBtn.title = "Chapters";
    rcBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>';
    var rcPanel = document.createElement("nav");
    rcPanel.className = "rc-panel";
    rcPanel.setAttribute("aria-label", "Chapters");
    rcPanel.hidden = true;
    reader.appendChild(rcPanel);
    var rcTools = reader.querySelector(".reader-tools");
    if (rcTools) rcTools.insertBefore(rcBtn, rcTools.firstChild);

    /* the time a heading starts: its own first sentence, or the first
       timed sentence after it */
    var rcTime = function (h) {
      var own = h.querySelector(".r-sent");
      if (own) return parseFloat(own.dataset.t);
      for (var el = h.nextElementSibling; el; el = el.nextElementSibling) {
        var sn = el.querySelector ? el.querySelector(".r-sent") : null;
        if (sn) return parseFloat(sn.dataset.t);
        if (el.classList && el.classList.contains("r-h")) break;
      }
      return NaN;
    };
    var rcClose = function () {
      rcPanel.hidden = true;
      rcBtn.setAttribute("aria-expanded", "false");
    };
    var rcBuild = function () {
      var heads = readerPage.querySelectorAll(".r-h");
      rcPanel.innerHTML = "";
      var nowT = readerAudioEl.src ? readerNow() : -1;
      var list = document.createElement("ol");
      var current = null;
      [].forEach.call(heads, function (h, i) {
        var t = syncTimeline.length ? rcTime(h) : NaN;
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        var nm = document.createElement("span");
        nm.className = "rc-name";
        nm.textContent = h.textContent.trim();
        b.appendChild(nm);
        if (!isNaN(t)) {
          var tm = document.createElement("span");
          tm.className = "rc-time";
          tm.textContent = fmtTime(t);
          b.appendChild(tm);
          if (nowT >= t - 0.5) current = b;
        }
        b.addEventListener("click", function () {
          rcClose();
          if (!isNaN(t) && readerAudioEl.src) {
            readerSeek(t);
            rfFollow = true;
            updateHighlight(t);
            readerAudioEl.play().catch(function () { /* blocked */ });
          } else {
            rfSet(false);
          }
          rfAutoUntil = Date.now() + 1200;
          h.scrollIntoView({ block: "start", behavior: "smooth" });
          rfPaint();
        });
        li.appendChild(b);
        list.appendChild(li);
      });
      if (current) current.classList.add("rc-now");
      rcPanel.appendChild(list);
      return current;
    };
    rcBtn.addEventListener("click", function () {
      if (!rcPanel.hidden) { rcClose(); return; }
      var cur = rcBuild();
      rcPanel.hidden = false;
      rcBtn.setAttribute("aria-expanded", "true");
      if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "center" });
    });
    document.addEventListener("click", function (e) {
      if (rcPanel.hidden) return;
      if (!rcPanel.contains(e.target) && !rcBtn.contains(e.target)) rcClose();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !rcPanel.hidden) { rcClose(); e.stopPropagation(); }
    }, true);
    /* shown only for a book with at least two headings */
    var rcShow = function () {
      rcBtn.hidden = readerPage.querySelectorAll(".r-h").length < 2;
      rcClose();
    };
    new MutationObserver(rcShow).observe(readerPage, { childList: true });
    rcShow();

    readerPlay.addEventListener("click", function () {
      if (bdKeepPlaying && Date.now() < bdKeepPlaying && !readerAudioEl.paused) { bdKeepPlaying = 0; return; }
      bdKeepPlaying = 0;
      if (readerAudioEl.paused) readerAudioEl.play().catch(function () { /* blocked or no src */ });
      else readerAudioEl.pause();
    });

    /* Start from the beginning. Three things, in this order: forget the
       saved place first, so a failure anywhere after it still leaves the
       book starting at zero next time rather than at a spot the listener
       has just asked to leave; wind the recording back; and start it, since
       someone who asks for the beginning means to hear it. The highlight is
       moved by hand because a seek on a paused element fires timeupdate
       only on some browsers. */
    if (readerRestart) {
      readerRestart.addEventListener("click", function () {
        if (readerBook) readerSave("audioPlace:" + readerBook, "0");
        readerSeek(0);
        updateHighlight(0);
        readerAudioEl.play().catch(function () { /* blocked or no src */ });
      });
    }

    readerAudioEl.addEventListener("play", function () {
      readerPlayIcon.style.display = "none";
      readerPauseIcon.style.display = "";
    });
    readerAudioEl.addEventListener("pause", function () {
      readerPlayIcon.style.display = "";
      readerPauseIcon.style.display = "none";
    });

    ["loadedmetadata", "canplay", "playing", "seeked"].forEach(function (ev) {
      readerAudioEl.addEventListener(ev, rsApply);
    });

    readerAudioEl.addEventListener("timeupdate", function () {
      if (rsPending !== null) { rsApply(); return; }
      var t = readerAudioEl.currentTime;
      var d = readerAudioEl.duration;
      if (!d || isNaN(d)) d = currentSync ? currentSync.duration : 0;
      updateHighlight(t);
      if (d > 0) {
        var pct = Math.max(0, Math.min(100, t / d * 100));
        readerAudioFill.style.width = pct.toFixed(2) + "%";
        readerAudioTrack.style.setProperty("--pos", pct.toFixed(2) + "%");
        readerAudioTrack.setAttribute("aria-valuenow", Math.round(pct));
      }
      readerAudioTime.textContent = fmtHM(t) + " / " + fmtHM(d);

      /* Saved the same way the scroll position is: a little after
         things settle, keyed to the book, so a return visit picks up
         roughly where playback stopped. */
      clearTimeout(audioSaveTimer);
      var book = readerBook;
      audioSaveTimer = setTimeout(function () {
        /* .ended, because the end of a recording is the one moment this timer
           is guaranteed to settle — timeupdate stops, 400ms passes, and it
           writes the full duration straight over the "0" the ended handler
           below has just written. The place was then half a second from the
           end, so pressing Listen on a book already finished dropped the
           listener into its last breath instead of its first line. */
        if (book && !readerAudioEl.ended) readerSave("audioPlace:" + book, t.toFixed(1));
      }, 400);
    });

    readerAudioEl.addEventListener("ended", function () {
      if (readerBook) readerSave("audioPlace:" + readerBook, "0");
    });

    /* The debounce above only settles 400ms after the LAST timeupdate, and
       timeupdate fires about every 250ms while a recording plays — so for as
       long as playback continues the timer is reset before it can ever fire,
       and the place is written only once playback stops. Measured on the
       published build: twenty-four seconds of listening, then away without
       pressing pause, and nothing had been saved at all; the recording began
       again at the top.

       That is the ordinary way a recording ends on a phone — listen, lock the
       screen, come back — so the place is also written straight out, with no
       timer, at each of the points where the listening is actually over.

       Guarded on .ended, because the handler above deliberately clears the
       place when a recording finishes and this must not put the last second
       back; and on t > 0, so Start from the beginning cannot be undone
       either. */
    var saveAudioNow = function () {
      if (!readerBook || readerAudioEl.ended) return;
      var t = readerAudioEl.currentTime;
      if (t > 0) readerSave("audioPlace:" + readerBook, t.toFixed(1));
    };
    readerAudioEl.addEventListener("pause", saveAudioNow);
    /* hidden covers the phone: the screen locking, the app going to the
       background and the tab being switched away from all arrive here, and on
       a handset pagehide often never comes at all */
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") saveAudioNow();
    });
    window.addEventListener("pagehide", saveAudioNow);

    /* ---- Listening while browsing ---------------------------------
       The reader is a full-screen overlay, and closing it stopped the
       narration, so a listener had to choose between the book and the rest
       of the site. The ⌄ in the reader's bar now puts the book away into a
       bar at the foot of the page, the way the song player sits under the
       Record Room: cover, title, play, fifteen seconds back and forward, the
       position, and the way back up. The recording never stops or reloads;
       the reader is hidden exactly as closeReader hides it, with the place
       saved first, so the Library behind it is fully usable again. The ×
       in the bar is the reader's own close. Styles: assets/bookdock/. */
    readerAudioEl.addEventListener("play", function () {
      /* one thing playing at a time: a song stops when a book starts */
      [].forEach.call(document.querySelectorAll("audio"), function (a) {
        if (a !== readerAudioEl && a.id !== "ambient" && !a.paused) a.pause();
      });
      bookMsOwn();
    });
    ["play", "pause", "timeupdate", "loadedmetadata", "ended"].forEach(function (ev) {
      readerAudioEl.addEventListener(ev, bdPaint);
    });
    readerAudioEl.addEventListener("pause", bookMsPos);
    readerAudioEl.addEventListener("seeked", bookMsPos);
    readerAudioEl.addEventListener("loadedmetadata", bookMsPos);

    var bdMinBtn = document.createElement("button");
    bdMinBtn.className = "reader-btn bd-min-btn";
    bdMinBtn.type = "button";
    bdMinBtn.setAttribute("aria-label", "Keep listening while you browse");
    bdMinBtn.title = "Keep listening while you browse";
    bdMinBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    bdMinBtn.addEventListener("click", bdMinimise);
    var bdTools = reader.querySelector(".reader-tools");
    if (bdTools) bdTools.insertBefore(bdMinBtn, bdTools.firstChild);
    /* only a narrated book has anything to keep playing */
    var bdMinShow = function () { bdMinBtn.hidden = !!readerAudioBar.hidden; };
    bdMinShow();
    new MutationObserver(bdMinShow).observe(readerAudioBar, { attributes: true, attributeFilter: ["hidden"] });
  }

  /* The Listen panel's "Download the recording" is a plain link to the file
     on Backblaze, which sends it with Content-Disposition: attachment so the
     browser saves it rather than playing it. That header was added to the
     files later than they were first listened to, and Backblaze lets a
     browser keep a file for thirty days (Cache-Control max-age=2592000), so
     a phone that had already played a book went on answering the link from
     its own copy, without the header, and played the book in a tab instead
     of saving it. The link now carries ?dl=2: Backblaze ignores the query
     and sends the same file, with the header, but to the browser it is a
     different address with nothing cached against it. Bump the number if
     the files' headers ever change again. Set on window, in the capture
     phase, so it is in place before the adult-book question in
     assets/bookmeta reads the link. */
  window.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[data-listendl]") : null;
    if (!a || /[?&]dl=\d/.test(a.getAttribute("href") || "")) return;
    var h = a.getAttribute("href") || "";
    a.setAttribute("href", h + (h.indexOf("?") < 0 ? "?" : "&") + "dl=2");
  }, true);

  var bdMin = false;           /* a book is playing in the bar, reader put away */
  var bdKeepPlaying = 0;       /* see readerPlay: Listen on the book already playing */
  var bdScroll = 0;            /* the reader's scroll, kept while it is hidden */
  var bdDock = null;
  var bdDrag = false;

  function bdStory() {
    if (!readerBook) return null;
    var want = Number(readerBook);
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].num === want) return STORIES[i];
    return null;
  }
  function bdDuration() {
    var d = readerAudioEl.duration;
    if (!d || !isFinite(d)) d = currentSync ? currentSync.duration : 0;
    return d || 0;
  }
  function bdBuild() {
    if (bdDock) return bdDock;
    var I_BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.2 6A7.6 7.6 0 1 1 4.9 15"/><path d="M11.6 2.9L8.2 6l3.4 3.1"/><text x="12" y="15.4" text-anchor="middle" font-size="7.6" font-family="Jost, Arial, sans-serif" font-weight="600" fill="currentColor" stroke="none">15</text></svg>';
    var I_FWD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.8 6A7.6 7.6 0 1 0 19.1 15"/><path d="M12.4 2.9l3.4 3.1-3.4 3.1"/><text x="12" y="15.4" text-anchor="middle" font-size="7.6" font-family="Jost, Arial, sans-serif" font-weight="600" fill="currentColor" stroke="none">15</text></svg>';
    var I_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
    var I_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    var d = document.createElement("div");
    d.className = "bd-dock";
    d.id = "bookDock";
    d.hidden = true;
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", "Now listening");
    d.innerHTML =
      '<div class="bd-bar">' +
        '<button class="bd-open" type="button" data-bd="open" aria-label="Back to the book">' +
          '<img class="bd-art" alt="" width="30" height="45">' +
          '<span class="bd-id"><b class="bd-ttl"></b><span class="bd-sub"><span class="bd-who"></span><span class="bd-tm2"></span></span></span>' +
        '</button>' +
        '<button class="bd-btn" type="button" data-bd="back" aria-label="Back fifteen seconds" title="Back 15 seconds">' + I_BACK + '</button>' +
        '<button class="bd-btn big" type="button" data-bd="play" aria-label="Play"></button>' +
        '<button class="bd-btn" type="button" data-bd="fwd" aria-label="Forward fifteen seconds" title="Forward 15 seconds">' + I_FWD + '</button>' +
        '<div class="bd-rail" role="slider" tabindex="0" aria-label="Playback position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i class="bd-fill"></i></div>' +
        '<span class="bd-tm"></span>' +
        '<button class="bd-btn bd-up" type="button" data-bd="open" aria-label="Back to the book" title="Back to the book">' + I_UP + '</button>' +
        '<button class="bd-x" type="button" data-bd="close" aria-label="Stop listening" title="Stop listening">' + I_X + '</button>' +
      '</div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-bd]");
      if (!b) return;
      var act = b.getAttribute("data-bd");
      if (act === "open") bdExpand();
      else if (act === "close") bdStop();
      else if (act === "play") {
        if (readerAudioEl.paused) readerAudioEl.play().catch(function () {});
        else readerAudioEl.pause();
      } else if (act === "back") {
        readerSeek(readerNow() - 15);
      } else if (act === "fwd") {
        readerSeek(readerNow() + 15);
      }
    });
    var rail = d.querySelector(".bd-rail");
    var seek = function (e) {
      var r = rail.getBoundingClientRect(), dd = bdDuration();
      if (!dd || !r.width) return;
      var x = (e.touches ? e.touches[0].clientX : e.clientX);
      readerSeek(Math.max(0, Math.min(1, (x - r.left) / r.width)) * dd);
      bdPaint();
    };
    rail.addEventListener("pointerdown", function (e) {
      bdDrag = true; seek(e);
      var mv = function (e2) { seek(e2); };
      var up = function () {
        bdDrag = false;
        document.removeEventListener("pointermove", mv);
        document.removeEventListener("pointerup", up);
      };
      document.addEventListener("pointermove", mv);
      document.addEventListener("pointerup", up);
    });
    rail.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { readerSeek(readerNow() + 15); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { readerSeek(readerNow() - 15); e.preventDefault(); }
    });
    bdDock = d;
    return d;
  }
  function bdPaint() {
    if (!bdDock || bdDock.hidden) return;
    var playing = !readerAudioEl.paused && !readerAudioEl.ended;
    var pb = bdDock.querySelector('[data-bd="play"]');
    pb.innerHTML = playing
      ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5.5" width="4" height="13" rx="0.75"/><rect x="14" y="5.5" width="4" height="13" rx="0.75"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
    pb.setAttribute("aria-label", playing ? "Pause" : "Play");
    var d = bdDuration(), t = readerAudioEl.currentTime || 0;
    var p = d ? Math.max(0, Math.min(100, t / d * 100)) : 0;
    bdDock.querySelector(".bd-fill").style.width = p.toFixed(2) + "%";
    bdDock.querySelector(".bd-rail").setAttribute("aria-valuenow", Math.round(p));
    /* counting down, like the song bar, so it ends on the card's figure */
    var left = d ? "\u2212" + fmtTime(Math.max(0, d - t)) : "";
    bdDock.querySelector(".bd-tm").textContent = left;
    bdDock.querySelector(".bd-tm2").textContent = left ? " \u00b7 " + left : "";
  }
  function bdFill() {
    var s = bdStory();
    bdBuild();
    if (!s) return;
    var img = bdDock.querySelector(".bd-art");
    var src = stamped(s.cover || coverFor(s.num));
    if (img.getAttribute("src") !== src) { img.src = src; }
    bdDock.querySelector(".bd-ttl").textContent = s.title;
    bdDock.querySelector(".bd-who").textContent = "No. " + s.num + " \u00b7 Chew Z";
  }
  function bdMinimise() {
    if (!readerBook || readerAudioBar.hidden) return;
    markPlace();
    bdScroll = readerScroll.scrollTop;
    bdMin = true;
    bdFill();
    reader.classList.remove("show");
    document.body.classList.remove("gallery-on");
    setTimeout(function () { if (bdMin) reader.hidden = true; }, 250);
    bdDock.hidden = false;
    document.body.classList.add("bd-dock-on");
    bdPaint();
  }
  function bdHideDock() {
    if (bdDock) bdDock.hidden = true;
    document.body.classList.remove("bd-dock-on");
  }
  function bdExpand() {
    if (!bdMin) return;
    bdMin = false;
    bdHideDock();
    /* Listen on this same book presses play once the bar is up; it is
       already playing, so that press is let through as a no-op */
    if (!readerAudioEl.paused) bdKeepPlaying = Date.now() + 6500;
    reader.hidden = false;
    document.body.classList.add("gallery-on");
    requestAnimationFrame(function () {
      reader.classList.add("show");
      rfAutoUntil = Date.now() + 600;
      readerScroll.scrollTop = bdScroll;
      rfFollow = true;
      if (currentSync) updateHighlight(readerAudioEl.currentTime || 0);
      readerScroll.focus({ preventScroll: true });
    });
  }
  /* the bar's ×: the book is closed the way closeReader closes it, except
     that the place was already saved when the reader was put away, and a
     hidden reader has no height to measure a new one from */
  function bdStop() {
    readerAudioEl.pause();          /* its pause handler saves the listening place */
    bdForget();
    readerBook = null;
  }
  function bdForget() {
    bdMin = false;
    bdHideDock();
    reader.classList.remove("show");
    document.body.classList.remove("gallery-on");
    reader.hidden = true;
  }

  /* The phone's lock screen and Control Centre show whatever the page last
     told the Media Session. Only the song player ever told it anything, so
     a book playing on a locked phone was announced as the last song heard
     ("Here Be No Dragons"), and its buttons drove the song player. A book
     now claims the session whenever it starts: its own title, cover and
     controls. The song player claims it back when a song starts. */
  var BMS = ("mediaSession" in navigator) ? navigator.mediaSession : null;
  function bookMsAct(name, fn) { try { BMS.setActionHandler(name, fn); } catch (e) { /* not offered here */ } }
  function bookMsOwn() {
    window.__msOwner = "book";
    if (!BMS) return;
    var s = bdStory();
    if (s && typeof MediaMetadata !== "undefined") {
      var cov = new URL(stamped(s.cover || coverFor(s.num)), location.href).href;
      try {
        BMS.metadata = new MediaMetadata({
          title: s.title, artist: "Chew Z", album: "Audiobook \u00b7 No. " + s.num,
          artwork: [{ src: cov, sizes: "800x1200", type: "image/jpeg" }]
        });
      } catch (e) { /* an old browser's MediaMetadata — the book still plays */ }
    }
    BMS.playbackState = "playing";
    bookMsAct("play", function () { readerAudioEl.play().catch(function () {}); });
    bookMsAct("pause", function () { readerAudioEl.pause(); });
    bookMsAct("seekbackward", function (d) { readerSeek(readerNow() - ((d && d.seekOffset) || 15)); });
    bookMsAct("seekforward", function (d) { readerSeek(readerNow() + ((d && d.seekOffset) || 15)); });
    bookMsAct("seekto", function (d) { if (d && isFinite(d.seekTime)) readerSeek(d.seekTime); });
    bookMsAct("previoustrack", null);
    bookMsAct("nexttrack", null);
    bookMsPos();
  }
  function bookMsPos() {
    if (!BMS || !BMS.setPositionState || window.__msOwner === "song") return;
    var d = readerAudioEl.duration;
    if (!isFinite(d) || d <= 0) return;
    if (readerAudioEl.paused) BMS.playbackState = "paused";
    try { BMS.setPositionState({ duration: d, playbackRate: readerAudioEl.playbackRate || 1, position: Math.min(readerAudioEl.currentTime, d) }); } catch (e) {}
  }
  if (reader) {
    /* a song starting puts a book that was waiting in the bar away for good:
       it has just been paused, and two bars at the foot of the page is one
       too many */
    document.addEventListener("play", function (e) {
      if (e.target === readerAudioEl || !e.target || e.target.id === "ambient") return;
      if (!readerAudioEl.paused) readerAudioEl.pause();
      if (bdMin) bdStop();
    }, true);

    /* The seek strip: a click or drag anywhere along it jumps there,
       same gesture as the volume/type-size controls elsewhere in the
       reader. Arrow keys move it five seconds either way, for anyone
       working the reader from a keyboard. */
    var seekFromEvent = function (e) {
      var rect = readerAudioTrack.getBoundingClientRect();
      var clientX = e.touches ? e.touches[0].clientX : e.clientX;
      var frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      var d = readerAudioEl.duration;
      if (!d || isNaN(d)) d = currentSync ? currentSync.duration : 0;
      if (d > 0) {
        readerSeek(frac * d);
        updateHighlight(frac * d);
        var pct = (frac * 100).toFixed(2) + "%";
        readerAudioFill.style.width = pct;
        readerAudioTrack.style.setProperty("--pos", pct);
        readerAudioTrack.setAttribute("aria-valuenow", Math.round(frac * 100));
        readerAudioTime.textContent = fmtHM(frac * d) + " / " + fmtHM(d);
      }
    };
    readerAudioTrack.addEventListener("pointerdown", function (e) {
      if (!readerAudioEl.src) return;
      seekFromEvent(e);
      var move = function (e2) { seekFromEvent(e2); };
      var up = function () {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
    });
    readerAudioTrack.addEventListener("keydown", function (e) {
      var d = readerAudioEl.duration;
      if (!d || isNaN(d)) d = currentSync ? currentSync.duration : 0;
      if (!d) return;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        readerSeek(readerNow() + 5);
        e.preventDefault();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        readerSeek(readerNow() - 5);
        e.preventDefault();
      }
    });
  }



  var stageFor = { about: "panel-about", notes: "panel-notes" };

  /* Leaving a nav link used to drop the panel the instant the cursor
     left it — About is a couple of short paragraphs, so nobody
     noticed, but Author's Notes is six, and a reader whose mouse
     moves off "AUTHOR'S NOTES" on the way down to actually read it
     lost the panel before the first line finished. Same fix as the
     shelf's hover preview below (see scheduleHide): a short grace
     period instead of an instant revert, so the pointer has time to
     land somewhere that counts. */
  function scheduleNavHide() {
    clearTimeout(navHideTimer);
    navHideTimer = setTimeout(function () {
      if (pinned) restorePinned(); else showPanel(DEFAULT_PANEL);
    }, 400);
  }

  navLinks.forEach(function (link) {
    var target = stageFor[link.dataset.stage];

    if (canHover) {
      link.addEventListener("mouseenter", function () {
        clearTimeout(hideTimer);
        clearTimeout(navHideTimer);
        showPanel(target);
      });
      link.addEventListener("mouseleave", scheduleNavHide);
      link.addEventListener("focus", function () {
        clearTimeout(navHideTimer);
        showPanel(target);
      });
      link.addEventListener("blur", scheduleNavHide);
      link.addEventListener("click", function (e) { e.preventDefault(); });
    } else {
      /* Touch: tapping swaps the stage, as before */
      link.addEventListener("click", function (e) {
        e.preventDefault();
        showPanel(target);
        navLinks.forEach(function (l) {
          l.setAttribute("aria-current", l === link ? "true" : "false");
        });
      });
    }
  });

  /* The other half of the fix: the grace period above only buys a
     moment to get there. Landing on the panel itself — the actual
     paragraphs — has to hold the hide off for as long as the reader
     is there, the same way hovering the feature already does for a
     book's synopsis (see feature's own mouseenter/mouseleave). */
  if (canHover && stage) {
    stage.addEventListener("mouseenter", function () { clearTimeout(navHideTimer); });
    stage.addEventListener("mouseleave", scheduleNavHide);
  }

  /* ---- Back to the top -------------------------------------
     Only shown once the reader is a screen and a half down, and only
     where the page scrolls at all — on a wide window the frame is a
     fixed height and the list scrolls inside itself, so scrollY stays
     at zero and the button never appears. */

  var toTop = document.getElementById("toTop");

  if (toTop) {
    var TOP_AT = 700;          /* px scrolled before it earns its place */
    var topTicking = false;

    var syncTop = function () {
      topTicking = false;
      var far = window.scrollY > TOP_AT;
      if (far === !toTop.hidden) return;   /* nothing to change */
      if (far) {
        toTop.hidden = false;
        requestAnimationFrame(function () { toTop.classList.add("show"); });
      } else {
        toTop.classList.remove("show");
        setTimeout(function () {
          if (window.scrollY <= TOP_AT) toTop.hidden = true;
        }, 300);
      }
    };

    window.addEventListener("scroll", function () {
      if (topTicking) return;
      topTicking = true;
      requestAnimationFrame(syncTop);
    }, { passive: true });

    toTop.addEventListener("click", function () {
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
      /* Send focus back to the top of the document, so a keyboard or
         screen-reader user lands where the page now is. */
      var brand = document.querySelector(".masthead nav a");
      if (brand && brand.focus) brand.focus({ preventScroll: true });
    });

    syncTop();
  }

  /* ---- Light and dark — SWITCHED OFF ------------------------
     The light theme is commented out rather than deleted, so it can be
     brought back. Every line of the old block is kept below, prefixed
     with // — a block comment could not be used, because those lines
     already carry comments of their own and comments cannot nest.

     This block was inert the moment the Theme button left index.html:
     it does nothing unless it finds #themeToggle. It is commented out
     as well, so that nothing here can fire if a stray data-theme ever
     reaches the page.

     theme-color stays at the dark value set in the head, which is what
     Safari fills its toolbar from.

     To restore: strip the // from the lines below, and follow the four
     other steps listed beside the Theme button in index.html. */

  ///* ---- Light and dark ---------------------------------------
  //   The choice is remembered and applied in the head, before the first
  //   paint, so a reader who chose light never sees the dark room flash
  //   past first. All this does is flip the attribute and the icon.
  //
  //   theme-color moves with it: Safari fills its toolbar from that, and
  //   a black bar under a grey page is the seam we spent so long on. */
  //
  //var themeBtn  = document.getElementById("themeToggle");
  //var themeMoon = document.getElementById("themeMoon");
  //var themeSun  = document.getElementById("themeSun");
  //var themeMeta  = document.querySelector('meta[name="theme-color"]');
  //
  //if (themeBtn) {
  //  var paintTheme = function () {
  //    var light = document.documentElement.getAttribute("data-theme") === "light";
  //    if (themeMoon) themeMoon.style.display = light ? "none" : "";
  //    if (themeSun)  themeSun.style.display  = light ? "" : "none";
  //    themeBtn.setAttribute("aria-pressed", light ? "true" : "false");
  //    themeBtn.title = light ? "Switch to the dark theme"
  //                           : "Switch to the light theme";
  //    if (themeMeta) themeMeta.setAttribute("content", light ? "#eceded" : "#0b0907");
  //  };
  //
  //  themeBtn.addEventListener("click", function () {
  //    var light = document.documentElement.getAttribute("data-theme") !== "light";
  //    if (light) document.documentElement.setAttribute("data-theme", "light");
  //    else document.documentElement.removeAttribute("data-theme");
  //    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
  //    paintTheme();
  //  });
  //
  //  paintTheme();
  //}

  /* ---- 5. Ambient sound ------------------------------------ */
  /* Each scene has its own track, keyed by the data-scene the head
     script set. A scene with no entry here simply plays nothing, and
     the controls retire rather than sit there dead. The <audio> tag
     carries loop, so a track repeats until muted.

     ambient-tearoom is the only track now. The one that used to play
     here came off YouTube and had no licence behind it, which is not
     something to host on a public site. */

  var TRACK_FOR_SCENE = {
    "0": "assets/ambient-tearoom.mp3?v=4"
  };

  var audio  = document.getElementById("ambient");
  var toggle = document.getElementById("soundToggle");

  var scene = document.documentElement.getAttribute("data-scene") || "0";
  var track = TRACK_FOR_SCENE[scene] || "";

  if (track) {
    audio.src = track;
  } else {
    /* Nothing for this scene — stop the tag reaching for a file that
       isn't there, and retire the control rather than leave a dead one. */
    audio.removeAttribute("src");
    toggle.hidden = true;
  }

  var muted = true;               /* silence by default — the speaker
                                     button is the invitation */

  /* One level, set here rather than left to the reader. The slider it
     replaces sat at 30 of 100, which came out at 0.09 once squared for
     the ear; this is that tenth quieter again. Ambience should sit
     under the room, not in it — anyone who wants it louder has their
     own volume keys. */
  var LEVEL = 0.081;

  audio.volume = LEVEL;

  var waveOn  = document.getElementById("waveOn");
  var waveOff = document.getElementById("waveOff");

  function paint() {
    /* set inline so the swap works even if the stylesheet is stale */
    waveOn.style.display  = muted ? "none" : "";
    waveOff.style.display = muted ? "" : "none";
    toggle.classList.toggle("muted", muted);
    toggle.setAttribute("aria-pressed", muted ? "false" : "true");
    toggle.title = muted ? "Play music" : "Mute music";
  }

  function play() {
    return audio.play().catch(function () { /* awaiting a gesture */ });
  }

  /* Nothing plays until asked. The first press of the speaker
     button is the gesture browsers require, so playback starts
     reliably from there. */
  paint();

  toggle.addEventListener("click", function () {
    muted = !muted;
    if (muted) audio.pause(); else play();
    paint();
  });

})();

/* ══════════════════════════════════════════════════════════════════
   THE RECORD ROOM
   The recordings section. Opened from "Songs" in the masthead, the
   same way "Library" opens the covers overlay.

   Everything it needs is in songs.js. It touches nothing else on the
   page and nothing else on the page knows it is here, so if songs.js
   fails to load this whole block stands down and the rest of the
   site is unaffected.

   Deliberately NOT written into library/roya-library.js — that file
   is cut from the sandbox by build-integration.py and anything added
   to it is gone at the next build.

   Audio is streamed from Backblaze, the same bucket the narrations
   use. Lyric sheets are fetched from songs/ on first play and kept.
   ══════════════════════════════════════════════════════════════════ */
(function records() {
  "use strict";

  if (typeof ALBUMS === "undefined" || typeof SONGS === "undefined") return;

  var openBtn = document.getElementById("recordsOpen");
  var root    = document.getElementById("records");
  if (!openBtn || !root) return;

  /* The shared cache stamp, read off whichever stamped script tag is
     on the page — the same trick script.js uses on its own src. It is
     only ever applied to artwork; the B2 audio is not stamped and must
     not be (a revised recording goes up under a new path instead). */
  var ASSET_V = (function () {
    var s = document.querySelector('script[src*="songs.js?v="]')
         || document.querySelector('script[src*="script.js?v="]');
    var m = s && s.src.match(/[?&]v=(\d+)/);
    return m ? m[1] : "";
  })();
  function stamped(u) {
    if (!ASSET_V || !u || /^(data:|https?:)/.test(u)) return u;
    return u + (u.indexOf("?") === -1 ? "?v=" : "&v=") + ASSET_V;
  }

  var SITE = "https://www.chewzfiction.com";

  /* ── the catalogue, indexed ─────────────────────────────────── */
  var BY_CAT = {}, BY_ALBUM = {};
  SONGS.forEach(function (s) { BY_CAT[s.cat] = s; });
  ALBUMS.forEach(function (a) {
    BY_ALBUM[a.num] = a;
    a._songs = SONGS.filter(function (s) { return s.album === a.num; })
                    .sort(function (x, y) { return x.track - y.track; });
  });
  /* Shelf order is its own field. The album NUMBER is an identity —
     it is in the B2 path and in the share URL and never moves — so
     the order they appear in is set here, not by the number. */
  var SHELF = ALBUMS.slice().sort(function (a, b) { return a.order - b.order; });

  function mmss(s) {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }
  function hm(s) {
    var m = Math.round(s / 60);
    return m >= 60 ? (Math.floor(m / 60) + " hr " + (m % 60) + " min") : (m + " min");
  }
  function el(t, c, x) {
    var n = document.createElement(t);
    if (c) n.className = c;
    if (x != null) n.textContent = x;
    return n;
  }
  function slug(s) {
    return String(s).toLowerCase().replace(/[‘’']/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "x";
  }
  function pad2(n) { return ("0" + n).slice(-2); }

  var I_PLAY  = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var I_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5.5" width="4" height="13" rx=".75"/><rect x="14" y="5.5" width="4" height="13" rx=".75"/></svg>';
  var I_DL    = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></svg>';
  var I_SH    = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg>';
  var I_BACK  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20.3 3.8v4.4h-4.4"/></svg>';
  var I_ADD   = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var I_TICK  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var I_GRIP  = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>';
  var I_CHEV  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';

  /* ── the one audio element ──────────────────────────────────── */
  var audio = new Audio();
  audio.preload = "none";          /* nothing is fetched until asked for */
  audio.crossOrigin = null;        /* B2 sends no CORS headers; <audio> does not need them */

  var cur = null;                  /* the song playing, or loaded and paused */
  var queue = [];                  /* cats lined up to play after cur, in order */
  var played = [];                 /* cats actually heard, in order — what "previous" walks back through */
  var shuf = false;                /* shuffle: the album's next track is drawn at random */
  var rep = 0;                     /* repeat: 0 off, 1 the album, 2 this song */
  var pendingT = 0;                /* a saved position to seek to once the file's metadata is in */
  var ready = false;               /* saved state is read before this is set; nothing is written until it is */
  var curAlbum = SHELF[0];
  var lyrics = {};                 /* cat -> array, fetched once */
  var lines = [];                  /* the rendered lyric buttons for cur */
  var lineIdx = -1;

  /* ── the shell ──────────────────────────────────────────────── */
  var body    = document.getElementById("recBody");
  var shelf   = document.getElementById("recShelf");
  var pane    = document.getElementById("recPane");
  var dock    = document.getElementById("recDock");
  var theatre = document.getElementById("recTheatre");
  if (!body || !shelf || !pane || !dock || !theatre) return;

  /* ── artwork ────────────────────────────────────────────────── */
  function heroSrc(a) { return stamped("albums/" + pad2(a.num) + ".jpg"); }
  function flatSrc(a) { return stamped("albums/flat/" + pad2(a.num) + ".webp"); }

  /* ── the shelf ──────────────────────────────────────────────── */
  function buildShelf() {
    shelf.textContent = "";
    SHELF.forEach(function (a) {
      var b = el("button", "rec-item");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.dataset.album = a.num;
      b.setAttribute("aria-selected", String(a === curAlbum));

      var fr = el("span", "rec-item-art");
      var img = document.createElement("img");
      img.src = heroSrc(a);
      img.alt = a.title + " — album cover";
      img.loading = "lazy";
      img.addEventListener("error", function () { b.classList.add("no-art"); });
      fr.append(img);
      b.append(fr);

      /* The cover art already carries the title, so the caption under it
         is hidden (style.css) unless the cover fails to load; the title
         still reaches screen readers through the label. */
      b.setAttribute("aria-label", a.title + (a.en ? " (" + a.en + ")" : "") + ", " +
        a._songs.length + " songs");
      var cap = el("span", "rec-item-cap" + (a.fa ? " fa" : ""), a.title);
      b.append(cap);
      b.append(el("span", "rec-item-sub", a._songs.length + " songs · " + hm(a.dur)));

      /* Version 93: pressing the album already in the middle opens it full
         screen; pressing one either side brings it to the middle. */
      b.addEventListener("click", function () {
        if (a === curAlbum) openZoom(); else pickAlbum(a.num);
      });
      b.addEventListener("keydown", function (e) {
        var i = SHELF.indexOf(a);
        if (e.key === "ArrowRight") { pickAlbum(SHELF[(i + 1) % SHELF.length].num); e.preventDefault(); }
        if (e.key === "ArrowLeft")  { pickAlbum(SHELF[(i - 1 + SHELF.length) % SHELF.length].num); e.preventDefault(); }
      });
      shelf.append(b);
    });
    shelf.addEventListener("scroll", edges);
  }

  /* ── the reel ───────────────────────────────────────────────
     The strip is translated so the chosen record's centre sits on the
     reel's centre line. Measured, not assumed: item widths come from
     the CSS and change with the viewport. Each item carries data-off
     (its distance from the selection) for anything that wants to
     grade by it. */
  function layoutReel() {
    var reel = document.getElementById("recReel");
    if (!reel || !shelf.children.length) return;
    var i = SHELF.indexOf(curAlbum);
    var on = shelf.children[Math.max(0, i)];
    [].forEach.call(shelf.children, function (b, k) { b.dataset.off = String(k - i); });
    var mid = reel.clientWidth / 2;
    var c = on.offsetLeft + on.offsetWidth / 2;
    shelf.style.transform = "translateX(" + Math.round(mid - c) + "px)";
    edges();
    placeZoom(on, reel, mid - c);
  }
  /* The magnifier sits at the top-right of the centre record's picture,
     measured off the item, not the reel. */
  function placeZoom(on, reel, tx) {
    var z = document.getElementById("recZoomBtn");
    if (!z || !on) return;
    var art = on.firstElementChild;
    var left = on.offsetLeft + tx, top = art.offsetTop + reel.querySelector(".rec-shelf").offsetTop;
    var w = on.offsetWidth, h = art.offsetHeight;
    /* top-right of the picture, where the backdrop is dark */
    z.style.left = Math.round(left + w - z.offsetWidth - w * 0.03) + "px";
    z.style.top  = Math.round(top + h * 0.05) + "px";
    z.classList.add("on");
  }
  function edges() {
    var L = document.getElementById("recPrev"), R = document.getElementById("recNext");
    var i = SHELF.indexOf(curAlbum);
    if (L) L.disabled = i <= 0;
    if (R) R.disabled = i >= SHELF.length - 1;
  }
  function stepAlbum(d) {
    var i = SHELF.indexOf(curAlbum) + d;
    if (i < 0 || i >= SHELF.length) return;
    pickAlbum(SHELF[i].num);
  }
  window.addEventListener("resize", function () { layoutReel(); }, { passive: true });

  /* ── a book named in a synopsis is a link into the Library ─────
     [[slug|words]] in the text becomes a link to that book's card. It
     has to LEAVE this view first: the Library redraws itself to show
     the card, and while the view is on, the observer would put the
     room straight back over it. */
  function bookLink(slug, words) {
    var a = document.createElement("a");
    a.className = "rec-booklink";
    a.href = "#" + slug;
    a.textContent = words;
    a.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      close();
      /* the same address twice raises no hashchange, so the card would
         not open; clear it first */
      if (location.hash === "#" + slug && history.replaceState) {
        history.replaceState(null, "", location.pathname + location.search);
      }
      location.hash = slug;
    });
    return a;
  }

  /* ── the line under a song's note that names its book ──────────
     `from` (inspired by) or `book` (taken from) on the song. The title
     and the slug are read from stories.js with the same rule the shelf
     uses, so the link lands on the book's card and follows a rename. */
  function bookSlugOf(b) {
    return String(b.num).padStart(2, "0") + "-" +
      b.title.toLowerCase()
        .replace(/['\u2019]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
  }
  function bookCredit(s) {
    var num = s && (s.from || s.book);
    if (!num || typeof STORIES === "undefined") return null;
    var b = STORIES.filter(function (x) { return x.num === num; })[0];
    if (!b) return null;
    var words = (s.from ? "Inspired by" : "From") + " Roya No. " + num + " \u2014 " + b.title;
    return bookLink(s.bookSlug || bookSlugOf(b), words);
  }
  function synopsis(text) {
    var p = el("p", "rec-pane-syn");
    var re = /\[\[([^\]|]+)\|([^\]]+)\]\]/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) p.append(document.createTextNode(text.slice(last, m.index)));
      p.append(bookLink(m[1], m[2]));
      last = m.index + m[0].length;
    }
    if (last < text.length) p.append(document.createTextNode(text.slice(last)));
    return p;
  }

  /* ── the album panel under the shelf ────────────────────────── */
  function pickAlbum(num, quiet) {
    var a = BY_ALBUM[num];
    if (!a) return;
    curAlbum = a;
    if (songsOn) rememberOpen(true);   /* a refresh comes back to this album */

    [].forEach.call(shelf.children, function (b) {
      b.setAttribute("aria-selected", String(Number(b.dataset.album) === num));
    });
    layoutReel();

    /* Emptying the pane shrinks the page for one frame, and the scroller
       clamps to the shorter height — a visible jump when switching album
       from low on the page. Hold the height until the new list is in. */
    pane.style.minHeight = pane.offsetHeight + "px";
    pane.textContent = "";

    var head = el("div", "rec-pane-head");
    var left = el("div");
    var h = el("h3", "rec-pane-ttl" + (a.fa ? " fa" : ""), a.title);
    left.append(h);
    /* The English meaning, not the transliteration. The transliteration
       still exists on the record (it is the share slug) but it is for
       machines; a reader wants to know what the words mean. */
    if (a.en) {
      /* " · Persian" is its own span so the desktop layout can drop it (Version 69) */
      var tr = el("p", "rec-pane-translit", a.en);
      tr.append(el("span", "rec-pane-lang", " · Persian"));
      left.append(tr);
    }
    /* Version 94: the sound of the record is no longer repeated here — the
       top of the Songs page already says it (it was "rec-pane-sound") */
    /* Version 93: every album's story opens with a line about its cover */
    if (a.cover) left.append(el("p", "rec-pane-cover", a.cover));
    left.append(synopsis(a.syn));
    /* Version 94: the credit (Lyrics by Chew Z · produced with Suno) is said
       once, at the top of the Songs page, and not again under each album */
    head.append(left);

    var acts = el("div", "rec-pane-acts");
    var play = el("button", "rec-btn");
    play.type = "button";
    play.innerHTML = I_PLAY + " Play album";
    play.addEventListener("click", function () {
      if (cur && cur.album === a.num) {
        /* this album's song is cued but the player bar was closed: bring
           the bar back with the sound (Version 70) — before, it played
           with no bar, and the lyrics kept an empty gap where it belongs */
        bringDock();
        togglePlay();
      }
      else load(a._songs[0].cat, true);
    });
    var sh = el("button", "rec-btn ghost");
    sh.type = "button";
    sh.innerHTML = I_SH + " Share";
    sh.addEventListener("click", function () { share("album", a); });
    acts.append(play, sh);
    head.append(acts);
    pane.append(head);

    /* The list is never mirrored. A Persian title orders its own glyphs
       right-to-left by itself; the row — number, play, title, length —
       reads left-to-right like every other row on the site. */
    var ul = el("ul", "rec-tl");
    a._songs.forEach(function (s, i) {
      ul.append(trackRow(s, i + 1));
    });
    pane.append(ul);

    if (!quiet) { pane.classList.remove("swap"); void pane.offsetWidth; pane.classList.add("swap"); }
    requestAnimationFrame(function () { pane.style.minHeight = ""; });
    paintRows();
    if (typeof paintQueue === "function") paintQueue();
    edges();
  }

  /* Fetch the file and hand it to the browser as a save, named for the
     song; if the fetch is refused (no CORS rule), open it instead. */
  function downloadSong(s, btn) {
    var fname = "Chew Z - " + (s.en || s.title).replace(/[\\/:*?"<>|]/g, "") + ".mp3";
    if (btn) btn.classList.add("busy");
    fetch(s.audio).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    }).then(function (blob) {
      var u = URL.createObjectURL(blob);
      var a2 = document.createElement("a");
      a2.href = u; a2.download = fname;
      document.body.appendChild(a2); a2.click(); a2.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    }).catch(function () {
      window.open(s.audio, "_blank", "noopener");
    }).then(function () { if (btn) btn.classList.remove("busy"); });
  }

  function trackRow(s, n) {
    var li = el("li", "rec-trk");
    li.dataset.cat = s.cat;

    li.append(el("span", "rec-trk-n", String(n).padStart(2, "0")));

    var pb = el("button", "rec-trk-play");
    pb.type = "button";
    pb.setAttribute("aria-label", "Play " + s.title);
    pb.innerHTML = I_PLAY;
    li.append(pb);

    var t = el("span", "rec-trk-t" + (s.fa ? " fa" : ""));
    t.append(el("span", "rec-trk-name", s.title));


    var sub = s.book ? ("No. " + s.book) : (s.en || "");
    if (sub) {
      var sm = el("small");
      if (s.book && s.bookSlug) sm.append(bookLink(s.bookSlug, sub));
      else if (s.fa && s.translit && s.en) {
        /* Version 93: a Persian title's sound, then its meaning */
        sm.classList.add("rec-trk-sub2");
        /* Version 94: the English meaning only, no transliteration */
        sm.append(el("span", "rec-trk-en", s.en));
      }
      else sm.textContent = sub;
      t.append(sm);
    }
    li.append(t);

    /* The length, and beside it LYRICS: a small square-cornered tag that
       takes no width from the title, so a long title never wraps because
       of it. On a phone it follows the time ("4:30 · LYRICS"); on a
       desktop it sits before it, so the times keep one right edge.
       Pressing it loads the song (without starting it, if it is not the
       one playing) and opens the theatre. */
    /* On a desktop the tag sits right after the song's name instead
       ("Was It Worth the High?  LYRICS"): a second copy, inside the title,
       shown only above the phone width, while the one by the time is
       shown only on a phone (style.css). Both do the same thing. */
    function lyTag(cls) {
      var b = el("button", "rec-trk-ly " + cls, "Lyrics");
      b.type = "button";
      b.setAttribute("aria-label", "Lyrics for " + s.title);
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!cur || cur.cat !== s.cat) load(s.cat, false);
        else bringDock();
        openTheatre();
      });
      return b;
    }
    t.insertBefore(lyTag("at-t"), t.querySelector(".rec-trk-name").nextSibling);
    var dcell = el("span", "rec-trk-d");
    dcell.append(el("span", "rec-trk-len", mmss(s.dur)));
    dcell.append(lyTag("at-d"));
    li.append(dcell);

    /* + lines the song up in Up next; pressed again, takes it out */
    var ab = el("button", "rec-trk-add");
    ab.type = "button";
    ab.setAttribute("aria-label", "Add " + s.title + " to Up next");
    ab.title = "Add to Up next";
    ab.innerHTML = I_ADD;
    ab.addEventListener("click", function (e) { e.stopPropagation(); toggleQueued(s.cat); });
    li.append(ab);

    var shb = el("button", "rec-trk-sh");
    shb.type = "button";
    shb.setAttribute("aria-label", "Share " + s.title);
    shb.title = "Share this song";
    shb.innerHTML = I_SH;
    shb.addEventListener("click", function (e) { e.stopPropagation(); share("song", s); });
    li.append(shb);

    /* A download that is a download. The "download" attribute is ignored
       across origins, so a bare link OPENED the mp3 and played it in a
       tab — which read as "it points at the song playing". And B2
       refuses a content-disposition override on a public url. So the
       file is fetched here and handed to the browser as a save, named
       for the song. That needs the bucket to allow this origin (a CORS
       rule on roya-audio); until it does, the fetch fails and the link
       falls back to opening the file in a new tab, as before. */
    var dl = document.createElement("a");
    dl.className = "rec-trk-dl";
    dl.href = s.audio;
    dl.target = "_blank";
    dl.rel = "noopener";
    dl.setAttribute("aria-label", "Download " + s.title);
    dl.title = "Download";
    dl.innerHTML = I_DL;
    dl.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!window.fetch || !window.URL || !URL.createObjectURL) return;   /* plain link */
      e.preventDefault();
      downloadSong(s, dl);
    });
    li.append(dl);

    li.addEventListener("click", function () {
      if (cur && cur.cat === s.cat) {
        /* the cued song chosen again after the dock was closed: bring it back */
        bringDock();
        togglePlay();
      }
      else load(s.cat, true);
    });
    return li;
  }

  /* ── loading and playing ────────────────────────────────────── */
  /* Point the one audio element at a song without showing or playing
     anything. load() builds on it; the resume on arrival uses it alone. */
  function cue(s) {
    cur = s;
    audio.src = s.audio;          /* never stamped — see the note above */
    lineIdx = -1;
    if (typeof msMeta === "function") msMeta();
    getLyrics(s.cat);
  }
  function load(cat, andPlay, noHistory) {
    var s = BY_CAT[cat];
    if (!s) return;
    if (!cur || cur.cat !== cat) {
      if (cur && !noHistory) { played.push(cur.cat); if (played.length > 60) played.shift(); }
      pendingT = 0;
      cue(s);
      audio.preload = "metadata";
      saveState();
    }
    if (dockClosed) { dockClosed = false; saveState(true); }
    dockShow(true);
    if (andPlay) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () { paintTransport(); });
    }
    paintDock();
    paintRows();
    paintTransport();
  }

  function togglePlay() {
    if (!cur) return;
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () { paintTransport(); });
    } else audio.pause();
  }

  audio.addEventListener("play",  paintTransport);
  audio.addEventListener("pause", paintTransport);
  audio.addEventListener("timeupdate", onTime);
  audio.addEventListener("loadedmetadata", paintTransport);

  /* ── playing on with the page out of sight ──────────────────────
     Nothing here ever paused the music on purpose, but a phone treats
     a page that has not told it what is playing as noise it may stop.
     The Media Session gives the phone the song, the album and its
     sleeve, so it shows them on the lock screen, in Control Centre and
     in the Android notification, with play, pause, next, previous and
     seeking that drive this same player. The element also goes into
     the page, inline, because iOS keeps a detached one on a shorter
     lead. */
  audio.setAttribute("playsinline", "");
  audio.setAttribute("aria-hidden", "true");
  audio.hidden = true;
  (document.body || document.documentElement).appendChild(audio);

  var MS = ("mediaSession" in navigator) ? navigator.mediaSession : null;
  function msAct(name, fn) { try { MS.setActionHandler(name, fn); } catch (e) { /* not offered here */ } }
  function msMeta() {
    if (!MS || !cur || typeof MediaMetadata === "undefined") return;
    var a = BY_ALBUM[cur.album], art = [];
    if (a) {
      var base = "albums/flat/" + pad2(a.num);
      art = [
        { src: new URL(stamped(base + ".webp"), location.href).href, sizes: "560x560",   type: "image/webp" },
        { src: new URL(stamped(base + ".jpg"),  location.href).href, sizes: "1200x1200", type: "image/jpeg" }
      ];
    }
    try {
      MS.metadata = new MediaMetadata({ title: cur.title, artist: "Chew Z", album: a ? a.title : "", artwork: art });
    } catch (e) { /* an old browser's MediaMetadata — the music still plays */ }
  }
  function msPos() {
    if (!MS || !MS.setPositionState || window.__msOwner === "book") return;
    var d = audio.duration;
    if (!isFinite(d) || d <= 0) return;
    try { MS.setPositionState({ duration: d, playbackRate: audio.playbackRate || 1, position: Math.min(audio.currentTime, d) }); } catch (e) {}
  }
  if (MS) {
    /* the reader's audiobook takes the session over while it plays (see
       bookMsOwn), so a song starting claims its buttons back as well as its
       title — set once at start-up, they would still be driving the book */
    audio.addEventListener("play",  function () { window.__msOwner = "song"; msSong(); msMeta(); MS.playbackState = "playing"; msPos(); });
    audio.addEventListener("pause", function () { if (window.__msOwner === "book") return; MS.playbackState = "paused"; msPos(); });
    audio.addEventListener("loadedmetadata", msPos);
    audio.addEventListener("seeked", msPos);
    msSong();
  }
  function msSong() {
    if (!MS) return;
    msAct("play",  function () { if (cur) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); } });
    msAct("pause", function () { audio.pause(); });
    msAct("previoustrack", function () { playPrev(); });
    msAct("nexttrack",     function () { playNext(true); });
    msAct("seekbackward", function (d) { audio.currentTime = Math.max(0, audio.currentTime - ((d && d.seekOffset) || 10)); });
    msAct("seekforward",  function (d) { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + ((d && d.seekOffset) || 10)); });
    msAct("seekto", function (d) { if (d && isFinite(d.seekTime)) audio.currentTime = d.seekTime; });
  }
  /* What comes after this song: whatever is lined up in Up next first,
     otherwise the album's next track. Shared by the end of a song and
     the next button in the bar. At the end of an album the song's own
     ending stops the player; the button rolls round to track one. */
  function playNext(fromButton) {
    if (!cur) return;
    /* from the button a paused player stays paused; at the end of a song it plays on */
    var go = fromButton ? !audio.paused : true;
    if (!fromButton && rep === 2) { audio.currentTime = 0; audio.play(); return; }
    if (queue.length) { var nx = queue.shift(); paintQueue(); load(nx, go); return; }
    var list = BY_ALBUM[cur.album]._songs;
    if (shuf && list.length > 1) {
      /* a track not heard lately: leave out the ones in the last lap
         through the album, so nothing comes round twice before the rest */
      var recent = played.slice(-(list.length - 1)).concat(cur.cat);
      var pool = list.filter(function (t) { return recent.indexOf(t.cat) < 0; });
      if (!pool.length) pool = list.filter(function (t) { return t !== cur; });
      load(pool[Math.floor(Math.random() * pool.length)].cat, go);
      return;
    }
    var i = list.indexOf(cur);
    if (i > -1 && i + 1 < list.length) load(list[i + 1].cat, go);
    else if ((fromButton || rep === 1) && list.length) load(list[0].cat, go);
    else paintTransport();
  }
  /* Previous: more than three seconds in, it restarts the song (press
     again for the one before). Otherwise it walks back through what was
     actually heard, so after a queued song or a shuffle it returns to
     the song you were listening to, not the album's prior track. */
  function playPrev() {
    if (!cur) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    var go = !audio.paused;
    if (played.length) { load(played.pop(), go, true); return; }
    var list = BY_ALBUM[cur.album]._songs, i = list.indexOf(cur);
    if (i > 0) load(list[i - 1].cat, go, true);
    else audio.currentTime = 0;
  }
  function paintModes() {
    var sb = dock.querySelector('[data-act="shuf"]'), rb = dock.querySelector('[data-act="rep"]');
    if (sb) { sb.classList.toggle("on", shuf); sb.setAttribute("aria-pressed", shuf ? "true" : "false"); }
    if (rb) {
      rb.classList.toggle("on", rep > 0);
      rb.setAttribute("aria-label", ["Repeat off", "Repeating the album", "Repeating this song"][rep]);
      var one = rb.querySelector(".rec-mode-1"); if (one) one.hidden = rep !== 2;
    }
  }
  /* ── resume ───────────────────────────────────────────────────
     What was playing, where it was, what was lined up and the two
     modes, kept in localStorage so the next visit picks up where this
     one left off. Written on every change and every few seconds of
     play; read once, before anything is drawn. */
  var ST_KEY = "recState", lastSave = 0;
  /* Closed with its ✕, the dock stays closed — across a refresh, and when
     the reader comes back to Songs — until they choose a song again.
     Before this, coming to Songs (which a refresh on Songs does) showed it
     again whenever a song was cued, so the ✕ never held. */
  var dockClosed = false;
  function saveState(force) {
    if (!ready) return;
    var now = Date.now();
    if (!force && now - lastSave < 3000) return;
    lastSave = now;
    try {
      localStorage.setItem(ST_KEY, JSON.stringify({
        cat: cur ? cur.cat : null,
        t: cur && !audio.ended ? Math.floor(audio.currentTime || pendingT || 0) : 0,
        q: queue, shuf: shuf, rep: rep, closed: dockClosed
      }));
    } catch (e) { /* private mode */ }
  }
  function readState() {
    try { return JSON.parse(localStorage.getItem(ST_KEY) || "null"); } catch (e) { return null; }
  }
  audio.addEventListener("loadedmetadata", function () {
    if (pendingT > 0 && pendingT < (audio.duration || Infinity) - 2) { try { audio.currentTime = pendingT; } catch (e) {} }
    pendingT = 0;
  });
  audio.addEventListener("pause", function () { saveState(true); });
  /* playing again by any route (the lock screen's controls included)
     means the dock is wanted again next time */
  audio.addEventListener("play", function () { if (dockClosed) { dockClosed = false; saveState(true); } });
  window.addEventListener("pagehide", function () { saveState(true); });
  audio.addEventListener("ended", function () { playNext(false); });
  audio.addEventListener("error", function () {
    var n = document.getElementById("recCur");
    if (n) n.textContent = "This one would not load";
  });

  /* ── lyrics ─────────────────────────────────────────────────── */
  function getLyrics(cat) {
    var s = BY_CAT[cat];
    if (!s || !s.lyric) { renderLyrics(cat, null); return; }
    if (lyrics[cat]) { renderLyrics(cat, lyrics[cat]); return; }
    fetch(stamped(s.lyric))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { lyrics[cat] = j; if (cur && cur.cat === cat) renderLyrics(cat, j); })
      .catch(function () { if (cur && cur.cat === cat) renderLyrics(cat, null); });
  }

  function renderLyrics(cat, rows) {
    var box = document.getElementById("recLyrIn");
    if (!box) return;
    box.textContent = "";
    lines = [];
    lineIdx = -1;
    var s = BY_CAT[cat];
    if (!rows || !rows.length) {
      var e = el("p", "rec-lyr-empty", "No lyric sheet for this one yet");
      box.append(e);
      return;
    }
    /* The sheet is for READING. No line is lit, nothing follows the
       song, nothing seeks: the reader scrolls through the whole lyric
       at their own pace while the record plays. (The sheets still
       carry times, so a read-along can come back later if wanted.) */
    rows.forEach(function (r) {
      var b = el("p", "rec-ln" + (r.k === "mark" ? " mark" : "") + (s && s.fa ? " fa" : ""), r.x);
      box.append(b);
      lines.push({ t: r.t, node: b });
    });
  }

  function onTime() { paintTransport(); saveState(); }

  /* ── painting ───────────────────────────────────────────────── */
  function paintDock() {
    if (!cur) return;
    var a = BY_ALBUM[cur.album];
    var img = document.getElementById("recDockArt");
    if (img && img.getAttribute("src") !== flatSrc(a)) {
      img.src = flatSrc(a);
      img.alt = a.title + " — cover";
    }
    var t = document.getElementById("recDockTtl");
    if (t) { t.textContent = cur.title; t.className = "rec-dock-ttl" + (cur.fa ? " fa" : ""); }
    var th = document.getElementById("recThTtl");
    if (th) { th.textContent = cur.title; th.className = "rec-th-ttl" + (cur.fa ? " fa" : ""); }
    var thn = document.getElementById("recThNow");
    if (thn) { thn.textContent = a.title; thn.className = "rec-th-now" + (a.fa ? " fa" : ""); }
    var bg = document.getElementById("recThBg");
    if (bg) bg.style.backgroundImage = "url(" + flatSrc(a) + ")";
    var note = document.getElementById("recThNote");
    if (note) note.textContent = cur.note || "";
    /* the same note again inside the lyric sheet: on a phone this copy is the
       one shown, so it scrolls away with the lyrics (style.css hides the other) */
    var noteIn = document.getElementById("recThNoteIn");
    if (noteIn) noteIn.textContent = cur.note || "";
    var cr = document.getElementById("recThBook");
    if (cr) {
      cr.textContent = "";
      var link = bookCredit(cur);
      if (link) cr.append(link);
      cr.hidden = !link;
    }
  }

  function paintTransport() {
    var playing = !audio.paused && !audio.ended;
    [].forEach.call(document.querySelectorAll(".rec-play"), function (b) {
      b.innerHTML = playing ? I_PAUSE : I_PLAY;
      b.setAttribute("aria-label", playing ? "Pause" : "Play");
    });
    var d = cur ? (isFinite(audio.duration) ? audio.duration : cur.dur) : 0;
    var t = audio.currentTime || pendingT || 0;
    var p = d ? (t / d) * 100 : 0;
    /* one time in the bar, on the right, counting down to the end */
    var tot = document.getElementById("recTot");
    if (tot) tot.textContent = "\u2212" + mmss(Math.max(0, d - t));
    var sc = document.getElementById("recScrub");
    if (sc) {
      sc.querySelector(".rec-fill").style.width = p + "%";
      sc.querySelector(".rec-knob").style.left = p + "%";
      sc.setAttribute("aria-valuenow", Math.round(p));
      sc.setAttribute("aria-valuetext", mmss(t) + " of " + mmss(d));
    }
    paintRows();
  }

  function paintRows() {
    var playing = !audio.paused && !audio.ended;
    [].forEach.call(pane.querySelectorAll(".rec-trk"), function (li) {
      var on = cur && li.dataset.cat === cur.cat;
      li.classList.toggle("on", !!on);
      var b = li.querySelector(".rec-trk-play");
      if (b) b.innerHTML = (on && playing)
        ? '<span class="rec-eq"><i></i><i></i><i></i></span>' : I_PLAY;
    });
  }

  /* ── Up next ─────────────────────────────────────────────────
     A list of cats. + on a row adds (or removes); the panel above the
     player shows them in order, each with a grip to drag it elsewhere
     (pointer events, so a finger works as well as a mouse) and a × to
     take it out. When a song ends, the first one waiting plays. The
     list lives only for the visit. */
  var qPanel = document.getElementById("recQueue");
  var qList  = document.getElementById("recQList");
  function toggleQueued(cat) {
    var i = queue.indexOf(cat);
    if (i > -1) { queue.splice(i, 1); toast("Taken out of Up next"); }
    else { queue.push(cat); toast(queue.length === 1 ? "Lined up next" : "Lined up — " + queue.length + " waiting"); }
    paintQueue();
  }
  function queueShow(on) {
    if (!qPanel) return;
    qPanel.hidden = !on;
    var b = dock.querySelector(".rec-dock-q");
    if (b) b.setAttribute("aria-expanded", on ? "true" : "false");
  }
  function paintQueue() {
    var n = document.getElementById("recQn");
    var qb = dock.querySelector(".rec-dock-q");
    if (n) { n.textContent = String(queue.length); n.hidden = !queue.length; }
    if (qb) qb.classList.toggle("has", queue.length > 0);
    /* the + on the rows */
    [].forEach.call(pane.querySelectorAll(".rec-trk"), function (li) {
      var b = li.querySelector(".rec-trk-add"), inq = queue.indexOf(li.dataset.cat) > -1;
      if (!b) return;
      b.classList.toggle("queued", inq);
      b.innerHTML = inq ? I_TICK : I_ADD;
      b.title = inq ? "Take out of Up next" : "Add to Up next";
    });
    if (!qList) return;
    var meta = document.getElementById("recQMeta"), empty = document.getElementById("recQEmpty");
    var secs = 0;
    qList.innerHTML = "";
    queue.forEach(function (cat, i) {
      var s = BY_CAT[cat]; if (!s) return;
      secs += s.dur || 0;
      var li = el("li", "rec-q-row");
      li.dataset.cat = cat;
      var g = el("span", "rec-q-grip");
      g.innerHTML = I_GRIP;
      g.tabIndex = 0;
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", "Move " + s.title + " — drag, or use the arrow keys");
      li.append(g);
      /* on a phone the grip gives way to arrows — a finger cannot drag
         inside a scrolling panel with any precision */
      var ud = el("span", "rec-q-ud");
      var upb = el("button", "rec-q-up"), dnb = el("button", "rec-q-dn");
      upb.type = dnb.type = "button";
      upb.dataset.act = "qup"; dnb.dataset.act = "qdn";
      upb.dataset.cat = dnb.dataset.cat = cat;
      upb.setAttribute("aria-label", "Move " + s.title + " up");
      dnb.setAttribute("aria-label", "Move " + s.title + " down");
      upb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
      dnb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      upb.disabled = i === 0; dnb.disabled = i === queue.length - 1;
      ud.append(upb, dnb);
      li.append(ud);
      li.append(el("span", "rec-q-num", String(i + 1)));
      var t = el("button", "rec-q-t" + (s.fa ? " fa" : ""));
      t.type = "button";
      t.dataset.act = "qplay"; t.dataset.cat = cat;
      t.title = "Play now";
      t.append(el("span", "rec-q-name", s.title));
      var a = BY_ALBUM[s.album];
      if (a) t.append(el("small", a.fa ? "fa" : "", a.title));
      li.append(t);
      li.append(el("span", "rec-q-d", mmss(s.dur)));
      var x = el("button", "rec-q-x");
      x.type = "button"; x.dataset.act = "qrm"; x.dataset.cat = cat;
      x.setAttribute("aria-label", "Take " + s.title + " out of Up next");
      x.innerHTML = "&times;";
      li.append(x);
      qList.append(li);
    });
    if (meta) meta.textContent = queue.length
      ? (queue.length + (queue.length === 1 ? " song" : " songs") + " · " + Math.max(1, Math.round(secs / 60)) + " min")
      : "";
    if (empty) empty.hidden = queue.length > 0;
    var clr = qPanel && qPanel.querySelector(".rec-q-clear");
    if (clr) clr.hidden = !queue.length;
    saveState(true);
  }
  function moveInQueue(cat, delta) {
    var i = queue.indexOf(cat), j = i + delta;
    if (i < 0 || j < 0 || j >= queue.length) return;
    queue.splice(i, 1); queue.splice(j, 0, cat);
    paintQueue();
    var row = qList && qList.children[j];
    if (!row) return;
    var want = row.querySelector(delta < 0 ? ".rec-q-up" : ".rec-q-dn");
    var g = row.querySelector(".rec-q-grip");
    var f = (want && !want.disabled && want.offsetParent) ? want : (g && g.offsetParent ? g : null);
    if (f) f.focus();
  }
  if (qList) {
    /* dragging a grip carries its row; the row above or below slides
       out of the way as the pointer crosses its middle */
    qList.addEventListener("pointerdown", function (e) {
      var g = e.target.closest(".rec-q-grip"); if (!g) return;
      var row = g.closest(".rec-q-row"); if (!row) return;
      e.preventDefault();
      row.classList.add("drag");
      try { g.setPointerCapture(e.pointerId); } catch (x) {}
      function move(ev) {
        var y = ev.clientY, rows = [].slice.call(qList.children), target = null;
        for (var k = 0; k < rows.length; k++) {
          if (rows[k] === row) continue;
          var b = rows[k].getBoundingClientRect();
          if (y < b.top + b.height / 2) { target = rows[k]; break; }
        }
        if (target) { if (target !== row.nextSibling) qList.insertBefore(row, target); }
        else if (qList.lastElementChild !== row) qList.append(row);
      }
      function up() {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
        document.removeEventListener("pointercancel", up);
        row.classList.remove("drag");
        queue = [].map.call(qList.children, function (r) { return r.dataset.cat; });
        paintQueue();
      }
      /* listened for on the document: the row (and its grip) moves in
         the DOM mid-drag, and pointer capture does not always follow */
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
      document.addEventListener("pointercancel", up);
    });
    qList.addEventListener("keydown", function (e) {
      var g = e.target.closest && e.target.closest(".rec-q-grip"); if (!g) return;
      var cat = g.closest(".rec-q-row").dataset.cat;
      if (e.key === "ArrowUp")   { e.preventDefault(); moveInQueue(cat, -1); }
      if (e.key === "ArrowDown") { e.preventDefault(); moveInQueue(cat, 1); }
    });
  }
  /* a press anywhere outside the player folds the list away */
  document.addEventListener("click", function (e) {
    if (qPanel && !qPanel.hidden && !(e.target.closest && e.target.closest("#recDock"))) queueShow(false);
  }, true);

  /* ── share ──────────────────────────────────────────────────── */
  function shareUrl(kind, o) {
    return kind === "album"
      ? SITE + "/share/album-" + pad2(o.num) + "-" + slug(o.translit || o.title) + ".html"
      : SITE + "/share/song-" + o.cat + "-" + slug(o.translit || o.title) + ".html";
  }
  function share(kind, o) {
    var url = shareUrl(kind, o);
    var done = function (msg) { toast(msg); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        function () { done("Link copied"); },
        function () { pick(url); }
      );
    } else pick(url);
  }
  /* Clipboard refused — put the link on screen and select it, so the
     reader can copy it themselves rather than being told nothing. */
  function pick(url) {
    var n = document.getElementById("recShareOut");
    if (!n) return;
    n.hidden = false;
    n.value = url;
    n.focus();
    n.select();
    toast("Copy this link");
  }
  var toastT = 0;
  function toast(msg) {
    var n = document.getElementById("recToast");
    if (!n) return;
    n.textContent = msg;
    n.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(function () { n.hidden = true; }, 2200);
  }

  /* ── the album cover, full size ─────────────────────────────── */
  var zoomBox = document.getElementById("recZoom");
  function openZoom() {
    /* Version 93: on a phone the cover opens the way the series paintings
       do — the whole screen, turned to landscape where the browser allows
       it, otherwise the picture itself a quarter turn so it fills an
       upright phone. */
    if (window.royaFullPicture && window.matchMedia("(max-width: 46rem)").matches) {
      var onImg = shelf && shelf.querySelector('[aria-selected="true"] img');
      if (onImg) { window.royaFullPicture(onImg, document.getElementById("recZoomBtn")); return; }
    }
    if (!zoomBox || !curAlbum) return;
    var img = document.getElementById("recZoomImg"), cap = document.getElementById("recZoomCap");
    /* the 3-D render itself — the full 1536 × 1024 hero, not the flat face */
    img.src = heroSrc(curAlbum);
    img.alt = curAlbum.title + " — album cover";
    if (cap) cap.textContent = curAlbum.title + " · Chew Z";
    zoomBox.hidden = false;
    requestAnimationFrame(function () { zoomBox.classList.add("show"); });
    var c = document.getElementById("recZoomClose"); if (c) c.focus();
  }
  function closeZoom() {
    if (!zoomBox || zoomBox.hidden) return;
    zoomBox.classList.remove("show");
    setTimeout(function () { zoomBox.hidden = true; }, 260);
    var z = document.getElementById("recZoomBtn"); if (z) z.focus();
  }
  if (zoomBox) zoomBox.addEventListener("click", function (e) {
    if (e.target === zoomBox || e.target.id === "recZoomImg") closeZoom();
  });

  /* ── the lyric theatre ──────────────────────────────────────── */
  function openTheatre() {
    theatre.hidden = false;
    requestAnimationFrame(function () { theatre.classList.add("show"); });
    var wrap = document.getElementById("recLyr");
    if (wrap) wrap.scrollTop = 0;
  }
  function closeTheatre() {
    theatre.classList.remove("show");
    setTimeout(function () { theatre.hidden = true; }, 260);
  }

  /* ── the section as a view of the Library ─────────────────────
     The Library overlay is HOME and cannot be closed, and it draws its
     own header — About · Library · Listen · Notes — from SECTIONS inside
     a generated file. Songs is added to that header by libraryNavLink()
     below. For the section to look like the others (same header, this
     one underlined), #recBody is MOUNTED into the Library's own page:
     after nav.dnav on a desktop, after .mob-head on a phone; the
     .rec-view class on #royaLibrary hides the Library's own body for
     the duration. The Library redraws its whole stage on many actions
     (a sort, a search, the sound toggle), which throws the body out —
     so on every mutation, while the view is on, it is put back. */
  var LIB = document.getElementById("royaLibrary");
  var body = document.getElementById("recBody");
  var songsOn = false;

  function libNav() {
    return LIB && (LIB.querySelector("nav.dnav") || LIB.querySelector("nav.mob-nav"));
  }
  function mount() {
    if (!LIB || !body) return false;
    var nav = libNav();
    if (!nav) return false;
    var anchor = nav.classList.contains("mob-nav") ? (nav.closest(".mob-head") || nav) : nav;
    if (body.parentNode !== anchor.parentNode || body.previousElementSibling !== anchor) {
      anchor.parentNode.insertBefore(body, anchor.nextSibling);
    }
    LIB.classList.add("rec-view");
    [].forEach.call(LIB.querySelectorAll("nav [data-view]"), function (btn) {
      btn.setAttribute("aria-current", String(btn.dataset.view === "songs"));
    });
    document.documentElement.classList.remove("rec-pending");
    return true;
  }
  function unmount() {
    if (!LIB) return;
    LIB.classList.remove("rec-view");
    [].forEach.call(LIB.querySelectorAll("nav [data-view]"), function (btn) {
      /* the Library's real view is the one it pressed in its own draw() */
      btn.setAttribute("aria-current", String(btn.getAttribute("aria-pressed") === "true"));
    });
    if (body && root && body.parentNode !== root) root.appendChild(body);
  }
  function scrollTop() {
    var ph = LIB && LIB.querySelector(".phone");
    [ph, LIB, document.scrollingElement].forEach(function (el) { if (el) el.scrollTop = 0; });
  }

  /* The dock is fixed at the foot and would cover the last rows of a
     list; while it is up, the body carries room for it underneath. */
  function dockShow(on) {
    dock.hidden = !on;
    document.body.classList.toggle("rec-dock-on", !!on);
  }
  /* a closed player bar back on screen, for a song that is already cued */
  function bringDock() {
    if (!cur || !dock.hidden) return;
    dockClosed = false; saveState(true); dockShow(true); paintTransport();
  }

  /* Songs is not one of the Library's own views, so the Library's memory
     of "where the reader was" (localStorage royaLibrary1) never learns
     about it — a refresh on Songs put the reader back on whichever of the
     Library's own sections they had last been on. Songs keeps its own
     note: set while it is open (with the album on the shelf), cleared
     when the reader leaves for another header, read once at start-up. */
  var OPEN_KEY = "recRoomOpen";
  function rememberOpen(on) {
    try {
      if (on) localStorage.setItem(OPEN_KEY, JSON.stringify({ album: curAlbum ? curAlbum.num : null }));
      else localStorage.removeItem(OPEN_KEY);
    } catch (e) { /* private mode — Songs just isn't remembered */ }
  }

  var lastFocus = null;
  function open(quiet) {
    lastFocus = document.activeElement;
    songsOn = true;
    rememberOpen(true);
    /* the page's own "back to the top" button keys on the page behind
       the Library and floats over everything; it has no place here */
    document.body.classList.add("rec-on");
    if (!mount()) {
      /* no Library on the page (it is HOME, so this is the old page
         alone): fall back to showing the body where it is parked */
      root.hidden = false; root.style.display = "block";
    }
    scrollTop();
    if (cur && !dockClosed) { dockShow(true); paintTransport(); }
    requestAnimationFrame(layoutReel);
    if (!quiet) { var h = body.querySelector(".rec-h1"); if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (x) { h.focus(); } } }
  }
  function close() {
    songsOn = false;
    rememberOpen(false);
    document.body.classList.remove("rec-on");
    /* The record keeps playing when the reader goes to another header:
       the dock stays at the foot of the page across the whole Library,
       with its × for whoever wants quiet. (It used to pause and hide on
       leaving; ChewZ asked for it to travel.) */
    unmount();
    root.hidden = true; root.style.display = "";
    if (!theatre.hidden) closeTheatre();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  /* Any press on the Library's own chrome — a header, the series rail,
     the search, the mark — is the reader leaving. Presses inside the
     section, on the Songs header, and on the sound toggle are not. */
  if (LIB) LIB.addEventListener("click", function (e) {
    if (!songsOn) return;
    if (body.contains(e.target)) return;
    var t = e.target.closest && e.target.closest("[data-view], [data-soundswap]");
    if (t && (t.dataset.view === "songs" || t.hasAttribute("data-soundswap"))) return;
    close();
  }, true);

  openBtn.addEventListener("click", function () { open(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !songsOn) return;
    if (zoomBox && !zoomBox.hidden) { closeZoom(); e.stopPropagation(); return; }
    if (qPanel && !qPanel.hidden) { queueShow(false); e.stopPropagation(); return; }
    if (!theatre.hidden) { closeTheatre(); e.stopPropagation(); }
  }, true);

  /* ── controls ───────────────────────────────────────────────── */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-act]");
    if (!b) return;
    var act = b.dataset.act;
    if (act === "play")  { togglePlay(); return; }
    if (act === "prevsong") { playPrev(); return; }
    if (act === "skip")  { playNext(true); return; }
    if (act === "shuf")  { shuf = !shuf; paintModes(); saveState(true); toast(shuf ? "Shuffle on" : "Shuffle off"); return; }
    if (act === "rep")   { rep = (rep + 1) % 3; paintModes(); saveState(true); toast(["Repeat off", "Repeating the album", "Repeating this song"][rep]); return; }
    if (act === "fwd")   { if (cur) audio.currentTime = Math.min((audio.duration || cur.dur) - 0.5, audio.currentTime + 15); return; }
    if (act === "dockclose") { audio.pause(); queueShow(false); dockShow(false); if (!theatre.hidden) closeTheatre(); dockClosed = true; saveState(true); return; }
    if (act === "queue") { queueShow(qPanel && qPanel.hidden); return; }
    if (act === "qclear") { queue = []; paintQueue(); return; }
    if (act === "qup") { moveInQueue(b.dataset.cat, -1); return; }
    if (act === "qdn") { moveInQueue(b.dataset.cat, 1); return; }
    if (act === "qrm") { var qi = queue.indexOf(b.dataset.cat); if (qi > -1) queue.splice(qi, 1); paintQueue(); return; }
    if (act === "qplay") { var qj = queue.indexOf(b.dataset.cat); if (qj > -1) queue.splice(qj, 1); paintQueue(); load(b.dataset.cat, true); return; }
    if (act === "lyr")   { theatre.hidden ? openTheatre() : closeTheatre(); return; }
    if (act === "thclose") { closeTheatre(); return; }
    if (act === "share" && cur) { share("song", cur); return; }
    if (act === "prev" || act === "next") { stepAlbum(act === "next" ? 1 : -1); return; }
    if (act === "zoom") { openZoom(); return; }
    if (act === "thdl" && cur) { downloadSong(cur, b); return; }
    if (act === "zoomclose") { closeZoom(); return; }
  });

  /* Albums change only with the ‹ › arrows. A sideways swipe on the shelf
     used to change them too, but it fired on ordinary scrolls down the page
     (v59), so it is gone. */

  (function scrubbing() {
    var sc = document.getElementById("recScrub");
    if (!sc) return;
    var down = false;
    function to(x) {
      if (!cur) return;
      var d = isFinite(audio.duration) ? audio.duration : cur.dur;
      var r = sc.querySelector(".rec-rail").getBoundingClientRect();
      audio.currentTime = Math.max(0, Math.min(1, (x - r.left) / r.width)) * d;
    }
    sc.addEventListener("pointerdown", function (e) { down = true; sc.setPointerCapture(e.pointerId); to(e.clientX); });
    sc.addEventListener("pointermove", function (e) { if (down) to(e.clientX); });
    sc.addEventListener("pointerup", function () { down = false; });
    sc.addEventListener("keydown", function (e) {
      if (!cur) return;
      if (e.key === "ArrowRight") { audio.currentTime += 5; e.preventDefault(); }
      if (e.key === "ArrowLeft")  { audio.currentTime -= 5; e.preventDefault(); }
      if (e.key === "Home")       { audio.currentTime = 0;  e.preventDefault(); }
    });
  })();

  /* ── deep links ─────────────────────────────────────────────────
     #album-AA opens the section at that album.
     #song-AA-TT opens it there with that song loaded and its row in
     view. Read on load and on hashchange, so a share link works from
     cold and from inside the site. Nothing auto-plays: browsers
     refuse it without a gesture, and a page that starts making noise
     on arrival is its own problem. */
  function fromHash(e) {
    /* Read the hash off the EVENT when there is one. The page's older
       pin code also listens for hashchange, runs first, and strips a
       hash it does not know with replaceState — so by the time this
       runs, location.hash is already empty. The event still carries
       the url the reader actually asked for. */
    var h = (e && e.newURL ? (e.newURL.split("#")[1] || "") : (location.hash || "").slice(1));
    var m = h.match(/^album-(\d{2})$/);
    if (m) {
      var a = BY_ALBUM[Number(m[1])];
      if (a) { pickAlbum(a.num, true); open(true); }
      return;
    }
    m = h.match(/^song-(\d{2}-\d{2})$/);
    if (m) {
      var s = BY_CAT[m[1]];
      if (!s) return;
      pickAlbum(s.album, true);
      open(true);
      load(s.cat, false);
      /* a shared song opens on its lyrics, with the record cued in the
         dock — the browser will not start sound without a press */
      openTheatre();
    }
  }
  window.addEventListener("hashchange", function (e) { fromHash(e); });

  /* ── a Songs link inside the Library overlay ───────────────────
     The Library's own nav is drawn by library/roya-library.js from its
     SECTIONS array, and that file is cut from the sandbox — anything
     added to it is gone at the next build. So the fifth link is added
     here instead, in the same markup each nav uses, exactly the way
     script.js already adds the Old Mother series panel to that overlay.

     Both navs are rebuilt whenever the view changes, so this runs again
     on mutation. The guard is the data-view: if the sandbox ever ships a
     Songs section of its own, this stands down on its own. */
  (function libraryNavLink() {
    var LIB = document.getElementById("royaLibrary");
    if (!LIB) return;

    /* The Library is the site's home screen — closeLibrary() begins
       "if (HOME && !force) return", so it cannot be dismissed. The
       Record Room therefore opens over the top of it, and closing it
       puts the reader back where they were. */
    function goToRecords() { open(); }

    /* One line under each heading. The Library's own four captions are
       baked into the generated roya-library.js (never edited by hand),
       so they are re-set here after every draw. */
    var CAPTION = { about: "World of Roya", library: "Every cover",
                    listening: "Read aloud", songs: "Music from Roya",
                    notes: "Author\u2019s notes" };
    function recaption(nav) {
      nav.querySelectorAll("[data-view]").forEach(function (b) {
        var i = b.querySelector("i"), c = CAPTION[b.dataset.view];
        if (i && c && i.textContent !== c) i.textContent = c;
      });
    }
    function apply() {
      [["dnav", "<b>Songs</b><i>Music from Roya</i>"],
       ["mob-nav", "Songs<span></span><i>Music from Roya</i>"]]
      .forEach(function (pair) {
        var nav = LIB.querySelector("nav." + pair[0]);
        if (!nav || nav.querySelector('[data-view="songs"]')) return;
        var b = document.createElement("button");
        b.type = "button";
        b.dataset.view = "songs";
        b.setAttribute("aria-current", "false");
        b.innerHTML = pair[1];
        b.addEventListener("click", function (e) {
          e.preventDefault(); e.stopPropagation(); goToRecords();
        });
        var notes = nav.querySelector('[data-view="notes"]');
        if (notes) nav.insertBefore(b, notes); else nav.append(b);
      });
      LIB.querySelectorAll("nav.dnav, nav.mob-nav").forEach(recaption);
    }

    var tick = 0;
    function schedule() {
      if (tick) return;
      tick = requestAnimationFrame(function () {
        tick = 0; apply();
        if (songsOn && mount()) {
          /* first mount after the Library's own draw (it loads after
             this file): hide the parking spot and start at the top */
          if (root.style.display) { root.style.display = ""; root.hidden = true; scrollTop(); }
          layoutReel();
        }
      });
    }
    apply();
    new MutationObserver(schedule).observe(LIB, { childList: true, subtree: true });
  })();

  /* the About page's signpost and anything else on the page that wants
     to open the room without reaching into this closure */
  window.recordRoom = {
    open: function (quiet) { open(quiet); },
    /* leaving Songs for the screen before it (the Library's Back line) */
    close: function () { if (songsOn) close(); },
    /* Play one song in the bar at the foot of the page without opening
       Songs: the book page's Song button (assets/booksong). The same song
       again pauses or resumes it. */
    play: function (cat) {
      if (!BY_CAT[cat]) return;
      if (cur && cur.cat === cat && dock && !dock.hidden) { togglePlay(); return; }
      load(cat, true);
    },
    playing: function () { return cur && !audio.paused ? cur.cat : null; }
  };

  /* ── go ─────────────────────────────────────────────────────── */
  var saved = readState();
  if (saved) {
    queue = (saved.q || []).filter(function (c) { return !!BY_CAT[c]; });
    shuf = !!saved.shuf;
    rep = [0, 1, 2].indexOf(saved.rep) > -1 ? saved.rep : 0;
    dockClosed = !!saved.closed;
    if (BY_CAT[saved.cat]) {
      /* cued, not shown: the dock appears when the reader comes to Songs
         (open() shows it whenever a song is cued), and nothing is fetched
         until they do — preload stays at none */
      pendingT = Number(saved.t) || 0;
      cue(BY_CAT[saved.cat]);
      curAlbum = BY_ALBUM[cur.album] || curAlbum;
      paintDock();
    }
  }
  ready = true;
  buildShelf();
  pickAlbum(curAlbum.num, true);
  paintModes();
  fromHash();
  /* back on Songs after a refresh — unless the address names somewhere
     else (a shared song or album already opened it above; a book link
     belongs to the Library) */
  if (!songsOn && !(location.hash || "").replace("#", "")) {
    var wasOpen = null;
    try { wasOpen = JSON.parse(localStorage.getItem(OPEN_KEY) || "null"); } catch (e) {}
    if (wasOpen) {
      document.documentElement.classList.add("rec-pending");
      if (wasOpen.album && BY_ALBUM[wasOpen.album]) pickAlbum(wasOpen.album, true);
      open(true);
    }
  }
})();
