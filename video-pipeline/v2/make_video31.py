#!/usr/bin/env python3
"""Write script_video31.json: Nugget 31, "Playing the Scale" (C major, right hand, one octave up; fingers 1 2 3, thumb tucks under, 1 2 3 4 5). Opens Season 2. Draft 21 Dec 2026.
   python3 make_video31.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video31 --dry && python3 pacing_check.py video31
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, beats, gap = [], [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def B(s): return f' <break time="{s}s" /> '
def run(notes, anchor, off, step, frm='end', dur=1.1): events.append({'kind': 'run', 'notes': notes, 'step': step, 'clip': anchor, 'from': frm, 'off': off, 'vol': 0.45, 'dur': dur})
def wnote(n, anchor, word, off=0.45, dur=1.1): events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'word': word, 'off': off, 'vol': 0.45, 'dur': dur})
SP = 0.88
SCALE = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4', 'c5']

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('welcome31', 'melody', 'And welcome to Season Two!' + B(0.5) + 'From now on, we learn to play!', speed=SP, show='And welcome to Season Two! From now on, we learn to play!')
scene('v31s2', ['welcome31'], tail=2.0)

clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'playing the scale!', speed=SP, show='Today we are going to learn about… playing the scale!')
scene('today31', ['today'], tail=2.0)

clip('rem31', 'melody', 'Remember the C major scale?' + B(0.5) + 'Eight notes, from C up to the next C.', speed=SP, show='Remember the C major scale? Eight notes, from C up to the next C.')
scene('v31rem', ['rem31'], tail=5.2)
run(SCALE, 'rem31', 0.4, 0.55)

clip('hand31', 'barnaby', 'Today we play it with our right hand.' + B(0.5) + 'The thumb is finger one…' + B(0.4) + 'then two…' + B(0.4) + 'three…' + B(0.4) + 'four…' + B(0.4) + 'and the little finger is five.',
     speed=SP, show='Today we play it with our right hand. The thumb is finger one… then two… three… four… and the little finger is five.')
scene('v31hand', ['hand31'], tail=3.0)

clip('ivory31', 'melody', 'And please say hello to Ivory, the piano panda!', speed=SP, show='And please say hello to Ivory, the piano panda!')
clip('ivory31b', 'ivory', "Hello, everyone! I'm Ivory." + B(0.4) + "I'm here to help your fingers!", speed=SP, show="Hello, everyone! I'm Ivory. I'm here to help your fingers!")
scene('v31ivory', ['ivory31', 'ivory31b'], g=0.5, tail=2.0)

clip('f123', 'melody', 'Finger one plays C…' + B(0.5) + 'finger two plays D…' + B(0.5) + 'finger three plays E.', speed=SP, show='Finger one plays C… finger two plays D… finger three plays E.')
scene('v31a', ['f123'], tail=3.0)
wnote('c4', 'f123', 'c', 0.05); wnote('d4', 'f123', 'd', 0.05); wnote('e4', 'f123', 'e', 0.05)

clip('tuck1', 'barnaby', 'But we have only five fingers…' + B(0.5) + 'and eight notes!', speed=SP, show='But we have only five fingers… and eight notes!')
scene('v31tuck1', ['tuck1'], tail=3.0)
clip('tuck2', 'melody', 'So after E,' + B(0.4) + 'the thumb tucks under…' + B(0.6) + 'to play F.', speed=SP, show='So after E, the thumb tucks under… to play F.')
clip('ivtuck', 'ivory', 'Watch my thumb go under!', speed=SP, show='Watch my thumb go under!')
scene('v31tuck2', ['tuck2', 'ivtuck'], g=0.5, tail=3.0)
wnote('f4', 'tuck2', 'f', 0.05, dur=1.4)

clip('f12345', 'barnaby', 'Now fingers one…' + B(0.3) + 'two…' + B(0.3) + 'three…' + B(0.3) + 'four…' + B(0.3) + 'five…' + B(0.4) + 'play F, G, A, B, C.', speed=SP, show='Now fingers one… two… three… four… five… play F, G, A, B, C.')
scene('v31b', ['f12345'], tail=3.5)
for i, n in enumerate(['f4', 'g4', 'a4', 'b4', 'c5']): events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': 'f12345', 'word': 'play', 'off': 1.15 + i * 0.6, 'vol': 0.45, 'dur': 0.9})

clip('whole31', 'melody', 'Here is the whole scale, slowly…' + B(0.5) + 'and it finishes on C…' + B(0.4) + 'home!', speed=SP, show='Here is the whole scale, slowly… and it finishes on C… home!')
scene('v31whole', ['whole31'], tail=6.0)
run(SCALE, 'whole31', 0.5, 0.65, dur=1.2)

clip('yourturn31', 'barnaby', 'Your turn!' + B(0.4) + 'Can you name the fingers?', speed=SP, show='Your turn! Can you name the fingers?')
scene('v31turn', ['yourturn31'], tail=1.5)
clip('q1ask', 'melody', 'Which finger plays F?', speed=0.85)
clip('a1', 'barnaby', 'The thumb! Finger one!', speed=0.85, prev='Which finger plays F?')
scene('v31q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.8
clip('q2ask', 'barnaby', 'Which finger plays the top C?', speed=0.85)
clip('a2', 'melody', 'Finger five! The little finger!', speed=0.85, prev='Which finger plays the top C?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v31q2', ['q2ask', 'a2', 'qwell'], g=0.7, tail=1.4); gap['a2'] = 4.8; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game31', 'ivory', 'Next time, we come back down!' + B(0.4) + 'Now come and play the scale with me!', speed=SP, show='Next time, we come back down! Now come and play the scale with me!')
scene('outro31', ['game1', 'game31'], lead=0.6, g=0.5, tail=1.6)
clip('like31', 'barnaby', 'And if you liked this Nugget,' + B(0.3) + 'please give it a like!' + B(0.4) + 'It helps the channel grow.', speed=SP, show='And if you liked this Nugget, please give it a like! It helps the channel grow.')
scene('outro31like', ['like31'], lead=0.4, tail=1.6)
clip('sub31', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro31b', ['sub31', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Playing the Scale', 'titleAt': 'scale', 'nugget': 31, 'game': 'Play the Scale', 'gameFile': 'play_the_scale.html',
          'todayLead': 'Today we are going to learn about', 'beats': beats,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap,'voices': {'ivory': 'EXAVITQu4vr4xnSDxMaL'}, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video31.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
