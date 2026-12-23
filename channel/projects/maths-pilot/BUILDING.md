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
