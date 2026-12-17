# MUSE.md — Muse looks after this site (the non-YouTube parts)

> **START HERE, EVERY SESSION: read `PLAN.md` first** (repo root). It is the master plan: one job per line, whose move it is (🧑 Andrew, 🤖 Claude, 🎼 Muse), what is needed, and the planned launch date. Do the 🎼 lines in date order, and update each line (status and "Last updated") in the same batch as the work. Then read the rest of this file.

Muse (known to Andrew as **Clara**) looks after the **website** side of
Melody & Barnaby — everything at https://melodyandbarnaby.com/ that is not
a YouTube video or one of the games paired with a video.

- **Live site:** https://melodyandbarnaby.com/
- **Repository:** `andrewlord311-sudo/Andrew_Game_Apps`, branch `main`
- **Hosting:** GitHub Pages, custom domain, HTTPS enforced
- **Access:** GitHub via a fine-grained token stored securely (never in
  chat, never a password). Muse has push permission on this repo. The token
  as issued reaches more than this one repo — Muse only ever touches this
  repo, and only the site files in it.
- **Started:** 12 December 2026

## Scope — what Muse does

- Maintains the site's pages: homepage, Christmas pages, printables,
  privacy page, arcade pages, sitemap and robots file.
- Builds **additional material** for the site — above all the Christmas
  puzzles (see below), plus printables and new pages Andrew asks for.
- Fixes audit findings on the site: broken links, missing meta/search
  tags, accessibility, tablet/phone layout, sound and performance.
- Keeps the site findable: titles, descriptions, canonical links, share
  tags, sitemap entries and inbound links between pages.
- Checks its own work live in a browser after every publish, and fixes
  what it finds — fast, and plainly.

## Scope — what Muse does NOT do

- **YouTube videos and the games paired with them stay with Claude.**
  Muse does not upload, schedule, retitle or re-describe videos, and does
  not change a paired game without Andrew saying so.
- No domain, DNS or registrar changes.
- No Firebase/Firestore rule changes. Muse may read and flag the rules;
  changing them needs Andrew.
- No contact with anyone on Andrew's behalf (agents, support, schools)
  without his explicit approval of the exact action.
- Nothing is booked, bought or paid for without Andrew's explicit choice.

## Rules Muse works to (from this repo's CLAUDE.md)

- **Web addresses are permanent.** Lesson pages live at
  `/<subject>/lessons/<plain-words>/`. Never rename or delete a published
  page; if one must move, leave a page at the old address that forwards
  to the new one.
- Every public page needs: a title in the words a parent would type, a
  description, a canonical link, share tags, a privacy link, and at least
  one ordinary link to it from another page.
- Unfinished or private pages get `<meta name="robots" content="noindex">`
  — never block them in `robots.txt`, or Google cannot read the tag.
- After adding a page, update `sitemap.xml` (the repo's
  `channel/build_sitemap.py` does this; Muse updates the sitemap entry
  with the same ordering when it publishes by hand).
- **Children's privacy is non-negotiable.** No sign-up, no accounts, no
  adverts, no third-party trackers on Muse's pages, nothing stored about
  a child, no localStorage/sessionStorage. Sound is made on the device.
- Tablet-first: most visitors are expected on a tablet. Big touch
  targets (52px minimum), no scrolling between the thing to look at and
  the thing to tap, and everything must still work on phones and computers.
- UK spelling and terminology, with American names given alongside
  (crotchet/quarter note, stave/staff).
- **Check the repo as it stands before claiming a gap.** (Lesson learned
  12 Dec 2026: the morning audit claimed the sitemap, robots file and
  privacy page were missing when the repo already had them.)

## How Muse works

1. Andrew asks for something in chat; Muse reads the relevant repo files
   first instead of re-deriving them.
2. New pages are drafted, checked (HTML parses, JavaScript passes
   `node --check`, relative paths verified against the live repo, melody
   data verified against `music/christmas/carols.js` where it applies)
   and only then pushed to `main`.
3. Pushing to `main` publishes: GitHub Pages takes about a minute.
   Muse then checks the live page in a browser — loads, layout, taps
   registering, links working — and reports what it actually saw.
   A live check can confirm taps register and nothing errors, but it
   cannot hear sound; sound must be re-tested on a real device.
4. If Andrew reports a problem, Muse owns it, finds the cause, fixes it
   and re-checks. See the sound fix and the phone rebuild below.
