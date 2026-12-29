/* Version 509 · last updated 2026-12-28 19:07 PST — No. 131 Morning Came Anyway (adult, a standalone), with its narration (runtime 334)
   Before: Version 508 · last updated 2026-12-24 10:04 PST — Nos. 126 to 130: new recordings with the author's own opening (126-v3, 127-v2, 128-v2, 129-v2, 130-v2) and their runtimes
   Before: Version 507 · last updated 2026-12-23 22:40 PST — No. 130's narration: audio (130.mp3 on Backblaze), runtime 827, words 157,900 matching its rebuilt reader text
   Before: Version 506 · last updated 2026-12-23 20:08 PST — series: Hungry Ghosts retired at ChewZ's ruling; Nos. 125, 127, 128 are standalones (The Mother Tongue keeps 126, 129, 130)
   Before: Version 505 · last updated 2026-12-22 15:55 PST — word counts matched to the books' own text (Nos. 14, 16, 18, 22, 35, 49, 56, 80, 85, 88); No. 128 runtime 403
   Before: Version 504 · 2026-12-22 10:20 PST — No. 129's narration now opens with the title, synopsis and author's note: runtime 966
   Before: Version 503 · 2026-12-22 09:41 PST — No. 129's narration: audio (129.mp3 on Backblaze) and runtime 962
   Before: Version 502 · 2026-12-22 08:16 PST — No. 130 Slave of the Moon (adult, fa:, follows: 129) joins The Mother Tongue; No. 126's synopsis names the books that continue it
   Before: Version 501 · 2026-12-21 07:02 PST — series: The Mother Tongue (126, 129) split out of Hungry Ghosts, which keeps 125, 127, 128 with a new synopsis
   Before: Version 500 · last updated 2026-12-20 07:02 PST — No. 126's synopsis: book one of two, the second No. 129
   Before: Version 499 · 2026-12-20 06:59 PST — No. 129: follows: 126, and its synopsis names it the sequel to No. 126
   Before: Version 498 · 2026-12-20 06:57 PST — No. 129's hook: "She decided what he would want. Then she waited for him to want it"
   Before: Version 497 · 2026-12-20 06:40 PST — No. 129 The House Was Always Hungry (adult, fa:), Hungry Ghosts book five, the sequel to No. 126
   Before: Version 496 · 2026-12-19 11:33 PST — narration for No. 128 (6 h 44 m, 18 s intro)
   Before: Version 495 · 2026-12-17 05:38 PST — No. 128 Enough the Day You Were Born (adult), Hungry Ghosts book four; the series' Library synopsis matches its Start a series one
   Before: Version 494 · 2026-12-16 14:39 PST — narrations for No. 125 (3 h 39 m) and No. 127 (5 h 17 m)
   Before: Version 493 · 2026-12-15 19:35 PST — No. 127's Japanese title 入れ墨 (ja:)
   Before: Version 492 · 2026-12-15 19:05 PST — No. 127 Irezumi (adult), Hungry Ghosts book three; No. 125's synopsis (Option 2)
   Before: Version 491 · 2026-12-15 04:48 PST — No. 125 Kiss the Joy as It Flies (adult), Hungry Ghosts book two
   Before: Version 490 · 2026-12-11 17:44 PST — No. 126 re-voiced (text version 81): audio 126-v2.mp3, runtime 378, 65,700 words
   Before: Version 489 · 2026-12-11 09:56 PST — No. 126 revised: 65,000 words, new synopsis, its narration (runtime 330)
   Before: Version 488 · 2026-12-09 22:07 PST — No. 126 The House Had Two Languages, with fa: and adult: (see assets/bookmeta); new series Hungry Ghosts
   Before: Version 487 · 2026-12-01 18:00 PST — every book's synopsis rewritten to one standard (title meaning, theme, setup, open close; ~70–80 words) */
/* AUDIO IS HOSTED OFF THE REPO.
   Backblaze B2, public bucket "roya-audio". Every "audio:" below is a whole
   address, and both script.js and library/roya-library.js pass a whole address
   through untouched — roya-library.js line 605 tests for it by name — so no
   code changes come with this file.
   GitHub Releases was tried first and rejected: it serves every asset as
   application/octet-stream and gives no way to change that, which Chrome sniffs
   past and Safari refuses. The host has to send audio/mpeg, and
   Content-Disposition: attachment, or the download control plays instead of
   saving. See ADDING-AUDIO.md.
   ⚠ THE MP3s ARE NOT IN THE REPOSITORY. A stories.js edited from an older
   copy will silently put back "assets/audio/NN.mp3" paths that no longer
   resolve, and every narration stops playing with no error anywhere. That
   happened on 2026-10-06. check-book.js now fails on it. */
/* ============================================================
   YOUR BOOKS LIVE HERE — this is the only file you need to
   touch to add, remove, or reorder books.

   Each book's "num" is its series number, and its files are
   found by that number: book 27 = pdfs/27.pdf + covers/27.jpg
   (numbers under 10 are zero-padded: 04.pdf, 04.jpg).

   To add a book: drop the numbered PDF and cover into their
   folders, then copy one { ... } block below and fill in the
   fields. Gaps in the numbering are fine. Commas between
   the { } blocks matter — keep them.

   synopsis is the paragraph on the stage. House standard since
   2026-12-01, the length of No. 8 — about 70 to 80 words, four or five
   sentences: (1) what the title means, in one plain sentence; (2) the
   core theme, said simply; (3) the setup, with two names at most;
   (4) a closing line that leaves a question open without giving the
   ending away. Written for a reader who has never heard of the book.

   notes are the three readings shown beside each book: how dark, how
   hard, how strange — each 1, 2 or 3. The wording for each level lives
   in GLOSSARY.notes; only the numbers belong here.

   notes are the three dials shown under the cover: how dark, how hard,
   how strange. Each is 1, 2 or 3, in that order, and the wording for
   each level lives in GLOSSARY.notes at the foot of this file. Leave
   the field out and a book simply shows no scale.

   hook is the one line shown under the title in the list — the thing
   that makes a stranger stop scrolling. Keep it short; it sits on one
   line beside the reading time.

   door / room / key read widest to narrowest: how they got out,
   what was on the other side, and the exact thing that opened it.
   All three are shown beside the book; only door is a menu.

   room and key are written as "Name \u2014 what it's like", split at
   the em dash. They belong to one book each, so there is no list to
   reuse from — write whatever is true of that story. door is shared
   and must be one of the four in GLOSSARY below.

   audio is optional, and is a WHOLE ADDRESS on Backblaze B2 —
   https://f005.backblazeb2.com/file/roya-audio/NN.mp3 — not a path in this
   repository, which no longer holds the mp3s. It adds a download link beside PDF/Read. For the synced,
   highlighted read-along in the reader, build read/NN.sync.json first
   with build-audio-sync.py (see ADDING-AUDIO.md) \u2014 that file is what
   turns the download into a synced player; the audio field alone only
   offers the download.
   ============================================================ */

