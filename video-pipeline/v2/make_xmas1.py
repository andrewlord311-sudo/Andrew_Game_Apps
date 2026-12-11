#!/usr/bin/env python3
"""Write script_xmas1.json: the Christmas special "Jingle Bells with five fingers".
Every spoken line is an existing recording (no new ElevenLabs credits). The tune is the super-easy
arrangement Andrew approved on 25 Nov 2026 (right hand, thumb on Middle C, crotchets/minims/semibreves).
   python3 make_xmas1.py && python3 build_timeline.py xmas1 && python3 pacing_check.py xmas1 && node render.mjs xmas1
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
FING = {'c4': 1, 'd4': 2, 'e4': 3, 'f4': 4, 'g4': 5}
# (note, beats, syllable). A syllable ending in "-" joins to the next one.
L1 = [('e4', 1, 'Jin-'), ('e4', 1, 'gle'), ('e4', 2, 'bells,'),
      ('e4', 1, 'jin-'), ('e4', 1, 'gle'), ('e4', 2, 'bells,'),
      ('e4', 1, 'jin-'), ('g4', 1, 'gle'), ('c4', 1, 'all'), ('d4', 1, 'the'),
      ('e4', 4, 'way!')]
L2a = [('f4', 1, 'Oh,'), ('f4', 1, 'what'), ('f4', 1, 'fun'), ('f4', 1, 'it'),
       ('f4', 1, 'is'), ('e4', 1, 'to'), ('e4', 1, 'ride'), ('e4', 0.5, 'in'), ('e4', 0.5, 'a')]
L2 = L2a + [('e4', 1, 'one-'), ('d4', 1, 'horse'), ('d4', 1, 'o-'), ('e4', 1, 'pen'),
            ('d4', 2, 'sleigh,'), ('g4', 2, 'hey!')]
L4 = L2a + [('g4', 1, 'one-'), ('g4', 1, 'horse'), ('f4', 1, 'o-'), ('d4', 1, 'pen'),
            ('c4', 4, 'sleigh!')]
LINES = {1: L1, 2: L2, 3: L1, 4: L4}
LEARN, FULL = 0.75, 0.6          # seconds per crotchet: learning speed, then the whole song

clips, scenes, events = [], [], []
def clip(cid, who, text, src, **kw): clips.append({'id': cid, 'who': who, 'text': text, 'src': src, **kw})
def scene(sid, ids, lead=0.5, gap=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': gap, 'tail': tail})
def tune(sc, anchor, off, lines, beat, countin=False):
    """piano notes for `lines`, starting `off` s after clip `anchor` ends; returns the time used after the anchor"""
    t = off
    if countin:
        for i in range(4):
            events.append({'kind': 'tick', 'clip': anchor, 'from': 'end', 'off': round(t, 3), 'sc': sc, 'ci': i + 1}); t += beat
    for ln in lines:
        for ix, (note, beats, syl) in enumerate(LINES[ln]):
            events.append({'kind': 'run', 'notes': [note], 'step': 1, 'clip': anchor, 'from': 'end', 'off': round(t, 3),
                           'vol': 0.5, 'dur': round(beats * beat + 0.35, 3), 'sc': sc, 'syl': syl, 'fing': FING[note],
                           'ln': ln, 'ix': ix, 'len': beats, 'beat': beat})
            t += beats * beat
    return t

# ---------------- opening: welcome, then the title with the tune (no new voice) ----------------
scene('opener', ['opener'], lead=0.8, tail=1.1)
used = tune('xtitle', 'opener', 1.1 + 0.6 + 0.5, [1], FULL)
scene('xtitle', [], lead=0.6, tail=used - 1.1 - 0.6 + 1.6)

# ---------------- getting ready: video 17's own scenes and lines ----------------
clip('only', 'melody', 'Just the right hand… <break time="0.5s" /> the left hand comes later.', '../video17/only', show='Just the right hand… the left hand comes later.')
clip('showr', 'barnaby', 'Show me your right hand.', '../video7/showr')
clip('thumb', 'barnaby', 'Put your thumb… <break time="0.4s" /> on Middle C.', '../video17/thumb', show='Put your thumb… on Middle C.')
clip('num', 'melody', 'Each finger has a number.', '../video17/num')
for i, src in enumerate(['../video5/c1', '../video5/c2', '../video5/c3', '../video5/c4', '../video1/n5']):
    clip(f'c{i+1}', 'melody', ['One.', 'Two.', 'Three.', 'Four.', 'Five.'][i], src, **({'quiet': True} if i < 4 else {}))
clip('notes', 'barnaby', 'Each finger plays a note.', '../video17/notes')
for l in 'CDEFG': clip('l' + l, 'melody', l + '.', f'../video3/l{l}', show=l, quiet=True)
clip('e3', 'melody', 'When your thumb is on C… <break time="0.4s" /> finger three plays E.', '../video17/e3', show='When your thumb is on C… finger three plays E.')
scene('v17only', ['only', 'showr'], gap=0.8, tail=2.6)
scene('v17thumb', ['thumb'], tail=3.0)
scene('v17nums', ['num', 'c1', 'c2', 'c3', 'c4', 'c5'], gap=0.75, tail=3.0)
scene('v17notes', ['notes', 'lC', 'lD', 'lE', 'lF', 'lG'], gap=0.75, tail=2.6)
for l, n in zip('CDEFG', ['c4', 'd4', 'e4', 'f4', 'g4']):
    events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': 'l' + l, 'off': -0.05, 'vol': 0.45, 'dur': 1.0})
scene('v17e', ['e3'], tail=3.0)

# ---------------- learning it, line by line: listen, then play with me ----------------
def learn(sid, cid, src, who, text, line, countin, tail_extra=1.6):
    clip(cid, who, text, src)
    used = tune(sid, cid, 0.7, [line], LEARN, countin)
    scene(sid, [cid], tail=used + tail_extra)
learn('xs1a', 'listen1', '../video9/listen', 'melody', 'Listen.', 1, False)
learn('xs1b', 'play1', '../video17/play', 'barnaby', 'Play with me!', 1, True)
learn('xs2a', 'listen2', '../video9/listen', 'melody', 'Listen.', 2, False)
learn('xs2b', 'play2', '../video17/play', 'barnaby', 'Play with me!', 2, True)
clip('qwell1', 'barnaby', "You've got it!", '../video2/qwell')
scene('xpraise1', ['qwell1'], tail=2.0)
events.append({'kind': 'sparkle', 'clip': 'qwell1', 'off': -0.1})
learn('xs3', 'play3', '../video17/play', 'barnaby', 'Play with me!', 3, True)
learn('xs4a', 'listen4', '../video9/listen', 'melody', 'Listen.', 4, False)
learn('xs4b', 'play4', '../video17/play', 'barnaby', 'Play with me!', 4, True)
clip('well1', 'barnaby', 'Brilliant!', '../video1/well')
scene('xpraise2', ['well1'], tail=2.0)
events.append({'kind': 'sparkle', 'clip': 'well1', 'off': -0.1})

# ---------------- the whole song, a little faster ----------------
clip('yourturn', 'barnaby', 'Your turn! <break time="0.4s" /> Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
used = tune('xsall', 'yourturn', 0.7, [1, 2, 3, 4], FULL, True)
scene('xsall', ['yourturn'], tail=used + 1.8)
clip('qwell2', 'barnaby', "You've got it!", '../video2/qwell')
scene('xpraise3', ['qwell2'], tail=2.2)
events.append({'kind': 'sparkle', 'clip': 'qwell2', 'off': -0.1})

# ---------------- goodbye ----------------
clip('sub', 'melody', 'Grown-ups, <break time="0.4s" /> subscribe so you never miss a Nugget. <break time="0.5s" /> New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('xout', ['sub', 'bye'], lead=2.6, gap=0.6, tail=3.6)

script = {'title': 'Christmas special · Jingle Bells', 'titleAt': None, 'nugget': None, 'xmas': True,
          'game': 'Christmas music activities', 'gameFile': 'christmas/', 'todayLead': None,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_xmas1.json', 'w'), indent=1, ensure_ascii=False)
print(f'{len(clips)} clips, {len(scenes)} scenes, {len(events)} events')
