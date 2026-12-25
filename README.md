<!-- Version 8 · last updated 2026-12-24 21:46 PST — Minister of Calm at 12 songs (four taken off the album).
     Before: Version 7 · 2026-12-24 21:33 PST — Minister of Calm at 16 songs (01-16 Body Keeps the Score, track 3).
     Before: Version 6 · 2026-12-24 18:40 PST — brought up to date: 130 books, 41 narrations, 17 series, two albums (24 songs); the Song pill on a book a song comes from (assets/booksong); the Listen stage's outlined Listen and Song pills; the four introduction films; the home-screen app; the modules added since (booksong, libfeat, sleep, bookdock, lift, app); thirty-eight ?v= stamps.
     Before: Version 5 · 2026-12-23 04:57 PST — Cache-busting: index.html no longer preloads two pictures, so three ?v= numbers sit near the top, not five.
     Before: Version 4 · 2026-12-11 10:11 PST — 125 books, 36 narrations, 17 series; books for adult readers (adult:, fa:, the 18+ mark, their text and read-along on Backblaze); HOSTING.md, the guide to moving the site off GitHub or Backblaze; the gate's new baseline (14).
     Before: Version 3 · 2026-11-30 06:20 PST — brought up to date: 124 books, 35 narrations, two albums (23 songs),
     the Listen stage, the outside modules in assets/, the twenty-one ?v= stamps, and the old-index.html trap.
     Before: Version 2 · 2026-11-11 19:50 PST — the book PDFs moved to Backblaze B2 (roya-audio/pdfs/), beside the narrations and songs.
     Before: Updated 2026-10-31 20:20 PDT — 119 books; the Record Room (3 albums, 17 songs); the Roya Library is the landing view; narrations and songs on Backblaze B2 -->
# Chew Z — Short Fiction

**130 dark noir novellas, free to read, under the Roya Publication
imprint — and, under Songs, two albums of songs written beside
them. Live at <https://www.chewzfiction.com>.**

Every book works the same way — a door out of the mind, a room on the
other side, and the key that opened it — and the whole site is built
around those three words.

## What a visitor sees

The site opens on the **Roya Library**, which has five views:

| | |
|---|---|
| **About** | the imprint's own page: the lede, the Door/Room/Key glossary, **Pick a mood** (nine books under Noir, Transgressive and Plausible, each with Listen and Song pills where it has them), **Start a series** (the recommended series as full-bleed rows), and **All series**, every series listed at the foot |
| **Library** | the shelf — all 130 covers, the newest marked New in a feature row at the top, filterable by series and by door, sortable, searchable |
| **Listen** | the 41 books that have a narration, as a stage and a strip: one book large, every recording in a strip beneath it. Beside the book, an outlined gold **Listen** pill that carries the running time (`LISTEN · 13H 49M`), and a matching **Song** pill when a song was written from the book. Pressing Listen asks *Listen here* or *Download* |
| **Notes** | the author's notes behind the stories |
| **Songs** | the Record Room: *Minister of Calm* (12 songs) and *آروم همین‌جاست* (9), each song with its lyric sheet. See [ADDING-A-SONG.md](ADDING-A-SONG.md) |

Opening a book gives its cover, synopsis, door, room, key and three
dials, with three ways in: **Read** (the text, in the browser, which
keeps your place), **PDF** (the typeset object) and **Share** (a link
that shows the right cover when pasted). A magnifying glass on any
cover opens the **cover window**: the front-and-back render full size,
with a shelf of every other cover beside it, and the picture zooms —
wheel, pinch, drag, double-click, or the buttons — without leaving.

**A Song pill follows a song.** A song in `songs.js` with `from: N` puts a
**Song** button on book N wherever its Listen button is — the Library card,
the phone sheet, About's Pick a mood rows and the Listen stage — playing the
song in the bar at the foot of the page. Nothing per book to set: the module
is `assets/booksong/`.

**Four short introduction films** open from the slim pill at the top of
About (the whole site), the Library, Listen and Songs. The films themselves
are on Backblaze; `assets/intro/intro.js` names them. A re-cut gets a new
name (`chewz-intro-v7.mp4`, `How the Library works v5.mp4`), never an upload
over the old one.

**The site installs as an app.** On a phone, *Add to Home Screen* gives
**Roya** (`manifest.webmanifest`, icons in `assets/app/`). It is the live
site in its own window, so every upload reaches it on its next open;
there is nothing separate to publish.

