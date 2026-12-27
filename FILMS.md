<!-- Version 2 · last updated 2026-12-27 08:57 PST — About v13 (chewz-intro-v13.mp4, 3:25): the Notes / back-room part, the cuts in films8.py, and a warning not to paste the pause marks into ElevenLabs. -->
<!-- Before: Version 1 · last updated 2026-12-26 13:00 PST — new: how the four introduction films are made, from the narration to the upload, and how to make them again. -->

# The introduction films

Four short films explain the site. Each opens from a slim pill with a play
circle: About's brushstroke band ("How to find your way around"), and the
pills at the top of the Library, the Listening Room and Songs. This file has
everything needed to make them again, for example after the site changes
its look.

They are made by **filming the live site in a headless browser** and
**assembling the frames to the narration** with a small Python compositor. No
video editor is involved. All the tools are in [`tools/films/`](tools/films/).

---

## 1. What exists today

| Film | Backblaze file (bucket `roya-audio`, top level) | Length | Still (in `assets/intro/`) |
|---|---|---|---|
| About: *How to find your way around* | `chewz-intro-v13.mp4` | 3:25 | `intro-poster-v8.webp` |
| Library: *How the Library works* | `How the Library works v9.mp4` | 0:37 | `intro-poster-library-v8.webp` |
| Listening Room: *How the Listening Room works* | `How the Listening Room works v9.mp4` | 0:36 | `intro-poster-listen-v8.webp` |
| Songs: *How the songs work* | `How the songs work v8.mp4` | 0:17 | `intro-poster-songs-v8.webp` |

- **Format:**
  - Picture: 3840×2160 (4K), 30 frames a second, H.264 High, `yuv420p`, CRF 15, preset `medium`, `+faststart`.
  - Sound: AAC 256 kb/s.
  - Size and bitrate: about 12 Mb/s, so the About film is about 300 MB.
- **`assets/intro/intro.js`** names each film (`src`), its still (`poster`) and the running time shown on its pill (`meta`). Raise its `?v=` in `index.html` whenever it changes.
- **Never upload over an old film.** Every re-cut gets the next number (`chewz-intro-v13.mp4`, `How the Library works v10.mp4`, …). Browsers and Backblaze keep files cached for 30 days, so a film uploaded over an old one keeps playing the old one for weeks.
- **Upload to Backblaze first, then GitHub**, so the site never points at a film that isn't there yet.

---

## 2. The narration

The voice is **Chew Z's own, made with ElevenLabs** (a voice clone). Each
film is one continuous recording. The pictures are timed to the recording,
not the other way round: re-record, and the timings are refitted.

### 2.1 Recording

1. In ElevenLabs, make one project per film and paste that film's script.
2. **Break tags (`<break time="1.0s" />`) are read aloud if pasted into the project editor.** Use one of these instead:
   - **Plain text:** one sentence per line, with a blank line between paragraphs. Line breaks and full stops make the pauses.
   - **Pause chips:** one paragraph per line, then put the cursor after a sentence and use ElevenLabs' **Insert pause** (⏸).

   **Never paste the ⏸ marks themselves** (⏸0.8, ⏸1.0). On 27 December they were read aloud ("zero point eight"), and the five spoken marks had to be cut out of the Notes paragraph by hand (§2.3).

   The pause lengths in the scripts are a guide. The pictures are cut to whatever the recording does.
3. Export each film as a WAV named for its film (`about`, `library`, `listen`, `songs`) and drop it in `Claude Exchange/In`.

### 2.2 The scripts

These are the scripts as recorded. The pauses (⏸) are where the picture
moves on. Differences between this text and the final recording are small;
**the authoritative narration is the sound of the films on Backblaze**, and
`tools/films/recover-sources.sh` extracts it.

The scripts were drafted in the Claude Doc *Intro films v3 — narration scripts*
(24 December 2026). The About script then gained two paragraphs (the tabs, and
Door / Room / Key), and the Library script lost "Browse it as covers, or as a list."
On 27 December (v13) About lost "At the foot of the page, every series on one list."
and gained the Notes / back-room paragraph.

