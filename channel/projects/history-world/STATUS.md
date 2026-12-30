# Where History Detectives stands (27 December 2026)

**All 22 places, the Big Timeline and the grown-ups page are built.** Everything is on the branch `history-world`. Nothing is live or linked, and every page is marked noindex. Going live is the owner's decision.

**Look at it:** `python3 -m http.server 8123 --bind 127.0.0.1` in the repo folder, then http://localhost:8123/history/detectives/

**Checked**
- Every place played to the end by the test robot: tablet, small upright phone and laptop sizes, in Safari's engine, including with random taps. See the last lines of this file for the latest run.
- Facts: three independent checks (`research/FACT-CHECK-1.md`, `FACT-CHECK-2.md`). What was left on purpose is written there.
- Child's-eye review of every screen (27 December), then nearly all of its 25 points done.
- The trip from the timeline into a place and home again, by mouse and by keyboard; the all-finished ending; two whole places (toys, castle) by keyboard alone with reduced motion (`tools/journey.mjs`).

**Not checked**
- A real iPad, and real children.
- Sound effects, by ear.
- Not in the fact files: phone box call cost, school bell and lining up, tops and marbles about 1965, "ten pages to one" in words (only an illustration).

**Next**
1. The owner plays it and says what to change.
2. Voices: 899 lines, 47,811 characters (`voice/LINES.md`). 30 Dec (Andrew: the device voice was terrible): the device voice is off on branch `artefact-room`; words on screen only until ElevenLabs records all of it. Ask before spending credits.
3. Put it live and link it, only when the owner says yes.

**Known and left alone**
- `queens`, `explorers` and `words` show their second date with a getter on `stick.end`; tidier in the kit.
- `HD.add` overwrites a property called `n`.

**Latest run (27 December):** 44 of 44 passed: all 22 places at tablet and laptop size, with random taps, "say it again" and the sound button pressed at random. The phone size passed 22 of 22 just before the last fix (a line cut off by "say it again" or by turning the sound off could freeze the story; now it carries on).
