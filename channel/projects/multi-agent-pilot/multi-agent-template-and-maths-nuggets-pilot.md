# Multi-agent projects: a reusable template, and a pilot plan

*For Andrew — a plan document only. Nothing here has been built.*

This document has three parts: a reusable template for running a large project with several AI agents, a pilot plan that uses it to build a Maths Nuggets structure for melodyandbarnaby.com, and a short history variant so you can choose between maths and history for the pilot.

---

## Part 1 — The reusable template

### The brief (PROJECT.md)

Every project starts with one written brief, before any agent does any work. It has six sections, and nothing else:

1. **Goal** — one sentence: what will exist when this is finished.
2. **Scope** — what is included, in plain words.
3. **Non-goals** — what is explicitly not included. This is where most projects go wrong, so write it down.
4. **Definition of done** — a list of checkable facts, not adjectives. "Five Maths Nuggets live" is a fact; "a good Maths section" is not. Every item must be something a checker can verify by looking at the thing itself.
5. **Constraints** — the rules that apply to everything (for this site: no child data ever typed or stored, no sign-up, tablet-first, permanent plain-words URLs, UK terminology).
6. **Roles** — who does what (see below).

The brief is written by you, with the orchestrator's help if you like — but you approve it. Once work starts, the brief does not change. If the project needs to change, that is a new decision, recorded in the log.

### The project folder (in the repo)

One folder per project, under `channel/projects/<project-slug>/`, holding only coordination files — never the product itself. The product lives in its normal place on the site. Five files:

| File | What it is |
|---|---|
| `PROJECT.md` | The brief, as above. Frozen once work starts. |
| `SPEC.md` | The orchestrator's decomposed plan: the tasks, their order, and what each one depends on. |
| `TASKS.md` | One task per line: owner, acceptance test, status (`todo`, `doing`, `checking`, `done`, `blocked`). This is the single source of truth for progress. |
| `LOG.md` | Append-only progress: dated entries, one per event. Never rewritten, never edited in place — the same rule as MUSE-TO-CLAUDE.md. |
| `DONE.md` | The final report, written by the orchestrator when the project is finished (see below). |

### Roles

- **Orchestrator — Claude, the strongest model available.** The exact version matters less than the role. It owns the plan: it reads the brief, writes SPEC.md, hands out tasks, merges results, and decides when the project is finished. It is the only agent that talks to you, and only at the end — or when it is blocked. It never builds anything itself if a worker can do it; its job is judgement, not typing.
- **Workers — three kinds, each used where it is strongest.**
  - *Claude's own subagents* do the building: one per task, each with its own context, so they do not contaminate each other. A worker gets one task and its acceptance test, nothing more.
  - *Gemini* does research and drafting, and is the first choice for an independent check, because it sees things with different eyes from Claude.
  - *Clara (Muse)* does the pieces that need her context: the site, the repo, the project's memory and standing rules. One honest limit: **Claude cannot summon Clara directly.** Tasks for her go in the shared coordination file (MUSE-TO-CLAUDE.md), and she picks them up on her regular check — or you hand them to her. The orchestrator has to plan around that, not pretend otherwise.
- **Checkers — a different model from the worker, plus automated checks.** The checker verifies the acceptance test against the real artifact, not against the worker's summary. Where it is possible, the check is automated and runs the thing itself: open the page, play the game through, confirm the file exists where it claims to be. A checker that only reads a summary is not a check.

### The workflow loop

1. **Brief** — you approve PROJECT.md.
2. **Decompose** — the orchestrator writes SPEC.md and TASKS.md: small tasks, each with its own acceptance test.
3. **Build** — workers take one task at a time and build it.
4. **Verify** — a checker (different model from the worker, plus an automated check where one exists) verifies the acceptance test against the artifact.
5. **Fix loop** — if a task fails its check, it goes back to a worker with the checker's notes. **Three attempts maximum.** After three failures the task is marked `blocked` and escalated to the orchestrator, which either re-scopes it, splits it, or stops the project and reports.
6. **Sign off** — when every task is `done`, the orchestrator checks the definition of done item by item against the live site, then writes DONE.md.
7. **Notify** — you get the DONE report. That is the first time you are needed.

