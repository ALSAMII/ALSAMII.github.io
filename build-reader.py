# Version 357 · last updated 2026-12-20 06:40 PST — Persian verse lines put back in reading order (No. 129's lullaby); a lone capitalised word ending an open sentence is not a heading
# Before: Version 356 · 2026-10-07 12:46 PDT
"""
BUILDS THE READING TEXT FROM THE PDFs, INTO /read

The novellas exist as typeset PDFs. A PDF is a photograph of a page:
fixed at six by nine inches, whatever it is opened on. On a phone that
means pinching, or scrolling sideways a line at a time — and it means
the reading itself happens somewhere other than the site.

This pulls the prose back out. Each book becomes read/NN.json: a list
of blocks the reader renders as flowing text. Italics survive, because
the typesetting distinguishes them by font. Chapter headings survive,
because they are set larger. Verse survives with its line breaks,
because in verse the breaks are the writing.

    python3 build-reader.py            # every PDF in pdfs/
    python3 build-reader.py 41         # one book

Nothing here is hand-edited. Rebuild after replacing a PDF.
"""

import json, os, re, statistics, sys
import pdfplumber

PDF_DIR = "pdfs"
OUT_DIR = "read"

# Nothing below is a fixed measurement, because the books are not
# typeset alike: the body is set at 9 in one and 10.6 in another, one
# puts its page numbers at the foot and another runs a header along the
# top. So each book is measured first, and these are the proportions
# used to read that measurement.

HEAD_RATIO = 1.18    # larger than the body by this much: a heading
FURNITURE  = 0.90    # smaller than the body by this much: page furniture
# 0.92 dropped the glossaries. A glossary is set a step down from
# the body — in No. 64 it is 8.2pt against a 9.0pt body, a ratio of
# 0.911 — so a 0.92 cutoff read every entry as a running head and
# threw it away, leaving the GLOSSARY heading with nothing under it.
# 0.90 keeps the entries and still discards the folios and the
# running heads, which sit far below it.
INDENT_PT  = 4       # further right than the margin: a new paragraph
MARGIN_PT  = 42      # this close to the top or foot: not the text
FULL_LINE  = 0.90    # this near the right edge: the typesetter wrapped it
# Verse is broken where the poet chose; prose is broken where the
# measure ran out. A line reaching this far right was wrapped, not
# written that way. Measured over the books that already use verse:
# in No. 63, 1 of 83 verse lines reaches 0.90 of the measure, median
# 0.62. In No. 69, whose italic captions under FROM THE BOOK are
# prose, 15 of 29 reach it, median 0.95. The two do not overlap.


def measure(pdf):
    """Take the book's own measurements before reading it. The body is
       whatever size most of the words are set in, and the left margin
       is wherever most lines begin — everything else is judged against
       those two."""
    sizes, lefts, gaps, rights = {}, {}, {}, []
    for page in pdf.pages[:24]:
        prev = None
        for line in page.extract_text_lines():
            if not line["text"].strip():
                continue
            size = round(max(c["size"] for c in line["chars"]), 1)
            sizes[size] = sizes.get(size, 0) + len(line["text"])
            x0 = round(line["x0"])
            lefts[x0] = lefts.get(x0, 0) + 1
            rights.append((size, line["x1"]))
            if prev is not None:
                g = round(line["top"] - prev)
                if 0 < g < 60:
                    gaps[g] = gaps.get(g, 0) + 1
            prev = line["top"]
    if not sizes:
        return 10.0, 60, 16, 999999.0
    body = max(sizes, key=sizes.get)
    left = max(lefts, key=lefts.get)
    # The ordinary step from one line to the next. Anything taller is
    # air the typesetter put there on purpose.
    lead = max(gaps, key=gaps.get) if gaps else 16
    # Where a full line of body text ends. Taken from the widest body
    # lines rather than the widest line of any kind, so a centred
    # display heading that runs wide cannot stretch the measure.
    body_x1 = sorted(x1 for s, x1 in rights if abs(s - body) < 0.15)
    right = (statistics.median(body_x1[-40:]) if body_x1 else 999999.0)
    return body, left, lead, right
