// Nugget Check Four — after Nuggets 16 to 20.
// Pool: 10 slots, 38 variants (slots 6 and 8 have 3 variants — the other
// slots have 4). Cumulative rule: 5 new / 5 cumulative, round-robin across
// the earlier blocks (block 1, block 2, block 3, block 1, block 2).
// NOTE: Nuggets 19 (semitones, Sat 19 Dec 2026) and 20 (sharps/flats, Wed
// 23 Dec 2026) are NOT released yet. Slots 4 and 5 are written from the
// captions and channel/release-schedule.json — re-check them once Nuggets
// 19–20 are out, before this test is launched.
// ENHARMONIC TRAP (N20): never ask a black key's NAME with one right answer
// (C♯ is also D♭ — the Nuggets never teach enharmonic equivalence). Slot 5
// asks sharp-vs-flat, or asks for the black key above/below a white key —
// never "what is this black key called?".
// Claude's lessons applied (see ~/workspace/melody-barnaby/claude-lessons.md):
// clefs via the engine's stave(); no "same"/"different" for octave-apart
// notes; step/skip and semitone/tone pairs are close by design (the interval
// size IS the skill), not low-vs-high questions. New engine bits used here:
// picSVG note values ("quaver", "crotchet", "minim"), the listen "gap" flag
// (quavers are quick: two sounds in one beat) and the "together" flag.
window.POOL_CHECK_FOUR = {
  id: "check-four",
  title: "Nugget Check Four",
  subtitle: "After Nuggets 16 to 20",
  nuggets: "16 to 20",
  slots: [
    {
      slot: 1, skill: "Quavers — two sounds in one beat", nugget: 16, nuggetTitle: "Quavers",
      variants: [
        { id: "1a", format: "listen", q: "Listen. How many sounds are in this one beat?", notes: [64, 67], gap: 0.3, options: [{ t: "2", correct: true }, { t: "1" }, { t: "3" }], fallback: { format: "mc", q: "Two quavers fit in one beat. How many sounds is that?", options: [{ t: "2", correct: true }, { t: "1" }, { t: "3" }] } },
        { id: "1b", format: "listen", q: "Listen. Did you hear one sound or two sounds in one beat?", notes: [60, 64], gap: 0.3, options: [{ t: "Two — ti-ti!", correct: true }, { t: "One — ta" }], fallback: { format: "mc", q: "What do we call two quavers in one beat?", options: [{ t: "Ti-ti", correct: true }, { t: "Ta" }] } },
        { id: "1c", format: "mc", q: "Two quavers fit in one beat. How many beats do two quavers last?", options: [{ t: "1", correct: true }, { t: "2" }, { t: "4" }] },
        { id: "1d", format: "listen", q: "Listen. How many sounds are in this one beat?", notes: [72, 76], gap: 0.3, options: [{ t: "2", correct: true }, { t: "1" }, { t: "3" }], fallback: { format: "mc", q: "Tap the quavers.", options: [{ pic: "quaver", correct: true }, { pic: "crotchet" }, { pic: "minim" }] } }
      ]
    },
    {
      slot: 2, skill: "Finger numbers", nugget: 17, nuggetTitle: "Finger Numbers",
      variants: [
        { id: "2a", format: "keyboard", q: "Your thumb is on Middle C. Tap the note that finger 3 plays.", kb: { low: 60, high: 67 }, accept: [64] },
        { id: "2b", format: "keyboard", q: "Your thumb is on Middle C. Tap the note that finger 5 plays.", kb: { low: 60, high: 67 }, accept: [67] },
        { id: "2c", format: "keyboard", q: "Your thumb is on Middle C. Tap the note that finger 2 plays.", kb: { low: 60, high: 67 }, accept: [62] },
        { id: "2d", format: "listen", q: "Listen. Your thumb is on Middle C. Which finger plays this note?", notes: [64], options: [{ t: "3", correct: true }, { t: "1" }, { t: "5" }], fallback: { format: "keyboard", q: "Your thumb is on Middle C. Tap the note that finger 3 plays.", kb: { low: 60, high: 67 }, accept: [64] } }
      ]
    },
    {
      slot: 3, skill: "The C major chord", nugget: 18, nuggetTitle: "The C Major Chord",
      variants: [
        { id: "3a", format: "mc", q: "Which three notes make the C major chord?", options: [{ t: "C, E and G", correct: true }, { t: "C, D and E" }, { t: "D, F and A" }] },
        { id: "3b", format: "mc", q: "Which three fingers play the C major chord?", options: [{ t: "1, 3 and 5", correct: true }, { t: "1, 2 and 3" }, { t: "2, 3 and 4" }] },
        { id: "3c", format: "keyboard", q: "Put your thumb on Middle C. Tap the top note of the C major chord.", kb: { low: 60, high: 67 }, accept: [67] },
        { id: "3d", format: "listen", q: "Listen. Are these notes together, like a chord, or one by one?", notes: [60, 64, 67], together: true, options: [{ t: "Together", correct: true }, { t: "One by one" }], fallback: { format: "mc", q: "Three notes played at the same time make…", options: [{ t: "A chord", correct: true }, { t: "A melody" }] } }
      ]
    },
    {
      slot: 4, skill: "Semitone or tone?", nugget: 19, nuggetTitle: "Semitones and Tones",
      variants: [
        { id: "4a", format: "listen", q: "Listen to the two notes. Is it a semitone or a tone? Remember — E to F has no key between them.", notes: [64, 65], options: [{ t: "A semitone", correct: true }, { t: "A tone" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a semitone or a tone?", stave: { notes: [0, 1], clef: "treble", hot: [1] }, options: [{ t: "A semitone", correct: true }, { t: "A tone" }] } },
        { id: "4b", format: "listen", q: "Listen to the two notes. Is it a semitone or a tone?", notes: [60, 62], options: [{ t: "A semitone" }, { t: "A tone", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a semitone or a tone?", stave: { notes: [-2, -1], clef: "treble", hot: [1] }, options: [{ t: "A semitone" }, { t: "A tone", correct: true }] } },
        { id: "4c", format: "listen", q: "Listen to the two notes. Is it a semitone or a tone? Remember — B to C has no key between them.", notes: [71, 72], options: [{ t: "A semitone", correct: true }, { t: "A tone" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a semitone or a tone?", stave: { notes: [4, 5], clef: "treble", hot: [1] }, options: [{ t: "A semitone", correct: true }, { t: "A tone" }] } },
        { id: "4d", format: "listen", q: "Listen to the two notes. Is it a semitone or a tone?", notes: [67, 69], options: [{ t: "A semitone" }, { t: "A tone", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a semitone or a tone?", stave: { notes: [2, 3], clef: "treble", hot: [1] }, options: [{ t: "A semitone" }, { t: "A tone", correct: true }] } }
      ]
    },
    {
      slot: 5, skill: "Sharp or flat?", nugget: 20, nuggetTitle: "Sharps and Flats",
      variants: [
        { id: "5a", format: "mc", q: "One semitone higher is called a…", options: [{ t: "Sharp", correct: true }, { t: "Flat" }] },
        { id: "5b", format: "keyboard", q: "Tap the black key just above C.", kb: { low: 60, high: 72 }, accept: [61] },
        { id: "5c", format: "keyboard", q: "Tap the black key just below D.", kb: { low: 60, high: 72 }, accept: [61] },
        { id: "5d", format: "keyboard", q: "Tap a flat. A flat is one semitone lower than a white key.", kb: { low: 60, high: 72 }, accept: [61, 63, 66, 68, 70] }
      ]
    },
    {
      slot: 6, skill: "Cumulative: alphabet wrap", nugget: 3, nuggetTitle: "The Music Alphabet",
      cumulative: true,
      variants: [
        { id: "6a", ref: { from: "check-one", slot: 1, variant: "1c" } },
        { id: "6b", ref: { from: "check-one", slot: 2, variant: "2b" } },
        { id: "6c", ref: { from: "check-one", slot: 1, variant: "1b" } }
      ]
    },
    {
      slot: 7, skill: "Cumulative: find C or F", nugget: 8, nuggetTitle: "Finding C and F",
      cumulative: true,
      variants: [
        { id: "7a", ref: { from: "check-two", slot: 2, variant: "2a" } },
        { id: "7b", ref: { from: "check-two", slot: 2, variant: "2c" } },
        { id: "7c", ref: { from: "check-two", slot: 3, variant: "3a" } },
        { id: "7d", ref: { from: "check-two", slot: 3, variant: "3c" } }
      ]
    },
    {
      slot: 8, skill: "Cumulative: Middle C on the stave", nugget: 11, nuggetTitle: "Where Is Middle C?",
      cumulative: true,
      variants: [
        { id: "8a", ref: { from: "check-three", slot: 2, variant: "2a" } },
        { id: "8b", ref: { from: "check-three", slot: 2, variant: "2b" } },
        { id: "8c", ref: { from: "check-three", slot: 2, variant: "2c" } }
      ]
    },
    {
      slot: 9, skill: "Cumulative: line or space?", nugget: 2, nuggetTitle: "Where Notes Live",
      cumulative: true,
      variants: [
        { id: "9a", ref: { from: "check-one", slot: 3, variant: "3a" } },
        { id: "9b", ref: { from: "check-one", slot: 3, variant: "3b" } },
        { id: "9c", ref: { from: "check-one", slot: 3, variant: "3c" } },
        { id: "9d", ref: { from: "check-one", slot: 3, variant: "3d" } }
      ]
    },
    {
      slot: 10, skill: "Cumulative: is this bar full?", nugget: 10, nuggetTitle: "Bars and Four Beats",
      cumulative: true,
      variants: [
        { id: "10a", ref: { from: "check-two", slot: 5, variant: "5a" } },
        { id: "10b", ref: { from: "check-two", slot: 5, variant: "5b" } },
        { id: "10c", ref: { from: "check-two", slot: 5, variant: "5c" } },
        { id: "10d", ref: { from: "check-two", slot: 5, variant: "5d" } }
      ]
    }
  ]
};