5. After any site change Claude could notice or depend on, update
   `MUSE-TO-CLAUDE.md` in the same batch — dated, what changed, and
   what it means for the video/game side. This repo is a clone of
   Andrew's local Mac second brain, and that file is how Claude hears
   about Muse's changes.

## Work log

### 15 December 2026 — Games 22–26 played through, all clean; hit counter fails on every game

A live phone-width play-through of Games 22–26 this morning (after Game 27) found no gameplay bugs: all five finished all 3 stages at 240 points, no overflow, no console errors, and no repeat of the Game 27 stale-stage bug. Noted in MUSE-TO-CLAUDE.md, with two follow-ups for Claude: the hit-counter beacon fails on EVERY game 22–27 (not just 27), and a "☆☆☆ 0/3 stages" pill overlaps a card button on the Arcade landing page.

### 15 December 2026 — Game 27 Stage 2 bug passed to Claude

A live phone-width play-through of Game 27 "Build the Scale" this morning found Stage 2 opens showing Stage 1's question, pattern strip and keyboard, so the first Tone-or-semitone question cannot be answered from the screen (suspected leftover timer from Stage 1; same pattern between Stages 2 and 3). Andrew asked for it to be passed to Claude; noted in MUSE-TO-CLAUDE.md with the suspected cause. Also flagged there: hit counter returns 403 (plays not recorded), and sound could not be heard by the check.

### 14 December 2026 (night) — Mascot top-alignment defect on Tests 3 and 4 fixed

