# How the maths pages are built (manager's decisions)

Plain HTML, CSS and JavaScript, no build step. Everything lives under `/maths/`.

## Addresses
- Map: `/maths/harbour/`. The existing `/maths/` page stays as it is; the switch-on only adds a door to the harbour.
- Games: `/maths/games/<words>/?stop=6`. Without `stop`, the game's first unfinished stop.
- Grown-ups and printables: `/maths/grown-ups/`.

## Shared files, in `maths/kit/`
| File | Gives | Owner |
|---|---|---|
| `harbour.css` | Colours, type (Fredoka One, Quicksand), stage layout, buttons, bell | artist |
| `characters.js` | `HARBOUR.who.dollop({pose, mood})` and twill, snick, fettle, `bob()`: SVG strings, one id-free drawing each | artist |
| `scene.js` | `HARBOUR.scene(el, {time, weather})`: sky, sea, quay, tap surprises | artist |
| `sound.js` | `HARBOUR.noise('dollop')`, `.tick()`, `.cheer()`, mute | builder |
| `voice.js` | `HARBOUR.say('how-many')`, `HARBOUR.sayNumber(47)`; clips in `maths/kit/voice/`; silent if a clip is missing | builder |
| `stops.js` | The 34 stops as data: number, year, game, title, from, to, IDs, stages | builder |
| `play.js` | Runs a stop: Watch me and Your turn (see BUILDING.md), questions, bell, slip, mend, move on, finish, save, ghost hand, keyboard | builder |
| `frame.js` `line.js` `share.js` `snap.js` | The four engines | builder, one at a time |

## Each game
`index.html` (short), `questions.js` and `game.js`.
- `questions.js` runs in Node as well as the page. It exports `make(stop, stage, seed)`, `all(stop, stage)` (every possible question) and `isRight(question, answer)`.
- A round is one stage: six questions. A stop is finished when all its stages are.
- `window.HARBOUR_TEST` gives `question()`, `answerRight()` and `answerWrong()`, which press the real controls, so a script can play a whole stop.
- Saved on the device under one key, `harbour.v1`. Nothing about the child: only which stages are finished.
- Any layout must fit 1024x768, 768x1024, 390x844 and 1440x900 with no scrolling.
