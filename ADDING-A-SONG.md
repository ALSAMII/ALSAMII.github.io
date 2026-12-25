<!-- Version 5 · last updated 2026-12-24 21:46 PST — 21 songs: 01-16 Body Keeps the Score joined Minister of Calm as track 3, then four songs were taken off it (now 12); how to take a song off an album.
     Before: Version 4 · 2026-12-24 18:40 PST — two albums, 24 songs (آروم همین‌جاست now 9, with 03-09 غیرِ قَمَر first); the Song pill a `from:` song puts on its book everywhere (assets/booksong); ask for the lyrics when they are missing; a song added at the head of an album; counts corrected.
     Before: Version 3 · 2026-12-11 10:11 PST — points at HOSTING.md for moving the songs off Backblaze.
     Version 2 · 2026-11-30 06:40 PST — brought up to date: two albums, 23 songs; `from:` (Inspired by)
     documented; reordering an album; the album artwork files written out here (3D record with an edge fade, the 2D
     sleeve for the square and the share card); the phone lyric sheet; Persian title sizing; the old-file trap.
     Before: Updated 2026-11-20 06:05 PST — album 2 (Roya) retired; its number is not reused. -->
# Adding a song

Everything that has to happen when a recording joins the Record Room
(the **Songs** view), in order. Today there are two albums: 01 *Minister
of Calm* (12 songs) and 03 *آروم همین‌جاست* (9). The fuller house standard
for the sleeve itself is `roya-recordings-format.md`, which lives with the
production notes; the files the site needs are listed here, under
*Album artwork*.

**A narration is not a song.** A book's reading voice is
[ADDING-AUDIO.md](ADDING-AUDIO.md): mono, 32 kbps, `NN.mp3` at the root
of the bucket, and it attaches to a book in `stories.js`. A song is
stereo, 192 kbps, lives under `songs/` in the same bucket, and belongs
to `songs.js`. The two never mix.

---

## 0. The catalogue number

A song's number is **album, hyphen, track**, both zero-padded:

```
01-07     album 1, track 7
03-02     album 3, track 2
```

**It is permanent from the moment it is published.** It is in the B2
path and in the share URL, so changing it breaks both. A new song takes
the next free number on its album **whatever position it will play in**
— *What Do I Do With My Hands* is `01-15` and plays second. Reordering an
album afterwards does not renumber anything — the running order on the
page comes from the `track` field, and the shelf order from `order` on
the album.

The same goes for album numbers. Album 2 (*Roya*) was retired on
2026-11-20, so the shelf runs 1, 3; that gap is deliberate, not a
mistake to tidy up, and 2 is never given to a new album.

---

## 1. Encode the master

Masters are WAV, 48 kHz, 16-bit stereo, and they are **archived
off-site** — never in this repository and never on B2.

```
ffmpeg -i "Master.wav" \
  -codec:a libmp3lame -b:a 192k -ar 44100 -ac 2 \
  -metadata title="…" -metadata artist="Chew Z" \
  -metadata album="…" -metadata track="7" -metadata date="2026" \
  songs/01-07.mp3
```

**192 kbps, not the 32 the narrations use.** A narration is one dry
voice and survives heavy compression. A song does not — the bass, the
room and the saxophone go first. Do not reuse the narration settings.

Read the length off the file, do not estimate it:

```
ffprobe -v error -show_entries format=duration -of csv=p=0 songs/01-07.mp3
```

**Floor it, never round it.** 359.6 seconds is **5:59**. Rounding gives
6:00, and a card that says six minutes for a five-fifty-nine track is
the same class of error as a book card showing another book's reading
time.

## 2. Upload it to Backblaze

Into the existing public bucket `roya-audio`, under `songs/`:

```
https://f005.backblazeb2.com/file/roya-audio/songs/01-07.mp3
```

For a handful of files the web console is the better tool — **B2 Cloud
Storage → Browse Files → roya-audio → songs** and drag them in. No
application key is involved, so there is nothing to clean up afterwards.

If you script it instead, scope the key to `roya-audio` only and
**delete it in the console the moment the upload finishes**. It is in
your shell history from that point on.

