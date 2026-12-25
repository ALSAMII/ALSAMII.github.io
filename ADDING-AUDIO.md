<!-- Version 7 · last updated 2026-12-24 18:40 PST — forty-one narrations, about 134 h (Nos. 128–130 added; Nos. 125–130 for adult readers; 126–130 open in Chew Z's own voice); the Listen stage's outlined Listen pill with the time inside, and the Song pill; the re-cut file names.
     Before: Version 6 · 2026-12-16 14:39 PST — Nos. 125 and 127 narrated with ElevenLabs from an edited audio script, the read-along carried from the script to the book (see "Narrated from an edited script"); 38 narrated books.
     Version 5 · 2026-12-11 10:11 PST — books for adult readers: recorded locally, the 18-second adult intro, the read-along built from the recording's own timings, the mp3 at 48 kbps, the reader files on Backblaze (roya-audio/read/), the question before play; 36 narrated books; five recordings missing Content-Disposition; HOSTING.md.
     Version 4 · 2026-11-30 06:50 PST — 35 narrated books listed; the Listen stage described; the
     grep guard's expected counts corrected (35 / 37); re-cut recordings as NN-v2.mp3; check-book run from a Codespace.
     Version 3 · 2026-11-25 07:55 PST — every recording has its own share page (share/listen-NN-slug.html); run build-share-pages.js after adding one.
     Earlier: uploads go through bash upload-audio.sh; check-book.js asks the bucket for Content-Disposition; audio on Backblaze B2; uploads must set Content-Disposition;
     runtime and the stale-copy hazard documented. SONGS ARE A DIFFERENT THING —
     see ADDING-A-SONG.md. -->
# Adding a narration

**This page is a book's reading voice, not a song.** A narration is mono,
32 kbps, lives at `NN.mp3` in the root of the `roya-audio` bucket, and
attaches to a book through `stories.js`. A song is stereo, 192 kbps,
lives under `songs/` in the same bucket, and belongs to `songs.js` — see
[ADDING-A-SONG.md](ADDING-A-SONG.md). They share a bucket and nothing
else; do not reuse these encode settings for music, or the bass and the
room go first.

Two things a book can have, independently of each other:

1. **A download link.** Set `audio: "https://f005.backblazeb2.com/file/roya-audio/NN.mp3"` on the book
   in `stories.js`. That alone puts an Audio icon under Read/PDF in its
   row, linking to the file. Nothing else changes.

   **The recordings do not live in this repository.** They are on
   Backblaze B2, in the public bucket `roya-audio`, and the `audio` field
   carries a whole address rather than a path. `script.js` uses the field
   raw, and `roya-library.js` tests for an absolute address by name and
   leaves it alone, so nothing in the code had to change for this.

2. **The synced, highlighted read-along** inside the Read view — a play
   bar, and the sentence being read lights up as it plays. This needs one
   more file, `read/NN.sync.json`, built from the recording by the script
   below. Without it, `audio` still works as a plain download; the reader
   just doesn't get the in-page player.

Neither is tied to publishing the book. A novella that went up two years
ago can gain a recording tomorrow, and nothing else about it changes.

**Since 2026-12-11 the site no longer depends on the header.** The module
`assets/dlsave/dlsave.js` catches every click on a narration link, fetches
the file itself and saves it under the book's name ("Chew Z - Title (No. NN).mp3"),
so Download saves even a file uploaded through the Backblaze website. It needs
the bucket's CORS rule for chewzfiction.com, which is already there. If the
fetch fails, the link opens the file as before. The paragraph below still
holds for anyone opening a recording's address directly, and
`node check-book.js` still reports a missing header, now as the lesser fault.

**Upload with `bash upload-audio.sh NN` where you can; the website upload is now acceptable.**
The website cannot set `Content-Disposition`, and a file without it makes
**Download the recording** play the book in a browser tab instead of saving
it. That is how Nos. 107, 108 and 113 shipped on 2026-10-14; nobody noticed
until 2026-11-03. The script always sets the header and reads it back from
the bucket before it reports done. A file already in the bucket without it
is repaired in place, with no re-upload, by `bash upload-audio.sh --fix NN`.

**Then run `node build-share-pages.js`** and upload the new
`share/listen-NN-slug.html` it writes. That is the page the Share button on
the Listen stage hands out: the book's own cover in the preview, a title
that says *read aloud*, and a redirect to `#listen-NN-slug`, which opens
Listen with that book on the stage. Without it the button shares a 404.

**When you are done, run `node check-book.js NN` in a Codespace.** It
verifies the address is a whole URL rather than a repo path, and then asks
the bucket what it actually sends: `audio/mpeg`, and `Content-Disposition:
attachment`. Both failures are silent on the page, so this is the only place
they show. From a machine that cannot reach Backblaze it reports a WARN
rather than a pass; that is not a pass, so run it where the network works.

## Where it shows up

`audio` is read in four places, and adding the one field lights all
four at once:

- **The shelf row** — an Audio control beside Read and PDF, linking
  straight at the file.
- **The Read view** — the play bar, if the sync file is there.
- **The Listen view** — the book joins the stage and strip: its pair
  render large on the stage, its synopsis, an outlined **Listen** pill with
  the running time inside it (`LISTEN · 13H 49M`; on a phone the time sits
  under the word), a matching **Song** pill if a song comes from the book,
  *Read instead*, and **Share**, which hands out
  `share/listen-NN-slug.html`. Every narrated book is in the strip
  beneath, newest first by default, with a series filter.
- **The book's record in the Library** — a small panel headed *Narrated*,
  offering **Listen here** (which opens the book and starts playing) or
  **Download the recording**. Its wording changes on the book's `synced` field: set
  `synced: false` and it promises only that the recording plays while you
  read at your own pace, rather than that the sentence lights up. Leave
  `synced` off and it assumes the highlighted read-along, which is right
  whenever `read/NN.sync.json` exists.

## ⚠ `runtime` is a second field, and nothing derives it

```js
audio:   "https://f005.backblazeb2.com/file/roya-audio/NN.mp3",
runtime: 246,
```

**`runtime` is the length of the recording in whole minutes**, and it is the
only figure the Listening Room has. Leave it out and the book still lists —
it simply shows no length, and sorts last under *Shortest* and *Longest*,
which both read `runtime` directly. Nothing on the site measures the file:
the number is believed.

Get it from the file rather than from memory:

```
ffprobe -v error -show_entries format=duration -of csv=p=0 assets/audio/NN.mp3
```

That prints seconds. **Floor it to whole minutes** — every figure in the
catalogue is floored, so No. 102's 14,778 s (4 h 06 m 18 s) is `runtime: 246`,
not 247. The player shows the true length to the second, so a rounded-up
`runtime` makes the card and the bar disagree by a minute for no reason.

Three things read a length, and they are not the same quantity. Keep them
straight or they look like a bug:

| where | what it shows | comes from |
|---|---|---|
| Listening Room, under the cover | `4H 06M` | `runtime` in `stories.js` |
| the player's bar | `0:19 / 4:06:18` | the mp3's own duration |
| the card, beside the title | `3.5 hours read` | `words`, at 200 wpm — the **text**, not the recording |

The first two are the same number and must agree. The third is a different
measurement and is expected to differ: No. 102 reads in about 3 h 16 m and
plays in 4 h 06 m.

## ⚠ Never edit `stories.js` from an old copy

**The mp3s are not in the repository.** A `stories.js` edited from a copy
that predates the move to B2 will put back `assets/audio/NN.mp3` paths that
no longer resolve, and **every narration stops playing with nothing in the
console, nothing broken on the page and nothing in any build output.** It
happened on 2026-10-06: a `stories.js` was regenerated to add one book, and
carried nineteen reverted audio lines with it. A reader found it, not a check.

Before publishing a `stories.js` you did not just edit in place:

```
grep -cE '^[[:space:]]*audio:[[:space:]]*"https://' stories.js   # expect 38 (2026-12-16)
grep -nE '^[[:space:]]*audio:[[:space:]]*"[^h]'    stories.js    # expect nothing
```

The first number grows with every narration: it should equal the count in
*Which books are narrated* below. Anchored on the field rather than on
the address, deliberately: a plain `grep -c f005.backblazeb2.com` returns
37, because this file names the bucket twice more in its own comments, and a guard that reports a wrong
number is worse than no guard.

`node check-book.js NN` tests the same thing per book, and the whole
catalogue with no argument.

## Which books are narrated

As of 2026-12-24, forty-one books carry `audio`, about **134 h** in all,
and every one has its sync file:

**2**, **4**, **5**, **6**, **7**, **8**, **9**, **11**, **12**, **13**,
**19**, **22**, **26**, **31**, **35**, **40**, **48**, **52**, **68**,
**70**, **75**, **77**, **78**, **79**, **82**, **87**, **89**, **91**,
**102**, **106**, **107**, **108**, **113**, **117**, **119**, **125**, **126**, **127**,
**128**, **129** and **130**.

Nos. 125–130 are books for adult readers: their sync files are on
Backblaze, not in `read/`. Nos. 126–130 open in Chew Z's own voice (the
synopsis, then a note from the author) before the narration. See *Books for adult readers* below.

