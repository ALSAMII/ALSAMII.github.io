<!-- Version 2 · last updated 2026-12-24 18:40 PST — the four introduction films (new names per re-cut), 41 narrations, lyric sheets and the home-screen app noted. Before: Version 1 · 2026-12-11 10:11 PST — new: where every file lives, every line tied to a host, and how to move the site off GitHub Pages or Backblaze without losing anything. -->
# Hosting, and how to move it

This page exists so the site can leave GitHub, or Backblaze, on a bad day
and come back up somewhere else the same evening. It lists **where every
kind of file lives**, **every line in the code that names a host**, and
the steps for each move. Read it before changing either host, and keep it
current whenever a file moves.

The short version: **the site is plain static files.** There is no
server code, no database and no build step. Anything that can serve a
folder of files over HTTPS can serve it. The two things that make a move
more than a copy are the **large files on Backblaze**, which the code
reaches by whole address, and the **domain**, which points at whoever
serves the folder.

---

## 1. Where everything lives

| What | Where it lives now | How the site finds it |
|---|---|---|
| The page, scripts, styles (`index.html`, `script.js`, `style.css`, `stories.js`, `songs.js`, `library/`, `assets/*/`) | GitHub repo `ALSAMII/ALSAMII.github.io`, served by GitHub Pages | relative paths |
| Covers, pair renders, flat fronts, paintings, album art (`covers/`, `library/covers/`, `albums/`, `assets/*.webp`) | the repo | relative paths |
| Reader text for ordinary books (`read/NN.json`) and their read-alongs (`read/NN.sync.json`) | the repo | relative paths |
| Lyric sheets (`songs/AA-TT.json`) | the repo | relative paths |
| Share pages, `feed.xml`, `sitemap.xml` | the repo, **generated** by `build-share-pages.js`, `build-song-shares.js`, `build-feeds.js` | relative paths; the pages themselves carry `https://www.chewzfiction.com` |
| **Book PDFs** (`pdfs/NN.pdf`) | Backblaze B2, public bucket `roya-audio`, folder `pdfs/` | `BASE` in `assets/pdfs/pdfs.js` |
| **Narrations** (`NN.mp3`, `NN-v2.mp3`) | `roya-audio`, bucket root | whole address in each book's `audio:` in `stories.js` |
| **Songs** (`songs/AA-TT.mp3`) | `roya-audio`, folder `songs/` | whole address in each song's `audio:` in `songs.js` |
| **Adult books' reader text and read-along** (`read/NN.json`, `read/NN.sync.json` for books with `adult: true`) | `roya-audio`, folder `read/`, **never** in the repo | `READ_BASE` in `assets/bookmeta/bookmeta.js` |
| The four introduction films (`chewz-intro-vN.mp4`, `How the Library works vN.mp4`, `How the Listening Room works vN.mp4`, `How the songs work vN.mp4`) | `roya-audio`, bucket root; each re-cut under a new name | `src` and `B2` in `assets/intro/intro.js` |
| The home-screen app (`manifest.webmanifest`, `assets/app/`) | the repo | relative paths; it is the live site, so it moves with it |
| The domain `chewzfiction.com` (and `chewzroya.com`, which redirects to it) | Porkbun | DNS records, plus `CNAME` in the repo for GitHub Pages |
| Masters: manuscripts, full-quality PDFs, cover art, the uncompressed recordings, the canon documents | your Mac, `~/Desktop/Claude Exchange/Out/` | not on the site |

**Why the split.** GitHub Pages refuses a site over 1 GB and re-sends the
whole site on every deploy. The recordings alone are over 80 hours, and
the PDFs were 183 MB, so everything large went to Backblaze (narrations
2026-10-05, PDFs 2026-11-11). Adult books' text went there on 2026-12-09
for a different reason: a reader file is the whole book, and an
explicit book's whole text should not sit in a public code repository.

## 2. Every line that names a host

**If either host changes, these are the only places to edit.** Search the
repo for `f005.backblazeb2.com` and `chewzfiction.com` afterwards to make
sure nothing was missed; this list was made that way on 2026-12-11 10:11.

**Backblaze addresses** (`https://f005.backblazeb2.com/file/roya-audio/…`):

| File | What to change |
|---|---|
| `stories.js` | every `audio:` (41 books). Find and replace the prefix |
| `songs.js` | every `audio:` (every song). Same |
| `assets/pdfs/pdfs.js` | `var BASE`. Then raise `V` and the file's `?v=` in `index.html` |
| `assets/bookmeta/bookmeta.js` | `var READ_BASE`. Then raise `READ_V`, the header and the file's `?v=` in `index.html` |
| `assets/intro/intro.js` | `src:` and `var B2`. Then raise its `?v=` |
| `404.html` | the forward for old `/pdfs/NN.pdf` addresses |
| `upload-audio.sh` | `BUCKET` and `HOST` (and the `b2` commands, if the new host is not B2) |
| `check-book.js` | the bucket test in step 6 (`/f005\.backblazeb2\.com\/file\/roya-audio\//`); steps 7 and 8 read `BASE` and `READ_BASE` from the files above, so they follow on their own |
| `index.html` | one comment (line ~439) describing the upload; wording only |

**The domain** (`https://www.chewzfiction.com`): `build-feeds.js`,
`build-share-pages.js`, `build-song-shares.js` (each `const SITE`) and
`script.js` (`var SITE`, used by Share). Only change these if the
**domain** changes. Moving host while keeping the domain changes none of
them, which is the main reason to keep the domain.

## 3. What the file host must do

Whoever holds the large files (Backblaze today) must:

1. **Serve them publicly over HTTPS** at a stable address, no sign-in.
2. **Send the right type:** `audio/mpeg` for mp3, `application/pdf`,
   `application/json` for the reader files. Safari refuses a recording
   sent as `application/octet-stream`; that is why GitHub Releases
   failed as a host.
