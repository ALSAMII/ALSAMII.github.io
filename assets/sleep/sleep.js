/* ══════════════ SLEEP TIMER FOR THE NARRATION ══════════════
   Version 2 · last updated 2026-12-23 06:34 PST — playback speed (0.8× to 2×) beside the sleep timer, remembered on this device
   Before: Version 1 · 2026-12-23 05:46 PST — new: a sleep timer (10, 20, 30 minutes) on the reader's narration bar; the type-size − and + buttons removed
   Served as assets/sleep/sleep.js?v=2 — keep the two numbers equal.

   SPEED. A second button, left of the moon, shows the current speed (1×).
   Tapping it opens the same kind of menu: 0.8×, 1×, 1.25×, 1.5×, 1.75×, 2×.
   The choice is kept on this device (localStorage "readerSpeed") and applied
   to every narration, so a listener who likes 1.25× gets it each time. The
   voice keeps its pitch at any speed (the browser does this by default).

   WHAT. A moon button at the right end of the narration bar (#readerAudioBar).
   Tapping it opens a small menu: Off, 10 min, 20 min, 30 min. While a timer
   is set, the minutes left show beside the moon. The timer only counts while
   the narration is actually playing, so pausing for a phone call doesn't use
   it up. When it runs out the voice fades over a few seconds and pauses;
   pressing play carries on from there, with the timer off.

   ALSO. The type-size buttons (#readerSmaller, #readerBigger) are taken out
   of the bar, and anyone who had changed the size is put back on the
   standard one (step 1 of script.js's STEPS), so nobody is left stuck at a
   size they can no longer change.

   Nothing here touches script.js: it listens to the same <audio> element
   (#readerAudioEl) the reader already drives. */
