# Melody & Barnaby — Morning report, Wednesday 30 December 2026

**For:** Andrew and Claude
**Date:** Wednesday 30 December 2026
**What this is:** a record of the morning's work and discussion on Melody & Barnaby (roughly the last hour, up to about 11:44). It covers what was done on the website, what was researched, and what is still open. Each topic has what was done, the conclusion, and its status. The final section splits the actions into three lists: for Claude, for Muse, and the things that need more thinking or a decision from Andrew.

**A note on honesty:** where something has not been verified, this report says so. Nothing here is presented as checked when it was not.

---

## 1. Front-page "What's new" banner — DONE, live

**What Andrew asked:** Muse to take charge of a banner on the homepage, kept current every 2–3 days with what's new — a Nugget just launched on YouTube, a new puzzle or game, or other news.

**What was done:** The first version went live on 30 December as a gold "What's new" strip below the hero, above the newest Nugget, showing two items: Nugget 22 (30 December) and the four New Year puzzles (28 December). Andrew then asked it to also advertise recent additions to the website, and to scroll. It was upgraded the same day to a rotating carousel: one item at a time, cross-fading every 6 seconds, pausing on hover, tap and keyboard focus, with dots to pick an item. It respects `prefers-reduced-motion` (no auto-rotation) and falls back to a plain static list with JavaScript off. It is not a fast marquee — each item stays readable and tappable.

**The five items, newest first, all verified in the repo before use:**

1. 30 Dec — The Curly Clef Secret — our newest Nugget, out today at 3pm — https://youtu.be/Ahazurj2CD0
2. 29 Dec — Got a keyboard for Christmas? Your first song is here — https://melodyandbarnaby.com/keyboard/
3. 29 Dec — Hello, World! — spin the globe and visit 34 places — https://melodyandbarnaby.com/geography/hello-world/
4. 29 Dec — Tenpenny Harbour — twelve new maths games — https://melodyandbarnaby.com/maths/harbour/
5. 28 Dec — Four New Year puzzles to play — https://melodyandbarnaby.com/puzzles/

The first-week pathway (`/keyboard/first-week/`, live 29 December) is not a separate item — it is a sub-page of the keyboard page and linked from it. Every banner item is a link.

**Keeping it current:** a recurring refresh runs every 72 hours, next run Saturday 2 January 2027 at about 11:55 GMT. Items older than about a week are dropped.

**Not verified:** the carousel's exact motion, spacing and wrapping at phone width, and the rotation seen animating in a real browser. Text, links and script were confirmed on the served page; the rendered look was not seen.

---

## 2. Nugget 23 homepage row — DONE

**What was done:** the homepage row for Nugget 23 was added on 30 December, well ahead of the Saturday 2 January 2027 08:00 deadline:

`["The Squiggle That Says Shh!","ZPuOYLA8Uqo","sound_or_shh","A rest is a shh, but we still count it.","2027-01-02T08:00Z"]`

**Conclusion:** the homepage only shows a Nugget once its date has passed, so Nugget 23 appears automatically from Saturday 2 January 2027 at 08:00. It is visible now in preview mode (`?all`). The description was shortened from the game's own arcade description, as no description line was in PLAN.md, Claude's note or the repo.

---

## 3. Thumbnail colour-coding — DONE (passed to Claude)

**What Andrew noticed:** Jingle Bells and Ode to Joy have a different colour cover on their thumbnails — a deep blue, Christmassy sort of colour — whereas a lot of the Nuggets look pink. He likes that and wants the different types of content stylised by colour so they are easily identifiable, especially new pieces like Auld Lang Syne.

**Research:** thumbnails were checked as images in `channel/thumbnails/` and live on YouTube. The full pieces are deep midnight blue as Andrew saw (Jingle Bells, Ode to Joy, Sounds of Christmas: deep navy/indigo, white title with red outline, yellow "EASY PIANO · 5 FINGERS" pill). The Nuggets are actually pale blue-to-cream, **not pink** (Nugget 16 and Nugget 21 checked; orange "Nugget N" pill). The pink Andrew sees is most likely from the site's own Nugget cards — the homepage cycles six pastel backgrounds including light pink (#ffdfe9). The intro video uses the same pale background as the Nuggets; the winter walk is a photo with no brand colour; Compilation 1 "First steps" is pale like the Nuggets; the Auld Lang Syne Short is white, vertical, with a piano keyboard.

