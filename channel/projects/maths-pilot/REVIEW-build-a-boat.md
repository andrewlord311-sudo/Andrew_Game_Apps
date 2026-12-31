# Build a Boat: independent check, 23 Dec 2026

**FAIL.** Files: `maths/games/build-a-boat/` (game.js, questions.js), `maths/kit/snap.js`.

## Wrong now, worst first
1. FIXED by manager 23 Dec (flat faces only: cylinder leaves a circle; questions, picture and check all agree). **Prints teach something false (32:3).** The game's own picture shows a pressed cylinder leaving a circle *and* a rectangle, yet "rectangle" for a cylinder, and "cylinder" for a rectangle print, are marked wrong. A cube and a square pyramid are marked right for a clearly oblong print, then the picture shows them leaving a square. See: `?stop=32&stage=3`, cylinder, choose rectangle. (`PRINTS` in questions.js disagrees with `P.print` in props.js.)
2. FIXED 23 Dec (first question of a stage: one piece towards the hole once, no place or turns; then it hovers over the bench, early bell too; place shown only while mending). **The ghost hand gives the answer (2:1 to 2:5).** It shows the exact piece, turns and place at every step, on every question. Copying it won 60 of 60 questions, 42 of them after a stage's first. Ringing the empty bell calls it at once. (`ghost()` in `fit()`.)
3. **Habits that win too often** (limit 45%; 20,000 questions each)
   - FIXED by manager 23 Dec: 32:3: always "rectangle" and "square pyramid": 75%. Square and square pyramid: 63%.
   - FIXED by manager 23 Dec: 15:1 always the square: 50%. 15:2 always the cube: 50%.
   - FIXED 23 Dec (2:1: a piece starts turned wrong, snaps from 0.8; by mouse 2/30 WebKit, 0/30 Chrome. The one two-square question cannot be turned wrong). 2:1: drop both pieces mid-hole, never turning: 28 of 30 by real mouse. Pieces start the right way up and snap from 1.6 squares away.
4. FIXED 23 Dec (small bench packs pieces as turned, repacks after a turn; 568x320 and four other sizes: nothing off or overlapping). **Pieces spill off the bench at 568x320.** 2:3: 5 of 40 questions, up to 34px, one reaching towards the bell; 2:2: 1 of 40, 10px. After turning, pieces can lie over each other (up to 44px).

## Sound
All 12 stages by real taps and drags in WebKit and Chrome: right, slip and mend, four slips and reveal, no freeze or error. Layout script at five sizes found nothing else covered, cut off or under 44px. Every stop 2 solution fills its hole exactly; polygons are convex; mirror answers and face, edge and corner counts are right.

## Not tested
Real iPad or finger, sound by ear, keyboard, reduced motion.

## Small changes, 23 Dec (game.js only)
- 15:1, 15:2: speaker on the word card; a small outline (turned, or another view) after a slip or 8 quiet seconds with sound off; the two-slip help now uses the same outline, not a copy of the right solid.
- 32:4: much bigger "what to count" picture with one face, edge or corner flashing; one also flashes on the big solid for 4.5 s. Steady with reduced motion.