**Every recording sends `Content-Disposition`** (checked 2026-12-24 with
`node check-book.js`: no failures), so every Download button saves the
file. A new upload must too — `bash upload-audio.sh NN` sets it; a file
put up any other way is mended in place with `bash upload-audio.sh --fix NN`.

Nos. 117, 119 and 127–130 point at `NN-v2.mp3`, and No. 126 at
`126-v3.mp3` — re-cuts, uploaded under a new
name rather than over the old file (see *Audio is NOT cache-busted*).

Book 1 is the odd one out: `read/01.sync.json` is still published, but
its recording was never wired up — the `audio` field went missing in the
retitle from *The Memory Liturgy* to *Quiet Street to the Long Evening* —
and the orphaned mp3 was deleted on 2026-10-05. If that narration is
still wanted, upload it to the bucket and add the one line.

### Every recording so far opens with music

Every recording begins with an intro cue of roughly eleven seconds, and
**it is not the same length in any two books** — across the first
sixteen measured the gap between the music ending and the first word runs
from 10.4s to 14.8s, and **not one of them is actually 11.0**. Measure it
per book rather than assuming eleven; the value used for each:

| book | `--intro` | | book | `--intro` |
|---|---|---|---|---|
| 2 | 12.9 | | 19 | 11.7 |
| 5 | 14.2 | | 22 | 13.4 |
| 8 | 12.8 | | 26 | 14.0 |
| 9 | 13.7 | | 31 | 12.6 |
| 11 | 11.9 | | 40 | 11.7 |
| 12 | 11.5 | | 52 | 12.2 |
| 13 | 14.8 | | 78 | 11.2 |
| 19 | 11.7 | | 89 | 13.2 |
|  |  | | 102 | 11.3 |

