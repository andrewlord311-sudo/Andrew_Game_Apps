# Manager's notes (for picking up cold)

- Repo root served at http://localhost:8791 (`python3 -m http.server 8791` from the repo root). Agents use their own ports.
- `node tools/sheet.mjs <slug> 1024 768 8:3,18:3` pictures the first question of each stage: `/tmp/mathsheet/sheet.png`. Add `slip` for the mistake. Phone: 390 844.
- `python3 tools/finish_job.py "<job starts with>" <tokens>` closes one named job in `usage.json` (team.py's `finish` closes the oldest of that type). `tools/agent_tokens.py <agent output file>` gives an agent's tokens; for a second round, log only the difference.
- Sums: `node check_questions.js` and `node check_sums.js` must both pass after any change to a `questions.js`.
- Each finished game: add its stops to `openStops` at the bottom of `maths/kit/stops.js`.
- Review: look at the sheet myself, then `maths-checker` and `maths-child-eye` (two games per agent). Fixes go back to the builder only if it has under about 120,000 tokens of history and was used in the last hour; otherwise retire it and brief a fresh one (files, fault list, `BUILDING.md`).
- After a limit pause always start fresh agents. From about 90% used, have each builder write what is left in `REVIEW-<game>.md`.
- All builders and reviewers from 22 Dec afternoon are past that size: retire each when its current piece ends.
- Voice: 85 characters left, for retakes only. Takes are in `~/Movies/Maths pilot/voice takes`.
- Telegram about every hour, and at stage ends, pauses and the finish.
- Still to do after the games: party check, whole-site check from a clean start, home-page switch script (door on `/maths/`, noindex off, sitemap) tested on a branch, `DONE.md`, the maths line in `PLAN.md`, the vault note.

## Where things stand (22 Dec 2026, 19:35)
| Piece | State | Next |
|---|---|---|
| All Aboard | Stop 1 passed; `builder-aboard` on stops 5, 11, 22 | Look, then checker and child's-eye |
| Mend the Jetty | Checker's points all fixed and tested; `child-eye-2` looking | Open the stops |
| Who's Hiding | Checker's points all fixed and tested; `child-eye-2` looking | Open the stops |
| Fair Shares | All eight faults fixed, looks great | Recheck by a fresh checker, then child's-eye |
| Two Ropes | Second pass in: bold and easy to count | Fresh checker with REVIEW-two-ropes.md, then child's-eye |
| Fill and Sail | Second pass in: lovely in the bay. Seats 34px at 320x568 with over five boats, accepted | Fresh checker, then child's-eye |
| Cut the Cake | Built, looks lovely; question mixes fixed | Fresh checker (phone and 568x320 sizes; compare pieces small), then child's-eye |
| Catch of the Day | `builder-catch` building | Look, then checker and child's-eye |
| Shell Shop | Not started (frame.js, place shop) | |
| Lighthouse Clock | Not started (line.js curls, place lamproom) | |
| Build a Boat, Turn and Go | Not started (new snap.js; places slipway, cove) | |
| Grown-ups page, printables, map | Built; page check passes | Checker and child's-eye at stage 6; grown-ups page advice needs checking against the games |

Never more than three agents at once: count the running ones before starting or resuming any.