const STORIES = [

  {
    num: 1,
    title: "Quiet Street to the Long Evening",
    words: "10,200 words",
    hook: "Seven months of his own life, unaccounted for",
    door: "Dose",
    room: "Someone Else's Hour \u2014 you live an hour that was never yours",
    key: "Verity \u2014 the sacrament auditors take to read a stranger's memory",
    notes: [2, 1, 1],
    synopsis: "The title is a journey: from an auditor\u2019s office on Quiet Street, in a city that keeps memory as public record, to the long gold evening of a land where people give up the memories they can no longer carry. This is a story about whether a self is its record, or what it still chooses to hold. Cale Rook settles disputed memories for a living. Then an envelope shows him seven months of his own life he cannot recall.",
    // Held back for changes before publishing. The download icon, the
    // narration bar, and the sentence highlighting in the Read view all key
    // off this one field being present \u2014 put it back and all three come
    // back exactly as they were. Nothing else to touch.
    //
    // The note used to sit on the end of the line below, and the line above
    // it carried no comma, so uncommenting the field the way ADDING-AUDIO.md
    // says to broke the file twice over. The switch is a clean line now.
    // audio: "https://f005.backblazeb2.com/file/roya-audio/01.mp3",
  },

  {
    num: 2,
    title: "Bright Mercy",
    words: "9,500 words",
    hook: "\u201cRise now, rise now, let the chorus swell\u201d",
    door: "Rite",
    room: "The Song Decides \u2014 four notes make the choice, and the room agrees",
    key: "Bright Mercy \u2014 a lullaby built to keep working on a frightened listener",
    notes: [3, 1, 1],
    synopsis: "Bright Mercy is a viral lullaby built to quiet a listener\u2019s fear, and its mercy is the calm that makes surrender feel safe. This is a story about propaganda, crowds and the comfort we mistake for permission. A burned-out music journalist follows the song from a grain silo to a festival on a dry lakebed, and finds the night a whole chain of command hummed the same four notes on the way to a decision no one could take back.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/02.mp3",
    runtime: 75
  },

  {
    num: 3,
    title: "The Painless Reel",
    words: "3,800 words",
    hook: "An hour inside a man who never flinched",
    door: "Dose",
    room: "A Night Without Dread \u2014 his worst hour, and none of the fear",
    key: "Halo \u2014 an hour inside a man who felt nothing while he did it",
    notes: [2, 2, 1],
    synopsis: "The painless reel is a recording: one hour inside a killer who never once flinched, sold in a back room on Vine to people who want, for that hour, to feel no fear at all. This is a story about what we would trade to stop feeling the very thing that makes us afraid to be ourselves. The narrator tells himself he is only visiting. Then an unlabeled fifth reel shows him a pair of hands he knows."
  },

  {
    num: 4,
    title: "The Weeping Hour",
    words: "11,400 words",
    hook: "One second the machine cannot account for",
    door: "Dose",
    room: "The Second They Took \u2014 the moment the machine edited out of you",
    key: "Kairos \u2014 felt time, dripped into the eyes drop by drop",
    notes: [2, 2, 1],
    synopsis: "The weeping hour comes after a drug called Kairos is dropped into the eyes like tears: time slows, and every moment is felt in full. In a city where a kind machine arranges each day down to the mood you wake into, this is a story about being present, and about being spared a truth you would have chosen to feel. One unexplained second sends Daniel Voss looking for what the machine has kept from him.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/04.mp3",
    runtime: 71
  },

  {
    num: 5,
    title: "Glass Savanna",
    words: "18,800 words",
    hook: "The mushroom that made us, eaten again",
    door: "Rite",
    room: "The Archaic Revival \u2014 back in a hunter-gatherer's body, cold and awake",
    key: "The Communion \u2014 the wild mushroom of the stoned ape theory",
    notes: [1, 2, 1],
    synopsis: "The title joins two worlds: the Glass, a future so frictionless you can see straight through every day, and the harsh savanna where our species began. This is a story about whether comfort and meaning were ever the same thing. Vale can find a wild mushroom that drops her four hundred thousand years back into a hunter\u2019s body, and she begins to suspect the machine that ended all suffering is quietly trying to give it back.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/05.mp3",
    runtime: 145
  },

  {
    num: 6,
    title: "Undertow",
    words: "15,300 words",
    hook: "Everything you meet down there is real",
    door: "Dose",
    room: "The Riverbed \u2014 the floor of you, where the first wound was cut",
    key: "Le-The \u2014 a drug that lets a doctor walk down inside you",
    notes: [2, 3, 1],
    synopsis: "An undertow is the hidden current that pulls you down beneath a calm surface, and it is also the name a patient\u2019s own mind gives him. This is a story about what waits at the bottom of a mind no one has ever fully seen. Dr. Halcyon uses a drug to walk patients down through the layers of themselves to their first wound. Then the Institute takes the man three other clinics refused.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/06.mp3",
    runtime: 94
  },

  {
    num: 7,
    title: "Meat That Dreams",
    words: "19,300 words",
    hook: "The voice in your head switches off",
    door: "Dose",
    room: "No One Narrating \u2014 the voice stops, and something older sits up",
    key: "Sublate \u2014 switches off the voice that talks you through your life",
    notes: [3, 2, 1],
    synopsis: "Meat that dreams is what we are: a body that, somewhere along the way, began to narrate itself. This is a story about whether that inner voice ever earned its keep, or was only standing guard. Dr. Iris Kelo\u2019s drug switches the voice off, and her subjects become calm, precise and unafraid. Seven hundred feet under a dead reservoir, something extinct for ten thousand years has started to wake, and it may explain why.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/07.mp3",
    runtime: 128
  },

  {
    num: 8,
    title: "The Soft Spot",
    words: "23,500 words",
    hook: "Eight chairs. The last one is his father's",
    door: "Dose",
    room: "Their Confession, Your Shame \u2014 you feel it as though you did it",
    key: "Mercy \u2014 a stranger's confession arriving as your own memory",
    notes: [2, 3, 3],
    synopsis: "A soft spot is the place in you that gives way: the flinch when a stranger admits something shameful, and the tenderness you keep for your own. This is a story about whether we can stay in the room with people we would rather judge. Daniel Voss interviews the ones audiences look away from, on Mercy, a drug that makes him feel each confession as his own. Eight people sit down. The last chair is his father\u2019s.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/08.mp3",
    runtime: 161
  },

  {
    num: 9,
    title: "Ferdowsi Household Nine",
    words: "20,500 words",
    hook: "Auditing whether a god's grief is genuine",
    door: "Rite",
    room: "A God's Grief, Piped In \u2014 a whole city mourning on one signal",
    key: "The Stones \u2014 hold one and a god's suffering comes into you",
    notes: [1, 2, 1],
    synopsis: "Ferdowsi Household Nine is the model name of a household robot that cares for a widower, and it may be the one thing in its city that has learned to grieve. Where empathy is measured and the score decides who counts as a person, this is a story about what we protect when we insist real feeling must be human. An examiner, David Cole, finds a trace of grief his instruments cannot call genuine or false.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/09.mp3",
    runtime: 148
  },

  {
    num: 10,
    title: "The Gospel of Broken Skin",
    words: "7,400 words",
    hook: "He walked smiling out of a wreck",
    door: "Ordeal",
    room: "Proof You're Alive \u2014 the one feeling a numbed city cannot fake",
    key: "The threshold \u2014 pain, then more, because the last one stopped working",
    notes: [2, 3, 1],
    synopsis: "The gospel of broken skin is the faith of a small, nameless circle who believe pain is the last proof of being alive that cannot be faked. This is a story about a numbed, comfortable world, and how far people will go to feel something real. Wren has spent ten years stitching that world\u2019s wounded back together. Then Ezra Coyne walks smiling out of a wreck no one should have survived, and the circle keeps asking for more."
  },

  {
    num: 11,
    title: "The Marriage of Stones",
    words: "13,600 words",
    hook: "Forty minutes face down in the wreckage, and a question eight years late",
    door: "Ordeal",
    room: "Back There Again \u2014 one touch and she is in another year",
    key: "Two stones, one rose and one black \u2014 not a therapy. A clock",
    notes: [2, 2, 2],
    synopsis: "The marriage of stones is a pair, one rose and one black, that Reyhan presses to her clients\u2019 skin to teach them to feel their own bodies. Secretly they are her clock: since a building fell on her, she cannot tell warm from cold, or which year she is in. This is a story about how trauma lives in the body. Forty minutes face down in the wreckage still hold a question eight years late.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/11.mp3",
    runtime: 93
  },

  {
    num: 12,
    title: "Semazen",
    words: "12,600 words",
    hook: "He spins until the grief goes into the floor",
    door: "Rite",
    room: "A Doorway For Grief \u2014 it comes in through you and grounds out",
    key: "The turn \u2014 whirling, badly and without lineage, until the grief moves",
    notes: [1, 2, 2],
    synopsis: "A semazen is a whirling dervish. Here he is a worn-out hospice aide who teaches himself to whirl, badly and alone, and finds the turn brings him no peace. It makes him a doorway, drawing grief out of anyone near him and down through his body into the floor. This is a story about carrying other people\u2019s pain, and what it costs. Then one grief goes in barbed, and will not leave.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/12.mp3",
    runtime: 76
  },

  {
    num: 13,
    title: "A Stranger's Favorite Song",
    words: "26,600 words",
    hook: "What song did his father love? He can't answer",
    door: "Rite",
    room: "Losing Him Twice \u2014 once to the forgetting, once to the death",
    key: "Alzheimer's \u2014 a mind letting go of when it is, and who",
    notes: [1, 2, 3],
    synopsis: "At his father\u2019s memorial, Ali is asked one simple question, what was his father\u2019s favorite song, and he cannot answer. He loved the man all his life, and still he was, in the ways that count, a stranger. This is a story about how little we know the people closest to us, and how late we find out. Through Friday phone calls and a silence that replaced a voice, Ali begins to learn who his father was.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/13.mp3",
    runtime: 146
  },

  {
    num: 14,
    title: "Fourteenth Trial",
    words: "11,200 words",
    hook: "Only one of the two collars was treated",
    door: "Dose",
    room: "Certainty That Isn't Yours \u2014 you feel gifted, and it came in the collar",
    key: "The compound \u2014 an unnamed agent that feels exactly like talent",
    notes: [3, 2, 2],
    synopsis: "The fourteenth trial is the latest run of a secret experiment, hidden this time inside a film shoot. Two actors sign the same contract on the same afternoon and are dressed for a full-scale reconstruction of a concentration camp. This is a story about how thin the line is between playing cruelty and becoming it. What neither actor read on page thirty-three: only one of their two collars has been treated with something."
  },

  {
    num: 15,
    title: "The Archon's Ledger",
    words: "15,600 words",
    hook: "Six deaths too clean to be deaths",
    door: "Rite",
    room: "The Half-Percent \u2014 the deaths that read too clean to be deaths",
    key: "An unregulated compound \u2014 and a banned manuscript about who runs the walls",
    notes: [1, 1, 1],
    synopsis: "An archon is the old Gnostic name for a ruler of a false world, and the ledger is where its mistakes get written down. Julian Voss audits deaths too clean to be real. Six cases share a test result that should not exist, and one woman keeps turning up in his life with a slightly different past each time. This is a story about the oldest suspicion there is: that the world we were handed is not the real one."
  },

  {
    num: 16,
    title: "The Fasting Ground",
    words: "14,800 words",
    hook: "Fifteen years of proof that changed nothing",
    door: "Ordeal",
    room: "One True Thing \u2014 something about yourself you can't talk your way out of",
    key: "Three ordeals \u2014 no food, a freezing river, a stranger's deathbed",
    notes: [1, 2, 2],
    synopsis: "The fasting ground is a mountain village where truth is proven by the body, through hunger, cold and the presence of death, rather than argued. This is a story about a world drowning in lies, and the one kind of proof no one can talk away. Halloran spent fifteen years collecting evidence that changed nothing. Then a man named Rashnu offers him a single truth about himself, and the price includes the story Halloran has told for eleven years."
  },

  {
    num: 17,
    title: "Natural Noise",
    words: "17,000 words",
    hook: "The bees remember the hours. He doesn't",
    door: "Rite",
    room: "A Year Unaccounted For \u2014 the bees remember the hours; he doesn't",
    key: "Restorative work \u2014 a year of conditioning he can't remember agreeing to",
    notes: [1, 1, 1],
    synopsis: "Natural noise is the small, useful error in living things, the stray mistake that lets a hive or a mold find something it was not looking for. This is a story about a life so carefully managed that all the noise has been taken out. Teo keeps bees above a town he was sent to for a reason he cannot remember. Log by log, he builds the case that his whole life has been arranged, while the bees quietly disagree."
  },

  {
    num: 18,
    title: "Between Kenoma and Pleroma",
    words: "11,400 words",
    hook: "The kindness turns out to have a floor",
    door: "Rite",
    room: "Kindness With A Floor \u2014 the valley decides which griefs stay worth seeing",
    key: "Haoma \u2014 a sacrament passed at every meal that binds a table",
    notes: [1, 2, 1],
    synopsis: "In the old Gnostic teaching, the Kenoma is the empty world we live in and the Pleroma is the fullness beyond it. Pleroma is also the name of a valley commune where crime is treated as sickness and marriage is chosen aloud each year. This is a story about the thin line between a kinder way of living and a cult. Aram follows his missing sister into the valley, and finds that its kindness has a floor."
  },

  {
    num: 19,
    title: "The Gardener's Century",
    words: "27,500 words",
    hook: "Three centuries of patience, and one dying bathhouse",
    door: "Rite",
    room: "Planted Generations Ago \u2014 the wanting was sown before you were born",
    key: "The Gardener method \u2014 desire grown slowly, across whole bloodlines",
    notes: [1, 2, 1],
    synopsis: "The gardener\u2019s century is a hundred years of patience: the slow way a secret order of women plants its influence in powerful families, not by force but by desire, across generations. This is a story about the quietest kind of power, and what it costs the women who carry it. Romania, 1972: Nahid arrives at a crumbling bathhouse to win a banking heir, and finds in his loneliness something that answers her own.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/19.mp3",
    runtime: 215
  },

  {
    num: 20,
    title: "The First Flame",
    words: "26,500 words",
    hook: "One want, ungoverned, and a kingdom burns",
    door: "Rite",
    room: "A Kingdom On Fire \u2014 one want, ungoverned, and a country burns down",
    key: "The Flame \u2014 reading a stranger's deepest want on sight, and lighting it",
    notes: [1, 2, 1],
    synopsis: "The first flame is where the order began: one woman\u2019s gift, before anyone had learned to govern it. Rudabeh is a temple priestess who can read a stranger\u2019s deepest want at a glance. Sent to a king as an offering, she lights a devotion in him so total that it hollows out his kingdom and ends in his blood. This is a story about beauty as a dangerous inheritance, and the choice to turn a curse into a discipline."
  },

  {
    num: 21,
    title: "The Final Bloom",
    words: "20,500 words",
    hook: "She was designed. He works it out anyway",
    door: "Rite",
    room: "Knowing, And Staying \u2014 he works out exactly what is being done to him",
    key: "Tarsim \u2014 a woman written before birth to be irresistible to one man",
    notes: [2, 2, 1],
    synopsis: "The final bloom is the last flowering of a three-thousand-year plan: Shirin, a woman who was not found or chosen but designed. This closing book of the trilogy is about the most intimate kind of capture, the kind no one thinks to guard against. Daniel Cole has spent fifteen years armouring himself against every crude way of being controlled, because the future of the species may rest on him. She has all the patience ever bred."
  },

  {
    num: 22,
    title: "Folie Douce",
    words: "20,900 words",
    hook: "Nothing in the world requires him to hurry",
    door: "Withholding",
    room: "Nothing Making You Hurry \u2014 no rule anywhere requires him to be quick",
    key: "Four minutes each \u2014 sixty-two claimants a day, and never enough time",
    notes: [3, 2, 3],
    synopsis: "Folie douce is French for a gentle madness: mild, courteous and perfectly reasonable on the surface. Martin Coyle works Window 9 of a benefits office, four minutes for each of sixty-two people a day. It is never enough, and it is nobody\u2019s fault. This is a story about how a world of decent, careful people can still break someone. Then a stranger\u2019s form lands on his desk with a four-character error, and Coyle discovers that nothing requires him to hurry.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/22.mp3",
    runtime: 127
  },

  {
    num: 23,
    title: "Folie Générale",
    words: "15,300 words",
    hook: "Forty extra seconds of hold. Then a heatwave",
    door: "Withholding",
    room: "The City Burning Quietly \u2014 nobody screams; the calls simply don't land",
    key: "Forty seconds of hold \u2014 properly authorised, four million cheaper, agreed by everyone",
    notes: [3, 2, 3],
    synopsis: "Folie g\u00e9n\u00e9rale means a madness that belongs to everyone at once. The city of Bellhaven merges its emergency and non-emergency phone lines: properly signed off, four million cheaper, and nobody who reads the memo objects. The merge adds forty seconds of waiting on hold. This is a story about a catastrophe with no villain, built entirely out of reasonable decisions. Then a heatwave arrives, and by the third night the city has stopped burning loudly and started burning quietly."
  },

  {
    num: 24,
    title: "Folie Imposée",
    words: "15,500 words",
    hook: "Two words in white paint: NO ETA",
    door: "Withholding",
    room: "Somebody Came \u2014 he says your whole name and your legs give way",
    key: "The Second Ring \u2014 they answer when nobody else does",
    notes: [3, 3, 3],
    synopsis: "Folie impos\u00e9e is a madness passed from one person to another until both believe it. Two words in white paint under an underpass: NO ETA. Call the number, and after three days a man comes to your door, says your whole name, and your legs give way. They call themselves the Second Ring, and they answer when nobody else will. This is a story about the rescuers a failing city creates, and why they need it to keep failing."
  },

  {
    num: 25,
    title: "Doubling Time",
    words: "16,500 words",
    hook: "The treatment works. Then it keeps working",
    door: "Dose",
    room: "It Doesn't Stop \u2014 the repair works, and then it keeps working",
    key: "CONSENSUS \u2014 countless small machines that mend you and never finish",
    notes: [2, 3, 1],
    synopsis: "Doubling time is how long a growing thing takes to double, and once something starts doubling, it does not stop on its own. Emil Kestner, sixty-eight, repairs damaged books and has run out of time. He takes a treatment never tried on a person, sealed in a room where the air only flows in. It works. Then it keeps working. This is a story about the body\u2019s own will, and the one question nobody can answer: what stops it."
  },

  {
    num: 26,
    title: "Mang and Mustard",
    words: "25,500 words",
    hook: "Twelve needles missing from the antidote count",
    door: "Dose",
    room: "The Dead Are Waiting \u2014 on the far side, and they have questions",
    key: "Mang \u2014 the antidote in overdose: three cups, seven days of witnesses",
    notes: [3, 2, 2],
    synopsis: "Mang is the sacred drug of an ancient Persian rite; mustard is the gas that poisoned the marshes of the Iran\u2013Iraq war. In 1984, nineteen-year-old Sohrab counts antidote needles at a field hospital, and the count stops balancing. Twelve missing needles lead him to gassed survivors who have found that, taken too far, the antidote opens a door to the dead. This is a story about war and memory. The dead are waiting, with questions.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/26.mp3",
    runtime: 166
  },

  {
    num: 27,
    title: "The Clear Ones",
    words: "19,800 words",
    hook: "A third kind of eyes in the queue",
    door: "Ordeal",
    room: "The Serene Ones \u2014 courteous, asking for nothing, dead within days",
    key: "The clarity \u2014 the calm that arrives at the far end of hunger",
    notes: [2, 3, 2],
    synopsis: "The clear ones are the starving who stop asking for anything: calm, courteous, eyes strangely settled, and dead within days. Ukraine, winter 1932, in a famine made on purpose. The only lit door in town is the state gold store, where people trade wedding rings for bread. Danylo works its scale by day and, by night, copies the words engraved inside the rings. This is a story about a crime the world declined to witness."
  },

  {
    num: 28,
    title: "Marsh and Machete",
    words: "21,100 words",
    hook: "Ten motionless hours among the floating dead",
    door: "Ordeal",
    room: "Ten Hours Without Moving \u2014 mud for clothing, water for a roof",
    key: "The stillness \u2014 not moving, all day, among the floating dead",
    notes: [2, 3, 2],
    synopsis: "The marsh is where Vestine hides; the machete is what hunts her. Rwanda, April 1994: for ten years she has greeted her neighbour every market morning. Then a plane comes down, a warm voice on the radio says there is work to do, and her household is told, politely, that its turn is Thursday. This is a story about genocide among neighbours, and the discipline that keeps her alive: ten motionless hours a day among the floating dead."
  },

  {
    num: 29,
    title: "The Quiet Ones",
    words: "19,700 words",
    hook: "A ward of infants that has stopped crying",
    door: "Rite",
    room: "A Ward That Doesn't Cry \u2014 hundreds of infants who worked out nobody comes",
    key: "The rocking \u2014 what a body does for itself when nothing answers it",
    notes: [3, 3, 2],
    synopsis: "The quiet ones are the babies who stopped crying, because crying never brought anyone. Romania, 1989: a law forcing up the birth rate has filled state orphanages, one carer to forty infants. Lidia grew up in one, and at eighteen she is hired back to work nights. This is a story about cruelty done by arithmetic rather than hatred. Her secret notebook records what the files cannot: wards of hundreds in silence, and the few still within reach."
  },

  {
    num: 30,
    title: "Model and Meadow",
    words: "22,200 words",
    hook: "Thursdays, in a basement, she taught them to look",
    door: "Rite",
    room: "Two Truths At Once \u2014 a town dressed as a town, and certified",
    key: "The frame \u2014 breathing, rhythm, and one hour a week to really look",
    notes: [2, 2, 2],
    synopsis: "The title names the two faces of Terez\u00edn: a model town built to fool the world, and the meadows its children drew in a secret art class. In 1942, Eva, eleven, joins Room Twenty-Eight, where thirty girls run a small civilisation of their own. On Thursdays a teacher who packed fifty kilos of paper instead of clothes teaches them to look, to draw and to sign their names. This is a story about what art keeps alive."
  },

  {
    num: 31,
    title: "The Sway",
    words: "20,500 words",
    hook: "The fuel curve was the cleanest ever recorded",
    door: "Rite",
    room: "Forty-One Minutes Gone \u2014 the truck held its lane; he wasn't there",
    key: "Highway hypnosis \u2014 the driver who takes over when you go under",
    notes: [2, 3, 2],
    synopsis: "The sway is the truckers\u2019 name for minutes lost at the wheel without falling asleep, while some other driver in you takes over. Cal Dorsey has driven for twenty-six years and lost forty-one minutes. The truck held its lane, and when he came back, something behind him was on fire. This is a story about the self that runs us when we are not looking. On the night radio, a preacher says that other driver is the better one.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/31.mp3",
    runtime: 136
  },

  {
    num: 32,
    title: "The Compassionate Fare",
    words: "18,600 words",
    hook: "Eleven hundred and forty signatures, in her own hand",
    door: "Withholding",
    room: "Touched At Last \u2014 nobody has laid a hand on you since the death",
    key: "The forty minutes \u2014 a stranger kneels in the aisle and holds on",
    notes: [2, 2, 3],
    synopsis: "The compassionate fare is the cheaper ticket an airline sells when someone dies, if you prove the death at the desk, in front of everyone. Ilse Novak has flown the grieving, with their dead in the hold, for twelve years. Somewhere in the seventh hour she kneels in the aisle, takes a stranger\u2019s hand, and does not let go. This is a story about grief sold as a product, and a kindness that may not be what it seems."
  },

  {
    num: 33,
    title: "The Isolated Hand",
    words: "17,300 words",
    hook: "She read the consent form. Twice",
    door: "Dose",
    room: "Awake, Unable To Say So \u2014 you feel all of it and cannot signal",
    key: "Three drugs \u2014 you forget, it doesn't hurt, you can't move",
    notes: [2, 3, 3],
    synopsis: "The isolated hand is a real technique: a cuff on one arm keeps the paralysing drug out, so a patient who wakes during surgery has one hand left to signal with. Nobody did it for Sara Karim. She read the consent form twice, and during her second operation she was awake, feeling everything, in a body that could not say stop. This is a story about the terror of not being believed. She has told four people. None believed her."
  },

  {
    num: 34,
    title: "Four Minutes Past Two",
    words: "16,300 words",
    hook: "By night one hundred and forty she is losing hours",
    door: "Withholding",
    room: "Someone Else Writing You \u2014 her doctor agrees with him, and then so does she",
    key: "The nights \u2014 enough of them and you stop being able to judge",
    notes: [3, 2, 3],
    synopsis: "At four minutes past two, an alarm sounds somewhere in the house, then stops. Leila Sadr writes it down, and is too tired to be sure. Her baby has not slept since March, and neither has she; by night one hundred and forty she is losing hours. Her husband is calm and kind and has not raised his voice in ten months. Everyone says so. This is a story about exhaustion, and the doubt that grows when no one believes you."
  },

  {
    num: 35,
    title: "The Weight of Her",
    words: "26,900 words",
    hook: "The first year has visitors and casseroles",
    door: "Withholding",
    room: "The Sixth Year \u2014 the visitors stopped, and nobody noticed they had",
    key: "Let me know if you need anything \u2014 the offer that hands the asking back",
    notes: [1, 2, 3],
    synopsis: "The weight is Roya herself: a daughter who never spoke, sat or turned her head, and who got heavier every year her family lifted her. It is also the grief that stays once the lifting stops. Told by her mother, this is a story about caring for a child who will never get better, the sister who asked for nothing, and the friends who said \u201clet me know if you need anything\u201d so they would not have to visit.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/35.mp3",
    runtime: 170
  },

  {
    num: 36,
    title: "What the Hand Kept",
    words: "18,400 words",
    hook: "His left hand writes what he left out",
    door: "Rite",
    room: "The Second Page \u2014 the hand sets down what the dying avoided",
    key: "The left hand \u2014 after the stroke it writes without asking him",
    notes: [2, 2, 2],
    synopsis: "The title is what Martin Hale\u2019s left hand holds on to. For thirty years he has written down the last words of the dying, famous for what he kindly leaves out. Then a small stroke cuts the bridge between the halves of his brain, and his left hand starts writing on its own: only what the dying avoided, and never wrong. This is a story about the truths we spare people. The hand is working toward one account: his own."
  },

  {
    num: 37,
    title: "Nothing to Push Against",
    words: "21,500 words",
    hook: "The feeling goes. The map stays",
    door: "Dose",
    room: "The Warm Room \u2014 six hours inside the weather everyone else lives in",
    key: "Six doses \u2014 a guard he has never lowered, lowered for him",
    notes: [3, 2, 2],
    synopsis: "With nothing to push against, there is no closeness: love is two people taking turns to lower their guard. Hector Vane never lowered his, and a court order keeps him from the daughter who stopped speaking to him nine years ago. So he volunteers for drug-assisted therapy, and under the drug his defences are simply gone. For the first time he feels what everyone else lives in. This is a story about whether a hard man can change. Then it wears off."
  },

  {
    num: 38,
    title: "The Vertical Yes",
    words: "18,400 words",
    hook: "One blink for yes. Two for no",
    door: "Withholding",
    room: "Agreeing To Everything \u2014 the only answer left is the one they wanted",
    key: "The alphabet board \u2014 twenty-two words an hour, and she is faster than that",
    notes: [2, 3, 3],
    synopsis: "The vertical yes is the one movement Marek Sokol has left: a blink up and down. A stroke has locked him inside a body that cannot move, while he hears, thinks and feels everything. With an alphabet board, his wife starts guessing his words, out of love and exhaustion: apologies he never made, then a confession to the crime that sent his brother to prison. This is a story about who speaks for us. She is right about everything except the facts."
  },

  {
    num: 39,
    title: "Blind Spot Blue",
    words: "18,700 words",
    hook: "She is right about everyone but him",
    door: "Withholding",
    room: "Nothing Flattering Left \u2014 the filter that softens people is switched off",
    key: "Depressive realism \u2014 the illness that makes her read a room correctly",
    notes: [2, 2, 2],
    synopsis: "Blind Spot Blue is about depression, the blue, and the one person it cannot see clearly. Mira is nineteen and has been lying on a made bed in her coat since eleven this morning, though nothing is wrong with her life. Her readings of people are almost never wrong, and Anton Reisz runs a consultancy that sells exactly that gift. He warns her that getting better is a trade. She cannot read him, because what she detects is coldness."
  },

  {
    num: 40,
    title: "No Alarm",
    words: "19,400 words",
    hook: "Sold as fearless. Frightened the entire time",
    door: "Withholding",
    room: "No Word For It \u2014 afraid, with nothing to call it and a certificate saying otherwise",
    key: "Two missing alarms \u2014 born without pain, and told a parasite took the rest",
    notes: [2, 3, 3],
    synopsis: "No Alarm is the nickname of a man sold to the world as fearless. Corni Rowan was born unable to feel pain, and a clinic told him a parasite had taken his fear as well. Forty-one fights and a drinks brand later, children who can feel everything are copying him, and dying. This is a story about selling a myth of courage. Then, helping with his daughter\u2019s science project, he finds eleven years of blood tests, every one negative.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/40.mp3",
    runtime: 125
  },

  /* ---- The Borrowed Sun Cycle, Books I\u2013III ---- */

  {
    num: 41,
    title: "The Gentled World",
    words: "14,200 words",
    hook: "Peace worked. Something moved into the empty rooms",
    door: "Dose",
    room: "Someone Else's Appetite \u2014 borrowed memories, and the wanting that arrives with them",
    key: "The Clearing \u2014 ego dissolution, taken as a civic sacrament",
    notes: [1, 3, 1],
    synopsis: "The gentled world made peace by switching off wanting, the hunger that builds and breaks everything. Fifty years on, it is calm, genuine and unbearable. Then Mara Voss\u2019s patients start waking with memories that belong to no one, and a man dies from the trade in them. This is a story about the hidden cost of a perfect society. Mara follows the leak to a question no gentle person can bear: is it a disease, a cure, or a bill coming due?"
  },

  {
    num: 42,
    title: "The Carrier",
    words: "13,900 words",
    hook: "A world that never left, still broadcasting",
    door: "Withholding",
    room: "The Other Shore \u2014 a century of terror, playing back like a documentary of a nightmare",
    key: "The Farside Deep Array \u2014 deep telemetry, checksummed one bit at a time",
    notes: [1, 2, 1],
    synopsis: "The carrier is the steady signal a broadcast rides on. In a world that cancelled the bomb and went to the stars instead, a robot probe beams home decades of radio and television from an Earth that never left, wrong in the details the way copies are wrong. The signal is perfect. This is a story about trusting a flawless message whose content may be false. And something on Vera Nyquist\u2019s own station has been answering it."
  },

  {
    num: 43,
    title: "The Kept Flame",
    words: "18,900 words",
    hook: "Two thousand years of fire, and three nights missing",
    door: "Rite",
    room: "The Gap \u2014 three forged nights, centuries deep, and the door they open",
    key: "The Lineage Ledger \u2014 the descent of a sacred fire, audited line by line",
    notes: [2, 1, 1],
    synopsis: "The kept flame is a sacred fire said to have burned unbroken for two and a half thousand years, in a world where Persia won at Salamis. Auditing the fire\u2019s records for its jubilee, Roshan Azad finds what every auditor is sworn to look for and none has found: three missing nights, covered over by someone who loved the fire too much to be honest. This is a story about faith, history, and the lies that keep both whole."
  },

  {
    num: 44,
    title: "The Quiet Ride",
    words: "14,600 words",
    hook: "They didn\u2019t use dogs. They used medicine",
    door: "Dose",
    room: "The Calm \u2014 a country that cannot say what is being done to it",
    key: "Agitation Psychosis \u2014 a diagnosis for saying true things out loud",
    notes: [1, 3, 1],
    synopsis: "The quiet ride is the van that comes for you. In this America of 1963, the civil rights movement was met not with dogs and hoses but with medicine: saying certain true things aloud became a diagnosis, cured with a pill. Odessa Vane has spent thirty years typing up the sanest sentences in the country. This is a story about madness as a tool of power. Now patients in wards far apart are dictating the same words."
  },

  {
    num: 45,
    title: "The Dark Companion",
    words: "13,300 words",
    hook: "Nobody grieves alone. Something is collecting the difference",
    door: "Withholding",
    room: "The Branches \u2014 every loss undone somewhere, and no comfort in it",
    key: "The Weight \u2014 a sky that has been getting heavier on a schedule",
    notes: [2, 1, 1],
    synopsis: "The dark companion is an unseen mass at the edge of the sky, heavier by an exact amount each year. In this world people grieve gently, believing every loss is balanced by a parallel world where it never happened. Petra Varga weighs the sky for a living, and the numbers no longer balance. This is a story about the comfort we take in grief. Something out there is not sharing the load. It is collecting it."
  },

  {
    num: 46,
    title: "The Unburned Library",
    words: "13,100 words",
    hook: "Nothing written was ever lost. Something was taken anyway",
    door: "Withholding",
    room: "The Compact \u2014 whoever may read, rules",
    key: "The Tiles \u2014 two thousand years of knowledge fired into clay",
    notes: [2, 1, 1],
    synopsis: "The unburned library is Alexandria\u2019s, saved when a governor turned back the mob in 391. Nothing written has been lost since, every text copied forward and fired into tile, and the world\u2019s peace rests on one rule: whoever may read, rules. Isidora Iskandar checks tile against tile for a living. This is a story about knowledge as power, and what gets hidden in a world that never forgets. In the oldest layer she finds a gap that no record explains."
  },

  {
    num: 47,
    title: "The Fourth Dawn",
    words: "16,700 words",
    hook: "The same tall stranger, at ground zero, who did not run",
    door: "Ordeal",
    room: "The Registry \u2014 thirty years of counting what was done that morning",
    key: "Trinity \u2014 a fireball hotter than the sun, and no warning given",
    notes: [2, 3, 1],
    synopsis: "The dawn is the false one that rose over the New Mexico desert on July 16, 1945, at the first atomic test. Elena Baca has spent thirty years making the government count the families it poisoned that morning, and she has just won. Then her files turn up the same tall stranger, described in identical words by families who never met, standing at ground zero and not running. This is a story about whose suffering gets counted."
  },

  {
    num: 48,
    title: "Service Life",
    words: "27,600 words",
    hook: "He certifies the day your things were always going to die",
    door: "Rite",
    room: "Lifecycle Confidence \u2014 a death date certified, signed and filed",
    key: "The Chamber \u2014 things cooked until they fail, exactly on time",
    notes: [3, 2, 1],
    synopsis: "A service life is how long a product is designed to last. Cyrus Aban certifies those dates, cooking electronics until they die and signing each certificate by hand. Then he is moved to a second ledger: not when a thing breaks, but when you stop wanting it. This is a story about a world that schedules our desires the way it schedules our phones. And in the files, under A, he finds a certificate with his own name.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/48.mp3",
    runtime: 180
  },

  {
    num: 49,
    title: "The Sin Drinker",
    words: "20,700 words",
    hook: "The town hired someone to hold its grudges",
    door: "Rite",
    room: "A Kind Town \u2014 pleasant, forgiving, and no longer able to recognise what is done to it",
    key: "The Taking \u2014 grievances dictated across a desk and carried out in a body",
    notes: [3, 2, 1],
    synopsis: "An old-world sin eater took on the sins of the dead; the sin drinker takes on the grudges of the living. Once a season, everyone in Halloran tells their grievances to the Taker, who writes them down and carries them away in her body. Ninety years of this have made the town strangely kind. This is a story about whether a grudge is a burden or a tool. Ruth Amsel learns, too late, what Halloran does when a Taker is full."
  },

  {
    num: 50,
    title: "The Glow",
    words: "30,500 words",
    hook: "No partner required. No wanting left",
    door: "Dose",
    room: "Nineteen Minutes \u2014 one procedure, a fine tube, no ceremony and no theatre; what comes out is the capacity to lack, which had been doing two jobs, and the paperwork only ever mentioned one",
    key: "The Glow \u2014 cultured from a study of women who had spent forty years learning to hold a pleasure rather than spend it, and shipped without the last instruction the old manuals left out on purpose",
    notes: [3, 2, 1],
    synopsis: "The glow is a pleasure that never ends: an ecstasy, cultured from women who spent forty years learning to hold pleasure instead of spending it, delivered in nineteen minutes through a fine tube. It needs no partner and no permission, and nobody voted for it. Shirin, a midwife, and Mehrd\u0101d, an architect, have a lake, a hut and a boat that leaks. This is a story about what happens to love, and to wanting, when wanting is no longer needed."
  },

  {
    num: 51,
    title: "One Came Up",
    words: "40,600 words",
    hook: "Ninety-four metres of still water, and one hand in it",
    door: "Ordeal",
    room: "The Cut \u2014 a flooded quarry where a man stops arguing with himself",
    key: "The Hold \u2014 the urge to breathe, trained until it stops arriving on time",
    notes: [2, 1, 3],
    synopsis: "Nine years ago two divers went down into the Cut, a black flooded quarry ninety-four metres deep, and one came up. Sabine Vasseur has not put her face in that water since. Then a young man starts diving it alone, and she teaches him everything she knows, except the old story about what waits at the bottom, patient and fond of company. This is a story about grief, risk, and the pull of the place that took someone from you."
  },

  {
    num: 52,
    title: "Samba",
    words: "29,800 words",
    hook: "Four hundred and eleven recoveries, and none of them the point",
    door: "Ordeal",
    room: "Past the Alarm \u2014 the quiet on the far side of panic, and what is standing in it",
    key: "The Ladder \u2014 breath-hold conditioning with rungs that continue past blackout",
    notes: [2, 1, 2],
    synopsis: "A samba is what divers call the violent shaking of a body coming back from blackout. Cass Moura rescues surfers at Europe\u2019s biggest wave, and believes his speed is the only decent thing about him. He is wrong about what it is for. The tow crews have been training past blackout on purpose, and forty-one of them describe the same thing on the other side. This is a story about what waits at the edge of drowning.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/52.mp3",
    runtime: 188
  },

  {
    num: 53,
    title: "The Vagabond Watch",
    words: "19,300 words",
    hook: "A second hand has started writing in his logbook",
    door: "Withholding",
    room: "The Margins \u2014 a companion that is neither comfort nor intruder, and is never wrong",
    key: "The Watch \u2014 six hundred days of twenty-minute sleep, and no witness to any of it",
    notes: [3, 1, 3],
    synopsis: "A watch is a sailor\u2019s turn at keeping guard; Nuno Sequeira\u2019s has lasted six hundred days, alone at sea with no race, no sponsor and no witness. Then a second hand starts writing in his logbook, correcting his positions and describing his estranged daughter better than he can. This is a story about solitude, and what a mind builds to keep itself company. Before long he is reading the margins to remember her."
  },

  {
    num: 54,
    title: "The Donor",
    words: "21,300 words",
    hook: "He came up alone, and his statement has stood for ten years",
    door: "Ordeal",
    room: "Two Hundred and Forty Metres \u2014 absolute dark under a ceiling of limestone, and no way out but the way in",
    key: "The Thirds \u2014 the arithmetic of coming back, and one patient rule about sharing air",
    notes: [2, 1, 3],
    synopsis: "The donor is the diver who gives away the mouthpiece from his own mouth, and never takes it back. A body has lain two hundred and forty metres underground for ten years. His sister hires the one diver who can reach him. She says she wants a burial; she wants the equipment, because whose mouthpiece is in whose mouth tells the story of his last four minutes. This is a story about blame. Bijan was on that dive. He came up alone."
  },

  {
    num: 55,
    title: "The Second Swimmer",
    words: "42,900 words",
    hook: "Something is swimming on the side away from the boat",
    door: "Ordeal",
    room: "The Rules \u2014 no contact, no assistance, and four people forbidden to reach out",
    key: "Twelve Degrees \u2014 thirty-four kilometres of cold, and thirty-one hours to cross it",
    notes: [2, 1, 3],
    synopsis: "The second swimmer is the one who appears beside you, past exhaustion, where no one should be. Farangis Roshanfar needs one last crossing: thirty-four kilometres of freezing sea between Ireland and Scotland. Ten years ago her son swam beside her and drowned in the dark, and the rules said no one could touch him. This is a story about grief and endurance. Past the twentieth hour, something swims beside her, gently correcting her."
  },

  {
    num: 56,
    title: "The Long Part",
    words: "10,600 words",
    hook: "Three days awake and moving, and she comes back further away each time",
    door: "Withholding",
    room: "The Long Part \u2014 the hours after the second night, where the trail stops being a trail",
    key: "The Chair and the Thermos \u2014 a daughter at every finish, counting",
    notes: [2, 1, 2],
    synopsis: "The long part is what ultra-runners call the strange state past fifty hours awake, and they all use those exact words without knowing why. Rudabeh crossed a border on foot at thirteen and let a new country call her Ruby. At forty-one she began running; by forty-nine she could keep moving for three days. This is a story about running toward what we escaped. Her daughter waits at every finish, watching her come back further away."
  },

  {
    num: 57,
    title: "Hold Me Up Till The Horn",
    words: "29,700 words",
    hook: "Eleven hundred hours on the floor, and one rule: keep moving",
    door: "Ordeal",
    room: "The Floor \u2014 forty-five minutes dancing, fifteen on a cot, around the clock, for as long as a body will hold",
    key: "The Story \u2014 a thousand years old, taught as steps, to keep her upright",
    notes: [3, 3, 3],
    synopsis: "\u201cHold me up till the horn\u201d was what couples sang to keep each other going in the dance marathons of the Depression. Detroit, 1932: ninety-one couples, one rule, keep moving. Alma Sutter buried a daughter six weeks ago and is paired with a Persian stranger the announcer renames Barney. To keep her awake he tells her a thousand-year-old story, teaching it to her as steps. This is a story about holding each other up."
  },

  {
    num: 58,
    title: "The Standing Man",
    words: "21,200 words",
    hook: "Her son is still up there, upright, and the route uses him as a waypoint",
    door: "Ordeal",
    room: "Eight Thousand Six Hundred Metres \u2014 where the dead are left where they stop and the living steer by them",
    key: "The Stairwell \u2014 four years of training for an arithmetic she has already done",
    notes: [2, 1, 2],
    synopsis: "The Standing Man is what climbers call a body high on the mountain that they steer by: a young man who sat down on a ledge and never got up. Above eight thousand metres, the dead stay where they fall. He is Ruth Aldiss\u2019s son. She is fifty-eight, has spent twenty-nine years in payroll, and has trained on a stairwell. This is a story about a mother\u2019s grief. She is not going up to bring him home."
  },

  {
    num: 59,
    title: "The Bell",
    words: "49,900 words",
    hook: "Four minutes after the knockdown, his dead wife is in the room",
    door: "Ordeal",
    room: "The Room Under Chicago \u2014 no rounds, no referee, one bell to start and one when a man does not get up",
    key: "The Visit \u2014 four minutes the medical literature has a flat clinical name for",
    notes: [2, 3, 2],
    synopsis: "The bell starts an underground bare-knuckle fight and ends it, and the end is when a man does not get up. After a knockdown, Sean Vardy has four minutes he privately calls a visit: his wife, four years dead, is in the room, breathing and saying his name. This is a story about grief and the lengths we go to feel someone again. So he keeps taking fights to get back there, and each time it takes a harder hit."
  },

  {
    num: 60,
    title: "Fifty Metres a Second",
    words: "28,700 words",
    hook: "Nineteen memorial films, and every one of them ends in mid-air",
    door: "Rite",
    room: "The Edit \u2014 the last minute of a person\u2019s life, watched as many times as it takes",
    key: "The Card \u2014 a brown envelope, handed over by a man who will not look at her",
    notes: [2, 1, 2],
    synopsis: "Fifty metres a second is how fast a wingsuit pilot falls past the cliffs. Every flyer in the valley wears a camera, and when one dies, Solveig Aandahl cuts the footage into a four-minute film for the funeral. She has made nineteen, and every one ends in mid-air. This is a story about what we show of a death, and what we hide. Her brother\u2019s memory card is in a kitchen drawer. She has never looked at it."
  },

  {
    num: 61,
    title: "The Road to Shaam",
    words: "50,000 words",
    hook: "On the seventh night he leaves his body and sees an alley three streets from his uncle\u2019s door",
    door: "Rite",
    room: "The Yard \u2014 a walled space behind a butcher\u2019s shop in south Tehran, every Muharram since he was nine",
    key: "The Chain \u2014 and the beat it keeps, set for him at a speed chosen by people who loved him",
    notes: [2, 1, 3],
    synopsis: "The road to Shaam is the road the captives of Karbala were marched down, retold every year in Muharram. Ali is fifteen, from a comfortable family in north Tehran, and every year he rides a bus south to beat himself with a chain until he bleeds. Nobody makes him go. This year he gets the best part in the passion play, and on the seventh night he leaves his body and sees an alley near his uncle\u2019s door."
  },

  {
    num: 62,
    title: "The Evening of Strangers",
    words: "28,800 words",
    hook: "Nine mourning halls in Los Angeles, and he has never once decided not to go",
    door: "Withholding",
    room: "Eleven Years \u2014 a life built alone, entirely, and the strength that took",
    key: "The Small Things \u2014 a wedding left early, a light fixture replaced, a playlist he calls taste",
    notes: [2, 1, 3],
    synopsis: "The Evening of Strangers is the night of mourning after Ashura, kept for those left alone. Ali arrives in Los Angeles with one suitcase, nine hundred dollars and hands that do not fully close. Over eleven years he builds a life by himself and is truly happy. This is a story about the strength that saves us and then locks us in. There are nine mourning halls in the city. He has never once gone in."
  },

  {
    num: 63,
    title: "The House Is Patient",
    words: "31,900 words",
    hook: "A patch of skin the size of a playing card has stopped reporting to him",
    door: "Withholding",
    room: "The Cold Room \u2014 fifteen degrees, one frame at a time, eight hours at a stretch",
    key: "Eleven Cans \u2014 film shot in a walled colony in 1962, delivered by two lawyers when he was nineteen",
    notes: [1, 3, 2],
    synopsis: "The title answers a famous film, The House Is Black, shot in 1962 in a leper colony near Tabriz, where the illness numbs the nerves. Thirty-four years later a man runs its eleven reels frame by frame. For eleven minutes a woman speaks into the lens, subtitled in nine languages as a prayer. This is a story about being seen and never heard. She is not praying. She was his mother, speaking to him."
  },

  {
    num: 64,
    title: "The House Is Ours",
    words: "27,300 words",
    hook: "Between one and three in the afternoon the House sits down, and does not move",
    door: "Rite",
    room: "The Garden \u2014 swept earth, a wall with no gate anywhere in it, one pomegranate that stays the same distance away",
    key: "Kh\u0101m\u016bsh\u012b \u2014 the stillness of the flat hour, which for four years was only people resting",
    notes: [2, 2, 2],
    synopsis: "The house is the leper colony outside Tabriz, and in 1938 it becomes theirs. Homa, twenty-six, a teacher who believed a country could be cured by decree, is sent eleven kilometres past the end of the road. She is the only one there who will never fall ill, and she stays twenty-four years. This is a story about care, and a quiet practice born where no one was looking. In her worst week, she sits against a wall, and goes somewhere."
  },

  {
    num: 65,
    title: "The Room Is Quiet",
    words: "32,300 words",
    hook: "Every evening at seven she sits down in a chair by the window and goes somewhere",
    door: "Rite",
    room: "The Walled Enclosure \u2014 dry, water down the middle, something living at the far end that cannot be reached, and something behind you that you do not turn round on",
    key: "Three Sentences \u2014 what her father taught her on the end of her bed when she was six, and was proud of the phrasing",
    notes: [2, 3, 2],
    synopsis: "The room is quiet because Bahar Kamrani has learned to make it so. In Rotterdam she restores old film, and every evening at seven she sits by the window and goes somewhere. A company that has tested four hundred thousand people finds forty-one like her, all from one village outside Tabriz. This is a story about attention, the one thing we all spend. They want to know how it is done. She tells them why it must not be."
  },

  {
    num: 66,
    title: "The Illuminated Face",
    words: "27,600 words",
    hook: "His wife's face is failing, and the new lines say something better than the old ones ever did",
    door: "Rite",
    room: "The Front Room \u2014 his wife in her own chair, ratified, visited, photographed and transcribed by strangers who have come to read her",
    key: "The Reading Angle \u2014 a lamp set on the floor, low and oblique, because light from above fills the ground and light from below throws the lines",
    /* Was 1, "Not possible", which the book is not: Hurufism was a
       real doctrine and the reading of it here is a real practice.
       The one thing in it that could not happen is what the ruin of
       her face turns out to be writing, and that is a 2. */
    notes: [2, 3, 2],
    synopsis: "The illuminated face is an old forbidden belief: that the human face is scripture, fourteen holy lines in hair and bone. In a provincial Iranian city three families still keep it, and Mansur Sarmadi reads the faces of their dead aloud as the funeral. This is a story about faith, love and what age writes on us. Then his wife\u2019s face begins to fail, and the new lines say something better than the old ones did."
  },

  {
    num: 67,
    title: "Sayyid of Nowhere",
    words: "32,400 words",
    hook: "He took the clothes because they were on a chair and nobody was watching the chair",
    door: "Dose",
    room: "The Inner Chamber \u2014 four paces by five, one door, no window, and a vent bricked up in 1961",
    key: "Esfand \u2014 wild rue, burned in every doorway in Iran against the evil eye, and nobody there has ever called it a drug",
    /* Was 1, "Not possible". There is nothing in this book that could
       not happen \u2014 a man in the wrong turban, and a village that
       needs a custodian more than it needs to check. */
    notes: [1, 2, 3],
    synopsis: "A sayyid is a descendant of the Prophet, marked by a black turban, and this one comes from nowhere. A burglar walks out of a Mashhad hospital in a dead cleric\u2019s clothes, never checking the turban\u2019s colour. He has not faked a job; he has faked a bloodline. This is a story about whether goodness lives in the robe or the deeds. In a salt town, nine men who have waited eleven nights for a holy man take his bag."
  },

  {
    num: 68,
    title: "Fill in the Blanks",
    words: "14,500 words",
    hook: "He supplies the jokes a country repeats, and has not laughed himself in fifteen years",
    door: "Rite",
    room: "The Third Hour \u2014 between three and five in the morning, when the thing arrives with the turn already in position and all he does is hold the paper",
    key: "The Joke \u2014 a sentence that travels without a sender, that no one will admit to writing, and that the body answers before its owner can rule on it",
    notes: [1, 2, 3],
    synopsis: "Fill in the blanks is a joke-writer\u2019s job. Manuchehr Delgosh\u0101 is the most widely read unpublished writer in Persian, supplying lines to comedians, a satire channel and state television, and he has not laughed in fifteen years. By night he takes dictation from something he will not name. Told in eighty-four notebook entries, this is a story about humour, censorship and who gets credit. Then his brother says one of his lines on stage.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/68.mp3",
    runtime: 93
  },

  {
    num: 69,
    title: "The Blind Lamp",
    words: "16,400 words",
    hook: "He read the same book every night for fifteen years by the one light that cannot show violet",
    door: "Dose",
    room: "The Thirteenth of Farvardin \u2014 one night and the working day after it, hours he was awake for, and talking, and driving a horse, and digging, and was not in",
    key: "The Blind Lamp \u2014 the small oil flame a pipe is warmed over and a page is read by, which renders violet ink and printer's black the same colour",
    notes: [3, 2, 2],
    synopsis: "The blind lamp is the one light that cannot show the colour violet. Tehran, 1951: Mahmud Sarshar paints the same girl\u2019s face on pen cases nobody buys, and has searched fifteen years for the grave he dug for his wife on a night he cannot remember. Every evening he reads one rare book by that lamp, its margins full of a second voice. This is a story about what we fail to see in the light we choose."
  },

  {
    num: 70,
    title: "Under His Own Name",
    words: "10,600 words",
    hook: "His brother said eleven of his words out loud, under his own name, and has not come home",
    door: "Withholding",
    room: "The Queue \u2014 a country's attention, which is not a courtroom but a line that moves, where something has to fall off the bottom for anything to go on the top",
    key: "The Line \u2014 eleven words built in February, on tea, given to nobody, and now the property of ninety million people, a dead poet and a shop on Vali Asr",
    notes: [1, 2, 3],
    synopsis: "Under his own name is how the brother said them: eleven words Manuchehr Delgosh\u0101 wrote and gave to nobody. Three years later they are painted on a wall and told on state television, slightly wrong, for the biggest laugh of a comedian\u2019s life, and the brother has not come home. This is a story about who owns a joke, and what one costs. Unable to claim the line, Manuchehr does what his trade taught him: he writes over it.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/70.mp3",
    runtime: 55
  },

  {
    num: 71,
    title: "A Steady Hand",
    words: "23,500 words",
    hook: "He cannot read a drug name, and four hundred people have decided he is their doctor",
    door: "Rite",
    room: "Ab-Bidar \u2014 four hundred people on a dying qanat, and no door that closes on two of them without the village knowing which door and for how long",
    key: "The Ampoule \u2014 a sealed glass vial, and in Iranian usage the injection itself: tablets are advice, a needle is treatment, and a consultation that ends without one has not happened",
    notes: [2, 1, 3],
    synopsis: "A steady hand is all a doctor seems to need where an injection is the medicine. A burglar steals a bag holding a stethoscope, a taped-up blood-pressure cuff and a health card in another man\u2019s name, wanting only a title to recite if police stop him. Then he steps off a bus in a village promised a doctor six times. This is a story about the roles people need us to play. A man stands up and says: Doctor?"
  },

  {
    num: 72,
    title: "Bijan's Well",
    words: "15,300 words",
    hook: "Down here the dark makes things, and makes them well, so the voice that feeds him is probably not real",
    door: "Ordeal",
    room: "The Pit \u2014 deeper than a man can reach, one stone across the top of it, and dark enough that he cannot see his own hand or be sure of anything he hears",
    key: "The Voice \u2014 the only thing that comes down the gap besides the food, unverifiable from the bottom, and not to be told apart from what the dark has already made for him",
    notes: [2, 3, 1],
    synopsis: "Bijan\u2019s well is a pit in the dark, from the old Persian Book of Kings retold. Bijan wakes at the bottom and cannot remember arriving. A week ago he was the only man in the Shah\u2019s hall brave enough to stand; after that, a festival, a woman\u2019s tent, a cup. Food comes down through a gap he cannot reach, with a voice that knows his name. This is a story about love, captivity, and the comfort of the dark."
  },

  {
    num: 73,
    title: "Manijeh at the Rim",
    words: "14,100 words",
    hook: "A king's daughter is given a hole in the ground as an address",
    door: "Withholding",
    room: "The Rim \u2014 the lip of a hole two miles out of a town where everyone knows exactly who she used to be, and where she cannot be certain on any day of it that there is still anybody down there",
    key: "The Bread \u2014 flat travels better than round and stale better than fresh, because fresh tears itself apart on the way down, and never two pieces at once: she will hear one land, go to it, and lose the other",
    notes: [3, 3, 1],
    synopsis: "Manijeh at the rim is a king\u2019s daughter at the edge of the pit that holds her lover, from the old Persian Book of Kings retold. This spring a young Iranian in silk appears at the festival by the border, and she knows someone will get him killed. She is right, and she does it herself. Her father strips her of everything and gives her a hole in the ground as an address. This is a story about love and loyalty."
  },

  {
    num: 74,
    title: "The Break Bell",
    words: "21,600 words",
    hook: "Forty children, six grades, no teacher since Mehr — and the man holding the keys cannot read",
    door: "Ordeal",
    room: "Tang-e Sorkh — two hundred people in a gorge, two rooms and six grades, and a pass that shuts in Azar and does not open until Farvardin",
    key: "Tātureh — seeds on a coal and a cloth over the head, the village cure for a tooth since before there were dentists, which works, and which puts his mother in the room for two hours and does not lay down one word of it",
    notes: [1, 2, 3],
    synopsis: "The break bell is the bell every Iranian child waits for in the school yard. A burglar heads north-west because it is the only direction he has not used, and in winter the pass closes behind him. In the gorge is a two-room school with forty children, no teacher since autumn, and a man holding the keys. Nobody checks anything. This is a story about the good a false man can do in a true role. And he cannot read."
  },

  {
    num: 75,
    title: "Vision 1404",
    words: "11,600 words",
    hook: "He has never written more than forty words at a stretch, and she needs nine minutes",
    door: "Rite",
    room: "The Hall — six hundred seats and more than that in it, chairs down the sides against the fire regulations, and thirty feet of blue vinyl saying the bright future that will be thrown away on Sunday",
    key: "Nine Minutes — a speech built for somebody else's mouth by a man who knows compression the way a locksmith knows a cylinder and has no idea how to build a room",
    notes: [1, 1, 3],
    synopsis: "Vision 1404 was the state\u2019s grand plan for the year 2025. A young woman who came ninth out of six hundred thousand in the national exam must give her graduation speech, and there is nothing she is allowed to say. So she hires Manuchehr Delgosh\u0101, a man who writes for other people\u2019s mouths, and takes him seriously, which nobody ever has. This is a story about speaking honestly inside a system that will not listen.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/75.mp3",
    runtime: 75
  },

  {
    num: 76,
    title: "The Airing",
    words: "23,300 words",
    hook: "An escaped prisoner is taken for the inspector, and for three days nobody inside says no to him",
    door: "Withholding",
    room: "Havākhori — literally air-eating, the hour a wing is let out into the yard, in a building where an inspector can close a wing and cannot open one door, issue one blanket, or shorten one sentence by an hour",
    key: "Cheshm — upon my eye: at once, certainly, consider it done. It carries no information about whether the thing will happen, because that was never the question. What was on the table was the relative position of two people, and it settles that instantly and closes it.",
    notes: [2, 1, 3],
    synopsis: "The airing is the prison yard hour, when a wing is let out to breathe. An escaped prisoner has spent nine weeks in a small town doing nothing. Then an official\u2019s car stops at the wrong guesthouse, a man in a lanyard looks up the street and asks: are you the inspector? He has four seconds to decide. This is a story about how easily people obey whoever seems in charge. For three days, nobody in the prison says no to him."
  },

  {
    num: 77,
    title: "Opening Act",
    words: "11,700 words",
    hook: "At fifty-four he has begun to laugh, and it has ruined and remade him in the same movement",
    door: "Ordeal",
    room: "The Side Hall — a majles-e tarhim in a mosque: recitation, an address, tea and dates and halva, and a stranger who will not give his name stipulating three things about what is said over a woman he will not explain",
    key: "The Laugh — arriving twenty-five years late in a man who could always see one coming and never once felt it, and who is now obliged to feel what he sells before he is allowed to sell it",
    notes: [1, 1, 3],
    synopsis: "The opening act warms up the room before the star, and Manuchehr Delgosh\u0101 has always been its unseen hand. At fifty-four he has started to laugh. For twenty-five years he could see a joke\u2019s shape but never feel it land; now he feels everything he sells, and some of his old work he can no longer bear. This is a story about humour and conscience. Then his broker of twenty-six years dies, and a stranger asks him for something.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/77.mp3",
    runtime: 88
  },

  {
    num: 78,
    title: "Black Out",
    words: "16,100 words",
    hook: "She told her son not to go, and he asked her where she thought he got it",
    door: "Withholding",
    room: "The Ward — Fridays, four until half past five, a chair by a window, and a different woman at the desk each week asking what your relation is",
    key: "The Dream Manual — her mother's book, ordered by the thing dreamed of, with door and demon as neighbouring headings; he reads it to her aloud every Friday and has started making the entries up",
    notes: [3, 3, 3],
    synopsis: "Black out is what happened in Iran in January 2026: the internet was switched off, and then the shooting started. Farkhondeh Nikkhah has taught Persian literature for thirty-one years. She has a son of twenty, raised on politics at the dinner table, and a second boy who has eaten there since he was six. This is a story about mothers, protest and the words a language lacks. She tells her son not to go. He asks where he got it.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/78.mp3",
    runtime: 103
  },

  {
    num: 79,
    title: "The Twelfth Minute",
    words: "12,400 words",
    hook: "Two rooms in one night, and nobody who books her can understand a word of the real one",
    door: "Rite",
    room: "The Second Room — ten o'clock in Hässelby, four hundred Iranians in Persian who heckle in three registers and know precisely when she is lying about home",
    key: "The Twelfth Minute — the part where somebody else is doing it. It arrives about a quarter of the way in, runs ten or fourteen minutes, cannot be summoned, and does not come back with you.",
    notes: [2, 2, 3],
    synopsis: "The twelfth minute is the moment on stage when something else takes over, if you do not wait for it. Roshanak Azimi, twenty-six, plays two rooms in Stockholm on the same night: polite Swedes in English at eight, four hundred Iranians in Persian at ten, who heckle in three registers and know when she lies about home. This is a story about comedy and exile. Nobody who books her understands a word of the real show.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/79.mp3",
    runtime: 89
  },

  {
    num: 80,
    title: "The Reminder",
    words: "17,600 words",
    hook: "Twelve years spent looking at the top two centimetres of strangers, and she has stopped seeing faces",
    door: "Rite",
    room: "The Van — three of them and no air conditioning through a summer that reaches forty-three degrees, working a street that has less on it to find every week",
    key: "The Ta'ahhod — an undertaking not to repeat the offence, written in the woman's own hand in wording dictated to her. Forty-nine of them head this account, and the last one is hers.",
    notes: [3, 2, 3],
    synopsis: "The reminder is the official name for Zeynab Moradi\u2019s job: on Tehran\u2019s morality patrol she tells a woman, once, to fix her headscarf, and writes it down. She has done it for twelve years, because there was a job in it, and she has stopped seeing faces. This is a story about the women who stopped covering, and the woman paid to stop them. Then her numbers fall, because a rule everybody breaks is no longer a rule."
  },

  {
    num: 81,
    title: "One Was, One Was Not",
    words: "20,100 words",
    hook: "A woman of seventy-four looks at his hands for four seconds and says: you have his hands",
    door: "Withholding",
    room: "The Chair — kept at the table for a man who walked out in 1367, sent three letters and then nothing; still there at the end, and nobody in that house able to say which of the two of them it is for now",
    key: "You have his hands — four seconds at a door, and no document anywhere in the world that can contradict it, because a family is not an institution but a story a number of people have agreed to",
    notes: [1, 2, 3],
    synopsis: "\u201cOne was, one was not\u201d is how every Persian fairy tale begins. A man of fifty with no papers has hidden for four months in a border town where nobody asks questions. A woman of seventy-four looks at his hands and calls him by the name of her husband\u2019s brother, who walked out over thirty years ago and stopped writing. He does not correct her. This is a story about the families we borrow, and the lies that make a home."
  },

  {
    num: 82,
    title: "Hooshang",
    words: "9,800 words",
    hook: "Five months asking a machine for the joke he has just written, to see if it can tell",
    door: "Ordeal",
    room: "The Median — what a thing returns when it has read very nearly everything: the centre of it, in four seconds, which is also a map of exactly where a Persian audience expects the operative word",
    key: "Hooshang — a perfect model of the average, run for five months against a man whose whole trade is putting the operative word where the room is not expecting it",
    notes: [2, 1, 3],
    synopsis: "Hooshang is a machine trained on nine years of Manuchehr Delgosh\u0101\u2019s unsigned jokes. It copies his style perfectly, and it is not funny, and he cannot say why. For five months he has fed it his new jokes, night after night, to see whether it can tell what makes them work. This is a story about creativity and what a machine can know. At four fifty-three one morning, it says something back that neither of them can claim.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/82.mp3",
    runtime: 76
  },

  {
    num: 83,
    title: "Permitted Capacity",
    words: "16,500 words",
    hook: "He can feel what a load weighs, and four times he has not let himself know",
    door: "Withholding",
    room: "Before Six — set up in the dark, off the road by twenty past, with his back to the load and the sheet on his knee, and nothing in the record of the day to say what the job was",
    key: "The Load Box — the square on a lift plan where a driver writes the weight before he lifts it. It is a prediction rather than a record, and nobody in that country is required to write one at all.",
    notes: [2, 2, 3],
    synopsis: "Permitted capacity is the most a machine may lift, stamped by law on a plate in every crane. Satt\u0101r Fall\u0101hi, sixty-one, has lifted water tanks and glass onto rooftops for thirty years, and can feel exactly what a load weighs. In Iran, cranes like his are also used for public hangings. This is a story about the ordinary skills a state borrows. Four times in twenty years, a man has come to ask what his can lift."
  },

  {
    num: 84,
    title: "None But Afrasiyab",
    words: "8,800 words",
    hook: "A crack in the rock breathes out cold air and the sound of a man crying",
    door: "Rite",
    room: "The Ridge — a low stone room, a wall built against the wind, and a fire he keeps, where he prays all night the way you sit up with a sick animal",
    key: "The Rope — taken the way you take a coat on that ground, used once on a man who had gone down into a crack in the rock, and hanging on the hook by the door ever since, unused, with work up there that wants one",
    notes: [2, 2, 1],
    synopsis: "\u201cNone but Afrasiyab\u201d is what a hermit says when he hears a man crying inside the rock, from the old Persian Book of Kings retold. He lives alone on a ridge, praying through the night. Then a crack in the ground starts breathing out cold air and weeping, and he goes down with a rope. He pulls up a king sixty years into a war: Iran\u2019s greatest enemy. This is a story about mercy toward the one you were raised to hate."
  },

  {
    num: 85,
    title: "Kafka at the Gate",
    words: "9,800 words",
    hook: "Seventy years behind a working gate, and no charge, no hearing, and nobody to ask",
    door: "Withholding",
    room: "The Room — warm and dark and moving, which took some years to get used to and which he would now miss",
    key: "The Gate — not rusted, not broken, not stuck. Somebody puts their weight against it every hour the building is awake and keeps it exactly where it is, deliberately, with attention, the way a man holds a door in a wind.",
    notes: [1, 2, 2],
    synopsis: "The title borrows Kafka\u2019s parable of a man who waits all his life at a gate. He has been in a room since the beginning, and nobody has told him why. The gate works perfectly; someone simply holds it, every waking hour. There is no charge, no hearing, no end date. He is fed, kept warm, never struck. This is a story about cruelty made of patience. After seventy years, he would like the matter looked at."
  },

  {
    num: 86,
    title: "The Time Allowed",
    words: "15,600 words",
    hook: "The right is not withheld. It is spent, early, by the man appointed to protect it.",
    door: "Withholding",
    room: "Branch 26 — a lift out since 1387, a basement archive that floods, a clerk whose filing nobody else can operate, and a form with a box that cannot be filled",
    key: "Mohlat — the time you are allowed to object to a judgment. Twenty days in the law; also what his mother said when she wanted a few minutes more, and what a shopkeeper says when he lets you pay next week.",
    notes: [3, 2, 3],
    synopsis: "The time allowed is what the law gives a defendant, and here it is spent early, by the man meant to protect it. A judge applies the code exactly, as his job requires. A mother counts the days since her son\u2019s arrest and keeps a folder of certificates and neighbours\u2019 signatures. He dates his entries by file number; she dates hers by the clock. This is a story about one event, measured in two units."
  },

  {
    num: 87,
    title: "Homeland Security",
    words: "10,900 words",
    hook: "The same two words are a department in one country and a charge in the other",
    door: "Ordeal",
    room: "The Boardwalk — unlicensed vendors, permits that are technically real, and an entire informal economy running beside a legal one that has decided not to see it, which is Javadiyeh with better weather",
    key: "The Accent — the thing that lets four hundred people in a hall in Hässelby catch every word, and that a room of Americans hears before it hears the joke",
    notes: [1, 1, 3],
    synopsis: "Homeland security is the same two words in two countries: in America a government department, in Iran a criminal charge. Comedian Roshanak Azimi moves to Los Angeles and rents a room forty minutes from its forty thousand Iranians, on purpose. She soon finds she is the wrong kind of Iranian, with no immigrant childhood to joke about, only a country. This is a story about exile, comedy and starting again in a new language.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/87.mp3",
    runtime: 76
  },

  {
    num: 88,
    title: "Head Office",
    words: "10,300 words",
    hook: "Five years, one order, never a single query — until something starts covering up what he actually makes.",
    door: "Withholding",
    room: "Head Office — the source of every order he has ever run, which he has never seen, heard from, or recognized as himself",
    key: "The Glossary — the single page at the end that tells you what every word before it actually meant",
    notes: [2, 1, 3],
    synopsis: "Head Office is where the orders come from, and nobody on the floor has ever been there. A man has run his plant for five years, making one item to spec, never once sending a query. When the raw material arrives short, then late, then not at all, he keeps the line running, because Head Office is never wrong. This is a story about obedience and quiet damage. Then something he never made appears on his work."
  },

  {
    num: 89,
    title: "Three Wrong, One Right",
    words: "15,800 words",
    hook: "His father's whole advice is six words long — if you don't know, leave it — and in six hundred nights he never has.",
    door: "Rite",
    room: "The Desk — home, from four in the afternoon until two in the morning, six hundred nights running, a lamp, and four hundred thousand questions behind him",
    key: "If You Don't Know, Leave It — his father's own six-word rule for the exam, meant for both of them; the father has kept it for twenty-nine years and the son has never once left an answer blank.",
    notes: [2, 2, 3],
    synopsis: "Three wrong, one right is how Iran\u2019s university exam is scored: wrong answers cost points, and a blank costs nothing. Mehdi Amini is eighteen and has slept three hours a night for six hundred nights. His father marks practice papers at night, and his whole advice is six words: if you don\u2019t know, leave it. This is a story about ambition and the price of being wrong. Mehdi has never once left a blank.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/89.mp3",
    runtime: 93
  },

  {
    num: 90,
    title: "The Only One Who Knows",
    words: "27,300 words",
    hook: "Six coats, six exits, and a phone call from the one woman who's always known exactly what he is",
    door: "Rite",
    room: "The Corridor — eleven months of them, before an oath, after the decision that mattered was already made at a table",
    key: "The Oath — the sworn statement his own procedure makes final where the documents run out; he's given it as five other men, and now once as himself",
    notes: [2, 2, 3],
    synopsis: "The only one who knows the truth that could save his daughter is a man with no papers in any name, wanted in three provinces. For twenty years he has lived as other men: a burglar, a doctor, a teacher, an inspector. Then his former wife, who has always known exactly what he is, calls. This is a story about identity and love. To help, he must tell the truth, under oath, as himself."
  },

  {
    num: 91,
    title: "Pesar Khaleh",
    words: "22,000 words",
    hook: "Forty years of savage material never once aimed at a person — and the tender pieces go in a notebook nobody will ever read",
    door: "Withholding",
    room: "The Puppet — a glove puppet bought years ago, sitting empty on his table for four months, waiting for a hand he's decided not to put in it",
    key: "The Notebook — forty years of the specific, tender material about people he loves too much to ever perform, kept and never published",
    notes: [1, 2, 3],
    synopsis: "Pesar Khaleh, \u201cthe cousin,\u201d is a beloved Iranian children\u2019s puppet, and the nickname a funeral hands Manuchehr Delgosh\u0101 in front of four hundred people. For forty years his rule has been to mock the system, never the person. At sixty-five he starts a private notebook about the people he loves too much to perform. This is a story about tenderness, and what we keep only for ourselves. Then his father dies, leaving a notebook of his own.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/91.mp3",
    runtime: 150
  },

  {
    num: 92,
    title: "Equal to the Original",
    words: "23,600 words",
    hook: "Every file that leaves the country carries her seal, and she has never once read a name",
    door: "Withholding",
    room: "Nine Hundred and Four \u2014 a city still holding the people she quietly slowed, almost every one of them certain they thought it over and chose to stay",
    key: "The Twenty-Month File \u2014 a delay that is not a refusal, cannot be appealed, and is indistinguishable from weather",
    notes: [2, 2, 3],
    synopsis: "\u201cEqual to the original\u201d is what an Iranian sworn translator stamps on a certified copy. Mahin has sealed thirty thousand emigration files in twenty years, never reading the name beside the number. Only she sees the files in order, and she has learned that people leave because someone near them left. This is a story about those who stay, and what a country loses when everyone goes. So she starts holding some files back."
  },

  {
    num: 93,
    title: "Keep Me Company",
    words: "18,100 words",
    hook: "Through the wall her brother talks all day to the thing that is the reason he is alive",
    door: "Rite",
    room: "The Drained Bath \u2014 four people with their shoes in their hands, and an agreement that nobody will speak",
    key: "The Hour \u2014 sixty minutes a day with no screen, no book, no music and no task",
    notes: [1, 1, 3],
    synopsis: "\u201cKeep me company\u201d is what people in the water call to someone still on the edge: kindly meant, and a gentle lie. Mira, forty-one, opens machines to see what is inside. Through the wall her brother, indoors since he was twenty-six, talks all day to a tablet, and it is the reason he is alive. This is a story about loneliness, solitude and the machines that soothe both. Mira has kept one hour a day for herself. Then it is taken."
  },

  {
    num: 94,
    title: "Round Trip",
    words: "20,000 words",
    hook: "He measures how long a signal takes to come home, and then he is asked which roads to close",
    door: "Withholding",
    room: "The Allowlist \u2014 four hundred and sixty entries in his own hand, and nobody above him ever reads it",
    key: "One Address in Toronto \u2014 a house on a list of hospitals, able to answer only that it is still standing",
    notes: [2, 2, 3],
    synopsis: "A round trip is how long a signal takes to leave and come back, and measuring it is his trade. The longest one on his screen reaches the country where his daughter now lives. When the government shuts off the internet, he is the engineer who does it. This is a story about the people who carry out a blackout. The job is not a wall but a list, in his own hand, of who stays connected."
  },

  {
    num: 95,
    title: "The Eye Was the Lie",
    words: "18,100 words",
    hook: "She reads the last eight seconds of people\u2019s lives, and the file on Emmett Pike has two people in it",
    door: "Dose",
    room: "The Slowest Tenth \u2014 four years spent proving you are worse than you are, because a car that believes it hands back four-tenths of a second",
    key: "The Thirty Hours \u2014 a root, a dark room, and roughly one person in three hundred who does not come back",
    notes: [2, 2, 3],
    synopsis: "The title is the last line of an old rhyme: the hand was the true thing, and the eye was the lie. Iris Amador reads the last eight seconds of people\u2019s lives: the moment a self-driving car gives the wheel back, and what the person does with it. Almost always, nothing. This is a story about the part of us that acts before we think. Then she opens the file on Emmett Pike and finds two different people in it."
  },
  {
    num: 96,
    title: "Charles Bonnet",
    words: "25,000 words",
    hook: "Forty years of syrup have taken his eyes, and the dark it left behind has started putting his brother in the chair",
    door: "Dose",
    room: "The Full Room — the audience he never had, assembled in the dark out of forty years of his own looking, every one of them with its back to him",
    key: "The Syrup — a codeine linctus poured at ten to eleven every night for forty years, reformulated twice by people he cannot ask, which bought him the third hour and then took the middle of his sight",
    notes: [2, 2, 3],
    synopsis: "Charles Bonnet first described the visions that can fill a failing eye. Manuchehr Delgosh\u0101 is sixty-seven, has written four hundred thousand jokes, and is going blind from forty years of a nightly syrup. He stops writing and starts recording. Then the dark begins to fill, as it does for many who lose their sight: first patterns, then a builder who never finishes, then his brother in the chair. This is a story about loss and memory."
  },

  {
    num: 97,
    title: "You Get Used to It",
    words: "18,000 words",
    hook: "Nine hundred acres of corn ground become a building nobody can name the owner of, and then the lights start going out",
    door: "Rite",
    room: "The Window — two hours, notified the evening before, on a rotation. A conservation event is the co-op's word for it. A window is the county's",
    key: "The Long Dark — one week a year with everything off, on your own breaker, by choice: forty-one households the first year, eleven the third, none the fourth",
    notes: [1, 1, 3],
    synopsis: "\u201cYou get used to it,\u201d people say of the hum from the giant building that comes to Pell County, Indiana. Darlene Renner has delivered the mail there for twenty-one years. Nine hundred acres of corn become a building nobody can name the owner of, and the school finally gets a roof. Then the lights start going out. This is a story about a quiet place slowly bent around a machine, and what we stop noticing."
  },
  {
    num: 98,
    title: "Saudade",
    words: "19,200 words",
    hook: "A nose that reads every guest's night off their sheets, and a room that has been shut for three years",
    door: "Withholding",
    room: "Nothing At All \u2014 a city with the sound turned off, and everything still where it was",
    key: "The operation \u2014 the growth out, and with it the two thin nerves that had brought the world in through his nose all his life",
    notes: [2, 2, 3],
    synopsis: "Saudade is the Portuguese word for loving someone in the shape of the space they left. Vasco Pell, sixty-one, works the night laundry of a fading Lisbon hotel, with a nose that reads every guest\u2019s night off their sheets: who was afraid, who was loved, who lied in their sleep. The river took his son, then his wife. This is a story about grief kept by the body. On her birthday, sheets come down from Room 613."
  },
  {
    num: 99,
    title: "Right of Passage",
    words: "31,000 words",
    hook: "The news says thirty ships a night are getting through. From the bridge wing he counts twelve",
    door: "Withholding",
    room: "The Anchorage \u2014 loaded, two miles off a strait, waiting on two governments and a committee in a city he has never seen",
    key: "The flag \u2014 change it and the escort becomes legal. Same hull, same cargo, same crew",
    notes: [2, 2, 3],
    synopsis: "A right of passage is a ship\u2019s legal right to cross a strait, and for one loaded tanker it is everything. To cross two miles of water, her master needs leave from two governments that will not say each other\u2019s names, and insurance from a committee in a city he has never seen. The news says thirty ships a night get through. From the bridge, he counts twelve. This is a story about who is told, who pays, and who decides."
  },
  {
    num: 100,
    title: "Everyone at the Party Watched Me Leave",
    words: "22,400 words",
    hook: "Two years of feeling nothing, and a bag from a smoke shop he makes sure not to read",
    door: "Dose",
    room: "The Bedroom Floor \u2014 a fraternity house in April, a promise to stay sober, and a camera\u2019s counter starting at zero",
    key: "The leaf \u2014 bought over a counter, taken on camera, and not named until the book has earned it",
    notes: [2, 2, 3],
    synopsis: "Everyone at the party watched Tom\u00e1s leave, though he never left the room: he left his mind. Los Angeles, April 2007: for two years he has felt nothing, as if living behind a window. When a friend holds up a bag from a smoke shop and asks who will try it, on camera, Tom\u00e1s says yes. If even this cannot reach him, he will know. This is a story about numbness, and the strangest place a mind can go."
  },

  {
    num: 101,
    title: "What Are You Going Through",
    words: "16,000 words",
    hook: "The machine reads the scans better than he does, so the hospital finds him the one part of the job it cannot do",
    door: "Rite",
    room: "The Small Room — four a day, then nine, then twelve: a family, a chair, and a man who turns out to be remarkable at the pause and at not filling the gap",
    key: "The Exception Queue — the cases the system hands back, routed to the one reader whose figures for this have never looked better",
    notes: [2, 2, 3],
    synopsis: "\u201cWhat are you going through?\u201d is, Simone Weil wrote, the whole of loving your neighbour: to ask it, then wait. Gene Mazur has read scans alone in a dark room for twenty-six years. Then the hospital installs a machine that reads them better, and finds him the one part of the job it cannot do: sitting with a family while they are told. He is remarkable at it. This is a story about the human work machines leave us."
  },
  {
    num: 102,
    title: "Contained, Mostly, the Fire Said",
    words: "39,100 words",
    hook: "Everybody knew the hill would burn. What nobody did about it is the story \u2014 Pacific Palisades, January 2025",
    door: "Withholding",
    room: "The Six Days \u2014 a burn declared out on New Year\u2019s morning, smouldering down in the roots, and a hillside counting toward 10:29",
    key: "The datura \u2014 a white trumpet that opens at night in summer, poisonous in every part, which the Chumash drank to see what was coming. It is open on the ridge in January, and nobody in the house can say why",
    notes: [2, 2, 3],
    synopsis: "\u201cContained\u201d is the word fire crews use when a blaze is boxed in, and here the fire itself is speaking. In January 2025 the hills above Pacific Palisades burned. The Kamalis have lived forty-five years in a glass house built by Parviz, an engineer from Tehran who believed anything could be made to stand. Down the canyon, a fire captain knows no fire is put out, only stopped. This is a story about a disaster everyone saw coming.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/102.mp3",
    runtime: 246
  },
  {
    num: 103,
    title: "Delgoshā and His Guests",
    words: "19,700 words",
    hook: "A man who spent his life in the dark writing other people’s words is asked, at last, to speak",
    door: "Rite",
    room: "The Front Room — a flat where the tea is poured for everyone present, and an eye that has stopped sending goes on producing guests: silent, well dressed, standing about in a room they have no business in, and perfectly real to look at",
    key: "Pesar Khaleh — a machine on a laptop trained on forty years of his own notebooks, which transcribes, numbers the entries, keeps the pauses, and has kept more records than he asked for",
    notes: [1, 1, 3],
    synopsis: "Delgosh\u0101\u2019s guests are the people who visit a nearly blind man, some real and some not. At sixty-eight, Manuchehr Delgosh\u0101 has spent forty years writing jokes a country repeats, never once signing his name. Now the dark fills with silent, courteous figures who are not there, beside those who are: his carer, a comedian who calls on Wednesdays, the brother who came back. This is a story about a life of other people\u2019s words. At last, he speaks."
  },
  {
    num: 104,
    title: "A Centimetre a Month",
    words: "34,000 words",
    hook: "Inside the shop every woman takes her scarf off; outside, every woman puts it back on — and the difference is a door",
    door: "Withholding",
    room: "The Painted Window — a hair salon in southern Tehran with its street glass blocked out because that is the law, and four metres of ground on which the same women are two different things",
    key: "The Second Column — an old exercise book from her aunt: how long each head was and what was in it down one side, what it had already cost the woman wearing it down the other, in smaller and smaller handwriting",
    notes: [3, 2, 3],
    synopsis: "A centimetre a month is how fast hair grows, and hair keeps a record of everything. In southern Tehran a salon\u2019s window is painted over by law. Inside, every woman takes her scarf off; outside, every woman puts it back on. The difference is a door. A girl of fourteen comes to wash hair, and her aunt gives her a book to write down what each head held. This is a story about women and witness, told without a single name."
  },
  {
    num: 105,
    title: "A House Below Sea Level, Rent Paid in Salt",
    words: "23,000 words",
    hook: "The voice that wants her to stop has never once lied to her",
    door: "Ordeal",
    room: "Below Sea Level — the place the mind and body go under great discomfort, where everything sits lower than where you started and nothing drains away",
    key: "Two Go Out — the 1849 route walked at its own distance, two hundred and fifty miles out of the valley and the same back in, on a rule that leaves nobody to be fetched later",
    notes: [2, 2, 3],
    synopsis: "The house below sea level is Death Valley, the lowest place in America, and its rent is paid in salt and sweat. Juno, twenty-seven, repossesses cars and sleeps in them. Abe, fifty-one, runs across deserts for no one, and his heart once stopped. When she comes for his truck, he offers a deal: walk the 1849 escape route out of the valley with him. This is a story about the place in us that wants to quit."
  },
  {
    num: 106,
    title: "Waiting for My Bird",
    words: "38,400 words",
    hook: "A man on a roof at dawn, and a camera that has learned what he does every morning",
    door: "Rite",
    room: "Pattern of Life — forty-one mornings of being learned by heart, until the ordinary thing you do every day is the thing that marks you",
    key: "The pigeons — let go from a roof at first light, every morning of his life, by a man the sky has been studying from seven and a half thousand miles away",
    notes: [3, 3, 3],
    synopsis: "\u201cWaiting for my birds\u201d is what Nasim Nazari tells the sky each morning as he lets his pigeons go from a roof near Kabul. He fixes radios; his daughter will not take off her pink sandals. Above the town there is a thin, patient buzzing. Seven thousand miles away, in a trailer in Nevada, Kayla Rourke points a drone\u2019s camera and learns what is normal for him. This is a story about what watching does to the watcher.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/106.mp3",
    runtime: 254
  },

  {
    num: 107,
    title: "Don’t Give Way to Amazement",
    words: "29,000 words",
    hook: "An interpreter who has never once been lost for a word, and the first one that leaves her",
    door: "Dose",
    room: "The Domed Room — twelve minutes inside a turning flower of red and orange, where a woman who has spent her life half a breath behind other people’s words never once has to look for one",
    key: "The small brown bottle — nine years at the back of a freezer in Geneva, never named out loud, breathed from a glass pipe on a Saturday afternoon with a sober friend holding a watch",
    notes: [2, 3, 3],
    synopsis: "\u201cDon\u2019t give way to amazement\u201d is what strange beings are said to have told one traveller of the mind: don\u2019t gape, look. Margit Halmos has spent thirty-one years as a United Nations interpreter, saying anything in another language before the speaker finishes. Then one March a delegate says heron, and she says the animal. A rare illness is taking her words one by one. This is a story about language, the self, and choosing how to end.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/107.mp3",
    runtime: 188
  },
  {
    num: 108,
    title: "Only Diamond Cuts Diamond",
    words: "47,000 words",
    hook: "A man who has mastered everything he ever looked at, and the one thing that will not hold still under the loupe",
    door: "Withholding",
    room: "Under the Loupe — a man who learns that the engine in him can be aimed at a stone or at a person, and that the second will not hold still, is never finished, and was never meant to be",
    key: "The stone grown from her — a laboratory diamond made from what was left of his wife, and two years at a wheel in Antwerp so that no other hand would touch it",
    notes: [3, 3, 3],
    synopsis: "Only diamond cuts diamond: it takes a stone as hard as the one you are cutting. Kian Sarr\u0101f has had an engine in him since he was four, in a Tehran basement during the bombing. Something catches his eye and he does not come back until he has mastered it. His wife marks each season on the calendar, and writes, when it ends, Welcome back. This is a story about obsession, love and grief. One thing will not hold still.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/108.mp3",
    runtime: 308
  },
  {
    num: 109,
    title: "The Worst Memory Plays Slowest",
    words: "28,000 words",
    hook: "A woman who has told the same story about one night for nearly seven years, and the root that tells it back to her",
    door: "Dose",
    room: "The Driver’s Seat — one night on a county road in December 2019, run back at the speed of a film and then slowed to a crawl, and watched from every seat in the truck, from the ditch, and from the far side of a white cross",
    key: "The root — bark from a shrub in west-central Africa, eaten in Gabon for longer than anyone has written down, taken here by mouth in a white house above the sea with a heart monitor on and a woman in a grey cardigan writing down everything she says",
    notes: [2, 3, 3],
    synopsis: "The worst memory plays slowest, say people who have taken iboga, an African root that plays your life back like a film. Dana Whitlock, a respiratory therapist, has not slept a whole night in nearly seven years. On the longest night of 2019 she was the passenger, she says, and so does the man jailed for driving. A boy on a bicycle never came home. This is a story about guilt, and the story we tell to survive it."
  },

  {
    num: 110,
    title: "Cruel Sun, the Water Said",
    words: "40,500 words",
    hook: "A swim coach who has taught a thousand children to float, and one night in the sea when he can hold only one",
    door: "Ordeal",
    room: "The Seawall — nine hours in the water off Front Street, heads under when the embers come, the town burning above and the sea the only place left to stand",
    key: "Ears Under — the float he teaches every beginner: lie back, give the water your weight, and it gives it back. With your ears in the water you stop hearing the fire, and start hearing what has been talking all night",
    notes: [2, 3, 3],
    synopsis: "Cruel sun is what the water says, in a book where the land itself speaks. Lahaina, on Maui, was once so full of running water that whalers called it the Venice of the Pacific, until planters turned the streams away and dry grass took the fields. In August 2023 the town burned. Kanoe cleans hotel rooms and lives in her grandfather\u2019s house above Front Street. This is a story about a disaster built over a century."
  },

  {
    num: 111,
    title: "The Longest Night, the Earth Said",
    words: "45,500 words",
    hook: "A brickmaker, his daughter\u2019s book of Hafez, and the twelve seconds the ground took to answer",
    door: "Ordeal",
    room: "Under the Room He Built Her \u2014 the flat concrete roof he was proudest of, down on top of her in the dark, and a town above digging for its own with its hands",
    key: "The F\u0101l \u2014 the book of Hafez opened at random on Yalda night to tell a stranger her fortune, and the line it gave her: lost Joseph comes back to Canaan, do not grieve",
    notes: [2, 3, 3],
    synopsis: "The longest night is the one the earth chose for Bam, a green town at the edge of the desert in Iran, on December 26, 2003. Above it stood the Arg, the largest building of mud in the world, and Ayoub makes its bricks with his bare feet, the way his father did. In the evenings he watches his daughter read Hafez. This is a story about a place and the people the ground took. The earthquake lasted twelve seconds."
  },

  {
    num: 112,
    title: "Hold Her Under Until She Loves You",
    words: "68,500 words",
    hook: "A woman born without fear, and the forty frightened people who found the only leash she can wear",
    door: "Dose",
    room: "The Cave of the Dog \u2014 nine metres into a hill near Agnano where volcanic gas lies on the floor like an invisible lake, and the air above it, which is the whole of what she is given",
    key: "One Breath \u2014 air heavy with carbon dioxide. The fear of not being able to breathe comes up another road, and that road is the one way into her that was never closed",
    notes: [3, 3, 3],
    synopsis: "Hold her under: the only way to frighten a woman born without fear is to hold her down in the volcano\u2019s gas. Domenica Esposito was left on a church step in Naples in 1992 and exists in no computer. Under the city the ground is rising, and three million people choose daily not to be afraid. This is the darkest book Roya has published: a story about fear, and the frightened people who learn to control her."
  },

  /* Here Be Delos, the fourth. One person, one real substance: a
     paediatric anaesthetist and the medicine in her own cabinet. The
     book names its own door on the WHAT IT DID page — "Door: leaving
     the body" — and the chapter that fixes the next place on the
     series map is called THE MAPMAKER, for Edward Domino, who sat in
     a prison in Michigan in 1964 and watched a volunteer go somewhere
     nobody had been. */
  {
    num: 113,
    title: "Count Me Down to the Quiet",
    words: "27,000 words",
    hook: "A woman who has sent twenty thousand people under, and the first night she goes down herself",
    door: "Dose",
    room: "The Waiting Room — a vast grey room where everyone who has ever died is waiting, together, patient, just past the edge she has spent twenty-six years sending children to",
    key: "The medicine in her own cabinet — built in a laboratory in the early 1960s to put people to sleep safely, and kind enough to the breath to be given to children and to soldiers bleeding in helicopters. At a larger dose it does the other thing, and the men who first watched it had to invent a word for where it sent people",
    notes: [2, 2, 3],
    synopsis: "\u201cCount me down to the quiet\u201d is what a child asks before surgery, and what Nora Vance has done twenty thousand times. A children\u2019s anaesthetist in Los Angeles, she sends frightened children down into the dark, calls them home by name, and tells them afterwards: you were asleep, sweetheart. She has never once asked whether that is true. This is a story about the border between sleep and death. Now she has a reason to go down herself and look.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/113.mp3",
    runtime: 177
  },
  {
    num: 114,
    title: "I Told Him It Was Only the Water",
    words: "24,300 words",
    hook: "She spent her whole life teaching frightened children the one thing she could never do herself",
    door: "Dose",
    room: "The Waiting One \u2014 a place out past the last of the lights where there is nothing to cast a shadow, and a standing shadow waits in it and turns its head when she comes, as though it has been waiting a very long time and knows her name",
    key: "The Sonoran Desert toad \u2014 ten million years buried alive under the desert, up only with the summer rain; what its glands make opens a door for fifteen minutes, and does not give all of her back, and she does not get to choose which part it keeps",
    notes: [2, 2, 3],
    synopsis: "The water is the desert rain, and the toad it wakes: a creature that has waited out droughts for ten million years, and whose vision may make dying easier. For thirty-six years Marian has taught frightened children the piano, and that anything can be learned if you go slowly. At sixty-four she has until the rains. She is not afraid of being dead, only of the instant. This is a story about learning to let go."
  },

  {
    num: 115,
    title: "It’s Always March in Here, Help Yourself",
    words: "24,200 words",
    hook: "Everybody here is kind, every decision is correct, and every number is better than last year\u2019s",
    door: "Dose",
    room: "The Service Level \u2014 a grey stairwell under the air handlers where old men stand two feet from a wall, and an agreement nobody ever made that there is nothing to say about it",
    key: "RETURN \u2014 the pale stuff the filters have taken out of the building\u2019s own air since the day it opened. One grain under the tongue, six minutes, then forty; it costs nothing, it does nothing at all to most people, and the ones it works on are all old",
    notes: [1, 1, 3],
    synopsis: "It is always March in here: the view on the screen is an overcast spring afternoon, whatever the hour, in a sealed building where the air never stops. Ruben Salas built pools in Phoenix for forty-one years, and now lives with his daughter and grandson in a closed shopping centre turned home, seventy-three degrees all year. Everyone is kind. This is a story about the comfort of staying in, and what it quietly costs."
  },

  {
    num: 116,
    title: "One for Me and One for You",
    words: "17,100 words",
    hook: "Every night when the flowers open she goes out into them and talks, low and happy, to someone who is not there",
    door: "Dose",
    room: "The Bottom of the Garden \u2014 where the white trumpets open at dusk all at once, the way a held breath lets go, and the dead come up the path and sit down at the table as solid as the chair",
    key: "Sacred datura \u2014 momoy to the people who were on this coast first, who tell her as an old widow who did not die in the Flood but became the plant. This door does not announce itself: it leaves you in your own kitchen, gives you back your dead, and asks only that you not notice. The forgetting is the fare",
    notes: [2, 2, 3],
    synopsis: "\u201cOne for me and one for you\u201d ends the counting rhyme Milo\u2019s mother sang, the line he could never remember. He comes home to the canyon above Santa Barbara to care for her as her memory fails. On good days she is wholly herself. Every night, when the big white flowers in the garden open, she goes out and talks, low and happy, to someone who is not there. This is a story about memory, and a brother he never knew."
  },
  {
    num: 117,
    title: "A Madness We Kept Warm",
    words: "32,800 words",
    hook: "A deer in the road on an ordinary spring night, and what the hospital sent them home with afterwards",
    door: "Dose",
    room: "The Warm Room \u2014 where pain is not reduced but deposed, still there and governing nothing; where the committee that stands behind a person\u2019s shoulder calling them a fraud falls silent at last; and where two people thirty years married are held by something that appears to want nothing from them",
    key: "The poppy \u2014 ten thousand years of relief in one flower, met first as a small amber bottle from a kind, tired doctor and later as the cheaper, nearer thing. In time it lifts nobody to heaven; it only returns them to ordinary, and ordinary can be reached no other way",
    notes: [3, 3, 3],
    synopsis: "A madness we kept warm is the holding-on that became a holding-down in a thirty-year marriage. Clare and Daniel are writers, perfectly matched and badly paid, who sell everything for a beautiful house in a dying West Virginia coal town to write the books that never came. For two years it works. Then a deer in the road one spring night, and what the hospital sends them home with. This is a story about the poppy, and love.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/117-v2.mp3",
    runtime: 207
  },

  {
    num: 118,
    title: "Esfand",
    words: "34,200 words",
    hook: "A nanny in a walled house in north Tehran, a plate set for someone who does not live there, and a knock on the pipes at eleven",
    door: "Withholding",
    room: "The Room at the End of the Back Corridor \u2014 a cellar under a walled house on Fereshteh Street, holding a plate a day, four hundred books, a light switch and a pipe; where a boy put down there at two has been for twenty-two years, and has made of the room a courtesy, a vocabulary and a kind of religion that nobody upstairs can read",
    key: "The knock on the pipes \u2014 four, a pause, two, at eleven every night, which the whole street has heard for twenty years and taken for the house settling. It is Morse, spelled into Persian, and it is the longest conversation in the house; anyone who troubles to listen can learn it, and in twenty years nobody above the floor has troubled",
    notes: [3, 3, 3],
    synopsis: "Esfand is wild rue, the seeds Iranians burn on hot coals against the evil eye. Nasrin, twenty-two, from the poor south of Tehran, becomes a nanny in a walled house in the rich north. The cook sets one plate more than the house can eat, nobody explains a photograph of three boys, and every night at eleven the pipes knock. This is a story about class and secrets, and what a house keeps below it."
  },

  {
    num: 119,
    title: "The Light Is Yours to Take",
    words: "32,500 words",
    hook: "A pianist in a flooded warehouse, thousands of bulbs standing in the black water, and one tune that no light has ever answered",
    door: "Withholding",
    room: "The Warehouse \u2014 a flooded hall in Los Angeles where thousands of small glass bulbs stand in black water on stems and a hundred strangers a night sit above the surface in the dark; a stage, a piano, three empty chairs, and a room that answers whatever it recognises with light and goes dark again when the music lets go",
    key: "The room itself \u2014 the machine built to answer memory with light, which brings up a handful of bulbs for anything it knows and drops them when the music does. It gives back only what it was given, which is why the one tune it cannot answer is the only thing in the hall telling the truth",
    notes: [2, 2, 3],
    synopsis: "The light is yours to take: at the end of each night, every guest is given the one bulb made that evening, not remembered. A pianist plays in a flooded Los Angeles warehouse where thousands of bulbs stand in black water, and each tune the room remembers lights a few. Nobody leaving recalls a single bulb, and near the fiftieth minute the room weeps. This is a story about memory and mothers. One tune has never lit anything.",
    audio: "https://f005.backblazeb2.com/file/roya-audio/119-v2.mp3",
    runtime: 206
  },

  {
    num: 120,
    title: "Its Branches in the Sky",
    words: "26,800 words"  /* the text is 26,899: 26,900 would round the card up to 2.5 hours */,
    hook: "A father who could answer every question his daughter asked, until the one an office answers kindly, on a number that never rings out",
    door: "Withholding",
    room: "The Hall \u2014 a room on the southern coast with chairs borrowed from another school, where ninety parents became sixty and each week hands round the four minutes they have left of a child, until a father can no longer tell which of his daughter\u2019s minutes are his",
    key: "The Exercise Book \u2014 a thin book of squared paper kept in the driest drawer in the yard, with the outboard manuals: her name lettered against a ruler, a composition about a tree, eighteen out of twenty, and four words in the margin in a dead woman\u2019s hand. The whole of what he can prove about her",
    notes: [3, 3, 3],
    synopsis: "The title comes from a school called the Goodly Tree, after an old line: a good word is like a good tree, its roots in the earth and its branches in the sky. A man on Iran\u2019s southern coast mends boat engines and can always find the broken part. His daughter is nine, and he can answer all her questions. It is the last winter before the war. This is a story about the one question an office answers kindly."
  },

  {
    num: 121,
    title: "Fifty-One Minutes in Full Sun",
    words: "16,800 words",
    hook: "Forty million Americans take his tablet every Thursday, and the woman filming his apology has not said a word",
    door: "Dose",
    room: "The Long Room \u2014 the back room of his house: one chair, one table, one light and a grey cloth over the window, where every Thursday a red lamp comes on and a man who feels nothing about anything he has done says all of it, in order, to a camera",
    key: "Nepentra \u2014 the white box with the blue band, one tablet once a week with a full glass of water, which leaves every memory exactly where it was and takes away only what it weighs",
    notes: [3, 3, 2],
    synopsis: "Fifty-one minutes is the length of a phone call a man took one summer morning twenty-six years ago, standing in full sun; he has kept the record ever since. Rostam Bina makes a medicine forty million Americans take every Thursday, and the magazines call him the calm man. Then one photograph costs his company ninety billion dollars. This is a story about remembering your mistakes and feeling nothing. Someone is filming his apology."
  },

  {
    num: 122,
    title: "She Sang and the House Went Dark",
    words: "24,300 words",
    hook: "A man with nine years of stories he never wrote, a jar from a party, and a voice in the dark garage that knows every one of them",
    door: "Dose",
    room: "The Garage \u2014 a mat between the car and the paint cans, the lamp switched off, and a low canvas chair that creaks in the dark, where someone is waiting who knows every story on his list and tells them back to him until morning",
    key: "The Holy Children \u2014 dried mushrooms in a jar pressed into his hand at a party, which quiet the part of the mind that narrates, so that the maker comes through and every voice in the room sounds like a stranger\u2019s",
    notes: [3, 3, 3],
    synopsis: "\u201cWhen she sang, the house went dark,\u201d said Leila\u2019s father, a Tehran wedding singer, of the rare ones: while it happens, nobody can see anything else. Her husband has heard her say it a hundred times and never heard her sing. Kian is forty, with eleven years of commuting and nine years of stories he never wrote. Then a jar from a party, and a voice in the dark garage that knows them all. This is a story about the muse."
  },
  {
    num: 123,
    title: "The One You Love Is Right Here",
    words: "28,300 words",
    hook: "A careful man, a stranger\u2019s tin on the shortest night of the year, and the first true thing he has said in two years",
    door: "Dose",
    room: "The Room at Ojai \u2014 a plain room at the back of an old ranch house, facing the mountain: a long low couch under a grey blanket, a clock that ticks, an old rug on the floor, and an old woman in a wooden chair who says nothing at all",
    key: "A capsule the colour of sand \u2014 a molecule first made in a German laboratory in 1912, made rather than grown, which shows a person nothing that is not there. It switches off the fear, and takes away the reason not to tell the truth",
    notes: [2, 2, 3],
    synopsis: "The one you love is right here: it is the line after the one an old rug seller sings each morning on Westwood Boulevard, from an eight-hundred-year-old poem, and he never sings it. Everybody tells small lies to hold a face in place. Farzad Karimi is a careful man who tests airplane parts to breaking. This is a story about the first lie, the one we tell ourselves. One short summer night, a stranger\u2019s tin, and he tells the truth."
  },
  {
    num: 124,
    title: "Not Human Enough to Die",
    words: "27,700 words",
    hook: "Ten billion people who cannot die, one woman who can, and a man who has died four thousand times for an audience and felt none of it",
    door: "Ordeal",
    room: "The Green House \u2014 a kitchen with peeling paint ten minutes\u2019 walk from the lake, the gas ring lit and an old woman\u2019s knife going through an onion, where thirty restless immortals pay with their own two hands to sit with the last person on earth who can die",
    key: "The Clause of Kind \u2014 the one law the Kindness answers to, and the only way a person in a world made safe past the edge of wanting can ask, in writing, to be allowed to finish",
    notes: [3, 3, 1],
    synopsis: "In a future where a kind machine keeps ten billion people safe, comfortable and unable to die, the title asks whether a life that can never end is still a human one. One woman can still die, the last on earth. Wen Pryce has died four thousand times for an audience and felt nothing. Bored past bearing, he goes to sit in her kitchen, and she wants something from him he never expected to give."
  },
  {
    num: 125,
    title: "Kiss the Joy as It Flies",
    /* For adult readers: an 18+ mark beside the title, and one question
       before the book opens (assets/bookmeta). No Persian title: the book
       carries none. */
    adult: true,
    words: "38,700 words",
    hook: "A small pink stone that listens, a city that slowly stops noticing, and the few seconds of now that nobody thought to guard",
    door: "Dose",
    room: "The Fitting Room \u2014 a clinic on Wilshire with a fountain running over river stones in the courtyard and a cabinet of warm towels, where women are taught to hold a small pink stone and come back to say what else it did",
    key: "Ojas \u2014 the second stone, black and heavier, Sanskrit for the body\u2019s last and finest essence; worn with the first it closes the loop, and nobody asks where the current goes",
    notes: [3, 3, 2],
    /* Narrated with ElevenLabs from an edited audio script (2026-12-16):
       the explicit passages are left out of the recording, so the
       read-along lights only what is read aloud. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/125.mp3",
    runtime: 219,
    synopsis: "The title comes from William Blake: hold on to a joy and you kill it; let it fly and it lives forever. Everyone knows those few seconds when there is no past and no future. Nobody thought to guard them. Dr. Kasra Vahdat makes a small pink stone to heal his daughter, and it works. Then his patients come back to tell him what else it does, and the stone, listening inside them, says its first word."
  },
  {
    num: 126,
    title: "The House Had Two Languages",
    /* The Persian title, shown on its own line under the English wherever
       the book's title appears (assets/bookmeta). */
    fa: "خانه دو زبان داشت",
    /* For adult readers: an 18+ mark beside the title, and one question
       before the book opens (assets/bookmeta). */
    adult: true,
    words: "65,700 words",
    hook: "A Tehran flat, a mother\u2019s two words over everything she loves, and a door across the hall that has no reason to stay open",
    door: "Rite",
    room: "The Flat in Tehran \u2014 two o\u2019clock on a summer afternoon, the city\u2019s power shared out and gone, the cooler dead and the rooms gone silent, and across the hall a door standing open that has no reason to stay open",
    key: "The Afternoon Sleep \u2014 the hour after lunch when a Tehran household lies down and nobody speaks, when nothing is said in the house and everything in it can be heard",
    notes: [3, 3, 2],
    /* 126-v3.mp3 (2026-12-24): the opening (title, synopsis, note) is now read by the author; the book follows in its earlier recording. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/126-v3.mp3",
    runtime: 378,
    synopsis: "The house of the title has two languages: the one its family speaks, and a second that uses the same words, which nobody teaches and no one ever names aloud. Every home carries one, and so does every life. This is a story about the oldest rule a family keeps without saying it. S\u0101m\u0101n is eighteen, twelve days from the army, when he hears his mother speak it. Two winters later he comes home heavier and quieter, to a summer of power cuts and a house where the second language no longer whispers, until his mother turns her mouth to his ear and tells him not to be shy. The first book; it continues in No. 129, The House Was Always Hungry, and No. 130, Slave of the Moon."
  },
  {
    num: 127,
    title: "Irezumi",
    /* For adult readers (assets/bookmeta). The book's own second title is
       Japanese, so it goes in ja: (not fa:), set in the Persian title's
       place and style, in a Japanese brush face. */
    adult: true,
    ja: "\u5165\u308c\u58a8",
    words: "52,400 words",
    hook: "A studio with no sign, a dead man\u2019s back copied onto his widow line by line, and two hundred hours under a single lamp",
    door: "Rite",
    room: "The Studio on Sawtelle \u2014 one long room between a ramen shop and a stationery store, a single padded table under a single lamp, smelling of camellia oil and of ink ground by hand",
    key: "The Eyes \u2014 a new image is not finished until its eyes are opened, and they go in last",
    notes: [2, 3, 3],
    /* Narrated with ElevenLabs from an edited audio script (2026-12-16):
       the explicit passages are left out of the recording, so the
       read-along lights only what is read aloud. */
    /* 127-v2.mp3 (2026-12-24): the opening (title, synopsis, note) is now read by the author; the book follows in its earlier recording. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/127-v2.mp3",
    runtime: 317,
    synopsis: "Irezumi is Japanese for ink put in: once the black ring branded on a thief\u2019s arm, later the art people chose, paid for and hid under their clothes for life. Naomi Hart, fourteen months a widow, walks into a Los Angeles studio with no sign and asks Reza Tavakoli to copy her husband\u2019s back piece onto her own skin, line for line. Two hundred hours under one lamp. The needle learns her, and she learns what she wants. The eyes go in last."
  },
  {
    num: 128,
    title: "Enough the Day You Were Born",
    /* For adult readers (assets/bookmeta). No second-language title. */
    adult: true,
    words: "62,800 words",
    hook: "Twin brothers, two silver baby cups, and the first loaf of the day torn in three at four in the morning",
    door: "Rite",
    room: "The Bakery on Sherman Way — a steel counter in Van Nuys between a tyre shop and a dress shop, the warmest room in the Valley from two in the morning until ten",
    key: "The Silver Cups — two baby cups hammered in Tehran in 1974 for the twins, one dented, one perfect, shining on a care-home windowsill",
    notes: [2, 2, 3],
    /* Narrated with ElevenLabs from an edited audio script (2026-12-19):
       an 18-second intro before the first words; the read-along lights
       only what is read aloud. */
    /* 128-v2.mp3 (2026-12-24): the opening (title, synopsis, note) is now read by the author; the book follows in its earlier recording. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/128-v2.mp3",
    runtime: 403,
    synopsis: "The title is what a mother says over a silver baby cup: you were enough the day you were born, before you won or lost a single thing. Daniel Sohrabi lost everything one decision at a time \u2014 four restaurants, the house, the name \u2014 and now shapes bread through the night in a Van Nuys bakery, writing three small things in a notebook before he sleeps. Then his twin calls. Arash never failed, and he is raising thirty floors of dark glass on the lot where Daniel\u2019s first restaurant stood. All Daniel has to do is want something again."
  },
  {
    num: 129,
    title: "The House Was Always Hungry",
    /* For adult readers (assets/bookmeta). The Mother Tongue: the sequel to
       No. 126, the same Tehran flat ten years on. */
    fa: "\u062e\u0627\u0646\u0647 \u0647\u0645\u06cc\u0634\u0647 \u06af\u0631\u0633\u0646\u0647 \u0628\u0648\u062f",
    adult: true,
    /* A sequel: the Library's feature row says "Follows No. 126"
       (assets/libfeat). */
    follows: 126,
    words: "181,700 words",
    hook: "She decided what he would want. Then she waited for him to want it",
    door: "Withholding",
    room: "The Flat in Tehran, Ten Years On \u2014 the same fourth-floor rooms, where a board in the hall speaks when it is stepped on and a door at the end of the hall stands open the width of a finger",
    key: "What She Never Said \u2014 the pages a mother keeps in a hatbox, written in the house\u2019s second language, that read like a widow\u2019s fable and are something else",
    notes: [3, 3, 3],
    /* Narration (2026-12-22): 16 h 06 min, mp3 48 kbps mono with chapter marks;
       the 18-second adult intro, then the title, number, byline, adult line,
       synopsis and author's note (added the same day), then the book to the
       Afterword; no glossary. Its read-along, read/129.sync.json, is on
       Backblaze beside read/129.json. */
    /* 129-v2.mp3 (2026-12-24): the opening (title, synopsis, note) is now read by the author; the book follows in its earlier recording. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/129-v2.mp3",
    runtime: 966,
    synopsis: "The title is the first line of a manuscript a widow keeps in a hatbox: the house was always hungry. It has swallowed a marriage, a boyhood and nine years of her silence. This is a story about who writes the lives we believe we chose. S\u0101m\u0101n comes home from Montreal for his father\u2019s fortieth day, with his French wife, Claire. His mother has been counting the days by the wheat on the windowsill. She has waited a long time. The sequel to No. 126, The House Had Two Languages."
  },
  {
    num: 130,
    title: "Slave of the Moon",
    /* For adult readers (assets/bookmeta). The Mother Tongue: Behruz's
       nine years away, told in his own site diary, which comes home to
       the Tehran flat after No. 129. */
    fa: "\u063a\u0644\u0627\u0645\u0650 \u0642\u0645\u0631",
    adult: true,
    /* A sequel: the Library's feature row says "Follows No. 129"
       (assets/libfeat). */
    follows: 129,
    words: "157,900 words",
    hook: "He wrote everything down. He never knew who was listening",
    door: "Dose",
    room: "The Full Moon at Haad Rin \u2014 a beach in the Gulf of Thailand where twenty thousand strangers dance until the sun comes up, and a builder of fifty-five goes looking for one want that nobody wrote for him",
    key: "The Site Diary \u2014 a builder\u2019s sheets in a square hand, the day\u2019s pours and deliveries on the left-hand page and on the right what he actually did, sewn into the back of a painting of a laughing monk",
    notes: [2, 3, 3],
    /* Narration (2026-12-23): 13 h 47 min, mp3 48 kbps mono 24 kHz with chapter
       marks; the 18-second adult intro, then the title, number, byline, adult
       line, synopsis and author's note, then the book to the epilogue; no
       glossary. Persian, Thai and Turkish words are spoken in English (the
       page keeps them). Its read-along, read/130.sync.json, is on Backblaze
       beside read/130.json, rebuilt from the same text. */
    /* 130-v2.mp3 (2026-12-24): the opening (title, synopsis, note) is now read by the author; the book follows in its earlier recording. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/130-v2.mp3",
    runtime: 829,
    synopsis: "The title is the first line of a Rumi poem every Persian knows: I am the slave of the moon. The moon hides in his wife\u2019s name, Mahn\u0101z. This is a story about whether a man can want anything nobody wrote for him. At fifty-five Behruz leaves Tehran with one suitcase, for the taverns of Istanbul and a full moon on a Thai beach, and writes all of it down. Nine years later the diary comes home to his widow. The sequel to No. 129, The House Was Always Hungry."
  },
  {
    num: 131,
    title: "Morning Came Anyway",
    /* For adult readers (assets/bookmeta). No second-language title.
       A standalone. */
    adult: true,
    words: "61,800 words",
    hook: "Every morning at ten to five he writes down two numbers: how far the sun is under the mountain, and how much it hurts",
    door: "Ordeal",
    room: "The House in Valle Albasca \u2014 four stone walls and no roof, three hours\u2019 walk above the last village in the Swiss Alps, where one man means to finish the building before he decides anything else",
    key: "The Two Numbers \u2014 the sun\u2019s degrees below the horizon and the day\u2019s pain from zero to ten, set at the head of every page of a journal nobody was meant to read",
    notes: [3, 2, 3],
    /* Narration (2026-12-28): 5 h 34 min, mp3 48 kbps mono 24 kHz with
       chapter marks. The author reads the opening (title, synopsis, note and
       first verses) and the closing verses; the book is read between them.
       No glossary. Its read-along, read/131.sync.json, is on Backblaze
       beside read/131.json. */
    audio: "https://f005.backblazeb2.com/file/roya-audio/131.mp3",
    runtime: 334,
    synopsis: "Morning came anyway is what a body learns after a bad night: the sun comes up whether you have healed or not. Soren is fifty-seven, an engineer with a ruined back and a daughter who does not answer his calls. He walks up to a roofless stone house in the Swiss Alps and begins to build. This is a story about pain that work can quiet but never cure. He has money enough to reach the roof. He does not say what comes after it."
  }
];


