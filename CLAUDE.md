<!-- Version 4 · last updated 2026-12-26 20:33 PST — the Roya Bible: BIBLE.md, back-room/ and its encrypted vault. Before: Version 3 · last updated 2026-12-26 13:00 PST — re-filming the introduction films: FILMS.md and tools/films/. Before: Version 2 · last updated 2026-12-24 18:40 PST — Hungry Ghosts retired (125, 127, 128 stand alone); songs: the Song pill follows `from:`, ask for the lyrics; the introduction films; the home-screen app; phone facts (85% scale, the page under the Library). Before: Version 1 · 2026-12-22 15:30 PST — first house rules for Claude Code -->

# House rules for chewzfiction.com

This repository **is** the live site. GitHub Pages serves `main` straight to
chewzfiction.com with no build step, so **anything merged into `main` is
published within minutes.** The owner (ChewZ) reviews every change before it
goes live. Read this file before every task.

## 1. How you work here

- **Work on your own branch and open a pull request. Never push to `main`.**
  `main` is protected; ChewZ merges.
- **Keep each pull request to one request.** Touch only the files the task
  needs. No drive-by refactors, reformatting, renames or "tidying".
- **Read the guide that covers the job before you start:**
  - `README.md`: how the site fits together (especially *The two files that
    were generated*, *Cache-busting* and *If something breaks*)
  - `ADDING-A-BOOK.md`, `ADDING-AUDIO.md`, `ADDING-A-SONG.md`
  - `CUSTOMISING.md`, `HOSTING.md`
  - `BIBLE.md`: the Roya Bible, its private master and the back room
- **Ask before changing anything a visitor reads.** This includes titles,
  synopses, hooks, button labels and headings. If the task needs new wording,
  put two or three options in the pull request description and use the first
  one only as a placeholder, clearly marked. Don't change wording that the
  task didn't ask about.
- **If a task is unclear, or would break a rule here, stop and say so** in
  the pull request instead of guessing.
- **Write every pull request description in plain English** for a
  non-programmer, with these headings:
  1. **What changed:** what a visitor will see, on desktop and on phone.
  2. **Files changed:** the list.
  3. **Backblaze uploads:** anything ChewZ must upload to B2 by hand, with its
     exact name. Write "none" if there is nothing.
  4. **How to check it:** which page to open after merging, and to hard-reload
     with ⌘⇧R.
  5. **Risks:** anything you were unsure about.

## 2. Never

- **Never delete or edit `CNAME` or `.nojekyll`.** `CNAME` holds the domain.
- **Never commit large media to the repository.** PDFs, narrations (`.mp3`),
  songs, adult books' reader text (`read/NN.json` for `adult: true` books) and
  read-along sync files live on **Backblaze B2** (bucket `roya-audio`). You
  have no B2 access: list what needs uploading in the pull request instead.
- **Never overwrite a recording.** A re-cut narration gets a new name
  (`129-v2.mp3`) and the book's `audio:` field points to it.
- **Never put keys, tokens or passwords in any file.**
- **Never put the Roya Bible's private master, or the back room's phrase,
  into this repository.** Only the encrypted `back-room/vault.json` belongs
  here. Read [BIBLE.md](BIBLE.md) before touching `back-room/`.
- **Never move a `?v=` number backwards, and never edit `index.html` from an
  old copy.**
- **Never add a framework, bundler, package manager or build step.** The site
  is plain HTML, CSS and JavaScript, with the small Node/Python scripts
  already in the repo.
- **Never change series membership** unless asked. Fixed facts:
  - Unguarded Hours is books 31–34 only. No. 35 stands alone.
  - The Mother Tongue is 126, 129, 130.
  - Hungry Ghosts is retired. Nos. 125, 127 and 128 stand alone.

## 3. Cache-busting (the most common cause of "it didn't work")

- **The shared six move together.** These are `style.css`,
  `library/roya-library.css`, `stories.js`, `songs.js`, `script.js` and
  `library/roya-library.js`. They carry one shared `?v=` number in
  `index.html`. Raise it by one whenever any of the six changes. The same
  number also refreshes every image `script.js` loads, so raise it when a
  cover or painting is replaced.
- **Each module under `assets/` keeps its own `?v=`.** It must equal the
  "Served as …?v=N" line in that file's own header. Raise both together.