**Proposed system, colour = content type, for long-form and Shorts alike:**

| Content type | Colour |
|---|---|
| Nuggets | Pink, ~#ff6fa5 (a real change from pale blue/cream) |
| Full tune pieces | Deep midnight blue, ~#23238a, as now |
| For Grown-Ups | Purple, ~#7c5cd6 |
| Compilations | Gold, ~#ffd23f |
| Nugget Checks | Orange, ~#ff8c42 |
| App adverts | Green, ~#58d68d |

**Tie-break:** the colour follows what the viewer is asked to do — learn a concept (pink), play a tune (blue), take a check (orange), watch as a grown-up (purple), binge a set (gold), try an app (green). A tune demo Short is blue, a concept Short is pink, a game-demo Short is pink, a Check Short is orange.

**Conclusion:** Andrew approved the system. It was passed to Claude on 30 December in a dated note at the top of MUSE-TO-CLAUDE.md, asking Claude to apply it: new videos from now on, then the Nuggets, then the back catalogue as time allows.

**Not verified:** Nuggets 1–9 thumbnails (not in `channel/thumbnails/`, which starts at video10); the Auld Lang Syne long-form video thumbnail (its video ID was not found in PLAN.md, the homepage array or the New Year hub); grown-ups videos 1–4 and the app-advert Shorts (not yet made).

**Action for Claude:** apply the colour system (see Actions).

---

## 4. Teacher keywords / SEO and "For teachers" page — DONE (on the site)

**What Andrew asked:** many of the games are informed by research, e.g. curriculums for Key Stage 1. Teachers might Google this and hopefully find his resources. He asked for keywords to be added.

**Finding:** the site was already indexed and being crawled (last crawl 1 day before), but no page used "KS1", "Key Stage 1", "National Curriculum", "Year 1", "Year 2" or "primary" in a title or description. A search for "Melody and Barnaby music nuggets" returned only Instagram posts, not the website.

**Teacher search terms found** (from live web searches; no search volumes were available or invented): "KS1 music", "Key Stage 1 music", "KS1 music games", "free KS1 music games", "National Curriculum music KS1", "Year 1 music", "Year 2 music", "pitch games KS1", "rhythm games KS1", "read music KS1"; maths equivalents including "number bonds to 10", "number bonds to 20", "counting games KS1", "telling the time games KS1", "money games KS1".

**Competition:** Twinkl dominates "KS1 music" (mostly paywalled worksheets/PowerPoints). TapLearn and Maths Dash are the closest models — they name the National Curriculum statements they cover, say ages 5–7, no adverts, no sign-up. The gap is free interactive browser games: for "KS1 music games" the results are mostly worksheets and PowerPoints, not games.

**What was done on 30 December — 17 files, all live:** the homepage (title now "Free KS1 music, phonics and maths games | Melody & Barnaby", plus a "For teachers?" item in the "For grown-ups" section and JSON-LD with KS1 music and maths alignment), Music Arcade, Music tests hub, Maths hub, Tenpenny Harbour, 8 lesson pages (each gained `educationalAlignment` and `audience` in existing JSON-LD), and 4 game pages (Higher/Lower/Same, Step or Skip, Fill the Bar, Ti-Ti Beats — each with a KS1 title/description and new JSON-LD). No `keywords` meta tag was added (Google ignores it). No page was renamed or moved. MUSE-TO-CLAUDE.md was not touched.

**Curriculum grounding:** the National Curriculum KS1 music statements, verified against the DfE framework; for maths, the repo's checked document `channel/projects/maths-pilot/CURRICULUM.md` (checked 22 December 2026). No per-game curriculum mappings were invented — music alignment is to the KS1 music programme of study as a whole, maths to the KS1 maths programme of study as a whole.

**"For teachers" page:** drafted, then Andrew approved it and it was built the same day as `teachers/index.html`, live at https://melodyandbarnaby.com/teachers/, linked from the homepage "For teachers?" item and added to the sitemap. It maps music and maths to the KS1 National Curriculum statements; the music mapping is by topic only, with no formal per-lesson mapping claimed.

**Not verified:** whether rankings actually improve — that takes weeks and depends on Google re-crawling.

**Action for Muse:** monitor rankings over the coming weeks (see Actions).

---