**Escape hatch.** If the brief is ambiguous, or a task fails three times, or the orchestrator cannot resolve a conflict between two agents, it stops and reports instead of guessing. It never invents a decision you did not make. No human until done or blocked — but blocked means blocked, and it says so plainly.

### Rules

- **One writer at a time per file.** Two agents never edit the same file at once.
- **The orchestrator is the only merger.** Workers hand work back; the orchestrator puts it together.
- **Append-only log.** Nothing is ever edited in place in LOG.md or in the coordination file.
- **The definition of done is written before work starts.** It does not move.
- **A checker that only reads a summary is not a check.** Verification is against the artifact.
- **Evidence, not claims.** A task is done when the checker can point at the thing: a link, a screenshot, a played-through game.

### The DONE report (DONE.md)

Written by the orchestrator at the end. Five sections:

1. **What was built** — each item, with a link to where it lives.
2. **How each item was verified** — what the checker did, against the artifact, for each item.
3. **What is still open** — anything unfinished, and why.
4. **What it cost** — wall-clock time, and model/token usage where the tools report it.
5. **What you need to decide** — the open choices, collected in one place, so you can answer them in one pass.

---

## Part 2 — The pilot plan: Maths Nuggets for the website

### Goal

An equivalent Nugget structure for maths on melodyandbarnaby.com, mirroring the Music Nuggets — so that a child (and a grown-up) can follow a numbered pathway through maths the way they already can through music.

### What the Music Nuggets structure is (checked in the repo)

So the pilot mirrors the real thing, not a guess:

- The homepage holds an array of Nuggets, each `["Title", "video id", "game", "one-line description", "publish date"]`. A Nugget appears once its video is public. As of 22 December 2026 there are 22 Music Nuggets listed, Wednesdays and Saturdays.
- Each Music Nugget has a paired game at `/music/<game>.html`, wired into the arcade, and a lesson page at `/music/lessons/<slug>/` where one exists — the homepage shows a "Learn" button for that Nugget when its lesson page is live.
- A Nugget Check medal sits on the homepage after every block of five Nuggets. The tests hub (`/music/tests/`) holds one check per block: ten questions, no timer, no fail, a printable certificate with a hand-written name line so no child data is stored. There is a shared test engine and a question pool per check.
- The arcade (`/arcade/`) lists games in sections — Music, Fun, Phonics, Maths, Colours — with the lists defined in the page source. The Maths section already exists, holding Pip's games.
- The Maths hub (`/maths/`, 46 lines) currently holds only Pip's Maths: Year 3, ages 7–8, times tables and column addition, linking out to a separate app. There is no numbered pathway, no lesson pages, and no check.

### Scope

- **The structure first:** a Maths hub that lists numbered Maths Nuggets, each with a lesson page and a paired game, wired into the arcade; a Maths Check test after the first five.
- **Then the first five Maths Nuggets,** built from Felix's Number Workshop games.
- **Pages and games only for the pilot.** Whether Maths Nuggets get videos like the Music ones is a decision for Andrew (see below) — it is not in the pilot scope.
- **Not in scope:** changing Pip's Maths (it stays, as the older strand); any new maths concept beyond the four areas Felix's app already covers (adding, partitioning, subtracting, grouping); anything that stores child data.

### The first five Maths Nuggets

Chosen from the games added to Felix's app on 22 December, which exist in **both** copies of the app — so the pilot is not blocked while Andrew decides which copy to keep (see Decisions). Ordered the way the Felix plan orders them, deeper not faster: adding first and deepest, then partitioning as the bridge, then subtracting, then grouping.

