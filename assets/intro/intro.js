/* ══════════════════ THE INTRODUCTION ══════════════════
   Version 15 · last updated 2026-12-27 08:57 PST — About re-cut as chewz-intro-v13.mp4 (3:25): a new part on Notes and the back room before Write to Chew Z; shorter holds on Noir and Transgressive; the pauses between sections tightened; the list of every series and No. 125 left out
   Before: Version 14 · last updated 2026-12-26 13:00 PST — About re-cut as chewz-intro-v12.mp4: v11 went black for 2.5 s at 1:34 (the 18+ question); otherwise the same film
   Before: Version 13 · last updated 2026-12-26 11:35 PST — all four films rebuilt in 4K (3840×2160) at 30 frames a second, the page scrolls drawn smoothly between captured frames;
   About's holds after Noir, Transgressive and Plausible cut to about a second (v11 / v9 / v9 / v8); new -v8 stills. About 3:15, Library 0:37, Listen 0:36, Songs 0:17
   Before: Version 12 · last updated 2026-12-26 08:23 PST — all four films re-filmed on the LA-skyline site (v10 / v8 / v8 / v7): the same narration and timing;
   the dawn header over the skyline, the brushstroke introduction band, the mood and series brushstrokes, the explanation cards,
   the new Library newest-book line, the plain Listen / Song links and the spaced-capital song titles; new -v7 stills. About 3:18, Library 0:37, Listen 0:36, Songs 0:17
   Before: Version 11 · last updated 2026-12-25 18:00 PST — all four films re-filmed on the night-to-daylight site
   (v9 / v7 / v7 / v6): the same narration and timing; the new header, colours and the crest in five shades;
   the headers and the Listening Room shown wider, no zoom on "along the top"; the dial sections move on sooner;
   the Library's Series/Sort zoomed in; No. 126 as the example card; the cover window, 130 down to 125;
   Hold, Hold, Hold and No. 35 as the example song and book, with a slower walk into the lyrics; new -v6 stills. About 3:18, Library 0:37, Listen 0:36, Songs 0:17
   Before: Version 10 · last updated 2026-12-24 16:11 PST — About and Library re-cut (v7 / v5), Listen re-framed (v5):
   About explains the page headers and Door, Room and Key, takes the moods slower, scrolls the series briefly,
   and opens Nos. 130 to 125 full screen; no "covers or a list"; About 3:18, Library 0:37, Listen 0:36
   Before: Version 9 · 2026-12-24 15:29 PST — all four films back in the original style (v6 / v4):
   the original narrator, the sidebar in view, no rings; with the new parts (moods, series list, the
   new card, the Listen card, the 18+ part, the songs); About 2:47, Library 0:35, Listen 0:36, Songs 0:17
   Before: Version 8 · 2026-12-24 14:25 PST — all four films new (v3 / v5) in Chew Z's own voice
   Before: Version 7 · 2026-12-20 10:28 PST — all four films re-shot; the About film gains its adults-only part (2:23)
   Served as assets/intro/intro.js?v=14 — keep the two numbers equal.

   A small link in the About panel, between the opening paragraph and the
   one that counts the stories. Clicking it opens the film full screen,
   with sound.

   This file is SELF-CONTAINED on purpose. It adds nothing to script.js and
   nothing to style.css, so it cannot disturb anything already on the site;
   to take it off again, delete the two lines in index.html that call this
   file and its stylesheet. Nothing else has to be unpicked.

   The About panel is rebuilt out of the generated library markup every time
   the view changes, which would wipe a one-off insertion. So the work is
   done the way the rest of script.js does it: an idempotent apply(), a
   rAF-debounced schedule(), and a MutationObserver on #royaLibrary.
   ──────────────────────────────────────────────────────────────────── */