The table stops at No. 102; later books were measured the same way, book
by book, and their values sit in the build notes rather than here. To
measure a new one, find where the music stops and the voice starts:

```
ffmpeg -hide_banner -ss 0 -t 32 -i recording.mp3 \
       -af "silencedetect=noise=-38dB:d=0.3" -f null -
```

The first `silence_start` is the music ending, the first `silence_end`
is the voice beginning. Use the midpoint. Cutting slightly early is
harmless — the aligner absorbs a little silence — but cutting into the
first word is not.

## Books for adult readers

**Nos. 125–130.** A book marked `adult: true` in
`stories.js` is narrated, hosted and read along to differently in five
ways. The site side is here; the recording standard (voice, sound,
pronunciation, the opening) is `roya-adult-audiobook-canon.md`, which
lives with the production canon in `Claude Exchange/Out/Project files/`,
not in this repo.

**1. It is recorded locally, never by an outside voice service.**
ElevenLabs' usage policy bans erotic material of the kind these books
contain, and a flagged book puts the whole account at risk. So the whole
book is read by local voices (Kokoro) on Claude's side: Onyx, slowed and
darkened, for the narration, and, in No. 126, a second voice (a Nicole and
Kore blend) for the one chapter told in the first person by a woman.
Nothing about the site depends on how it was recorded.

