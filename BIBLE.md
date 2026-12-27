<!-- Version 2 · last updated 2026-12-27 13:13 PST — the back room is a publishing requirement: check-book.js fails a book the vault does not carry, and the vault keeps a plain index once it is locked
     Before: Version 1 · last updated 2026-12-26 20:33 PST — the Roya Bible: private master, reader edition in the back room -->

# The Roya Bible

The bible is the reference to every Roya book: what started it, its theme, the
story, the ending, the covers, the people who return, the verse and the
influences. It exists in **two editions built from one master**.

| Piece | Where it lives | Who can see it |
|---|---|---|
| **Master** (every entry, the writing-chat notes, themes, characters, poems, influences, cover meanings) | `~/Desktop/Claude Exchange/Out/Bible/master/` on ChewZ's Mac | ChewZ only |
| **Private edition** | ChewZ's own Claude page, refreshed from the master | ChewZ only |
| **Reader edition** | `back-room/` in this repository: the page plus `vault.json` (encrypted once a phrase is set) | Anyone who finds the door (or knows the phrase, once one is set) |
| **Build script** | `tools/bible/build_reader.py` (holds no content) | Public, harmless |

## The one rule

**This repository is public. Nothing from the master goes into it except the
encrypted `back-room/vault.json`.** No entry files, no `books.json`, no chat
notes, and never the phrase.

## How the back room is locked

**Right now the room is open: there is no phrase yet.** The vault is written
plain (still with nothing private in it) by running the build without
`--phrase`. When ChewZ chooses a phrase, rebuild with `--phrase` and the page
asks for it automatically; nothing else changes.

With a phrase, `back-room/index.html` asks for it. The vault is AES-256-GCM encrypted
with a key made from that phrase (PBKDF2-SHA256, 250,000 rounds), so reading
the page source or downloading `vault.json` shows nothing without it. The phrase
is matched loosely: case, punctuation and extra spaces don't matter. The door is the faint key line at the foot of the Library ("There is a room behind the shelves."). The page
carries `noindex`, and `back-room/` is in neither the sitemap nor the feed.

Changing the phrase means rebuilding the vault with the new one. Readers who
knew the old phrase then need the new one.

## What the reader edition leaves out

- "In your own words": the writing-chat notes on every book and series
- the "Named by you in our chats" influences group
- the ending stays in the vault but is sealed on the page until a reader taps
  "Break the seal"

## When a new book is published

Part of every new book (step 6b of [ADDING-A-BOOK.md](ADDING-A-BOOK.md)), and
**a requirement, not a follow-up: a book is not published, and its production
time is not logged, until the back room carries it.** `node check-book.js NN`
fails the book if the vault has no entry for it, if any required field is empty
(hook, setting, title meaning, seed, theme, plot, characters, ending, moral,
synopsis, door, room, key, words, front cover), or if its title, door, room,
key or words differ from `stories.js`. The last one also catches a republish
or a retitle that changed the site and not the Bible.


1. Read the whole book and write its entry in the master format (memory hook,
   setting, title meaning, seed, theme, plot, characters, ending, moral,
   door/room/key, sources, links), plus what its front, rear and plate images
   show.
2. Add it to `themes.json`, and to `characters.json` and `poems.json` where
   it belongs; add new sources to `influences.json`.
3. Rebuild `books.json` in the master, and save the master with a new
   "Version N · last updated" line in its `README.txt`.
4. Refresh ChewZ's private page.
5. Rebuild the vault:
   `python3 tools/bible/build_reader.py --master "<master path>"` while the room is open, or add
   `--phrase "<the phrase>"` once one is set (ask ChewZ; never write it in a file)
6. Run `node check-book.js NN` and fix whatever it reports in the back room.
7. Upload `back-room/vault.json` with the book's other files. The page itself
   changes only when its design changes.

**Once the room is locked** the entries are encrypted and the checker cannot
read them, so `build_reader.py` (version 4 on) writes a plain `index` beside
them: each book's number, title, door, room, key, words, and the names of any
empty required fields. All of it is already on the public site; no entry text
is in it.

## Corrections

Every correction goes to the master first, then both editions are rebuilt. Never
edit the vault or the private page by hand.

**A republished or retitled book counts as a correction.** If its title, word
count, door, room or key changed on the site, the same change goes into the
master and the vault is rebuilt in the same delivery; the checker fails the
book until it is.
