# What a maths section for ages 4 to 7 can reuse

Paths are from the repo root `~/Projects/Andrew_Game_Apps`. Durations from ffprobe. Words come from the `.json` beside each clip (its `text` field); voices from its `who` field. Clips were not re-listened to.

## 1. Spoken clips

Narration clips for videos live in `video-pipeline/v2/audio/<video>/`. Each clip has a `.mp3`, a `.json` (text and voice) and a `.words.json` (timings). Voices: `melody` = Melody, `barnaby` = Barnaby, `ivory` = Ivory.

**Counting**
- `video-pipeline/v2/audio/video1/n1.mp3` to `n5.mp3`: "One." "Two." "Three." "Four." "Five." Melody. 0.65, 0.74, 0.84, 0.70, 0.70 s.
- `video-pipeline/v2/audio/video5/c1.mp3` to `c4.mp3`: "One." "Two." "Three." "Four." Melody. 0.65, 0.74, 0.79, 0.74 s.
- `video-pipeline/v2/audio/video1/count.mp3`: "Count them with me!" Melody. 1.30 s.
- `video-pipeline/v2/audio/video5/letscount.mp3`: "Let's count the beat." Barnaby. 1.72 s.
- `video-pipeline/v2/audio/video6/pat.mp3`: "Two, then three, two, then three." Melody. 4.92 s.
- `video-pipeline/v2/audio/video6/a1.mp3`, `a2.mp3`, `a3.mp3`: "Two!" (Barnaby), "Three!" (Melody), "Two!" (Barnaby). 0.88, 0.74, 0.84 s.
- `music/audio/counts/c1.mp3` to `c4.mp3`: words unknown, used as beat counts 1 to 4 by `music/fill_the_bar.html`. Voice unknown. 0.65, 0.74, 0.79, 0.74 s.

**Praise**
- `video-pipeline/v2/audio/video1/well.mp3`: "Brilliant!" Barnaby. 0.88 s.
- `video-pipeline/v2/audio/video11/a3.mp3`: "Yes!" Melody. 0.65 s.
- `video-pipeline/v2/audio/video14/a3.mp3`: "Yes!" Barnaby. 0.84 s.
- `video-pipeline/v2/audio/video22/a2.mp3`: "Yes!" Barnaby. 0.88 s.
- `video-pipeline/v2/audio/video5/yes1.mp3`: "Yes! Steady." Melody. 1.76 s.
- `video-pipeline/v2/audio/video26/a2.mp3`: "Yes! Two plus one makes three." Melody. 3.44 s.
- `video-pipeline/v2/audio/thankyou/two.mp3`: "Now try it… with two hands!" Barnaby. 2.97 s.

**Gentle correction**
- `video-pipeline/v2/audio/video26/a3.mp3`: "No! One beat is missing." Barnaby. 2.65 s.
- `video-pipeline/v2/audio/video10/a2.mp3`: "No! One beat is missing." Barnaby. 2.79 s.
- `video-pipeline/v2/audio/video23/a2.mp3`: "No… but we still count it." Melody. 2.83 s.

**Instructions**
- `video-pipeline/v2/audio/video1/again.mp3`: "Let's say them one more time:" Melody. 1.81 s.
- `video-pipeline/v2/audio/video2/qintro.mp3`: "Let's try!" Melody. 0.98 s.
- `video-pipeline/v2/audio/video3/yourturn.mp3`: "Your turn! What comes next?" Barnaby. 2.69 s.
- `video-pipeline/v2/audio/video6/yourturn6.mp3`: "Your turn! Is this a group of two, or three?" Melody. 4.13 s.
- `video-pipeline/v2/audio/video5/clapl.mp3`: "Now clap on every beat!" Melody. 2.09 s.
- `video-pipeline/v2/audio/video13/clapintro.mp3`: "Clap and count with me!" Melody. 1.76 s.
- `video-pipeline/v2/audio/video26/countintro.mp3`: "Count with me!" Melody. 1.21 s.
- `video-pipeline/v2/audio/video7/showl.mp3`: "Show me your left hand." Barnaby. 1.90 s.
- `video-pipeline/v2/audio/video7/showr.mp3`: "Show me your right hand." Barnaby. 2.00 s.
- `video-pipeline/v2/audio/video7/holdup.mp3`: "Hold your hands out in front of you. Palms down. Knuckles up." Melody. 5.85 s.

**Not useful for maths**
- `music/audio/names/*.mp3` (clef, stave, line, note, space, ledger): single music words, 0.70 to 1.02 s.
- `phonics/games/first-sounds/audio/` (`words/`, `phase2/`, `phase3/`, `_backup_placeholders/`): letter and word sounds, no numbers or praise.

