# Review: Catch of the Day (stop 34): FAIL

Checked 23 Dec 2026 by a fresh reviewer. Nothing fixed.

## Wrong now, worst first
1. **"How many more" shows the wrong difference when there are half pictures** (stages 5 and 6; 44 of 101 such picture questions). Only whole extra pictures glow. With 6 crates against 5½, each worth 2, all are tied in pairs and nothing glows, though the answer is 1 (17 questions like this). With 1½ against ½, each worth 10, only a half crate glows (5), though the answer is 10. `paintPairs()` rounds halves up.
2. **Half crates are drawn as big as, or bigger than, whole ones** in that same picture, so a half does not look like half.
3. **The key covers part of a crate** in that picture: at 1024x768, "= 2" lies over the top of the right-hand column.
4. **Charts too small at 320x568.** The chart gets about a quarter of the height. Fish in blocks are 7 px high and crates down to 4 px, so blocks are slivers and halves cannot be told apart. At 568x320 the crates are about 10 px.

## Small
- FIXED by manager 23 Dec. Dollop's card can say a decimal such as 1.5 (2 cards in the 30 picture charts of stage 6): beyond this level. It comes from `wrong()` in questions.js.
- Typing 11 with taps 200 ms apart gives 1: the second tap is dropped as a double tap.
- 320x568, cards with a table chart: the question card's contents run 16 px too wide.
- `HARBOUR_TEST.answerWrong()` can enter a right answer for half pictures ("0.5" is typed as 05). Tests only.

## Sound
- 24,000 questions worked out separately: no wrong answers, ties, totals over 50 or halves of 5.
- No simple habit wins over 33% (always agreeing with Dollop).
- The ghost hand sorts fish into their right columns; copying it won nothing.
- All 6 stages in WebKit by real taps and drags: right, slip, mend, four slips, reveal, no errors or freezes. Chrome: three questions a stage, with a slip and mend. Touch taps at 390x844. check_page.mjs clean.
- Turning the tablet, replaying the story and muting mid-question keep the answer.

## Not checked
A real iPad, the spoken clips by ear, keyboard-only play, reduced motion.