def line_html(line):
    """A line of text, with its italic runs marked.

       Built character by character, because the typesetting marks
       italics by font and that styling is worth keeping. pdfplumber
       hands back no space characters, so the spaces are put back from
       the gaps: anything wider than a fifth of the character\'s own
       width was a word break on the page."""
    out, italic, prev = [], False, None
    for ch in line["chars"]:
        want = "Italic" in ch["fontname"] or "Oblique" in ch["fontname"]
        if want != italic:
            out.append("<em>" if want else "</em>")
            italic = want
        # After the tag, so a space between two italic words stays
        # inside the run rather than cutting it in two.
        if prev is not None and ch["x0"] - prev["x1"] > prev["width"] * 0.2:
            out.append(" ")
        c = ch["text"]
        out.append(c.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))
        prev = ch
    if italic:
        out.append("</em>")
    return "".join(out).strip()


# A line set in Persian. The PDF draws Persian as presentation forms —
# each letter already shaped as initial, medial, final or isolated — in
# the order they sit on the page, right to left read left to right. Read
# naively that is a line spelled backwards in glyph codes, which a
# browser shows as nonsense. No. 129 is the first book with whole stanzas
# of it in the body: a lullaby, four lines to a stanza, and a quatrain.
#
# Put back, character by character: the line reversed into reading
# order, each shaped form mapped back to its letter, and a zero-width
# non-joiner restored wherever a letter that could join the next one was
# drawn not joining it ("nameh-ye" and "mi-" are written that way, and
# the non-joiner is not a glyph the page can show). Persian lines are set
# alone, so a line that is mostly Persian is a line of verse and keeps
# its break. Lines with a few Persian words in English prose (Nos. 78,
# 81, 96, 120) are untouched: they fail the "mostly" test.
_RTL_CH = re.compile(r"[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]")
_NONJOIN_NEXT = set("\u0627\u0622\u0623\u0625\u062F\u0630\u0631\u0632\u0698\u0648\u0624\u0629\u0671")


def rtl_line(line):
    """The line in reading order if it is mostly Persian, else None."""
    import unicodedata
    chars = [c for c in line["chars"] if c["text"].strip()]
    if not chars:
        return None
    rtl = sum(1 for c in chars if _RTL_CH.match(c["text"]))
    if rtl * 10 < len(chars) * 6:
        return None
    seq = sorted(line["chars"], key=lambda c: c["x0"])
    out, prev = [], None
    for ch in seq:
        if prev is not None and ch["x0"] - prev["x1"] > prev["width"] * 0.2:
            out.append(" ")
        out.append(ch["text"])
        prev = ch
    vis = "".join(out).strip()
    glyphs = list(vis)[::-1]                  # reading order
    def form(c):
        try:
            n = unicodedata.name(c)
        except ValueError:
            return ""
        for f in ("ISOLATED", "FINAL", "INITIAL", "MEDIAL"):
            if f + " FORM" in n:
                return f
        return ""
    res = []
    for i, c in enumerate(glyphs):
        base = (unicodedata.normalize("NFKC", c)
                if "\uFB50" <= c <= "\uFEFF" else c)
        # punctuation drawn mirrored on the page comes back the right way
        base = {"(": ")", ")": "(", "[": "]", "]": "[", "\u00ab": "\u00bb", "\u00bb": "\u00ab"}.get(base, base)
        res.append(base)
        f = form(c)
        nxt = glyphs[i + 1] if i + 1 < len(glyphs) else ""
        if (f in ("ISOLATED", "FINAL") and nxt and form(nxt) in ("ISOLATED", "INITIAL")
                and base[-1:] not in _NONJOIN_NEXT and len(base) == 1):
            res.append("\u200c")
    text = "".join(res)
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return '<span dir="rtl" lang="fa">' + text + "</span>"


# Ends where the measure ran out rather than where the sentence did.
# `full` cannot see this on a CENTRED line: a centred line never reaches
# the right edge, so a part title or a centred italic caption that wraps
# looks, to that test, exactly like a line that chose to stop. No. 114
# is the book that showed it — "II. THE ONE THING YOU CAN’T" and
# "PRACTICE" arrived as two headings, and the italic line under its
# synopsis arrived as two lines of verse.
UNFINISHED = re.compile(r"[.!?\u2026][\"\u201d\u2019')\]]*\s*$")


def ends_mid_sentence(html):
    t = re.sub("<[^>]+>", "", html).strip()
    return bool(t) and not UNFINISHED.search(t)


def same_case(a, b):
    """Two heading lines that are one wrapped title are set alike. A
       section heading and the subtitle beneath it are not: No. 113 sets
       FROM THE CEILING over The Men with Their Eyes Open, and joining
       those would be wrong. Caps-vs-caps or neither, measured on the
       letters only."""
    def caps(h):
        t = re.sub("[^A-Za-z\u00c0-\u024f]", "", re.sub("<[^>]+>", "", h))
        return bool(t) and t == t.upper()
    return caps(a) == caps(b)