**2. It opens with the adult intro, not the house piano.** Eighteen
seconds of a dark cello cue (2 s fade in, 2 s fade out), then the title,
*Roya Publication number …*, *By Chew Zee*, an adult-listeners line, the
synopsis, the author's note and the book. For No. 126 the first word comes
at **18.75 s**.

**3. Its read-along is built by the recording, not by
`build-audio-sync.py`.** The voice is generated sentence by sentence, so
the exact start and end of every take is known when the book is recorded
and the read-along is written from those times: no aligner, no `--intro`
to measure. The file has exactly the shape described in *What the sync
file looks like* (`duration`, and `blocks` of `i` and `sentences`), with
`i` indexing the same `read/NN.json` that was built with it. **Upload the
reader text and the read-along together**: a sync file built against a
different reader text highlights the wrong sentences.

**4. Its files sit on Backblaze, all of them:**

```
roya-audio/126-v2.mp3            the recording (bucket root; v2 is the re-voiced cut of 2026-12-11)
roya-audio/pdfs/126.pdf          the PDF
roya-audio/read/126.json         the reader text
roya-audio/read/126.sync.json    the read-along
```

The two `read/` files never go in the repo; `assets/bookmeta/bookmeta.js`
sends the reader's requests for them to Backblaze (`READ_BASE`). The JSON
files can go up through the Backblaze website (they are fetched by
script, and the website sends them as `application/json`). **The mp3 goes
up with `bash upload-audio.sh NN`**, like every narration, or Download
plays it instead of saving it. No. 126's first cut went up through the website
without the header. Its re-voiced cut is `126-v2.mp3`, which `upload-audio.sh`
does not name, so it goes up with the `b2 file upload` command in *Audio is NOT
cache-busted* (target `126-v2.mp3`, `filename="126-v2.mp3"`).

**The mp3 is 48 kbps mono at 24 kHz**, not the catalogue's 32k: about
119 MB for 5 h 30 min. The production keeps it that way; nothing on the
site depends on the bitrate.

**5. It asks before it plays.** The first play of an adult book's
narration, from Listen or the reader, raises the same *I'm 18 or over*
question as opening it. That is in `bookmeta.js` too.

**Replacing an adult recording:** upload the new mp3 as `NN-v2.mp3`
(as for any re-cut), point `audio:` at it and update `runtime`; upload the
new `read/NN.json` and `read/NN.sync.json` over the old ones; then raise
`READ_V` in `assets/bookmeta/bookmeta.js`, its header and its `?v=` in
`index.html`. Without the raise, returning readers get the old text from
their own cache against the new recording, and the highlighting drifts.

`node check-book.js NN` checks all of it: the recording's type and
disposition (step 6), the PDF (step 7), and for adult books the bucket's
reader text, its reading time, the read-along beside it, and that the
read-along's length matches `runtime` (step 8).

### Narrated from an edited script (Nos. 125 and 127)

Nos. 125 and 127 are adult books narrated with ElevenLabs from an **audio
script**: the book with its explicit passages taken out, so the service
would voice it. The recording therefore follows the script, not
`read/NN.json`, and aligning it straight against the book would drag
every timing after the first cut. Their read-alongs were built in two
steps instead: the recording aligned against the script's sentences
(aeneas, the same settings as `build-audio-sync.py`), then each book
sentence given the time of its own words found in order in the script.
A book sentence the recording leaves out gets no time; a block none of
whose sentences is read is left out of the sync file and renders plain,
without a highlight. Sentence starts were then moved to the pause just
before each one, so the highlight lands on the breath, not mid-word.

Everything else is as for any adult book: the mp3 at 48 kbps mono 24 kHz
in the bucket root, `read/NN.sync.json` beside the reader text on
Backblaze, never in the repo. The cello intro runs to about 17 s.

## ⚠ Audio is NOT cache-busted