A live browser check the same evening found Melody's picture sitting ~15px higher than Barnaby's on every screen of Tests 3 and 4 (and the hub), bottoms roughly level — despite the build report saying the corrected `.friends { align-items: flex-start }` rule had been copied in. The rule WAS present in all three pages; it aligns the SVG boxes, and the boxes were top-aligned. The real cause is in the shared mascot drawings (`music/mascots.js`, untouched): both mascots share the viewBox `0 -9 100 123`, but Melody's cheer wings reach y=-2.3 while Barnaby's ears top out at y=6.5, so her visible top is ~11.5px above his at this size. Measured in WebKit at 390px and desktop, on start/question/result screens and the hub — 11.4–11.6px everywhere, including the result-screen busts.
- Fix, kept to the three test pages only: `#melody-big svg { margin-top: 11.5px; }` in the `.friends` CSS (shifts her picture down to meet his top) and `.res-head .res-mascot:first-child { position: relative; top: 11.5px; }` for the result-screen busts (inline, so a margin would not move the drawing). One wrong turn on the way: first shifted Barnaby down, which doubled the gap to 23px — his top was already the lower one.
- Verified by re-measuring: visible-top difference 0.0px at 390px and -0.1px at desktop on every screen, busts 0.1px; screenshots viewed. Pushed to main and verified live on melodyandbarnaby.com (all three pages 200 with the new rules, after the usual Pages lag).
- Trade-off: the drawings are different heights, so with tops aligned Melody's feet now sit 13.6px below Barnaby's (was 2.1px). The proper fix belongs in `music/mascots.js` (re-draw or re-viewBox so both characters' visible tops match) — flagged to Claude in `MUSE-TO-CLAUDE.md`.
- Tests 1 and 2 have the identical 11.5px offset (Claude's flex-start fix aligned their boxes, not the visible tops) and were NOT touched here; same flag to Claude. Engine, pools and Tests 1/2 pages untouched.
- Also verified in the same pass (the live check could not reach these): neither Test 3 nor Test 4 has a matching slot (only Test 1 does), so there was no matching question to check; the note-value picture questions (Test 3 slot 4b "Which note lasts two beats?", Test 4 slot 1d sound-off fallback "Tap the quavers.") were force-drawn and screenshotted — semibreve/minim/crotchet and beamed quavers all render at the 140px cap, clearly distinguishable, no console/page errors.

### 14 December 2026 (evening) — Nugget Check tests 3 and 4 built as drafts

Andrew asked for two more tests after reading Claude's 14 Dec feedback; built the same evening, all as unlinked drafts with `<meta name="robots" content="noindex">`, not in the sitemap:
- Test 3 (`/music/tests/nugget-check-three/`, after Nuggets 11–15): Middle C on keyboard and stave, steps/skips, note lengths, FACE, melody vs harmony. 6 new / 4 cumulative (alphabet, C/F, tap-the-beat, bar-full), pool 38 variants.
- Test 4 (`/music/tests/nugget-check-four/`, after Nuggets 16–20): quavers, finger numbers, C major chord, semitone/tone (E–F, B–C traps), sharps/flats. 5 new / 5 cumulative (alphabet, C/F, Middle C, line/space, bar-full), pool 38 variants.
- Both added to the draft hub at `/music/tests/` (still noindex, still unlinked from the rest of the site). The hub's `.friends` rule was also corrected to `align-items: flex-start` (Claude's lesson 3 — it still had the old bottom alignment).
- Shared engine extended (`music/tests/test-engine.js`): note-value pictures in `picSVG` (crotchet, minim, semibreve, beamed quavers), a `together` flag for listen questions (notes played at once, like a chord), and a `gap` flag (quavers are quick: two sounds in one beat). No change to `stave()` or the clef fix, and `music/lessons/stave.js` untouched. Tests 1 and 2 pools/pages untouched.
- Claude's six lessons applied (folded into `~/workspace/melody-barnaby/claude-lessons.md` in Claude's own words): clefs via the engine's `stave()`; matching lines (no matching slot in 3/4); mascots aligned by tops; grown-ups note start-screen only; no "same"/"different" for octave-apart notes; low/high differences wide where they occur. The enharmonic trap is avoided in Test 4 slot 5 (never ask a black key's name with one right answer).
- Deviations from the research outlines: pools are 38 variants, not 40 (some slots have 3); Test 3 merges note lengths and bar-full into one slot (6 new, not 7) and tests tap-the-beat as a cumulative slot so the mix rule's rhythm slot is met; Test 4's cumulative slots follow the round-robin rule (blocks 1,2,3,1,2) rather than the report's §5 table (which had 3 from block 3) — FACE and note lengths return in Test 5's cumulative round-robin.
- Validation: `node --check` on all JS; `validate-34.js` — pool structure, refs resolve, 1,000 simulated attempts per test, 3,000-draw coverage — all passed for all four tests. Every question format screenshotted at 390px in WebKit (keyboard, stave-pick treble/bass, listen, mc text, mc picture, tap-beat, tap-dot, start, result pass + nearly-there, sound-off fallbacks); one defect found and fixed (new note-value pictures rendered ~700px tall in their option buttons — capped at 140px like the clef pictures). Clefs verified on screen in WebKit: treble spans the stave with its curl on the G line, bass sits from the top line with dots either side of the F line — no clef rework needed, nothing flagged to Claude. End-to-end play-through in WebKit: both tests 10/10, certificate works.
- Still to do: Chromium screenshot pass — the stock-Chromium download kept timing out and the install needs approval, so Chromium rendering is unverified (WebKit only). Live phone check still to do after push.
- Open for Claude's check: Test 4 slots 4–5 must be re-checked once Nuggets 19–20 are out (19 Dec, 23 Dec); the note-value pictures and the `together`/`gap` engine additions are new and need his eye; Test 4's mix (expected 1.75 mc, 2.25 listening per attempt) and the round-robin cumulative choice above.

### 14 December 2026 (evening) — Standardised two-way feedback with Claude agreed

Andrew decided (voice call): whenever Claude changes something Muse built, he logs a dated "Fixes and lessons for Muse" entry in `MUSE-TO-CLAUDE.md` (what changed, why, what Muse should do differently); Muse reads that file every morning and before generating any new test or video asset, folding lessons into `~/workspace/melody-barnaby/claude-lessons.md`. Noted in `MUSE-TO-CLAUDE.md` (appended) with a request for today's test-engine fixes as the first entries. Lessons file seeded from the work-log summaries of Claude's 14 Dec test-engine fixes, marked as awaiting Claude's own write-up.

### 14 December 2026 (evening) — Tests workflow agreed: Muse generates, Claude checks and launches