def is_verse_head(text):
    return bool(re.match(r"^\s*VERSE\b", text.strip(), re.I))


def line_is_italic(line):
    """True when the whole line is set in italic — not a word of it,
       all of it. Emphasis inside a sentence fails this; an epigraph
       set as a block passes."""
    marks = [("Italic" in c["fontname"] or "Oblique" in c["fontname"])
             for c in line["chars"] if c["text"].strip()]
    return bool(marks) and all(marks)


def extract(path):
    """Walk the pages and turn lines into blocks. A block is a
       paragraph, a heading, or a line of verse. What sorts them is the
       book's own body size, measured first, so a novella set at 10.6
       reads the same as one set at 9."""
    blocks = []
    in_verse = False
    # True from a chapter heading until the first line of ordinary
    # prose under it. Only inside that window can a line be taken for
    # verse on its italics alone.
    at_chapter_top = False
    para = []
    # Italic lines caught by the epigraph rule are held here rather
    # than emitted one by one, because a single line cannot tell you
    # whether it was broken by a poet or by the measure — only the run
    # it belongs to can. See flush_italic.
    ital = []
    # Page and vertical position of the last heading line emitted.
    head_pos = None
    # True while the lines just read were Persian verse or the English
    # set under it (see rtl_line).
    after_fa = False

    def flush():
        if para:
            blocks.append({"t": "p", "h": " ".join(para)})
            para.clear()

    def flush_italic():
        """Decide what the run of whole-italic lines actually was.

           A paragraph of prose that happens to be set in italic fills
           every line it has and can only fall short on the last one:
           the breaks are the measure running out, not the writing,
           and joining them is a repair. Verse does not do that. Even
           a long verse line that reaches the margin sits among short
           ones, so the run fails the test and keeps its breaks.

           The test is the shape of the whole run — every line but the
           last one full — not whether any single line is full, and
           that is what separates the two. It says nothing about the
           last line, which may fall short or may happen to fill out.
           Tested against every book here: the italic captions under
           FROM THE BOOK and FROM THE MARGIN in No. 69, the ones in
           No. 53 and the glossary heads in Nos. 61 and 62 all join;
           the verse in Nos. 20, 63, 64 and 65 is untouched, including
           the lines in it that do reach the margin."""
        if not ital:
            return
        wrapped = len(ital) > 1 and all(w for _, w in ital[:-1])
        if wrapped:
            blocks.append({"t": "p", "h": " ".join(h for h, _ in ital)})
        else:
            for h, _ in ital:
                blocks.append({"t": "v", "h": h})
        ital.clear()

    with pdfplumber.open(path) as pdf:
        body, left, lead, right = measure(pdf)
        head_at = body * HEAD_RATIO
        small_at = body * FURNITURE

        for pageno, page in enumerate(pdf.pages):
            prev_top = None
            top_edge = MARGIN_PT
            foot_edge = page.height - MARGIN_PT

            for line in page.extract_text_lines():
                text = line["text"].strip()
                if not text:
                    continue
                # Where the last heading line was put, so the next one
                # can be asked whether it follows at ordinary leading.
                # Measured against the previous HEADING rather than the
                # previous line of any kind: a part title alone on its
                # page is followed by a folio and then, overleaf, a
                # section heading two lines below the top of the sheet,
                # and against those two neighbours it looks continuous.
                near = (head_pos is not None
                        and head_pos[0] == pageno
                        and 0 < line["top"] - head_pos[1] <= lead * 1.6)

                size = round(max(c["size"] for c in line["chars"]), 1)

                # Page furniture: a folio, or a running head. Both sit
                # in a margin, or are set smaller than the body, or are
                # nothing but a number.
                if re.fullmatch(r"[0-9ivxlcIVXLC]+", text):
                    continue
                if size < small_at and (line["top"] < top_edge
                                        or line["top"] > foot_edge):
                    continue
                if line["top"] > foot_edge and len(text) < 60:
                    continue

                fa_line = rtl_line(line)
                if fa_line:
                    flush_italic()
                    flush()
                    blocks.append({"t": "v", "h": fa_line})
                    after_fa = True
                    continue
                # The English under a Persian stanza is its translation,
                # set in italic. A run of it goes through the same test
                # as an epigraph (flush_italic): lines that each fill the
                # measure were a paragraph and are joined; short lines
                # were the stanza's own and keep their breaks.
                if after_fa and line_is_italic(line) and size < body * HEAD_RATIO:
                    flush()
                    ital.append((line_html(line), line["x1"] >= right * FULL_LINE))
                    continue
                after_fa = False

                html = line_html(line)

                # Set larger than the body: a chapter, a part title.
                # "full" says the line reached the right edge, so the
                # typesetter wrapped it — see join_heads in tidy().
                if size >= head_at:
                    flush_italic()
                    flush()
                    in_verse = is_verse_head(text)
                    at_chapter_top = True
                    blocks.append({"t": "h", "h": html,
                                   "full": line["x1"] >= right * FULL_LINE,
                                   "near": near})
                    head_pos = (pageno, line["top"])
                    continue

                # Some of these books mark their sections in capitals
                # at ordinary size instead — SESSION FOUR, REEL TWO.
                # A short line shouting on its own is a heading too.
                letters = re.sub(r"[^A-Za-z]", "", text)
                # ...unless it is the last word of a sentence the line
                # above left open: "a sign on its side ... that said WOMEN"
                # / "ONLY." in No. 129, which a page wrapped so that the
                # one capitalised word stood alone.
                tail = (para and ends_mid_sentence(para[-1])
                        and re.fullmatch(r"[A-Z][A-Z\u2019'-]*[.!?]?[\u201d\u2019\"]?", text))
                if (letters and len(text) < 70 and text == text.upper()
                        and len(letters) > 2 and not tail):
                    flush_italic()
                    flush()
                    in_verse = is_verse_head(text)
                    at_chapter_top = True
                    blocks.append({"t": "h", "h": html,
                                   "full": line["x1"] >= right * FULL_LINE,
                                   "near": near})
                    head_pos = (pageno, line["top"])
                    continue

                # A numbered chapter line set at body size and in
                # mixed case — "1. Juno — Baker, Under the Thermometer".
                # The two rules above cannot see it: it is not set
                # larger, and it is not shouting. Some books mark their
                # chapters this way and nothing else on the page tells
                # them apart, so the shape has to be named.
                #
                # Deliberately narrow, and measured before it was
                # added: the number, a dot, one or two capitalised
                # words, an em dash with spaces round it, and the whole
                # line under 70 characters. Run against every read/*.json
                # in the catalogue it matched 115 lines in three books
                # — Nos. 61, 62 and 105 — and every one of them was a
                # chapter heading being read as prose. Nothing else in
                # 104 books matched. Widen it only with the same test:
                # ordinary prose beginning with a figure is common, and
                # what keeps this off it is the whole-line anchor.
                if (len(text) < 70 and (CHAPTER_LINE.match(text)
                                         or CHAPTER_DOT.match(text))):
                    flush_italic()
                    flush()
                    in_verse = is_verse_head(text)
                    at_chapter_top = True
                    blocks.append({"t": "h", "h": html,
                                   "full": line["x1"] >= right * FULL_LINE,
                                   "near": near})
                    head_pos = (pageno, line["top"])
                    continue

                if in_verse:
                    # Each line stands alone: in verse the breaks are
                    # the writing, and joining them would be a rewrite.
                    blocks.append({"t": "v", "h": html})
                    continue

                # An epigraph standing under a chapter heading: whole
                # line italic, and set a step down from the body. The
                # older rule only knew verse when a heading said the
                # word VERSE, so a book that opens its chapters with a
                # prayer instead had those lines rejoined into prose —
                # and in verse the breaks are the writing.
                #
                # Deliberately narrow. It asks for all three at once:
                # inside the opening run of a chapter, every character
                # italic, and smaller than the body. Emphasis inside a
                # sentence is set at body size and fails on the third
                # count; a whole italic chapter would fail on it too.
                if (at_chapter_top and line_is_italic(line)
                        and small_at <= size < body):
                    flush()
                    ital.append((html, line["x1"] >= right * FULL_LINE))
                    continue

                if size < small_at:
                    continue          # a caption or a stray running head

                # Ordinary prose has begun; the window closes until the
                # next heading.
                flush_italic()
                at_chapter_top = False

                # Two ways a book opens a paragraph, and these ten
                # use both: an indented first line, or a line of air
                # above it. Either one is enough.
                indented = line["x0"] >= left + INDENT_PT
                spaced = prev_top is not None and (line["top"] - prev_top) > lead * 1.3
                if (indented or spaced) and para:
                    flush()
                para.append(html)
                prev_top = line["top"]
            flush_italic()
            flush()
    return blocks


