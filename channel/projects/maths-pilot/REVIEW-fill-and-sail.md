# Fill and Sail: fresh check, 22 Dec 2026. FAIL (layout and hand; play and sums are right)

To fix, worst first:
1. **568x320: the sum covers full boats.** With six or more tens, the sum lies over the second row (98 - 79, stop 27 stage 4: 2 of 9 boats have the sum over their middle; 19 + 80 and 49 + 49 the same). The child cannot count them, and a tap there reads the sum out instead of moving the boat. The ghost hand can point there too.
   - FIXED, checked 23 Dec (WebKit and Chrome, 568x320): sum over 0% of any boat.
2. **568x320: the sign covers the sum** on long sums (59cm + 38cm, stop 27 stage 2). Only "59cm" shows once the wheels appear.
   - FIXED, checked 23 Dec: 59cm + 38cm sum sits clear above the sign.
3. **Three numbers (stop 26 stage 6): Bobs to count are tiny.** Width of one Bob: 21px at 768x1024, 17px at 568x320, 22px at 320x568, 27px at 390x844, 37px at 1024x768. The two pontoons at 768x1024 are 142px each beside empty sea.
   - FIXED, checked 23 Dec: smallest Bob 26px (320x568), 28px (568x320), 33px (768x1024).
4. **Ghost hand points at "Ones up" when the ones wheel is already right.** For an answer of 0 (3 - 3, stop 13 stage 5) it points at Ones up, then the bell: copying it changes a right 0 to a wrong 1. For 14 + 6 or 40 + 30 it also points at Ones up, though the ones should stay 0. In `ghost()`: `[turns[4], bell]`.
   - FIXED, checked 23 Dec: 3-3 hand to bell only; 14+6 and 40+30 to Tens up.
5. **Tens wheel shows "10".** 92 + 8 set as 9 tens 10 ones: the mend shows 0 | 10 | 0, never 1 | 0 | 0 (`exchange()`).
   - FIXED, checked 23 Dec: 92+8 sign goes 0|9|10, 1|0|10, 1|0|0.
6. **Number labels cover the Bobs' faces** after a slip or with help, all sizes, worst on 1024x768 and 390x844.
   - FIXED, checked 23 Dec: no Bob face covered at seven sizes.
7. **Money take-away draws two purses** (99p - 89p shows 99p and also a faded 89p), so nothing is seen leaving the 99p.
   - FIXED, checked 23 Dec: one purse, the coins spent are faded. (The coins left solid show the answer.)
8. Small: the money and length card runs a few px off the bottom at 568x320.
   - FIXED, checked 23 Dec: card ends at 317 of 320.

Checked: all 17 stages, WebKit by taps and Chrome by drags: two right answers, four slips with three mends, the reveal. No freezes or errors; longest slip 17 s, reveal 8 s. Boats and Bobs matched the numbers at start, end and after slips. 102,000 generated questions: none wrong or outside 0 to 100. Always giving one number wins 25% at most (20, stop 13 stage 4). Fast double taps, turning the tablet and muting are fine.
Not checked: real iPad, how the voice sounds, keyboard-only play, layouts in Chrome beyond check_page.