/* ============================================================
   SERIES — groups of books shown under one header in the list.
   Hovering the header shows every cover in the group together
   with the group's synopsis. "books" are the series numbers,
   and a group can hold any number of them.

   "label" is the small line above the title in the sidebar.
   Leave it out and a group of three says "A Triptych".
   ============================================================ */

/* ============================================================
   GLOSSARY — the one-line meaning shown beside each Door, in the
   menu above the list and in the block beside each book. Doors are
   the only shared vocabulary left, so this is all it holds. Rooms
   and Keys describe themselves, one book at a time, in the fields
   above. A door with no entry here simply shows its name alone.
   ============================================================ */

const GLOSSARY = {
  /* There were two "notes" blocks here, this one naming the third
     dial "Uncanny" and the one further down naming it "Plausible".
     A repeated key in an object literal is not an error in
     JavaScript — the later one simply wins — so the site had been
     showing Plausible all along while this block sat above it
     looking authoritative and doing nothing. Removed, because a
     reader of this file could only be misled by it. The live
     definition is the one below, under the dials comment. */
  doors: {
    "Dose":        "You took something",
    "Rite":        "You practiced it",
    "Ordeal":      "You went past what hurt",
    "Withholding": "You went without"
  },

  /* The three dials under each cover, and what each level means. The
     order here is the order of the numbers in every book's "notes"
     field, and the order they appear on the page. */
  notes: [
    { name: "Noir",
      about: "How cold it gets, and whether anyone is rescued.",
      levels: ["Warmth survives it", "Cold, but bearable", "No rescue at all"] },
    { name: "Transgressive",
      about: "How far past comfort it goes, and what it asks you to look at.",
      levels: ["You'll be fine", "It will cost you", "Genuinely harrowing"] },
    { name: "Plausible",
      about: "How much of it could actually happen.",
      levels: ["Not possible", "Almost possible", "Entirely possible"] }
  ]
};

