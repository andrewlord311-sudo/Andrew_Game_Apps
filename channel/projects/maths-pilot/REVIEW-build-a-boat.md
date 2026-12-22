# Build a Boat: build notes

Files: `maths/games/build-a-boat/` (index.html, game.js; questions.js unchanged), `maths/kit/snap.js` (new engine, also meant for Turn and Go).

**Done:** stops 2, 15, 32, all stages; drag, tap to turn, keyboard (Enter picks up, arrows, R turns); water in the shape of the gap; snail and flags; mirror fold; prints; numbered counting; sorting; story, cover, finish with the spare piece as the flag.

**Tested:** by script in WebKit and Chrome; check_page.mjs clean; every stop-2 bench fits at seven sizes; screenshots at 1024x768, 390x844, 568x320.

**Weak or to watch**
- Stop 32 prints: choosing at random wins about 44% (several solids make a square or rectangle print; comes from questions.js).
- On choosing questions the ghost hand taps the order card, not an answer.
- A short sideways phone shows a two-square piece slightly smaller on the bench than in the hole.
- With sound off, stop 15 needs the child (or a grown-up) to read the word on the card.
- Not tried on a real iPad or with a real child.
