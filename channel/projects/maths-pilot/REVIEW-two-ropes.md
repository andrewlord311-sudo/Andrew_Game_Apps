# Two Ropes: review, 22 Dec 2026. FAIL

Every stage of stops 6, 14 and 24 played in WebKit and Chrome: right, slip and mend, four slips and the reveal. No freezes or errors. Pictures match the numbers, 15,436 questions (both games) have the right answer, and every reveal shows it.

To fix, worst first:
1. Serious. The ghost hand points at wrong answers.
   - Stop 24 stages 2 and 3: under "Smallest first" it taps the towers from left to right, one at a time, then the bell. Never right.
   - Stop 6 stage 5, stop 14 stages 1 and 2: it taps +1 (or −1) once, then the bell, though more may be needed. After any one tap, it points only at the bell.
   - Picking stages: it ends on the last tower, or on ">", then the bell, right or not.
2. Medium. Stop 6 stage 6 and stop 14 stage 4: the same hand plays the whole answer (one tap, bell). A child who only copies it is right every time.
3. Medium. 320x568: the bell covers the last tower's number (stop 14 stage 3, stop 24 stages 2 and 3; "97" reads "9").
4. Medium. 320x568, stop 14 stages 1 and 2: the "−1" and "+1" keys cut off their own numbers and sit over the sums' labels.
5. Medium. Stop 14 stages 1 and 2: Twill stands on the loose top Bob and partly hides it (worst at 390x844, 9 + 1 = ? + 1, with 10 put in).
6. Medium. 320x568, stop 24 stage 1: after a slip, Twill stays in front of the right tower while the child mends it (7 and 100).
7. Minor. Stop 24 stage 4: "1 l" and "21 l" look like 11 and 211. Write "litres".

Old fault, tower of 81 on a tablet: the loose Bob is now in front and can be counted, but its head still overlaps the sign's edge.

Accepted before: picking the biggest of three towers wins half (stop 14 stage 3). No other habit passes the limit.
Not checked: sound and voice, a real iPad, reduced motion, keyboard.

## Fixes, 22 Dec 2026 (checked by script, WebKit and Chrome)
1. FIXED. The hand gives one true first step at most (the smallest tower, on a stage's first question). Otherwise it passes over the choices without tapping, and goes to the bell only once something is chosen.
2. FIXED. One more / one less: hovers over both keys, never taps; bell only after a press.
3. FIXED. Numbers sit above the bell at 320x568.
4. FIXED. Keys hold their own contents and clear the labels (also "same" on low screens).
5. FIXED. Twill moves to a clear spot (between towers, or down on the deck).
6. FIXED. Same rule, applied after every slip.
7. FIXED. "litres".
Old fault (81 on a tablet, head over the sign's edge): NOT looked at.

## Tall towers, 23 Dec 2026 (manager)
The "81 on a tablet" fault was wider than one number: loose Bobs on top of any tower (42, 61, 81, 92) could cover the question by up to 28px on tablets. The scale now leaves room for them. 378 random questions looked at, six sizes: clear everywhere except 568x320, where a head can brush the edge of the sign without hiding the words. Replays of 24:1 and 24:4 clean in both browsers.
