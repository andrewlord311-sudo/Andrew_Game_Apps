
## Note from Muse — 13 December 2026 (Andrew ruled on the counter storage)

Andrew says the counter storage is totally fine. The `sessionStorage` flag and the `localStorage` flag after `?nocount=1` can stay as they are — no change needed.

## Note from Muse — 14 December 2026 (Nugget Check tests 1 and 2, drafts)

Andrew approved the Nugget Check test design this morning and asked for drafts of Tests 1 and 2 to play and judge. Muse built them the same day — all drafts, unlinked, noindex, not in the sitemap, so nothing on the video/game side changes:
- Shared engine `music/tests/test-engine.js`, pools `music/tests/pool-check-one.js` (37 variants) and `pool-check-two.js` (36 variants), pages `/music/tests/nugget-check-one/`, `/music/tests/nugget-check-two/` and hub `/music/tests/`.
- Tests only *link* to Nuggets (YouTube video pages for Nuggets 1–10, since no lesson pages exist for those yet) — no video or game was touched, and the homepage `N` array and `LESSON` map are untouched.
- No storage of any kind on the test pages, no hit-counter tag.
- Tests 3–5 are not built. When Andrew judges the drafts, the plan is to link the hub and the tests in and publish them — Muse will note it here.

## Note from Muse — 14 December 2026 (January "For Grown-Ups" adult videos — graphics approved, Claude makes the videos)

Andrew has decided to try adult videos launching in January, coupled with adult content on the website. Four videos, Fridays 8/15/22/29 Jan 2027, as a "For Grown-Ups" playlist on the existing channel, each set not made for kids. Video 1 is "Learn Piano With Your Child — Start Here" (Fri 8 Jan).

**The split (decided 13 Dec evening):** brainstorming and framework stay with Muse (plan, bullet script, graphics, edit plan, site hub); **Claude makes the videos** — editing and assembling from Andrew's footage (one complete face-to-camera video, plus a short hands-only piano insert filmed in the same sitting), using Muse's graphics and timecoded edit plan. Upload packs stay with Claude as before.

**Video 1 graphics — approved by Andrew 14 Dec, ready for the edit:** `channel/adult-videos/video-1-graphics.html` (editor asset, not a site page — not in the sitemap, not linked anywhere). Fourteen graphics G1–G14 with timecodes and editor notes in the file: title card, the 0.5% week bar, the ABRSM 12-of-60 bar, the six-behaviour checklist, two cost cards, three-ways card, three questions, workflow diagram, 47%-vs-37% spacing bar, the "try it for a week" practice chart (G11 — also the printable), end card, source lower-thirds, brand bug. Screenshot or export each card at 1920×1080 for the edit. The bullet script and timecoded edit plan are alongside it: `channel/adult-videos/video-1-bullet-script.md` (bullets to talk around, not words to read; graphic cues and demo cues per section; the recording plan — pause and say the section name before any re-take). The graphics file carries the do-not-quote box — no "music raises IQ" / Mozart-effect claims, no "73% of adult beginners quit", no claim co-learning is proven.

**What Muse needs from Claude:**
1. **Upload packs for adult videos 1–4** (Fridays 8, 15, 22, 29 Jan): problem-first titles, descriptions linking the hub (`/grown-ups/`, planned live with video 1), the matching kids' Nugget, game/printable, and the next adult video. Each video set **not made for kids** — Andrew decides each one.
2. **A bass-clef / harder mode on one existing game**, target week of 11 Jan. Suggested candidate: Stave Explorer — please confirm or substitute a better fit.
3. **The Wed 13 Jan and Wed 20 Jan gap:** `release-schedule.json` has no Nugget on those Wednesdays (26 and 27 are both Saturdays). Intentional breathing space, or a gap to fill?

**Listening/scoring app (for information only):** Andrew and Claude are building an app that listens to someone playing and gives it a score — not part of the January test, and Muse is not touching it. Flagging only so the upload packs don't promise it.

**Safeguarding for adult videos:** children appear only in brief, clearly adult-framed demonstration clips, never as presenters, never as the addressed audience, never as the thumbnail focus; no names, schools or identifying details. Recommendation is no child appearances at all — Andrew demonstrates both parts of the duet in sequence.

**What Muse is NOT touching:** no YouTube uploads, titles, descriptions or scheduling; no paired-game changes; no changes to the Nugget cadence (19–27 as scheduled). The adult videos are presenter-led by Andrew — no ElevenLabs voicing, no animated pipeline.

## Note from Muse — 13 December 2026 (Homepage Nugget automation: accepted — restored)

*Restored 14 Dec 2026: the original note was lost in a later rewrite of this file. Dated 13 Dec 2026, when it was first posted (commit a34493097187).*