## 5. International history curriculum research — DONE (research)

**What Andrew asked:** "It's very UK centric. I'd like to broaden that. Can you research history curriculum in other key countries for 4-7 year olds."

**Report:** `workspace/research_notes/history-curriculum-ages-4-7-international-20261230/report.md`, covering England (baseline), Scotland, Wales, Northern Ireland, United States, Canada (Ontario only), Australia, New Zealand, Ireland, Singapore, India and South Africa, with a summary table and a section per country with sources.

**Main finding:** the method travels; the content does not. Every country teaches the same core at 4–7 — personal and family history, past vs present, local community, timelines, objects and photos as evidence, stories — which is what History Detectives already does (toys, homes, school days, your own street, "how do we know"). The named people and events are the part that must be localised.

**Two practical consequences:**

1. The subject is rarely called "history" at this age — teachers search for "social studies" (US, Canada, Singapore), "SESE" (Ireland), "HASS" (Australia), "Social Sciences" (NZ), "Life Skills / Beginning Knowledge" (South Africa) and "EVS" (India), so keywords must use local subject names.
2. Singapore, India and South Africa have no history curriculum at all for ages 4–7, so for those markets the site should be found under "family", "community" and "past and present", not "history".

**Flag:** a web search for "History Detectives" returns only the PBS TV series (2003–2014), not the site — the name itself is a findability problem.

**Limits:** Canada beyond Ontario not checked; US only Florida, California and Oklahoma examples read; NZ curriculum refresh timing uncertain; Ireland's redeveloped SEE specification detailed infant outcomes not read; India covers NCERT/NEP only, state boards vary; no search-volume data.

**Needs more thinking:** whether and how to localise History Detectives content for other countries, and what to do about the "History Detectives" name (see Actions).

---

## 6. Comments page — DONE, live

**What Andrew asked:** "A comments page would be useful."

**Andrew's choice:** grown-ups only, he approves each one.

**Agreed design:** a moderated guestbook for grown-ups (parents and teachers) only, not children. Nothing appears until Andrew has approved it; the page must say this plainly. First name only, no personal details (no surnames, ages, locations or contact details). The site is static (GitHub Pages), so there is no backend: the submission route is a form that opens the visitor's email client (mailto) with the comment pre-filled, addressed to Andrew, so the comment reaches him for approval and approved ones are then added to the page. No third-party commenting service (no Disqus, no tracking, no accounts), nothing stored on the site. The page starts empty — no comments are to be invented.

**What was built and is live:** https://melodyandbarnaby.com/comments/ (`comments/index.html`), linked from the homepage "For grown-ups" section ("What do other grown-ups say?") and footer, and the teachers page footer, and added to the sitemap.

**Mailto address used:** andrewlord311@gmail.com. There is no public contact email anywhere on the site, so this is the first time an email address appears on it.

**Approval workflow:** a visitor writes a comment and presses send → their email app opens with the comment pre-filled, addressed to Andrew → they press send in their email app → the comment reaches Andrew by email → once he approves it, it is added to the page in the repo (in the comments list, newest first) and the "No comments yet" line is removed when the first one goes in. Nothing appears on the page until Andrew has read and approved it.

**Not verified:** the footer links rendered on screen; the form opening an email app in a real browser; visual layout at phone width.

**Action for Muse:** add approved comments to the page when Andrew approves them (see Actions).

---

## 7. History artifacts — rotatable archaeological objects — EXPLORATION DONE

**What Andrew asked:** explore drawing artifacts in the history section. He then refined it: the drawings should be "not completely cartoony" but nevertheless child-friendly — not ultra realistic — and the idea would be that the child could rotate them, look at them, and they would have interesting features. For example a pot or a coin. Things that have been discovered in archaeology, from the different periods.

**What was explored (30 December):** History Detectives in the repo (`channel/projects/history-world/research/CURRICULUM.md`, 27 December 2026) and the live history pages. The artifacts serve the "how do we know" strand (objects as evidence).

**Proposed list — 10 artifacts across the periods:**