# The copyright page, in the words it always uses. Some books set
# these lines at body size, so no measurement will catch them.
BOILERPLATE = re.compile(
    r"^\s*(ISBN\b|Copyright\s*(\u00a9|\(c\))|All rights reserved"
    r"|This is a work of fiction|Typeset in\b|Printed in\b"
    r"|Roya Publication[s]?\s*(No\.|\u00b7)|A ROYA PUBLICATION\s*$"
    r"|ROYA PUBLICATION[S]?\s*$)", re.I)

# A chapter marked by number and name at body size, in mixed case:
# "1. Juno — Baker, Under the Thermometer", "2. THE CALL — the woman
# in the forest". See the note at its use for how narrow this is and
# why.
CHAPTER_LINE = re.compile(
    r"^\s*\d{1,2}\.\s+[A-Z][\w’']*(?:\s+[A-Z][\w’']*)?"
    r"\s+—\s+\S.{0,50}$")

# The same thing in another dress: a chapter marked by a spelled-out number
# in capitals and the narrator's name, divided by a middle dot — "ONE · Kayla",
# "TWENTY-EIGHT · Nasim". Body size again, and not all-caps, so neither of the
# two rules above can see it. Anchored at BOTH ends and nothing else allowed on
# the line, which is what keeps it off ordinary prose: a loose version of this
# pattern matched "twenty-two birds. That if you were nobody, you w\u2026" in the
# same book. Run against every read/*.json in the catalogue it matched 28 lines
# in one book, No. 106, and every one was a chapter heading. Nothing else
# matched anywhere.
CHAPTER_DOT = re.compile(
    r"^[A-Z][A-Z–\-]{1,20}\s*·\s*[A-Z][\w’']{1,20}$")

