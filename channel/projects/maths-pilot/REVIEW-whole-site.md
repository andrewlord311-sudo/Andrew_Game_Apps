# Review: the whole site, 23 December 2026

**FAIL.** The path, saving, party, links and voices hold together. Four faults at the joins need fixing.

Tested by script on localhost, Safari's engine (WebKit) and Chrome, clean profiles. Test scripts: `/tmp/whole-site/`.

## Faults, worst first

1. **The grown-ups page has no way back to the map.** Its links go only to print pages, games and its own sections. The six print pages link only to the grown-ups page, so they dead-end there too. See it: map > Grown-ups > look for a way back. File: `maths/grown-ups/index.html`.

2. **Some bottles never arrive on screen.** The map opens and no bottle can be seen, even seconds later. At 1024x768 with an in-order save:

   | Stops finished | Safari's engine | Chrome |
   |---|---|---|
   | 3 (the first bottle) | shown | not shown |
   | 9 | not shown | not shown |
   | 21 | not shown | not shown |

   Also not shown at 768x1024 (15 and 27), 820x1180 (15) and 1440x900 (9 in both, 3 in Chrome). All ten showed at 390x844. Moving along the map and back made the 9-stop bottle appear. Likely cause: `.mp-bottle.is-near` starts its float-in 60vw to the right (`map.css` lines 49-50); that takes it outside the area the map watches, so `is-near` comes off and it is hidden, or it stays parked off the right edge. See it: save stops 1 to 9 as done with `seen.bottle` 2, open the map.

3. **No way back, and no mute, on a game's cover, story or finish screen.** The overlay covers the Home and Sound buttons (`.hb-over`, `play.js`). Checked on the covers of all 34 stops and the finish of every stop played. A child who taps the wrong boat must press Play, then Skip, before Home can be reached.

4. **"Next" is not the same in every game.** Build a Boat, Two Ropes, Shell Shop and Cut the Cake have no `nextUrl`, so Next goes straight to the next stop. That affects stops 2, 6, 14, 15, 17, 19, 24, 28, 30 and 32. The child skips the map, the "done" boat and any bottle (stops 6, 15, 24 and 30 are bottle stops when played in order), and with fault 3 the next cover has no Home. The other games return to the map.

## Smaller

5. **Privacy wording.** Grown-ups page: "It stays on this device, and nothing is sent anywhere." The saved progress does stay. But the live map loads `/music/hit-counter.js`, which sends a page count and a rough "came from" word to a workers.dev address. `/privacy/` explains this; the grown-ups page reads as if there is nothing. It is also the one request to another site. Found by reading the code: the counter is off on localhost.
6. **Missing icon.** The grown-ups page has no icon tag and gave one 404 in Chrome. The six print pages have no icon tag either.

## What passed

- **Journey, Safari:** stops 1, 2, 8, 14, 17, 26 and 33 opened from the map and played to the finish, stop 1 with its full story. Each was marked done and the next unfinished stop bobbed. Chrome: 4, 23 and 31. Both browsers: 19, 30 and 34, added when they opened. Right answers only.
- **Saving:** left Fair Shares in stage 2, came back to stage 2 (its round restarts). Finished stops survived reload and reopening.
- **Bottles:** due after every third stop, and each opened the right earlier stop at its last stage. In Chrome the 9-stop one could not be clicked (fault 2).
- **The end:** finishing stop 34 for real, then Next, started the party once. It did not repeat on reload; the treasure island replays it.
- **Damaged, full or blocked storage:** 12 cases on 8 pages, 96 page visits in each browser, none broke.
- **Links:** 57 different links from the map, grown-ups and print pages, none broken, none to another site. All 34 stops open; no "Coming soon" showing.
- **Voices:** prompts for 40,842 questions in ten games, plus stories and the clip names found in all 12 games' code: every clip exists.
- **Mute** carried map > game > game > map, and with the browser's Back button. No voice was fetched while muted.
- **noindex** on every page except the existing public `/maths/`. No link to the new pages from site pages outside `maths/`; none in the sitemap.
- **Words:** Maya is the only child's name found. Word searches found no curriculum approval claim and no American spelling.
- **Keyboard:** Tab reaches stop 1 first with a clear ring; Enter opens it and starts play. **Reduced motion:** no running animations on the map, and it jumps instead of gliding.
- **Page checker** on the map and grown-ups page: no faults, four sizes, both browsers.
- **Download, first visit:** map 296 KB, All Aboard 383 KB with its first voice clips, before compression. Files alone, compressed: about 84 KB and 103 KB, or 72 KB for the game after the map.

## Not checked

A real iPad or real Safari, sound by ear, the live site, printing on paper, wrong answers (covered in each game's own review), and turning the tablet mid-game. The page checker was not run on the print pages or games. Prompts in Cut the Cake and Catch of the Day were checked by clip name only.

## Fixed by the manager, 23 December 2026

1. FIXED: "Back to the harbour" at the top of the grown-ups page (the print pages reach the map through it).
2. FIXED: the float-in now moves the picture inside the link, so the map no longer loses sight of it. 84 of 84 bottles seen and tappable (after 3, 9, 15, 21, 27 and 33 stops, seven sizes, both browsers).
3. FIXED in play.js: Home and Sound on every cover, story and finish. 120 of 120 covers and stories clear and uncovered (twelve games, five sizes, both browsers).
4. FIXED in play.js: Next always goes to the map.
5. FIXED: the grown-ups page says the map counts visits, without names or cookies, and links to /privacy/.
6. FIXED: icon tag on the grown-ups page and all six print pages.

Then, on everything as it stands: `check_page.mjs` on all twenty pages, two browsers, four sizes: no faults. All twelve games played by script to their finish: Next goes to the map, Home and Sound uncovered. All 83 curriculum statements placed: 72 in games, 11 on the grown-ups page or printables.