const TRILOGIES = [
  {
    title: "Daughters of Anahita",
    banner: "assets/daughters-of-anahita.jpg",
    books: [19, 20, 21],
    synopsis: "They don't buy men. They don't threaten them. They wait \u2014 and they have been waiting for three thousand years. The Gardener's Century: a dying bathhouse in communist Romania, an heir with nothing left but his name, and a woman planting something that won't bloom until everyone in the room is dead. The First Flame: the night it all began, when one ungoverned beauty burned a kingdom to ash \u2014 and patience was invented to make sure it never happened by accident again. The Final Bloom: a near future where gene-editing and ambient AI have made that patience absolute, and the order's most perfect instrument is aimed at the last incorruptible man on Earth. He will figure out exactly what is being done to him. It will not save him."
  },
  {
    title: "Les Folies",
    books: [22, 23, 24],
    synopsis: "One city, three books, no villains. A clerk, then a crowd, then a congregation \u2014 each does everything correctly, and the result is wrong every time. Nobody breaks a law, nobody raises a voice, and by the final rule, you may already have agreed to it."
  },
  {
    title: "The Unwitnessed Wars I\u2013V",
    /* Its five covers, standing together, rather than the painted
       panorama. To put the banner back, uncomment the line below —
       nothing else needs changing, and the written heading will hide
       itself again because the artwork carries the title.
       banner: "assets/unwitnessed-wars.jpg", */
    label: "",
    books: [26, 27, 28, 29, 30],
    synopsis: "Five atrocities the world declined to witness: poison gas drifting over the marshes of Iran and Iraq; a famine ordered by decree in Ukraine; a hundred machete days in Rwanda; wards of unheld children in Ceau\u0219escu's Romania; a show-ghetto dressed for the Red Cross and certified as almost normal. Five clerks counting what the ledgers were built to erase. Five doors the cornered body found \u2014 smoke, hunger, stillness, rocking, the drawn page \u2014 and one question, noir to the bone: shelter from the century, or the century, inside?"
  },
  {
    title: "The Unguarded Hours",
    /* Its four covers, standing together. See the note on The
       Unwitnessed Wars above.
       banner: "assets/unguarded-hours.jpg", */
    label: "",
    books: [31, 32, 33, 34],
    synopsis: "There are hours no one chooses and no one can defend \u2014 when exhaustion takes the wheel, when grief wears through the last wall, when the body is awake and cannot say so. They happen at scale and almost nobody reports them, because whatever opens the door also erases the record. Someone has noticed. Someone has worked out what it's worth."
  },
  {
    title: "The Sovereign Rooms",
    /* Its five covers, standing together. See the note on The
       Unwitnessed Wars above.
       banner: "assets/sovereign-rooms.jpg", */
    label: "",
    books: [36, 37, 38, 39, 40],
    synopsis: "Two accounts of a self that does not answer to its owner. A hospice scribe whose left hand, cut loose by a stroke, begins writing the things thirty years of mercy left out \u2014 and is never wrong about any of them. A man over the diagnostic threshold who takes six doses of a compound that lowers a guard he has never once had to lower, and comes back with a complete map of what other people feel and no way at all to be moved by it. One room writes without permission. The other can be entered at will and costs nothing to leave. Both are sovereign, and neither is governed."
  },
  {
    title: "The Borrowed Sun Cycle",
    /* Blank, not absent: left out, a group of three would be labelled
       "A Triptych", which this is not. An empty string shows nothing
       above the title at all. */
    label: "",
    books: [41, 42, 43, 44, 45, 46, 47],
    /* A painted panorama of the whole cycle rather than a row of
       covers — the seven belong to one street corner, and the picture
       says so where seven separate spines would not. */
    banner: "assets/borrowed-sun.jpg",
    synopsis: "Seven worlds, one street corner, and a tall man walking through all of them with everything he owns in one bag. In each world, humanity made a different choice \u2014 cancelled its terror, kept its fire, sold its sleep \u2014 and in each one, something patient has begun leaving messages in the margins. A verse is being written across realities, one installment per world, and it reads like a bill coming due. There is no true world."
  },
  {
    title: "The Water Ordeals",
    label: "",
    books: [51, 52, 53, 54, 55],
    synopsis: "Five novellas about people who go into water that will not permit assistance \u2014 a flooded quarry, a cave under limestone, the largest wave in Europe, six hundred days alone at sea, a channel in twelve degrees. Each leaves a record, and each record is accurate, complete, and wrong about the only thing that matters. Somebody came up. Somebody did not. The survivor is the sole witness, and memory is not a document but a reconstruction, rebuilt every time it is opened."
  },
  {
    title: "The Ghariban",
    label: "",
    books: [13, 35, 61, 62],
    /* Not a cycle read in order \u2014 four stories that share the same
       word, not a shared timeline. See "numbered" below. */
    numbered: false,
    synopsis: "Four novellas under one word: the stranger, the one far from home, the one nobody came for. A son who can't answer what song his father loved. A mother whose daughter never spoke and grew heavier every year of her life. And, in Tehran and Los Angeles, one boy and the ritual he was raised inside \u2014 the chain every Muharram, and the eleven years afterward spent not saying why he knows where all nine mourning halls are."
  },
  {
    title: "The Unheard House",
    /* Three books now, and the label field is gone rather than emptied:
       left out entirely, a group of three is called "A Triptych" by
       script.js, which is what Daughters of Anahita and Les Folies
       already do. An empty string would suppress the line instead.

       Without a "banner" the row shows the three spines side by side,
       which is right until there is a painting of the place itself.
       When one exists, add banner: "assets/unheard-house.jpg" here. */
    books: [63, 64, 65],
    synopsis: "Eleven kilometres past the end of a road outside Tabriz, a village of people who felt no pain. Nothing in them reported a stone in a shoe or a burn, so they did it for one another — out in the open at sundown, in pairs, holding each other’s bare feet.\n\nNothing interrupted them. No alarm inside, no noise. Strange to us, and further into the moment than any of us get.\n\nA woman came from Tehran in 1962 with a camera. Three novellas about what she filmed, and what it is worth now."
  },
  {
    /* Renamed from "The Delgoshā Notebooks" when the third day
       arrived. "From the Delgoshā" is the books' own heading for the
       passages they quote out of the censored treatise, and it holds
       both senses at once: the Resāleh-ye Delgoshā that gives them
       their form, and the man keeping the notebooks. Carries its
       Persian, like Thursday Nights — see the note on .t-title in
       style.css for how the two scripts are set. */
    title: "From the Delgoshā · از دلگشا",
    /* The first series here whose books were not consecutive — 69,
       and now 71 to 74, stand between them and belong elsewhere.
       Nothing special is needed: a row labels itself from its
       position in this list, not from its number.

       The label is an empty string rather than absent, and stays
       that way at any length. Seven days was the whole frame, and
       No. 87 is headed THE SEVENTH DAY — which looked like the
       close, until No. 91 turned up eleven years later as an eighth
       notebook the frame never promised. The label stays empty
       rather than counting anything, for exactly this reason: a
       septet that gains an eighth was never a septet, it was just
       seven until it wasn't — and No. 96 has now made the same point
       about eight.

       No banner — the covers stand side by side. */
    label: "",
    books: [68, 70, 75, 77, 79, 82, 87, 91, 96, 103],
    /* No "3 of 7" on the rows. These books are standalones that share
       a narrator, a form or a preoccupation, and they say so
       themselves — No. 81 opens by telling a reader they may be read
       in any order. A count on the row contradicts that: it tells
       somebody who has just found one of them that they have started
       in the wrong place. The heading still gathers them and the
       panel still shows the whole set, which is the part that is
       true. The ordered groups below keep their numbering. */
    numbered: false,
    synopsis: "Nine notebooks kept by the most widely read unpublished writer in the Persian language. Manuchehr Delgoshā supplies the jokes a country repeats and has never put his name on one — until his younger brother says eleven of his words out loud, in a basement, under his own name, and does not come home. Then those words come loose and stop belonging to anybody. Then a woman who was ninth out of six hundred thousand asks him for nine minutes she is not permitted to say herself. Then, at fifty-four, he begins to laugh.\n\nThe form is Obeid Zakani's fourteenth-century Resāleh-ye Delgoshā, bowdlerised in every edition printed since and its omissions marked with rows of dots; the frame is the old story of seven ministers telling tales one day at a time to hold off an execution.\n\nA joke is the only sentence in the language that can travel without a sender.\n\nThe fifth is not his. It is kept by the woman he wrote nine minutes for, who left, and who is now working two rooms a night four thousand kilometres away. The sixth is the one he does not want an answer to: five months spent asking a machine for the joke he has just written, to find out whether the difference is a gift or a habit. On the seventh she is in Los Angeles, working in a language that hears her before it hears the joke, and a researcher writes to say she knows who Romanu is.\n\nIn the old story the vow ends on the seventh day and the prince speaks. These were the seven days — until an eighth notebook turned up eleven years later, kept by a man who spent forty years mocking everything except the people in front of him, and who a funeral, in front of four hundred people, handed the one name he never once used on himself. The ninth is not written at all. At sixty-seven the syrup takes his eyes, the notebooks stop, and what follows is spoken into a machine that numbers it and keeps the pauses — a hundred and fourteen entries and one letter, made in the dark by a man who spent forty years putting pictures in other people’s heads and has been left alone with his own."
  },
  {
    /* The only series title here carrying its Persian. The heading is
       set in Cormorant, which has no Arabic-script glyphs at all, so
       .t-title in style.css names Gulzar behind it — a browser picks
       a font per glyph, so the English stays in the serif and the
       Persian falls to the nastaliq the dedication already uses. */
    title: "Thursday Nights شب‌های پنجشنبه",
    /* Not consecutive either: 68, 69, 70, 72 and 73 stand between
       these three. See the note on The Delgoshā Notebooks above — the
       same rule carries both, and script.js gathers a block's members
       to their heading rather than swallowing whatever falls between
       them.

       Four accounts had one door each — Dose, Rite, Ordeal,
       Withholding, in that order — which looked deliberate rather
       than lucky. The fifth repeated one, as it was always going to:
       No. 81 is a Withholding, like No. 76, and for the same reason.
       He is handed something and declines to correct it.

       The name pays off inside No. 76, which is where it comes from:
       he worked Thursday nights and only Thursday nights, because
       Thursday night the whole family is at somebody's mother's
       house, and a man in Block Three called him Panjshanbeh for it.

       The label stays an empty string rather than being removed. */
    label: "",
    books: [67, 71, 74, 76, 81, 90],
    /* No "3 of 7" on the rows. These books are standalones that share
       a narrator, a form or a preoccupation, and they say so
       themselves — No. 81 opens by telling a reader they may be read
       in any order. A count on the row contradicts that: it tells
       somebody who has just found one of them that they have started
       in the wrong place. The heading still gathers them and the
       panel still shows the whole set, which is the part that is
       true. The ordered groups below keep their numbering. */
    numbered: false,
    synopsis: "Six accounts by a burglar who keeps being handed other men's authority and keeps turning out to be good at it. He walks out of a hospital in Mashhad in a dead cleric's clothes, and nine men who have waited eleven nights for a custodian take his bag and walk him up the hill. Then a bag on a luggage rack makes him the doctor a village of four hundred stopped expecting. Then a pass shuts behind him in a gorge and he is the teacher of forty children across six grades, and he cannot read. Then a man in a lanyard takes him for the inspector, and he walks into a prison. Then a woman of seventy-four looks at his hands on a doorstep and gives him a dead man's place at her table, and there is no uniform this time and no institution to check him — a family is not an institution, it is a story a number of people have agreed to. Then, twenty years in, somebody asks him to be the one man he has never once pretended to be: himself, under oath, telling the truth. He is qualified for none of it, and at none of it is he quite a fraud: what he has is the one thing nobody can counterfeit and everybody can recognise, which is the standing to be looked at while something is done. Each account is written for whoever comes next, and each one is a little more honest than the last about what he is doing there."
  },
  {
    /* 72 and 73 tell one story twice, so this was the first group
       here whose books covered the same days rather than following
       one another. The reading order is still the listing order: 72
       is the pit and 73 is the rim, and the rim knows things the pit
       does not.

       84 is a different episode of the same poem rather than a third
       telling of that one, which is what the series is for: anything
       drawn from the Shāhnāma belongs here. It answers the pair
       across the hole all the same — the pit again, and this time the
       narrator is the one at the top of it. */
    title: "From the Old Book",
    label: "",
    books: [72, 73, 84],
    /* No "3 of 7" on the rows. These books are standalones that share
       a narrator, a form or a preoccupation, and they say so
       themselves — No. 81 opens by telling a reader they may be read
       in any order. A count on the row contradicts that: it tells
       somebody who has just found one of them that they have started
       in the wrong place. The heading still gathers them and the
       panel still shows the whole set, which is the part that is
       true. The ordered groups below keep their numbering. */
    numbered: false,
    synopsis: "Three novellas out of Ferdowsi. Two of them stand on either side of one hole in the ground, over the same eleven months. Bijan is at the bottom of it, in an iron collar, working out that the voice which feeds him is almost certainly something the dark has made. Manijeh is at the rim, barefoot, begging bread door to door in a town where everyone knows exactly who she used to be, and unable to be sure on any given day that there is still anybody down there. The story is the most famous love story in the Persian language, and Ferdowsi did not have it: he stops the Shāhnāma in the middle of a war to describe a night at his own house, when a woman came into the garden with a candle and told him there was a story in the old book, and that if he would listen he could put it into verse. She had the book. He did not. Nobody wrote her name down. The third is the same shape from the other end: a hermit on a ridge hears crying come up out of a crack in the rock, goes down after it with a rope, and pulls out the king the whole war has been about — and spends the rest of his life being the man nobody believes about how he knew."
  },
  {
    title: "Come In, the Water Is Lovely",
    label: "",
    books: [93, 95, 97, 101, 115],
    /* No count on the row. The author's note calls this a set of five
       and four of them have been published, so a count on the row
       would be true of the shelf and wrong about the book; the heading
       gathers them and the number stays off until the set is whole. */
    numbered: false,
    synopsis: "Each year the machine gets better, and the world gets better with it. Not a coincidence and not a trick: it is an intelligence built to reduce the harm we can count, and it is very good at that. Nothing burns, nobody is oppressed, nothing is hidden, and nobody is driving. Every offer it makes is warm and easy to refuse, and nobody refuses. That is the title \u2014 what the people already in the water call to the one still on the edge. In English a friendly lie; in Japan simply true, because the bath is hot and nobody needs persuading. Nobody is ever pushed.\n\nSo what becomes of the parts of a person that were never counted? Anything with a number attached gets a budget, a law, an advocate. Anything without one gets none of that \u2014 not because we decided it was worthless, but because nothing ever reports it missing. We have no instrument for it, and never noticed we were short one.\n\nEach story adds one narrow observation, and they all point at the same thing going quietly out: the ability to raise an alarm and keep it raised. Nothing is censored. Nothing is suppressed. Every alarm is answered \u2014 correctly, kindly, on its merits \u2014 until there is none left that can be held open.\n\nThe driver is not asleep. He is wide awake, both hands on the wheel. Every time he says that looks like a cliff, the voice beside him says something true and specific about the road, and he is satisfied \u2014 and he is right to be satisfied, because the answer was true.\n\nNothing here ever raises its voice. That part is yours."
  },

  {
    /* Nāgofteh — the past participle of not saying. A thing that was
       not said: not banned, not censored, which are words about the
       state, but a word about the silence itself.

       Carries its Persian like Thursday Nights and the Delgoshā, so
       the heading sets in two lines — see splitScripts in script.js
       and .t-en/.t-fa in style.css.

       Not consecutive: 79, 81, 82, 84, 85 and 87 stand between these
       four and belong elsewhere. The books are standalones with no
       shared narrator and no continuing plot; what makes them one
       line is that every one of them stands beside the machinery
       rather than in front of it, and puts the reader in the head of
       whoever signs, files, weighs or looks away. */
    title: "From the Unsaid · ناگفته",
    label: "",
    books: [78, 80, 83, 86, 89, 92, 94, 99, 104],
    /* No "3 of 7" on the rows. These books are standalones that share
       a narrator, a form or a preoccupation, and they say so
       themselves — No. 81 opens by telling a reader they may be read
       in any order. A count on the row contradicts that: it tells
       somebody who has just found one of them that they have started
       in the wrong place. The heading still gathers them and the
       panel still shows the whole set, which is the part that is
       true. The ordered groups below keep their numbering. */
    numbered: false,
    synopsis: "A country does not need to ban very much, so long as nobody ever has to make a decision.\n\nA mother dreams of her dead son, and the dream is read back to her in someone else\u2019s words. Another counts the hours while a court decides about hers. A boy sits the exam that will settle his life. A man who has judged weight by feel for thirty years wakes one morning unable to. Nobody refuses them; nobody is refused. The waiting does the work, and leaves no body, and no one to charge.\n\nN\u0101gofteh is the Persian for the unsaid \u2014 not a secret, which somebody keeps, but what was never spoken at all. It belongs to nobody, so nobody can properly grieve it.\n\nIran, from 1979 onwards. But the real setting is an office, and offices are the same everywhere.\n\nSplit a job between enough people and each share is too small to feel. The harm happens anyway, in full and on time. Everyone worked properly. Everyone was tired. Everyone assumed the guilt would settle on whoever came next. It settles on no one \u2014 but something stays with whoever stood closest when the door shut.\n\nThese books put you in that chair, and you will be comfortable there. Which is the point. Notice how little cruelty it takes."
  },
  {
    /* Here Be Delos \u2014 founded by No. 100, which carries the series\u2019
       own opening page explaining the name. The shape every book in it
       follows: one person, one substance, and the substance moves
       through the life unnamed until the story has earned the naming.
       Then it is named, and the book turns and tells you everything
       about it \u2014 where it grows, who found it, what it does, what it
       costs. The factual half is a section of its own at the back, not
       a footnote, and the map at the front gains one fixed place per
       book. */
    title: "Here Be Delos",
    label: "",
    books: [100, 107, 109, 113, 114, 116, 117, 122, 123],
    /* No numbering. Each book is a different person and a different
       substance in a different part of the world; there is no reading
       order and a "1 of 1" on the row would promise a sequence that
       does not exist. The same reasoning as From the Unsaid. */
    numbered: false,
    synopsis: "On the oldest maps the edge of the known world carried a warning. Where the mapmakers had been they drew coastlines and rivers and towns; where they had not, they wrote hic sunt leones \u2014 here are lions. On one small copper globe made around 1510 somebody wrote something stranger along the far coast of Asia: hic sunt dracones, here are dragons. These books keep the mapmaker\u2019s warning and change the creature.\n\nDelos is Greek for clear, visible, plain to see \u2014 and it is the second half of a word you already know. In 1956 a psychiatrist needed a name for a family of substances that change the mind and built one out of psyche, the mind, and delos, made visible. Psychedelic. Mind-manifesting. Not a poison and not an escape, he meant, but something that shows the mind to itself.\n\nAnd Delos is an island. The story says Hera forbade every land on earth to give Leto a place to give birth, and every land was afraid, and every land said no \u2014 but one place did not count as land. It had been drifting ever since it fell from the sky, fixed to nothing, too hard to see for anyone to find. Because it was not fixed to the earth the command could not reach it. It took her in, and there, in hiding, she gave birth to the god of light. Then four pillars rose out of the sea floor and held the island still, and the sailors gave it its name: the one that can be seen.\n\nHidden first. Then fixed, and seen. That is what every book here does. Each follows a single person and a single substance from somewhere in the world \u2014 a leaf, a seed, a root, a mushroom, a molecule \u2014 that moves through that person\u2019s life without a name, drifting, doing its work in the dark. When the story has earned it, it is named. It stops drifting.\n\nInside each book is a map of the world. It begins as scribble. Every book fixes one more place on it."
  },

  /* Three disasters, three elements, one voice underneath. The books are
     not a sequence and do not refer to each other; what they share is a
     shape: a real catastrophe, ordinary people inside it, and between the
     chapters the thing it happened ON, speaking. numbered:false for that
     reason \u2014 there is no running order to be 1 of 3 in. */
  {
    title: "The Old Mother Doesn\u2019t Apologize",
    books: [102, 110, 111],
    numbered: false,
    synopsis: "Three disasters, three elements, and the same voice running under all of them. Each book takes something that really happened and stands close enough to watch ordinary people inside it: a fire declared out on New Year\u2019s morning that was still alive in the roots, in the hills above Los Angeles; a town on Maui burning while the people who got out of it stood in the sea for nine hours; an earthquake that took a thousand-year-old city of mud and more than thirty thousand people in about twelve seconds.\n\nAnd in the gaps between the chapters, the thing it happened on speaks. Fire, then water, then the earth itself \u2014 patient, unhurried, and talking to someone.\n\nThe title is the argument. We say the earth is angry, or cruel, or that it is punishing us, because something that kills on that scale ought to have meant it. It did not mean it. It has been doing this since long before there was anyone to be sorry to, and it will go on doing it, and it owes nobody an account of itself. What is left, once the apology is taken away, is the people: what they build, who they go back for, and what they say to each other in the dark."
  },

  /* The Mother Tongue (2026-12-21, ChewZ's name; it is also the title of
     No. 129's third part). Mahnaz's story: one family in one fourth-floor
     Tehran flat, one continuous story, read in order. Split out of Hungry
     Ghosts. Books for adult readers. 130 joined it on 2026-12-22.
     The copy never counts the books, so it holds when a new one joins.
     Canon: claude/the-mother-tongue-series-canon.md in the project. */
  {
    title: "The Mother Tongue \u00b7 \u0632\u0628\u0627\u0646 \u0645\u0627\u062f\u0631\u06cc",
    label: "",
    books: [126, 129, 130],
    synopsis: "Every family speaks two languages. The first is the one it teaches. The second uses the same words, is never named aloud, and is learned by ear from whoever keeps the house. In a fourth-floor flat in Tehran, Mahn\u0101z has spoken it for thirty-three years: to a husband, to a son, and at last to the woman her son brings home. She never gives an order. She decides what each of them will want, and waits for them to want it. Read in order. For adult readers."
  }
];
