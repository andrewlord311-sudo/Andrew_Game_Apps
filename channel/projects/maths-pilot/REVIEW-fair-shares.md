# Fair Shares: review, 22 Dec 2026. FAIL

Every stage of stops 8, 18 and 29 played in WebKit and Chrome: right, slip and mend, four slips and the reveal. No freezes or errors. Pictures match the numbers. All eight faults from round 1 are gone.

To fix, worst first:
1. Serious. The ghost hand spoils right answers and points at wrong ones.
   - Stop 8 stage 1: with one rightly left over (7 between 2), it points at the tin. Dealing that one is wrong.
   - Stop 8 stage 2: with the double already right, it taps the tin, then the bell. That makes one too many.
   - Stop 18 stage 3: with the rows right, it taps the first hole of row 1, which empties the row.
   - Stop 18 stage 1: it points at the middle card, right only a third of the time.
   - Stop 18 stage 2: after one biscuit it points at "+1 plate", whatever size was asked for.
   - Stop 8 and stop 18 stage 3: part way through, it goes on to the bell.
2. Serious. 568x320, stop 18 stage 1: the bell covers the middle of the bottom plate card, so tapping there rings the bell. The mute button also covers a corner of the top card.
3. Medium. Habit: tapping the tin until it is empty, then ringing, always wins at stop 8 stage 3, and for totals up to 10 at stop 18 stage 1 (54% of that stage's rounds).
4. Medium. 320x568, stop 29 stages 1, 4 and 5: with 12 rows, the running totals beside the tray overlap and can't be read. In stage 5 (12 × 10) the right-hand ones also run off the screen. Stage 5 overlaps at 568x320 and 390x844 too.
5. Minor. Low screens (844x390, 568x320): the "Double 5" and "How many each?" buttons are 40px high.

Not checked: sound and voice, a real iPad, reduced motion, keyboard, feeding Snick the last biscuit.

## Fixes, 22 Dec 2026 (checked by script, WebKit and Chrome)
1. FIXED. The hand never points at a wrong number or at one biscuit too many, and goes to the bell only when finished. Part way, it points at the order card.
2. FIXED. Number tiles sit side by side on low screens; bell and mute clear at 568x320.
3. FIXED. Every sharing question now needs "how many each?" (three number tiles). questions.js unchanged.
4. FIXED. Where rows are too close, only the newest running total shows, large; it goes above the tray if there is no room beside it.
5. FIXED. Both buttons are 52px or more.
Seen, not changed: stop 29 number pad at 390x844, the bell's box overlaps the "8" and rub-out keys by a few px.