Every other asset on the site goes through `stamped()` in `script.js` and
picks up the `?v=` number. **The audio does not** — `stamped()` returns an
absolute address untouched, by design, and `script.js` sets both the
download link and the player's `src` to the bare `s.audio` value. So
**replacing a recording at an address that already shipped will not reach
anyone who has played it once.** If a narration has to be re-cut, upload
it under a new filename rather than overwriting, or accept that returning
listeners keep the old one. The house name for a re-cut is `NN-v2.mp3`
(then `-v3`): point `audio:` at it and keep `runtime` in step.
`upload-audio.sh` always names the file `NN.mp3`, so a `-v2` goes up with
the `b2 file upload` command under *Uploading to the bucket*, with the
target name and the `filename=` in the disposition changed to match.

## Building the sync file

```
python3 build-audio-sync.py NN /path/to/recording.mp3
```

The two arguments are the book number and the source file. The options
worth knowing:

| option | default | what it's for |
|---|---|---|
| `--intro N` | `0.0` | seconds of music or announcement before the text starts, so the aligner doesn't try to fit words to it |
| `--bitrate` | `48k` | the compression target. Every shipped recording is **32k** — pass `--bitrate 32k` to match them, or see *A note on hosting* for why 48k is now affordable |
| `--no-compress` | off | keep the source encoding, write the mp3 as-is |
| `--align-audio` | — | align against a different file than the one shipped, for a recording whose clean take and final mix differ |
| `--duration` | — | state the length rather than letting ffmpeg probe it |
| `--dtw-margin`, `--mfcc-shift` | — | aeneas tuning, for a recording the aligner struggles with |
| `--keep-workdir` | off | leave the intermediate files for inspection when something has gone wrong |

This does three things:

- Aligns the recording against `read/NN.json` (the text `build-reader.py`
  already pulled from the PDF) sentence by sentence, and writes
  `read/NN.sync.json`.
- Recompresses the recording for the web — mono, clean for spoken word —
  and writes it to `assets/audio/NN.mp3`. **That file is a staging copy
  and must not be committed.** `assets/audio/*.mp3` is in `.gitignore`
  for exactly this reason. Upload it to the bucket; the address, not the
  path, is what belongs in the `audio:` field.
- Prints the size before and after, so you can see what it did.

Run `build-reader.py NN` first if `read/NN.json` doesn't exist yet.

Then upload it, with the content type set explicitly:

```
b2 file upload --content-type audio/mpeg \
  --info b2-content-disposition='attachment; filename="NN.mp3"' \
  roya-audio assets/audio/NN.mp3 NN.mp3
```

and add to that book's entry in `stories.js`:

```js
audio: "https://f005.backblazeb2.com/file/roya-audio/NN.mp3"
```

That's it — the reader picks up the sync file automatically for any book
whose `audio` field points at a file it can find a matching sync file for.

## Why sentences, not words

The first version of this synced word by word — a recording run through
[aeneas](https://github.com/readbeyond/aeneas) (which synthesizes the
given text with eSpeak and lines it up against the real audio) split into
one fragment per word. On a test paragraph, roughly half the words
collapsed onto the exact same timestamp as their neighbors: short, common
words — "to," "a," "we," "the" — don't carry enough distinct sound for
the aligner to place a boundary between them, so it gives up and stamps a
run of five or six of them at once. The highlight would have frozen,
then jumped, over and over, through every book.

Aligning in whole sentences instead never failed this way — not once,
across a full 69-minute book, 355 sentences, zero collapses. That's the
unit `build-audio-sync.py` uses. (A middle ground — 3-word phrases,
mechanically aligned then interpolated to the word — also came out clean
in testing, if word-level highlighting is wanted badly enough later to
be worth the extra fragility. Sentence level is the one actually
shipped.)

## What the sync file looks like

```json
{
  "duration": 4152.6,
  "blocks": [
    { "i": 1, "sentences": [
      { "html": "None of us chose the memories we started out with.", "start": 3.04, "end": 8.0 },
      { "html": "A name, a language, a grief...", "start": 8.0, "end": 31.96 }
    ]}
  ]
}
```

