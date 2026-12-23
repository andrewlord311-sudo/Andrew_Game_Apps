# Building a harbour game: read this first

Copy the shape of `maths/games/all-aboard/` (index.html, game.js). The questions are already written and tested in each game's `questions.js`: its top comment gives every stage's fields and answer form. Don't change them; report a problem instead.

**Read, in this order:** the comments at the top of `maths/kit/play.js`, the engine you use (`frame.js` and so on), and `props.js`; then `all-aboard/game.js`; then your game in `DESIGN.md` section 4.

**Learned from the first game**
- Cover and story fill the screen with `HARBOUR.scene`. Every number in a picture must be true: a flag of 5 never flies over ten Bobs.
- The thing to count is the biggest, clearest thing on screen, and stays still. Nothing covers a face or a number.
- Characters stand on something solid. Nothing is cut off or overlapping.
- After a mend, the same question returns empty, so copying the mend earns nothing.
- A child must not be able to win by habit or by ringing at random.
- Too many, too few and nearly right each look different. No red, crosses or sad noises.
- A ghost hand shows the first move whenever the action changes, at each new stage too.
- Each stage should look a little different from the last.
- Never leave a promise that might not finish: the game would freeze.
- Seats and pieces 44px or more on a phone, other buttons 64px. Check 1024x768, 768x1024, 390x844, 844x390, 320x568, 1440x900.
- Words are few. Melody says prompts through `HARBOUR.say(id)`: clips are listed in `maths/kit/voice/`. Never invent a clip.

**Before you report**
Play every stage of every stop by script, right and wrong, in WebKit and Chrome. Run `check_page.mjs`. Look at small screenshots of the cover, story, one question per stage, a slip and the finish, on tablet and phone, and improve what looks weak. Use your own port and your own scratch folder (make it with mktemp; the shared one gets overwritten). No git.

**Places.** Set `place` on your game so it happens somewhere of its own: `picnic` Fair Shares, `bakery` Cut the Cake, `shop` Shell Shop, `slipway` Build a Boat, `cove` Turn and Go, `lamproom` Lighthouse Clock, `market` Catch of the Day, `deck` Two Ropes. All Aboard, Who's Hiding, Fill and Sail and Mend the Jetty stay in the harbour. `ctx.place.surface` and `.host` say where things and the host go. Nothing floats: use the artist's props, never plain boxes. The host is big enough for a child to see his face.

**Showing the answer.** After four slips on one question play.js calls `reveal()` on your view if it has one: show the whole answer being done, slowly and kindly. Give every game one. `mend()` has no time limit; `right` and `help` must finish within 15 seconds and `slip` within 30.

**Habits.** Before you report, simulate a child who always picks the nearest, the middle, the biggest or the first choice. None should win more than about 45% of questions (50% where there are only two choices).

**Scale to the question.** Two Bobs should be huge; twenty should fill the same space. The things to count fill about 85% of the surface, whatever the number. No big empty areas.

**Save tokens, not quality.** Print only short results from tests (failures and a count). Look at pictures as one small contact sheet, not many full-size ones. Read only the parts of files you need. Keep `channel/projects/maths-pilot/REVIEW-<game>.md` up to date with what is done and left, so a fresh builder could take over at any moment.

**The ghost hand** shows how to move, never what to answer. At the start of a stage it may show one true first step (for "smallest first", the smallest one). After that it only points at where to begin: the queue, the gap, the tin. It never points at something wrong, never undoes a right answer, and it goes to the bell only on a stage's first question, when the answer is right (play.js sees to that). Copying the hand from start to end must not win a question.

Mending is different: the child has just been shown the answer and is putting it right, so after eight quiet seconds the hand may point at the right place. That go doesn't count towards the stage.

## Watch me, your turn (23 December 2026): replaces the story intros
Andrew: the games look beautiful, but it isn't obvious what to do. So the first time a child meets each kind of task, play.js runs **Watch me** (the hand does one whole turn on the real screen), then **Your turn** (the same turn, the hand showing each next move), then the round. The shared part is done. Copy how `all-aboard/game.js` does it: search it for `sample`, `task`, `goal:`, `match:`, `tally:`, `step:` and `ctx.watching`.

Each game gives play.js, on its `game` object:
- `task(q)`: a name for each kind of turn that **looks or works differently** (default `q.kind`). If the child would have to work out something new, it is a new task. The same task made harder is not.
- `sample(q, stop, stage)`: the one question to show for that task, hand-picked: small, true, quick (at most about 8 moves, under 25 seconds), and showing the point of the task (never "how many more" with an answer of nothing).

and on every view returned by `show`:
- `goal()`: the element(s) that say what is wanted. Ringed first. Pick the thing itself (the flag, the card, the gap), as tight as you can.
- `step()`: the next single move from **any** half-done state, as in the comment at the top of play.js. It presses the real controls. It must undo a wrong move too, because it also guides the child's own practice turn. `false` while something is flying.
- `match()`: what the child has made, ringed beside the goal just before the bell, so that "finished" is seen: these two agree.
- `tally()` where there is counting: the running number. Leave it out where a number would mean nothing. `tallyAt()` if the bubble lands on something.

Where the picture alone can't say what is wanted (a sum, "yesterday", "10 less"), make the show do the **thinking** as well as the tap: `step()` may include moves that only point or light something up (count along, hop back one day) through `act`. The question to ask of every show: *could a five-year-old who can't read now do the next one?* If the screen needs a small wordless clue of its own to pass that, add it.

Delete the game's `story` and any code only it used. Keep cover, between and finish.

Check: `node tools/film.mjs <slug> 1:1 5:2 1:1@390x844 ...` films the shows, plays the practice turn and prints FAIL for anything stuck. Look at the sheets it names. Then `node tools/replay.mjs`.

Found by the first blind test: a five-year-old needs to see *how many* and *when to stop*, so a symbol alone (12, a foghorn) needs its count shown as it grows. Two hands on screen at once confuse. More than about ten slow taps is boring: use `act` to do a run of them in one go. Words on buttons ("Keep it") mean nothing: use a picture or a number. `ctx.watching` (the show) and `ctx.helping` (the practice turn) let a view give extra help only then.

**Tests are silent and light.** Andrew could hear them through the Mac (23 Dec 2026). Every browser script uses `tools/silent.mjs` before its first page (`await silent(context)`); Chrome also gets `--mute-audio`. One browser at a time, and don't keep launching new ones.
