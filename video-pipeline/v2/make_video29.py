#!/usr/bin/env python3
"""Write script_video29.json: Nugget 29, "Home and Away" (C chord = home, G chord = away; they belong to a family of chords). Draft 21 Dec 2026.
   python3 make_video29.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video29 --dry && python3 pacing_check.py video29
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, beats, gap = [], [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def B(s): return f' <break time="{s}s" /> '
SP = 0.88


CH = {'C': ['c4', 'e4', 'g4'], 'G': ['b3', 'd4', 'g4']}   # G chord in the same hand position as C (B D G)
def chord(cid, off, name, dur): events.append({'kind': 'run', 'notes': CH[name], 'step': 0, 'clip': cid, 'off': off, 'vol': 0.45, 'dur': dur, 'from': 'end'})
def tune(cid, seq):   # seq: [(off, chord, dur)]
    for off, nm, dur in seq: chord(cid, off, nm, dur)

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'home and away!', speed=SP, show='Today we are going to learn about… home and away!')
scene('today', ['today'], tail=2.0)

clip('rem29', 'melody', 'Remember?' + B(0.5) + 'Notes played together' + B(0.3) + 'make a chord.', speed=SP, show='Remember? Notes played together make a chord.')
scene('v29rem', ['rem29'], tail=3.2); chord('rem29', 0.4, 'C', 1.8)

clip('home1', 'barnaby', 'Here is a chord. It is called C.' + B(0.5) + 'It sounds like…' + B(0.6) + 'home.', speed=SP, show='Here is a chord. It is called C. It sounds like… home.')
clip('home2', 'melody', 'Home sounds calm and settled.' + B(0.5) + 'Like walking in through your own front door.', speed=SP, show='Home sounds calm and settled. Like walking in through your own front door.')
scene('v29home', ['home1'], tail=2.6); scene('v29home2', ['home2'], tail=3.2); chord('home1', 0.3, 'C', 2.4)

clip('away1', 'barnaby', 'Here is another chord. It is called G.' + B(0.5) + 'It sounds like…' + B(0.6) + 'away.', speed=SP, show='Here is another chord. It is called G. It sounds like… away.')
clip('away2', 'melody', 'Away sounds like going somewhere.' + B(0.5) + 'It wants to keep moving!', speed=SP, show='Away sounds like going somewhere. It wants to keep moving!')
scene('v29away', ['away1'], tail=2.6); scene('v29away2', ['away2'], tail=3.2); chord('away1', 0.3, 'G', 2.4)

clip('walk', 'barnaby', 'A tune is like a walk.' + B(0.6) + 'It starts at home…' + B(0.5) + 'goes away…' + B(0.5) + 'and comes back home.', speed=SP, show='A tune is like a walk. It starts at home… goes away… and comes back home.')
scene('v29walk', ['walk'], tail=4.6); tune('walk', [(0.5, 'C', 1.0), (1.7, 'G', 1.0), (2.9, 'C', 1.8)])

clip('feel1', 'melody', 'Listen to the away chord.', speed=0.8)
clip('feel2', 'barnaby', 'Can you feel it?' + B(0.5) + 'It wants to go home!', speed=SP, show='Can you feel it? It wants to go home!')
scene('v29feel', ['feel1', 'feel2'], g=2.6, tail=3.4); chord('feel1', 0.3, 'G', 2.2); chord('feel2', 0.5, 'C', 2.6)

clip('end1', 'melody', 'When a tune comes home…' + B(0.5) + 'it feels finished.', speed=SP, show='When a tune comes home… it feels finished.')
scene('v29end', ['end1'], tail=3.8); chord('end1', 0.4, 'C', 2.6)

clip('fam1', 'melody', 'C and G are part of a family of chords.', speed=0.72)
clip('fam2', 'barnaby', 'Later…' + B(0.5) + 'we will meet the rest of the family!', speed=SP, show='Later… we will meet the rest of the family!')
scene('v29fam', ['fam1', 'fam2'], g=0.8, tail=3.6)

clip('yourturn29', 'barnaby', 'Your turn!' + B(0.4) + 'Is it home…' + B(0.4) + 'or away?', speed=SP, show='Your turn! Is it home… or away?')
scene('v29turn', ['yourturn29'], tail=1.5)
clip('q1ask', 'melody', 'Listen. Is this chord home…' + B(0.4) + 'or away?', speed=0.8)
clip('a1', 'barnaby', 'Home!', speed=0.85, prev='Listen. Is this chord home… or away?')
scene('v29q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.6; chord('q1ask', 0.3, 'C', 2.0)
clip('q2ask', 'barnaby', 'Listen. Is this chord home…' + B(0.4) + 'or away?', speed=0.8)
clip('a2', 'melody', 'Away!', speed=0.85, prev='Listen. Is this chord home… or away?')
scene('v29q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 4.6; chord('q2ask', 0.3, 'G', 2.0)
clip('q3ask', 'melody', 'Listen to the tune. Does it end at home…' + B(0.4) + 'or away?', speed=0.78)
clip('a3', 'barnaby', 'Home!', speed=0.85, prev='Listen to the tune. Does it end at home… or away?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v29q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['q3ask'] = 0.2; gap['a3'] = 5.4; gap['qwell'] = 1.2
tune('q3ask', [(0.4, 'C', 1.0), (1.6, 'G', 1.0), (2.8, 'C', 1.8)])
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'tick', 'clip': 'a2', 'off': -0.2}, {'kind': 'pop', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game29', 'barnaby', 'Play Home or Away' + B(0.3) + 'and find the way home!', speed=SP, show='Play Home or Away and find the way home!')
scene('outro29', ['game1', 'game29'], lead=0.6, g=0.5, tail=1.6)
clip('sub29', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro29b', ['sub29', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Home and Away', 'titleAt': 'home', 'nugget': 29, 'game': 'Home or Away', 'gameFile': 'home_or_away.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video29.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
