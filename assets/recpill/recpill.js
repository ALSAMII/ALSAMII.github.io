/* ══════════════ THE PLAYER AS A FLOATING PILL (phone) ══════════════
   Version 5 · last updated 2026-12-03 21:56 PST — a solid band behind the pill, so the page doesn't show around it
   Before: Version 4 · 16:12 PST — back to the one-row pill, with a small Lyrics button; still the default everywhere
   Before: Version 3 · 15:46 PST — two rows (dropped)
   Before: Version 2 · 14:07 PST — the ⌄ works on Songs too; the pill gains Next and Up next
   Before: Version 1 · 13:30 PST — new
   Served as assets/recpill/recpill.js?v=5 — keep the two numbers equal.

   Builds the pill (see recpill.css) and decides when it shows. It never
   plays anything itself: its play and ✕ press the real player bar's own
   buttons, its title and cover are copied from the bar, and its ring reads
   the bar's progress (the seek rail's aria-valuenow). Delete this file's
   two lines in index.html and the player is as it was.

   Pill:      the default on a phone, on every section, Songs included:
              one row: cover, title, Lyrics, play (in a gold progress
              ring), Next, Up next, ✕.
   Full bar:  a tap on the pill's cover or title, or Up next pressed on the
              pill; ⌄ folds it back. Also with the lyrics open, and on any
              wider screen (the pill is phone only). */
