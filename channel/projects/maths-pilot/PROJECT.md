# Maths section pilot: the brief

**Status: team built, work NOT started.** Starts only when Andrew says go. Set up by Claude, 22 December 2026, using Muse's template in `../multi-agent-pilot/`.

## Goal
A maths section for melodyandbarnaby.com that takes a child from first counting to the end of Key Stage 1 (ages 4 to 7), and that a child begs to go back to.

## What Andrew asked for (22 Dec 2026)
- A maths version of the music teaching on the website, which becomes the maths section.
- Research the UK curriculum up to the end of KS1 first.
- **Follow the way the curriculum grows from Reception, through Year 1, to Year 2.** The section is built on that progression, not just checked against it.
- Decide whether Nuggets is the right shape, or something else.
- Make full use of little games. Make it look incredible to a child.
- A few new charismatic characters, as with Melody and Barnaby.
- Everything checked. Videos only if they are needed. No YouTube work.
- Occasional Telegram updates: tokens, progress, number of agents.
- **Don't check anything with Andrew. He sees it when it is finished.**

## Scope
- Reception, Year 1 and Year 2 maths (England), wording that also works abroad.
- A maths home page, a path through the ideas, games, short animated explanations, printables, a page for grown-ups on each big idea, and a friendly check or two.
- New characters, drawn as code (SVG) so they can move.

## Not in scope
- YouTube, Shorts, Instagram. Accounts, adverts, payments. Year 3 and above.
- Changing the music pages or games, or Pip's Maths (it stays, as the older strand).

## Definition of done
Each line is checked against the real page, not a report.
1. `CURRICULUM.md` lists every statutory KS1 maths statement and the Reception goals, each with its source link. Each one is either covered by a named activity or marked as left out, with the reason.
2. `PROGRESSION.md` shows each strand growing year by year (Reception, Year 1, Year 2): what is new, what it builds on, and which activity teaches it. Every activity has a place on it, and none needs an idea the child hasn't met yet. On the site, a child moves along that path and a grown-up can see which year each activity belongs to and what comes before and after.
3. Every strand of the KS1 programme of study has at least one game that a checker has played to the end.
4. Every sum, answer and picture count has been tested by a script over the full range of questions, with no wrong ones.
5. Every page passes `check_page.mjs` in Safari's engine and Chrome at tablet, phone and computer sizes: no errors, nothing off the side, no small buttons.
6. The child's-eye reviewer can tell what to do on every screen without reading.
7. A wrong answer always teaches, then lets the child try again. No lives, no timers, no "wrong".
8. No real child's name, school, place or photo. Nothing about a child is typed in or sent anywhere.
9. The pages are live at their permanent addresses but **unlinked and noindex**, with a tested one-step switch ready for Andrew to say yes to.
10. `DONE.md` says what was built, how each part was checked, what is open and what it cost.

## Limits
| Limit | Rule |
|---|---|
| ElevenLabs | 1,060 characters left on 22 Dec. Stop at **1,000 spent** (raised to 1,344 on 23 Dec for the 11 agreed lines in `voice/WISHLIST.md`, not before 6 January), counting every character sent. Only the manager may voice. When it runs out, voicing pauses until the refresh and the silent work carries on. |
| Claude plan | Andrew is on Pro, which has a 5-hour limit. **Work right up to 100%** (Andrew, 22 Dec 2026; replaces the 80% and 90% rules). Keep the job board current, commit after each finished piece, and always have a wake-up set for just after the reset. After a cut-off, look at what an interrupted agent left on disk before starting it again. Never turn on paid extra usage. |
| Agents at once | 3 at most |
| Fix rounds | 3 per job, then the manager re-scopes it or drops it and says so in `DONE.md` |
| Decisions | The manager decides and logs it. It stops for Andrew only if something would cost money, can't be undone, or puts a child's privacy at risk. |

## House rules
Read `CLAUDE.md` (addresses, page rules) and "House rules for the games" in `channel/non-music-apps-brief.md`. Also:
- Don't claim that any page is approved by, or matches, a school scheme or curriculum.
- Original characters and pictures only.
- This repo is public and its history is permanent, these notes included.
