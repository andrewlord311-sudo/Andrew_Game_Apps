# Christmas tidy-up checklist (Sat 26 Dec 2026)

Drafted by Claude, 20 Dec 2026. **Approved by Andrew 20 Dec 2026: Muse to go ahead.** **Rule: keep everything, stop promoting it.** Nothing is deleted, so the Christmas pages keep their search traffic and families can find them next December. After Boxing Day the homepage, print page and descriptions lead with January and the keyboard page instead.

## 🧑 Andrew
- [ ] **A6:** switch the Instagram bio link back to the games (phone app only).
- [ ] OK this checklist, or say what to keep promoting.

## 🎼 Muse: the website
- [ ] **Homepage (`index.html`):** the puzzles card (line ~291) says "including four Christmas puzzles". Reword so it leads with the puzzles in general, no Christmas mention. The print card (line ~300) says "Jingle Bells and Ode to Joy": make it "piano sheets" and add Twinkle, We Three Kings and Auld Lang Syne. Move or replace the "Watch Jingle Bells" button with the keyboard page link (once live).
- [ ] **Print page (`print/index.html`):** move the four Christmas puzzle cards (Jingle Bells Trail, Word Search, Crossword, Stocking Sort) to the bottom of the puzzles section, with a "Christmas" tag kept. Put January items (New Year card, Auld Lang Syne, We Three Kings) near the top. Keep every Jingle Bells and Ode to Joy sheet: they are good all year.
- [ ] **`music/christmas/` hub (`index.html`):** add one line at the top: "Christmas is over for this year, but these are all still here for next December." Keep every page working, no redirects.
- [ ] **Sitemap:** keep the 7 Christmas URLs (`/music/christmas/`, carol keys, Name that carol, four puzzles). Lower their priority if `channel/build_sitemap.py` supports it; do not remove them.
- [ ] **Christmas puzzles still to build** (Snowflake Pairs, Rhythm Wrapping Paper, The Missing Carol): move to next year, per PLAN.md.
- [ ] **Re-check:** open each Christmas page once after the change; no broken links; run `npm run deploy` so Bing hears of it (IndexNow).
- [ ] Add one line to `MUSE-TO-CLAUDE.md` when done.

## 🤖 Claude: channel and videos
- [ ] **YouTube descriptions** of the 12 Days of Christmas Shorts and the Jingle Bells videos: replace "this Christmas" wording with "any time of year", and point to `/print/`.
- [ ] **Instagram Reels:** check no Christmas Reel is still booked after 26 Dec in Meta Planner; keep the Jingle Bells and Santa-hat ones already published (no deleting).
- [ ] **Pinned comments / end cards** that say "Merry Christmas": swap for the January programme or the keyboard page.
- [ ] **Release schedule (`channel/release-schedule.json`) and dashboard:** confirm no Christmas items remain after 26 Dec.
- [ ] Tick the line in PLAN.md and refresh the vault copy.

## Leave alone
Jingle Bells and Ode to Joy sheets and PDFs, the Christmas puzzles themselves, the carol games, the Jingle Bells lesson page, and every published video.
