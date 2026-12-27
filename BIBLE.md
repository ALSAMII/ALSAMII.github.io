<!-- Version 1 · last updated 2026-12-26 20:33 PST — the Roya Bible: private master, reader edition in the back room -->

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

Part of every new book (see step 9 of [ADDING-A-BOOK.md](ADDING-A-BOOK.md)):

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
6. Upload only `back-room/vault.json`. The page itself changes only when its
   design changes.

## Corrections

Every correction goes to the master first, then both editions are rebuilt. Never
edit the vault or the private page by hand.
