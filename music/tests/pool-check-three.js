// Nugget Check Three — after Nuggets 11 to 15.
// Pool: 10 slots, 38 variants (slots 7 and 9 have 3 variants — the other
// slots have 4). Cumulative rule: 6 new / 4 cumulative, round-robin across
// the earlier blocks (block 1, block 2, block 1, block 2).
// Claude's lessons applied (see ~/workspace/melody-barnaby/claude-lessons.md):
// clefs via the engine's stave() (never STAVE.svg directly); no "same"/"different"
// for octave-apart notes (Middle C is tested by finding it, not by comparing);
// low/high differences are wide where they occur (none in this test are close);
// mascots aligned by tops and grown-ups note on the start screen only are in
// the page, not the pool. New engine bits used here: picSVG note values
// ("minim") and the listen "together" flag (notes played at once, like a chord).
window.POOL_CHECK_THREE = {
  id: "check-three",
  title: "Nugget Check Three",
  subtitle: "After Nuggets 11 to 15",
  nuggets: "11 to 15",
  slots: [
    {
      slot: 1, skill: "Find Middle C on the keyboard", nugget: 11, nuggetTitle: "Where Is Middle C?",
      variants: [
        { id: "1a", format: "keyboard", q: "Tap Middle C. It sits just to the left of the two black keys.", kb: { low: 60, high: 72 }, accept: [60] },
        { id: "1b", format: "keyboard", q: "Tap Middle C. It is the lower of the two Cs on this keyboard.", kb: { low: 60, high: 72 }, accept: [60] },
        { id: "1c", format: "keyboard", q: "Tap Middle C — not the glowing one! The glowing one is the next C up.", kb: { low: 60, high: 72 }, glow: 72, accept: [60] },
        { id: "1d", format: "keyboard", q: "Tap Middle C. It is where the two hands meet.", kb: { low: 60, high: 72 }, accept: [60] }
      ]
    },
    {
      slot: 2, skill: "Find Middle C on the stave", nugget: 11, nuggetTitle: "Where Is Middle C?",
      variants: [
        { id: "2a", format: "stave-pick", q: "Tap Middle C on the treble stave. It sits on a little line of its own, below the stave.", cards: [{ stave: { notes: [-2], clef: "treble" }, correct: true }, { stave: { notes: [0], clef: "treble" } }] },
        { id: "2b", format: "stave-pick", q: "Tap Middle C on the bass stave. It sits on a little line of its own, above the stave.", cards: [{ stave: { notes: [10], clef: "bass" }, correct: true }, { stave: { notes: [8], clef: "bass" } }] },
        { id: "2c", format: "stave-pick", q: "Tap the note that is Middle C.", cards: [{ stave: { notes: [-2], clef: "treble" }, correct: true }, { stave: { notes: [2], clef: "treble" } }] },
        { id: "2d", format: "stave-pick", q: "Tap the note that is Middle C.", cards: [{ stave: { notes: [10], clef: "bass" }, correct: true }, { stave: { notes: [6], clef: "bass" } }] }
      ]
    },
    {
      slot: 3, skill: "Step or skip?", nugget: 12, nuggetTitle: "Steps and Skips",
      variants: [
        { id: "3a", format: "listen", q: "Listen to the two notes. Is it a step or a skip?", notes: [60, 62], options: [{ t: "A step", correct: true }, { t: "A skip" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a step or a skip?", stave: { notes: [-2, -1], clef: "treble", hot: [1] }, options: [{ t: "A step", correct: true }, { t: "A skip" }] } },
        { id: "3b", format: "listen", q: "Listen to the two notes. Is it a step or a skip?", notes: [60, 64], options: [{ t: "A step" }, { t: "A skip", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a step or a skip?", stave: { notes: [-2, 0], clef: "treble", hot: [1] }, options: [{ t: "A step" }, { t: "A skip", correct: true }] } },
        { id: "3c", format: "listen", q: "Listen to the two notes. Is it a step or a skip?", notes: [67, 69], options: [{ t: "A step", correct: true }, { t: "A skip" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a step or a skip?", stave: { notes: [2, 3], clef: "treble", hot: [1] }, options: [{ t: "A step", correct: true }, { t: "A skip" }] } },
        { id: "3d", format: "listen", q: "Listen to the two notes. Is it a step or a skip?", notes: [64, 67], options: [{ t: "A step" }, { t: "A skip", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Is it a step or a skip?", stave: { notes: [0, 2], clef: "treble", hot: [1] }, options: [{ t: "A step" }, { t: "A skip", correct: true }] } }
      ]
    },
    {
      slot: 4, skill: "How long is this note?", nugget: 13, nuggetTitle: "How Long Is a Note?",
      variants: [
        { id: "4a", format: "mc", q: "How many beats does a crotchet last?", options: [{ t: "1", correct: true }, { t: "2" }, { t: "4" }] },
        { id: "4b", format: "mc", q: "Which note lasts two beats?", options: [{ pic: "minim", correct: true }, { pic: "crotchet" }, { pic: "semibreve" }] },
        { id: "4c", format: "mc", q: "How many beats does a semibreve last?", options: [{ t: "4", correct: true }, { t: "2" }, { t: "1" }] },
        { id: "4d", format: "mc", q: "A bar needs four beats. A minim lasts two beats. How many minims fill a bar?", options: [{ t: "2", correct: true }, { t: "1" }, { t: "4" }] }
      ]
    },
    {
      slot: 5, skill: "FACE — the treble spaces", nugget: 14, nuggetTitle: "The Spaces Spell FACE",
      variants: [
        { id: "5a", format: "stave-pick", q: "Tap the F. The spaces spell FACE — F is the lowest space.", cards: [{ stave: { notes: [1], clef: "treble" }, correct: true }, { stave: { notes: [5], clef: "treble" } }] },
        { id: "5b", format: "mc", q: "What word do the four spaces of the treble stave spell?", options: [{ t: "FACE", correct: true }, { t: "CAFE" }, { t: "FADE" }] },
        { id: "5c", format: "stave-pick", q: "Tap the F on the bass stave. The line between the two dots is F.", cards: [{ stave: { notes: [6], clef: "bass" }, correct: true }, { stave: { notes: [4], clef: "bass" } }] },
        { id: "5d", format: "stave-pick", q: "Tap the E. The spaces spell FACE — E is the top space.", cards: [{ stave: { notes: [7], clef: "treble" }, correct: true }, { stave: { notes: [3], clef: "treble" } }] }
      ]
    },
    {
      slot: 6, skill: "Melody or harmony?", nugget: 15, nuggetTitle: "Melody and Harmony",
      variants: [
        { id: "6a", format: "listen", q: "Listen. Are these notes together, or one by one?", notes: [60, 64], together: true, options: [{ t: "Together", correct: true }, { t: "One by one" }], fallback: { format: "mc", q: "Notes played at the same time make…", options: [{ t: "Harmony", correct: true }, { t: "Melody" }] } },
        { id: "6b", format: "listen", q: "Listen. Are these notes together, or one by one?", notes: [60, 64], options: [{ t: "Together" }, { t: "One by one", correct: true }], fallback: { format: "mc", q: "Notes played one after another make…", options: [{ t: "Melody", correct: true }, { t: "Harmony" }] } },
        { id: "6c", format: "listen", q: "Listen. Are these notes together, or one by one?", notes: [67, 72], together: true, options: [{ t: "Together", correct: true }, { t: "One by one" }], fallback: { format: "mc", q: "Notes played at the same time make…", options: [{ t: "Harmony", correct: true }, { t: "Melody" }] } },
        { id: "6d", format: "listen", q: "Listen. Are these notes together, or one by one?", notes: [65, 69], options: [{ t: "Together" }, { t: "One by one", correct: true }], fallback: { format: "mc", q: "Notes played one after another make…", options: [{ t: "Melody", correct: true }, { t: "Harmony" }] } }
      ]
    },
    {
      slot: 7, skill: "Cumulative: alphabet wrap", nugget: 3, nuggetTitle: "The Music Alphabet",
      cumulative: true,
      variants: [
        { id: "7a", ref: { from: "check-one", slot: 1, variant: "1c" } },
        { id: "7b", ref: { from: "check-one", slot: 2, variant: "2b" } },
        { id: "7c", ref: { from: "check-one", slot: 1, variant: "1b" } }
      ]
    },
    {
      slot: 8, skill: "Cumulative: find C or F", nugget: 8, nuggetTitle: "Finding C and F",
      cumulative: true,
      variants: [
        { id: "8a", ref: { from: "check-two", slot: 2, variant: "2a" } },
        { id: "8b", ref: { from: "check-two", slot: 2, variant: "2c" } },
        { id: "8c", ref: { from: "check-two", slot: 3, variant: "3a" } },
        { id: "8d", ref: { from: "check-two", slot: 3, variant: "3c" } }
      ]
    },
    {
      slot: 9, skill: "Cumulative: tap the beat", nugget: 5, nuggetTitle: "Feel the Beat",
      cumulative: true,
      variants: [
        { id: "9a", ref: { from: "check-one", slot: 7, variant: "7a" } },
        { id: "9b", ref: { from: "check-one", slot: 7, variant: "7b" } },
        { id: "9c", ref: { from: "check-one", slot: 7, variant: "7c" } }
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
