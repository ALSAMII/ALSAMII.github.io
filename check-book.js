// Version 7 · last updated 2026-12-31 07:22 PST — the standing 3D thumb (covers/thumb/NN.webp) is required, not a warning: the Listening Room's cover row shows it with no fallback
// Before: Version 6 · last updated 2026-12-27 13:13 PST — the back room: every book must be in back-room/vault.json, complete and matching stories.js
// Before: Version 5 · last updated 2026-12-11 10:40 PST — adult books (adult: true): the reader text and read-along are checked on Backblaze, and must NOT be in the repo
// Before: Version 4 · 2026-11-17 06:50 PST
/*
   CHECKS THAT A BOOK IS ACTUALLY FINISHED — every file on disk, every
   generated page rebuilt, every field filled.

       node check-book.js 105      # one book
       node check-book.js          # every book in stories.js
       node check-book.js --offline   # skip asking Backblaze (steps 6, 7 and 8)

   Run it as the last step of ADDING-A-BOOK.md, before committing, and
   again after the Pages build if you want to be sure.

   Why this exists. Adding a book is six steps across three scripts, and
   every one of them fails silently. A forgotten `node build-share-pages.js`
   does not error — it simply leaves share/<slug>.html absent, and nothing
   on the site links to that file, so the shelf, the Library and the reader
   all look perfect while every Share button for that book hands out a 404.
   No. 105 shipped that way: stories.js was uploaded, the two generators
   were not run, and the fault only surfaced when a link was pasted into a
   message. Everything below is a thing that has actually gone wrong once.

   Exit code is 1 if any CHECK fails, so it can gate a commit. WARN never
   fails the run.
*/

const fs = require("fs");
const path = require("path");

const src = fs.readFileSync("stories.js", "utf8");
const { STORIES, GLOSSARY } = new Function(src + "; return { STORIES, GLOSSARY };")();

const pad = (n) => String(n).padStart(2, "0");
const slugFor = (s) =>
  pad(s.num) + "-" +
  s.title.toLowerCase().replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const WORDS = ["zero","one","two","three","four","five","six","seven","eight","nine",
  "ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen",
  "eighteen","nineteen"];
const TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function spell(n) {                       // 105 -> "one hundred and five"
  if (n < 20) return WORDS[n];
  if (n < 100) return TENS[Math.floor(n/10)] + (n%10 ? "-" + WORDS[n%10] : "");
  const h = WORDS[Math.floor(n/100)] + " hundred";
  return n%100 ? h + " and " + spell(n%100) : h;
}

/* The site's own arithmetic, copied from readingTime() in script.js. If
   that ever changes, change it here too — a check that computes the time
   a different way is worse than no check, because it fails on books that
   are fine. */
function readingTime(words) {
  if (!words) return "";
  let n = parseInt(String(words).replace(/[^0-9]/g, ""), 10);
  if (!n) return "";
  if (/page/i.test(words)) n *= 275;
  const mins = Math.round(n / 200);
  if (mins < 60) return mins + " min read";
  const r = Math.round((mins / 60) * 2) / 2;
  return (r % 1 ? r.toFixed(1) : r) + (r === 1 ? " hour read" : " hours read");
}

let failures = 0, warnings = 0;
function check(ok, msg)  { if (!ok) { failures++; console.log("  ✗ FAIL  " + msg); }
                           else      { console.log("  ✓ " + msg); } }
function warn(ok, msg)   { if (!ok) { warnings++; console.log("  ! WARN  " + msg); }
                           else      { console.log("  ✓ " + msg); } }
const exists = (p) => fs.existsSync(p);
const sizeKB = (p) => Math.round(fs.statSync(p).size / 1024);

