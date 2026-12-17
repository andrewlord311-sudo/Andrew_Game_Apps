# Andrew_Game_Apps

> **Read `PLAN.md` first** (root): the master channel and site plan, one job per line, with whose move it is and the launch date. Open every session with its "Andrew move first" list, and keep your own lines current (commit and push).

<!-- key-docs:start -->
## Key docs (read these before re-deriving anything)
**Topic:** "Melody & Barnaby's Music Nuggets" -- the music-teaching games (`music/`) and their paired YouTube videos (`video-pipeline/`, `videos/`).

**Vault:** Second Brain (`andrewlord311-sudo/andrew-second-brain`). In the cloud, attach it with `add_repo` if it isn't in the session.
- `Claude Projects/Kids learning/Music teaching/Music teaching.md` -- front door
- `Claude Projects/Kids learning/Music teaching/Nuggets dashboard.md` -- status of every video and game
- `Claude Projects/Kids learning/Music teaching/Curriculum map.md` -- the plan
- `Claude Projects/Kids learning/Music teaching/Games/Nuggets ideas.md` -- game status and feedback (canonical)
- `Claude Projects/Kids learning/Music teaching/Games/Nugget scoping.md` -- build specs
- `Claude Projects/Kids learning/Music teaching/Games/Reward system.md`
- `Claude Projects/Kids learning/Music teaching/Videos and channel/Channel launch plan.md`
- `Claude Projects/Kids learning/Music teaching/Videos and channel/Nugget Videos - Storyboards.md`
- `Claude Projects/Kids learning/Music teaching/Videos and channel/Nugget Videos - Resources.md`
- `Claude Projects/Kids learning/Music teaching/Videos and channel/Video scripts` -- the video scripts, in batches
- `Claude Projects/How my apps work.md` -- every app on one page
- Cross-project map: `Claude Projects/Project Index.md`

Lord Family vault (`the-lord-family/obsidian-vault`): no notes for this project live there. Don't add family or Laura material here.
<!-- key-docs:end -->

## Keep the dashboard current (Andrew, 17 Nov 2026)
Whenever anything changes on Nuggets (a video, game, Short/Reel, upload, credit reading, decision or an OK from Andrew), update `Nuggets dashboard.md` straight away: the `updated:` date, the State line, Waiting for you, Claude's next steps, Coming up, the tables and the log. Then run `python3 ~/Projects/vault-tools/sync-second-brain.py` so GitHub's copy matches.

## Video pacing (read before touching a Nugget video)
Children's videos must never rush. Rules, history of complaints and the workflow are in the `video-pacing` skill (`~/.claude/skills/video-pacing/SKILL.md`). Run `python3 video-pipeline/v2/pacing_check.py <video>` after building any timeline, and use `build_timeline.py <video> --dry` for a free silent preview before voicing.

## Web addresses are permanent (agreed plan, 12 Dec 2026)
The site is meant to be found in Google for years, and addresses are printed on paper as QR codes. So:
- One site for every subject: `https://melodyandbarnaby.com/`. Subjects are folders: `/music/`, later `/phonics/`, `/maths/`, `/history/`.
- Lesson pages live at `/<subject>/lessons/<plain-words>/` (an `index.html` in a folder). Never put a Nugget number or a year in the address.
- **Never rename or delete a published page.** If one must move, leave a page at the old address that forwards to the new one.
- Every public page needs: a title in the words a parent would type, a description, a canonical link, share tags, the privacy link, and at least one ordinary link to it from another page.
- Private or unfinished page: add `<meta name="robots" content="noindex">`. Don't block it in `robots.txt`, or Google can't read the tag.
- After adding a page: `git add` it, then `python3 channel/build_sitemap.py`. The release job does this for new games.

## Music tests (decided 12 Dec 2026)
The website is where well-designed music tests live. Address pattern: `/music/tests/<plain-words>/index.html`, with a hub at `/music/tests/`. Tests store nothing about the child: results stay on the device, there are no accounts, and nothing is sent anywhere. Each test page follows the lesson-page rules above.
