// Nugget Check One — question pool (after Nuggets 1–5).
// Data only: the engine in test-engine.js draws one variant per slot per attempt.
// 10 slots. Variants per slot: 4, 4, 4, 4, 4, 4, 3, 4, 3, 3 = 37 variants.
// (Design target was 4 per slot / 40 per test; slots 7, 9 and 10 have 3 as authored
// in the research report — the engine draws one variant per slot regardless.)
// No note-naming on the stave anywhere in this test: that is not taught until Nugget 11.
// MIDI: Middle C = 60. Samples cover MIDI 55–79 (music/christmas/piano/<midi>.mp3).
window.POOL_CHECK_ONE = {
  id: "check-one",
  title: "Nugget Check One",
  subtitle: "After Nuggets 1 to 5",
  nuggets: "1 to 5",
  slots: [
    {
      slot: 1, skill: "Alphabet up", nugget: 3, nuggetTitle: "The Music Alphabet",
      variants: [
        { id: "1a", format: "keyboard", q: "The letter is C. Tap the next letter up.", kb: { low: 60, high: 72 }, answerLetter: "D" },
        { id: "1b", format: "keyboard", q: "The letter is F. Tap the next letter up.", kb: { low: 60, high: 72 }, answerLetter: "G" },
        { id: "1c", format: "keyboard", q: "The letter is G. Tap the next letter up. Remember — there is no H!", kb: { low: 60, high: 72 }, answerLetter: "A" },
        { id: "1d", format: "keyboard", q: "The letter is E. Tap the next letter up.", kb: { low: 60, high: 72 }, answerLetter: "F" }
      ]
    },
    {
      slot: 2, skill: "Alphabet down", nugget: 3, nuggetTitle: "The Music Alphabet",
      variants: [
        { id: "2a", format: "keyboard", q: "The letter is D. Tap the next letter down.", kb: { low: 60, high: 72 }, answerLetter: "C" },
        { id: "2b", format: "keyboard", q: "The letter is A. Tap the next letter down. Remember — after A going down comes G!", kb: { low: 60, high: 72 }, answerLetter: "G" },
        { id: "2c", format: "keyboard", q: "The letter is G. Tap the next letter down.", kb: { low: 60, high: 72 }, answerLetter: "F" },
        { id: "2d", format: "keyboard", q: "The letter is B. Tap the next letter down.", kb: { low: 60, high: 72 }, answerLetter: "A" }
      ]
    },
    {
      slot: 3, skill: "Line or space?", nugget: 2, nuggetTitle: "Where Notes Live",
      variants: [
        { id: "3a", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [0], clef: "treble", hot: [0] }, options: [{ t: "On a line", correct: true }, { t: "In a space" }] },
        { id: "3b", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [1], clef: "treble", hot: [0] }, options: [{ t: "On a line" }, { t: "In a space", correct: true }] },
        { id: "3c", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [4], clef: "treble", hot: [0] }, options: [{ t: "On a line", correct: true }, { t: "In a space" }] },
        { id: "3d", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [5], clef: "treble", hot: [0] }, options: [{ t: "On a line" }, { t: "In a space", correct: true }] }
      ]
    },
    {
      slot: 4, skill: "Stave parts", nugget: 1, nuggetTitle: "Some Musical Names",
      variants: [
        { id: "4a", format: "mc", q: "How many lines does a stave have?", options: [{ t: "5", correct: true }, { t: "4" }, { t: "6" }] },
        { id: "4b", format: "mc", q: "How many spaces does a stave have?", options: [{ t: "4", correct: true }, { t: "3" }, { t: "5" }] },
        { id: "4c", format: "mc", q: "Which picture is the treble clef?", options: [{ pic: "treble-clef", correct: true }, { pic: "note" }, { pic: "barline" }] },
        { id: "4d", format: "mc", q: "Which picture is a note?", options: [{ pic: "note", correct: true }, { pic: "treble-clef" }, { pic: "barline" }] }
      ]
    },
    {
      slot: 5, skill: "Higher, lower or same?", nugget: 4, nuggetTitle: "Higher, Lower or Same?",
      variants: [
        { id: "5a", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same?", notes: [64, 67], options: [{ t: "Higher", correct: true }, { t: "Lower" }, { t: "The same" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same?", stave: { notes: [0, 2], clef: "treble", hot: [1] }, options: [{ t: "Higher", correct: true }, { t: "Lower" }, { t: "The same" }] } },
        { id: "5b", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same?", notes: [67, 64], options: [{ t: "Higher" }, { t: "Lower", correct: true }, { t: "The same" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same?", stave: { notes: [2, 0], clef: "treble", hot: [1] }, options: [{ t: "Higher" }, { t: "Lower", correct: true }, { t: "The same" }] } },
        { id: "5c", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same?", notes: [64, 64], options: [{ t: "Higher" }, { t: "Lower" }, { t: "The same", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same?", stave: { notes: [0, 0], clef: "treble", hot: [1] }, options: [{ t: "Higher" }, { t: "Lower" }, { t: "The same", correct: true }] } },
        { id: "5d", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same? This one is a tiny step up.", notes: [60, 62], options: [{ t: "Higher", correct: true }, { t: "Lower" }, { t: "The same" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same? This one is a tiny step up.", stave: { notes: [-2, -1], clef: "treble", hot: [1] }, options: [{ t: "Higher", correct: true }, { t: "Lower" }, { t: "The same" }] } }
      ]
    },
    {
      slot: 6, skill: "Steady or wobbly?", nugget: 5, nuggetTitle: "Feel the Beat",
      variants: [
        { id: "6a", format: "beat", q: "Listen to the beat. Is it steady or wobbly?", pattern: "even", tempo: 100, options: [{ t: "Steady", correct: true }, { t: "Wobbly" }], fallback: { format: "mc", q: "Which row of dots is steady? Tap the steady row.", options: [{ pic: "dots-even", correct: true }, { pic: "dots-uneven" }] } },
        { id: "6b", format: "beat", q: "Listen to the beat. Is it steady or wobbly?", pattern: "uneven", tempo: 100, options: [{ t: "Steady" }, { t: "Wobbly", correct: true }], fallback: { format: "mc", q: "Which row of dots is steady? Tap the steady row.", options: [{ pic: "dots-even", correct: true }, { pic: "dots-uneven" }] } },
        { id: "6c", format: "beat", q: "Listen to the beat. Is it steady or wobbly? This one is fast!", pattern: "even", tempo: 140, options: [{ t: "Steady", correct: true }, { t: "Wobbly" }], fallback: { format: "mc", q: "Which row of dots is steady? Tap the steady row.", options: [{ pic: "dots-even", correct: true }, { pic: "dots-uneven" }] } },
        { id: "6d", format: "beat", q: "Listen to the beat. Is it steady or wobbly? This one is slow.", pattern: "even", tempo: 70, options: [{ t: "Steady", correct: true }, { t: "Wobbly" }], fallback: { format: "mc", q: "Which row of dots is steady? Tap the steady row.", options: [{ pic: "dots-even", correct: true }, { pic: "dots-uneven" }] } }
      ]
    },
    {
      slot: 7, skill: "Tap the beat", nugget: 5, nuggetTitle: "Feel the Beat",
      variants: [
        { id: "7a", format: "tap-beat", q: "Tap along to the beat — 1, 2, 3, 4.", tempo: 100, beats: 4 },
        { id: "7b", format: "tap-beat", q: "Tap along to the beat — 1, 2, 3, 4. This one is slower.", tempo: 80, beats: 4 },
        { id: "7c", format: "tap-beat", q: "Tap along to the beat — 1, 2, 3, 4. This one is quicker!", tempo: 120, beats: 4 }
      ]
    },
    {
      slot: 8, skill: "Treble or bass?", nugget: 1, nuggetTitle: "Some Musical Names",
      variants: [
        { id: "8a", format: "mc", q: "Which clef is for the higher notes?", options: [{ t: "Treble clef", correct: true }, { t: "Bass clef" }, { t: "A note" }] },
        { id: "8b", format: "mc", q: "Which clef is for the lower notes?", options: [{ t: "Bass clef", correct: true }, { t: "Treble clef" }, { t: "A note" }] },
        { id: "8c", format: "mc", q: "Tap the treble clef.", options: [{ pic: "treble-clef", correct: true }, { pic: "bass-clef" }] },
        { id: "8d", format: "mc", q: "Tap the bass clef.", options: [{ pic: "bass-clef", correct: true }, { pic: "treble-clef" }] }
      ]
    },
    {
      slot: 9, skill: "The little line", nugget: 1, nuggetTitle: "Some Musical Names",
      variants: [
        { id: "9a", format: "stave-pick", q: "Tap the note that sits on a little line of its own, below the stave.", cards: [{ stave: { notes: [-2], clef: "treble" }, correct: true }, { stave: { notes: [0], clef: "treble" } }] },
        { id: "9b", format: "stave-pick", q: "Tap the note that sits on a little line of its own, above the stave.", cards: [{ stave: { notes: [10], clef: "bass" }, correct: true }, { stave: { notes: [6], clef: "bass" } }] },
        { id: "9c", format: "stave-pick", q: "Two notes are shown. Tap the one on a little line of its own.", cards: [{ stave: { notes: [-2], clef: "treble" }, correct: true }, { stave: { notes: [2], clef: "treble" } }] }
      ]
    },
    {
      slot: 10, skill: "Matching pairs: the alphabet", nugget: 3, nuggetTitle: "The Music Alphabet",
      variants: [
        { id: "10a", format: "matching", q: "Match each letter to the next letter up.", pairs: [["C", "D"], ["E", "F"], ["G", "A"]] },
        { id: "10b", format: "matching", q: "Match each letter to the next letter up.", pairs: [["A", "B"], ["B", "C"], ["D", "E"]] },
        { id: "10c", format: "matching", q: "Match each letter to the next letter down.", pairs: [["D", "C"], ["F", "E"], ["G", "F"]] }
      ]
    }
  ]
};