(function () {
  "use strict";

  var CHOICES = [10, 20, 30];          /* minutes on offer */
  var FADE_MS = 6000;                  /* how long the voice takes to fade out */

  function start() {
    /* ── 1. the type-size buttons go, and the size goes back to standard ── */
    ["readerSmaller", "readerBigger"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.remove();
    });
    try {
      if (localStorage.getItem("readerSize") !== null &&
          localStorage.getItem("readerSize") !== "1") {
        localStorage.setItem("readerSize", "1");
      }
    } catch (e) { /* private mode: nothing was saved anyway */ }

    /* ── 2. the sleep timer ── */
    var bar   = document.getElementById("readerAudioBar");
    var audio = document.getElementById("readerAudioEl");
    if (!bar || !audio) return;

    var wrap = document.createElement("div");
    wrap.className = "slp-wrap";
    wrap.innerHTML =
      '<button class="reader-btn slp-btn" type="button" aria-haspopup="true" aria-expanded="false"' +
      ' aria-label="Sleep timer" title="Sleep timer">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"' +
        ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
        '<span class="slp-left" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="slp-menu" role="menu" hidden>' +
        '<p class="slp-head caps">Sleep timer</p>' +
        '<button type="button" role="menuitemradio" data-min="0">Off</button>' +
        CHOICES.map(function (m) {
          return '<button type="button" role="menuitemradio" data-min="' + m + '">' + m + ' min</button>';
        }).join("") +
      '</div>';
    bar.appendChild(wrap);

    var btn  = wrap.querySelector(".slp-btn");
    var left = wrap.querySelector(".slp-left");
    var menu = wrap.querySelector(".slp-menu");

    var remaining = 0;      /* ms of playing time left; 0 = no timer */
    var lastTick  = 0;
    var ticker    = null;
    var fading    = null;

    function fmt(ms) {
      var s = Math.ceil(ms / 1000);
      var m = Math.floor(s / 60);
      s = s % 60;
      return m + ":" + (s < 10 ? "0" : "") + s;
    }

    function paint() {
      var on = remaining > 0;
      btn.classList.toggle("is-on", on);
      left.textContent = on ? fmt(remaining) : "";
      btn.setAttribute("aria-label", on ? "Sleep timer, " + Math.ceil(remaining / 60000) + " minutes left" : "Sleep timer");
      var chosen = wrap.dataset.min || "0";
      menu.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-checked", String(b.dataset.min === (on ? chosen : "0")));
      });
    }

    function stopTicking() {
      if (ticker) { clearInterval(ticker); ticker = null; }
    }

    function tick() {
      var now = Date.now();
      remaining -= now - lastTick;
      lastTick = now;
      if (remaining <= 0) { remaining = 0; stopTicking(); fadeAndPause(); }
      paint();
    }

    function startTicking() {
      if (ticker || remaining <= 0 || audio.paused) return;
      lastTick = Date.now();
      ticker = setInterval(tick, 1000);
    }

    function cancelFade() {
      if (fading) { clearInterval(fading); fading = null; audio.volume = 1; }
    }

    function fadeAndPause() {
      cancelFade();
      var t0 = Date.now();
      fading = setInterval(function () {
        var k = (Date.now() - t0) / FADE_MS;
        if (k >= 1) {
          clearInterval(fading); fading = null;
          audio.pause();
          audio.volume = 1;
          return;
        }
        audio.volume = Math.max(0, 1 - k);
      }, 100);
    }

    function setTimer(min) {
      cancelFade();
      stopTicking();
      wrap.dataset.min = String(min);
      remaining = min * 60000;
      paint();
      startTicking();
    }

    /* Focus moves into the menu and back only for keyboard users (a mouse or
       finger click reports detail > 0); otherwise the button would be left
       wearing a focus ring after every tap. */
    function openMenu(open, byKey) {
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open && byKey) {
        var cur = menu.querySelector('[aria-checked="true"]') || menu.querySelector("button");
        cur.focus();
      }
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      openMenu(menu.hidden, e.detail === 0);
    });
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-min]");
      if (!b) return;
      e.stopPropagation();
      setTimer(Number(b.dataset.min));
      openMenu(false);
      if (e.detail === 0) btn.focus();
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && !wrap.contains(e.target)) openMenu(false);
    });
    /* Escape closes the menu only; the reader's own Escape (close the book)
       must not fire at the same time, hence the capture and stop. */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        e.stopPropagation();
        openMenu(false);
        btn.focus();
      }
    }, true);

    /* Counts only while the voice is playing. */
    audio.addEventListener("play", function () {
      cancelFade();             /* play pressed during the fade: keep going, at full volume */
      startTicking();
    });
    audio.addEventListener("pause", function () {
      if (ticker) tick();       /* bank the last part-second */
      stopTicking();
    });
    /* A different book (or the book closed) clears the timer. */
    audio.addEventListener("emptied", function () {
      cancelFade();
      stopTicking();
      remaining = 0;
      paint();
      openMenu(false);
    });

    paint();

    /* ── 3. playback speed ── */
    var SPEEDS = [0.8, 1, 1.25, 1.5, 1.75, 2];
    function savedSpeed() {
      try {
        var v = Number(localStorage.getItem("readerSpeed"));
        return SPEEDS.indexOf(v) >= 0 ? v : 1;
      } catch (e) { return 1; }
    }
    function label(v) { return String(v) + "\u00d7"; }

    var sw = document.createElement("div");
    sw.className = "slp-wrap spd-wrap";
    sw.innerHTML =
      '<button class="reader-btn spd-btn" type="button" aria-haspopup="true" aria-expanded="false"></button>' +
      '<div class="slp-menu" role="menu" hidden>' +
        '<p class="slp-head caps">Speed</p>' +
        SPEEDS.map(function (v) {
          return '<button type="button" role="menuitemradio" data-speed="' + v + '">' + label(v) + '</button>';
        }).join("") +
      '</div>';
    bar.insertBefore(sw, wrap);

    var sBtn  = sw.querySelector(".spd-btn");
    var sMenu = sw.querySelector(".slp-menu");
    var speed = savedSpeed();

    function applySpeed() {
      audio.defaultPlaybackRate = speed;
      if (audio.playbackRate !== speed) audio.playbackRate = speed;
      sBtn.textContent = label(speed);
      sBtn.classList.toggle("is-on", speed !== 1);
      sBtn.setAttribute("aria-label", "Playback speed, " + label(speed));
      sBtn.title = "Playback speed";
      sMenu.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-checked", String(Number(b.dataset.speed) === speed));
      });
    }
    function openSpeed(open, byKey) {
      sMenu.hidden = !open;
      sBtn.setAttribute("aria-expanded", String(open));
      if (open) openMenu(false);
      if (open && byKey) (sMenu.querySelector('[aria-checked="true"]') || sMenu.querySelector("button")).focus();
    }
    sBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      openSpeed(sMenu.hidden, e.detail === 0);
    });
    btn.addEventListener("click", function () { openSpeed(false); });
    sMenu.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-speed]");
      if (!b) return;
      e.stopPropagation();
      speed = Number(b.dataset.speed);
      try { localStorage.setItem("readerSpeed", String(speed)); } catch (x) {}
      applySpeed();
      openSpeed(false);
      if (e.detail === 0) sBtn.focus();
    });
    document.addEventListener("click", function (e) {
      if (!sMenu.hidden && !sw.contains(e.target)) openSpeed(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !sMenu.hidden) {
        e.stopPropagation();
        openSpeed(false);
        sBtn.focus();
      }
    }, true);
    /* A new recording resets the rate to the default; put the choice back. */
    ["loadedmetadata", "play"].forEach(function (ev) { audio.addEventListener(ev, applySpeed); });
    applySpeed();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
