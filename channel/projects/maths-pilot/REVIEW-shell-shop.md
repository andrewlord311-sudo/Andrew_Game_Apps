# Shell Shop (stops 17 and 28)

Built: maths/games/shell-shop/ (index.html, game.js). questions.js unchanged.
The child puts coins on the counter (tap or drag); piles show how many of each. The bell tips them into seats in tens.
Live filling while choosing coins only in stop 28 stage 1, and after two slips.

Habit test (questions.js): "pick the bigger-looking money" on "which has more" wins 50% (17/1), 69% (17/2), 93% (17/3, notes are bigger than coins).
This follows real money; changing it means changing the questions or drawing money not to scale.

For the kit / questions, not forked:
- Q.answer for "another way" in pounds returns penny coins; the game works out its own pounds-only set for reveal and tests.
- The kit hat is cropped in game.js (small inside its own box).
- Clip `another-way` is now in maths/kit/voice/ and used.

Weak: notes are small in the purse on short landscape; 60p-99p makes many small seats on phones; story and cover need a person's eye.

Tested: all 10 stages (right, slip and mend, four slips to reveal, rest of round) in WebKit and Chrome at 1024x768, 390x844, 568x320; drag and keyboard; check_page.mjs clean.
Not tested: a real touch screen, sound by ear, 768x1024 / 844x390 / 320x568 play (check_page covers load only for some).
