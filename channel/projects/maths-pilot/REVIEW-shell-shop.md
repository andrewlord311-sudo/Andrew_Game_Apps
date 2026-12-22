# Shell Shop (stops 17 and 28): independent check, 22 Dec 2026

**FAIL.** Game: `maths/games/shell-shop/`. Line numbers move; search for the function named.

## Wrong now, worst first
1. **50p, 10p and 2p tip out as a whole £1.** Stop 17 stage 3, "which has more", pence against £1. `unitOf` returns 100, so `group(50, 50, 0)` asks for half a seat and one £1 coin is drawn. After a slip both rows show one £1: the picture says 50p = £1. See it: 50p v £1, choose 50p, ring.
2. **The ghost hand wins the question.** Stop 28: `ghost()` points at the smallest coin whenever the total is short, then stops when it is right. Tapping only where it points, then ringing, won £3, 10p change and "another way" in real play. It should show one first step, then only where to begin.
3. **The hand never goes to the bell** when an answer is right (`ghost()` returns nothing when paying, and the sign when choosing).
4. **320x568, stop 28 stages 3 and 4 in pounds:** the two-row purse squeezes the seats to under 5 px and they go behind the sign (17 px) and the coin piles. What was paid, or is missing, can't be seen.
5. **Less money can look like more.** "Which has more" scales each side's seats separately (`drawTens` per coin), so £10's tray is drawn bigger than all of £50's. See £50 v £10 after ringing, any size.
6. **Coin sizes untrue on the sign.** "Another way" draws the used coins with `fit`, so 50p, 20p, 5p and 2p are all one size; the same coins below are in true proportion. In the purse a £5 note is also narrower than a £2 coin.
7. Small: when choosing, the hand taps the price sign, never a coin, even as the stage starts. Seats are 7 to 8 px on the smallest phones for big pence sums.

## Checked and fine
- All 10 stages by real taps and drags: right, slip and mend, four slips and the reveal, next question. WebKit 1024x768, 390x844, 568x320; Chrome 768x1024. No freezes or errors.
- Layout of 13 hard questions, asked and after a slip, at all five sizes in both browsers.
- 15,000 rounds: every answer right, slips wrong, no repeats in a round. Best thoughtless habit 56% with two choices (stop 17 stage 2: "the bigger coin"; stage 3: "the smaller"), slightly over the 50% limit. Choosing the bigger number is the skill itself.
- Change is correct. Coin shapes are true; sizes are too, except on the sign. Turning, double tap, story replay during a mend and sound off all work.

## Not checked
A real touch screen; sound by ear; the hand after two slips.