# Where the reading starts, however the book announces it. Kept tight:
# a looser pattern matched "Book I of the Borrowed Sun Cycle" on a
# title page and opened the book on its own half-title.
OPENER = re.compile(r"^\s*(A NOTE FROM THE AUTHOR|CHAPTER\b|PART\s+(ONE|I)\b)", re.I)

# The author's name set alone on a line — the foot of a title page, and the
# fallback seam when a book's copyright page did not survive extraction.
# Anchored both ends so it cannot match the name inside a sentence.
BYLINE = re.compile(r"^\s*(by\s+)?CHEW\s*Z\s*$", re.I)

# A line of a contents list: a short title with the page it is on.
# Some books head the list with the word CONTENTS and some simply
# start listing, so the shape has to be recognised on its own.
CONTENTS_LINE = re.compile(r"^.{0,70}?\s\d{1,3}$")

# A heading that is really a line of the contents list: a section
# title with its page number beside it. It has to be told apart from a
# real heading that merely ends in a number — CHAPTER 1, NOTE 12 —
# and what separates them is how much title stands in front of the
# number. A listed line carries three words or more ("PART ONE — THE
# BAG 12", "Incident Log I 19"); a real heading carries one ("CHAPTER
# 1"). Reusing CONTENTS_LINE here instead ate the CHAPTER 1 of No. 16
# and left its first chapter opening on its title with no heading.
CONTENTS_HEAD = re.compile(r"^\s*(?:\S+\s+){2,}\S+\s+\d{1,3}$")

# A whole contents list run together into one paragraph. It happens
# when the entries are set with no indent and no extra leading, so
# nothing tells the paragraph rule to break them apart: "1. A bag on a
# rack is a bag nobody has. 13 2. Never correct a man who is already
# sure. 16 3. ...". What gives it away is the seam — a page number
# followed straight away by the next entry's number. Two seams is
# already more than prose does by accident.
CONTENTS_RUN = re.compile(r"\d{1,3}\s+\d{1,3}\.\s")


def drop_contents(blocks):
    """Lose the contents list. Alone, a line like "Hearing One — the
       Founding 14" is indistinguishable from a heading; three or more
       in a row are unmistakably a list, so runs are what we look
       for."""
    plains = [re.sub("<[^>]+>", "", b["h"]).strip() for b in blocks]
    drop = set()
    run = []
    for i, text in enumerate(plains):
        if CONTENTS_LINE.match(text):
            run.append(i)
            continue
        if len(run) >= 3:
            drop.update(run)
        run = []
    if len(run) >= 3:
        drop.update(run)
    return [b for i, b in enumerate(blocks) if i not in drop]


