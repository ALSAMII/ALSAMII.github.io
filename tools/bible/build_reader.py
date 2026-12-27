#!/usr/bin/env python3
# Version 4 · last updated 2026-12-27 13:13 PST — a plain index (number, title, door, room, key, words, empty fields) beside the data, so check-book.js can confirm every book is in the room once it is locked
# Before: Version 3 · last updated 2026-12-27 06:12 PST — every mention of the private writing chats is stripped; the build stops if one remains
# Before: Version 2 · last updated 2026-12-27 05:33 PST — private cover notes (art mix-ups) stay out of the vault
# Before: Version 1 · last updated 2026-12-26 20:54 PST — builds back-room/vault.json from the private master
"""Build the reader edition of the Roya Bible (back-room/vault.json).

Reads the PRIVATE master (kept outside this repository, in
~/Desktop/Claude Exchange/Out/Bible/master), strips everything private, and
writes an encrypted vault that back-room/index.html opens with the passphrase.

    python3 tools/bible/build_reader.py --master "<path to master>" [--phrase "<the phrase>"]

Without --phrase the room is open: the vault is plain (still with no private notes).

What the reader edition leaves out:
  * "In your own words" (the writing-chat notes) on books and series
  * the "Named by you in our chats" influences group
The ending stays in the vault but the page keeps it sealed until a reader opens it.

The phrase is never written to any file. It is normalised (lower case, letters
and digits only, single spaces) the same way the page normalises it.
Needs: pip install cryptography
"""
import argparse, base64, gzip, json, os, re, unicodedata
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

PRIVATE_INFLUENCE_GROUP = "Named by you in our chats"
ITER = 250_000


def norm(s):
    s = unicodedata.normalize("NFC", s).lower()
    return re.sub(r"[\W_]+", " ", s).strip()


def load(master, name):
    with open(os.path.join(master, name + ".json"), encoding="utf-8") as f:
        return json.load(f)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--master", required=True)
    ap.add_argument("--phrase", help="omit to leave the room open (no phrase)")
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "..", "..", "back-room", "vault.json"))
    a = ap.parse_args()

    books = load(a.master, "books")
    for b in books:
        b.pop("chats", None)
        # references to the private writing chats never reach the room
        for k, v in list(b.items()):
            if isinstance(v, str) and re.search(r"\bchats?\b", v, re.I):
                v = re.sub(r"\s*\([^()]*\bchats?\b[^()]*\)", "", v, flags=re.I)
                parts = re.split(r"(?<=[.;!?])(?<!No\.)\s+", v)
                v = " ".join(p for p in parts if not re.search(r"\bchats?\b", p, re.I) and not re.match(r"nothing (more )?beyond", p, re.I)).strip()
                if v:
                    b[k] = v
                else:
                    b.pop(k, None)
        # cover notes meant only for ChewZ (art mix-ups awaiting a fix) stay private
        for k in ("cov_front", "cov_rear", "cov_plate"):
            v = b.get(k, "")
            v = re.sub(r"^\(Note:[^)]*\)\s*", "", v)
            if v.startswith("NOTE:") or v.startswith("Identical to the plate"):
                v = ""
            if v:
                b[k] = v
            else:
                b.pop(k, None)
    series = load(a.master, "series")
    for s in series:
        s.pop("chats", None)
    influences = [e for e in load(a.master, "influences") if e.get("category") != PRIVATE_INFLUENCE_GROUP]
    data = {
        "books": books, "series": series, "influences": influences,
        "themes": load(a.master, "themes"), "characters": load(a.master, "characters"),
        "poems": load(a.master, "poems"),
    }
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    if b'"chats"' in blob or re.search(rb"\bchats?\b", blob, re.I):
        raise SystemExit("refusing: private chat notes are still in the data")

    # The plain index check-book.js reads once the room is locked. Only what the
    # site already shows: number, title, door, room, key, words, and which of
    # the required fields are empty (never their contents).
    REQUIRED = ["hook", "setting", "titleMeaning", "seed", "theme", "plot", "characters",
                "ending", "moral", "synopsis", "door", "room", "key", "words", "cov_front"]
    index = [{"n": b["num"], "t": b.get("title", ""), "d": b.get("door", ""), "r": b.get("room", ""),
              "k": b.get("key", ""), "w": b.get("words", ""), "m": [x for x in REQUIRED if not b.get(x)]}
             for b in books]
    updated = __import__("datetime").datetime.now().astimezone().strftime("%Y-%m-%d %H:%M %Z")

    if not a.phrase:
        with open(a.out, "w", encoding="utf-8") as f:
            json.dump({"v": 1, "open": True, "updated": updated, "index": index, "data": data}, f, ensure_ascii=False, separators=(",", ":"))
        print(f"wrote {a.out}: OPEN (no phrase), {len(books)} books")
        return
    salt, iv = os.urandom(16), os.urandom(12)
    key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(norm(a.phrase).encode())
    ct = AESGCM(key).encrypt(iv, gzip.compress(blob, 9), None)
    e = lambda x: base64.b64encode(x).decode()
    with open(a.out, "w") as f:
        json.dump({"v": 1, "updated": updated, "index": index, "iter": ITER, "salt": e(salt), "iv": e(iv), "ct": e(ct)}, f, ensure_ascii=False)
    print(f"wrote {a.out}: {len(books)} books, {len(influences)} influences, {len(ct)//1024} KB")


if __name__ == "__main__":
    main()