**Never overwrite a song in place.** B2 urls carry no cache stamp, so an
overwrite silently reaches nobody who has already played it. A revised
recording goes up under a new catalogue path.

**Check it is really there** before blaming the page: open
`https://f005.backblazeb2.com/file/roya-audio/songs/AA-TT.mp3` in a
browser. A song that will not play on the site has, so far, always been
a file that never reached the bucket or went to the wrong folder.

Every song's address is a whole Backblaze URL in `songs.js`; to move them
to another host, see [HOSTING.md](HOSTING.md) (the songs' download button
also needs the new host to allow the site to fetch from it).

Songs need no `Content-Disposition` header (unlike narrations): the
download button fetches the file and saves it itself, which is why the
website upload is fine here.

## 3. Write the lyric sheet

`songs/AA-TT.json`, an array, one entry per line:

```json
[ { "t": 12.0, "k": "mark",  "x": "Verse 1" },
  { "t": 18.4, "k": "lyric", "x": "Been running from the same old game" } ]
```

`t` is seconds from the start, one decimal. `k` is `lyric` (sung,
highlights) or `mark` (a section label, set small in caps, never
highlights). `x` is the line.

- Time order, and the first `t` is where the voice actually starts.
- A `mark` carries the section name only. The studio direction that
  follows it in the writing file is production material and does not ship.
- Persian lines are stored in Persian, logical order, **with the
  zero-width non-joiner** where it belongs — `می‌دونم`, not `میدونم`.
  Direction is set by the `fa` flag, not by marks in the text.
- A long instrumental is one `mark`, not a run of empties.
- **Brackets in Persian lines are stored in logical order** — `(` first,
  then the words, then `)` — exactly as you would type them. Text lifted
  out of a PDF comes the other way round (the PDF holds the glyphs as
  drawn), and rendered right-to-left it then shows backwards. Swap them
  before shipping; every Persian sheet has been.

**The sheet is read, not followed.** The theatre shows the whole lyric
and the reader scrolls it; no line lights and nothing seeks. The `t`
values are still stored — a read-along can be switched back on in
`renderLyrics()`/`onTime()` in `script.js` once the times are real —
but until then they need only be in order. Spread them evenly from the
first line to just short of `dur`, as every sheet does; do not spend
effort timing them.

Match the house layout: a `mark` for each section (`Intro`, `Verse 1`,
`Chorus`, `Bridge`, `Outro` …), the sung lines under it, no blank
entries, and no production directions.

**Ask for the lyrics.** The words come from the writer. If a song
arrives without them, ask before it goes out; if it
must go out first, say so plainly, and add the sheet as soon as the words
arrive (03-09 went out a few hours ahead of its sheet).

**A song may ship without a sheet.** The player shows a stated empty
state ("No lyric sheet for this one yet") and still plays. Omit the
`lyric` field rather than pointing at a file that is not there.

**Lyrics sent as a PDF.** The text a PDF gives back for Persian is
usually scrambled; read the lines off the page itself. In a right-to-left
paragraph a trailing "…" is drawn at the line's left edge: store it at
the end of the line, where it is read.

## 4. Add it to songs.js

```js
{ cat: "01-15", album: 1, track: 2, title: "What Do I Do With My Hands", dur: 256,
  from: 35,
  audio: "https://f005.backblazeb2.com/file/roya-audio/songs/01-15.mp3",
  lyric: "songs/01-15.json",
  note: "Daena sings this to her baby daughter about the aunt she never met: …" }
```

Keep the entries in the array in playing order, so the file reads the
way the album plays — the page sorts by `track` either way.

`dur` in whole seconds, floored, off the master. `audio` is the **full
url**, exactly as `stories.js` stores a narration — nothing builds it
from parts. `note` is the song's description, shown at the top of its
lyric page; it is also what the share card uses as its description, so
write it to be read cold by someone who has never heard it. Recent notes
run four to six sentences: whose voice it is, the story it comes from,
and why the title. **Get the author's approval on the wording** before
it ships.

A Persian song also takes `fa: true`, a `translit` and an `en`:

```js
title: "بسوزونم", fa: true, translit: "Besoozoonam", en: "Let Me Burn",
```