3. **Send `Content-Disposition: attachment` with every narration** (a
   safety net since 2026-12-11: `assets/dlsave/` now saves downloads by
   fetching them, which needs only point 4).
   Without it, *Download the recording* plays the book in a browser tab
   instead of saving it. On B2 it is set at upload by `upload-audio.sh`;
   the B2 website cannot set it. A new host needs its own way to set it,
   per file or by rule.
4. **Allow the site to fetch from it (CORS).** The reader files for adult
   books and the song downloads are fetched by script, so the bucket must
   allow the origin `https://www.chewzfiction.com` (and
   `https://chewzfiction.com`). Without it an adult book's Read view and
   read-along fail. Plain links (PDF, mp3 download) do not need it.
5. **Keep files cached** for a long time (B2 sends 30 days). That is why
   replaced files need new names or a raised stamp; see *Caching* below.

Cloudflare R2, Amazon S3 with CloudFront, Bunny Storage and Google Cloud
Storage can all do all five. Test 3 and 4 **in Safari** before switching:
a host can pass every check in Chrome and fail in Safari.

## 4. What the page host must do

Whoever serves the folder (GitHub Pages today) must:

1. Serve the files exactly as they are. No build step, no Jekyll. (On
   GitHub that is what `.nojekyll` is for.)
2. Serve `404.html` for a missing address. It forwards old PDF
   bookmarks to Backblaze.
3. Take the custom domain with HTTPS.
4. Accept about 350 MB of files today, growing by about 3 MB a book.

Cloudflare Pages, Netlify, Vercel, Render's static sites, an S3 bucket
with a CDN, or any small web server all qualify. Netlify was used once
and left because it charges build credit for a site that has nothing to
build; if you use it, turn builds off and deploy the folder as it is.

## 5. Moving the pages off GitHub

1. **Get a full copy.** Download the repo as a ZIP (Code → Download ZIP),
   or `git clone https://github.com/ALSAMII/ALSAMII.github.io.git`. Do
   this now and again every month: if GitHub is already gone you cannot.
   The copy in `Claude Exchange/In/ALSAMII.github.io-main` is one, but it
   is only as new as the last time you downloaded it.
2. **Create the site at the new host** from that folder. Publish
   directory: the folder root. Build command: none.
3. **Check it on the host's own address** (for example
   `something.pages.dev`): open a book, Read, a PDF, a narration, an adult
   book (the 18+ question, then its text), a song, and a share page.
   Adult books will fail to load their text here until step 5 adds the
   new address to the bucket's CORS rule, or you can skip that test until
   the domain moves.
4. **Point the domain at it** at Porkbun. Today the apex has an ALIAS and
   `www` a CNAME, both to `alsamii.github.io`; replace both with what the
   new host gives you. **Leave MX, SPF and `_acme-challenge` alone**:
   those are email and certificates. Add the domain in the new host's
   settings so it issues the HTTPS certificate.
5. **If the domain is unchanged, nothing in the code changes.** The CORS
   rule on the bucket already names `chewzfiction.com`.
6. **Run `node check-book.js`** from the new copy (Node 18 or later, on
   any machine that can reach the bucket; a Codespace was only ever a
   convenience). Compare the failure count with the last known figure in
   README.md.
7. The `CNAME` file is GitHub's; other hosts ignore it. Keep it in the
   folder in case you go back.

**Working without GitHub.** Every script in the repo runs on any Mac
with Node and Python (`pip3 install pdfplumber b2`), not only in a
Codespace. Uploading becomes the new host's way of deploying a folder:
drag and drop, or its command-line tool. Keep a dated copy of the
folder before each upload; GitHub's history was the undo button.

## 6. Moving the large files off Backblaze

1. **Copy the whole bucket** down first: `b2 sync b2://roya-audio ./roya-audio`
   (or the website's bulk download). Keep the folder structure exactly:
   root mp3s, `pdfs/`, `songs/`, `read/`, the intro files.
2. **Create the new bucket**, public, and upload with the same names.
   Set `Content-Disposition: attachment` on every narration mp3 (§3.3),
   and add the CORS rule for `https://www.chewzfiction.com` and
   `https://chewzfiction.com` (§3.4).
3. **Change the lines in §2**, raise every stamp named there, and commit.
   The page host does not move.
4. **Run `node check-book.js`.** Step 6 tests each narration's type and
   disposition, step 7 each PDF, step 8 each adult book's reader files.
   Update the bucket pattern in step 6 first, or every narration will
   WARN that it is not in the roya-audio bucket.
5. Keep the old bucket for a month. Readers have the old addresses in
   their cache, and `404.html` may still forward there until it is changed.

## 7. Caching, which every move touches

- **Pictures, scripts, styles and ordinary reader files** follow the
  shared `?v=` stamp in `index.html` (see README, *Cache-busting*).
- **PDFs** follow `V` in `assets/pdfs/pdfs.js`.
- **Adult books' reader files** follow `READ_V` in
  `assets/bookmeta/bookmeta.js`.
- **Recordings follow nothing.** A replaced recording goes up under a new
  name (`NN-v2.mp3`), or returning listeners keep the old one for 30 days.
- After a move, raise all of them once. It costs nothing.

## 8. The backup routine

Once a month, and before any change of host:

1. Download the repo ZIP into `Claude Exchange/Backups/site-YYYY-MM-DD/`.
2. `b2 sync b2://roya-audio` into `Claude Exchange/Backups/roya-audio/`
   (it only copies what changed).
3. Check that `Claude Exchange/Out/` still holds each book's final PDF,
   cover art and recording master.

With those three, the whole site can be rebuilt on any host without
GitHub or Backblaze being reachable at all.
