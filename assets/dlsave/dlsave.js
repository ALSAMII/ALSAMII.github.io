/* ══════════════ NARRATION DOWNLOADS THAT SAVE ══════════════
   Version 1 · last updated 2026-12-11 18:00 PST — new: every "Download the audio" saves the file, whatever headers the bucket sends
   Served as assets/dlsave/dlsave.js?v=1 — keep the two numbers equal.

   WHY. A link to a file on another site (the recordings are on Backblaze)
   ignores its own "download" attribute: whether a tap SAVES the file or
   PLAYS it in a bare tab was decided by the Content-Disposition header the
   bucket sends, and that header is only set if the file is uploaded with
   upload-audio.sh. A file uploaded through the Backblaze website plays
   instead of saving. It happened to Nos. 107, 108, 113, 4, 106, 117, 119
   and 126.

   WHAT THIS DOES. It catches a click on any link to a narration in the
   roya-audio bucket (the bucket root, NN.mp3 or NN-v2.mp3; songs/ has its
   own download already), fetches the file itself and hands it to the
   browser as a save, named "Chew Z - <title> (No. NN).mp3". The bucket
   already allows chewzfiction.com to fetch from it (the CORS rule used by
   the adult books' reader text and the song downloads). While it fetches,
   a small note shows the progress. If the fetch fails for any reason, the
   link opens the file as it always did, so nothing is lost.

   So the upload no longer has to set the header. Uploading through the
   Backblaze website is fine. (upload-audio.sh still works and is still the
   better upload; it just stops being the only thing between a reader and
   a working Download.)

   Delete this file's line in index.html and the links behave as before. */
(function () {
  "use strict";
  var RX = /^https:\/\/f005\.backblazeb2\.com\/file\/roya-audio\/([^\/?#]+\.mp3)(?:[?#].*)?$/i;
  var busy = {};

  function bookFor(url) {
    if (typeof STORIES === "undefined") return null;
    var u = url.split("?")[0];
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].audio && STORIES[i].audio.split("?")[0] === u) return STORIES[i];
    return null;
  }
  function nameFor(url, file) {
    var s = bookFor(url);
    if (!s) return file;
    var t = String(s.title).replace(/[\\\/:*?"<>|]/g, "").trim();
    return "Chew Z - " + t + " (No. " + s.num + ").mp3";
  }

  var note = null;
  function show(msg) {
    if (!note) {
      note = document.createElement("div");
      note.setAttribute("role", "status");
      note.style.cssText = "position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);" +
        "z-index:2147483001;padding:10px 16px;border-radius:999px;background:rgba(20,16,12,.92);color:#efe6d6;" +
        "font:600 13px/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.02em;box-shadow:0 8px 24px rgba(0,0,0,.4);pointer-events:none";
      document.body.appendChild(note);
    }
    note.textContent = msg; note.style.display = "block";
  }
  function hide(ms) { setTimeout(function () { if (note) note.style.display = "none"; }, ms || 0); }

  function save(url, file) {
    if (busy[url]) return; busy[url] = true;
    var name = nameFor(url, file);
    show("Preparing the download…");
    fetch(url, { mode: "cors" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      var total = +r.headers.get("content-length") || 0;
      if (!r.body || !r.body.getReader || !total) return r.blob();
      var reader = r.body.getReader(), got = 0, parts = [], last = -1;
      function pump() {
        return reader.read().then(function (x) {
          if (x.done) return new Blob(parts, { type: "audio/mpeg" });
          parts.push(x.value); got += x.value.length;
          var p = Math.floor(got * 100 / total);
          if (p !== last) { last = p; show("Preparing the download… " + p + "%"); }
          return pump();
        });
      }
      return pump();
    }).then(function (blob) {
      var u = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = u; a.download = name; a.style.display = "none";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      show("Saved: " + name); hide(3500);
    }).catch(function () {
      hide(0); window.open(url, "_blank", "noopener");
    }).then(function () { busy[url] = false; });
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var m = RX.exec(a.href);
    if (!m) return;
    e.preventDefault();       /* the page's own handlers still run (the Listen panel closes as before) */
    save(a.href, decodeURIComponent(m[1]));
  }, true);
})();