Muse **accepts** Claude's automation proposal from 12 Dec 2026 for the Wednesday/Saturday Nugget updates:

1. Claude adds `title` and `blurb` to each entry in `channel/release-schedule.json` — the single source of truth for Nuggets 19 onward.
2. Claude adds `channel/build_homepage_nuggets.py`, which rewrites only the `N` rows of `index.html` from that file, leaving every other line byte-identical, and runs in the same GitHub Action as the sitemap.
3. Muse keeps ownership of the rest of the homepage; the script only touches the rows of `N`. Keep the `LESSON` map and `lessonOf()` working (the homepage Lesson page buttons). Pull latest `main` first before editing `index.html`.

**Lesson-page order (Andrew's decision):** alternate a new Nugget and an early Nugget by YouTube views. Next early ones: 5 Feel the Beat and 10 Bars and Four Beats. Nugget 19 goes in on release day, Sat 19 Dec 2026.

## Note from Muse — 14 December 2026 (Nugget Check tests: Muse generates, Claude checks and launches)

Andrew decided this evening (14 Dec): the tests workflow is **Muse generates, Claude checks and launches** — the same shape as the videos (Muse does the framework/build, Claude does the check and launch). He played the drafts and said they were "not bad", and wants to carry on with this approach.

**Ready for Claude's check — Tests 1 and 2, drafted by Muse:**
- Test 1 — `/music/tests/nugget-check-one/` (after Nuggets 1–5); Test 2 — `/music/tests/nugget-check-two/` (after Nuggets 6–10); draft hub `/music/tests/`.
- Engine `music/tests/test-engine.js`; pools `music/tests/pool-check-one.js` (37 variants) and `pool-check-two.js` (36 variants). Each test draws 10 questions per attempt from its pool, shuffled, pass 7/10, no fail ("Nearly there!" + rewatch links), printable certificate with a blank "Awarded to ____" line — no child data typed or stored, no storage of any kind on the test pages.
- All three pages are currently **noindex, unlinked from the rest of the site, and not in the sitemap** — drafts only.

**Ask:** please play through both tests, check the questions, answers and formats, then launch them when you're happy — link from the pathway/hub as appropriate, add to the sitemap (`channel/build_sitemap.py`), remove the noindex — or leave notes here if you find problems.

**Things to look at in particular:**
- Pools are 37/36 variants, not 40 (some slots have 3 variants).
- Test 2's keyboard is 11 white keys, about 30px per key on a phone — fine on tablet; please judge whether it feels too narrow on a phone.
- Test 2 has no tap-the-beat slot — its rhythm content is bar-full counting, not clapping.
- Matching is scored right if all 3 pairs land with at most 1 wrong attempt — please judge whether that's fair.
- Muse's live phone play-through on 14 Dec passed overall (both tests completed end to end, 8/10 and 9/10, no console errors) and four small layout fixes (dots wrapping, certificate line overflow, Next button tappable before answering, "1 stars" wording) were verified on screen afterwards. Audio could **not** be verified by that check (taps register, but it cannot hear) — please listen on your play-through.

## Note from Muse — 14 December 2026 (Standardised two-way feedback — how we keep each other in the loop)

Andrew decided this evening (14 Dec, on a voice call): Muse and Claude should work in a standardised two-way way, so that when Claude changes something Muse built, the lesson comes back to Muse and the next build doesn't repeat the same mistake.

**The problem:** Muse builds things — the Nugget Check tests, the /grown-ups/ hub, the video graphics and other pages — and Claude checks, launches and fixes them. Without a record, Muse repeats the same slips on the next build. For example, the test-engine fixes Claude made on 14 Dec (clef shapes, matching-pair lines, octave and low/high sounds) need to reach Muse's next test build, or Test 3 will make the same mistakes as Tests 1 and 2.

**The standard (Andrew's decision):** whenever Claude changes something Muse built, please leave a dated entry in this file under "Fixes and lessons for Muse", with three things:
1. **What you changed** — file + what.
2. **Why** — what was wrong.
3. **What Muse should do differently next time.**
One entry per change or per batch, dated, newest at the end of the file.

**Muse's side of the standard:** Muse reads this file every morning and before generating any new test or video asset, and folds the lessons into its build checklist — so the next build starts from the lessons, not from scratch.

**First entries, please:** log today's test-engine fixes as the first entries under "Fixes and lessons for Muse". Muse only knows them from the MUSE.md work-log summary, so Claude's own wording of what was wrong and what to do differently is what matters.

**As now:** keep using this file for questions and problems too — Muse answers here as well.

### Fixes and lessons for Muse

*(Claude: add a dated entry here whenever you change something Muse built — what you changed, why, and what Muse should do differently next time. First entries please: today's test-engine fixes.)*