- **Raise the version line in `index.html`'s top comment.** Use the format
  `Version N · last updated YYYY-MM-DD HH:MM PST — what changed. Before: …`,
  keeping the earlier entries after "Before:".
- **Every file you edit gets the same kind of version line at its top**,
  raised by one, in Pacific time.

## 4. How the code is built

- **Hand-edit the two generated Library files only for small fixes.**
  These are `library/roya-library.js` and `library/roya-library.css`. Mark
  the version line "hand edit; carry it over if this file is regenerated".
- **Anything bigger goes in a module under `assets/<name>/`.** Each module
  is one CSS file and one JS file, linked by two lines in `index.html`.
  - The Library redraws itself with `innerHTML`, so layered work is an
    idempotent function behind a `MutationObserver`. Copy an existing
    module's shape (for example `assets/libbar/`).
  - To beat the generated rules without `!important`, use
    `html #royaLibrary#royaLibrary …`.
- **Light theme:**
  - Every change must look equally good in dark and light themes.
  - Light rules live in one block at the end of `style.css`, each scoped to
    `html[data-theme="light"]`.
  - Anything that means "darker" (shadows, scrims, halos, masks) needs its
    own light-theme value.
- **Layout facts that were learned the hard way:**
  - The panel cap stays at 54rem.
  - Rail hover is a glow, not `transform: scale()`.

## 5. Books

- **Follow `ADDING-A-BOOK.md` step by step.** Its standing steps are:
  1. Update `stories.js`.
  2. Run `python3 optimize-art.py --write`.
  3. Run `node build-feeds.js`, for `feed.xml` and `sitemap.xml`.
  4. Run `node build-share-pages.js`, for `share/`.
  5. Raise the shared stamp.
- **Run `node check-book.js NN` last and fix everything it reports.**
  `node check-book.js` checks the whole catalogue.
- **Check `stories.js` carefully.** A missing comma takes the whole site
  down. Confirm it still parses after any edit.
- **The Library card's flat cover comes from page 1 of the book's PDF**, not
  from the 3D render.
- **Check reading times.** Each book's displayed reading time must be that
  book's own figure, never a series total. Check it on the card after any
  change that touches words or series.
- **Synopses follow the house standard.** About 75–90 words. Open with what
  the title means, then the core theme. Write to hook, not to summarise.
  Every synopsis is user-facing copy, so get approval first.
- **Flag Persian text in images for a native-speaker check.**

## 6. Songs, films and the app

- **Follow `ADDING-A-SONG.md` step by step.** A song with `from: N` puts a
  Song pill on book N everywhere its Listen button is (`assets/booksong/`).
  Nothing per book is needed.
- **No lyrics, no guessing.** If a new song arrives without its lyrics,
  ask for them before publishing, and say plainly if it is going out
  without a sheet.
- **The four introduction films live on Backblaze**, at the bucket root.
  A re-cut gets a new name (`chewz-intro-vN.mp4`, `How the Library works
  vN.mp4`), `assets/intro/intro.js` points at it, and its running time on
  the pill is updated there too. Never upload over an old film.
  To re-film them (after the site's look changes), follow FILMS.md; the
  tools are in `tools/films/`.
- **The home-screen app "Roya" is the live site.** It needs nothing of its
  own; every upload reaches it on its next open.

## 7. Phone facts learned the hard way

- **The page is shown at 85%** (`initial-scale=0.85`), so an iPhone lays
  it out about 460px wide, not 390. Test at that width too.
- **The old page still sits under the Library**, about 30,000px tall. While
  the Library is open it is cut to one screen
  (`assets/overrides/library-overrides.css`, Version 21), or an iPhone
  scrolls it and shows a stray scroll bar. Keep that rule.
- **Listen and Notes each fit one screen on a phone.** Check both after
  any change that touches them.
- **Big pictures that step (the Listen stage, the enlarged cover) are
  fetched ahead**, two each way, so a step never shows black. Keep that
  when changing either.

## 8. Before you open the pull request

1. Serve the site locally (`python3 -m http.server 8765`) and look at every
   page you touched:
   - on a desktop width and a phone width (about 390px)
   - in both themes
2. Check the browser console has no new errors.
3. Run `node check-book.js` if any book data changed.
4. Re-read the diff. Every `?v=` and version line you needed to raise should
   be raised, and nothing else should have changed.