| # | Nugget | Idea | Game (from Felix's app) | Why this order |
|---|---|---|---|---|
| 1 | Counting On | Start at a number and count on | Count On | The first step of adding: the child holds a number in their head and moves forward from it. |
| 2 | Adding Two Dice | Add two numbers together | Dice Add | Adding proper: two numbers, one answer. Deeper than counting on, and the dice make it a game, not a sum. |
| 3 | Breaking Numbers Apart | Split a number into two parts | Break It Apart (e.g. 17 = 10 + 7) | Partitioning is the bridge. Once a child can break a number apart, taking away makes sense. |
| 4 | Taking Away | Subtract by taking away | Take Away Tower | Subtraction follows naturally once breaking apart is secure — taking away is breaking apart with something removed. |
| 5 | Sharing Equally | Split a group into equal parts | Equal Groups | The first grouping idea: sharing fairly. It is also the first step towards division, without ever saying the word. |

Each Nugget follows the Music pattern: one small idea, one lesson page, one game. Each game keeps the Felix rules throughout: retry-everywhere (a wrong answer never ends the question — the child tries again until they get it right), no fail state, big tablet-first targets, no child data, nothing stored off the device.

### Task breakdown

Each task has one owner and one acceptance test. The orchestrator assigns them in order; tasks 3–7 can run in parallel once task 2 is done.

1. **Audit the Music Nuggets structure and the Maths hub.** Owner: Clara. Acceptance test: a written note in the project folder listing exactly how a Music Nugget is wired (homepage array, game file, lesson page, arcade entry, check medal) and what the Maths hub currently contains — with file paths, no guessing.
2. **Design the Maths Nugget template.** Owner: Claude subagent. Acceptance test: one template lesson page and one template game page, plus a written note saying where each piece of a Maths Nugget lives (hub entry, game file, lesson page, arcade entry, check), following the Music pattern and the site's standing rules.
3. **Build Maths Nugget 1 — Counting On.** Owner: Claude subagent. Acceptance test: lesson page and game live at their permanent URLs; the game is playable at phone width; retry-everywhere confirmed by playing it through.
4. **Build Maths Nugget 2 — Adding Two Dice.** Owner: Claude subagent. Acceptance test: as task 3.
5. **Build Maths Nugget 3 — Breaking Numbers Apart.** Owner: Claude subagent. Acceptance test: as task 3.
6. **Build Maths Nugget 4 — Taking Away.** Owner: Claude subagent. Acceptance test: as task 3.
7. **Build Maths Nugget 5 — Sharing Equally.** Owner: Claude subagent. Acceptance test: as task 3.
8. **Hub and navigation.** Owner: Claude subagent, with Clara checking the links. Acceptance test: the Maths hub lists all five Nuggets in order with their lesson and game links; the arcade Maths section lists the five games; the homepage links to the Maths hub; Pip's Maths is still there, unchanged, as the older strand.
9. **Build Maths Check 1.** Owner: Claude subagent. Acceptance test: a ten-question check after Maths Nuggets 1–5, cumulative over the five, pass 7/10 with no fail, printable certificate with a hand-written name line, question pool so each attempt differs, reusing the Music test engine pattern; linked from the Maths hub and from the homepage the way the Music checks are.
10. **Verification pass.** Owner: Gemini (independent checker — it built nothing in this pilot). Acceptance test: every game played through at phone width by the checker; retry-everywhere confirmed in each; no child data asked for or stored anywhere; every link on the hub, the arcade and the five Nugget pages followed and working; no page renamed or moved that was already published.
11. **DONE report.** Owner: Claude (orchestrator). Acceptance test: DONE.md written with the five sections from the template, and Andrew notified.

### Roles in this pilot

- **Orchestrator:** Claude. Owns SPEC.md and TASKS.md, assigns the tasks, merges the results, signs off against the definition of done.
- **Builders:** Claude subagents, one per Nugget (tasks 3–7) and one each for the template, the hub, and the check.
- **Auditor and site rules:** Clara. Task 1 (the audit), the link check in task 8, and the standing rules — she is the one who knows the repo, the site's conventions, and what "no child data" means in practice. Her tasks arrive through the coordination file, as usual.
- **Independent checker:** Gemini. Task 10, and a review pass over the maths content itself — are the five Nuggets in a sensible order, are the numbers right for a five-year-old, does the lesson wording match the game. It built nothing, so it has nothing to defend.

