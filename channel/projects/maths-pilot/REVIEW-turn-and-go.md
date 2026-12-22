# Turn and Go: build notes (22 Dec 2026)

Address `/maths/games/turn-and-go/?stop=20|33` (`&stage=1..3`). Files: `maths/games/turn-and-go/index.html`, `game.js`; `questions.js` unchanged.

## Done
- All six stages; cards, bell, rowing one card at a time, slip and mend, reveal, help, ghost hand, story, cover, finish.
- Grid drawn in the game (not snap.js). Its own rock drawing, turn pie and "where" picture.
- Played by script, WebKit and Chrome, 1024x768, 390x844, 568x320: right, a slip and mend, a reveal. check_page clean.
- Habit test: no habit above 30%.

## Weak or missing in the kit
- No rock prop; no voice clip for "right angles" (says "how many corners"); none for rock, buoy or chest.
- The kit `card({place})` shows a boat beside the buoy, so the game draws rock and buoy instead.
- Fettle does not also stand on the shore: two Fettles, and his facing view puts the mitten on the screen's left.
- The red mitten is small on the 6 by 6 water on a phone (a ring marks it on slips).
- Buoy squares are 48px on 568x320 (under 52, over 44).

## Not tested
Real touch devices, sound by ear, rotation mid-row. (Keyboard add and remove, and reduced motion, checked by script.)
