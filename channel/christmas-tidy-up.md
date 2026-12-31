# Christmas tidy-up checklist (Sat 26 Dec 2026)

Drafted by Claude, 20 Dec 2026. **Approved by Andrew 20 Dec 2026: Muse to go ahead.** **Rule: keep everything, stop promoting it.** Nothing is deleted, so the Christmas pages keep their search traffic and families can find them next December. After Boxing Day the homepage, print page and descriptions lead with January and the keyboard page instead.

## 🧑 Andrew
- [x] **A6:** switch the Instagram bio link back to the games (phone app only). Done 30 Dec.
- [ ] OK this checklist, or say what to keep promoting.

## 🎼 Muse: the website
- [x] **Homepage (`index.html`):** the puzzles card (line ~291) says "including four Christmas puzzles". Reword so it leads with the puzzles in general, no Christmas mention. The print card (line ~300) says "Jingle Bells and Ode to Joy": make it "piano sheets" and add Twinkle, We Three Kings and Auld Lang Syne. Move or replace the "Watch Jingle Bells" button with the keyboard page link (once live). — ✅ Done 26 Dec: puzzles card reworded, print card now "Piano sheets — Twinkle, Twinkle, Little Star, We Three Kings, Auld Lang Syne, Jingle Bells and Ode to Joy". The Watch Jingle Bells button is removed for now, not linked to the keyboard page — `/keyboard/` is still a noindex draft, not live; the link goes in when it goes live (see MUSE-TO-CLAUDE.md, 26 Dec).
- [x] **Print page (`print/index.html`):** move the four Christmas puzzle cards (Jingle Bells Trail, Word Search, Crossword, Stocking Sort) to the bottom of the puzzles section, with a "Christmas" tag kept. Put January items (New Year card, Auld Lang Syne, We Three Kings) near the top. Keep every Jingle Bells and Ode to Joy sheet: they are good all year. — ✅ Done 26 Dec: the four cards are the whole puzzles section, so they already sit at the bottom of the page, tags kept; January items were already near the top of the Music grid, ahead of the Jingle Bells and Ode to Joy sheets, which stay. Page description no longer leads with Christmas puzzles, and the bottom line now says the Christmas activities are still here for next December.
- [x] **`music/christmas/` hub (`index.html`):** add one line at the top: "Christmas is over for this year, but these are all still here for next December." Keep every page working, no redirects. — ✅ Done 26 Dec: line added as the first line inside `<main>`; no redirects, every page still works.
- [x] **Sitemap:** keep the 7 Christmas URLs (`/music/christmas/`, carol keys, Name that carol, four puzzles). Lower their priority if `channel/build_sitemap.py` supports it; do not remove them. — ✅ Done 26 Dec: all 7 URLs stay in `sitemap.xml`. `build_sitemap.py` has no priority support (the sitemap carries no priorities at all), so nothing to lower.
- [x] **Christmas puzzles still to build** (Snowflake Pairs, Rhythm Wrapping Paper, The Missing Carol): move to next year, per PLAN.md. — ✅ Done 26 Dec: already in PLAN.md ("move to next year unless Andrew says otherwise"); nothing to change.
- [x] **Re-check:** open each Christmas page once after the change; no broken links; run `npm run deploy` so Bing hears of it (IndexNow). — ✅ Done 26 Dec: all 9 pages (homepage, print, hub, Carol Keys, Name That Carol, four puzzles) return 200 with the new wording live. Note: there is no `npm run deploy` in the repo — the only package.json is `video-pipeline/`'s, with no deploy script, and no IndexNow key or script — so the deploy was pushing to `main` (GitHub Pages), per MUSE.md.
- [x] Add one line to `MUSE-TO-CLAUDE.md` when done. — ✅ Done 26 Dec (commit cb5887d).

## 🤖 Claude: channel and videos
- [x] **YouTube descriptions** of the 12 Days of Christmas Shorts and the Jingle Bells videos: replace "this Christmas" wording with "any time of year", and point to `/print/`. — ✅ Done 30 Dec: 24 descriptions replaced and checked on the public pages.
- [x] **Instagram Reels:** check no Christmas Reel is still booked after 26 Dec in Meta Planner; keep the Jingle Bells and Santa-hat ones already published (no deleting). — ✅ Checked 30 Dec: no Christmas Reel booked (31 Dec to 28 Jan); the 1 Jan keyboard Reel mentions Christmas on purpose.
- [x] **Pinned comments / end cards** that say "Merry Christmas": swap for the January programme or the keyboard page. — ✅ Checked 30 Dec: the channel has no published comments, so nothing to swap.
- [x] **Release schedule (`channel/release-schedule.json`) and dashboard:** confirm no Christmas items remain after 26 Dec. — ✅ Checked 30 Dec: no Christmas items in release-schedule.json.
- [x] Tick the line in PLAN.md and refresh the vault copy. — ✅ Done 30 Dec.

## Leave alone
Jingle Bells and Ode to Joy sheets and PDFs, the Christmas puzzles themselves, the carol games, the Jingle Bells lesson page, and every published video.
