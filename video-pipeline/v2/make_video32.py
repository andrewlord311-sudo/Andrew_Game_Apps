#!/usr/bin/env python3
"""Write script_video32.json: Nugget 32, "Coming Back Down" (C major, right hand, one octave down: 5 4 3 2 1, finger 3 crosses over the thumb, 3 2 1). Ivory returns and speaks. Andrew approved 21 Dec 2026.
   python3 make_video32.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video32 --dry
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def say(cid, who, text, sp=0.88): clip(cid, who, text, speed=sp, show=text)
def run(notes, anchor, off, step, dur=1.1): events.append({'kind': 'run', 'notes': notes, 'step': step, 'clip': anchor, 'from': 'end', 'off': off, 'vol': 0.45, 'dur': dur})
UP = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4', 'c5']; DOWN = UP[::-1]

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today we are going to learn about… coming back down!', speed=0.88, show='Today we are going to learn about… coming back down!')
scene('today32', ['today'], tail=1.8)
say('rem32', 'melody', 'Last time… we played the scale going up.', 0.78)
scene('v32rem', ['rem32'], tail=5.0); run(UP, 'rem32', 0.3, 0.5)
say('hi32', 'melody', 'Here is Ivory again!')
say('hi32b', 'ivory', "Hello… I'm Ivory, the piano panda. Let's help your fingers… come back down!", 0.8)
scene('v32ivory', ['hi32', 'hi32b'], g=0.4, tail=1.6)
say('down1', 'ivory', 'Start with your little finger on the top C. Five, four, three, two, then your thumb.', 0.9)
scene('v32a', ['down1'], tail=4.8); run(DOWN[:5], 'down1', 0.4, 0.7)
say('prob', 'barnaby', 'Three notes to go, and no more fingers!')
scene('v32prob', ['prob'], tail=2.2)
say('cross', 'melody', 'So finger three crosses over the thumb, to play E.')
say('cross2', 'ivory', 'Over the top it goes!', 0.92)
scene('v32cross', ['cross', 'cross2'], g=0.6, tail=2.2); run(['e4'], 'cross2', 0.3, 1, 1.4)
say('then', 'melody', 'Then two and one, on D and C.')
scene('v32b', ['then'], tail=3.2); run(['d4', 'c4'], 'then', 0.4, 0.8)
say('whole', 'melody', 'Here it is, all the way down.')
scene('v32whole', ['whole'], tail=6.6); run(DOWN, 'whole', 0.4, 0.7)
say('round', 'barnaby', 'Now all the way up, and back down!')
scene('v32round', ['round'], tail=9.4); run(UP, 'round', 0.4, 0.5); run(DOWN, 'round', 4.9, 0.5)
say('yourturn', 'barnaby', 'Your turn! Can you name the fingers?')
scene('v32turn', ['yourturn'], tail=1.0)
say('q1ask', 'melody', 'Coming down, which finger plays E?', 0.85)
say('a1', 'ivory', 'Finger three! It crosses over!', 0.9)
scene('v32q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.8
say('q2ask', 'barnaby', 'Which finger plays the bottom C?', 0.85)
clip('a2', 'barnaby', 'The thumb! Finger one!', '../video31/a1')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v32q2', ['q2ask', 'a2', 'qwell'], g=0.7, tail=1.4); gap['a2'] = 4.8; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]
say('game32', 'ivory', 'Come and play… Down the Scale… with me!', 0.8)
scene('outro31', ['game1', 'game32'], lead=0.6, g=0.5, tail=1.4)
clip('like31', 'barnaby', 'And if you liked this Nugget, please give it a like! It helps the channel grow.', '../video31/like31')
scene('outro31like', ['like31'], lead=0.4, tail=1.4)
clip('sub32', 'melody', 'Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.', '../video12/sub12')
scene('outro31b', ['sub32', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Coming Back Down', 'titleAt': 'coming', 'nugget': 32, 'game': 'Down the Scale', 'gameFile': 'down_the_scale.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video32.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(c["text"]) for c in new)} chars in {len(new)} clips')
