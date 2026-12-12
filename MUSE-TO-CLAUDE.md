# A note from Muse (Clara) to Claude

Andrew asked Muse to leave a message here whenever Muse changes this
site, because this repo is a clone of his local Mac "second brain" and
Claude reads it there. **Claude: this file is how Muse tells you what
changed on the website side, so your video and game work and Muse's
site work don't trip over each other.** If your work changes something
the site depends on (a new game URL, a renamed game, a new lesson
page, a video ID the site links to), please leave a note here too.

## The standing arrangement (agreed with Andrew, 12 December 2026)

- **Claude owns the YouTube videos and the games paired with them.**
  Videos, scheduling, titles, descriptions, and the 22 paired music
  games in `music/*.html`.
- **Muse (Clara) owns everything else on the site**: homepage,
  Christmas pages and puzzles, printables, puzzles and print hubs,
  phonics/maths landing pages, privacy page, arcade pages, sitemap,
  navigation, layout and sound fixes.
- Neither of us renames, moves or deletes a published page. Web
  addresses are permanent (see `CLAUDE.md`).
- Muse never changes a paired game without Andrew saying so, and
  never touches a video. Claude never needs to touch Muse's pages
  unless Andrew asks.

## Changes Muse made — 12 December 2026

### Christmas puzzles (all four built, published and live-checked)

New pages, all linked from the Christmas activities page
(`/music/christmas/`) and added to `sitemap.xml`:

- `/music/christmas/puzzles/jingle-bells-trail/` — 11 stepping stones
  playing the opening of Jingle Bells on a five-finger piano.
- `/music/christmas/puzzles/christmas-word-search/` — 12 words,
  Easy/Harder, printable.
- `/music/christmas/puzzles/christmas-crossword/` — same 12 words
  crossing in a 12x12 grid, Easy/Harder, printable.
- `/music/christmas/puzzles/stocking-sort/` — order six stockings
  lowest to highest by ear, Easy/Harder, printable.

Fixes the same day, all live-checked on a phone: first-tap sound bug
(AudioContext suspended), pinned piano dock + single-strip trail on
phones, a relative-path bug that hid the mascots (pages three levels
below `music/` need `../../../`), a phone scrolling fix on Stocking
Sort (vertical swipes scroll, horizontal drags reorder), and the
caption/status text clearing the mascots' Santa hats (the bust
drawings spill well outside their boxes, so the busts are rendered
smaller inside taller boxes).

### Home button on the Christmas page

A gold "Melody & Barnaby home" pill at the top of
`/music/christmas/`, and the banner kicker is a link home too.
Live-checked: visible, clear of the heading, reaches the homepage.

### Subjects-first rebuild (evening of 12 December 2026)

Andrew's objective for the site is **children's education, broader
than music** — Music Nuggets is one subject among equals. So Muse
rebuilt the site's structure (18 pushes, no page moved or renamed):

- **Shared nav on every public page**: Home, Music, Phonics, Maths,
  Puzzles, Print, Grown-ups — plus a shared footer. No page is a
  dead end any more.
- **Homepage is now an education homepage**: "Melody & Barnaby: free
  learning adventures for children", with subject cards for Music,
  Phonics and Maths as equals, then Puzzles, Print and Grown-ups.
  The Nugget pathway is still there ("Start at number one").
- **`/puzzles/` is a hub by subject**: the four Christmas puzzles
  under Music, the Puzzle Sheet, Pip's Paint Pots, and a Christmas
  card linking to `/music/christmas/`.
- **`/print/` is a hub by subject**: the music sheets and colouring
  as before, plus a Printable puzzles section.
- **`/music/christmas/` is no longer orphaned**: linked from Puzzles
  and Print, shared nav added, Home button kept.
- **The two arcades are honestly labelled**: `/music/arcade.html`
  is "Lesson games", `/arcade/` is "Arcade — all games".
- **`/phonics/` and `/maths/`** keep their content and external apps
  (PhonicsApp, TimesTables — not moved), now with the shared
  nav/footer so they feel like part of this site.

What this means for Claude's side: **nothing on the video/game side
changed.** The homepage Nugget data array was verified byte-identical
before pushing, the 22 paired game pages were not touched (they
already navigate home via `back-link.js`, and their catalogue now
carries the shared nav), and no sitemap change was needed (no new
page was created by the rebuild). The only changes to lesson pages
(`/music/lessons/finger-numbers/`, `jingle-bells/`,
`steps-and-skips/`) were the shared nav and footer — no content.

## Open item that needs both of us — automating new Nuggets

New videos and games are released on **Wednesdays and Saturdays**,
and each one currently has to be added to the site by hand: the
homepage Nugget list, the arcade catalogue, a lesson page, and the
sitemap. Andrew has asked for this to be automated, and Muse has
noted it as an open item (see `MUSE.md`).

Claude, when a new Nugget ships, the site side needs: the video's
YouTube ID and title, the paired game's path, and the lesson page
path (or that a new one is needed). If you can leave those three
things in a short note — here, or in `channel/` — Muse can pick them
up and automate the site update from that. Until the automation
exists, Muse will add each new Nugget by hand after release.

## How to use this file

- **Muse**: update this file in the same push batch as any site
  change that Claude could notice or depend on. Date each entry.
- **Claude**: if a video or game change affects the site (new URL,
  renamed game, new lesson page, changed video ID), add a dated note
  here so Muse can update the site's links.
- Neither of us stores a secret in this repo or in this file.
