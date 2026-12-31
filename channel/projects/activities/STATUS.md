# Puzzles and sheets for the three worlds

Built 28 Dec 2026 (Claude). On 29 Dec the World set grew from 53 to 112 sheets, for the twenty new landmarks. Printable sheets and on-screen puzzles for History Detectives, Tenpenny Harbour and Hello, World!
**The World and maths sets are public since 29 Dec 2026** (Andrew said yes to each). **History is online but hidden** (noindex, nothing links to it) until he says yes. To open one, add it to `OPEN` in `tools/build_play.cjs`, rebuild, and link it.

| World | Page | Sheets |
|---|---|---|
| History Detectives | `/history/activities/` | 47 |
| Tenpenny Harbour | `/maths/activities/` | 60 |
| Hello, World! | `/geography/activities/` | 112 |

Each page has nine on-screen puzzles (colouring, pairs, swap jigsaw, quiz at three levels, word search, put in order, maze, dot to dot, picture sudoku), every sheet as its own PDF, five packs and an answers PDF.

## Where things are
- `sheets/`: what is on the sheets. `quiz.cjs` holds every quiz question, for paper and screen. `lib.cjs` is the building blocks.
- `sheets/landmarks.cjs`: the World sheets for the twenty landmarks, called from `world.cjs`.
- `tools/`: the makers and the checker.
- `/puzzles/kit/`: the on-screen engine shared by the three worlds.

## Making them again
Serve the repo (`python3 -m http.server 8130`), then in `tools/`, with `$T` a scratch folder:
1. `node extract.mjs http://localhost:8130 $T/arts.json` and `node extract_maths.mjs http://localhost:8130 $T/arts_m.json` take the pictures from the games.
2. `node measure.mjs $T/boxes.json $T/arts.json $T/arts_m.json`
3. `node build.mjs http://localhost:8130 $T/boxes.json $T/arts.json $T/arts_m.json $T history` (then `maths`, `world`). It reports anything that runs off a page. To remake only some sheets, put `SHEETS=certificate` (commas between names) in front; every other file is left alone.
4. `node build_play.cjs $T/boxes.json $T/arts.json $T/arts_m.json`
5. `node check_play.mjs http://localhost:8130 $T webkit` and again with `chrome`: plays every puzzle to the end, silently.

## Checked
Every PDF is one A4 page; answers are worked out by the makers; every sudoku has one answer; 104 rounds played through in Safari's engine (iPad size) and Chrome (phone size). **Not checked:** real paper, a real iPad, the reading voice, a real child.
