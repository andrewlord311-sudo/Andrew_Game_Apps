# Review: Catch of the Day (stop 34): FAIL; fixes made 23 Dec, not yet re-reviewed

Checked 23 Dec 2026 by a fresh reviewer. Fixes by the builder, 23 Dec, are marked below.

## Wrong now, worst first
1. FIXED. **"How many more" shows the wrong difference when there are half pictures** (stages 5 and 6; 44 of 101 such picture questions). Only whole extra pictures glow. With 6 crates against 5½, each worth 2, all are tied in pairs and nothing glows, though the answer is 1 (17 questions like this). With 1½ against ½, each worth 10, only a half crate glows (5), though the answer is 10. `paintPairs()` rounds halves up.
2. FIXED. **Half crates are drawn as big as, or bigger than, whole ones** in that same picture, so a half does not look like half.
3. FIXED. **The key covers part of a crate** in that picture: at 1024x768, "= 2" lies over the top of the right-hand column.
4. FIXED. **Charts too small at 320x568.** The chart gets about a quarter of the height. Fish in blocks are 7 px high and crates down to 4 px, so blocks are slivers and halves cannot be told apart. At 568x320 the crates are about 10 px.

## Small
- FIXED by manager 23 Dec. Dollop's card can say a decimal such as 1.5 (2 cards in the 30 picture charts of stage 6): beyond this level. It comes from `wrong()` in questions.js.
- NOT FIXED (it is the double-tap guard). Typing 11 with taps 200 ms apart gives 1: the second tap is dropped as a double tap.
- FIXED. 320x568, cards with a table chart: the question card's contents run 16 px too wide.
- FIXED. `HARBOUR_TEST.answerWrong()` can enter a right answer for half pictures ("0.5" is typed as 05). Tests only.

## Sound
- 24,000 questions worked out separately: no wrong answers, ties, totals over 50 or halves of 5.
- No simple habit wins over 33% (always agreeing with Dollop).
- The ghost hand sorts fish into their right columns; copying it won nothing.
- All 6 stages in WebKit by real taps and drags: right, slip, mend, four slips, reveal, no errors or freezes. Chrome: three questions a stage, with a slip and mend. Touch taps at 390x844. check_page.mjs clean.
- Turning the tablet, replaying the story and muting mid-question keep the answer.

## Not checked
A real iPad, the spoken clips by ear, keyboard-only play, reduced motion.

## Changes, 23 Dec
- Stages 1, 3, 5: the "hand and bars" box is gone; the hand floats over all the columns. Stages 2, 4 and the cards still have the box (not asked for).
- Stages 1, 3, 5, after a wrong pick: small cross on the picked column and a dashed line from its top across to the right one (order: the first column out of place).
- Stages 1, 3, 5, mending: the hand points at what to tap (straight away, then every 8 quiet seconds).
- Stage 2 "how many more": the picture on the question card is about 2.1 times bigger and the card taller (not on short sideways screens, e.g. 568x320). Stages 1, 3, 4, 5 keep the small one.
- Known limit: on tallies, two totals in the same gate row (e.g. 11 and 13) stand equally high, so the dashed line shows no gap; the numbers do.
- Later the same day (manager): the false button is gone and the bigger picture and cross are now on every stage that asks for a column or 'how many more'.
