#!/usr/bin/env python3
"""Write script_video34.json: Nugget 34, "Left Hand's Turn" (5 3 1 on C E G, move to D F A, chords with Harmony, then both hands take turns)."""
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
clip('today', 'barnaby', 'Today we are going to learn about… your left hand!', speed=0.85, show='Today we are going to learn about… your left hand!')
scene('today34', ['today'], tail=1.8)
say('rem', 'melody', 'Last time, your right hand did this.', 0.82)
scene('v34rem', ['rem'], tail=3.0); run(['c4', 'e4', 'g4'], 'rem', 0.4, 0.7)
say('home', 'melody', 'Now your left hand. Little finger on C, thumb on G.', 0.8)
scene('v34home', ['home'], tail=4.0); run(['c3', 'd3', 'e3', 'f3', 'g3'], 'home', 0.3, 0.55)
say('skip', 'ivory', 'Miss one out! Five, three, one.', 0.8)
scene('v34skip', ['skip'], tail=3.6); run(['c3', 'e3', 'g3'], 'skip', 0.4, 0.8)
clip('meet', 'barnaby', 'And this is our friend… <break time="0.5s" /> Harmony! <break time="0.5s" /> She loves notes that play together.', '../video15/meet')
scene('v15meet', ['meet'], tail=1.4)
clip('cchord', 'melody', 'All together now… that is the chord of C major!', '../video33/cchord')
scene('v34chordc', ['cchord'], tail=3.6)
for o in (0.4, 2.0): run(['c3', 'e3', 'g3'], 'cchord', o, 0.0, 1.5)
say('move', 'barnaby', 'I love low notes! Now move your hand up one key.', 0.8)
scene('v34move', ['move'], tail=2.4)
clip('new', 'ivory', 'Same fingers… new notes! D, F and A.', '../video33/new')
scene('v34new', ['new'], tail=3.6); run(['d3', 'f3', 'a3'], 'new', 0.4, 0.8)
clip('dchord', 'melody', 'And all together… D minor!', '../video33/dchord')
scene('v34chordd', ['dchord'], tail=3.6)
for o in (0.4, 2.0): run(['d3', 'f3', 'a3'], 'dchord', o, 0.0, 1.5)
say('tune', 'melody', 'Now your two hands take turns. Listen!', 0.82)
scene('v34tune', ['tune'], tail=11.4)
for off, notes in ((0.5, ['c3', 'e3', 'g3']), (2.3, ['c4', 'e4', 'g4']), (4.1, ['d3', 'f3', 'a3']), (5.9, ['d4', 'f4', 'a4'])): run(notes, 'tune', off, 0.55)
for h in (['c3', 'e3', 'g3'], ['c4', 'e4', 'g4']): run(h, 'tune', 8.0 if h[0] == 'c3' else 9.3, 0.0, 1.8)
clip('yourturn', 'barnaby', 'Your turn! Can you name the fingers?', '../video32/yourturn')
scene('v34turn', ['yourturn'], tail=1.0)
say('q1ask', 'melody', 'Left hand: which finger plays C?', 0.82)
say('a1', 'ivory', 'Your little finger… five!', 0.82)
scene('v34q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.8
say('q2ask', 'barnaby', 'We move up one key. Which note is under your thumb?', 0.82)
say('a2', 'ivory', "It's A!", 0.82)
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v34q2', ['q2ask', 'a2', 'qwell'], g=0.7, tail=1.4); gap['a2'] = 4.8; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]
say('game34', 'ivory', "Now come and play Left Hand's Turn.", 0.82)
scene('outro31', ['game1', 'game34'], lead=0.6, g=0.5, tail=1.4)
clip('like31', 'barnaby', 'And if you liked this Nugget, please give it a like! It helps the channel grow.', '../video31/like31')
scene('outro31like', ['like31'], lead=0.4, tail=1.4)
clip('sub34', 'melody', 'Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.', '../video12/sub12')
scene('outro31b', ['sub34', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': "Left Hand's Turn", 'titleAt': 'left', 'nugget': 34, 'game': "Left Hand's Turn", 'gameFile': 'left_hand_turn.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video34.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(c["text"]) for c in new)} chars in {len(new)} clips')