`i` is the block's index in `read/NN.json` — headings included, so a
block can be skipped (see below) without shifting anything else out of
place. `html` is the original text for that sentence, italics and all;
`start`/`end` are seconds into the recording.

A block is occasionally left out of the sync file entirely — usually one
where an `<em>` run crosses what looks like a sentence boundary in a way
the script couldn't cleanly separate. That block still reads fine, it
just won't highlight; everything else in the book is unaffected.

**A bug this caught, worth knowing about if a future book's reading
type ever looks wrong out of nowhere:** an earlier version of the
script could hand back a sentence with an `<em>` that opened but never
closed — well-formed on its own inside the JSON, but the moment the
page concatenates every block into one string, an unclosed `<em>`
doesn't stay local. A browser reconstructs it through every block that
follows until some later `</em>` happens to close it, so one bad
sentence could italicise the rest of the book from that point on. Book
1 had sixteen of these. Fixed now — `build-audio-sync.py` checks its
own output for exactly this before it writes the file, and warns if it
ever finds one again.

## What this needs installed

Already set up in this environment:

- **aeneas** (`pip install aeneas`) — the alignment engine. Needs
  **espeak-ng** and **espeak** (`apt-get install espeak-ng espeak
  libespeak-dev`) and **ffmpeg**.
- A one-line patch is applied automatically, in-process, every time
  `build-audio-sync.py` runs — no need to touch the installed aeneas
  files yourself. (aeneas's vendored WAV reader calls a numpy function
  that numpy 2.x removed; the script patches around it at import time.)

If running this on a different machine for the first time, install
those three packages first; everything else `build-audio-sync.py` does
is check the pip/apt packages are present and this document explains
what they're for.

## Where the recordings live

(Moving them to another host: every line that names Backblaze, and what a
new host has to send, is in [HOSTING.md](HOSTING.md).)


**Backblaze B2, public bucket `roya-audio`.** Not this repository.

| | |
|---|---|
| address | `https://f005.backblazeb2.com/file/roya-audio/NN.mp3` |
| moved | 2026-10-05, nineteen recordings, 605 MiB |
| repository after | **390 MiB — 38% of the 1 GB Pages limit** |
| cost | pennies a month; 10 GB of storage is free |

### How it got here

The audio was in `assets/audio/` until the repository reached 995 MiB
against the 1 GB hard limit GitHub Pages puts on a published site. Two
options were on the table: re-encode everything smaller, or move the files
off the repository.

Re-encoding was measured and rejected. Dropping the nineteen from 32k to
Opus 16k — the most aggressive setting that is still listenable — would
have taken the repository to 720 MiB, which is roughly ten more books
before the same conversation. At 104 books all narrated it would be about
3.5 GB of audio, three and a half times the entire allowance. No encoder
setting survives that. Moving the files off was the only option that
scales, and it also takes the audio off the Pages bandwidth meter, which
has a soft 100 GB/month limit.

### ⚠ GitHub Releases was tried first, and does not work

Release assets look ideal: they do not count toward the published site
size, GitHub documents no bandwidth cap on them, and the range requests a
scrub bar needs are honoured. The nineteen files were uploaded to a
release tagged `narrations` and the site was pointed at them.

**It plays in Chrome and fails in Safari.** GitHub serves every release
asset as `Content-Type: application/octet-stream` and gives no way to
change that. Chrome treats the content type as a hint and sniffs the bytes;
Safari treats it as the answer and refuses. Half the readers of a book site
are on Safari and every iPhone is.

The release still exists and is worth keeping — it costs nothing, is not
part of the published site, and is a second copy of the first nineteen
recordings somewhere other than B2. Later recordings are on B2 only.

### ⚠ The rule this leaves behind

**Any host for these files must send `Content-Type: audio/mpeg` and
`Content-Disposition: attachment`, and the test for both must be run in
Safari.** That is the whole requirement. B2
sends whatever you set at upload, which is why every upload command on
this page passes `--content-type audio/mpeg` explicitly rather than
trusting detection.

Testing in Chrome proves nothing about this. It was tested in Chrome
first, passed everything including seeking, and was declared sound — and
was wrong.