**About: How to find your way around** (3:15)

> Roya Publication is a house of short noir novellas, all by Chew Z, all free. ⏸1.0
>
> Along the top, the rooms of the house. ⏸0.6 The Library: every story. ⏸0.6 The Listening Room: every story, read aloud. ⏸0.6 Songs: the music written from them. ⏸0.6 And Notes: the author's notes behind the books. ⏸1.2
>
> Every story is an escape in three parts. ⏸0.8 The door: how they got out of their own head. ⏸0.8 The room: what waits on the other side. ⏸0.8 The key: the one thing that opened the door. ⏸1.2
>
> Pick a mood, and About recommends three books under each. ⏸0.8
> Noir: how cold it gets. ⏸2.0
> Transgressive: how far past comfort it goes. ⏸2.0
> Plausible: how much of it could actually happen. ⏸1.5
>
> Every book says how long it takes to read. Listen opens it read aloud. And where a book has a song of its own, Song plays it at the foot of the page. ⏸1.5
>
> Or start a series. ⏸0.6 Some are meant to be read in order, some in any order, and each one says which: how many books, how many hours, and where it starts. ⏸2.5
> Start the series, and the Library opens on that series alone. The Mother Tongue: its painting, what it is about, and its three books in reading order, each ready to read or to listen to. ⏸1.5
>
> Some of these stories are for adult readers, and they say so: eighteen plus. Open one, and it asks first. ⏸1.0 Confirm you are eighteen or over, and the book opens: read it, listen here, or download it. ⏸1.5
>
> [The Library, Listening Room and Songs parts follow here: the three short films' narration, in that order.]
>
> In Notes, the author speaks for himself. ⏸0.8 And beside his signature, a key. ⏸1.0
> Behind the shelves is the back room, for the curious. ⏸0.8
> Every book on one table: the book in a line, what it is really about, and where the idea came from. ⏸1.0
> Open a row for the rest. The endings stay sealed until you ask. ⏸1.0
> Then the series, the characters, the themes, the poems, and the writers behind them. ⏸1.0
>
> At the foot of the page, write back. Say what you thought. Chew Z reads every one. ⏸1.2
> Chewzfiction dot com.

**Library: How the Library works** (0:37)

> The Library holds all one hundred and thirty stories. ⏸1.0
> Series narrows the shelf: every series, the books that stand alone, or one series on its own, each with its covers and how many books it holds. ⏸1.2
> Sort puts the newest first, or the shortest. And the magnifier searches every title. ⏸1.2
> At the top sits the newest book, marked New: its series, how long it takes to read, and the story or the recording one tap away. ⏸1.5
> Tap a book, and its card opens: what the title means, a short synopsis, and how long it takes. Then everything it has: read the story, listen to it read aloud, play its song, keep the PDF, or share it. ⏸1.5
> Tap the cover, and the book comes off the shelf: front and back, as it stands in the Roya library. ⏸0.8
> Step left or right, and walk along the shelf.

**Listening Room: How the Listening Room works** (0:36)

> The Listening Room is the same collection, read aloud: forty-one books so far. ⏸1.0
> Under the book on show runs a strip of covers, every recording side by side. Swipe along it, and tap one to bring it forward. ⏸1.2
> Series narrows the room to one series, or to the books that stand alone, and says how much of each is recorded so far: two of three books, eight of ten. ⏸1.2
> The newest recordings, number one hundred and twenty-six to one hundred and thirty, open with Chew Z's own voice: the synopsis first, then his notes on what started the story. ⏸1.2
> Tap Listen, and the card asks: listen here, or download the book to keep. ⏸1.0
> Listen here, and the book opens beside the voice, each sentence lighting as it is spoken. ⏸1.0
> Set the speed of the narration. Set a sleep timer, and the voice fades out on its own. ⏸0.6 Open Chapters, and jump straight to any part of the book.

**Songs: How the songs work** (0:17)

> Every song here has a story behind it. ⏸0.8
> Some are made from the books themselves: The Soft Spot, The Weight of Her, Black Out. ⏸0.8 Open the lyrics, and the song names the book it comes from, with a link straight to it. ⏸1.2
> Play one, and it carries on at the foot of the page while you browse. Queue the next, and read the words as they play.

**Numbers in the scripts go stale.** The book count (130), the number of
recordings (41) and "126 to 130" are spoken. When they change, the line has to
be re-recorded, or the line re-worded so it carries no number.

### 2.3 How the About soundtrack is put together

The About film's sound is **one file, `aud/about6.wav`** (3:11 of narration,
48 kHz stereo; the film runs on 3.2 s past it with the end card). It is the
About recording plus the three short films' narration in sequence. Two kinds
of edit sit in the picture timeline, in `films7.py`, because the picture has
to follow them:
- `INS`: silences inserted after a line, where the picture needs longer than the voice. For example, the scroll through each mood.
- `CUT`: a stretch of the recording taken out.

