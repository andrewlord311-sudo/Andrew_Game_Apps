# Building a place: read this first

You make `history/places/<slug>/place.js` and `history/kit/stickers/<slug>.js`. Nothing else: never edit the kit or another place. If the kit has a fault or lacks something, work round it in your file and put it in your report.

**Read, in this order:** `history/places/fire/place.js` (the standard to match: read all of it), the comments at the top of each file in `history/kit/`, your row in `DESIGN.md`, your fact file in `research/facts/`. `index.html` already exists for your place.

## Rules for the history
- Say only what the fact file supports. Anything marked UNCONFIRMED is not said, and is not drawn in a way that claims it. If the design row disagrees with the facts, the facts win: say so in your report.
- Lines are short: under about 110 characters, words a six-year-old knows, spoken aloud by one storyteller. `maya:` asks, `theo:` guesses. Numbers and dates written so they read well. About 1,500 to 2,300 characters for the whole place; every line costs money to record. No line that only fills time.
- Hard things: one plain, gentle, true sentence. Never comic. People in the past are clever, never silly.
- No real child's name. Nobody's religion, colour or country is a joke. Draw people with a mix of skin colours where that is true to the place.

## Rules for the play
- The child does it, not watches it. The heart of the place is a thing they cause, where trying the wrong thing shows *why* it is wrong and then lets them try again. No lives, timers, scores, "wrong!" or sad noises.
- Something to do within about eight seconds of every step beginning. Never two long lines in a row before the child may act.
- Every action goes through `ctx.tap / drag / rub / hold / trace / look`, so the helping hand always shows the next right move, and the test robot can play it. If you make your own kind of control, call `HD.hint(...)` with a true next move.
- Give a step a different kind of action from the one before it. Rich and surprising beats long. Things react: sound, puff, wobble, a change that stays.
- Steps end with `await ctx.next()` after the last line, unless they flow straight on.

## Rules for the pictures
- Drawing units: 1600 x 900. Keep everything that matters inside x 60 to 1540, y 90 to 860 (the buttons sit in the top corners and the green arrow bottom right: nothing to touch right of 1400 below 740 once the arrow shows).
- Same sc for all people in a scene (about .6 to .95). People stand on the ground, not in the air. Nobody stands in front of the thing to touch. Maya and Theo are in every scene unless there is a reason.
- Use `P`, `poly`, `cr`, `ell` and so on with the palette `C`; fills are `#rrggbb`. Every picture needs a box that holds all of it, or it is cut off. Give each picture a key that is unique to your place (start it with your slug).
- Draw real shapes with the details in the fact file. Aim for charming and clear: a five-year-old should name each thing.
- Text in pictures is rare, short and big.
- A sticker is about 200 x 200 centred on (0,0), and must be recognised at the size of a thumb.
- `HD.clear()` runs at the start of each `ctx.scene`. Timers must be `HD.wait`/`HD.every`, never setTimeout, so they stop with the scene. Never leave a promise that cannot finish.

## Check before you report
`node channel/projects/history-world/tools/play.mjs <slug>` plays the place like a child and makes `sheet.jpg` in `/tmp/history-shots/<slug>/`. It is silent and takes about ten seconds. Use `--from 4 --to 5` for some steps, `--every 400` for more pictures.
1. It says PASS in webkit at 1024x768, and once with `--browser chromium --size 844x390 --wrong`. Its "never said" list holds only lines for mistakes and optional taps.
2. **Look at the sheet**, then at single pictures of anything busy. Fix cut-off, floating, overlapping, tiny or muddled things. Improve the weakest scene at least once.
3. Read your own lines against the fact file once more.
Don't run git. Don't start other agents. One test at a time. Don't repeat a test that nothing has changed. Report in under 150 words per place: what the child does, what you tested and saw, anything unsure or not from the fact file, kit faults.
4. `--wild` once: random taps and drags mixed in, as a small child would. It must still finish. (It found a real way to get stuck in the Great Fire.)
