# Lighthouse Clock (stops 21 and 31): independent check, 22 Dec 2026

**FAIL, on one fault (number 1); the rest are small.** Game: `maths/games/lighthouse-clock/`.

## Wrong now, worst first
1. FIXED by manager 22 Dec (picture shrinks to make room; seen at 1024x768, not seen at 568x320). **Slip note covers the clocks.** Stop 31 stage 4, "55 is less than 60": the note lies over the top of both clock pictures, hiding the 12 and the gap that makes 55 different from 60. Every size. See `why()`, kind `compare`.
2. FIXED by manager 22 Dec, measured. **568x320, stop 21 stage 2:** the bell covers 10 px of the fourth picture (`layoutOrder` leaves no room for the bell; `layoutChoices` does).
3. FIXED by manager 22 Dec (words a quarter bigger on low screens). **568x320, stop 31 stage 4:** "less than", "equals", "more than" are about 11 px high.
4. FIXED by manager 22 Dec, seen at three sizes. Small: the day-name slip note covers the lower part of the three day boxes (`why()`, kind `day`).

## Checked and fine
- All 11 stages by real taps and drags: right, slip and mend, four slips and the reveal, next question. WebKit 1024x768, 390x844, 320x568; Chrome 1024x768. No freezes or errors.
- Hands exact at 150 five-minute steps, the hour hand moving between numbers; the ferry's small clock exact for all 144 times.
- Layout of 11 hard questions, asked and after a slip, at all five sizes in both browsers.
- 16,500 rounds: every answer right, slips wrong. Habits: day after or day before 50% (two real choices); always "more than" about 46 to 48% on comparing; all others under 45%.
- The ghost hand follows the rule: one true step as ordering starts, then only where to begin. Copying it never won.
- Turning, double tap, story replay during a mend and sound off all work.

## Not checked
A real touch screen; sound by ear; children reading the day names.