Two themes: dark by default, light behind the moon in the header. The
light theme is dormant and not currently reachable from the page.

> **The older page is still in `index.html` and nobody sees it.** One
> line — `window.ROYA_LIBRARY_HOME = true` — puts the Library in front
> of it, and `body.rl-on` sets `overflow: hidden` so it cannot be
> scrolled to. Delete that line and the old page comes back with the
> Library one click away. It is the fallback and it is what anything
> reading the raw HTML sees, so keep its wording current — but note
> that today it still says "Recommended Series" and lists only three.

---

## What is fed into the site

**One file is the catalogue: `stories.js`.** It is the file edited most,
and nothing else holds a copy of what is in it. Everything on the page —
counts, filters, series rows, the door menu, the reading times — is read
from it as the page runs.

### A book

```js
{
  num: 110,
  title: "Cruel Sun, the Water Said",
  words: "40,500 words",
  hook: "A swim coach who has taught a thousand children to float, …",
  door: "Ordeal",
  room: "The Seawall — nine hours in the water off Front Street, …",
  key: "Ears Under — the float he teaches every beginner: …",
  notes: [2, 3, 3],
  synopsis: "Lahaina sits on the dry side of Maui, …"
}
```

| field | what it is |
|---|---|
| `num` | the publication number. Strictly ascending, no gaps, no duplicates |
| `title` | used for the heading, the slug and the share page |
| `words` | drives the reading time (200 wpm). **Must be that book's own figure** |
| `hook` | one line under the title on the shelf — the thing that stops a stranger scrolling |
| `door` | **one of exactly four.** See below |
| `room` | where they land. Written `Name — what it is`, split at the em dash |
| `key` | the exact thing that opened it. Same `Name — what it is` shape |
| `notes` | the three dials, each 1–3: **how dark, how hard, how strange** |
| `synopsis` | the full description |
| `audio` | optional. A **whole** Backblaze address, not a path in this repo |
| `runtime` | optional. Whole minutes, floored — only with `audio` |
| `fa` | optional. The book's own Persian title, shown on its own line under the English (assets/bookmeta) |
| `adult` | optional. `true` for a book for adult readers: the 18+ mark, the question before it opens, and its text kept on Backblaze. See *Books for adult readers* |

### The four doors — how the person got out

The one shared vocabulary in the catalogue. Every book is filed under
exactly one, and the About panel defines them in these words:

| door | meaning | books |
|---|---|---|
| **Rite** | they practised something | 37 |
| **Withholding** | they went without something | 36 |
| **Dose** | they took something | 30 |
| **Ordeal** | they endured something | 22 |

`room` and `key` belong to one book each — there is no list to reuse
from, write whatever is true of that story. `door` is the menu.

### Series

**17 of them**, in the `TRILOGIES` block at the foot of `stories.js`.
Each names its books by number; a book in one then labels itself on its
own row — "LES FOLIES · 2 of 3" — with nothing written per book. **40
books are standalone.**

Nine set `numbered: false` and show the name without the position,
because their books share a world rather than an order. Two carry a
painted panorama (`banner`) in place of a row of spines; the other
fifteen show spines, which is right for a thematic group where a single
panorama would claim more continuity than there is.

### Everything else fed in

- **`NN.pdf`** — the novella itself, and the source the reading text and
  the flat cover are both lifted from. **Published on Backblaze, not in
  the repo:** readers get `roya-audio/pdfs/NN.pdf`, and the copy in your
  working `pdfs/` folder is only what the build scripts read