(function introFilm() {
  "use strict";

  /* ───────────────────────────── THE FILM ───────────────────────────
     The address below is the 24 fps cut: 68.000 seconds, 1920×1080,
     1632 frames, with the narration. Upload chewz-intro-68s-web.mp4 to the
     roya-audio bucket and this address is already right. If you keep a
     different filename, change it here — it is the only place it appears.

     Not the 30 fps export: that one had the 24p picture conformed to a
     30p timeline, which duplicates frames on an uneven cadence and makes
     the pans judder. Same audio, bit for bit; steadier picture; 17 MB
     rather than 40.

     To put a different cut up: replace the address, and raise the ?v= on
     this file in index.html so browsers fetch the change. Nothing else
     moves. Emptying it is safe too — the link still appears and a click
     says the film is on its way, rather than opening a dead player.

     Keep it on Backblaze rather than in the repository. A forty-megabyte
     file committed to ALSAMII.github.io sits in the git history for good
     and counts against the Pages bandwidth on every view.             */

  var FILM = {
    src:      "https://f005.backblazeb2.com/file/roya-audio/chewz-intro-v13.mp4",   /* 2026-12-27: 4K, 30 frames a second; Notes and the back room added, the pauses between sections tightened */
    /* The film's own end card — the crest, CHEWZFICTION.COM and the line
       under it, held still from 66s to the last frame — rather than a
       cover render. Its ground is lifted to a true #000 so the panel
       disappears into the page's black instead of cutting a rectangle
       out of it.

       This path carries no ?v=, so a changed poster needs a CHANGED
       FILENAME. Overwriting the file in place leaves every returning
       visitor on the old one. */
    poster:   "assets/intro/intro-poster-v8.webp",     /* the v11 cut's end card, the crest in the five shades */
    captions: "",                                  /* a .vtt here turns captions on */
    head:     "How to find your way around",
    meta:     "03:25"                         /* the 2026-12-27 v13 cut runs 3:24.6 */
  };

  /* ─────────────── the three section clips (2026-11) ───────────────
     Library, Listen and Songs each carry the part of the film about that
     section only, cut from the same master. In the roya-audio bucket they are
     named for their cards: "How the Library works.mp4", "How the Listening
     Room works.mp4" and "How the songs work.mp4" (spaces written %20 here). Each still is a frame of its own
     clip, and as with the full film a changed still needs a new filename. */
  var B2 = "https://f005.backblazeb2.com/file/roya-audio/";
  var CLIPS = {
    library: { src: B2 + "How%20the%20Library%20works%20v9.mp4", poster: "assets/intro/intro-poster-library-v8.webp",
               head: "How the Library works",        meta: "00:37", captions: "" },
    listen:  { src: B2 + "How%20the%20Listening%20Room%20works%20v9.mp4",  poster: "assets/intro/intro-poster-listen-v8.webp",
               head: "How the Listening Room works", meta: "00:36", captions: "" },
    songs:   { src: B2 + "How%20the%20songs%20work%20v8.mp4",   poster: "assets/intro/intro-poster-songs-v8.webp",
               head: "How the songs work",           meta: "00:17", captions: "" }
  };

  /* ─────────────────────────────── the copy ───────────────────────── */

  var COPY = {
    kicker:  "Introduction",
    waiting: "The film is being uploaded \u2014 it will be here shortly."
  };

  var ROOT = document.getElementById("royaLibrary");
  if (!ROOT) return;

  var SVG = "http://www.w3.org/2000/svg";
  function svg(d, w) {
    var s = document.createElementNS(SVG, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor");
    s.setAttribute("stroke-width", w || "1.4");
    s.setAttribute("stroke-linecap", "round");
    s.setAttribute("stroke-linejoin", "round");
    var p = document.createElementNS(SVG, "path");
    p.setAttribute("d", d);
    s.appendChild(p);
    return s;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ──────────────────────────── the link ──────────────────────────── */

  function build(film) {
    film = film || FILM;
    var wrap = el("div", "rvi");

    var btn = el("button", "rvi-link");
    btn.type = "button";

    var thumb = el("span", "rvi-thumb");
    var img = new Image();
    img.src = film.poster;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    thumb.appendChild(img);

    var play = el("span", "rvi-play");
    var tri = document.createElementNS(SVG, "svg");
    tri.setAttribute("viewBox", "0 0 24 24");
    tri.setAttribute("aria-hidden", "true");
    var tp = document.createElementNS(SVG, "path");
    tp.setAttribute("d", "M7 4.5l12 7.5-12 7.5z");
    tp.setAttribute("fill", "currentColor");
    tri.appendChild(tp);
    play.appendChild(tri);
    thumb.appendChild(play);

    var text = el("span", "rvi-text");
    text.appendChild(el("span", "rvi-kicker", COPY.kicker));
    text.appendChild(el("span", "rvi-head", film.head));
    text.appendChild(el("span", "rvi-meta", film.meta));

    /* Words first, picture second — the rule on the left belongs to the
       words, the way it does on a mood header. The four-corner expand
       mark is gone: the play circle on the still already says what a
       click does, and a second mark only crowded it. */
    btn.appendChild(text);
    btn.appendChild(thumb);
    btn.addEventListener("click", function () { open(film); });

    wrap.appendChild(btn);
    return wrap;
  }

  /* ──────────── the same card in Library, Listen and Songs ────────────
     About's card — eyebrow, title, length, still — repeated under the
     opening line of the other three sections, so the film is one click
     away wherever a reader starts. It is About's own build(), marked
     .rvi-sec so the About logic below never mistakes it for its own. */
  /* mode "after": the card is the anchor's next sibling;
     mode "end":   the card is the anchor's last child */
  function placeCard(anchor, mode, key) {
    var at = mode === "end" ? anchor.lastElementChild : anchor.nextElementSibling;
    if (at && at.classList.contains("rvi-sec") && at.getAttribute("data-clip") === key) return at;
    if (at && at.classList.contains("rvi-sec")) at.remove();
    var c = build(CLIPS[key]);
    c.classList.add("rvi-sec");
    c.setAttribute("data-clip", key);
    if (mode === "end") anchor.appendChild(c); else anchor.after(c);
    return c;
  }
  function applySections() {
    var keep = [];
    var lib = ROOT.querySelector(".lib-lede");
    if (lib) keep.push(placeCard(lib, "after", "library"));
    var ab = ROOT.querySelector(".ab-lede");
    if (ab && ab.parentElement && ab.parentElement.querySelector(".lr-bar")) keep.push(placeCard(ab, "after", "listen"));
    var rec = ROOT.querySelector(".rec-head");
    if (rec) keep.push(placeCard(rec, "end", "songs"));
    [].forEach.call(ROOT.querySelectorAll(".rvi-sec"), function (c) {
      if (keep.indexOf(c) < 0) c.remove();
    });
  }

  function apply() {
    applySections();
    /* The opening paragraph is the anchor, NOT the panel around it. A
       desktop wraps it in .abt and a phone in .mob-sec, so keying off the
       wrapper meant the link simply never appeared on a phone — the
       function returned before it got as far as looking.

       Anchoring on .ab-lede works in both, and survives a window being
       dragged across the breakpoint: the wrapper changes underneath, the
       paragraph does not. */
    var lede = ROOT.querySelector(".ab-lede");
    if (!lede || !lede.parentElement) return;

    /* About only. Listen opens on an .ab-lede too ("Some books are better
       said than read."), so the film was landing there as well. Listen is
       the one view with the recordings bar under its opening line. */
    if (lede.parentElement.querySelector(".lr-bar")) {
      var stray = ROOT.querySelector(".rvi:not(.rvi-sec)");
      if (stray) stray.remove();
      return;
    }

    /* Idempotent, and it has to still be in the right place — the panel
       is rebuilt on every view change, and rebuilt into a different
       wrapper when the layout flips. */
    var have = ROOT.querySelector(".rvi:not(.rvi-sec)");
    if (have && have.previousElementSibling === lede) return;
    if (have) have.remove();
    lede.after(build());
  }

  /* ─────────────────────────── the player ─────────────────────────── */

  var box = null, vid = null, wait = null, waitImg = null, current = null,
      wasPlaying = false, lastFocus = null;

  /* Put the asked-for film in the one player: the full film from About,
     a section's clip from Library, Listen or Songs. */
  function load(film) {
    if (!film.src) {
      vid.hidden = true; wait.hidden = false; waitImg.src = film.poster;
      current = null;
      return false;
    }
    vid.hidden = false; wait.hidden = true;
    if (current !== film) {
      [].forEach.call(vid.querySelectorAll("track"), function (t) { t.remove(); });
      vid.poster = film.poster;
      vid.src = film.src;
      if (film.captions) {
        var tr = document.createElement("track");
        tr.kind = "captions"; tr.label = "English"; tr.srclang = "en";
        tr.src = film.captions; tr.default = true;
        vid.appendChild(tr);
      }
      current = film;
    }
    return true;
  }

  function make() {
    if (box) return;

    box = el("div", "rvp");
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "An introduction to the house of Roya");

    var scrim = el("div", "rvp-scrim");
    scrim.addEventListener("click", close);

    var stage = el("div", "rvp-stage");

    var x = el("button", "rvp-x");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    x.appendChild(svg("M6 6l12 12M18 6L6 18", "1.5"));
    x.addEventListener("click", close);

    vid = document.createElement("video");
    vid.className = "rvp-v";
    vid.setAttribute("playsinline", "");      /* iOS: ours, not its own */
    vid.setAttribute("controls", "");         /* native: scrub, volume,
                                                 captions, full screen */
    vid.setAttribute("preload", "auto");
    vid.addEventListener("ended", close);
    stage.appendChild(vid);

    /* published before the upload — say so plainly */
    wait = el("div", "rvp-wait");
    wait.hidden = true;
    waitImg = new Image();
    waitImg.alt = "";
    wait.appendChild(waitImg);
    wait.appendChild(el("p", "rvp-waitline", COPY.waiting));
    stage.appendChild(wait);

    stage.appendChild(x);
    box.appendChild(scrim);
    box.appendChild(stage);
    document.body.appendChild(box);
  }

  /* The room tone, hushed while the film talks, and put back after. */
  function hushAmbient() {
    var a = document.getElementById("ambient");
    wasPlaying = !!(a && !a.paused);
    if (wasPlaying) a.pause();
  }
  function restoreAmbient() {
    if (!wasPlaying) return;
    var a = document.getElementById("ambient");
    if (a) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
    wasPlaying = false;
  }

  /* The film opens in a window over a darkened page, not full screen.
     The player's own controls still carry a full-screen button for anyone
     who wants it — this is just not what a click does by default.

     On an iPhone the choice is not ours: iOS hands any playing video to
     its own full-screen player whatever the page asks for. playsinline
     asks it not to, and newer iOS obliges. */

  function open(film) {
    film = film && film.src !== undefined ? film : FILM;
    lastFocus = document.activeElement;
    make();
    var ready = load(film);
    box.hidden = false;
    document.documentElement.classList.add("rvp-on");
    hushAmbient();

    if (ready) {
      /* Both of these spend the click: the sound and the full screen are
         each allowed only because a person just pressed something. Start
         the film FIRST — a full-screen request made first can swallow the
         gesture on some browsers and leave the video refused and silent. */
      vid.muted = false;                 /* the link said: with sound */
      var pr = vid.play();
      if (pr && pr.catch) pr.catch(function () {
        /* Still refused. Better quiet than nothing — and the native
           controls carry an unmute button, so it is one tap back. */
        vid.muted = true;
        var q = vid.play();
        if (q && q.catch) q.catch(function () {});
      });
    }
    var x = box.querySelector(".rvp-x");
    if (x) x.focus();
    document.addEventListener("keydown", onKey, true);
  }

  function close() {
    if (!box || box.hidden) return;
    if (vid) { try { vid.pause(); vid.currentTime = 0; } catch (e) {} }
    if (document.fullscreenElement && document.exitFullscreen) {
      try { document.exitFullscreen(); } catch (e) {}
    } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
      try { document.webkitExitFullscreen(); } catch (e) {}
    }
    box.hidden = true;
    document.documentElement.classList.remove("rvp-on");
    restoreAmbient();
    document.removeEventListener("keydown", onKey, true);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === "Escape" || e.key === "Esc") { e.stopPropagation(); close(); }
  }

  /* ────────────────────── keep it in the panel ────────────────────── */

  var tick = 0;
  function schedule() {
    if (tick) return;
    tick = requestAnimationFrame(function () { tick = 0; apply(); });
  }
  apply();
  new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });

})();
