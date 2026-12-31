<!-- Version 11 · last updated 2026-12-31 07:22 PST — covers/thumb/NN.webp (the standing 3D front) is required: the Listening Room's row of small covers shows it, and check-book.js now fails without it.
     Version 10 · last updated 2026-12-27 13:13 PST — the back room is part of publishing: the Bible step moves before the check (now step 6b), vault.json goes up with the book, and check-book.js fails a book the back room does not carry.
     Version 9 · 2026-12-26 20:33 PST — step 9: add the book to the Roya Bible (BIBLE.md).
     Version 8 · 2026-12-24 18:40 PST — counts at 130 books; adult books are Nos. 125–130 (Hungry Ghosts retired as a series); a song written from a book gives it a Song pill with no step here.
     Version 7 · 2026-12-23 04:57 PST — step 6: index.html no longer preloads two pictures, so three ?v= numbers sit near the top, not five.
     Version 6 · 2026-12-22 20:35 PST — the Library grid's 400px covers (library/covers-400/), made by optimize-art.py in step 2b.
     Version 5 · 2026-12-11 10:11 PST — books for adult readers (§2c): adult: and fa:, the 18+ mark and the cover seal, the reader text and read-along on Backblaze (never in the repo), READ_V; check-book's adult checks; HOSTING.md.
     Version 4 · 2026-12-01 18:05 PST — the synopsis standard (title meaning, theme, setup, open close; 70–80 words).
     Version 3 · 2026-11-30 06:30 PST — brought up to date at 124 books: the cover files spelled out
     (standing render vs flat front, thumb, pair webp), the narration steps now go through upload-audio.sh and the
     listen share page, the twenty-one ?v= stamps, the old-index.html trap, and the stale counts corrected.
     Before: Version 2 · 2026-11-11 06:40 PST — the book PDFs now live on Backblaze
     (roya-audio/pdfs/NN.pdf), not in the repo; see assets/pdfs/pdfs.js.
     Before: Updated 2026-10-31 20:20 PDT — 119 books; the shared cache stamp now covers SIX files,
     songs.js having joined it with the Record Room. See ADDING-A-SONG.md for songs.
     Narration on Backblaze B2, not in the repo; its upload must set Content-Disposition;
     runtime documented; check-book.js is step 0. -->
# Adding a book

Everything that has to happen when a new novella joins the site, in
order. Nothing here is optional — a step skipped shows up as a blank
cover, a broken link, or a share preview with the wrong picture.

If you'd rather not do it by hand: send Claude the book's details and
the cover, and ask for the full set of files. Claude will hand back
everything below, named and ready to upload.

For anything that isn't a book — backdrops, series banners, the door
filter, the dials, the newsletter — see [CUSTOMISING.md](CUSTOMISING.md).

---

## The short version

