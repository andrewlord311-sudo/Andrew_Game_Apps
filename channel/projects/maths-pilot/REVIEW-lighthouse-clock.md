# Lighthouse Clock: builder's notes

Built: `maths/games/lighthouse-clock/` (index.html, game.js). Stops 21 and 31. `questions.js` unchanged.

**Kit gaps** (not forked)
- No day pictures in props.js: the seven (wake to bed) are drawn in game.js.
- No voice clips for day names, or for "hours".
- places.js lamproom: the window is mostly hidden behind the clock, so the hour also shows in a small round porthole.

**Choices made**
- Stages with "place both hands" move each hand on its own (that is what questions.js marks). Everywhere else the short hand is tied to the long one.
- Stop 31's first round borrows from 21 stage 6, so it can start with a two-hands question.
- Drag snaps to 5 minutes; step buttons move 15 (stop 21) or 5 (stop 31).
- Yesterday/tomorrow: "always the day after" scores 50% (two real choices).

**Left to do**: try on a real iPad and phone by finger; check day-name reading with a child.
