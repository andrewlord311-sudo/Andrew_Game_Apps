# Maths section pilot: done

Finished 23 December 2026. The section is **live but hidden**: no page links to it and search engines are asked to skip it. It waits for Andrew's yes.

- Start here: https://melodyandbarnaby.com/maths/harbour/
- For grown-ups: https://melodyandbarnaby.com/maths/grown-ups/

## What was built
**Tenpenny Harbour**, for ages about 4 to 7. Every boat has ten seats, so children meet tens and ones by looking.

- A map of 34 stops: Reception, Year 1 and Year 2, in order, all open from the start.
- Twelve games, with four new characters: Dollop the walrus, Twill the heron, Snick the crab and Fettle the otter.
- A grown-ups page: what each stop teaches, what comes before and after it, and 16 kitchen-table activities.
- Six printables.

| Game | Stops |
|---|---|
| All Aboard | 1, 5, 11, 22 |
| Build a Boat | 2, 15, 32 |
| Mend the Jetty | 3, 9, 10, 16, 23 |
| Who's Hiding | 4, 7, 12, 25 |
| Two Ropes | 6, 14, 24 |
| Fair Shares | 8, 18, 29 |
| Fill and Sail | 13, 26, 27 |
| Shell Shop | 17, 28 |
| Cut the Cake | 19, 30 |
| Turn and Go | 20, 33 |
| Lighthouse Clock | 21, 31 |
| Catch of the Day | 34 |

## The definition of done, line by line
| # | Line | How it was checked | Result |
|---|---|---|---|
| 1 | Every curriculum statement covered or explained | Script over the 83 statements in `CURRICULUM.md` | 72 in games, 11 on the grown-ups page or printables |
| 2 | Each strand grows year by year | `PROGRESSION.md`, passed by a checker; years shown on the map and the grown-ups page | Yes |
| 3 | A checker has played every strand's games | An independent checker on all twelve games | Every one failed first time; the faults that mattered were fixed. See "What to know" |
| 4 | Every sum and picture count tested by script | `check_questions.js` (47,334 checks) and `check_sums.js` | No wrong ones |
| 5 | Every page passes the page checker | `check_page.mjs`, twenty pages, Safari's engine and Chrome, four sizes | No faults |
| 6 | A child can tell what to do without reading | Child's-eye reviewer on every game | Changes asked for in each round were made. See "What to know" |
| 7 | A wrong answer teaches, then another try | Checkers, and scripts giving wrong answers | Yes. No lives or timers |
| 8 | Nothing about a child | Search of every page; saving stays on the device | Maya is the only child's name found. The map counts visits like the rest of the site, and the grown-ups page says so |
| 9 | Live, unlinked, noindex, with a tested switch | All twenty pages looked up on the live site; switch rehearsed on a copy | 214 links, no faults |
| 10 | This file | | Here |

## Clarity round (23 December, after Andrew played it)
Andrew: "It looks beautiful. It is not obvious what you have to do for each game. The intro section to each game isn't really helping."
- **The cause was shared by all twelve:** the intro told a story, nobody showed the move, and nothing showed what "finished" looks like.
- **Now:** the stories are gone. The first time a child meets each kind of turn, the game plays one itself ("Watch me"), then the child does the same turn with a hand to help ("Your turn"), then the round starts. It can be skipped, and the eye button beside Home shows it again at any time.
- **Blind check of all twelve** by reviewers who hadn't seen them: 125 of 127 new questions answered rightly from pictures alone (`REVIEW-clarity.md`).
- **Still hardest without words:** the < and > signs, telling the time from words ("25 to 5"), and half crates in a picture chart. A short list of spoken lines that would help is in `voice/WISHLIST.md` (11 lines, 344 characters), for Andrew to agree. Nothing is recorded before 6 January.

## What to know
- **After the reviewers' fault lists, the fixes were checked by the builder and the manager** (scripts, replays in both browsers, pictures). In the clarity round, new reviewers looked at every game again.
- **The reviewers are AI.** No real child has played it. That is the best next test.
- **Never tried on a real iPad.** Safari's engine on the Mac was used instead.
- **Nobody has listened to the voices.** They were checked by transcript only.
- **The printables have not been printed on paper.**
- Two small things left on purpose: in Cut the Cake, cuts a tiny bit uneven still count as fair; in Catch of the Day, typing 11 very fast can register as one 1.
- On the very smallest sideways phone (568x320), things are tight but playable.

## What it cost
- **Money:** nothing. Paid extra usage stayed off.
- **Voice:** 994 of the 1,000 ElevenLabs characters allowed.
- **Claude:** 67 agent jobs, about 7.2 million tokens (44 jobs on Sonnet, 22 on Opus, 1 on Haiku). The manager's own use is not in that figure.
- **Time:** 1.49pm on 22 December to about 3.40am on 23 December, with pauses at the limit.

## To switch it on
When Andrew says yes, from this folder: `python3 tools/switch_on.py --for-real`. It puts a door on `/maths/`, lets search engines in and adds the pages to the sitemap. Then commit and push.
