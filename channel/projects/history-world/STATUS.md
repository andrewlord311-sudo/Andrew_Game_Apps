# Where History Detectives stands (27 December 2026)

Nothing is live, linked or pushed. All work is on the branch `history-world`.

**Built and passed the play test and the wild-child test (Safari's engine, 1024x768):** fire, toys, homes, school, travel, phones, my-street, queens, explorers, words. Also built: the Big Timeline (`history/detectives/`) and the grown-ups page.

**Still with builders when work paused (files may be part-finished):** flight, titanic, remembrance, roman-town, castle, gunpowder, fairness, nurses, cavell, painters, time-words, clue-lab. Run `tools/play.mjs <slug>` and again with `--wild` before trusting or committing any of them.

painters, time-words and clue-lab are now reported finished by their builder, but not checked by the lead.

**Still to do**
1. Kit fault in `ctx.look` (kit/flow.js): pressing the early arrow while a find is still talking lets that find take over the arrow later, so a step that carries on in the same scene can jam. Worked round in explorers; check fire, toys, homes, castle, roman-town, remembrance, painters.
2. `stick` can't show a pair's later date. queens, explorers and words use a getter on `stick.end`; better in the kit.
3. Fact check of the first seven places is in research/FACT-CHECK-1.md: 4 must-fix faults, none fixed yet. The other places have had none. No child-eye review yet.
4. Not covered by the fact files, so check: phone box pennies and call cost; school bell, lining up and skipping; tops and marbles about 1965; horse and cart in my-street; "the horse was slow" in queens; "ten pages to one" in words (illustrative).
5. Great Fire gap puzzle: the losing path has not been deliberately tested.
6. Not tested: a real iPad, keyboard only, reduced motion, sound and the device voice by ear.
7. Run `tools/voice_list.mjs` when all places are in (lines and character counts for recording).
8. Then: PLAN.md line, vault note, push the branch. Going live is Andrew's decision.