The `translit` is **for machines** — it becomes the share slug
(`share/song-03-02-besoozoonam.html`) and is permanent for the same
reason the catalogue number is. The `en` is **for readers** — the
English meaning, shown under the title in the tracklist and under the
album title on its page. Nothing on the page shows the transliteration.
A Persian album takes the same three fields.

Persian text is never mirrored. The glyphs order themselves right-to-left
inside the line; the line itself sits at the left like every English one,
and the row — number, play, title, length — reads left-to-right.

**A song inspired by a book takes `from: 35`** — the book's number, and
nothing else. The lyric page prints *Inspired by Roya No. 35 — The
Weight of Her* under the note and links it to that book's card; the
title and address are read from `stories.js`, so they follow the book if
it is ever renamed. Twelve of the twenty-one carry it; a song with no
book behind it simply leaves it out.

**And the book gets a Song pill, with nothing else to do.**
`assets/booksong/` reads every `from:` in `songs.js` and puts a **Song**
button beside that book's Listen button wherever it appears: the Library
card and the phone sheet, About's Pick a mood rows, and the Listen stage
(an outlined pill the size of Listen). Pressing it plays the song in the
bar at the foot of the page without leaving the book. If two songs name
the same book, the first in `songs.js` is the one it plays.

(The older form, `book: 119` with `bookSlug:
"119-the-light-is-yours-to-take"`, is for a song taken straight out of a
book's text; it prints *From Roya No. 119* instead. No song uses it
today.)

**Naming a book in an album's synopsis:** write `[[slug|words]]` —
`[[02-bright-mercy|Bright Mercy]]`. On the page the words are a link to
the book's card; the share pages print the words alone.

**Then update the album: `songs`, `dur` and `syn`.** `songs` is the
count and `dur` the sum of its tracks in seconds (keep the `/* mm:ss */`
comment beside it in step). `syn` is the album blurb, and it counts and
names its songs in words — "Fifteen songs…", "Eight songs in Persian…",
a list of what each is about — so a new song means a new number there and,
for the Persian album, a phrase for the new song in its place in the list.
Get the new wording approved.

### Reordering an album

Change the `track` numbers only — never `cat` — so they run 1, 2, 3 …
with no gaps or repeats, and move the entries in the array to match.
Then raise the stamp (step 6) and rebuild the song share pages (step 7),
because each page names its track.

### A song at the head of an album