# An emphasis marker the typesetter italicised instead of removing.
# The author writes *like this*, the setter turns the marked span
# italic — and leaves the two asterisks in it, so the page carries the
# emphasis twice, once in the font and once in punctuation. It shows
# in the printed book as well; this only cleans the reading text.
#
# Kept deliberately narrow, because an asterisk is not always noise:
# Nos. 13, 49, 61 and 62 use "* * *" as a scene break, and No. 11
# marks its emphasis with asterisks and no italic at all, so there the
# asterisk is carrying the meaning on its own. Both are left alone by
# asking for an asterisk that touches an emphasis boundary — one that
# opens a run with text after it, or one that follows a closing tag.
# No. 19's lone italic asterisk survives the first rule for the same
# reason: taking it out would leave an empty <em>.
STAR_OPEN  = re.compile(r'(<em>\s?)\*(?=[^<])')
STAR_CLOSE = re.compile(r'(</em>)\*')

# A glyph the PDF draws but cannot name. No. 74 sets one Persian word
# in Amiri with no usable character mapping, so it extracts as five
# NULs — invisible in the file and nothing on the page. Dropped here;
# the word is missing from the reading text either way, and that is a
# fault in the PDF, not something this script can recover.
NULLS = re.compile("\x00+")


def join_heads(blocks):
    """Put a heading that wrapped back on one line.

       Books 80 and 83 head every entry with a whole sentence — a
       detained woman's pledge, a crane driver's lift plan — and those
       run past the measure and wrap. Each line arrived here as its own
       heading, so the reader showed "PLAN 4471 · 12 ORDIBEHESHT 1403 ·
       GLAZING UNIT TO" and then, a heading's worth of space below it,
       "ROOF, TWO STOREYS, SOUTH SIDE".

       Two things have to be true, and the second one is what stops it
       eating real headings. The line above has to have reached the
       right edge — the italic buffer's own test, so it wrapped rather
       than ended — and the line below has to follow it at ordinary
       leading, on the same page. A part title and the section heading
       under it are separated by air the typesetter put there on
       purpose, so they fail the second test even where a display size
       carries the part title far enough right to pass the first."""
    out = []
    i = 0
    while i < len(blocks):
        if blocks[i]["t"] != "h":
            out.append(blocks[i])
            i += 1
            continue
        j = i
        while j < len(blocks) and blocks[j]["t"] == "h":
            j += 1
        run, k = blocks[i:j], i
        while k < j:
            line = [blocks[k]]
            while (k + 1 < j and blocks[k + 1].get("near")
                   and (blocks[k].get("full")
                        or (ends_mid_sentence(blocks[k]["h"])
                            and same_case(blocks[k]["h"],
                                          blocks[k + 1]["h"])))):
                k += 1
                line.append(blocks[k])
            out.append({"t": "h", "h": " ".join(b["h"] for b in line)}
                       if len(line) > 1 else blocks[k])
            k += 1
        i = j
    return out


def unstar(blocks):
    out = []
    for b in blocks:
        h = STAR_CLOSE.sub(r"\1", STAR_OPEN.sub(r"\1", b["h"]))
        h = NULLS.sub("", h)
        out.append({"t": b["t"], "h": h})
    return out


def drop_listed_headings(blocks):
    """Lose a contents list that carries no page numbers.

       Some books list their sections as a bare stack of titles, which
       looks exactly like a stack of headings. What gives the list away
       is that the book then goes on to use the same titles again, in
       the same order, as the sections themselves. So inside a long run
       of headings with no prose between them, any title that turns up
       again later is the list's copy, not the section's."""
    runs, run = [], []
    for i, b in enumerate(blocks):
        if b["t"] == "h":
            run.append(i)
        else:
            if len(run) >= 4:
                runs.append(run)
            run = []
    if len(run) >= 4:
        runs.append(run)

    plains = [re.sub("<[^>]+>", "", b["h"]).strip().upper() for b in blocks]
    drop = set()
    for run in runs:
        for i in run:
            later = plains[i + 1:]
            if plains[i] and plains[i] in later:
                drop.add(i)
    return [b for i, b in enumerate(blocks) if i not in drop]


# ── the narration opening ───────────────────────────────────────────────
# tidy() opens the book at the author's note, because the page around the
# reader already carries the title, the imprint and the synopsis. A
# recording has no page around it: a listener who presses play gets no
# title, no publication number and no idea what the book is.
#
# So those pages go back in front. read/NN.json then becomes the one text
# the reader and the narrator both work from, which is the whole reason
# the highlight can run from the first word — build-audio-sync.py aligns
# the recording against this file and nothing else.