The other half of the test is **seeking**: a host that will not answer a
range request leaves the scrub bar dead and the read-along drifting. Both
checks live in the *Audio Host Check* page; run it against one uploaded
file before moving the rest.

### ⚠ The download control needs `Content-Disposition`

**Download the recording** is an `<a href download>`, and **the `download`
attribute is ignored on a cross-origin link** in every browser. Now that
the files live on another host, that attribute does nothing: the click
just navigates, and a browser handed `Content-Type: audio/mpeg` plays the
file in a bare tab instead of saving it.

The only thing that makes it save is the **server** sending
`Content-Disposition: attachment`. On B2 that is set at upload, as file
info:

```
--info b2-content-disposition='attachment; filename="NN.mp3"'
```

B2 returns that verbatim as the `Content-Disposition` header. **Every
upload command on this page passes it, and an upload without it ships a
file whose download button plays instead of downloads.**

Two things not to reach for:

- B2's `b2ContentDisposition` query override **requires an auth token**,
  so it cannot be used on a public link.
- Changing the site's JavaScript cannot fix this. No attribute or
  handler overrides the host's own header; the fix has to be on the file.

`attachment` does **not** break playback — this was checked in Safari on
book 40 before the other eighteen were re-uploaded, and *Listen here* still
streams. The player fetches the file rather than navigating to it, so the
header never reaches it. Seeking was not re-tested afterwards; the
disposition header has no bearing on range requests, but if a scrub bar ever
looks dead, rule it out with the *Audio Host Check* page rather than
assuming.

When a new file goes up, check **both** halves in Safari: that it plays, and
that the download control saves instead of playing.

### Bitrate

Every shipped recording is **32kbps mono, 22.05kHz**, which is clean for a
single unaccompanied voice. The script's default is `48k`, so pass
`--bitrate 32k` to match the existing catalogue. Encoding by hand:

```
ffmpeg -i source.mp3 -ac 1 -ar 22050 -b:a 32k -map_metadata -1 assets/audio/NN.mp3
```

Worth knowing: the size pressure that forced 32k is gone. B2 charges
roughly nothing for this much audio, so 48k is affordable again for new
recordings if the quality is worth it. The only cost of mixing the two is
that the catalogue stops being uniform.

## Uploading to the bucket

One file, from a Codespace terminal:

```
bash upload-audio.sh NN
```

It asks for the key ID and the application key one at a time (the key is
**31 characters**; the script refuses anything else, which is what a short
copy looks like), uploads with the right type and disposition, and reads
the header back from the bucket. The command it runs, if you ever need it
by hand:

```
b2 file upload --content-type audio/mpeg \
  --info b2-content-disposition='attachment; filename="NN.mp3"' \
  roya-audio assets/audio/NN.mp3 NN.mp3
```

Authorise first with `b2 account authorize` and an application key scoped
to the bucket (B2 → **Application Keys**). The key is shown once. Delete it
when you are done — it ends up in shell history.

Older versions of the CLI spell this `b2 upload-file --contentType ...`.

**Do not upload through the B2 website.** It sets `audio/mpeg` from the
extension but gives you **no way to set the content disposition**, so a file
uploaded that way plays instead of downloading. If one ever goes up that way,
`bash upload-audio.sh --fix NN` repairs it in place, and `node check-book.js NN`
will keep failing until it has.

## ⚠ numpy 2.x breaks the aligner

`build-audio-sync.py` needs **numpy 1.x**. aeneas ships a compiled C
extension (`aeneas.cmfcc.cmfcc`) built against numpy 1.x; under numpy 2
it fails to import, and aeneas silently falls back to its pure-Python
MFCC, which does not crash — it just runs so slowly a two-hour book will
not finish. If an alignment seems to hang, this is why. Check with:

```
python3 -c "from aeneas.globalfunctions import can_run_c_extension as c; print(c())"
```

`False` means the fallback. Fix with `pip install "numpy==1.26.4"`. With
the C extension working, a four-hour book aligns in about ninety seconds.