1. Put `NN.pdf` in your working `pdfs/` folder (the build scripts read it there)
   and upload it to Backblaze as `roya-audio/pdfs/NN.pdf`. Make the cover
   files: `covers/NN.jpg` and `covers/thumb/NN.webp` (the standing render;
   the thumb is also the Listening Room's small cover, so it is required),
   `library/covers/NN.webp` (the flat front), and `covers/pairs/NN.jpg` +
   `.webp` (the pair render)
2. Add the book's block to `stories.js`
2b. Run `python3 optimize-art.py --write` → writes `covers/NN.webp`
   and the Library grid's small cover, `library/covers-400/NN.webp`
2c. *If it is for adult readers:* `adult: true` (and `fa:` for a Persian title),
   and its reader text goes to **Backblaze**, not the repo — see §2c
3. Run `node build-feeds.js` → `feed.xml`, `sitemap.xml`
4. Run `node build-share-pages.js` → updates the `share/` folder
5. Run `python3 build-reader.py NN` → writes `read/NN.json`
5b. *If it has a narration:* follow [ADDING-AUDIO.md](ADDING-AUDIO.md) —
   `build-audio-sync.py`, `bash upload-audio.sh NN`, then `audio:` and
   `runtime:` on the book's block, and step 4 again for its listen page
6. Raise the `?v=` number in `index.html` — the shared six
6b. **Add the book to the back room:** its entry and cover meanings go into
   the Roya Bible's private master, then rebuild `back-room/vault.json` — see
   [BIBLE.md](BIBLE.md). Not optional, and not afterwards: a book is not
   published until the back room carries it
7. **Run `node check-book.js NN` and fix whatever it reports** (see §0) — it
   fails a book that is missing from the back room, incomplete there, or
   different there from `stories.js`
8. Upload: `stories.js`, `index.html`, `feed.xml`, `sitemap.xml`,
   the new `share/` page(s), `read/NN.json`, all the covers, and
   `back-room/vault.json` — the PDF goes to Backblaze, never to GitHub

**The count looks after itself.** Nowhere on the site do you type how
many stories there are: everything on the page counts `STORIES` as it
runs, and the six places a crawler reads no longer carry a number at
all — they say "Over a hundred", which stays true to 199. Step 3 checks
that rather than rewriting it. See "The shelf count" in
[README.md](README.md).

Everything after this is the same steps, explained. There are 130 books
as this is written; the two lettered steps are the ones most often
skipped.

---

## 0. Before you commit: `node check-book.js NN`

**Run this last, every time, and read what it says.** It is the only step
that fails loudly.

```
node check-book.js 105      # one book
node check-book.js          # the whole catalogue
```

Every other step on this page fails *silently*. A forgotten
`node build-share-pages.js` does not error — it leaves `share/<slug>.html`
absent, and nothing on the site links to that file, so the shelf, the
Library and the reader all look perfect while every Share button for that
book hands out a 404. That is how No. 105 shipped, and the fault only
surfaced when somebody pasted the link into a message.

The check knows about every failure that has actually happened here:

| it checks | because |
|---|---|
| `share/<slug>.html` exists, and its `og:image` resolves | the 404 above |
| `feed.xml` and `sitemap.xml` carry the book | same forgotten script |
| `index.html` still says "Over a hundred" and it is still true | the count's phrase must not go stale |
| every `audio:` is a whole B2 address, and the bucket sends it with `Content-Disposition` | a `stories.js` edited from a pre-B2 copy silently restored `assets/audio/NN.mp3` paths and killed all nineteen narrations of the time |
| the PDF is on Backblaze and sent as a PDF | the PDFs left GitHub on 2026-11-11 |
| the displayed reading time matches the book's own text | a card once showed a series' six hours on a two-hour book |
| `read/NN.json` opens on the title | `build-reader.py` takes the title from `stories.js`, so running it first leaves the reader with no title |
| door is one of the four, room and key carry their em dash | a typo here shows on the page |
| the pair render's two files agree | the shelf wants the `.jpg`, the Library wants the `.webp` |
| the back room carries the book, every required field filled, and its title, door, room, key and words the same as `stories.js` | nothing breaks when the Bible is skipped — the back room just stops at the book before — so nobody would notice |

It exits non-zero on a failure, so it can gate a commit:

```
node check-book.js 105 && git add -A && git commit -m "Book 105"
```

A **WARN** never fails the run — those are things worth knowing that break
nothing. A **FAIL** is something a reader would hit.

---

## 1. The files

All named by the book's number, padded to two digits. The site finds
them on its own — nothing points at them by name.

```
pdfs/41.pdf              the novella itself — kept in your working copy for the
                         build scripts, published on Backblaze (roya-audio/pdfs/41.pdf)
covers/41.jpg            800×1200, the STANDING 3D render on the shelf
covers/thumb/41.webp     360×540, the same standing 3D front, made by hand — REQUIRED:
                         the shelf rows and the Listening Room's row of small covers
                         show it (the Listening Room has no fallback)
library/covers/41.webp   560×840, the FLAT front (page 1 of the PDF)
covers/pairs/41.jpg      1536×1024, the front-and-back pair render
covers/pairs/41.webp     its twin, made by hand
```

(`covers/41.webp` and `library/covers-400/41.webp`, the flat front at
400×600 for the Library grid, come in step 2b.)

**The standing render and the flat front are different pictures.**
Everything under `covers/` except `pairs/` is the book standing upright
on a shelf with its spine showing; only `library/covers/` is flat. The
Library draws its own frame round its covers, so it wants the bare art.
A cover once went up flat where the standing render belonged and looked
wrong beside every other book — open an existing `covers/NN.jpg` before
making a new one, rather than guessing from the source image.

**For books 1–9, the padding is not optional — it's `01.jpg`, not
`1.jpg`.** The site's own lookup builds the path as
`"covers/" + String(num).padStart(2, "0") + ".jpg"`, which always asks
for the zero-padded name for a single-digit book; `padStart` is a no-op
once the number already has two digits, so
10 and up look the same padded or not, and it's easy to assume padding
doesn't matter anywhere. It caused a real outage once: a full cover
refresh wrote `1.jpg` through `9.jpg`, and those nine books silently
kept their old covers for a while since the site was never asking for
those filenames. Worth an `ls covers/` check after touching any
single-digit book, specifically looking for a stray unpadded `1.jpg`–
`9.jpg` that shouldn't be there.

**Name the cover `.jpg`.** Not `.png`, not `.jpeg` — `covers/41.jpg`
is the path the site builds. It will in fact ask for `covers/41.webp`
first and fall back to the `.jpg` if that isn't there, so both work and
both should exist; but the `.jpg` is the one that must be present, and
the `.webp` is made from it by `optimize-art.py` (see step 2b). If your
artwork is a PNG, convert it first.

**800 × 1200, JPEG.** All 130 covers are that size, a few hundred KB
each. Anything much heavier is worth re-saving.

**Keep the PDF small** — the house format asks for under 5 MB, and most
are 1–2 MB. Covers embedded at full size push a novella past 10 MB,
which is a slow download on a phone. If a PDF arrives heavy, the images
inside it are usually the cause; ask for it to be slimmed, and check the
text and pictures come out identical.

**`library/covers/41.webp` — the flat front.** The Roya Library lays
the covers out as book faces inside a printed board frame, so it wants
the artwork flat and on its own: 560 × 840, webp, about 70 KB. Take it
from page 1 of the PDF. It is the same art as `covers/41.jpg`, without
the shelf render around it. If it is missing the section falls back to `covers/41.jpg` rather
than showing a hole, so a forgotten file is a book that looks slightly
out of place rather than a broken page — but the flat art is what the
frame was drawn for, and it is worth having.

**The grid does not load that file; it loads a 400 × 600 copy,**
`library/covers-400/41.webp`, which `optimize-art.py` makes in step 2b.
Don't make it by hand. The 560 px file must still be there: the small one
is made from it, and the site uses it wherever a cover is drawn larger.

**The pair render: `covers/pairs/NN.jpg`,** and its `.webp`
twin. Same zero-padded naming — a wider render pairing the front and
back cover side by side, shown only when someone opens the magnifying-
glass zoom. 3:2 landscape; older ones are 2496 × 1664 and newer ones
1536 × 1024, and either is fine.

**Make the `.webp` for this one by hand.** `optimize-art.py` does not
reach into `covers/pairs/`, and the Roya Library asks for
`covers/pairs/NN.webp` *first* — so without it, every Library view of
that book spends a failed request before falling back to the `.jpg`.
Every pair render has its webp today, so the fallback chain in
roya-library.js is no longer exercised — keep it that way. The pair is
also what stands on the Listen stage when the book has a narration. A missing one
costs a request on every Library view; it breaks nothing.

Skipping the pair render altogether isn't a mistake the way skipping the
plain cover is: the shelf's zoom falls back to `covers/NN.jpg`, and the
Library falls back to `library/covers/NN.webp`, with no broken image and
nothing to configure. Add it when a 3D pair render was made for the
book; leave it out otherwise. See "Cover zoom" in
[CUSTOMISING.md](CUSTOMISING.md) for how the fallback works.

---

## 2. The entry in `stories.js`

Copy the last `{ ... }` block, paste it at the end of the list, and
fill it in. Mind the comma between blocks.

```js
{
  num: 41,
  title: "The Book's Title",
  words: "19,000 words",
  hook: "The one line a reader decides on",
  door: "Withholding",
  room: "Name — what is on the other side",
  key: "Name — the instrument itself",
  notes: [2, 2, 3],
  synopsis: "About 75 words: what the title means, the theme, the setup, an open close.",

  // optional, only when the book has a recording — see step 5b
  audio:   "https://f005.backblazeb2.com/file/roya-audio/41.mp3",
  runtime: 162,
  synced:  false
},
```

Eleven fields, three of them optional. `audio`, `runtime` and `synced` are
covered in step 5b and in [ADDING-AUDIO.md](ADDING-AUDIO.md); everything
else is required.

**`num`** — the next number in the series. It sets the PDF and cover
filenames, and the order on the shelf.

**`words`** — written as `"19,000 words"`. The reading time shown on
the site is worked out from this, so it has to be there.

**`hook`** — one line, no full stop. It sits under the title in the
list and is the first thing a reader actually reads. It's also what a
shared link shows as its description.

**`door`** — one of exactly four, spelled as here:

| Door | Meaning |
|---|---|
| `Dose` | You took something |
| `Rite` | You practiced it |
| `Ordeal` | You went past what hurt |
| `Withholding` | You went without |

These feed the Door filter above the list. A new spelling creates a
new filter entry, so match one of the four unless you mean to add a
fifth — in which case add it to `GLOSSARY.doors` at the bottom of
`stories.js` too.

**`room`** and **`key`** — both written as `Name — description`, split
at an em dash (`—`, not a hyphen). The site breaks them at that dash
and shows the name above the description. Key is the instrument
itself; Room is what's on the other side of it. Both are specific to
the book — they aren't shared categories, so no glossary entry is
needed.

**`notes`** — three numbers, `1` to `3`, in this fixed order: Noir,
Transgressive, Plausible. They draw the three dials under the
synopsis.

| | 1 | 2 | 3 |
|---|---|---|---|
| **Noir** | Warmth survives it | Cold, but bearable | No rescue at all |
| **Transgressive** | You'll be fine | It will cost you | Genuinely harrowing |
| **Plausible** | Not possible | Almost possible | Entirely possible |

**Watch the direction of the third one.** It runs the opposite way
round from the other two: a `3` means the book could happen tomorrow,
not that it is the strangest. Les Folies is a three straight through;
the Gnostic books at the start of the catalogue are mostly ones. An
earlier version of this page called the dial "Speculative" and had the
scale backwards, which is how Nos. 66 and 67 ended up marked "Not
possible" on the site — a mistake worth remembering, because it is the
one dial where a slip inverts the meaning rather than softening it.

Across the catalogue the third dial runs 1 for 30 books, 2 for 25 and 3
for 69. Three is the commonest by far, which is a reason to check it is
earned rather than to reach for it.

**`synopsis`** — the stage copy, and the thing that decides whether a
stranger opens the book. **Since 2026-12-01 every book follows one
standard**, set by No. 8 (*The Soft Spot*):

1. **What the title means**, in one plain sentence a stranger can follow.
2. **The core theme**, said simply ("This is a story about…").
3. **The setup**: one or two named people at most, where they are, and
   what is at stake.
4. **A closing line that leaves a question open**, without giving the
   ending away.

**About 70 to 80 words, four or five sentences, one paragraph, no line
breaks.** No invented term without saying what it is. All 124 sit
between 72 and 82 words; keep the next one in that range. Take the title
meaning from the book itself where it explains it, and ask the author
where it does not.

**`audio`** — optional, and only when a recording exists. **A full
`https://` address, not a path**: the recordings live on Backblaze B2,
not in this repository, so it reads
`"https://f005.backblazeb2.com/file/roya-audio/41.mp3"`. One field, three
effects — the Audio control on the shelf row, the play bar in the Read
view, and the *Narrated* panel in the Roya Library. A relative path still
works if a file is ever served from the repo again. See step 5b.

**`runtime`** — optional, and only alongside `audio`. The length of the
recording in **whole minutes, floored** — `ffprobe` it rather than trusting
memory, and see [ADDING-AUDIO.md](ADDING-AUDIO.md). It is the only length
the Listening Room has, and the *Shortest* and *Longest* orders read it
directly, so a book without it shows no figure and sorts last. Note that it
is a different quantity from the reading time on the card, which comes from
`words`: No. 102 reads in about 3 h 16 m and plays in 4 h 06 m, and those
two disagreeing is correct.

**`synced`** — optional, and only alongside `audio`. Leave it out and
the Library promises the highlighted read-along, which is right whenever
`read/NN.sync.json` exists. Set `synced: false` for a recording that
plays without a sync file, so the panel promises only that the book
opens with the recording running.

Everything else you may see in `script.js` — `cover`, `pdf` — is a
per-book path override that no book currently uses. Ignore them unless
a book genuinely needs to sit somewhere else.

The Roya Library reads `STORIES` straight from the root `stories.js`
and keeps no copy of it. (An older copy once sat in `library/`; it has
gone. If a `stories.js` ever turns up anywhere else, it is not the live
one.)

### If the book joins a series

Series live in the `TRILOGIES` block near the bottom of `stories.js`.
Add the number to the right group's `books` list, in reading order:

```js
{
  title: "The Borrowed Sun Cycle",
  label: "",
  books: [41, 42, 43, 44, 45, 46, 47],
  banner: "assets/borrowed-sun.jpg",
  synopsis: "Seven worlds, one street corner, ..."
}
```

That is the only place a series is written down. The book will label
itself on its own row — "The Borrowed Sun Cycle · 4 of 7" — from its
position in that list, and the count updates on its own as the series
grows. Nothing goes in the book's own block.

**Unless the series sets `numbered: false`,** in which case the row
shows the series name alone and no position. Eight of the sixteen do:
The Ghariban, From the Delgoshā, Thursday Nights, From the Old Book,
Come In the Water Is Lovely, From the Unsaid, Here Be Delos and The Old
Mother Doesn't Apologize. Use it whenever the
books share a world rather than an order, so that nobody reads "3 of 7"
as an instruction to find the other six first.

Leave `label` empty for a plain heading; a group of three uses
`"A Triptych"`. Leave it out altogether and a group of three is
labelled a triptych automatically, which is wrong for a longer cycle
that only has three books so far.

A book that stands alone belongs in no group, and **40 of the 124 are
standalones** — the rail lists them together under *Stand alone*. This
is the ordinary case, not the exception: don't reach for a series
because a new book rhymes with an old one.

(An earlier version of this page named *The Weight of Her* (35) as a
permanent standalone that "must stay that way". It has since joined The
Ghariban. Nothing here is load-bearing enough to freeze — if a book
later belongs in a group, move it.)

For banners, and for starting a new series from scratch, see
[CUSTOMISING.md](CUSTOMISING.md). One thing to know before you paint
one: the written heading shows above the banner by default. Only a
painting with the series name lettered into it needs the heading
suppressed, and that is one line in `style.css` — CUSTOMISING has it.

### If the book is to be recommended on the About panel

That's a separate edit and not part of adding a book. The live panel is
the Library's **Pick a mood**: nine books in three groups of three, set
by `PICKS` in `library/roya-library.js` — today Noir 6 / 7 / 119,
Transgressive 8 / 40 / 106, Plausible 35 / 78 / 102 — so featuring a new
one means dropping another from the same group (a hand edit; mark it so
in that file's version line). The older About panel in `index.html`,
which nobody sees, carries its own nine and does not follow. A featured
book needs a wide scene image at `assets/start-NN.webp` (with its
`.jpg`), which is not the cover but a repainting of it:
Subject in the right third, left half dark and empty for the words, no
type anywhere. **Shape: the house has moved to 3:1** — ten of the twelve
scenes are now 2400 × 800 or 3072 × 1024, and only books 8 and 89 are
still the old 3:2 1536 × 1024. Paint 3:1 unless you have a reason; the
card crops the sides away on a narrow screen, and the wider original
survives that far better.

Two markup details are easy to miss when copying an existing card:
the number and title spans must be joined with `&nbsp;`, not a plain
space or line break, or they can split onto two lines at some widths;
and a book with its own Persian title can carry it as a
`.start-title-fa` span right after the English title. See CUSTOMISING
for the full markup, the image-cropping rules, and why a card's
synopsis length matters for how well the artwork crops on a phone.

---

**A song written from the book** needs nothing here. Give the song
`from: NN` in `songs.js` ([ADDING-A-SONG.md](ADDING-A-SONG.md)) and the
book's card, its Pick a mood row and its Listen stage gain a Song pill by
themselves (`assets/booksong/`).

## 2b. Make the webp twins

```
python3 optimize-art.py            # dry run — shows what it would do
python3 optimize-art.py --write
```

Every picture on the site is asked for as `.webp` first and falls back
to the file actually named, so a missing twin costs one failed request
per picture per visit. This script makes them: `covers/`, `assets/` and
the scene paintings, at the widths and qualities set in its `TARGETS`
list at the top. It also makes the Library grid's small covers,
`library/covers-400/NN.webp`, from `library/covers/NN.webp` (its `SMALL`
list), so put the flat front in place before you run it.

Two things to know. **It skips any picture whose `.webp` already
exists** — which makes it safe to re-run, but also means that
*replacing* a cover leaves the old twin in place and still being served.
Delete `covers/NN.webp` first, then run it. The same goes for a replaced
flat front: delete `library/covers-400/NN.webp`, run it, and raise the
book's number in `COVER_V` in `library/roya-library.js`. And **it does not
make `covers/pairs/NN.webp` or the 560 px `library/covers/NN.webp`** —
those two you make by hand.

Skipping this step isn't fatal; it just quietly costs every visitor a
404 per picture. Every book has its twin today; keep it that way.

---

## 2c. If the book is for adult readers

**Nos. 125–130.** A book with explicit sexual content
goes up like any other, with four differences. All of them run through
one module, `assets/bookmeta/`, and nothing else in the code knows about
them.

**1. Two fields on its block in `stories.js`:**

```js
  fa:    "خانه دو زبان داشت",   // optional, any book: its Persian title
  adult: true,                   // a book for adult readers
```

`adult: true` puts a small **18+** seal beside the title wherever the
title appears, and asks one question before the book opens — in the
reader, as a PDF, or when its narration plays (*I'm 18 or over — open it /
Go back*), once per visit. `fa:` shows the Persian title on its own line
under the English. Both are read only by `assets/bookmeta/bookmeta.js`.

**2. The emblem, on the cover and on the page.** The printed cover
carries the same mark the site draws: a small round **18+** seal with two
rings, bottom left, in the series' brick red, with the CHEW Z and
A ROYA PUBLICATION lines at the foot in the same red (HUNGRY GHOSTS
direction, set on No. 126; the full cover rules are in the house format,
`roya-publication-format.md`, not here). On the site the seal is drawn by
`.bm-18` in `assets/bookmeta/bookmeta.css`; nothing is added to the cover
files themselves. The cover files, flat front, thumb and pair are made
exactly as in §1.

**3. Its text never goes in this repository.** `read/NN.json` is the
whole book and `read/NN.sync.json` holds it again sentence by sentence.
For an adult book both go to **Backblaze**, beside the PDF:

```
roya-audio/pdfs/126.pdf         the PDF, as for every book
roya-audio/read/126.json        the reader text (built in step 5)
roya-audio/read/126.sync.json   the read-along, if narrated
```

The site still asks for `read/126.json`; the module sends that request to
`READ_BASE` (`https://f005.backblazeb2.com/file/roya-audio/read/`) for any
book marked adult. The bucket already allows chewzfiction.com to fetch
from it (a CORS rule; see HOSTING.md). If the file is not there, Read says
so and offers the PDF. **Do not commit either file**; `check-book.js` fails
an adult book that has one in the repo.

**Replacing either file:** upload it over the old one, then raise
`READ_V` in `assets/bookmeta/bookmeta.js`, the version in that file's
header, and its `?v=` in `index.html`. The shared stamp does **not**
cover these files, and Backblaze tells browsers to keep them for 30 days.

**4. The words stay quiet.** The `synopsis`, `hook`, `room`, `key`, the
share page and the feed describe the book as they would any noir: they do
not say it is erotic. The 18+ seal and the question do that job.

**Its narration**, if it has one, is recorded differently (no outside
voice service) and opens with its own intro: see
[ADDING-AUDIO.md](ADDING-AUDIO.md), *Books for adult readers*.

`node check-book.js NN` handles all of this: for an adult book it checks
the bucket's `read/NN.json` (there, JSON, the reading time the book's
own) and, if narrated, `read/NN.sync.json` beside it with a length
matching `runtime`, in place of the local file checks.

---

## 3. Rebuild the feeds

```
node build-feeds.js
```

Rewrites `feed.xml` and `sitemap.xml`. Search engines and feed readers
can't run the site's JavaScript, so without this the new book is
invisible to them.

**It no longer touches `index.html`.** It used to write the book count
into the six places a crawler reads — the `<title>` and the five
`description` / `og:` / `twitter:` tags — which kept the file right and
the search results wrong, because a crawl is weeks old by the time the
next book lands. Those six say "Over a hundred" now. All this script
does is check the phrase is still there and still true, and stop with a
non-zero exit if the catalogue ever passes 199. `index.html` is yours
alone again, so the old warning about running this before raising the
`?v=` numbers no longer applies.

---

## 4. Rebuild the share pages

```
node build-share-pages.js
```

Rewrites the `share/` folder — one small page per book.

This is what makes a shared link show the *book's own cover* instead
of the site's forest picture. The reason it's needed at all: everything
after a `#` in a web address never reaches a server, so a link like
`chewzfiction.com/#41-the-title` tells Facebook or iMessage nothing
about which book it is. `share/41-the-title.html` is a real page carrying
that book's cover in its meta tags, and it forwards a reader straight
on to the book. The Share button on each row links here.

Skip this step and the new book's Share button leads to a page that
doesn't exist.

⚠ **It writes, but it never deletes.** The script only ever adds pages,
so **retitling a book leaves its old share page behind**, live and
pointing at a `#` address that no longer resolves. `share/` currently
holds a dead `01-the-memory-liturgy.html` from exactly that — book 1 is
now *Quiet Street to the Long Evening*. After any retitle, compare the
folder against the slugs the script just wrote and delete by hand.

**A narrated book gets a second page**, `share/listen-41-the-title.html`,
which the Share button on the Listen stage hands out. The same script
writes it, as soon as the book has `audio:`.

**Only the new pages are required.** The script rewrites every page each
time it runs, and about eighty older pages come out with a few extra
image tags the script has gained since they were made. Uploading those
is harmless and slightly better for link previews, but the new book's
page (and its listen page, if any) is all that has to go up.

---

## 5. Build the reading text

```
python3 build-reader.py 41       # one book
python3 build-reader.py          # all of them
```

Writes `read/41.json` — the novella pulled out of the PDF as flowing
text, which is what the **Read** button opens. Without it, Read tells
the visitor the book isn't set for reading here yet and offers the PDF
instead. Nothing breaks; the book simply can't be read on the site.

Needs Python and one library: `pip install pdfplumber`.

The script measures each PDF before reading it — the body is whatever
size most of the words are set in — so it copes with the fact that
these books are not all typeset alike. It keeps italics, chapter
headings, and the line breaks in any verse, and drops the title page,
copyright, and contents list.

**Check the number it prints.** A book of 19,000 words should report
somewhere near 18,000 — the difference is the front matter it skips. A
figure far below that means the typesetting did something the script
hasn't seen before. Send it to Claude rather than shipping it: every
book in the catalogue was checked this way, and five of them needed the
script taught something new.

The count is not the only thing worth a look. Open the book with
**Read** and scroll a little: the fault the number cannot show is
prose broken into short lines. The script keeps line breaks where
they are the writing — verse, a prayer under a chapter head — and it
tells verse from prose by the shape of the run: a paragraph fills
every line it has and can only fall short on its last, while verse
sits among short lines. No. 69 was the book that taught it that. Its
italic captions under FROM THE BOOK were being read as verse, so each
one broke mid-sentence at the right margin.

---

## 5b. If the book has a narration — optional

Only when a recording exists. A book can gain one years later, and
nothing else about it changes.

```
python3 build-audio-sync.py NN /path/to/recording.mp3
```

That writes both `assets/audio/NN.mp3` (recompressed for the web) and
`read/NN.sync.json` (the sentence-by-sentence alignment). Pass
`--intro` with the measured length of the opening music and
`--bitrate 32k` to match the catalogue — ADDING-AUDIO has both.

The mp3 is a **staging copy — do not commit it.** `assets/audio/*.mp3` is
gitignored. Upload it with the script, from a Codespace:

```
bash upload-audio.sh NN
```

**Not through the Backblaze website**, which cannot set the
`Content-Disposition` header; without it the download button plays the
book in a browser tab instead of saving it. The script sets it and reads
it back.

The sync file *does* belong in the repo. Then add two fields to the
book's block in `stories.js`:

```js
audio:   "https://f005.backblazeb2.com/file/roya-audio/NN.mp3",
runtime: 246        // whole minutes, floored, from ffprobe
```

That lights four things at once: an Audio control on the shelf row, the
play bar with sentence highlighting in the Read view, a *Narrated* panel
on the book's record, and the book's place on the **Listen** stage and
strip. Then run step 4 again — it writes `share/listen-NN-slug.html`,
the page the Share button on the Listen stage hands out.

Run step 5 first — the aligner needs `read/NN.json` to exist.
**[ADDING-AUDIO.md](ADDING-AUDIO.md)** covers the options, why the
alignment works in sentences rather than words, and the hosting
arithmetic, which is closer to the limit than it looks.

## 6. Raise the cache-buster

In `index.html`, **thirty-four** places end in `?v=` and a number
(2026-12-23). Six of them are the shared set; the other twenty-eight are
separate and lag deliberately — three near the top for the share
image, and twenty-five for the modules under `assets/` (abhead, bookdock,
bookmeta, dlsave, intro, libbar, libfeat, lift, lrseries, lrstage, navicons,
overrides, pdfs, reccard, recpill). The shared six, as they stood on 2026-11-30:

```html
<link rel="stylesheet" href="style.css?v=733">
<link rel="stylesheet" href="library/roya-library.css?v=733">
<script src="stories.js?v=733"></script>
<script src="songs.js?v=733"></script>
<script src="script.js?v=733"></script>
<script src="library/roya-library.js?v=733"></script>
```

Raise all six to the next number, and move the Version line at the top
of `index.html` with them.

**The shared six move together, on one shared number.** They were
designed as independent counters and technically still are, but every
change now raises all six at once — it costs nothing, and it removes a
whole class of mistake. Adding a book always changes `stories.js`, so
the number always has to move; raise all six and stop thinking about it.
(`songs.js` is the sixth; it joined with the Record Room.)

**That same number is what feeds every picture on the site.**
`script.js` reads the version off its own `src` — see `ASSET_V` at the
top of the file — and appends it to every image URL it builds. So the
shelf covers, the pair renders, the Pick-a-Door scenes and the Roya
Library's flat art all come through this one number. **The consequence
worth memorising: replace a cover at a path that already shipped and
the old cover goes on being served** out of the reader's own cache until
this number moves. That is the single most common way a cover update
appears to do nothing.

**The three near the top lag, deliberately.** They only move when the
Roya promo image is itself replaced, which is rare — `og:image` currently sits hundreds behind the
rest, and that is correct, not an oversight. The module stamps move only
when their own file changes, and each must equal the "Served as …?v=N"
line in that file's header.

Raising a number that didn't need it isn't a mistake, just wasted work;
leaving one alone that did need it is the one that actually bites.

**`index.html` itself must never carry a `?v=`.** It is the page the
browser asks for by name, and there is nothing upstream of it to
rewrite the address — a version on it is a request for a file that
does not exist, and the site goes blank.

**`read/NN.json` and `read/NN.sync.json` *are* covered** — the reader
fetches both through the same stamp. **Except for an adult book**, whose
two files are on Backblaze and follow `READ_V` in
`assets/bookmeta/bookmeta.js` instead (§2c). That was not always true, and the
day it mattered was the re-typesetting of No. 85: readers who had opened
it before went on being served the old text out of their own cache, with
nothing to tell either side. If you replace a book's text, raise the
number.

**The PDF and the narration are NOT covered.** The PDF is on Backblaze,
which tells browsers to keep it for 30 days. For a new book that is fine —
there is no cached version to displace — but **replacing a published PDF
means raising `V` in `assets/pdfs/pdfs.js`** (and that file's `?v=` in
`index.html`), or readers who opened it before keep the old copy. For a
recording, upload it under a new filename. See
[ADDING-AUDIO.md](ADDING-AUDIO.md).

---

## 8. Upload

To the repository root, replacing what's there:

```
stories.js              the new book
index.html              the raised ?v= number
feed.xml                rebuilt in step 3
sitemap.xml             rebuilt in step 3
share/41-the-title.html rebuilt in step 4 (and listen-41-….html if narrated)
read/41.json            the reading text, built in step 5
read/41.sync.json       only if narrated
                        (adult book: NEITHER — both go to Backblaze, §2c)
covers/41.jpg + .webp   the standing render and its twin
covers/thumb/41.webp    the standing render, small
covers/pairs/41.jpg + .webp   the pair render
library/covers/41.webp  the flat front
library/covers-400/41.webp  the same, small, for the Library grid
back-room/vault.json    rebuilt in step 6b (the only Bible file that goes up)
```

**⚠ Upload the newest `index.html`, never one from an earlier delivery.**
Each copy carries the stamp it was made with; an older one uploaded on top
of a newer one takes the number backwards, and recent changes appear to
vanish because browsers already hold those old addresses. The same goes
for `stories.js` and `songs.js`: an older copy silently undoes everything
after it.

**The PDF does not go to GitHub.** Upload it to Backblaze, bucket
`roya-audio`, folder `pdfs` → `roya-audio/pdfs/41.pdf`. For an adult
book, `read/41.json` (and `read/41.sync.json`) go up beside it, into the
folder `read` → `roya-audio/read/`.

**What lives where, and how to move it if GitHub or Backblaze ever
goes:** [HOSTING.md](HOSTING.md).

**Never delete `CNAME`.** It's a one-line file at the root holding the
custom domain. If it goes, the site silently reverts to
`alsamii.github.io` and chewzfiction.com stops working.

**Dragging a folder:** to upload `share/`, drag **the folder itself** into
GitHub's upload area — not the files inside it. Dragging the contents
scatters well over a hundred loose pages across the repository root. If that happens,
press `.` on the repository page to open the browser editor, delete
the strays, and drag the folder in there instead.

GitHub Pages republishes within a minute or two of the commit landing.

---

## Check it worked

- **In the Roya Library** (the home screen, under Library): the
  book is in the grid with its flat cover, the rail says one more
  story than it did, the heading says "the complete collection / N
  stories", and opening the card shows the record with its synopsis,
  its three dials and Door / Room / Key
- The book appears at the bottom of the list, with its reading time
- If it joined a series, its row names the series and its place in it,
  and the count is right for every other book in that series too
- Its cover shows when the row is opened — a blank frame means the
  cover is missing or is a `.png`
- **PDF** opens the novella
- **Read** opens the novella in the browser, and the type looks right
- **Share** copies a link; pasting it into a message shows *that
  book's cover*
- Opening the shared link lands on the book, already open
- The Door filter still lists four doors, not five
- The zoom button shows the pair render, not the plain cover — check
  both the shelf and the Roya Library
- If narrated: the book is on the Listen stage, plays, its Download
  button saves rather than plays (check in Safari), and Share there
  pastes with the book's cover

---

## When it goes wrong

**The whole list vanishes.** A missing comma or an unclosed quote in
`stories.js` — one broken block takes the file with it. Compare your
new block against the one above it.

**A blank cover.** The file is missing, named `.png`, or numbered
wrong. It must be `covers/NN.jpg`, two digits.

**The old list keeps showing.** `stories.js?v=` didn't get raised — that's
the one that gates the catalogue itself, so it's the one that matters here.
Or it was raised and then an older `index.html` was uploaded over it:
open `index.html` in the repository and compare the number with the
newest delivery.

**The page is blank.** Something put a `?v=` on `index.html` itself.
Take it off; nothing else will fix it.

**Read says the book isn't set for reading here yet.** `read/NN.json`
was never built, or never uploaded. Everything else about the book
works; only the in-browser reading is missing.

**Share shows the forest picture, not the cover.** The `share/` folder
wasn't rebuilt or wasn't uploaded. Visit
`chewzfiction.com/share/41-the-title.html` — if it 404s, that's the cause.
Note that Facebook and LinkedIn cache previews for days; their
respective debug tools will force a re-read.

**Everything looks right but nothing changed.** Check GitHub itself
rather than the site: open `index.html` in the repository and look at
the `?v=` line. If it's the old number, the upload didn't land — most
often because the file was saved as `index (1).html` and uploaded
under that name, which adds a file instead of replacing one.
