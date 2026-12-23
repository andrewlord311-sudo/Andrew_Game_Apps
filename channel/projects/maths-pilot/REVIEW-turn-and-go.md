# Turn and Go: independent check, 23 Dec 2026

**FAIL.** Files: `maths/games/turn-and-go/` (index.html, game.js, questions.js).

## Wrong now, worst first
1. FIXED 23 Dec (36px squares, one row of card places; 20:2 now 43px). **33:2 cannot be played at 320x568.** The 6 by 6 water shrinks to 14px squares (84px in all) under big empty card places, so boat, rocks and chest cannot be made out. Other stages there are small too: 33px (20:2), 40px (33:1). At 390x844 it is 56px and fine. (`layout()`, upright branch: `side` takes what is left.)
2. FIXED 23 Dec (one-card answer: the hand stays over the row of cards). **Copying the ghost hand wins one-card questions.** When a stage opens with "forwards 1", "backwards 1" or "quarter turn", the hand shows the only card needed, then points at the bell. Copied by script: won all three.
3. NOT A FAULT: allowed while mending (BUILDING.md now says so). **While mending, the hand points at the answer** (20:1 the right square, 33:3 the right number, and the next right card on routes). The same question then comes back, so it can be repeated from memory. BUILDING.md says it shows how to move, never what to answer.

## Sound
All 6 stages by real taps in WebKit and Chrome: right, slip and mend, four slips and reveal, no freeze or error. The boat ended on the correct square each time; turns, heading, red mitten (his right) and the left and right cards agree. All 240 routes can be solved in the cards allowed. Best thoughtless habit 30%. Turning the screen mid-row is safe. Nothing covered or cut off at five sizes.

## Not tested
Real iPad or finger, sound by ear, keyboard, reduced motion.

## Small changes, 23 Dec (game.js, index.html)
- 20:3 wrong turn: a faint boat stays at the starting heading; the sign's pie empties, then fills a quarter at a time as the boat turns correctly.
- 33 stage 2 and route questions in stage 3: next empty card place glows (steady with reduced motion); on a stage's first question the hand carries one true first card there, once. Stage 3's own questions (right angles) have no card places, so nothing changed for them.