RTL = re.compile(r"[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]")

# The last thing the narrator says. The glossary itself stays in the file
# for readers on the site; it is a reference list, and reading two hundred
# headwords aloud serves nobody.
GLOSSARY_NOTE = "For the glossary, see the PDF edition of this book."


def book_titles(path="stories.js"):
    """Titles by number, read off stories.js so the spoken opening can
       never disagree with the shelf."""
    try:
        src = open(path, encoding="utf-8").read()
    except OSError:
        return {}
    out = {}
    # The quoted-string part is [^"\\] | \\. — any character that is not a
    # quote or a backslash, or an escape pair. It was written with FOUR
    # backslashes, which asks for two literal ones, so a title containing
    # a single \uXXXX escape did not match. The regex then did not fail:
    # .*? simply walked on to the NEXT title: in the file, so that book
    # took the following book's name and the following book got none at
    # all. Nothing reports it — the wrong name is simply spoken at the
    # head of the recording. Checked across all 116 books: this spelling
    # and the old one return identical titles for every one of them.
    for m in re.finditer(r"num:\s*(\d+)\s*,.*?title:\s*\"((?:[^\"\\]|\\.)*)\"",
                         src, re.S):
        n = int(m.group(1))
        if n not in out:
            # encode() then decode("unicode_escape") turns a literal ā into
            # mojibake — the first call makes UTF-8 bytes and the second
            # reads them as latin-1. It survived because no title in the
            # catalogue had a non-ASCII character in it until No. 103.
            # backslashreplace puts a literal back as its own escape, so
            # both spellings now arrive as the same character.
            out[n] = (m.group(2)
                      .encode("latin-1", "backslashreplace")
                      .decode("unicode_escape"))
    return out


def narration_front(blocks, stop, num, titles):
    """What stands between the copyright page and the author's note.

       Every book in the catalogue sets the same three things at the front
       — title, byline, ISBN — and then whatever front matter it actually
       has: a dedication, an epigraph, the synopsis. The ISBN is therefore
       the seam, and taking everything after the LAST boilerplate line
       before the author's note gets the real front matter on all of them
       without having to know which pages any one book happens to use."""
    last_boiler = -1
    for i, b in enumerate(blocks[:stop]):
        plain = re.sub("<[^>]+>", "", b["h"]).strip()
        if BOILERPLATE.match(plain):
            last_boiler = i
    # The seam above assumes the copyright page survives extraction, and it
    # does not always. A book that sets that page small enough to read as
    # page furniture loses it in extract(), BOILERPLATE then matches
    # nothing, last_boiler stays at -1, and the whole title page — title,
    # bilingual title, byline — is "front matter" and is spoken twice, once
    # as the synthetic header below and once as itself. No. 103 is the book
    # that showed this; No. 102 showed the same duplication from the other
    # direction and was repaired in its output rather than here, which this
    # document's own canon records as the wrong fix.
    #
    # The byline is the second seam. Every title page in the catalogue ends
    # on the author's name set alone, so when the ISBN is missing, the last
    # standalone byline before the book opens is where the title page stops.
    if last_boiler < 0:
        for i, b in enumerate(blocks[:stop]):
            plain = re.sub("<[^>]+>", "", b["h"]).strip()
            if BYLINE.match(plain):
                last_boiler = i
    kept = []
    for b in blocks[last_boiler + 1:stop]:
        plain = re.sub("<[^>]+>", "", b["h"]).strip()
        if not plain or BOILERPLATE.match(plain):
            continue
        # Persian on these pages — a bilingual title, an epigraph — comes
        # out of the PDF as reversed presentation forms. The reader never
        # showed it, because it never got this far, and a narrator cannot
        # read it. Letting it through now would only put mojibake into
        # both. Nos. 78 and 96 are the ones this affects.
        if RTL.search(plain) and len(RTL.findall(plain)) * 4 > len(plain):
            continue
        kept.append(b)
    title = titles.get(num, "")
    spoken = []
    if title:
        spoken.append({"t": "h", "h": title.upper()})
    spoken.append({"t": "p", "h": "Roya Publication No. %d" % num})
    spoken.append({"t": "p", "h": "by Chew Z"})
    return spoken + kept


