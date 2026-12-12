#!/usr/bin/env python3
"""Write script_video25.json: video 25, "Intervals" (second, third, fifth: count the letters, including the one you start on).
Script note: vault, Music teaching/Videos and channel/Video scripts/Videos 21 to 25 scripts.md (drafts 11 Dec 2026).
   python3 make_video25.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video25 --dry && python3 pacing_check.py video25
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def note(n, anchor, off, frm='end', dur=1.0): events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': frm, 'off': off, 'vol': 0.45, 'dur': dur})
def chord(ns, anchor, off, frm='end', dur=1.4): events.append({'kind': 'run', 'notes': ns, 'step': 0.0, 'clip': anchor, 'from': frm, 'off': off, 'vol': 0.4, 'dur': dur})
def B(s): return f' <break time="{s}s" /> '
SP = 0.88

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'jumping over notes.', speed=SP, show='Today we are going to learn about… jumping over notes.')
scene('today', ['today'], tail=2.0)

clip('walk', 'melody', 'A tune can walk…' + B(0.5) + 'one step at a time.', '../video12/walk', show='A tune can walk… one step at a time.')
clip('jump', 'melody', 'Or a tune can jump…' + B(0.5) + 'and miss one out.', '../video12/jump', show='Or a tune can jump… and miss one out.')
scene('v25rem', ['walk', 'jump'], g=1.0, tail=3.6)
note('c4', 'walk', 1.5, 'start'); note('d4', 'walk', 2.1, 'start'); note('c4', 'jump', 1.5, 'start'); note('e4', 'jump', 2.1, 'start')
clip('dist', 'barnaby', 'The distance between two notes…' + B(0.5) + 'is called an interval.', speed=SP, show='The distance between two notes… is called an interval.')
scene('v25dist', ['dist'], tail=3.8)
clip('cnt', 'melody', 'To find it…' + B(0.4) + 'count the letters.' + B(0.5) + 'Start on the first one.', speed=SP, show='To find it… count the letters. Start on the first one.')
scene('v25count', ['cnt'], tail=3.8)
clip('sec', 'barnaby', 'Cee…' + B(0.5) + 'Dee.' + B(0.5) + 'That is two letters…' + B(0.5) + 'a second.' + B(0.6) + 'Right next door.', speed=SP, show='C… D. That is two letters… a second. Right next door.')
scene('v25sec', ['sec'], tail=3.6); chord(['c4', 'd4'], 'sec', 0.6); note('c4', 'sec', 2.0); note('d4', 'sec', 2.7)
clip('third', 'melody', 'Cee…' + B(0.5) + 'Dee…' + B(0.5) + 'Ee.' + B(0.5) + 'Three letters…' + B(0.5) + 'a third.' + B(0.6) + 'We jump over one note.', speed=SP, show='C… D… E. Three letters… a third. We jump over one note.')
scene('v25third', ['third'], tail=3.8); chord(['c4', 'e4'], 'third', 0.6)
clip('fifth', 'barnaby', 'Cee…' + B(0.4) + 'Dee…' + B(0.4) + 'Ee…' + B(0.4) + 'Eff…' + B(0.4) + 'Gee.' + B(0.5) + 'Five letters…' + B(0.5) + 'a fifth!' + B(0.6) + 'We jump over three notes.', speed=SP, show='C… D… E… F… G. Five letters… a fifth! We jump over three notes.')
scene('v25fifth', ['fifth'], tail=3.8); chord(['c4', 'g4'], 'fifth', 0.6)
clip('hear', 'melody', 'A second is close…' + B(0.5) + 'a third is sweet…' + B(0.5) + 'a fifth is open.', speed=SP, show='A second is close… a third is sweet… a fifth is open.')
scene('v25hear', ['hear'], tail=3.0)
chord(['c4', 'd4'], 'hear', 0.2, 'start'); chord(['c4', 'e4'], 'hear', 2.6, 'start'); chord(['c4', 'g4'], 'hear', 5.0, 'start')

clip('yourturn25', 'barnaby', 'Your turn!' + B(0.4) + 'Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
clip('q1ask', 'melody', 'Cee to Ee…' + B(0.4) + 'what interval?', speed=SP, show='C to E… what interval?')
clip('a1', 'barnaby', 'A third!', speed=0.85, prev='C to E, what interval?')
scene('v25q1', ['yourturn25', 'q1ask', 'a1'], g=0.7, tail=1.8); gap['q1ask'] = 0.8; gap['a1'] = 4.6
clip('q2ask', 'barnaby', 'Cee to Gee…' + B(0.4) + 'what interval?', speed=SP, show='C to G… what interval?')
clip('a2', 'melody', 'A fifth!', speed=0.85, prev='C to G, what interval?')
scene('v25q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 5.0
clip('q3ask', 'melody', 'Dee to Ee…' + B(0.4) + 'what interval?', speed=SP, show='D to E… what interval?')
clip('a3', 'barnaby', 'A second!', speed=0.85, prev='D to E, what interval?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v25q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['a3'] = 4.4; gap['qwell'] = 3.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'tick', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game25', 'barnaby', 'Play How Far Apart' + B(0.3) + 'and count the letters!', speed=SP, show='Play How Far Apart and count the letters!')
scene('outro25', ['game1', 'game25'], lead=0.6, g=0.5, tail=1.6)
clip('sub25', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro25b', ['sub25', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Jumping Over Notes', 'titleAt': 'jumping', 'nugget': 25, 'game': 'How Far Apart', 'gameFile': 'how_far_apart.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video25.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
