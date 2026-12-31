#!/usr/bin/env python3
"""Write script_video33.json: Nugget 33, "Skip and Move" (right hand: 1 3 5 on C E G, then the hand moves up one key to D F A). Andrew approved 22 Dec 2026."""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def say(cid, who, text, sp=0.88): clip(cid, who, text, speed=sp, show=text)
def run(notes, anchor, off, step, dur=1.1): events.append({'kind': 'run', 'notes': notes, 'step': step, 'clip': anchor, 'from': 'end', 'off': off, 'vol': 0.45, 'dur': dur})
scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today we are going to learn about… skip and move!', speed=0.85, show='Today we are going to learn about… skip and move!')
scene('today33', ['today'], tail=1.8)
say('home', 'melody', 'Start at home… thumb on C, one finger on each key.', 0.8)
scene('v33home', ['home'], tail=4.0); run(['c4', 'd4', 'e4', 'f4', 'g4'], 'home', 0.3, 0.55)
say('skip', 'ivory', "Hello! Let's miss one out. Fingers one, three and five… play C, E and G.", 0.8)
scene('v33skip', ['skip'], tail=3.6); run(['c4', 'e4', 'g4'], 'skip', 0.4, 0.8)
say('still', 'melody', 'Your hand stays still… your fingers stretch!', 0.8)
scene('v33stretch', ['still'], tail=4.6); run(['c4', 'e4', 'g4', 'e4', 'c4'], 'still', 0.4, 0.65)
say('cchord', 'melody', 'All together now… that is the chord of C major!', 0.82)
scene('v33chordc', ['cchord'], tail=3.6)
for o in (0.4, 2.0): run(['c4', 'e4', 'g4'], 'cchord', o, 0.0, 1.5)
say('move', 'barnaby', 'Now lift your whole hand… and move up one key.', 0.8)
scene('v33move', ['move'], tail=2.4)
say('new', 'ivory', 'Same fingers… new notes! D, F and A.', 0.8)
scene('v33new', ['new'], tail=3.6); run(['d4', 'f4', 'a4'], 'new', 0.4, 0.8)
say('dchord', 'melody', 'And all together… D minor!', 0.82)
scene('v33chordd', ['dchord'], tail=3.6)
for o in (0.4, 2.0): run(['d4', 'f4', 'a4'], 'dchord', o, 0.0, 1.5)
say('tune', 'melody', 'Here is a little tune. Watch the hand move!', 0.8)
scene('v33tune', ['tune'], tail=9.8)
run(['c4', 'e4', 'g4', 'e4'], 'tune', 0.5, 0.55); run(['d4', 'f4', 'a4', 'f4'], 'tune', 3.2, 0.55); run(['c4', 'e4', 'g4', 'e4', 'c4'], 'tune', 5.9, 0.55)
clip('yourturn', 'barnaby', 'Your turn! Can you name the fingers?', '../video32/yourturn')
scene('v33turn', ['yourturn'], tail=1.0)
say('q1ask', 'melody', 'Which finger plays E?', 0.82)
say('a1', 'ivory', 'The middle one… finger three!', 0.82)
scene('v33q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.8
say('q2ask', 'barnaby', 'We move up one key. Which note is under your thumb?', 0.82)
say('a2', 'ivory', "It's D!", 0.82)
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v33q2', ['q2ask', 'a2', 'qwell'], g=0.7, tail=1.4); gap['a2'] = 4.8; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]
say('game33', 'ivory', 'Next time… your left hand! Now come and play Skip and Move.', 0.82)
scene('outro31', ['game1', 'game33'], lead=0.6, g=0.5, tail=1.4)
clip('like31', 'barnaby', 'And if you liked this Nugget, please give it a like! It helps the channel grow.', '../video31/like31')
scene('outro31like', ['like31'], lead=0.4, tail=1.4)
clip('sub33', 'melody', 'Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.', '../video12/sub12')
scene('outro31b', ['sub33', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Skip and Move', 'titleAt': 'skip', 'nugget': 33, 'game': 'Skip and Move', 'gameFile': 'skip_and_move.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video33.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(c["text"]) for c in new)} chars in {len(new)} clips')
