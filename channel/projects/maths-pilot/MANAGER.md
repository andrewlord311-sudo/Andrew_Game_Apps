# Manager's notes (for picking up cold)

- Repo root served at http://localhost:8791 (`python3 -m http.server 8791` from the repo root). Agents use their own ports.
- `node tools/sheet.mjs <slug> 1024 768 8:3,18:3` pictures the first question of each stage: `/tmp/mathsheet/sheet.png`. Add `slip` for the mistake. Phone: 390 844.
- `python3 tools/finish_job.py "<job starts with>" <tokens>` closes one named job in `usage.json` (team.py's `finish` closes the oldest of that type). `tools/agent_tokens.py <agent output file>` gives an agent's tokens; for a second round, log only the difference.
- Sums: `node check_questions.js` and `node check_sums.js` must both pass after any change to a `questions.js`.
- Each finished game: add its stops to `openStops` at the bottom of `maths/kit/stops.js`.
- Review: look at the sheet myself, then `maths-checker` and `maths-child-eye` (two games per agent). Fixes go back to the builder only if it has under about 120,000 tokens of history and was used in the last hour; otherwise retire it and brief a fresh one (files, fault list, `BUILDING.md`).
- After a limit pause always start fresh agents. From about 90% used, have each builder write what is left in `REVIEW-<game>.md`.
- All builders and reviewers from 22 Dec afternoon are past that size: retire each when its current piece ends.
- Voice: 6 characters left: no more voicing. Takes are in `~/Movies/Maths pilot/voice takes`.
- Switch-on: `python3 tools/switch_on.py --try` rehearses on a fresh copy (uses committed files). `--for-real` ONLY after Andrew says yes. To do before the end: run the rehearsal, serve that folder, look at `/maths/`.
- Quick replay of stages in both browsers: `node tools/replay.mjs <slug> 21:3 31:1`.
- Telegram about every hour, and at stage ends, pauses and the finish.
- Still to do after the games: party check, whole-site check from a clean start, home-page switch script (door on `/maths/`, noindex off, sitemap) tested on a branch, `DONE.md`, the maths line in `PLAN.md`, the vault note.

## Where things stand (23 Dec 2026, 03:40). FINISHED: see DONE.md. Nothing running. Only Andrew's yes is left, then `python3 tools/switch_on.py --for-real`
| Piece | State | Next |
|---|---|---|
| All Aboard | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Mend the Jetty | PASSED both reviewers; stops open | Whole-site check |
| Who's Hiding | PASSED both reviewers; stops open | Whole-site check |
| Fair Shares | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Two Ropes | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Fill and Sail | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Cut the Cake | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Catch of the Day | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Shell Shop | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Lighthouse Clock | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Build a Boat | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Turn and Go | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Grown-ups page, printables, map | Built; page check passes | Checker and child's-eye at stage 6; grown-ups page advice needs checking against the games |

Never more than three agents at once: count the running ones before starting or resuming any.

## CLARITY ROUND (23 Dec 2026, from 07:45). Andrew: "It is not obvious what you have to do for each game. The intro isn't helping."
Brief: blind check, common cause, prove on one game, roll out, final blind check of all twelve by reviewers who haven't seen them + maths-checker on what changed. No voice spending. Section stays unlinked. Results in `REVIEW-clarity.md`; how it works in the last section of `BUILDING.md`.
- Done: round 1 blind check; shared flow in `kit/play.js` (Watch me, Your turn, Show me again); All Aboard (proved, blind-tested, fixed); Fill and Sail (manager); Mend the Jetty, Who's Hiding, Shell Shop, Turn and Go, Two Ropes, Catch of the Day (builders).
- Being built 08:20: Fair Shares, Lighthouse Clock, Cut the Cake. Then: Build a Boat (last one).
- Then: `check_sums.js` + `check_questions.js`; `tools/film.mjs` over every task (FAIL lines); stories gone everywhere (grep `story:`), page checker; blind photos with `tools/blind.mjs` (see its top; use STEP=1700 MAX=22), three fresh maths-child-eye agents x 4 games + one maths-checker; fix; table in REVIEW-clarity.md; list wanted voice lines with character counts for Andrew; commit, push; PLAN.md maths line, DONE.md, LOG.md, TASKS.md, vault note, memory; final Telegram; delete the hourly cron job (2194d780).
- To check: grown-ups page or DONE.md may still mention the stories. Shows are saved as `taught` in harbour.v1.
- Added 08:25 (relayed from Andrew: "When finished - give me a link to send to Muse for her check"): when the round is finished AND confirmed on the live site, write and push `FOR-MUSE.md`, one screen: links to the harbour, all twelve games, grown-ups page and printables; ask her to play first and read our notes afterwards; per game: goal? first touch? how do I know I've finished?; then faults, phone and tablet layout, anything out of keeping with the site; findings in a dated note at the top of MUSE-TO-CLAUDE.md, findings only (no editing maths files, no linking to the section; hidden until Andrew says yes); what nobody has tested and known limits; no real child's name. Give the GitHub link and the harbour link in the final report.
- Added 08:30 (Andrew: "We can use new elevenlabs tokens from 6th Jan if we need them"): no new voice this round. Write `voice/WISHLIST.md`: one short "what to do" line per task that the blind check shows still needs it, most useful first, with game, stop, characters, total. Keep it lean (Nugget 35 uses the same credits from 8 Jan). Voice nothing before 6 January, and only after Andrew agrees the list. Total goes in the final report. The clip hook is `H.howClips` in voice.js.
- 08:45: Fair Shares and Cut the Cake done too. Still building: Lighthouse Clock, Build a Boat. `film.mjs <slug> all` films every task; its last picture is the child's first question alone, and NEXT in the log says what it was. FINAL BLIND CHECK METHOD: copy the sheets under neutral names to /tmp/blind3/<letter>/, answers in /tmp/blind3-key.txt (never shown to reviewers); reviewers say what they would do on the last picture; I compare.
- 08:45: first blind check of 7 games done (81 tasks). Common faults fixed in play.js: first question alone is now like the turn shown (`likeIt`), hint hand stays away right after practice. Also fixed: yellow block in cake comparison, dials always count up, two-digit cm/p sample, bigger two-ways cards. NEXT: Lighthouse Clock builder, film all, second blind check with NEW reviewers (bigger "-alone" picture), then maths-checker.
- 09:05: blind groups 3-6 done: right answers alone 61/62 (seven games), Two Ropes 14/14, Build a Boat 14/14, Clock 11/14, Cake 11/13, Catch not scoreable. FIXED since: big clock to copy + starts, "new way" card, all fish shown + 3 to sort after Q1. NEXT: group 7 retest (clock, cake new way, catch after sorting), maths-checker's report, final checks, commit, push, FOR-MUSE, WISHLIST, Telegram.

## Paused 09:15, resumed 12:22 23 Dec 2026 (relayed "continue"; Andrew confirmed here himself: "Yes, go ahead"). Local commit b3c8855, not pushed. Group 8 blind retest and a second maths-checker are running.
**State:** everything from the clarity round is on disk only: NOT committed, pushed or live. The live site still has the 03:40 version (unlinked). No agents running; the hourly Telegram job is cancelled.
**Done:** all twelve games have Watch me / Your turn / Show me again. Seven blind reviews. maths-checker: all 127 shows right; its must-fix (hand vanished when the screen was touched) and should-fixes 2 to 5 are fixed and tested in WebKit and Chrome. Number 6 (2 shared by 6 shows four with none) was left as it was; so were minor 8 to 10.
**Last blind scores (right answers alone):** seven games 61/62, Two Ropes 14/14, Build a Boat 14/14, Lighthouse Clock 13/14, Catch of the Day 7/10, Cut the Cake 11/13 (the two "new way" tasks still wrong on a retest). Fixes made after those scores, not yet blind-tested: "20 to 4" sample, smooth bars for "how many more", "not this way" sign on the old cake.
**Interrupted:** moving that sign to the corner of the small cake (cut-the-cake game.js `newWay`, index.html `.ct-ways`). Film 19:1:cut-2-new and 19:2:cut-4-new and look.
**Next steps:**
1. Finish and look at the cake card; short blind retest of the changed tasks (cake new way, catch more, clock "to", fog) with a new reviewer.
2. Checks not yet run on the final code: check_sums, check_questions, film all twelve, replay, check_page on all pages, phone sizes, reduced motion.
3. REVIEW-clarity.md: add the final table. DONE.md, TASKS.md, LOG.md, usage.json, PLAN.md maths line, vault note, memory.
4. Commit and push only this project's files; confirm live; section stays unlinked. Then push FOR-MUSE.md (drafted here, unpushed).
5. Final Telegram and report: links, voice wish list total (voice/WISHLIST.md: 11 lines, 344 characters; nothing before 6 January).