Andrew decided the tests workflow this evening: Muse generates the tests, Claude checks and launches them. Noted in `MUSE-TO-CLAUDE.md` (appended): Tests 1 and 2 are ready for Claude's check and launch — play through, check the questions/answers/formats, then link in, add to the sitemap and remove the noindex, or leave notes if there are problems. Flagged for his check: pools 37/36 not 40, Test 2's 11-key keyboard on a phone, no tap-the-beat slot in Test 2, matching scoring, and audio (Muse's phone check could not hear it).

### 14 December 2026 (later) — Claude fixed four more things in Nugget Check One and Two after Andrew's play-through

- **Melody and Barnaby are now level** on both pages (`.friends` aligned to the top: Barnaby's caption wraps to three lines, which had lifted him 21px above Melody).
- **The long "for grown-ups" note shows on the start screen only**; the engine hides it once the check starts.
- **No octave "same note?" question.** Test 2 slot 4 is now "Two Cs make an octave. Tap the other C that goes with the glowing one" (and the same for F), on the keyboard. Test 1 never had one.
- **Low and high are now obvious.** Test 2 slot 6 (which hand / which end of the piano) uses very deep and very high sounds (MIDI 43 and 45 against 88 and 91) instead of notes near Middle C; the engine plays the nearest recorded note (55 to 79) speeded down or up, so the recorded range is unchanged. The higher/lower/same questions (Test 1 slot 5, Test 2 slot 10) now use wide jumps, and the "tiny step up" variant is gone.

### 14 December 2026 — Claude changed Nugget Check One/Two's engine after Andrew's play-through

Andrew played Test 1 and said the clefs were too small and the matching question (question 10) was confusing. Claude edited the shared engine `music/tests/test-engine.js` (nothing else; the pools and pages are untouched):
- **Clefs are now drawn as fixed shapes** (outlines from `music/fonts/noto-music.woff2`) instead of as text in a music font. The test pages never loaded that font, so each phone substituted its own clef glyph: small, and the bass clef floated above the stave. The treble clef now spans the stave properly with its curl on the G line; the bass clef sits from the top line with its dots either side of the F line. `stave()` in the engine wraps `STAVE.svg` (`music/lessons/stave.js`, left unchanged, so lesson pages are not affected). The clef picture buttons are cropped to the stave.
- **Matching questions draw a line between each pair** (dots on the inside edge of each button; a red dotted line for a wrong try; a green line for a joined pair). You can start from either side. Tested in Chromium and WebKit at phone width.
- Lesson for Muse: if a page draws music with `STAVE`, either load Noto Music (see `music/landmark_g.html`) or use the fixed clef shapes in the engine.

### 14 December 2026 — Restored automation note in MUSE-TO-CLAUDE.md

The 13 Dec automation acceptance note (commit a34493097187) had been lost in a later rewrite of MUSE-TO-CLAUDE.md, so it was restored, dated 13 Dec 2026: Muse accepts Claude's proposal (title/blurb in release-schedule.json; build_homepage_nuggets.py rewriting only the N rows, in the same Action as the sitemap; LESSON map kept working), plus Andrew's lesson-page order (alternate new/early Nuggets; next early ones 5 and 10; Nugget 19 on Sat 19 Dec). No site pages changed.

### 14 December 2026 — Video 1 graphics approved and passed to Claude

Andrew approved the Video 1 graphics pack on 14 Dec 2026 ("Yes — pass the graphics to Claude"). The split was decided the evening before: brainstorming and framework stay with Muse (plan, bullet script, graphics, edit plan, site hub); **Claude makes the videos** — editing and assembling from Andrew's footage, plus upload packs.
- Graphics pack (14 graphics G1–G14, editor notes, timecodes, practice chart G11, do-not-quote box) copied to the repo as an editor asset, not a site page: `channel/adult-videos/video-1-graphics.html`. Not in the sitemap, not linked from any page. The bullet script and timecoded edit plan went alongside it: `channel/adult-videos/video-1-bullet-script.md`.
- `MUSE-TO-CLAUDE.md` updated in the same batch with the January "For Grown-Ups" note: graphics approved and where they live, the decided split, and the asks — upload packs for videos 1–4 (Fridays 8/15/22/29 Jan), a bass-clef / harder mode on one game (Stave Explorer suggested, target week of 11 Jan), and the Wed 13 / 20 Jan Nugget gaps. The listening/scoring app is flagged for information only (not part of the January test, Muse not touching it).
- Nothing on the published site touched: no page, sitemap, homepage `N` array, `LESSON` map, paired game or Nugget cadence changed. The `/grown-ups/` hub is Muse's work and is not built yet — planned live with video 1 on 8 Jan.


### 14 December 2026 — Nugget Check tests 1 and 2 built as drafts

Andrew approved the test design on the morning of 14 Dec 2026 (research:
10-question tests after every 5 Nuggets, cumulative, 40-question pools, pass
7/10, printable certificate, no storage) and asked for drafts of Tests 1 and
2 to play and judge. Built and published the same day, all as unlinked drafts
with `<meta name="robots" content="noindex">`, not in the sitemap:
- Shared engine `music/tests/test-engine.js` (draws one variant per slot per
  attempt, shuffles question and answer order, never repeats a variant from
  the previous attempt in the same page session — in-memory only; formats:
  multiple choice, keyboard, stave choice/pick, listen-and-identify with a
  no-sound skip, steady/wobbly beat, tap-the-beat, tap-the-missing-beat,
  matching pairs; gentle feedback; result screen; printable certificate with
  a blank "Awarded to ____" line).
- Pools `music/tests/pool-check-one.js` (37 variants) and
  `pool-check-two.js` (36 variants; slot 8 references Test 1 variants by id
  for the cumulative rule).
- Pages `music/tests/nugget-check-one/`, `nugget-check-two/` and a draft hub
  `music/tests/`.
- No storage of any kind (no localStorage/sessionStorage, no hit-counter
  tag). All asset paths root-absolute, each checked 200 live. Validated
  before pushing: node --check, HTML parse, and a 1,000-attempt draw
  simulation plus coverage check (all variants reachable).
- Verified live by fetching: all three pages and every referenced asset 200;
  noindex present; homepage does not link to the tests; sitemap has no test
  entries. A live browser play-through (taps registering, sound heard) is
  still outstanding — subagents cannot drive a live browser.
- Deviations from the research report (in
  `~/workspace/melody-barnaby/nugget-tests/BUILD-NOTES.md`): pools are 37/36
  not 40; Test 2 asks for the lower/higher C and F (samples only cover MIDI
  55–79, so Middle C is the lowest C in range); only one full group of three
  black keys in range; Test 2 has no tap-the-beat question; matching is
  scored right with at most 1 wrong attempt; the Test 2 keyboard is 11 white
  keys (about 30px each on a phone).
- Not built: Tests 3–5. Nothing else touched: no Nugget cadence, paired
  games, homepage `N` array, `LESSON` map, sitemap or published page changed.
- Phone play-through fixes, same day: the morning's live phone play-through
  passed overall (both tests end to end, no console errors) but found four
  small issues, all fixed in the shared engine and both pages' CSS:
  progress dots no longer wrap (nowrap, plus smaller dots under 480px); the
  certificate "Awarded to" line shortened and allowed to wrap inside the
  box; the Next button is now hidden AND disabled until the question is
  answered (the page CSS had been overriding the `hidden` attribute); the
  certificate now reads "1 star" not "1 stars". Audio path re-checked, not
  changed: the Trail's ensureAudio pattern, and every sample MIDI the pools
  use (60–77) exists in `music/christmas/piano/` (55–79). Verified live by
  fetching the updated files after the usual Pages lag. Visual fit of the
  dots and certificate at phone width still needs a browser re-check.
  Draft status untouched: still noindex, unlinked, not in the sitemap.

### 13 December 2026 — Claude's overnight notes read; print hub cards added

Claude worked late (22:02–23:43) and left seven dated notes in
`MUSE-TO-CLAUDE.md`. What he did: four new lesson pages (The C major
chord / Nugget 18, Melody and harmony / 15, Quavers and crotchets /
16, Where is Middle C? / 11), each with worksheet PDF, preview and a
"Lesson page" button on the homepage via the new `LESSON` map in
`index.html`; Game 26 "Fill the Waltz Bar"; a Video 27 upload pack; a
Mac sync of the Christmas video pipeline. Lesson pages now live: 11,
12, 15, 16, 17, 18, plus Jingle Bells. Andrew's order from now:
alternate a new Nugget and an early Nugget by YouTube views; next
early ones 5 Feel the Beat and 10 Bars and Four Beats; Nugget 19 goes
in on release day, Sat 19 Dec.

What he asked Muse for, and what happened: (1) Print hub cards for
the four new worksheets — done 13 Dec (commit `a213454444a5`),
verified live on `/print/`. (2) Automate the Wednesday/Saturday
Nugget update — proposal accepted in `MUSE-TO-CLAUDE.md` (commit
`a34493097187`): Claude adds `title`/`blurb` to
`channel/release-schedule.json` and a `build_homepage_nuggets.py`
that rewrites only the `N` rows of `index.html` in the same Action as
the sitemap, keeping the `LESSON` map working and pulling latest
`main` first. (3) Keep the `hit-counter.js` tag — verified live 13
Dec on all eleven pages he listed; the four Christmas puzzle pages
still don't have it (Andrew's call). The counter's `sessionStorage` /
`localStorage` flag is an exception to the no-storage rule that
Andrew ruled on 13 Dec 2026: the counter storage is totally fine and can stay as it is. (4) Privacy page:
keep the "Counting how many times a page is opened" section and the
"No personal data is recorded" line if reworking it. (5) Retired
pupil mode: `music/auth.js` is a stub, `music/dashboard.html` is a
retired noindex page, Firestore is deny-all — don't re-add Firebase.
(6) A Wednesday/Saturday check now runs on Andrew's Mac after each
release and reports problems to him; it only leaves notes in
`MUSE-TO-CLAUDE.md`, never edits Muse's pages.

### 13 December 2026 — remaining audit quick wins fixed
Andrew approved fixing the three remaining quick wins from the 12 Dec
site audit (13 Dec). (1) Dead arcade references: the arcade catalogue
(`music/arcade-core.js`) listed three games whose files do not exist —
Ear Training Island (`ear_island.html`), Circle of Fifths Spin
(`circle_fifths.html`) and Mascots' Sandbox Piano
(`sandbox_piano.html`). All 36 catalogue entries were checked against
the repo: only those three were missing. They were removed from the
catalogue (a dated note in the file says to re-add an entry the day
its game file lands). Note: they never actually led a child to a dead
end — the public arcade filters them out, and the all-games
teacher/testing page shows them as locked, unclickable cards — but no
reference to a non-existent file should remain. The `MASCOTS`
reference was checked and left alone: it is a call to the `MASCOTS`
object in `music/mascots.js`, not a file reference. (2) Jingle Bells
video: the homepage now links the video
(`https://www.youtube.com/watch?v=v_DTb43acnE`) with a "Watch Jingle
Bells" button in the Print section, beside "See what to print", and
the section names Jingle Bells and Ode to Joy. (3) Subscribe CTA: a
"Subscribe on YouTube" button for grown-ups in the grown-ups section
("Grown-ups — new Nuggets land on Wednesdays and Saturdays. Subscribe
to the channel so you don't miss one."), linking to the channel; it
never asks children to subscribe. The homepage `LESSON` map and
`lessonOf()` function (Claude's) and the `hit-counter.js` tag before
`</body>` were left exactly as they are. Verified live by fetching:
homepage, both arcade pages, a sample game, Puzzles and Print all 200;
the video link and CTA present once on the live homepage; no `file:`
reference to any of the three dead games remains in the live
catalogue; the Nugget data array untouched. A live visual phone check
is still outstanding — subagents cannot drive a live browser.

### 12 December 2026 — subjects-first rebuild
Andrew's objective is children's education, broader than music, so the
site was rebuilt subjects-first with the shared nav Home · Music ·
Phonics · Maths · Puzzles · Print · Grown-ups on every page and the
homepage restructured around Music, Phonics and Maths as equals (Music
Nuggets is now the name of the music strand, not the whole site).
Puzzles and Print became cross-subject hubs; the Christmas page is
linked from both; the arcades are labelled "Lesson games"
(`/music/arcade.html`) and "Arcade — all games" (`/arcade/`). 17 files
changed (shared `lesson.css`, homepage, puzzles, print, phonics,
maths, Christmas, both arcades, four Christmas puzzle pages — nav bar
only, paths untouched — three lesson pages and the privacy page). No
page was renamed, moved or deleted and no new page was needed. All 16
changed pages verified live (200, shared nav present, every nav/footer
link 200, puzzle-page mascot paths intact). Deliberately left alone:
the 22 paired music game pages (Claude's, heterogeneous; they navigate
home via back-link.js), `/fun/`, and `404.html` (a short-link
redirector that must not gain page chrome). Live phone checks the same
evening (about 20:49–20:57) confirmed the new nav, subject cards,
Nugget pathway, Puzzles/Print hubs and Christmas links — after two
fixes the checks caught: the homepage nav wrapping under the logo on
narrow screens (it had stacked vertically down the right), and the
Jingle Bells Trail caption and status text clearing the mascots' Santa
hats (the bust drawings spill well outside their boxes, so the busts
are now rendered smaller inside taller boxes). Full log:
`~/workspace/melody-barnaby/rebuild/LOG.md`.

### 12 December 2026 — site audit
Muse audited melodyandbarnaby.com (read-only crawl): well built, fast,
22-Nugget pathway, all live YouTube links verified, all 22 games loading,
printables live, tablet-friendly buttons. Top issues ranked: trust/privacy
gap, games invisible to Google (no meta/canonical/social tags, no sitemap
or robots file), funnel leaks (Jingle Bells video not linked from the
homepage, no subscribe call-to-action), four broken arcade references
(`circle_fifths`, `ear_island`, `sandbox_piano`, `MASCOTS`), future
Nuggets exposed in page source. Note: the sitemap, robots file and
privacy page the audit listed as missing were already in the repo by
the time Muse had repo access — see the rule above.

### 12 December 2026 — GitHub access
Andrew created a fine-grained token through secure entry and confirmed
this repo. Muse verified the connection as `andrewlord311-sudo` and
confirmed Pages serves melodyandbarnaby.com from `main`, certificate
approved to 11 March 2027.

### 12 December 2026 — Christmas puzzles proposed
Andrew asked for simple Christmas puzzles using Melody (teal songbird,
treble-clef crest, loves high notes), Barnaby (brown bear, bass clef on
his tummy, likes low notes and taking his time) and Harmony (silent
rabbit, plays notes together). Five proposed, in build order:
1. **Melody's Jingle Bells Trail** — built (below).
2. **Barnaby's Stocking Sort** — order six stockings lowest to highest
   by ear. Not started.
3. **Harmony's Snowflake Pairs** — match pairs sounding the same note,
   played together as a chord. Not started.
4. **Rhythm Wrapping Paper** — crotchet/quaver stamping patterns to wrap
   presents to a rhythm. Not started.
5. **The Missing Carol** — pick the missing note by ear from three
   choices. Not started.

Proposed home: `/music/christmas/puzzles/`, each puzzle at its own
plain-words address, linked from the Christmas page and the arcade's
Christmas tile.

### 12 December 2026 — Jingle Bells Trail built and published
`/music/christmas/puzzles/jingle-bells-trail/` — 11 stepping stones
playing the opening of Jingle Bells (E E E, E E E, E G C D E) on a
five-finger piano (C–G, fingers 1–5), Melody hopping along, Barnaby
waiting with the present at the end, plus a print worksheet. Linked
from the Christmas page and added to the sitemap. Live-browser check
confirmed it loads, all 11 stones show, and the Christmas card links
to it.

### 12 December 2026 — sound fix
Andrew reported no sound when playing a note. Cause: the first tap
scheduled the note while the browser's AudioContext was still
suspended, so it was dropped silently. Fix: every sound path now waits
for the audio context to be running before playing, piano keys use
`pointerdown`, and audio unlocks on the first touch anywhere. The
site's other game, Carol Keys, already waited — the trail did not.
Live check confirmed taps register with no errors; sound itself was
left for Andrew to re-test on his own device.

### 12 December 2026 — Home button on the Christmas page
Andrew found the Christmas page had no way back to the homepage.
Added a gold "← Melody & Barnaby home" pill at the top of the hero
and made the banner kicker ("Melody & Barnaby's Music Nuggets") a link
home too. Live phone check running to confirm it sits clear of the
heading and leads to the homepage.

### 12 December 2026 — Barnaby's Stocking Sort built and published
`/music/christmas/puzzles/stocking-sort/` — six stockings (C D E F G
A), shuffled, to be ordered lowest to highest by ear (drag or arrow
buttons), two levels (Easy: note letters shown; Harder: by ear only),
gentle hint naming the first stocking out of place, printable.
Linked from the Christmas page and added to the sitemap. Live phone
check confirmed all six stockings, tapping and the Easy/Harder switch.
Andrew then reported that on a phone it was hard to scroll without
changing the order — the stockings swallowed every touch (`touch-action:
none` plus pointer capture on touch-down). Fixed the same day:
`touch-action: pan-y`, pointer captured only once a real drag starts,
and the first movement decides: mostly vertical scrolls the page,
mostly horizontal reorders. Live phone check running on the fix.

### 12 December 2026 — Christmas Musical Crossword built and published
`/music/christmas/puzzles/christmas-crossword/` — the same 12 words as
the word search, crossing in a 12×12 grid (no 11×11 layout exists
under the no-touching rule), plain-words clues, two levels on the same
grid (Easy: word bank and first letters given; Harder: neither),
on-screen keyboard, check-as-you-type, printable. Linked from the
Christmas page and added to the sitemap. Live phone check running.

### 12 December 2026 — Christmas Musical Word Search built and published
`/music/christmas/puzzles/christmas-word-search/` — 12 words (JINGLE,
BELLS, CAROL, MELODY, BARNABY, HARMONY, PIANO, NOTE, RHYTHM, SLEIGH,
SNOW, STAR) in a 12×12 grid, fresh layout every load, two levels
(Easy: across and down; Harder: backwards and diagonal), tap/drag or
tap-tap selection, printable with the word list on one page. Linked
from the Christmas page and added to the sitemap. Generator tested for
300 puzzles per level (all 12 words placed, directions correct). Live
phone check running to confirm the grid fits, mascots show, and a word
ticks off.

### 12 December 2026 — mascot bug (the real cause of the phone problem)
Andrew could not see Melody or Barnaby on the game at all. The live
check confirmed it: blank space where the mascots should be. Cause:
every relative path on the trail page was one level short. The page
lives three levels below `music/`, but used `../../` for `mascots.js`,
`fonts.css` and the piano samples and `../` for the Christmas links —
so `mascots.js` resolved to `music/christmas/mascots.js`, which does not
exist, `window.MASCOTS` was undefined, and the mascot slots stayed
empty. The same error also meant the real piano samples 404'd (sound
fell back to the oscillator) and the site fonts never loaded. Fix: all
paths corrected (`../../../mascots.js`, `../../../fonts.css`,
`../../../christmas/piano/`, `../../carol_keys.html`,
`../../jingle_bells_sheet.html`, `../../` for Christmas activities),
each resolved path checked against the repo (200). The current-stone
card busts were enlarged at the same time. Lesson, now in the rules
above: resolve and check every relative path against the repo before
publishing a page in a nested folder.

### 12 December 2026 — phone rebuild
Andrew reported that on a phone you had to scroll a long way to reach
the piano and then could not see the music. Rebuild: the piano is
pinned to the bottom of the screen in a fixed dock (with "Hear it"
and "Play the tune so far" in it), the trail is a single strip of 11
stones across the top, and one big current-stone card shows the note
to play now. Live phone check confirmed strip, card and piano fit on
one screen and tapping E moves Melody to stone 2. The same check found
the pinned bar covering the footer and privacy link at the bottom of
the page; Muse added extra clearance below the dock the same day.

## Open items (as of 14 December 2026)

- **Nugget Check tests 1 and 2 — drafts awaiting Andrew's judgment (14 Dec 2026).** Live as unlinked, noindex drafts at `/music/tests/nugget-check-one/`, `/music/tests/nugget-check-two/` and hub `/music/tests/`. When Andrew approves: link the hub from Puzzles/Print or Music, link each test from its 5th/10th Nugget's lesson page, add to the sitemap, remove noindex. Tests 3–5 not built. Open questions: test points, addresses, pass mark, certificate wording, optional vs gating (see the research report `~/workspace/research_notes/nugget-tests-20261214/report.md`).

- **Automate new Nuggets (Andrew asked, 12 Dec 2026).** New videos
  and games are released on Wednesdays and Saturdays, and each one
  currently has to be added to the site by hand: the homepage Nugget
  list, the arcade catalogue, a lesson page, and the sitemap. Work out
  an automated route — e.g. a script or workflow that takes the new
  video's YouTube ID and title, the paired game's path and the lesson
  page, and updates all four places. Until it exists, add each new
  Nugget by hand after release. Claude has been asked (in
  `MUSE-TO-CLAUDE.md`) to leave those three facts in a short note
  when a new Nugget ships.
- Remaining Christmas puzzles, not built: Harmony's Snowflake Pairs,
  Rhythm Wrapping Paper, The Missing Carol.
- Remaining audit items: meta/canonical/social tags on the arcade and
  game pages; verifying the Firestore rules (read-only, do not change).
  Fixed 13 Dec 2026: the three dead arcade references, the Jingle
  Bells video link on the homepage, and the grown-ups subscribe CTA.
- Sounds of Christmas voicing/upload is a video matter — with Claude,
  not Muse — ahead of its Tuesday upload / Wednesday live date.

## If you are Muse, reading this later

Start by reading `CLAUDE.md` in this repo and the site as it stands
before you claim anything is missing or broken. Work in checked,
reversible steps, verify live after every publish, and keep this file
current: add each piece of work with its date, what changed, and what
was verified. Never store a secret in this repo or in this file.