1. Neolithic hand-made pot (Stone Age) — shaped by hand, not on a wheel; children can spot fingerprints in the clay and guess what it held.
2. Bronze axe head (Bronze Age) — the same tool in a new material; compare it with stone and spot what changed when people learned to melt metal.
3. Iron Age gold torc (neck ring) — a beautiful thing, not a tool; shows people made things to show who they were, and gold survives while clothes rot.
4. Roman coin — two faces in one object; an emperor's head on one side and a picture on the other, and it tells us who was in charge.
5. Roman Samian bowl (red pottery) — a bowl made far away and found in Colchester; shows trade, and that broken pottery is how archaeologists date a layer.
6. Anglo-Saxon disc brooch — a patterned brooch that fastened clothes before buttons; children can trace the pattern and guess what it held together.
7. Viking Thor's hammer pendant — a tiny hammer on a string; shows what Vikings believed, and that a small find can tell a big story.
8. Medieval pilgrim badge — a badge from a long journey to a holy place; shows people travelled, and a cheap lead badge can outlast a whole castle.
9. Tudor silver penny — a coin with a king or queen's face; compare it with the Roman coin and spot how portraits and money changed.
10. Victorian penny — the most recent past; a coin a grandparent might still recognise, and the third coin in the set, so the three coins make a timeline of their own.

**Two samples made** (8 images, 4 views each) in `~/workspace/work/history-artifacts/`, with a README in the folder: a Roman coin (front/back/edge/angle) and a prehistoric pot (front/back/side/top), in one consistent semi-realistic, warm and clear style, plain warm cream background, no text. Each artifact's other views were made using its front view as a reference so it reads as the same object turned around.

**How rotation would work on the static site:** a 2D turntable — a small JavaScript widget holding a set of pre-drawn views of one artifact. The child drags or swipes sideways (or taps arrows/dots) and the widget swaps in the next view. It is the same pattern as the "What's new" banner carousel already on the homepage, but driven by the child's finger instead of a timer. It needs only images and a few lines of JavaScript; no backend and no 3D.

**Limitations, stated plainly:**

- Stepped, not smooth. The turn jumps between fixed views; it is not a continuous 3D model. Four views is jumpy; eight to twelve would feel smoother, but each extra view is another drawing.
- Fixed angles only. The child can only see the angles that were drawn — no free tilting, no zooming into an arbitrary detail, no underside unless it was drawn.
- Consistency is the hard part. If the views don't match, the object appears to change shape as it turns. These samples are close but not exact: the coin's edge view came out thicker than a real coin, and the pot's back view is nearly identical to its front (a round pot looks much the same all round, so the handle and the top view carry the difference). A drawn set by one artist, or a real 3D scan, would be more consistent than AI-generated views.
- A real 3D model is the alternative, but it needs a 3D asset and a viewer library, which the site does not have today.

**Not verified:** no artifact's historical details were fact-checked against a museum source (the Roman coin's reverse is a plausible generic type, not a specific real coin); the turntable was not built or tested in a browser; the images were not checked at phone width or on a real tablet.

**Context:** the History Detectives world itself (22 places) is built but lives on the `history-world` branch, noindex, not live; going live is Andrew's decision. The live `history/` folder holds activities only.

**Status:** exploration done, nothing built, nothing pushed, MUSE-TO-CLAUDE.md not touched.

**Needs a decision:** whether to build the turntable and the artifacts into History Detectives, and whether to go live with the History Detectives world (see Actions).

---

## 8. World sites in Hello, World! — rotatable landmarks — EXPLORATION DONE

**What Andrew asked:** "In a similar way the world app that Claude has built could also have sites, for example Stonehenge, that is reproduced in a kind of child friendly way so it's not realistic but it's still not entirely a cartoon either. So it's something that is somewhere between that again can be rotated and traveled through."

**What Hello, World! currently is:** `/geography/hello-world/` (public 29 December 2026) is a canvas app: the child spins a paper globe, flies to one of 34 places, and each place is one JavaScript file under `places/` — code-drawn flat vector art (a paper-cut style), with interactive steps (tap, rub, drag), a map view showing things from the side and from above, a quiz, and three "more" facts. There are also six games (find, weather, compass, day/night, hot/cold, puzzle) and a grown-ups page.

**The 34 places:** the Amazon rainforest, the Grand Canyon, the Giant's Causeway, Churchill, the Ice Base, the Eiffel Tower, Mount Everest, the Galápagos Islands, the Great Wall of China, Iceland, Kenya, Lagos, La Paz, the Statue of Liberty, London (Tower Bridge), Machu Picchu, Madagascar, Mexico City, the Panama Canal, Antarctica, Petra, the Leaning Tower of Pisa, the Pyramids, Rapa Nui, the Great Barrier Reef, the Philippines, Samoa, the South Pole, Sydney Opera House, the Taj Mahal, Tokyo, Uluru, Victoria Falls, the windmills of Kinderdijk.

