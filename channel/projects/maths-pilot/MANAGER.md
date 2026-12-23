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

## Where things stand (23 Dec 2026, 00:35, fresh limit, resets 05:30). Queue: check Build a Boat + Turn and Go; child's-eye, two games each; then map, grown-ups page, printables; whole-site check; switch-on rehearsal; DONE.md
| Piece | State | Next |
|---|---|---|
| All Aboard | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Mend the Jetty | PASSED both reviewers; stops open | Whole-site check |
| Who's Hiding | PASSED both reviewers; stops open | Whole-site check |
| Fair Shares | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Two Ropes | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Fill and Sail | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Cut the Cake | Faults fixed and replayed; `eye-5` looking as a child | Small fixes, then open its stops (19, 30; 34) |
| Catch of the Day | Faults fixed and replayed; `eye-5` looking as a child | Small fixes, then open its stops (19, 30; 34) |
| Shell Shop | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Lighthouse Clock | DONE: checker, child's-eye, fixes; stops open | Nothing |
| Build a Boat | `builder-fix-8` making four child's-eye changes | Look, then open its stops (2, 15, 32; 20, 33) |
| Turn and Go | `builder-fix-8` making four child's-eye changes | Look, then open its stops (2, 15, 32; 20, 33) |
| Grown-ups page, printables, map | Built; page check passes | Checker and child's-eye at stage 6; grown-ups page advice needs checking against the games |

Never more than three agents at once: count the running ones before starting or resuming any.
