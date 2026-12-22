# Maths section pilot: how the work runs

## The team
| Agent | Model | One job |
|---|---|---|
| Manager (the main session) | Opus | Plans, hands out jobs, merges, voices, decides, sends Telegrams |
| `maths-researcher` | Sonnet | Curriculum facts with sources |
| `maths-designer` | Opus | The path, the game ideas, the characters' personalities, scripts |
| `maths-artist` | Opus | Characters, worlds, movement, the look |
| `maths-builder` | Sonnet | Builds one page or game at a time |
| `maths-runner` | Haiku | Counting, link lists, inventories, tidy-up lists |
| `maths-checker` | Opus | Tries to break work it did not make |
| `maths-child-eye` | Sonnet | Looks at each screen as a five-year-old who can't read |

Checkers report; they never fix. A builder never signs off its own work.

## Stages
Each stage has a gate. The next stage doesn't start until the gate is passed.

1. **Research.** `CURRICULUM.md`, then `PROGRESSION.md`. *Gate: the checker follows the source links and finds nothing missing or misquoted, and nothing in the wrong year.*
2. **Shape.** `DESIGN.md`: Nuggets or something else, the path, the characters, the look, the list of games, the voice list with its character count. *Gate: every curriculum line has a home or a reason, and the path follows `PROGRESSION.md`.*
3. **One perfect piece.** The characters, the shared kit and one complete idea, start to finish. *Gate: checker and child's-eye both pass it. Everything after copies this standard.*
4. **Build in waves.** Two or three pieces at a time, each checked before the next wave.
5. **Join up.** Maths home page, path, printables, grown-ups pages, stars.
6. **Whole-site check.** Every page, every game, every link, from a clean start. Then the switch-on is prepared and tested.
7. **Report.** `DONE.md`, and a Telegram with the link.

## The Nuggets question, to be settled in stage 2
Music Nuggets are led by a weekly video, with a game to follow. Starting view, which the research may overturn: maths needs **more practice and less telling**, so lead with play. Each idea gets a short animated story inside the page, then games, and children come back to it later at a harder level. The designer compares at least three shapes, including plain Nuggets, and gives the reason for the winner.

## Growing from Reception to Year 2
`PROGRESSION.md` is the backbone: one row per strand, one column per year, for example how counting to 10 grows into tens and ones. Rules for using it:
- The same idea comes back each year, bigger, with the same characters and pictures, so a child recognises it. Growing one game through the years beats three unrelated games.
- Some strands start later, and Reception has no statutory list like KS1's. Leave a gap where the curriculum has one; don't invent content to fill it.
- Year labels are for grown-ups. A child sees places on a journey, never "you are behind". Any child can start anywhere.
- Say "usually taught in Year 1 in England (age 5 to 6)", so families abroad can follow by age.
- Build on the curriculum in force now. If the 2026 draft moves something to another year, note it beside the row.

## Voice and video
- About 1,000 characters is roughly 30 short lines, so the pictures have to do the explaining. Voice goes to the characters' hellos, cheers and the few instructions every game shares.
- Look for existing clips to reuse first (`music/audio/` has some counting).
- "Videos" are animated scenes drawn in the page, not video files: sharper, smaller and free.

## Working with Muse
Batches 1 to 3 in `channel/non-music-apps-brief.md` cover some of the same games. The manager's **first act after go** is to read `MUSE-TO-CLAUDE.md`, then leave a dated note asking Muse to hold those batches so that two helpers don't build the same thing. Anything she has already pushed gets used. Her phonics, music and Christmas jobs are unaffected.

## Rules for every agent
- **One agent, one job, one short note.** The manager writes a job note of under 250 words: the job, the exact files and sections to read, the file to write, and the test it must pass. Agents never get this whole folder or the conversation, and never read `PLAN.md` (about 40,000 tokens on its own).
- **Pass on extracts, not documents.** A builder gets its own game's section of `DESIGN.md`, not all of it.
- **Cheapest model that can do it well.** Lists and counts go to Haiku; Opus is kept for design, art and checking.
- **Scripts before agents.** Anything a script can check (sums, links, sizes) is checked by a script first, so agents only see work that already passes.
- **Fixes go back to the same agent while it is fresh**: under about 120,000 tokens of history and used within the last hour. Otherwise retire it and give a fresh agent a short note: the files, the fault list and `BUILDING.md`. Waking an old agent after a pause re-reads its whole history (about 1 million tokens for three builders on 22 Dec).
- **Before a limit pause**, each builder writes what is left in its game's `REVIEW-<game>.md`, so a fresh one can pick it up.
- **Test output and screenshots stay small.** Quality and checks do not change.
- **Token guide per job:** list 25,000, research or build 80,000, design, art or check 100,000. The manager looks into any job that goes over and tightens the next note.
- One writer per file. Only the manager commits, pushes, voices or sends messages.
- Reports are under 200 words: what was made, where, what was tested, what is doubtful.
- Work is checked against the page itself, never against a summary of it.

## Picking up after a pause
`TASKS.md` and `LOG.md` hold everything. A new session reads `PROJECT.md`, this file and those two, then carries on from the first job that isn't done.