function readWords(n) {
  const f = `read/${pad(n)}.json`;
  if (!exists(f)) return null;
  const blocks = JSON.parse(fs.readFileSync(f, "utf8")).blocks || [];
  const text = blocks.map(b => typeof b.h === "string" ? b.h : "").join(" ");
  return (text.replace(/<[^>]+>/g, " ").match(/[A-Za-z’'\-]+/g) || []).length;
}

/* The back room (BIBLE.md). A book is not published until the Roya Bible's
   reader edition carries it: the vault is rebuilt from the private master
   and back-room/vault.json goes up with the book. Nothing on the site breaks
   when this is skipped — the back room simply stops at the book before — so
   it is checked here. While the room is open the vault's own entries are
   read. Once a phrase is set the entries are encrypted, and the check reads
   the plain index build_reader.py (v4 on) writes beside them: numbers,
   titles and which fields are empty, nothing that is not already public. */
const BIBLE_REQUIRED = ["hook", "setting", "titleMeaning", "seed", "theme", "plot",
  "characters", "ending", "moral", "synopsis", "door", "room", "key", "words", "cov_front"];
const VAULT = (() => {
  const f = "back-room/vault.json";
  if (!exists(f)) return { err: `${f} is missing` };
  let v; try { v = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return { err: `${f} does not parse` }; }
  const m = new Map();
  if (v.open && v.data && Array.isArray(v.data.books)) {
    for (const b of v.data.books) m.set(b.num, { t: b.title, d: b.door, r: b.room, k: b.key, w: b.words,
      miss: BIBLE_REQUIRED.filter(x => !b[x]) });
  } else if (Array.isArray(v.index)) {
    for (const b of v.index) m.set(b.n, { t: b.t, d: b.d, r: b.r, k: b.k, w: b.w, miss: b.m || [] });
  } else return { err: `${f} is locked and carries no index — rebuild it with tools/bible/build_reader.py v4 or later` };
  return { m };
})();

function checkBackRoom(s) {
  const n = s.num;
  if (VAULT.err) { check(false, `back room: ${VAULT.err}`); return; }
  const b = VAULT.m.get(n);
  check(!!b, b ? `back room: No. ${n} is in back-room/vault.json`
               : `back room: No. ${n} is not in back-room/vault.json — add it to the Bible's ` +
                 `master and rebuild the vault (BIBLE.md, "When a new book is published")`);
  if (!b) return;
  check(b.miss.length === 0, `back room: the entry is complete` +
        (b.miss.length ? ` — empty: ${b.miss.join(", ")}` : ""));
  const nm = (x) => String(x || "").split("—")[0].trim();
  const diff = [["title", s.title, b.t], ["door", s.door, b.d], ["room", nm(s.room), b.r],
                ["key", nm(s.key), b.k], ["words", s.words, b.w]].filter(([, a, c]) => a !== c);
  check(diff.length === 0, `back room: title, door, room, key and words match stories.js` +
        (diff.length ? ` — differs: ${diff.map(([f, a, c]) => `${f} "${c}" (site: "${a}")`).join("; ")}. ` +
         `Correct the master and rebuild the vault` : ""));
}

function checkBook(s) {
  const n = s.num, p = pad(n), slug = slugFor(s);
  console.log(`\n── No. ${n} · ${s.title}`);

  /* 1. the files on disk */
  /* The PDF is published on Backblaze, not in the repo (since 2026-11-11):
     step 7 asks the bucket for it. A copy in the working folder is still
     what build-reader.py and the flat cover are made from, but a fresh
     clone of the repo will not have one, so its absence only warns. */
  warn (exists(`pdfs/${p}.pdf`),
        `pdfs/${p}.pdf — the working copy build-reader.py reads (not published; ` +
        `the reader gets roya-audio/pdfs/${p}.pdf on Backblaze)`);
  check(exists(`covers/${p}.jpg`),         `covers/${p}.jpg`);
  warn (exists(`covers/${p}.webp`),        `covers/${p}.webp`);
  /* The flat front. It is never a file anybody has to go and find: page 1
     of the book's own PDF IS this artwork, at 1024 x 1536 or better, in
     every book on the shelf bar one. No. 109 shipped without it and spent
     a round trip being asked for, so the way to make it is in the message
     rather than in a document somebody would have to already know to
     read. */
  check(exists(`library/covers/${p}.webp`),
        `library/covers/${p}.webp — 560x840 flat front. Page 1 of the book's PDF ` +
        `is this picture: extract it and resize.`);
  /* An adult book's reader text is the whole book, so it lives on Backblaze
     (roya-audio/read/), never in this repo — see assets/bookmeta/bookmeta.js.
     Step 8 asks the bucket for it. Here, its presence in the repo is the fault. */
  if (s.adult) {
    check(!exists(`read/${p}.json`) && !exists(`read/${p}.sync.json`),
          `adult book: no read/${p}.json or read/${p}.sync.json in the repo (they belong on Backblaze, roya-audio/read/)`);
  } else {
    check(exists(`read/${p}.json`),          `read/${p}.json`);
  }

  /* The pair render is optional, but the two files go together: the shelf
     asks for the .jpg and falls back quietly, while the Library asks for
     the .webp and has NO fallback — a missing .webp is a broken image on
     the page, not a graceful degrade. So having one without the other is
     always a mistake. */
  /* No script makes the thumbnail, so it was forgotten for Nos. 120 and 121
     until a phone showed the 404s. The shelf falls back to covers/NN.jpg,
     but since 2026-12-31 the Listening Room's row of small covers shows the
     thumb with NO fallback (lrstage.js v9), so it is required. */
  check(exists(`covers/thumb/${p}.webp`),
        `covers/thumb/${p}.webp — 360x540, the standing 3D front, made by hand from covers/${p}.jpg; ` +
        `the shelf rows ask for it first, and the Listening Room's cover row shows it with no fallback`);
  const pj = exists(`covers/pairs/${p}.jpg`), pw = exists(`covers/pairs/${p}.webp`);
  if (pj || pw) {
    check(pj, `covers/pairs/${p}.jpg — the shelf asks for this one`);
    warn (pw, `covers/pairs/${p}.webp — the Library asks for this first; without it ` +
              `every zoom of this book spends a 404 before the fallback chain in ` +
              `roya-library.js serves the .jpg. Costs a request, breaks nothing.`);
  } else {
    warn(false, `no pair render — the zoom falls back to the flat cover`);
  }

  /* 2. the generated pages. These are what fails silently. */
  check(exists(`share/${slug}.html`),
        `share/${slug}.html — the Share button's target`);
  if (exists(`share/${slug}.html`)) {
    const h = fs.readFileSync(`share/${slug}.html`, "utf8");
    const og = (h.match(/og:image"\s+content="([^"]+)"/) || [])[1];
    const local = og && og.replace(/^https?:\/\/[^/]+\//, "");
    check(!!local && exists(local), `its og:image points at a file that exists (${local || "none"})`);
  }
  const feed = exists("feed.xml") ? fs.readFileSync("feed.xml", "utf8") : "";
  const map  = exists("sitemap.xml") ? fs.readFileSync("sitemap.xml", "utf8") : "";
  check(feed.includes(slug) || feed.includes(s.title), `feed.xml carries it — rerun build-feeds.js`);
  check(map.includes(slug),  `sitemap.xml carries it — rerun build-feeds.js`);

  /* 3. the entry itself */
  for (const f of ["title", "words", "hook", "door", "room", "key", "synopsis"])
    check(!!s[f], `stories.js has ${f}`);
  check(Array.isArray(s.notes) && s.notes.length === 3 &&
        s.notes.every(x => x >= 1 && x <= 3), `notes is three dials, each 1–3`);
  check(!!(GLOSSARY && GLOSSARY.doors && GLOSSARY.doors[s.door]),
        `door "${s.door}" is one of the four in GLOSSARY`);
  for (const f of ["room", "key"])
    check(/—/.test(String(s[f] || "")), `${f} is written "Name — what it is"`);

  /* 3a. the back room */
  checkBackRoom(s);

  /* 3b. the narration address. The mp3s left this repository on 2026-10-06
     and live on Backblaze B2, so every audio field is a whole address. A
     relative path is the signature of a stories.js edited from a copy that
     predates the move: it overwrites the addresses with assets/audio/NN.mp3,
     those files are gone, and every narration stops playing with no error in
     the console, nothing broken on the page and nothing in any build output.
     It took a reader to notice. This check is the whole reason that cannot
     happen twice. */
  if (s.audio) {
    check(/^https?:\/\//.test(s.audio),
          `audio is a whole address, not a repo path (${s.audio})`);
    warn(/f005\.backblazeb2\.com\/file\/roya-audio\//.test(s.audio),
         `audio points at the roya-audio bucket`);
  }

  /* 4. the reading time, against the book's own text. The stored count is
     rounded to the nearest hundred by hand, so it will never match exactly;
     what matters is that it does not round to a DIFFERENT displayed time
     than the real text would. That is the error that put a series' six
     hours on a two-hour book. */
  const actual = s.adult ? null : readWords(n);   /* adult: step 8 */
  if (actual) {
    const stored = parseInt(String(s.words).replace(/[^0-9]/g, ""), 10);
    const drift = Math.abs(stored - actual) / actual;
    warn(drift < 0.05,
         `stored ${stored.toLocaleString()} words vs ${actual.toLocaleString()} in read/${p}.json ` +
         `(${(drift*100).toFixed(1)}% out)`);
    check(readingTime(s.words) === readingTime(actual + " words"),
          `reading time is the book's own: "${readingTime(s.words)}"`);
  }

  /* 5. the reading text itself. build-reader.py takes the title from
     stories.js, so a reading file built BEFORE the book's entry existed opens
     on the imprint line with no title — which is what happened to No. 105.
     A warning rather than a failure, because 73 older books are also missing
     it for an unrelated reason: they were built before tidy() learned to keep
     the title page at all, and rebuilding them would add it. For a book you
     are adding today, treat it as a failure and rerun build-reader.py. */
  if (exists(`read/${p}.json`)) {
    const blocks = JSON.parse(fs.readFileSync(`read/${p}.json`, "utf8")).blocks || [];
    const heads = blocks.filter(b => b.t === "h").map(b => String(b.h).replace(/<[^>]+>/g, ""));
    const want = s.title.toUpperCase().replace(/[^A-Z0-9]/g, "");
    warn(heads.some(h => h.toUpperCase().replace(/[^A-Z0-9]/g, "") === want),
         `read/${p}.json opens on the book's title — if this is a new book, ` +
         `rerun build-reader.py AFTER adding it to stories.js`);
  }
}

/* 6. what the audio host actually sends. The address being right is not
   enough. "Download the recording" is a cross-origin link, and browsers
   ignore a cross-origin link's download attribute — whether a tap SAVES the
   file or PLAYS it in a bare tab is decided entirely by the
   Content-Disposition header the host sends with it. On B2 that is set when
   the file is uploaded, and the B2 website has no way to set it. Nos. 107,
   108 and 113 went up through the website on 2026-10-14 and played instead
   of downloading until a reader-side test caught it on 2026-11-03. This asks
   the bucket itself, so a file uploaded without it fails here, before
   anyone taps it.

   Needs the network. In a Codespace or on your own machine it works; from a
   sandbox that blocks Backblaze it reports WARN "could not reach" rather
   than failing, so the rest of the run still counts. */
async function checkAudioHost(books) {
  const withAudio = books.filter(s => /^https?:\/\//.test(String(s.audio || "")));
  if (!withAudio.length) return;
  console.log(`\n── what the audio host sends (${withAudio.length} recording(s))`);
  if (typeof fetch !== "function") {
    warn(false, `this Node has no fetch() — use Node 18 or later to check the host`);
    return;
  }
  for (const s of withAudio) {
    let r;
    try { r = await fetch(s.audio, { method: "HEAD", redirect: "follow" }); }
    catch (e) { warn(false, `No. ${s.num}: could not reach ${s.audio} (${e.message}) — run this in a Codespace`); continue; }
    const fromB2 = [...r.headers.keys()].some(k => k.startsWith("x-bz-"));
    if (!fromB2 && r.status !== 200) {
      warn(false, `No. ${s.num}: could not reach the bucket from here (HTTP ${r.status}) — run this in a Codespace`);
      continue;
    }
    const ct = r.headers.get("content-type") || "";
    const cd = r.headers.get("content-disposition") || "";
    check(r.status === 200, `No. ${s.num}: the recording is there (HTTP ${r.status})`);
    check(/^audio\/mpeg/i.test(ct), `No. ${s.num}: sent as audio/mpeg (${ct || "none"})`);
    check(/^attachment/i.test(cd),
          `No. ${s.num}: Download SAVES the file — Content-Disposition: ${cd || "MISSING. It will play in the browser instead. Fix: bash upload-audio.sh --fix " + s.num}`);
  }
}

/* 7. the PDF on Backblaze. Every PDF button builds its address from
   assets/pdfs/pdfs.js, so a book whose PDF was never uploaded to the bucket
   — or uploaded to the wrong folder — shows a working button that opens an
   error page. This asks the bucket for each book's PDF as a reader would.
   Same network caveat as step 6. */
async function checkPdfHost(books) {
  const cfg = exists("assets/pdfs/pdfs.js") ? fs.readFileSync("assets/pdfs/pdfs.js", "utf8") : "";
  const m = /var BASE = "([^"]+)"/.exec(cfg);
  console.log(`\n── the PDFs on Backblaze (${books.length} book(s))`);
  check(!!m, `assets/pdfs/pdfs.js gives the PDF address (BASE)`);
  if (!m) return;
  if (typeof fetch !== "function") {
    warn(false, `this Node has no fetch() — use Node 18 or later to check the host`);
    return;
  }
  for (const s of books) {
    const url = m[1] + pad(s.num) + ".pdf";
    let r;
    try { r = await fetch(url, { method: "HEAD", redirect: "follow" }); }
    catch (e) { warn(false, `No. ${s.num}: could not reach ${url} (${e.message}) — run this in a Codespace`); continue; }
    const fromB2 = [...r.headers.keys()].some(k => k.startsWith("x-bz-"));
    if (!fromB2 && r.status !== 200) {
      warn(false, `No. ${s.num}: could not reach the bucket from here (HTTP ${r.status}) — run this in a Codespace`);
      continue;
    }
    const ct = r.headers.get("content-type") || "";
    check(r.status === 200,
          `No. ${s.num}: the PDF is on Backblaze (HTTP ${r.status}) — upload it as roya-audio/pdfs/${pad(s.num)}.pdf`);
    check(/^application\/pdf/i.test(ct), `No. ${s.num}: sent as application/pdf (${ct || "none"})`);
  }
}


/* 8. an adult book's reader files on Backblaze. assets/bookmeta/bookmeta.js
   sends the reader's requests for read/NN.json and read/NN.sync.json to
   READ_BASE for every book marked adult: true. So the checks that steps 1, 4
   and 5 make on a local file are made here on the bucket's copy: it is
   there, it is JSON, its reading time is the book's own, and a narrated book
   has its read-along beside it. Same network caveat as steps 6 and 7. */
function wordsOf(json) {
  const blocks = json.blocks || [];
  const text = blocks.map(b => typeof b.h === "string" ? b.h : "").join(" ");
  return (text.replace(/<[^>]+>/g, " ").match(/[A-Za-z’'\-]+/g) || []).length;
}
async function checkAdultReadHost(books) {
  const adult = books.filter(s => s.adult);
  if (!adult.length) return;
  const bm = exists("assets/bookmeta/bookmeta.js") ? fs.readFileSync("assets/bookmeta/bookmeta.js", "utf8") : "";
  const m = /var READ_BASE = "([^"]+)"/.exec(bm), v = /var READ_V = "([^"]+)"/.exec(bm);
  console.log(`\n── adult books: the reader files on Backblaze (${adult.length} book(s))`);
  check(!!m, `assets/bookmeta/bookmeta.js gives the reader-file address (READ_BASE)`);
  if (!m) return;
  if (typeof fetch !== "function") { warn(false, `this Node has no fetch() — use Node 18 or later`); return; }
  for (const s of adult) {
    const p = pad(s.num), url = m[1] + p + ".json" + (v ? "?v=" + v[1] : "");
    let r, j = null;
    try { r = await fetch(url, { redirect: "follow" }); }
    catch (e) { warn(false, `No. ${s.num}: could not reach ${url} (${e.message}) — run this in a Codespace`); continue; }
    check(r.status === 200, `No. ${s.num}: read/${p}.json is on Backblaze (HTTP ${r.status}) — upload it as roya-audio/read/${p}.json`);
    if (r.status !== 200) continue;
    try { j = await r.json(); } catch (e) {}
    check(!!j && Array.isArray(j.blocks), `No. ${s.num}: read/${p}.json is the reader's JSON (blocks)`);
    if (!j) continue;
    const actual = wordsOf(j), stored = parseInt(String(s.words).replace(/[^0-9]/g, ""), 10);
    warn(Math.abs(stored - actual) / actual < 0.05,
         `No. ${s.num}: stored ${stored.toLocaleString()} words vs ${actual.toLocaleString()} in the bucket's read/${p}.json`);
    check(readingTime(s.words) === readingTime(actual + " words"),
          `No. ${s.num}: reading time is the book's own: "${readingTime(s.words)}"`);
    if (s.audio) {
      const su = m[1] + p + ".sync.json" + (v ? "?v=" + v[1] : "");
      let q = null, sj = null;
      try { q = await fetch(su, { redirect: "follow" }); sj = q.status === 200 ? await q.json() : null; } catch (e) {}
      check(!!sj && Array.isArray(sj.blocks),
            `No. ${s.num}: read/${p}.sync.json is on Backblaze beside it (the read-along)`);
      if (sj && s.runtime) {
        warn(Math.floor((sj.duration || 0) / 60) === s.runtime,
             `No. ${s.num}: the read-along's length (${Math.floor((sj.duration||0)/60)} min) matches runtime: ${s.runtime}`);
      }
    }
  }
}

/* ── run ─────────────────────────────────────────────────────────────── */
const OFFLINE = process.argv.includes("--offline");
const arg = process.argv.slice(2).find(a => !a.startsWith("--"));
const list = arg ? STORIES.filter(s => String(s.num) === String(+arg)) : STORIES;
if (arg && !list.length) { console.error(`No. ${arg} is not in stories.js.`); process.exit(1); }

list.forEach(checkBook);

/* Whole-catalogue facts, checked once. */
console.log(`\n── the catalogue`);
const idx = exists("index.html") ? fs.readFileSync("index.html", "utf8") : "";
/* The metadata used to carry the exact count — written into the title and
   the three descriptions by build-feeds.js — and this checked the script
   had been run. It carries a scale phrase now. The number was right in the
   file and wrong in every search result between crawls, which is the only
   place it was ever read: Google recrawls a site this size every few weeks,
   so each new book left its copy of the title stale. "Over a hundred" is
   true of any catalogue from 100 to 199 and needs no script at all.

   What is left to check is narrower, and it is the half that can still go
   wrong silently: the phrase is there, and it is still true. */
const SCALE = "over a hundred short noir novellas";
const low = idx.toLowerCase();
check(low.includes(SCALE),
      `index.html carries the scale phrase "${SCALE}"`);
check(!low.includes(SCALE) || (STORIES.length >= 100 && STORIES.length <= 199),
      `"${SCALE}" is still true at ${STORIES.length} books — if not, reword the ` +
      `title and all three descriptions by hand and update SCALE here and in build-feeds.js`);
const nums = STORIES.map(s => s.num);
check(new Set(nums).size === nums.length, `no duplicate numbers`);
check(nums.every((v, i) => i === 0 || v > nums[i-1]), `numbers run in order`);

(async () => {
  if (!OFFLINE) { await checkAudioHost(list); await checkPdfHost(list); await checkAdultReadHost(list); }
  console.log(`\n${failures ? "✗" : "✓"} ${list.length} book(s): ` +
              `${failures} failure(s), ${warnings} warning(s).`);
  if (failures) {
    console.log(`\nNothing here is cosmetic — every failure above is a thing a reader
would hit. Fix them, then run this again before committing.`);
  }
  process.exit(failures ? 1 : 0);
})();
