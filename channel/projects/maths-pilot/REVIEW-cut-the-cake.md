# Review: Cut the Cake (stops 19 and 30): FAIL; fixes made 23 Dec, not yet re-reviewed

Checked 23 Dec 2026 by a fresh reviewer. Fixes by the builder, 23 Dec, are marked below.

## Wrong now, worst first
1. FIXED. **Equal pieces are shown as unequal** (19 stage 3, 12 of the 40 "same" questions). After an answer the first piece is snipped into squares and fitted into the second. On the 1.6 cake a long strip gives 26 squares and an upright strip 24, so 2 squares hang over (or 2 gaps are left) while Melody says they are the same. See: slice against upright strip. `cells()` rounds 12.8 columns to 13.
2. FIXED. **Pieces cannot be picked by tapping their middle** (30 stage 1, thirds cut top to bottom). A peg within 30 px takes the tap. Tall cake: 568x320, 320x568, 390x844. Square cake: 568x320 (seen once at 320x568 too). On the tall cake only 14-21% of an outer third works on the two smallest screens. Its quarters at 568x320: 32%.
3. FIXED. **Ribbon slip hides the number** (30 stage 1, upright screens such as 390x844). The folded strip covers "10 cm", leaving "0 cm".
4. FIXED (covering ribbon too). **Ribbon help does nothing.** After two slips the picture is unchanged: `help()` passes `folds: 0`, which counts as "none". The reveal starts blank for the same reason.
5. FIXED. **Ghost hand breaks the rule.**
   - Halves: peg, peg, bell. Copying it wins the first question of 19 stage 1 (and stage 2 when that opens with a halves question).
   - Ribbon: it taps the middle whatever the fraction, then "+", so it points at a wrong place.
   - Sets: once plate 1 is correctly picked, it points at plate 1 again; copying it un-picks the plate.
   - Compare and "write it": no hand at all at the start of the stage, though the action is new.
6. FIXED by manager 23 Dec in questions.js (one favourite cut now wins 50%). **Habit wins.** The same upright-and-across cross wins 86% of the new questions in 19 stage 2 (57% of whole rounds). One string down the middle wins all of 19 stage 1, whose four questions share that answer.
7. FIXED. **320x568, "a new way" questions**: the card sits under the top buttons, covering friends' faces and the end of "quarters". With 40 cherries the tin also overlaps the bell (6 px) and Snick.

## Small
- NOT FIXED (questions.js). A few odd cuts that are not quite equal are accepted: thirds of 33.7/32.6/33.7%, quarters of 26.2/23.8% (21 found in 26,008 layouts).

## Sound
- 36,000 questions worked out separately: no wrong answers, none outside its level.
- All 9 stages in WebKit by real taps and drags: right, slip, mend, four slips, reveal, no errors or freezes. Chrome: three questions a stage, with a slip and mend. Touch taps at 390x844. check_page.mjs clean.
- Turning the tablet part-way keeps the cuts; a double tap on the bell counts once.

## Not checked
A real iPad, the spoken clips by ear, keyboard-only play, reduced motion.

## Changes, 23 Dec
- 19 stage 3: each piece now sits in place on a pale picture of the whole cake (both the same size, to scale); no dashed boxes.
- 30 stage 1: after a slip on a cake, the child's cake comes back as they left it, with a small finished target beside or under it. Mending is lifting and re-stretching strings, or picking pieces. Any slip there gets the target. After a wrong cut the hand points first at "lift the string".
