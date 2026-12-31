# All Aboard: fresh check, 22 Dec 2026. FAIL at 320x568 only (stops 11 and 22); the rest plays well

To fix, worst first:
1. **320x568: what the child loaded shrinks to specks.** Two ways (stop 22 stage 3), in ordinary play: after "Keep it" on 59, the 4 boats and 19 dinghies are a few px wide and cannot be counted or tapped. The same after a slip on 99 (stop 11 stage 3) or 78 (stop 22 stage 2), when the flag unrolls: dinghies are 12px and the count numbers are unreadable. The opened flag or the two boxes take the sea's height. At 390x844 it is small but readable.
   - FIXED, checked 23 Dec (WebKit and Chrome): dinghies at least 28px, unrolled flag dinghies 24px, nothing off screen, after Keep it and after slips on 99 and 78.
2. **568x320: the unrolled flag is partly hidden** behind the boat and dinghy buttons (99: 36% of a button overlaps it), covering the row of ones it is there to explain.
   - FIXED, checked 23 Dec at 568x320: no button overlaps the unrolled flag.
3. **Seats are small to tap out on phones** with two boats (stop 5 stage 2, stop 11 stage 1): 22px at 568x320, 23px at 320x568, 37px at 390x844. The rule is 44. Loading is fine (big queue); taking a spare Bob out is fiddly.
   - FIXED, checked 23 Dec: where seats are under 44px (32-37px) a tap on the boat takes a Bob out.
4. **Honks (stop 5 stage 3), six honks:** the numbered puffs spill over the horn card's edge at 390x844 and 320x568; the 6 is cut by the border.
   - FIXED, checked 23 Dec: all six puffs inside the card.
5. Small: **the ghost hand gives the answer away.** With 3 of 7 loaded it never appears; with 7 of 7 it points at the bell after 8 s. A child who loads one and waits can find the number without reading the flag. With a wrong load it could point at the queue.
   - DONE by play.js: the hand goes to the bell only on a stage's first question when right. No game change.

Checked: stops 1, 5, 11, 22, every stage, WebKit by taps and Chrome by drags: two right answers, four slips with three mends, the reveal. No freezes or errors; longest slip 14 s, reveal 12.5 s. Flags and loads matched the numbers. Stop 1 played to the finish by script. Always loading the same number wins 20% at most; copying the hand wins only a flag of one. Turning the tablet and muting are fine.
Not checked: real iPad, how the voice sounds, keyboard-only play, layouts in Chrome beyond check_page.