## 2. Sound effects and WebAudio

- `maths/games/pips-maths/app.js`: `playTone(freq, startTime, duration, gainPeak)` line 178; `playSuccessChime()` line 191; `playCompleteFanfare()` line 197; `playGentleBlip()` line 201; `unlockAudio()` line 945.
- `maths/games/pips-maths/app.js` line 159: pig tap squeak comment; no named squeak function.
- `music/reward-system.js`: `chime(tier)` line 347; `confettiBurst(intensity)` line 318; `showCelebration(key, tier, onDone)` around line 370.
- `music/game-progress.js`: `chime()` line 209; `confettiBurst()` line 187; `showGameCompleteModal(totalStages, bothClefs)` line 230.
- `maths/games/pips-maths/columns.js`: `addStars(n)` line 37 (star reward).

## 3. Characters

`music/mascots.js` sets `window.MASCOTS = { melody, barnaby, harmony, POSES, html }`.
- `melody({ pose, mouth, blink, bust })`, `barnaby(...)`, `harmony(...)`: return SVG strings.
- `POSES`: idle, wave, point, cheer, think, pointL, waveL.
- `html(name, cls, opts)`: inline bust with CSS class.

```html
<script src="/music/mascots.js"></script>
<div class="faces"></div>
<script>document.querySelector(".faces").innerHTML = MASCOTS.html("melody") + MASCOTS.html("barnaby");</script>
```

`design/launch-web-mockup/band.js` (DRAFT, not yet in mascots.js) sets `window.BAND` with keys beat (Bongo, hedgehog), stave (Clara, cat), keys (Ivory, panda), together (Harmony, rabbit), theory (Octavia, giraffe), sound (Echo, owl). Each has `draw({ up, bust })`. It also sets `window.BAND_EXTRA.harmonyLop`. Load `mascots.js` first.

## 4. Shared site files

- `assets/app-shell.css`: loads the two fonts, styles the home button, host bubbles and Privacy link. Load after the app's own CSS.
- `assets/app-shell.js`: adds a "More games" home button, Melody and Barnaby hosts and a Privacy link. Use `<script src="/assets/app-shell.js" data-home="/maths/" data-say="Welcome!">` after `mascots.js`. Needs `#screen-home`, `.subtitle` and `.complete-card`. `data-bar="1"` adds only the home bar.
- `music/fonts/fredoka-one.woff2`, `music/fonts/quicksand.woff2`, `music/fonts/noto-music.woff2`: fonts. `music/fonts.css` declares the first two.
- Stars and stickers: `music/game-progress.js` (progress widget, stage-cleared modal); `my-nuggets/index.html` (sticker page); `addStars(n)` in `maths/games/pips-maths/columns.js` (star counter, spent in `garden.js`).
- Visit counter: `music/hit-counter.js`, loaded with `<script src="/music/hit-counter.js" defer>`.
- Privacy link: `privacy/index.html`; added by `assets/app-shell.js` or linked by hand as `/privacy/`.

## 5. Existing number games

- `maths/games/pips-maths/index.html` (Pip's Maths, noindex): times tables. Feed, jigsaw and run games. Stages add tables in the order 1, 2, 5, 10, then 3, 4, 9, 8, 6, 7 (`STAGES` in `app.js` lines 5 to 11). Answers are typed.
- `maths/games/pips-maths/columns.js`: Year 3 column addition and subtraction with carries and exchanges.
- `maths/games/pips-maths/garden.js`: Three.js reward garden, not a number game.
- `music/fill_the_bar.html` and `music/fill_the_waltz_bar.html`: counting beats in a bar (four and three). Not number games.

## 6. `maths/index.html` today

46 lines. Title "Free maths games for kids: times tables and column addition". Uses `/music/fonts.css` and `/music/lessons/lesson.css`. Nav: Home, Music, Phonics, Maths (current), Puzzles, Print, Grown-ups. H1 "Maths games", aimed at "Year 3 (ages 7 to 8)". Two cards: Times tables and Column addition. Button "Play Pip's Maths" links to an external github.io page, not the local copy. Loads `mascots.js` and `hit-counter.js`.

Pages that link to `/maths/` (36 besides maths/index.html, 37 in all): `index.html`, `arcade/index.html`, `phonics/index.html`, `print/index.html`, `puzzles/index.html`, `privacy/index.html`, `music/arcade.html`, `music/programme/` (index and eight week pages), `music/lessons/` (eight lessons), `music/christmas/` (index and four puzzles), `music/tests/` (index and four checks), `keyboard/index.html`, `keyboard/first-week/index.html`.

Unsure: the age band (ages 4 to 7) does not match the Year 3 games.
