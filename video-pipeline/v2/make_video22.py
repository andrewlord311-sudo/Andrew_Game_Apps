#!/usr/bin/env python3
"""Write script_video22.json: video 22, "Landmark G" (the treble clef curls round G; landmarks bass F, Middle C, treble G).
Script note: vault, Music teaching/Videos and channel/Video scripts/Videos 21 to 25 scripts.md (draft 9 Dec 2026).
Reuse-first: lines with src are existing recordings; new lines (no src) are voiced only after Andrew OKs the silent preview.
   python3 make_video22.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video22 --dry && python3 pacing_check.py video22
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5):
    scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def note(n, anchor, off, frm='end', dur=1.2): events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': frm, 'off': off, 'vol': 0.45, 'dur': dur})
def B(s): return f' <break time="{s}s" /> '
SP = 0.88

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to discover…' + B(0.4) + 'the curly clef secret.', speed=SP, show='Today we are going to discover… the curly clef secret.')
scene('today', ['today'], tail=2.0)

clip('rem', 'melody', 'Remember your five fingers?' + B(0.5) + 'Thumb on C…' + B(0.5) + 'little finger on Gee.', speed=SP, show='Remember your five fingers? Thumb on C… little finger on G.')
scene('v22rem', ['rem'], tail=3.4); note('g4', 'rem', 6.35, 'start')

clip('t1', 'barnaby', "Now let's find Gee…" + B(0.4) + 'on the stave.' + B(0.5) + 'Look at the treble clef.', speed=SP, show="Now let's find G… on the stave. Look at the treble clef.")
scene('v22t1', ['t1'], tail=2.6)

clip('curl', 'melody', 'The clef curls round one line…' + B(0.6) + 'That line is Gee.', speed=SP, show='The clef curls round one line… That line is G.')
scene('v22t2', ['curl'], tail=3.4); note('g4', 'curl', 0.4)
clip('curl2', 'barnaby', 'The clef curls round Gee…' + B(0.5) + 'so Gee is easy to find.', speed=SP, show='The clef curls round G… so G is easy to find.')
scene('v22t3', ['curl2'], tail=2.8)

clip('bassrem', 'melody', 'Remember Eff on the bass stave?' + B(0.5) + 'The line between the two dots.', speed=SP, show='Remember F on the bass stave? The line between the two dots.')
scene('v22b', ['bassrem'], tail=3.2); note('f3', 'bassrem', 0.5)

clip('land', 'barnaby', 'Bass Eff…' + B(1.6) + 'Middle C…' + B(1.6) + 'and treble Gee.', speed=SP, show='Bass F… Middle C… and treble G.')
scene('v22land', ['land'], tail=3.6)
note('f3', 'land', 0.95, 'start', 1.1); note('c4', 'land', 3.8, 'start', 1.1); note('g4', 'land', 6.75, 'start')
clip('lm', 'melody', 'Three landmarks.' + B(0.5) + 'Start at a landmark…' + B(0.4) + 'and the next notes are easy.', speed=SP, show='Three landmarks. Start at a landmark… and the next notes are easy.')
scene('v22lm', ['lm'], tail=3.0)

clip('nb', 'barnaby', 'One step down from Gee…' + B(0.4) + 'is Eff.' + B(0.8) + 'One step up…' + B(0.4) + 'is A.', speed=SP, show='One step down from G… is F. One step up… is A.')
scene('v22nb', ['nb'], tail=3.2)
note('g4', 'nb', -0.2, 'start'); note('f4', 'nb', 3.2, 'start', 0.8); note('a4', 'nb', 6.4, 'start')

clip('yourturn22', 'barnaby', 'Your turn!' + B(0.4) + 'Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
clip('q1ask', 'melody', 'Which line' + B(0.3) + 'does the clef' + B(0.2) + 'curl round?', speed=SP, show='Which line does the clef curl round?')
clip('a1', 'barnaby', 'Gee!', speed=0.85, prev='Which line does the clef curl round?', show='G!')
scene('v22q1', ['yourturn22', 'q1ask', 'a1'], g=0.7, tail=1.6); gap['q1ask'] = 0.8; gap['a1'] = 4.6
clip('q2ask', 'melody', 'Is this note…' + B(0.4) + 'Gee?', speed=SP, show='Is this note… G?')
clip('a2', 'barnaby', 'Yes!', speed=0.85, prev='Is this note… G?')
scene('v22q2', ['q2ask', 'a2'], tail=1.6); gap['a2'] = 4.4
clip('q3ask', 'melody', 'Is this note…' + B(0.4) + 'Gee?', 'q2ask', show='Is this note… G?')
clip('a3', 'barnaby', 'No!', speed=0.85, prev='Is this note… G?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v22q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['a3'] = 4.4; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'tick', 'clip': 'a2', 'off': -0.2}, {'kind': 'pop', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game22', 'barnaby', 'Play Note Ladder' + B(0.3) + 'and climb from your landmarks!', speed=SP, show='Play Note Ladder and climb from your landmarks!')
scene('outro22', ['game1', 'game22'], lead=0.6, g=0.5, tail=1.6)
clip('sub22', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro22b', ['sub22', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'The Curly Clef Secret', 'titleAt': 'curly', 'nugget': 22, 'game': 'Note Ladder', 'gameFile': 'note_ladder.html',
          'todayLead': 'Today we are going to discover', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video22.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes, {len(events)} events; new speech {sum(len(c["text"]) for c in new)} chars in {len(new)} clips')