**Two things matter.** First, Stonehenge is not among the 34 — London (Tower Bridge) is the England place — so it would be a new site. Second, most of the famous landmarks are already places (Eiffel Tower, Great Wall, Pyramids, Taj Mahal, Statue of Liberty, Petra, Machu Picchu, Pisa, Sydney Opera House, Uluru, Rapa Nui, Giant's Causeway), so a "sites" layer would mostly deepen those places rather than add new ones. What a site adds on top of a place: a place is a whole location with a scene and activities; a site is one famous monument within it, shown in the round — rotate it, walk through it, spot its features.

**Proposed sites (10):** Stonehenge, England (new); the Pyramids of Giza, Egypt; the Great Wall of China; the Eiffel Tower, Paris; the Taj Mahal, India; the Statue of Liberty, New York; the Colosseum, Rome (new); Machu Picchu, Peru; Petra, Jordan; Sydney Opera House, Australia. (The Leaning Tower of Pisa, Uluru and the Rapa Nui moai are already places too and could get the same treatment later.)

**Two samples made** (6 images, 2 sites × 3 views) in `~/workspace/work/world-sites/`: Stonehenge (front view, close view of one trilithon, and the view from inside the circle looking out) and the Great Wall of China (distant view over the ridges, close view of a watchtower, and the view walking along the top). Style: the same as the artifacts — semi-realistic but child-friendly, warm storybook painting, not a cartoon and not a photograph, one consistent style. All checked visually: consistent style, light and palette within each site, no text, no people.

**How rotation and "travel through" would work:** a turntable of several 2D views per site — drag or swipe (or arrow buttons) steps through the views, so the child turns the site around; "travel through" is a short ordered sequence of views (approach → outside → through the doorway → inside → looking out), each tap or swipe moving one step deeper. It is plain JavaScript and image files, no backend and no 3D engine, so it fits the static site.

**Limitations, stated plainly:**

- It is stepped through fixed views, not a smooth 3D model — the child turns in steps, not freely.
- The views of one site must be generated consistently (same light, palette and shapes) or the "same place" illusion breaks; the samples show this is achievable by referencing the first view, but it needs care for every site.
- Image count grows: roughly 4–8 views per site, so 10 sites means ~60 images — page weight and load time need watching.
- Style decision: the current app's art is code-drawn flat vector, while the samples are painted images. The sites layer would either use painted images as a distinct layer, or the sites would need redrawing in the app's vector style to match — that is a call for Andrew and Claude.

**Not verified:** the repo files only were read; the live app was not checked in a browser, so how the globe and places are structured in code was confirmed, not how they play live. Whether the painted-image style sits happily beside the app's code-drawn vector art is a design decision, not something verifiable from the files. The samples are AI-generated illustrations, so fine details of the real monuments (for example the exact number and shape of the Stonehenge stones) are approximate, not surveyed — they show the look and feel, and would need a factual check before being presented as "what it really looks like".

**Status:** exploration done, nothing built, nothing pushed, MUSE-TO-CLAUDE.md not touched.

**Needs a decision:** the style question (painted layer vs vector redraw) and whether to build; this is Claude's app, so the build would go to Claude (see Actions).

---

## 9. 3D globe jigsaw — EXPLORATION DONE, with a working prototype to try

**What Andrew asked:** "On the world maps there are jigsaws where you have to drag continents into the right place, but I wonder whether you could do a jigsaw on the globe itself, so it's like a 3D jigsaw where you have to drag a kind of curved bit of map onto the globe. That would be really cool."

**How the existing globe and puzzle game work:** Hello, World!'s globe (`kit/globe.js`) is a canvas globe drawn with real Natural Earth coastlines in the app's cut-paper style, and it already has what a spherical jigsaw needs — `G.at(lon, lat)` turns a longitude/latitude into a screen position (with a depth value), `G.under(x, y)` turns a screen tap back into a longitude/latitude, coastline rings are stored as 3D unit vectors so a shape drawn through this path automatically curves onto the sphere, drag to spin with flick inertia, arrow keys, pinch/wheel zoom (up to 10x), `G.go(lon, lat)` to fly to a place, `G.lit` to light one continent, and `HD.landAt(lon, lat, near)` — a point-in-polygon test with a "near" tolerance explicitly for small fingers and small places. Continents are colour-coded (Africa orange, Asia red, Europe purple, North America green, South America yellow, Oceania pink, Antarctica white). The flat puzzle (`games/puzzle.js`) is two jigsaws from the same coastline data — a world map (Equal Earth projection, true sizes) and the UK — with the pattern the globe version would copy: pieces are real map shapes drawn as paper art with a drop shadow, the board is a flat sea with darker "gaps" showing where each piece belongs, pieces start small in a tray and grow when picked up, and the shared `HD.drag` helper does the work — a snap tolerance in pixels (60 for the world, 50 for the UK, 34 for capitals), a tap (under 9 px of movement) selects instead of dragging so keyboard/tap-to-place works, a wrong drop plays "nope" and the piece flies home, a right drop plays "snap" with a star puff and the name popping up. The world puzzle uses 7 pieces, in the order Africa, Oceania, Asia, South America, Europe, North America, Antarctica.

**Game design:** start with the three big, recognisable, isolated ones for the youngest players — Africa, South America, Australia (Level 1). Then add North America and Europe (Level 2, five pieces), then Asia and Antarctica (Level 3, all seven). Europe is small and fiddly, Asia is huge, and Antarctica is a ring round the bottom of the ball, so they belong last. A piece is the continent's own outline, drawn from the same coastline data the globe uses; in the tray it sits flat like a paper peel (with a slight shaded gradient to hint it belongs on a ball); once placed it is drawn through the globe's own spherical projection, so it bends round the ball — the flat-to-curved moment is the satisfying part, and it needs no new art assets. The one design decision that matters: the globe must not keep spinning freely while a piece is held, or the target slides away from under the finger. The prototype's answer: when a piece is picked up, the globe gently turns so that piece's gap faces the child, and the gap pulses. The child drags the piece to the dashed gap outline (drawn darker on the globe, exactly like the flat puzzle's gaps). On drop, the game converts the drop point back to longitude/latitude and measures the great-circle distance to the piece's centre; within about 28 degrees it snaps in. On a miss it floats back to the tray, as the flat puzzle already does. Tap-to-place is kept for children who cannot drag. When a piece lands right: a "snap" chime (WebAudio, no files), a star burst, the piece clicks into the globe with a white rim, and the continent name pops up with a spoken line. When all pieces are in: "You put the whole world together!" — the same payoff line the flat puzzle uses. Difficulty grows by more pieces, smaller pieces, and at the hardest level hiding the gap outline so the child matches by shape and by where the other pieces already sit. A slowly turning globe could be a later hard mode, but only once the child is confident.

**Honest hard parts:**

1. Spherical geometry — the globe code already solves this (a piece reuses the exact same ring-to-3D-vector rendering path, so it curves correctly); the work is making a placed piece ride with the globe as it spins and clipping it cleanly at the rim.
2. Dragging onto a moving target — solved by design, not by code alone: freeze/auto-turn the globe while a piece is held.
3. Snap feel — the target is a 3D region on a curved surface but the finger is on a 2D screen, so the drop test has to happen in longitude/latitude space with a generous angular tolerance (28 degrees in the prototype, deliberately forgiving).
4. The piece in the tray reads as flat — its "curved bit of map" quality only shows once placed; the tray piece needs the shaded "peel" hint.
5. Antarctica is awkward — it wraps the bottom of the ball as a ring, which does not work as one flat piece; leave it last or out.
6. No new assets are needed (same coastline data), which is a real plus — but the prototype's coastlines are simplified approximations, not the app's real data.

**Prototype:** `~/workspace/work/globe-jigsaw/prototype.html` — a single standalone HTML file (435 lines, 21 KB), no server and no external dependencies, so it opens straight from the file in a browser. It demonstrates the core interaction: a globe the child can spin by dragging (with flick inertia, arrow keys too), a tray with three curved pieces (Africa, South America and Australia), each draggable onto the globe; picking one up turns its gap into view and makes the gap pulse; dropping it near the gap snaps it in curved round the ball with a chime, a star burst and the name; dropping it wrong floats it back to the tray. Tap-to-place also works. A "Start again" button resets it, and there is a mute toggle. The page carries a short note explaining what the prototype is and is not.

**Verification done:** the script passes `node --check`, and the spherical maths was extracted and tested in Node — all tests passed, including exact project/unproject round-trips for visible points, known great-circle distances (equator to pole 90 degrees, Africa centre to South America centre 81.56 degrees), and the snap behaviour (a drop in the Gulf of Guinea, 20.6 degrees from Africa's centre, snaps; a mid-Atlantic drop does not). The file has no external references (verified: no external URLs, `src` or `href` attributes in the file).

**Could NOT verify:** the interaction in a real browser (the worker had no live browser, so the drag, snap, chime, star burst and rendering have not been seen running — only the syntax and the maths were verified); how it looks (whether the globe reads as a ball, whether the pieces are recognisable at tray size, whether the gaps are clear on a small screen); the coastlines are simplified approximations, not the app's real Natural Earth data, so shapes are recognisable but not exact. The prototype needs opening in a browser (ideally on a tablet) before anyone calls it working.

**Andrew's verdict:** Andrew has now tried the prototype and said, "Your 3d jigsaw is really really good. Not too hard." He tried it, liked it, and the difficulty is right.

**Andrew's decision:** it needs to be all the continents — not just the three pieces in the prototype (Africa, South America, Australia), but all seven. The prototype is being extended to all seven separately, and Andrew will try the full version.

**Status:** exploration done, with a working prototype that Andrew has tried and liked. Nothing changed in the app, nothing pushed, MUSE-TO-CLAUDE.md not touched.

**Next step:** a decision on building it into Hello, World! — this is Claude's app, so the build would go to Claude. When built, it should include all seven continents (see Actions).

---

## 10. "Was there a nugget this morning?" — ANSWERED

**What Andrew asked** (at about 11:08 on 30 December, a Wednesday): was there a Nugget released this morning?

**Answer:** no. Nugget 22, "The Curly Clef Secret" (Video 23, Sharps and flats), goes live Wednesday 30 December 2026 at 15:00. Short/Reel 29, "What is ti-ti?", is due Wednesday 30 December 2026 at 17:00.

---

## Actions

### For Claude

1. **Apply the thumbnail colour system.** New videos from now on, then the Nuggets, then the back catalogue as time allows. (Already passed to Claude in MUSE-TO-CLAUDE.md on 30 December.)
2. **World sites in Hello, World!** — once Andrew decides on the style question and whether to build, build the sites layer in the app.
3. **3D globe jigsaw** — a candidate for Claude: the exploration is done and Andrew has tried the prototype and liked it ("really really good, not too hard"). Andrew has decided it should include all seven continents, not just the three in the prototype. Once he decides to build it, build it in Hello, World! with all seven continents.

### For Muse

1. **Keep the "What's new" banner current.** The recurring refresh runs every 72 hours; next run Saturday 2 January 2027 at about 11:55 GMT. Items older than about a week are dropped.
2. **Monitor teacher SEO rankings** over the coming weeks — whether the KS1 work moves the site up for teacher searches. That takes weeks and depends on Google re-crawling.
3. **Add approved comments to the comments page** when Andrew approves them (newest first; remove the "No comments yet" line when the first one goes in).

### Needs more thinking / Andrew's decision

1. **International history:** whether and how to localise History Detectives content for other countries, and what to do about the "History Detectives" name (a search returns only the PBS TV series, not the site).
2. **History artifacts:** whether to build the turntable and the artifacts into History Detectives, and whether to go live with the History Detectives world (currently on the `history-world` branch, noindex, not live).
3. **World sites:** the style question — painted images as a distinct layer, or redrawing the sites in the app's vector style — and whether to build at all.
4. **3D globe jigsaw:** Andrew has tried the prototype and liked it, and has decided it should be all seven continents (the prototype is being extended to all seven and he will try the full version) — decide whether to build it into Hello, World!.

---

*Report compiled 30 December 2026. Sources: the morning's work on melodyandbarnaby.com; `channel/projects/history-world/research/CURRICULUM.md`; `workspace/research_notes/history-curriculum-ages-4-7-international-20261230/report.md`; `~/workspace/work/history-artifacts/README.md`; the Hello, World! app in the repo; and the sample images in `~/workspace/work/history-artifacts/` and `~/workspace/work/world-sites/`.*