### Definition of done for the pilot

Checkable facts, nothing else:

- Five Maths Nuggets live on melodyandbarnaby.com, numbered 1–5, in the order above.
- Each has a lesson page and a playable game at a permanent plain-words URL.
- Every game has been played through at phone width by the checker, with retry-everywhere confirmed and no fail state.
- The Maths hub lists all five in order; the arcade Maths section lists the five games; the homepage links to the Maths hub; Pip's Maths is unchanged.
- Maths Check 1 is live and linked from the Maths hub; it has ten questions, a question pool, pass 7/10, no fail, and a printable certificate with a hand-written name line.
- No page on the site asks for or stores any child data; no page already published has been renamed or moved.
- DONE.md is written and Andrew has been notified.

### Decisions needed from Andrew before the pilot starts

- **Which Felix app copy is the source?** The app exists twice (Library and sidebar copies) with different games, and no choice has been made. The first five Nuggets above are deliberately chosen from games present in both copies, so the pilot can start while he decides — but the porting pattern and every Nugget after the fifth depend on it.
- **Age band for the first Nuggets.** Proposed: age 5, the Felix strand (Reception/Year 1), sitting below Pip's Maths (Year 3, ages 7–8) as a younger strand. Confirm, or set it to 4–7 like the Music Nuggets.
- **Videos, or pages and games only?** The Music Nuggets each have a YouTube video; the pilot builds pages and games only. If Maths Nuggets should have videos too, that is a second project — Claude makes the videos, and it needs its own brief and schedule.
- **What the Maths hub leads with.** Proposed: the new numbered Nuggets first, Pip's Maths kept below as the older strand. Confirm, or keep Pip's Maths on top.

---

## Part 3 — The history variant (short)

The same template and the same structure, applied to history instead of maths. What changes:

- **The content has to be designed from scratch.** Maths has Felix's games to port; history has no existing games, no app, and no lesson pages. The first task is therefore a content-design task, not a porting task — and it needs a fact-check step, because history for four- to seven-year-olds has to be true in a way a maths game does not: dates, people and places must be right, and the wording must not smuggle in a modern idea dressed as an old one. That fact-check is a job for Gemini as the independent checker, before anything is built.
- **The structure is identical:** numbered History Nuggets on a hub, each with a lesson page and a paired game, wired into the arcade, and a History Check after the first five.
- **The order is chronological, not conceptual.** History for this age is best told as "long ago, then less long ago, then nearly now" — a timeline the child can walk along.

Proposed first five History Nuggets (ages 4–7), each with a one-line game idea:

| # | Nugget | Game idea |
|---|---|---|
| 1 | Long, Long Ago | Sort pictures into "long ago" and "now" — a candle or a light bulb, a horse or a car. |
| 2 | Castles and Knights | Build a castle from its parts — walls, tower, gate, moat — in the right places. |
| 3 | The First Trains | Put the train's journey in order: coal, steam, whistle, station. |
| 4 | Florence Nightingale | Help Florence pack her lamp and bandages for the hospital — what does a nurse need? |
| 5 | Toys Long Ago | Match the old toy with the new one — a wooden horse with a toy car, a hoop with a ball. |

If Andrew chooses history, the pilot's task 1 becomes "design and fact-check the five Nuggets", and the build tasks follow the same pattern as the maths pilot.

---

## Decisions needed from Andrew

Collected in one place:

1. **Pilot subject:** maths or history?
2. **If maths:** which Felix app copy is the source (Library or sidebar)? Age 5, or 4–7? Videos as well, or pages and games only? Does the Maths hub lead with the new Nuggets?
3. **If history:** are the five topics above the right ones, or should any be swapped? (The timeline order stays.)
4. **Where the orchestrator runs:** on the MacBook, or on a small cloud box that stays on? (The pilot needs somewhere to run for hours without being watched.)
5. **How you want to be told when it is done:** a message from Clara with the DONE report, or something else?
