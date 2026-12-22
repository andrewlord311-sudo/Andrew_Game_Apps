# Review notes: Catch of the Day (stop 34)

Done: `maths/games/catch-of-the-day/` (index.html, game.js). Six stages, played by script in WebKit and Chrome.

For the manager
- The question list names crab, starfish, shrimp and mackerel; the artist has only four fish and a boot, so game.js hands out herring, plaice, puffer and angel per chart. No names are shown or spoken.
- The chart is drawn by the game, not by share.js (which has no tallies, table or pictures).
- Stop 34 is not in `openStops`.

Changes from the design
- The child sorts up to 8 of the catch (6 on a short screen, 3 on a repeat); the rest follow them in.
- The boot only appears when the question has one; no separate surprise boot.
- "Taller stack has gaps" happens in the story only: the game's stacks are always even.

Weak
- "How many more" pairs and worth-2 pictures are small on short screens.
- Question cards are picture-only and have not been tried with a child.
