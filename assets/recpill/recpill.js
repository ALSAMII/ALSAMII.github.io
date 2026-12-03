/* ══════════════ THE PLAYER AS A FLOATING PILL (phone) ══════════════
   Version 1 · last updated 2026-12-03 13:30 PST — new
   Served as assets/recpill/recpill.js?v=1 — keep the two numbers equal.

   Builds the pill (see recpill.css) and decides when it shows. It never
   plays anything itself: its play and ✕ press the real player bar's own
   buttons, its title and cover are copied from the bar, and its ring reads
   the bar's progress (the seek rail's aria-valuenow). Delete this file's
   two lines in index.html and the player is as it was.

   Pill:      phone width, a song in the bar, away from Songs, lyrics shut,
              and the reader hasn't opened the full bar.
   Full bar:  on Songs (so choosing a song always shows it), with the
              lyrics open, after a tap on the pill (folded back with ⌄),
              and on any wider screen. */
(function () {
  "use strict";
  var dock = document.getElementById("recDock");
  var theatre = document.getElementById("recTheatre");
  if (!dock) return;
  var phone = window.matchMedia("(max-width: 46rem)");
  var expanded = false, wasSongs = null;
  var R = 2 * Math.PI * 20;
  var I_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var I_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

  var pill = document.createElement("div");
  pill.className = "rpill"; pill.id = "recPill";
  pill.setAttribute("role", "button"); pill.tabIndex = 0;
  pill.setAttribute("aria-label", "Open the player");
  pill.innerHTML =
    '<img class="rpill-art" alt="" width="42" height="42">' +
    '<span class="rpill-id"><b class="rpill-ttl"></b><span class="rpill-alb"></span></span>' +
    '<span class="rpill-ring"><svg class="rp-r" viewBox="0 0 44 44" aria-hidden="true">' +
      '<circle class="rp-track" cx="22" cy="22" r="20" fill="none" stroke-width="2.2"/>' +
      '<circle class="rp-fill" cx="22" cy="22" r="20" fill="none" stroke-width="2.2" stroke-linecap="round"' +
      ' stroke-dasharray="' + R.toFixed(2) + '" stroke-dashoffset="' + R.toFixed(2) + '"/></svg>' +
      '<button class="rpill-play" type="button" aria-label="Play">' + I_PLAY + '</button></span>' +
    '<button class="rpill-x" type="button" aria-label="Close the player">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.appendChild(pill);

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
    if (songs !== wasSongs) { expanded = false; wasSongs = songs; }
    var lyr = theatre && !theatre.hidden;
    var away = phone.matches && !dock.hidden && !songs && !lyr;
    document.body.classList.toggle("rp-on", away && !expanded);
    document.body.classList.toggle("rp-full", away && expanded);
    if (away && !expanded) paint();
  }

  var tick = 0;
  function schedule() { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; decide(); }); }

  pill.addEventListener("click", function (e) {
    if (e.target.closest(".rpill-play")) { var b = q(".rec-play"); if (b) b.click(); return; }
    if (e.target.closest(".rpill-x")) { var x = q('[data-act="dockclose"]'); if (x) x.click(); return; }
    expanded = true; decide();
  });
  pill.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target === pill) { e.preventDefault(); expanded = true; decide(); }
  });
  min.addEventListener("click", function (e) { e.stopPropagation(); expanded = false; decide(); });

  var mo = new MutationObserver(schedule);
  mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  mo.observe(dock, { attributes: true, attributeFilter: ["hidden"] });
  if (theatre) mo.observe(theatre, { attributes: true, attributeFilter: ["hidden"] });
  var watch = new MutationObserver(function () { if (document.body.classList.contains("rp-on")) paint(); });
  watch.observe(dock, { subtree: true, attributes: true, attributeFilter: ["aria-valuenow", "aria-label", "src"], childList: true, characterData: true });
  if (phone.addEventListener) phone.addEventListener("change", schedule); else if (phone.addListener) phone.addListener(schedule);
  decide();
})();
