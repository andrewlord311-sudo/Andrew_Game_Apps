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

## Fixes, 23 Dec 2026 (checked by script, WebKit and Chrome)
1. **Fixed.** Pence against £1 is in pennies: £1 is ten full trays of ten, the other side the same ten trays part filled.
2. **Fixed.** Paying: one true coin on the stage's first question only (never the whole answer), then the hand only hovers over the purse.
3. **Fixed.** A right first answer: the hand goes to the bell. Later questions: no bell.
4. **Fixed.** 320x568 in pounds: smaller sign and purse; seats 10px or more, nothing behind sign or coins.
5. **Fixed.** Both sides of "which has more" use one seat size.
6. **Fixed.** Sign coins in true proportion; notes wider than any coin (coins are drawn 80% where notes are in the purse).
7. **Fixed.** When choosing, the hand hovers over the coins without tapping. Smallest seats on 320x568 now 8px.

All ten stages replayed (no errors), check_page clean. Not checked: real touch screen, sound by ear.

## Seven small changes, 23 Dec 2026 (Shell Shop: 1-3)
1. "Another way" (28:4): a hand-drawn line through the used coins, then an empty "?" coin.
2. Big pence sums (five trays or more) once pennies are in: each full ten is one tray marked "10"; only unfinished trays show large seats.
3. Pounds on a narrow phone: the counter is two rows of three, like the purse, so notes are wide.
