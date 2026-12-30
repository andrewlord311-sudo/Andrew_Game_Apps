# Where Hello, World! stands (28 December 2026, third batch)

**Built:** the globe with a zoom, thirty-four places, seven games, a passport with pages, the house pin and a grown-ups page. **Public since 29 December 2026** (Andrew said yes) at `/geography/hello-world/`, with a subject page at `/geography/`.

**Globe puzzle (30 December, branch `globe-jigsaw`, NOT public):** curved continents dragged or tapped onto the ball, levels of 3, 5 and 7 (`games/jigsaw.js`). Waiting for Andrew to play it and say yes before it is merged into `main`. Checked silently in Safari's engine and Chrome at tablet (both ways up) and phone sizes; not on a real iPad, not by ear. Muse's idea; all seven was Andrew's wish.

**Look at it:** in this folder's repo, `python3 -m http.server 8124 --bind 127.0.0.1`, then http://localhost:8124/geography/hello-world/

**Checked**
- Zoom: buttons, a real two-finger pinch in Chrome, the wheel, tapping land, every place tappable, 61 pictures a second close up (`tools/zoom.mjs`).
- The twenty new places: facts from Wikipedia, and the Eiffel Tower’s own website for its growth in the heat. How much it grows is disputed (a few millimetres there, 12 to 15 cm elsewhere), so since 29 December the app gives no size. The ropes at Rapa Nui are told as an idea scientists tested, not as certain.
- Not checked: a real iPad, and people from the places shown.
- The sheets and on-screen puzzles cover all thirty-four places (29 December).
- Every place and game played to the end by a robot in Safari's engine (tablet size, with wrong moves) and in Chrome (small phone size, with random taps).
- Real trips at normal speed: fly, arrive, stamp, home, house pin, keyboard (`tools/journey.mjs`).
- Contact sheets of every place and game looked at, and the faults found were fixed.
- Many facts checked, mostly against Wikipedia, the US National Park Service and gov.uk.

**Not checked**
- A real iPad, a real child, and the sound by ear.
- Facts for the second seven places were checked, nearly all against Wikipedia. Not found there, so from general knowledge: how the sun behaves in Concordia's winter is worded loosely; the snow, seasons and conker lines in Weather; Ben Nevis comparison (1,345 m); the freezer figure; "some people still sail this way today".
- No one from the places shown has looked at them. Still worth doing, most of all Kenya, the Ifugao terraces, Lagos, La Paz and Samoa.

**Voice:** the device's own British voice for now. The full list and character count are in `LINES.md`. Ask Andrew before spending any credits.

**Tools:** `play.mjs` (robot), `journey.mjs`, `look.mjs` (one picture), `lines.mjs`, `make_map.py` (coastlines from Natural Earth).
`adverts.mjs` (the pictures in `/geography/pictures/`), `check_site.mjs` (the site pages that advertise it: links, menus, sideways scrolling).
**Kit:** adapted from History Detectives. Fixes made in one are not copied to the other.