On 26 December the three holds after Noir, Transgressive and Plausible were
shortened from about 2 s to about 1 s. The audio was cut with:

```
ffmpeg -i about5.wav -af "aselect='not(between(t,54.2,55.4)+between(t,61.8,63.0)+between(t,68.2,69.45))',asetpts=N/SR/TB" about6.wav
```

The picture side of the same cut is `CUTS` / `Tm()` in `films7.py`, and the
three `INS` lengths were shortened by the same amounts (3.5 → 2.3, 3.5 → 2.3,
3.0 → 1.75).

### 2.4 The v13 re-cut (27 December): `aud/about7.wav`

v13 is v12 with cuts and one new part, all made on the v12 film's own timeline
(`films8.py`):
- `CUT8`: ten stretches taken out of `about6.wav` and the picture alike. The holds on Noir's and Transgressive's books (about 2 s each); the pauses between sections, each left at about 0.7 s (after Plausible, the Song line, Start the series, the 18+ question, the Library and the Listening Room); "At the foot of the page, every series on one list." with its scroll (`A/s6`); and the silent end of the cover walk.
- The cover walk now steps 130 → 127 in time with its narration (No. 125 and the two after 127 are gone).
- **The Notes paragraph** (`aud/notes.wav`, 30.7 s) goes in after Songs, at v12's 180.70 s. It was taken from ElevenLabs' full re-export of About (`aud/about_new_full.wav`, 168.46–207.77 s), with the five spoken pause marks cut out, clean pauses of 0.6–0.75 s in their place, and 3 dB taken off to match `about6.wav`. Its line times are in `aud/notes_lines.json`.
- `build_audio()` in `films8.py` writes `about7.wav` (3:21); the film runs 3.3 s past it with the end card.

---

## 3. The toolkit (`tools/films/`)