- **the cover art** — the standing render in three sizes, the flat front,
  and one pair render per book (see *What's in the folder*)
- **`index.html`** — the page's own prose: the About and Author's Notes
  panels, and the metadata a crawler reads

---

## The guides

**[ADDING-A-BOOK.md](ADDING-A-BOOK.md)** — seven steps in order, the
field-by-field format for `stories.js`, and what to check afterwards.
Follow it whenever the catalogue grows.

**[ADDING-AUDIO.md](ADDING-AUDIO.md)** — narration: the download link,
the synced read-along that highlights the sentence being spoken, and the
script that builds it. Independent of adding the book; a book can gain a
recording years later.

**[ADDING-A-SONG.md](ADDING-A-SONG.md)** — the Record Room: the
catalogue number and why it is permanent, encoding at 192 kbps (not the
narration's 32), the lyric-sheet schema, `songs.js`, reordering an
album, the album artwork files, and the share pages. The fuller house
standard for the sleeve itself is `roya-recordings-format.md`, which
lives with the production notes rather than here.

**[HOSTING.md](HOSTING.md)** — where every file lives, every line in
the code that names a host, and the steps for moving the site off GitHub
Pages or the files off Backblaze. **Read it before any change of host,
and keep a backup as it describes.**

**[CUSTOMISING.md](CUSTOMISING.md)** — everything else: backdrops and
their sizes, series and their banners, bilingual titles, the cover
window, the door filter and the three dials, the About panel's sections,
the two themes, and how publishing works.

### And the gate

```
node check-book.js 110      one book
node check-book.js          the whole catalogue
```

**Run it before committing.** It is the only thing that checks a book
against the files it actually needs, and it is where one real error was
caught and must never recur: **that the reading time shown is that
book's own figure.** It compares the stated `words` against the real
word count of `read/NN.json`, because a card once showed a whole
series' six hours over a two-hour book.

It also checks that the PDF is on Backblaze and sent as a PDF, all the cover sizes, the reader file, the share
page, the feed, the sitemap, every required field, that `door` is one
of the four, that `room` and `key` carry their em dash, and that the
numbers still run in order.

A clean new book reports **0 failures**, and so does the whole
catalogue: **130 books, 0 failures** (2026-12-24, run where Backblaze
can be reached). The nine reading times that were a minute off and the
five narrations without `Content-Disposition` have all been mended. Keep
it at zero. The warnings left (193) are the ones described below — the
working-copy PDFs, read files that open on the title, and four
read-alongs a minute shorter than `runtime` — and say nothing is broken.

**Run it where Backblaze can be reached** (a Codespace). From a machine
that cannot reach the bucket, every PDF and narration check comes back as
a WARN rather than a pass — about 160 of them — and a missing working
copy in `pdfs/` adds one more WARN per book. Those say nothing about the
site; read past them to the FAILs.

---

## What's in the folder

```
stories.js            THE CATALOGUE — the file edited most
index.html            the page itself, plus the older fallback page
style.css             all styling; hand-edited and safe
script.js             behaviour, and every fix layered over the Library
check-book.js         THE GATE — run before committing
build-feeds.js        rebuilds feed.xml + sitemap.xml from stories.js
build-share-pages.js  rebuilds the share/ folder from stories.js
build-reader.py       pulls the reading text out of the PDFs
build-audio-sync.py   aligns a recording to that text; see ADDING-AUDIO.md
upload-audio.sh       puts a narration on Backblaze with the right headers
optimize-art.py       makes the .webp twin of every picture (needs --write)

pdfs/                 NOT IN THE REPO. Your working copy of the novellas
                      (01.pdf … 126.pdf) for build-reader.py; readers get
                      them from Backblaze — see "Where the PDFs live"
assets/pdfs/pdfs.js   the one place the PDFs' Backblaze address lives
assets/dlsave/        makes every narration Download save the file, whatever
                      headers the bucket sends (fetch, then save)
assets/bookmeta/      the Persian title line and the adult-book module: the
                      18+ mark, the question before opening, and the one
                      place adult books' reader files' address lives
covers/NN.jpg         800x1200 STANDING 3D render on the shelf — the shelf
                      row, large views, and the share image
covers/NN.webp        its twin, asked for first. Made by optimize-art.py
covers/thumb/NN.webp  360x540 of the same standing render — the shelf rows
                      and the cover shelf. Made by hand
library/covers/NN.webp 560x840 FLAT front (page 1 of the PDF) — THE BOOK CARD
library/covers-400/NN.webp 400x600 of the same, for the grid. optimize-art.py
covers/pairs/NN.{jpg,webp}  1536x1024 front-and-back render — the cover window
                      and the Listen stage
assets/               backdrops, series plates, the Roya mark, icons, and
                      the scene paintings (start-NN.webp)
assets/intro/         the four introduction films' links, player    } each a
                      and stills (the films are on Backblaze)       }
assets/libbar/        the Library's control bar                     } small
assets/lrseries/      the Listen view's series filter               } module
assets/lrstage/       the Listen view as a stage and a strip        } with its
assets/overrides/     overrides for library/roya-library.css        } own ?v=
assets/abhead/        the About page's "where to find / how they work"
assets/navicons/      the section menu as icon tiles
assets/reccard/       the book card (Reading Room style)
assets/recpill/       on a phone, the player folded into a pill
assets/booksong/      the Song pill on a book a song comes from
assets/libfeat/       the Library's New feature row; the enlarged
                      cover view's strip, and its smooth stepping
assets/sleep/         the narration bar's sleep timer and speed
assets/bookdock/      the book's player bar (one stylesheet)
assets/lift/          lifted shadows (one stylesheet)
assets/app/           the home-screen app's icons; manifest.webmanifest
                      at the root names them
assets/audio/         empty and gitignored — the narrations are NOT here
library/              the Roya Library: its two code files and its pictures
read/NN.json          the novella as text, for reading on the site
read/NN.sync.json     beside it when the book has a narration
                      (NOT for adult books: theirs are on Backblaze,
                      roya-audio/read/ — see "Books for adult readers")
share/                one small page per book, narration, album and song,
                      so shared links show a picture. NN-slug.html is a
                      book; listen-NN-slug.html its narration on the Listen
                      stage; album-AA-slug.html and song-AA-TT-slug.html
                      are the recordings
songs.js              the recordings catalogue — albums, songs, B2 urls
songs/AA-TT.json      a song's lyric sheet: {t, k, x} per line
albums/NN.{jpg,webp}  1536x1024 3D record — the shelf and the album page
albums/flat/NN.webp   560x560 square from the 2D sleeve — the dock chip
                      and the backdrop
albums/flat/NN.jpg    1200x1200 square master
albums/card/NN.jpg    1200x630 LANDSCAPE, the 2D record on black — the
                      share card, and only that
build-song-shares.js  rebuilds the album and song share pages
feed.xml              generated — don't edit by hand
sitemap.xml           generated — don't edit by hand
CNAME                 the custom domain. NEVER DELETE THIS FILE
.nojekyll             tells GitHub Pages to serve the files as they are
404.html              shown for an address that doesn't exist
```

**Two different pictures, and they are easy to swap by mistake.**
`covers/NN.jpg`, its `.webp` and `covers/thumb/NN.webp` are all the
**standing 3D render** — the book upright on a shelf, spine showing. Only
`library/covers/NN.webp` is **flat**: page 1 of the PDF, the cover art
clean, because the Library draws its own frame round it. Open an existing
file of each kind before making a new one rather than guessing from the
source image. `covers/thumb/` is required in practice and is generated
by no script: make it by hand. (Album 2's art is still in `albums/`; the
album was retired and nothing asks for it.)

Two strays, both harmless and both long-standing: `covers/1.jpg` and
`covers/1.webp` (unpadded, nothing asks for them), and
`share/01-the-memory-liturgy.html` (orphaned when book 1 was retitled —
`build-share-pages.js` writes but never deletes).

---

## ⚠ The two files that were generated

```
library/roya-library.js
library/roya-library.css
```

Both were **generated**, cut from a sandbox by `build-integration.py` —
**and that script is not in this repository.** They cannot be rebuilt
here, and their headers still say "Do not hand-edit".

In practice they have been edited by hand for months (js Version 146,
css Version 162 as of 2026-11-19) — for small things like swapping a
book in *Pick a mood*. When you do, raise the version line at the top
and say **"hand edit; carry it over if this file is regenerated"** in it,
as every recent change does, so a future rebuild knows what to put back.

Anything bigger goes **outside** them: in **`script.js`** and
**`style.css`**, or in a small module of its own under `assets/` — the
way the Listen stage, the Library's control bar, the Listen series
filter, the intro film and the stylesheet overrides were all done. Each
module is two lines in `index.html`; delete them and the Library is back
exactly as it was drawn. The Library redraws
its whole stage with `innerHTML` on every view change, so work layered
on top is written as a small idempotent function behind a
`MutationObserver`, re-applied after each redraw. There are several of
these already, in `script.js` and in every module under `assets/`; copy
the shape of one.

Two things make that practical:

- **Specificity.** The generated sheet carries rules at one id and four
  classes. `html #royaLibrary` is one id and one element and loses to
  them. Writing the id twice — `html #royaLibrary#royaLibrary` — is
  worth two ids and beats any one-id rule however many classes it
  carries, without reaching for `!important`.
- **Attribute order.** The Library's delegated click handler tests
  `data-serex` **before** `data-series`, so swapping one attribute for
  the other changes a row's behaviour with nothing new wired up.

---

## Where the PDFs live

**On Backblaze B2, in the public bucket `roya-audio`, folder `pdfs/`** —
`https://f005.backblazeb2.com/file/roya-audio/pdfs/NN.pdf` — beside the
narrations and the songs. Moved off GitHub on 2026-11-11: Pages re-sends
the whole site on every deploy, and the PDFs were 183 MB of about 490,
which is what had started deploys timing out.

- **`assets/pdfs/pdfs.js`** holds the address. Every PDF button goes
  through it: `script.js` asks it directly, and the Library (generated,
  never hand-edited) still writes `pdfs/NN.pdf`, which it corrects as the
  links are drawn.
- **`404.html`** forwards an old `chewzfiction.com/pdfs/NN.pdf` address —
  a bookmark, a search result — to the same book on Backblaze.
- **The sitemap lists no PDFs**: a sitemap may only list this site's own
  addresses.
- **Replacing a PDF:** upload it to Backblaze under the same name, then
  raise `V` in `assets/pdfs/pdfs.js` and that file's `?v=` in `index.html`.
  Backblaze tells browsers to keep a PDF for 30 days, so without the bump
  readers who opened it before keep the old one. The bucket keeps only the
  last version of a file (Lifecycle setting), so a replaced PDF costs
  nothing extra to store.
- **Never put a PDF back in the repo.** It would deploy and work, and
  quietly undo the reason for the move.
- **Safari's own download arrow** (in its PDF viewer) does not save a PDF
  opened from the site's buttons. That was tested on 2026-11-11 and was
  equally true of the old GitHub copies, so it is Safari, not the move.
  Readers save from the viewer's Share menu, or File → Save As.

## Books for adult readers

**Nos. 125–130.** A book with explicit content is marked
`adult: true` in `stories.js`, and three things follow from that one field,
all in the module `assets/bookmeta/` (two lines in `index.html`; delete them
and the site is as it was):

- **The 18+ mark.** A small round seal reading **18+** beside the title,
  everywhere the title appears — shelf, Library, card, reader, Listen. It
  echoes the seal printed on the cover (bottom left, in the series' red).
  Its style is `.bm-18` in `assets/bookmeta/bookmeta.css`.
- **One question before the book opens** — in the reader, as a PDF, or
  when its narration is played: *For adult readers… I'm 18 or over — open
  it / Go back*. Asked once per visit. It is a warning, not a lock; anyone
  can open the files' addresses directly.
- **Its text is not in this repository.** `read/NN.json` is the whole book,
  and for an explicit book that stays off a public code host. It lives on
  Backblaze beside the PDF, at `roya-audio/read/NN.json`, with its
  read-along at `roya-audio/read/NN.sync.json`. `script.js` asks for
  `read/NN.json` as for any book; the module sends the request to
  `READ_BASE` instead. **Replacing either file means raising `READ_V` in
  `bookmeta.js`**, its header, and its `?v=` in `index.html` — Backblaze
  tells browsers to keep files for 30 days.

The card, cover, synopsis and share page stay non-explicit, like any
other book's: the synopsis never says the book is erotic. The optional
`fa:` field (the Persian title under the English) lives in the same
module and works for any book.

`check-book.js` knows the difference: for an adult book it fails if a
reader file **is** in the repo, and checks the bucket's copies instead —
there, JSON, the reading time the book's own, and the read-along beside it
with a length matching `runtime`.

The steps are in [ADDING-A-BOOK.md](ADDING-A-BOOK.md) §2c and, for the
recording, [ADDING-AUDIO.md](ADDING-AUDIO.md), *Books for adult readers*.

## The generated things

None is written by hand:

```
node build-feeds.js         → feed.xml, sitemap.xml      (reads stories.js, songs.js)
node build-share-pages.js   → share/ book and listen- pages (reads stories.js)
node build-song-shares.js   → share/ album- and song- pages (reads songs.js)
python3 build-reader.py NN  → read/NN.json               (reads your working pdfs/)
python3 optimize-art.py     → the .webp twin of every picture  (--write)
python3 build-audio-sync.py → read/NN.sync.json + a staged mp3 to upload
```

Run `build-feeds.js`, `build-share-pages.js` and `build-reader.py`
whenever a book is added or changed, and commit what they produce;
`build-song-shares.js` whenever `songs.js` or the stamp changes. When
only songs changed, `build-feeds.js` still rewrites `feed.xml` — upload
the new `sitemap.xml` and leave `feed.xml` as it was. `optimize-art.py` only when a picture was added or
replaced; `build-audio-sync.py` only when a recording arrives — and of
its two outputs, commit the sync file and upload the mp3 rather than
committing it.

**Order matters once.** `build-reader.py` takes the title from
`stories.js`, so the entry must exist before it runs; run it first and
the reader opens with no title. `build-share-pages.js` reads
`covers/NN.jpg` for the share image's dimensions, so that file has to be
in place first too.

Two traps worth knowing:

- **`optimize-art.py` skips any picture whose `.webp` already exists.**
  Safe to re-run, but a replaced `.jpg` keeps serving its old `.webp`
  until you delete the twin first. This has bitten once: a cover's
  `.webp` was a copy of the wrong size for weeks and re-running the
  script could not fix it.
- **`build-feeds.js` no longer writes anything into `index.html`.** It
  only checks that the metadata's scale phrase is still true. See *The
  shelf count*.

`build-reader.py` needs Python and `pip install pdfplumber`; the two
`.js` ones need Node.

---

## Editing the page text

In `index.html`: the About and Author's Notes panels, the footer, and
the metadata. The Library's own prose — its lede, the glossary, the
About note — lives in the generated `library/roya-library.js` and is
changed from `script.js` instead, for the reason above.

## The reader

**Read** opens `read/NN.json` full-screen: one column, the reader's
choice of type size, and their place kept per book.

The text is extracted, not hand-typed, so it is only as good as the
extraction. `build-reader.py` measures each PDF first — these books are
not all typeset alike, the body size runs 9 to 11.3 across the catalogue
— then keeps italics, headings and the line breaks in verse.

One heuristic to know: **a short line in capitals is promoted to a
section heading**, because several books mark their sections that way at
ordinary size. In a book containing shouted dialogue or an all-caps
notice, that misfires. Check a new book's headings before publishing.

A book with no `read/NN.json` is not broken — Read says so and points at
the PDF.

## Narration

Independent of everything else: a book published two years ago can gain
a recording tomorrow with no other file changing. Set
`audio: "https://f005.backblazeb2.com/file/roya-audio/NN.mp3"` on its
entry and an Audio control appears. Add `read/NN.sync.json`, built by
`build-audio-sync.py`, and it becomes a read-along that highlights the
sentence being spoken.

**The mp3s are not in this repository.** They are on Backblaze B2, in
the public `roya-audio` bucket, and must be served as `audio/mpeg` —
GitHub Releases was tried and serves everything as
`application/octet-stream`, which Safari refuses. See
[ADDING-AUDIO.md](ADDING-AUDIO.md). 41 books are narrated, about 134
hours, and each has its own share page, `share/listen-NN-slug.html`,
which opens Listen with that book on the stage.
`read/01.sync.json` is still published for a book 1 narration that was
never wired up.

---

## The shelf count

**Nothing on the site needs the count typed in.** Add a book and every
figure follows, in one of two ways:

*Counted as the page runs* — from the length of `STORIES`, so they can
never disagree with the catalogue: the shelf's "showing N of N", the
order menu's gloss, and in the Library the rail's `130 STORIES`, the
collection heading, the footer and the About note.

*Not counted at all, on purpose* — the three `description` / `og:` /
`twitter:` tags a crawler reads without running JavaScript.
`build-feeds.js` used to write the exact number into them, and the
number was right in the file and wrong everywhere it was read: Google
recrawls a site this size every few weeks, so each new book left the
title stale until the next crawl.

They now say **"Over a hundred"**, which is true of any catalogue from
100 to 199 and never needs rewriting. Both `build-feeds.js` and
`check-book.js` check that the phrase is still there and still true.
Past 199, `build-feeds.js` stops with a non-zero exit and tells you to
reword them by hand and update `SCALE` in both scripts.

## Cache-busting

**Thirty-eight** places in `index.html` end in `?v=` and a number
(counted 2026-12-24). Three near the top are the share image;
twenty-nine belong to the modules under `assets/` (abhead, bookmeta,
booksong, intro, libbar, libfeat, lrseries, lrstage, navicons, reccard,
recpill and sleep — a stylesheet and a script each — plus
`assets/bookdock/`, `assets/lift/`, `assets/overrides/`,
`assets/pdfs/pdfs.js` and `assets/dlsave/dlsave.js`, one file each); all
thirty-two are separate and lag deliberately.
The six that matter are the two main stylesheets and the four main
scripts:

```
near the top                      (these lag deliberately)
  og:image                    assets/og-roya.png?v=
  og:image:secure_url         assets/og-roya.png?v=
  twitter:image               assets/og-roya.png?v=
the shared six                    (these move together, always)
  style.css?v=
  library/roya-library.css?v=
  stories.js?v=
  songs.js?v=
  script.js?v=
  library/roya-library.js?v=
```

**The six at the foot are kept on one shared number.** Raise it
whenever any of those six files changes — including a pure
version-stamp edit, which is cheaper to raise than to think about. Never
move it backwards.

**That shared number also governs every picture on the site.**
`script.js` reads the version off its own `src` and appends it to every
image URL it builds (`ASSET_V`, near the top). So a replaced cover, a
new pair render or a new painting all reach the reader through that one
number. **Replace a cover without raising the stamp and the old cover
goes on being served**, out of the reader's own cache, with nothing to
tell either of you.

The three near the top only move when the share image is replaced,
which is rare — don't be surprised to see `og:image` sitting hundreds
behind the rest. That is normal.

**Each module keeps its own number**, and it must equal the "Served as
…?v=N" line in that file's own header. Change `assets/libbar/libbar.css`
and you raise that one stamp (and its header), not the shared six.

**⚠ Never upload an `index.html` from an older delivery.** Every
`index.html` carries the stamp it was made with. Upload an older one on
top of a newer one and the stamp goes backwards — the site then asks for
files by a number browsers have already cached, and recent changes
(a new song order, a new description) seem to vanish. That has happened.
Always take `index.html` from the newest delivery, and if in doubt open
it and check the number against the one in the repository.

It is always safe to raise a number that didn't need it. The only real
mistake is forgetting one that did.

**`index.html` itself has no `?v=`, and cannot have one** — it is the
entry point, so nothing can ask for it by version. That is the trap:
raising the number only takes effect once the browser fetches the new
`index.html`. Until then the old copy goes on asking for the old files
by their old numbers, and an upload looks as though it did nothing.
GitHub Pages can hold HTML for several minutes on top of that. Check
with a hard reload (⌘⇧R) or a private window before believing a change
failed.

## Hosting

**GitHub Pages**, serving `alsamii/alsamii.github.io` straight from
`main`. No build step, nothing to pay for: **committing publishes.**

The domain is managed at Porkbun — chewzfiction.com is canonical,
chewzroya.com redirects to it. Two files at the root must never be
deleted: **`CNAME`**, which holds the custom domain, and
**`.nojekyll`**, which stops GitHub processing the files through Jekyll.

**Everything needed to move it — every file's home, every line that
names a host, the DNS records and a backup routine — is in
[HOSTING.md](HOSTING.md).** The large files (PDFs, recordings, songs,
adult books' text) are not on GitHub at all; they are on Backblaze B2.

The site ran on Netlify for a while from the same repository. That was
removed because every commit spent build credit on a site that needs no
building — so a Netlify billing email is about the account, not about
this site.

## If something breaks

Nine times in ten it's **`stories.js`**: a missing comma between blocks
or an unclosed quote, which takes the whole list down. The last record
in the array has no trailing comma — adding a book means putting one
back on the one above it. Undo, save, refresh.

The other one time is **caching**, and it wears three faces. Either the
`?v=` was not raised; or an older `index.html` was uploaded over a newer
one and took the number backwards; or it was raised, uploaded, and the
browser is still serving its own cached `index.html`, which asks for the old files
by their old numbers. **Before investigating anything, open the site in
a private window.** If the fault is not there, it was never in the
files.

And if a change seems not to have landed at all: check the file that
went up was the newest copy. Uploading an older version of `songs.js`,
`stories.js` or `index.html` from an earlier delivery folder quietly
undoes everything after it.
