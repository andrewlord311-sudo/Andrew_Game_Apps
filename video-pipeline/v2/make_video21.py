#!/usr/bin/env python3
"""Write script_video21.json: video 21, "Melody shapes" (a tune goes up, down, stays the same, or goes up and down like a wave).
Script note: vault, Music teaching/Videos and channel/Video scripts/Videos 21 to 25 scripts.md (draft 18 Nov, built 9 Dec 2026).
Reuse-first: lines with src are existing recordings; new lines (no src) are voiced only after Andrew OKs the silent preview.
   python3 make_video21.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video21 --dry && python3 pacing_check.py video21
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
STEP = 0.6                                   # seconds between the notes of a tune

clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5):
    scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def tune(notes, anchor, off, sc, frm='end', step=STEP):
    for i, n in enumerate(notes):
        events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': frm, 'off': round(off + i * step, 3),
                       'vol': 0.45, 'dur': 1.1, 'sc': sc})
def B(s): return f' <break time="{s}s" /> '

# ---- opening ----
scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'melody shapes.', speed=0.88,
     show='Today we are going to learn about… melody shapes.')
scene('today', ['today'], tail=2.0)

# ---- remember: higher, lower, the same (video 4) ----
clip('qHigher', 'melody', 'Higher!', '../video4/qHigher')
clip('qLower', 'melody', 'Lower!', '../video4/qLower')
clip('qSame', 'melody', 'The same!', '../video4/qSame')
scene('v21rem', ['qHigher', 'qLower', 'qSame'], lead=2.2, tail=2.2)
gap['qLower'] = 2.2; gap['qSame'] = 2.2
for cid, pair in (('qHigher', ['c4', 'g4']), ('qLower', ['g4', 'c4']), ('qSame', ['e4', 'e4'])):
    tune(pair, cid, -1.7, 'v21rem', frm='start', step=0.7)

# ---- a tune is a line of notes, and it has a shape ----
clip('shape', 'barnaby', 'A tune…' + B(0.3) + 'is a line of notes…' + B(0.5) + 'and it has a shape.', speed=0.84,
     show='A tune is a line of notes… and it has a shape.')
scene('v21line', ['shape'], tail=STEP * 5 + 2.4)
tune(['c4', 'd4', 'e4', 'd4', 'c4'], 'shape', 0.6, 'v21line')

# ---- the four shapes ----
for sid, cid, who, text, notes in (
        ('v21up', 'up', 'melody', 'This tune goes up.', ['c4', 'd4', 'e4', 'f4', 'g4']),
        ('v21down', 'down', 'barnaby', 'This one goes down.', ['g4', 'f4', 'e4', 'd4', 'c4']),
        ('v21same', 'same', 'melody', 'This one stays the same.', ['e4', 'e4', 'e4', 'e4', 'e4']),
        ('v21wavy', 'wavy', 'barnaby', 'And this one goes up and down…' + B(0.4) + 'like a wave.', ['c4', 'e4', 'd4', 'f4', 'e4'])):
    clip(cid, who, text, speed=0.88, **({'show': 'And this one goes up and down… like a wave.'} if cid == 'wavy' else {}))
    scene(sid, [cid], tail=STEP * len(notes) + 2.4)
    tune(notes, cid, 0.6, sid)

# ---- steps and skips make the shape smooth or jumpy (video 12's lines) ----
clip('walk', 'melody', 'A tune can walk…' + B(0.5) + 'one step at a time.', '../video12/walk', show='A tune can walk… one step at a time.')
scene('v21walk', ['walk'], tail=STEP * 4 + 2.4)
tune(['c4', 'd4', 'e4', 'f4'], 'walk', 0.6, 'v21walk')
clip('jump', 'barnaby', 'Or a tune can jump…' + B(0.5) + 'and miss one out.', '../video12/jump', show='Or a tune can jump… and miss one out.')
scene('v21jump', ['jump'], tail=STEP * 4 + 2.4)
tune(['c4', 'e4', 'g4', 'e4'], 'jump', 0.6, 'v21jump')

# ---- quiz ----
clip('yourturn21', 'melody', 'Your turn!' + B(0.4) + 'Listen and look.', '../video12/yourturn12', show='Your turn! Listen and look.')
scene('v21q0', ['yourturn21'], tail=1.6)
clip('whichq', 'barnaby', 'Which shape?', speed=0.9)
clip('a1', 'melody', 'Up!', prev='Which shape?')
scene('v21q1', ['whichq', 'a1'], tail=2.6)
tune(['c4', 'd4', 'f4', 'g4'], 'whichq', 0.5, 'v21q1')
gap['a1'] = 0.5 + STEP * 4 + 2.6
clip('whichq2', 'barnaby', 'Which shape?', 'whichq')
clip('a2', 'melody', 'Wavy!', prev='Which shape?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v21q2', ['whichq2', 'a2', 'qwell'], tail=2.0)
tune(['g4', 'e4', 'f4', 'd4', 'e4'], 'whichq2', 0.5, 'v21q2')
gap['a2'] = 0.5 + STEP * 5 + 2.6; gap['qwell'] = 1.0

# ---- goodbye ----
clip('game21', 'barnaby', 'Play Draw the Tune…' + B(0.4) + 'and draw what you hear!', speed=0.88, show='Play Draw the Tune… and draw what you hear!')
scene('outro21', ['game1', 'game21'], lead=0.6, g=0.5, tail=1.6)
clip('sub21', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro21b', ['sub21', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Melody shapes', 'titleAt': 'melody', 'nugget': 21, 'game': 'Draw the Tune', 'gameFile': 'draw_the_tune.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video21.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes, {len(events)} events; new speech {sum(len(c["text"]) for c in new)} chars in {len(new)} clips')