A new first song (03-09 joined آروم همین‌جاست as track 1) takes `track: 1`,
and every other song on the album moves down one (01-16 went in the same
way as Minister of Calm's track 3, and the songs from 3 on moved down): change their `track`
numbers, never their `cat`. Put the new entry first in that album's block
of the array, then update `songs`, `dur` and `syn` as above.

### Taking a song off an album

Delete its entry from `songs.js`, renumber the album's `track`s so they
run 1, 2, 3 … with no gap, and lower the album's `songs` and `dur` to
match. Never reuse its catalogue number. Its mp3 on Backblaze and its
lyric sheet can stay where they are; nothing links to them any more.
Then rebuild the share pages and the sitemap, and delete the song's own
page from `share/` on GitHub: `build-song-shares.js` writes pages but
never removes one, so an old link would still open a page for a song
that is gone. (Four Minister of Calm songs went this way on 2026-12-24:
01-02, 01-04, 01-07 and 01-10.)

### Not yet recorded

`SONGS_PENDING` at the foot of `songs.js` holds written songs that have
no recording yet, so they are not lost and get no catalogue number
before their audio exists. Nothing on the site shows them.

## 5. Generate the share page

A shared song opens **on its lyrics**: `#song-AA-TT` loads the song into
the dock and opens the theatre, where the reader can read, press play,
or download. A shared album opens on the album.

```
node build-song-shares.js
```

Writes every page, album and song — 23 today (21 songs, 2 albums). Run it after `songs.js` is
updated and after the stamp is raised, because **the og:image url
carries the stamp** — see the note below. The share picture is the
album's `albums/card/AA.jpg`, the 2D record on black.

## 6. Raise the cache stamp

In `index.html`, **six** lines end in `?v=` and the shared number:
`style.css`, `library/roya-library.css`, `stories.js`, `songs.js`,
`script.js`, `library/roya-library.js`. Raise all six together and move
the version in the header comment. Never move it backwards.

New artwork at a new path does not strictly need it. **Replaced artwork
does** — the stamp is what makes a replaced cover a new address.

**⚠ Upload the newest `index.html` and `songs.js`, never ones from an
earlier delivery.** An older `index.html` takes the stamp backwards and
browsers keep serving the old song order; an older `songs.js` brings back
an old description. Both have happened. If a change "didn't go through",
open the two files in the repository and compare them with the newest
delivery before looking anywhere else.

## 7. Regenerate the feeds and the share pages

```
node build-feeds.js          # sitemap gains the #album- and #song- anchors
node build-song-shares.js    # every page, because the stamp is in og:image
```

`build-feeds.js` also rewrites `feed.xml`; when no book changed, upload
`sitemap.xml` and leave `feed.xml` alone. `build-song-shares.js` touches
nothing but the album and song pages.

**Both, every time the stamp moves.** The book share pages point at an
unstamped cover and that is a known defect — when a book cover is
replaced, Facebook and LinkedIn keep serving whatever they scraped
first. The song pages do not repeat it, and the price is regenerating
them whenever the number changes.

---

## Adding a whole album

1. Take the next album number. It is permanent.
2. Make the artwork — see *Album artwork* below.
3. Add the `ALBUMS` entry, including `order` — where it sits on the shelf,
   which is not the same thing as its number.
4. Then steps 1–7 above for each song on it.

---

## Album artwork

Each album has two source pictures: a **3D record** (the sleeve as an
object, on black) and a **2D sleeve** (the flat square art). Four files
come from them, and the page never asks for anything else:

| file | size | made from | where it shows |
|---|---|---|---|
| `albums/AA.jpg` + `.webp` | 1536 × 1024 | the 3D record | the shelf and the top of the album page |
| `albums/flat/AA.jpg` | 1200 × 1200 | the 2D sleeve | the square master |
| `albums/flat/AA.webp` | 560 × 560 | the 2D sleeve | the player's chip and the blurred backdrop behind the lyrics |
| `albums/card/AA.jpg` | 1200 × 630 | the 2D record, centred and letterboxed on black | the share preview of every album and song link, and only that |

- **The 3D record gets a slight fade to black on all four edges** (about
  6% deep), so it melts into the page instead of sitting on it as a
  rectangle.
- **The page adds its own fade on top**: a radial mask on `.rec-item-art`
  in `style.css`. If an edge still looks too dark after the image is
  right, it is that mask, not the picture — loosen its stops there.
- **The 2D sleeve must be square.** If it comes back a little off, trim
  empty paper from the long sides rather than stretching it.
- **The 3D and 2D should be the same drawing.** The 2D is what the player
  chip, the lyric backdrop and every share preview show, so a mismatch
  means visitors see two different sleeves for one album.
- **Replacing art at the same paths needs the stamp raised** (step 6) and
  the song share pages rebuilt (step 7), or browsers and link previews
  keep the old pictures.
- Album 2's files are still in the folders; the album was retired and
  nothing asks for them.

## Persian titles and the phone layout

- A Persian song title in the tracklist is set a step larger than the
  English ones (`.rec-trk-t.fa .rec-trk-name` in `style.css`, desktop and
  phone), because Persian at the same size reads visibly smaller. Keep
  the two looking the same size by eye when touching either.
- On a phone (≤ 46rem) the lyric page pins only the title and the
  *Inspired by* line; the song's note is written into the lyric sheet
  itself, in a quiet box at the top (`#recThNoteIn`, filled by
  `renderLyrics()`), and scrolls away with the words. Lyrics are set at
  1.44rem there. A long note therefore costs nothing on a phone.

---

## Before you call it done

- [ ] **Every card shows that song's own length.** Check three against the masters, including the shortest and the longest.
- [ ] Every `audio` url returns 200 and plays from the start.
- [ ] Album totals equal the sum of their songs, and the blurb's count is right.
- [ ] Lyric sheets: first line lands on the voice, nothing sits past `dur`.
- [ ] Persian renders right-to-left, zero-width non-joiners intact.
- [ ] Every share link's `og:image` returns 200 **with the current stamp on it**.
- [ ] `#album-AA` and `#song-AA-TT` both open the right thing **from a cold load**, not just from inside the site.
- [ ] Rendered at 1440 and 393: no broken requests, no horizontal scroll.
- [ ] *Inspired by* links to the right book, and that book shows the Song pill (card, About, Listen).
- [ ] The lyric sheet is there, or the writer knows it is not yet.
- [ ] The dock survives a view change.

## Up next (the queue)

Nothing to add per song — it comes for free. Every tracklist row has a
`+` (`.rec-trk-add`) that lines the song up; the player bar's last
button (`.rec-dock-q`, right of +15) opens the **Up next** panel above
the bar, with a count badge. Rows there have a six-dot grip on desktops (drag
with the mouse; arrow keys when it has focus) and up/down arrows on
phones, a × to take the song out, and the title plays it at once. When a song ends the
first one waiting plays; when the list is empty the album rolls on as
before. The **next** button in the bar (`data-act="skip"`, right of
play) follows the same rule — queue first, then the album's next track —
and at the end of an album it rolls round to track one. The bar shows
one time, on the right, counting down to the end of the song
(`#recTot`; there is no elapsed time). The list lives in `queue` (an array of `cat`s) inside the
Records IIFE in `script.js`, for the visit only. The panel is part of
`#recDock`, so it travels with the player and closes with it.

## Three things that will catch you

**The Library is the home screen and cannot be closed.** `closeLibrary()`
begins `if (HOME && !force) return`. So the Record Room is not a panel
over the Library — it is mounted *inside* it, as a view of its own.
`#records` in `index.html` is only a parking spot: `script.js` lifts
`#recBody` out of it and inserts it straight after the Library's own
nav (`nav.dnav` on a desktop, after `.mob-head` on a phone), and puts
the `rec-view` class on `#royaLibrary`, which hides the Library's own
body for the duration. That is why the reader sees the same header on
Songs as on About or Listen, with Songs underlined. Any press on the
Library's own chrome — a header, the series rail, the search — is the
reader leaving, and the body goes back to its parking spot. The
Library redraws its whole stage on many actions (a sort, the sound
toggle); the MutationObserver puts the body back each time.

One consequence: inside the Library, `#royaLibrary button { font:
inherit; text-align: left }` outranks any single-class rule. Every
`.rec-*` selector in `style.css` is therefore written twice, once plain
and once as `#royaLibrary .rec-*`, so the section's own styling wins
whichever side of the Library it is on. Keep doing that for new rules.

**Never put `data-rec` on anything.** The Library's own click handler
treats every `[data-rec]` on the page as a book card (`data-rec="${b.n}"`)
and redraws itself for book `NaN` — which threw the Record Room out of
the page, reset the scroll and left the page unable to scroll at all.
The section's controls are `data-act`. Before adding any `data-` name,
grep `library/roya-library.js` for `closest("[data-…]")`; it claims
thirty-odd of them.

**The download button needs a CORS rule on the bucket.** The `download`
attribute is ignored across origins, and B2 refuses
`b2ContentDisposition` on a public url. So the button fetches the file
and hands the browser a blob to save, named for the song — and a fetch
from chewzfiction.com is only allowed if the bucket says so. In the B2
console: **Buckets → roya-audio → Bucket Settings → CORS Rules**, allow
downloads from `https://www.chewzfiction.com` and
`https://chewzfiction.com` (or "all origins"). Until that is set the
fetch fails and the button falls back to opening the file in a new tab,
as it did before.

**The fifth nav header is injected at runtime.** About, Library, Listen
and Notes come from `SECTIONS` inside `library/roya-library.js`, which is
cut from the sandbox by `build-integration.py` and is **not in this
repository** — anything written there dies at the next build. So Songs is
added by `script.js`, in each nav's own markup, behind a MutationObserver,
because both navs are rebuilt on every view change. The guard is the
`data-view`: if the sandbox ever ships a Songs section, the injection
stands down by itself.

**The audio is never in the repository.** GitHub Pages caps a single file
at 100 MB and is not a media host. Twenty-one songs at 192 kbps are
about 150 MB, and they belong on B2.