| File | What it does |
|---|---|
| `setup.sh` | Copies the toolkit to the folders its scripts expect (`/home/claude/v6`, `/home/claude/v3`, `/home/claude/vid`), installs Playwright, OpenCV, NumPy and Pillow, and builds the local font server (`/home/claude/fonts`). |
| `recover-sources.sh` | Rebuilds what is **not** in the repo from the films on Backblaze: the four narration tracks (`aud/`), the opening logo animation and the closing end card (`orig2/logo`, `orig2/end`). |
| `harness.py` | Prepares each browser page: serves the site's Google fonts from local `@fontsource` copies (Google Fonts is not reachable from the workspace) and passes Backblaze audio through. |
| `cap4.py` | The capture library: page size, `newpage`, `view`, `shot`, `scrollseq`, `rect`. **`HI=1`** doubles the pixel density (4K frames); **`ZOOM=1`** uses a 1680-wide page (the tabs and the Listening Room are filmed wider). |
| `c7_z.py` | The five tabs, each page's top (`cap/Z/`). Run with `ZOOM=1`. |
| `c7_ls.py` | The Listening Room: the stage, the strip of covers scrolled, the Series list scrolled, The Mother Tongue, the Listen card (`cap/SZ/`). Run with `ZOOM=1`. |
| `c4_ls.py` | The read-along page: the sentences lighting, speed, sleep timer, Chapters (`cap/S/rd…`). |
| `c7_lib.py`, `c6_feat.py` | The Library: top, the New book, a series, Shortest, a search typed, a book card, the enlarged cover stepping 130 → 125 (`cap/L/`). |
| `c7_sg.py` | Songs: the albums scrolled, the lyrics, the book link, the player, the queue (`cap/G/`). |
| `c4_ab.py`, `c5_ab.py`, `c6_ab.py` | About: Door / Room / Key hovers, the mood scrolls (`A/s0`, `A/s1b`, `A/s2b`, `A/s3b`), No. 78's Song playing, the series scroll (`A/s4`, `A/s5b`, `A/s6`), Start the series, No. 126 and the 18+ question, the letter typed (`cap/A/`). The scroll positions are read from the page, so they follow layout changes. |
| `c8_br.py` | Notes with the key beside the signature (`cap/N2/`), and the back room: its top, the table, a row opened, the sealed ending, the five tabs (`cap/B/`). |
| `runall4k.sh` | Runs every capture in order at 4K (about 45 minutes). |
| `comp3.py` | The compositor (§5). **`FILM4K=1`** gives 3840×2160 at 30 frames a second; without it, 1920×1080 at 24. |
| `films4.py`, `films7.py` | The four timelines: every shot, when it starts and ends, its crop and its moves. |
| `r8.py` / `r8o.py` | Build the About film / the Library, Listen and Songs films in 4K (`out8/`). `r7.py` is the older 1080p builder. |
| `films8.py`, `r9.py` | About v13: v12's timeline with `CUT8` and the Notes / back-room part (§2.4); `r9.py` builds it to `out9/about.mp4`, or a test window with its sound (`python3 r9.py 157 36`). |
| `relogo.py` | Re-colours the logo animation's gold to the site's five dusk shades (only needed if the logo frames come from an older film). |

---

## 4. Filming the site

### 4.1 How the browser is set up
- **The page:** headless Chromium, desktop layout, 1440×810 CSS pixels (1680×945 with `ZOOM=1`).
  - Pixel density 4/3 (1920 wide); with `HI=1` it is 8/3 (3840 wide, 4K).
  - The site is served locally: `python3 -m http.server 8792` in the repo root.
- **Hidden while filming:** the scroll bar (`FILMCSS` in `cap4.py`).
- **The pointer:** parked at the bottom-right corner before every shot, so nothing shows a hover by accident.
- **Before scrolling a page,** `preload()` steps through it once, so lazy pictures have loaded.

### 4.2 Scroll sequences
A scroll is filmed as a sequence of screenshots, each a little further down
(`scrollseq`). Two rules keep it smooth:
1. **Wait for the page to draw each position:** two `requestAnimationFrame`s after setting `scrollTop`, then the shot. Without that the header can show the previous position for a frame, and it jitters.
2. **Enough frames:** at least the scroll's length in seconds × 30 × 1.5 (the scrolls ease in and out, so the middle runs at about 1.5× the average speed). The counts are in the capture scripts (for example `s2b` 250 frames, `s5b` 330).

### 4.3 Run it

```
bash tools/films/setup.sh            # once
bash tools/films/recover-sources.sh  # once, or whenever aud/ or orig2/ is missing
bash /home/claude/v6/runall4k.sh     # about 45 minutes; needs about 3 GB of disk
```

Each script prints the positions it measured, and saves them in `cap/*/pos*.json`.

---

## 5. Assembling the films

### 5.1 The clip model (`comp3.py`)
A film is a list of clips on one timeline, in seconds:

```
dict(s=start, e=end, src=still_path or [frame paths],
     crop0=(x,y,w,h), crop1=(x,y,w,h), mv_s=, mv_e=, ease='io'|'lin',   # a move from crop0 to crop1
     seq_s=, seq_e=, seq_ease=,                                          # a frame sequence played across this span
     xin=crossfade-in seconds, fin=fade from black, fout=fade to black,
     smooth=True)                                                        # a page scroll, slid between frames
```

- **Crops** are in the 1440×810 page space, whatever size the frames are.
- **Zooms** use a sub-pixel warp, so slow moves don't step.
- **The grade:** every frame goes through one gentle lift (gamma 0.86).
- **Overlaps:** a clip that starts while the previous one is still on crossfades over `xin`. Clips should overlap by 0.2–0.4 s. **A gap shows black.**

### 5.2 Smooth scrolling (`smooth=True`)
Between two captured scroll frames, the compositor works out how far the page
moved (phase correlation) and slides the page by the exact fraction, while
the fixed top band (the tabs) stays put. This makes the motion even at any
frame rate. Use it only on page scrolls: About's mood and series scrolls,
Start the series, and the Songs list. Don't use it on typing, the strip of
covers or the logo.

### 5.3 The timelines (`films4.py`, `films7.py`)
- **Cue tables** (`LIBQ`, `LSQ`, `SGQ`) give, for each short film, the moment in the narration each picture belongs to. Each cue has a pair of times: its time in the standalone film, and its time inside About.
- **`G(x)`** turns an old About narration time into the film's time, by applying in turn:
  1. `M`: the frozen map from the first recording to the re-recording.
  2. `Cn`: the cut.
  3. `F`: the inserted silences, `INS`.
- **The shots About places by hand** are listed in `about5()`. After the 26 December cut they pass through `Tm()`. **Never pass a time through both `G()` and `Tm()`**: a double shift once gave the 18+ hover a negative length and left 2.5 s of black.

### 5.4 Build and check

```
cd /home/claude/v6
python3 r8.py                 # the About film -> out8/about.mp4 (about 15 minutes)
for w in library listen songs; do python3 r8o.py $w; done
```

Check every film before it goes out:
- **Length:** `ffprobe` against §1.
- **No gaps:** check that every 1/30 s is covered by a clip, by testing `about5()` in Python. Then look for black frames: the mean brightness of a frame stays above about 6 everywhere except the logo and end fades.
- **Scrolls:** in each mood scroll, no frame repeats the one before. Measure frame-to-frame differences, or phase correlation of the page area: it should rise and fall smoothly, with no zeros.
- **The header holds still** while the page scrolls.
- **Pictures:** a contact sheet of frames every 10–15 s shows the current look of the site everywhere.

The full shot list, as built on 26 December, is in the Appendix.

---

## 6. Stills, the site, and the upload

1. **Stills:**
   - Library, Listen and Songs: the film's frame at 0.8 s.
   - About: its last frame, the end card.
   - Save each at 2560×1440 as WebP (quality 84), named with the next `-vN` (`intro-poster-library-v9.webp`, …).
2. **`assets/intro/intro.js`:**
   - Point `src` (About), and the `library` / `listen` / `songs` entries, at the new names. Spaces are written `%20`.
   - Point each `poster` at its new still.
   - Update `meta` if a length changed.
   - Raise its version header and its `Served as …?v=` line.
3. **`index.html`:** raise `assets/intro/intro.js?v=` and the version comment at the top.
4. **Deliver:** an Out folder with `backblaze/` (the four films) and `github/` (`index.html`, `assets/intro/intro.js`, the stills), plus `UPLOAD-NOTES.txt`. The films are too big to copy to the Mac in one piece, so send them as a zip split into 20 MB parts, rejoin it on the Mac, and check the files match.
5. **Upload Backblaze first, then GitHub.**

---

## 7. When the site changes

