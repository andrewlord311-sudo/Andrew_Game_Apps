// Nugget Check Two — question pool (after Nuggets 6–10).
// 7 new slots + 3 cumulative slots drawn from Test 1's pool (slot 8 references
// Test 1 variants by id, so Test 1's pool stays the canonical source for its block).
// 10 slots. Variants per slot: 4, 4, 4, 4, 4, 4, 3, 3, 3, 3 = 36 variants.
// Keyboard range C4 (60) to F5 (77): the piano samples cover MIDI 55–79, so the
// lowest C in range is Middle C itself (60) — there is no lower C to tap. Slot 2
// and slot 3 therefore ask for "the lower C / the higher C" rather than the
// report's "low / middle / high C". Only one full group of three black keys sits
// in this range, so slot 1 variants 1b and 1d share the same answer set.
// Scope honesty: bar-full items count beats, not note values — note values are
// not taught until Nugget 13, so this test never asks "how many beats is a minim?".
window.POOL_CHECK_TWO = {
  id: "check-two",
  title: "Nugget Check Two",
  subtitle: "After Nuggets 6 to 10",
  nuggets: "6 to 10",
  slots: [
    {
      slot: 1, skill: "Black-key groups", nugget: 6, nuggetTitle: "Black-Key Groups",
      variants: [
        { id: "1a", format: "keyboard", q: "Tap a group of two black keys.", kb: { low: 60, high: 77 }, accept: [61, 63, 73, 75] },
        { id: "1b", format: "keyboard", q: "Tap a group of three black keys.", kb: { low: 60, high: 77 }, accept: [66, 68, 70] },
        { id: "1c", format: "keyboard", q: "Tap a group of two black keys, high up the piano.", kb: { low: 60, high: 77 }, accept: [73, 75] },
        { id: "1d", format: "keyboard", q: "Tap a group of three black keys, low down the piano.", kb: { low: 60, high: 77 }, accept: [66, 68, 70] }
      ]
    },
    {
      slot: 2, skill: "Find C", nugget: 8, nuggetTitle: "Finding C and F",
      variants: [
        { id: "2a", format: "keyboard", q: "Tap a C. It sits just below a group of two black keys.", kb: { low: 60, high: 77 }, accept: [60, 72] },
        { id: "2b", format: "keyboard", q: "Tap the lower C.", kb: { low: 60, high: 77 }, accept: [60] },
        { id: "2c", format: "keyboard", q: "Tap the higher C.", kb: { low: 60, high: 77 }, accept: [72] },
        { id: "2d", format: "keyboard", q: "Tap a different C from the one that is glowing.", kb: { low: 60, high: 77 }, glow: 60, accept: [72] }
      ]
    },
    {
      slot: 3, skill: "Find F", nugget: 8, nuggetTitle: "Finding C and F",
      variants: [
        { id: "3a", format: "keyboard", q: "Tap an F. It sits just below a group of three black keys.", kb: { low: 60, high: 77 }, accept: [65, 77] },
        { id: "3b", format: "keyboard", q: "Tap the lower F.", kb: { low: 60, high: 77 }, accept: [65] },
        { id: "3c", format: "keyboard", q: "Tap the higher F.", kb: { low: 60, high: 77 }, accept: [77] },
        { id: "3d", format: "keyboard", q: "Tap a different F from the one that is glowing.", kb: { low: 60, high: 77 }, glow: 77, accept: [65] }
      ]
    },
    {
      slot: 4, skill: "Octave: same note or different?", nugget: 9, nuggetTitle: "Octaves",
      variants: [
        { id: "4a", format: "listen", q: "Listen to the two notes. Are they the same note, or different?", notes: [60, 72], options: [{ t: "The same note", correct: true }, { t: "Different notes" }], fallback: { format: "stave-choice", q: "Look at the two notes. Are they the same note, or different?", stave: { notes: [-2, 5], clef: "treble", hot: [1] }, options: [{ t: "The same note", correct: true }, { t: "Different notes" }] } },
        { id: "4b", format: "listen", q: "Listen to the two notes. Are they the same note, or different?", notes: [77, 65], options: [{ t: "The same note", correct: true }, { t: "Different notes" }], fallback: { format: "stave-choice", q: "Look at the two notes. Are they the same note, or different?", stave: { notes: [8, 1], clef: "treble", hot: [1] }, options: [{ t: "The same note", correct: true }, { t: "Different notes" }] } },
        { id: "4c", format: "listen", q: "Listen to the two notes. Are they the same note, or different?", notes: [60, 62], options: [{ t: "The same note" }, { t: "Different notes", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Are they the same note, or different?", stave: { notes: [-2, -1], clef: "treble", hot: [1] }, options: [{ t: "The same note" }, { t: "Different notes", correct: true }] } },
        { id: "4d", format: "listen", q: "Listen to the two notes. Are they the same note, or different?", notes: [60, 67], options: [{ t: "The same note" }, { t: "Different notes", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Are they the same note, or different?", stave: { notes: [-2, 2], clef: "treble", hot: [1] }, options: [{ t: "The same note" }, { t: "Different notes", correct: true }] } }
      ]
    },
    {
      slot: 5, skill: "Is this bar full?", nugget: 10, nuggetTitle: "Bars and Four Beats",
      variants: [
        { id: "5a", format: "mc", q: "This bar needs four beats. Is it full?", dots: { filled: 4, total: 4 }, options: [{ t: "Yes — full", correct: true }, { t: "No — one beat missing" }, { t: "No — two beats missing" }] },
        { id: "5b", format: "mc", q: "This bar needs four beats. Is it full?", dots: { filled: 3, total: 4 }, options: [{ t: "Yes — full" }, { t: "No — one beat missing", correct: true }, { t: "No — two beats missing" }] },
        { id: "5c", format: "mc", q: "This bar needs four beats. Is it full?", dots: { filled: 2, total: 4 }, options: [{ t: "Yes — full" }, { t: "No — one beat missing" }, { t: "No — two beats missing", correct: true }] },
        { id: "5d", format: "tap-dot", q: "This bar needs four beats. Tap the missing beat.", dots: { filled: 3, total: 4, missing: 3 } }
      ]
    },
    {
      slot: 6, skill: "Which hand plays this?", nugget: 7, nuggetTitle: "Left, Right, Higher, Lower",
      variants: [
        { id: "6a", format: "listen", q: "Listen. Which hand plays this sound?", notes: [60], options: [{ t: "Left hand", correct: true }, { t: "Right hand" }], fallback: { format: "stave-choice", q: "Look at the note. Which hand plays a low note like this?", stave: { notes: [0], clef: "bass", hot: [0] }, options: [{ t: "Left hand", correct: true }, { t: "Right hand" }] } },
        { id: "6b", format: "listen", q: "Listen. Which hand plays this sound?", notes: [67], options: [{ t: "Left hand" }, { t: "Right hand", correct: true }], fallback: { format: "stave-choice", q: "Look at the note. Which hand plays a high note like this?", stave: { notes: [2], clef: "treble", hot: [0] }, options: [{ t: "Left hand" }, { t: "Right hand", correct: true }] } },
        { id: "6c", format: "listen", q: "Listen. Is this sound at the left end or the right end of the piano?", notes: [65], options: [{ t: "The left end", correct: true }, { t: "The right end" }], fallback: { format: "stave-choice", q: "Look at the note. Is a low note like this at the left end or the right end?", stave: { notes: [6], clef: "bass", hot: [0] }, options: [{ t: "The left end", correct: true }, { t: "The right end" }] } },
        { id: "6d", format: "listen", q: "Listen. Is this sound at the left end or the right end of the piano?", notes: [72], options: [{ t: "The left end" }, { t: "The right end", correct: true }], fallback: { format: "stave-choice", q: "Look at the note. Is a high note like this at the left end or the right end?", stave: { notes: [5], clef: "treble", hot: [0] }, options: [{ t: "The left end" }, { t: "The right end", correct: true }] } }
      ]
    },
    {
      slot: 7, skill: "The top number", nugget: 10, nuggetTitle: "Bars and Four Beats",
      variants: [
        { id: "7a", format: "mc", q: "The time signature says 4/4. What does the top number tell us?", options: [{ t: "How many beats are in each bar", correct: true }, { t: "How fast to play" }, { t: "How loud to play" }] },
        { id: "7b", format: "mc", q: "Each bar has four beats. What is the top number of the time signature?", options: [{ t: "4", correct: true }, { t: "3" }, { t: "2" }] },
        { id: "7c", format: "mc", q: "How many beats are in each bar?", dots: { filled: 4, total: 4 }, options: [{ t: "4", correct: true }, { t: "3" }, { t: "5" }] }
      ]
    },
    {
      slot: 8, skill: "Cumulative: alphabet wrap", nugget: 3, nuggetTitle: "The Music Alphabet",
      cumulative: true,
      variants: [
        { id: "8a", ref: { from: "check-one", slot: 1, variant: "1c" } },
        { id: "8b", ref: { from: "check-one", slot: 2, variant: "2b" } },
        { id: "8c", ref: { from: "check-one", slot: 1, variant: "1b" } }
      ]
    },
    {
      slot: 9, skill: "Cumulative: line or space?", nugget: 2, nuggetTitle: "Where Notes Live",
      cumulative: true,
      variants: [
        { id: "9a", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [2], clef: "treble", hot: [0] }, options: [{ t: "On a line", correct: true }, { t: "In a space" }] },
        { id: "9b", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [3], clef: "treble", hot: [0] }, options: [{ t: "On a line" }, { t: "In a space", correct: true }] },
        { id: "9c", format: "stave-choice", q: "Look at the note. Is it on a line or in a space?", stave: { notes: [6], clef: "bass", hot: [0] }, options: [{ t: "On a line", correct: true }, { t: "In a space" }] }
      ]
    },
    {
      slot: 10, skill: "Cumulative: higher, lower or same?", nugget: 4, nuggetTitle: "Higher, Lower or Same?",
      cumulative: true,
      variants: [
        { id: "10a", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same?", notes: [60, 64], options: [{ t: "Higher", correct: true }, { t: "Lower" }, { t: "The same" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same?", stave: { notes: [-2, 0], clef: "treble", hot: [1] }, options: [{ t: "Higher", correct: true }, { t: "Lower" }, { t: "The same" }] } },
        { id: "10b", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same?", notes: [64, 60], options: [{ t: "Higher" }, { t: "Lower", correct: true }, { t: "The same" }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same?", stave: { notes: [0, -2], clef: "treble", hot: [1] }, options: [{ t: "Higher" }, { t: "Lower", correct: true }, { t: "The same" }] } },
        { id: "10c", format: "listen", q: "Listen to the two notes. Is the second one higher, lower, or the same?", notes: [67, 67], options: [{ t: "Higher" }, { t: "Lower" }, { t: "The same", correct: true }], fallback: { format: "stave-choice", q: "Look at the two notes. Is the second one higher, lower, or the same?", stave: { notes: [2, 2], clef: "treble", hot: [1] }, options: [{ t: "Higher" }, { t: "Lower" }, { t: "The same", correct: true }] } }
      ]
    }
  ]
};