def glossary_note(blocks):
    """Put the pointer in front of the glossary heading, so the last thing
       spoken is where to find what is not being read."""
    for i, b in enumerate(blocks):
        plain = re.sub("<[^>]+>", "", b["h"]).strip()
        if b["t"] == "h" and re.match(r"^\s*GLOSSARY\b", plain, re.I):
            return blocks[:i] + [{"t": "p", "h": GLOSSARY_NOTE}] + blocks[i:]
    return blocks


def tidy(blocks, num=None, titles=None):
    """Find where the book proper begins, drop the contents list, and put
       back paragraphs that a page break cut in half.

       The title page, the imprint and the synopsis used to be dropped
       here — the site says all of that already. They are kept now, and
       spoken, because the recording has no site around it. Pass num to
       get them; without it the old behaviour is unchanged."""
    # Find the first thing that is the book rather than its front
    # matter. Most announce it with a heading; some set the same words
    # at body size, at the head of a paragraph, so both are checked.
    start = 0
    for i, b in enumerate(blocks):
        plain = re.sub("<[^>]+>", "", b["h"]).strip()
        author_note = re.match(r"^\s*A Note from the Author\b", plain, re.I)
        # A chapter opening counts only when it is set as a heading;
        # as a paragraph it is far more likely to be a title page.
        if (b["t"] == "h" and OPENER.match(plain)) or author_note:
            start = i
            # Set inline: cut the announcement off the paragraph and
            # give it back as the heading it was meant to be.
            if b["t"] == "p":
                m = re.match(r"^\s*(A Note from the Author)\s*(.*)$",
                             plain, re.I | re.S)
                if m:
                    blocks[i] = {"t": "h", "h": m.group(1).upper()}
                    blocks.insert(i + 1, {"t": "p", "h": m.group(2)})
            break

    front = (narration_front(blocks, start, num, titles or {})
             if num is not None else [])
    blocks = drop_listed_headings(drop_contents(blocks[start:]))
    start = 0

    out, skipping = [], False
    for b in blocks:
        plain = re.sub("<[^>]+>", "", b["h"]).strip()
        if b["t"] == "h" and not skipping:
            skipping = bool(re.match(r"^\s*CONTENTS\b", plain, re.I))
            if skipping:
                continue
        if skipping:
            # A heading inside the list is still the list. No. 71 sets
            # its five part titles a size up, so they came through as
            # headings — and the old rule, which re-decided on every
            # heading, read the first of them as proof the list was
            # over and let the whole contents page into the book. A
            # heading that carries its own page number is a listed
            # line; only one that does not means the list has ended.
            if b["t"] == "h":
                if CONTENTS_HEAD.match(plain):
                    continue
                skipping = False
            else:
                # A contents list is a run of short lines. The moment a
                # real paragraph turns up the list is over — some books
                # have no heading after it to say so, and without this
                # the rest of the novella went in the bin with the list.
                # Unless the paragraph is the list: see CONTENTS_RUN.
                long_enough = b["t"] == "p" and len(plain.split()) > 25
                if long_enough and len(CONTENTS_RUN.findall(plain)) < 2:
                    skipping = False
                else:
                    continue
        if not plain:
            continue
        if BOILERPLATE.match(plain):
            continue          # the copyright page, wherever it landed
        if (out and out[-1]["t"] == "p" and b["t"] == "p"
                and not re.search(r'[.?!"\u201d\u2019]\s*$', out[-1]["h"])
                and plain[:1].islower()):
            out[-1]["h"] += " " + b["h"]
            continue
        out.append(b)
    # Last, so that a run of emphasis broken across a page break has
    # already been joined back together before its markers are read.
    return glossary_note(front + unstar(join_heads(out)))


def build(num, titles=None):
    src = os.path.join(PDF_DIR, f"{num}.pdf")
    blocks = tidy(extract(src), int(num), titles if titles is not None else book_titles())
    words = sum(len(re.sub("<[^>]+>", "", b["h"]).split())
                for b in blocks if b["t"] in ("p", "v"))
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(OUT_DIR, f"{num}.json"), "w", encoding="utf-8") as f:
        json.dump({"blocks": blocks}, f, ensure_ascii=False, separators=(",", ":"))
    return len(blocks), words


if __name__ == "__main__":
    nums = sys.argv[1:]
    if not nums:
        nums = sorted(f[:-4] for f in os.listdir(PDF_DIR) if f.endswith(".pdf"))
    for n in nums:
        b, w = build(n)
        print(f"read/{n}.json — {b} blocks, {w} words")