- **Re-filming is needed when anything in a film changes its look:** the header, a page's layout, the colours, a book's card. Re-run the captures (§4) and the builds (§5). The narration stays.
- **What adapts by itself:** scroll positions are measured from the page. About's mood groups, the series list and No. 78's row are found by their selectors (`.ab-group`, `.rs-lede`, `.rs-row`, `.ab-row[data-rec="78"]`).
- **What to check after a redesign:** the fixed crops in `films7.py`. For example, the Library's `crop1=(20,190,1000,563)` frames the New book, and `BZ`/`BZ2` frame the Series bar. Draw each crop box on its capture and look.
- **When a selector a script clicks has been renamed,** the script stops with an error naming it. Fix the selector in that script.
- **The example books are fixed in the scripts:**
  - About: No. 78 for Listen + Song, No. 126 and the 18+ question, The Mother Tongue for Start the series.
  - Listening Room: No. 52 and No. 119.
  - Songs: Hold, Hold, Hold and No. 35.
  - Library: the cover window, 130 down to 125.

  If one of them is renamed or moved, change it in its capture script.
- **Disk:** 4K captures take about 3 GB. Clear old capture folders first.

---

## Appendix: the shot lists (26 December 2026, 4K)

Times in seconds on each film's timeline. `seq N` is a sequence of N frames; `smooth` is a page scroll slid between frames (§5.2).

**About (194.5 s)**

| From–to | Shot | What it shows |
|---|---|---|
| 0.00–7.10 | `orig2/logo` seq 170 | Opening logo animation |
| 6.80–27.70 | `Z/about` → `Z/library` → `Z/listen` → `Z/songs` → `Z/notes` | "Along the top, the rooms of the house": each tab's page |
| 27.40–44.60 | `A/top2`, `A/term0..2` | About's top; Door, Room, Key, each hovered with its explanation card |
| 44.30–49.20 | `A/s0` seq 160 smooth | Down to Pick a mood |
| 49.00–54.50 | `A/s1b` seq 200 smooth | Noir, then about 1 s hold |
| 54.30–60.90 | `A/s2b` seq 250 smooth | Transgressive, then about 1 s hold |
| 60.70–66.25 | `A/s3b` seq 200 smooth | Plausible, then about 1 s hold |
| 66.05–72.25 | `A/row78`, `A/row78_song` | No. 78: reading time, Listen, Song playing in the player at the foot of the page |
| 72.05–85.65 | `A/s4` seq 100, `A/s5b` seq 330, `A/s6` seq 160, all smooth | Start a series, every series, the list of all series |
| 85.45–90.25 | `A/cta_mt`, `A/mt0`, `A/mtseq` seq 95 smooth | Start the series → The Mother Tongue in the Library |
| 90.05–97.28 | `A/rec126`, `A/gate`, `A/gate_hover` | No. 126 (18+), the age question, "I'm 18 or over" |
| 96.98–130.81 | `L/…` | The Library film (below), placed by `G()` |
| 130.20–165.16 | `SZ/…`, `S/rd…` | The Listening Room film |
| 164.69–181.36 | `G/…` | The Songs film |
| 181.14–189.16 | `A/letter0` + `A/type` seq 88 | Write to Chew Z: a letter typed |
| 188.36–194.52 | `orig2/end` seq 148 | End card: chewzfiction.com |

**Library (37.3 s):** `L/top` → `L/feat` (the New book, zoomed) → `L/delg`
(one series) → `L/solo` (stand alone) → `L/short` (Shortest) → `L/type`
(search typed) → `L/rec` (a book card, then its buttons) → `L/zoom0..5` (the
enlarged cover, stepping 130 → 125).

**Listening Room (35.6 s):** `SZ/top` → `SZ/stripseq` (the strip swiped) →
`SZ/st52` → `SZ/listseq` (the Series list) → `SZ/mt` (The Mother Tongue) →
`SZ/st119` → `SZ/card` (Listen here / Download) → `S/rd` (read-along) →
`S/rd_speed` → `S/rd_sleep` → `S/rd_sleep_set` → `S/rd_ch` (Chapters).

**Songs (17.0 s):** `G/top` → `G/scroll` (smooth) → `G/lyrics` → `G/book` →
`G/playing` → `G/queue` → `G/lyrics2`.