(function () {
  "use strict";
  var dock = document.getElementById("recDock");
  var theatre = document.getElementById("recTheatre");
  if (!dock) return;
  var phone = window.matchMedia("(max-width: 46rem)");
  var full = false, wasSongs = null;
  var R = 2 * Math.PI * 20;
  var I_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var I_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

  var I_NEXT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM6 5.5v13l9-6.5z"/></svg>';
  var I_Q = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h11M4 12h11M4 17h6M18 14v6M15 17h6"/></svg>';
  var pill = document.createElement("div");
  pill.className = "rpill"; pill.id = "recPill";
  pill.setAttribute("role", "button"); pill.tabIndex = 0;
  pill.setAttribute("aria-label", "Open the player");
  var I_LYR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h10M5 17h7"/></svg>';
  pill.innerHTML =
    '<img class="rpill-art" alt="" width="42" height="42">' +
    '<span class="rpill-id"><b class="rpill-ttl"></b><span class="rpill-alb"></span></span>' +
    '<button class="rpill-b rpill-lyr" type="button" aria-label="Lyrics">' + I_LYR + '</button>' +
    '<span class="rpill-ring"><svg class="rp-r" viewBox="0 0 44 44" aria-hidden="true">' +
      '<circle class="rp-track" cx="22" cy="22" r="20" fill="none" stroke-width="2.2"/>' +
      '<circle class="rp-fill" cx="22" cy="22" r="20" fill="none" stroke-width="2.2" stroke-linecap="round"' +
      ' stroke-dasharray="' + R.toFixed(2) + '" stroke-dashoffset="' + R.toFixed(2) + '"/></svg>' +
      '<button class="rpill-play" type="button" aria-label="Play">' + I_PLAY + '</button></span>' +
    '<button class="rpill-b rpill-next" type="button" aria-label="Next song">' + I_NEXT + '</button>' +
    '<button class="rpill-b rpill-q" type="button" aria-label="Up next">' + I_Q + '<b class="rpill-n" hidden></b></button>' +
    '<button class="rpill-x" type="button" aria-label="Close the player">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.appendChild(pill);
  /* the solid band the pill sits on (Version 5) */
  var band = document.createElement("div");
  band.className = "rpill-band"; band.setAttribute("aria-hidden", "true");
  document.body.insertBefore(band, pill);

  var min = document.createElement("button");
  min.className = "rp-min"; min.type = "button";
  min.setAttribute("aria-label", "Fold the player into the small bar");
  min.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var bar = dock.querySelector(".rec-dock-bar") || dock;
  bar.appendChild(min);

  function q(s) { return dock.querySelector(s); }

  function paint() {
    var art = document.getElementById("recDockArt");
    var img = pill.querySelector(".rpill-art");
    if (art && art.getAttribute("src") && img.getAttribute("src") !== art.getAttribute("src")) img.src = art.getAttribute("src");
    var t = document.getElementById("recDockTtl"), pt = pill.querySelector(".rpill-ttl");
    if (t) { pt.textContent = t.textContent; pt.className = "rpill-ttl" + (t.classList.contains("fa") ? " fa" : ""); }
    var al = document.getElementById("recThNow");
    pill.querySelector(".rpill-alb").textContent = al ? al.textContent : "";
    var sc = document.getElementById("recScrub");
    var p = sc ? Number(sc.getAttribute("aria-valuenow")) || 0 : 0;
    pill.querySelector(".rp-fill").setAttribute("stroke-dashoffset", (R * (1 - Math.min(100, Math.max(0, p)) / 100)).toFixed(2));
    var qn = document.getElementById("recQn"), pn = pill.querySelector(".rpill-n");
    pn.hidden = !qn || qn.hidden; if (qn) pn.textContent = qn.textContent;
    var pb = q(".rec-play"), playing = pb && pb.getAttribute("aria-label") === "Pause";
    var mb = pill.querySelector(".rpill-play");
    if (mb.dataset.on !== String(playing)) {
      mb.dataset.on = String(playing);
      mb.innerHTML = playing ? I_PAUSE : I_PLAY;
      mb.setAttribute("aria-label", playing ? "Pause" : "Play");
    }
  }

  function decide() {
    var songs = document.body.classList.contains("rec-on");
    /* a change of section folds the bar back into the pill */
    if (songs !== wasSongs) { full = false; wasSongs = songs; }
    var lyr = theatre && !theatre.hidden;
    var can = phone.matches && !dock.hidden && !lyr;
    document.body.classList.toggle("rp-on", can && !full);
    document.body.classList.toggle("rp-full", can && full);
    if (can && !full) paint();
  }
  var tick = 0;
  function schedule() { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; decide(); }); }

  function open() { full = true; decide(); }
  pill.addEventListener("click", function (e) {
    if (e.target.closest(".rpill-play")) { var b = q(".rec-play"); if (b) b.click(); return; }
    if (e.target.closest(".rpill-lyr")) { var l = q('[data-act="lyr"]'); if (l) l.click(); return; }
    if (e.target.closest(".rpill-next")) { var n = q('[data-act="skip"]'); if (n) n.click(); return; }
    if (e.target.closest(".rpill-x")) { var x = q('[data-act="dockclose"]'); if (x) x.click(); return; }
    if (e.target.closest(".rpill-q")) {
      /* Up next lives above the full bar: open the bar, then the list */
      open();
      var qb = q('[data-act="queue"]');
      if (qb && qb.getAttribute("aria-expanded") !== "true") qb.click();
      return;
    }
    open();   /* anywhere else on the pill: the full bar */
  });
  pill.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target === pill) { e.preventDefault(); open(); }
  });
  min.addEventListener("click", function (e) {
    e.stopPropagation();
    var qb = q('[data-act="queue"]');
    if (qb && qb.getAttribute("aria-expanded") === "true") qb.click();   /* shut Up next with the bar */
    full = false; decide();
  });

  var mo = new MutationObserver(schedule);
  mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  mo.observe(dock, { attributes: true, attributeFilter: ["hidden"] });
  if (theatre) mo.observe(theatre, { attributes: true, attributeFilter: ["hidden"] });
  var watch = new MutationObserver(function () { if (document.body.classList.contains("rp-on")) paint(); });
  watch.observe(dock, { subtree: true, attributes: true, attributeFilter: ["aria-valuenow", "aria-label", "src", "hidden"], childList: true, characterData: true });
  if (phone.addEventListener) phone.addEventListener("change", schedule); else if (phone.addListener) phone.addListener(schedule);
  decide();
})();
