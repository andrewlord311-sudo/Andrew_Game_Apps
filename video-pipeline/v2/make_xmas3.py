#!/usr/bin/env python3
"""Write script_xmas3.json: the second Christmas special, "Ode to Joy" with the words "Joyful, joyful, we adore Thee".
Andrew's idea (8 Dec 2026), to follow the popular Jingle Bells special. Beethoven's tune and Henry van Dyke's words
(1907; van Dyke died 1933) are both out of copyright; this is our own simplified arrangement.

Right hand, thumb on Middle C (C D E F G), plus ONE left-hand note: low G in the third line. Beethoven's own rhythm is
kept (Andrew, 8 Dec 2026: without it "the tune loses character"): dotted line endings, and the quaver pair E F in line 3
on "and" and "the". Every spoken line is an existing recording (no new ElevenLabs credits).
   python3 make_xmas3.py && python3 build_timeline.py xmas3 && python3 pacing_check.py xmas3 && node render.mjs xmas3
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
FING = {'c4': 1, 'd4': 2, 'e4': 3, 'f4': 4, 'g4': 5}

def line(notes, words):
    """notes: 'e e f g ... e:1.5 d:.5 d:2' (':n' = beats; 'G' = the left-hand low G); words: one per note ('–' = same syllable)."""
    ns, ws = notes.split(), words.split()
    assert len(ns) == len(ws), (len(ns), len(ws), words)
    out = []
    for n, w in zip(ns, ws):
        name, _, ln = n.partition(':')
        out.append(('g3' if name == 'G' else name + '4', float(ln or 1), w.replace('_', ' ')))
    return out

L1 = line('e e f g g f e d c c d e e:1.5 d:.5 d:2', 'Joy- ful, joy- ful, we a- dore Thee, God of glo- ry, Lord of love;')
L2 = line('e e f g g f e d c c d e d:1.5 c:.5 c:2', "Hearts un- fold like flow'rs be- fore Thee, Op'- ning to the sun a- bove.")
L3 = line('d d e c d e:.5 f:.5 e c d e:.5 f:.5 e d c d G:2', 'Melt the clouds of sin and – sad- ness; Drive the – dark of doubt a- way;')
L4 = line('e e f g g f e d c c d e d:1.5 c:.5 c:2', 'Giv- er of im- mor- tal glad- ness, Fill us with the light of day!')
LINES = {1: L1, 2: L2, 3: L3, 4: L4}
LEARN, FULL = 0.72, 0.56          # seconds per crotchet: learning speed, then the whole song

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
            lh = note == 'g3'
            events.append({'kind': 'run', 'notes': [note], 'step': 1, 'clip': anchor, 'from': 'end', 'off': round(t, 3),
                           'vol': 0.5, 'dur': round(beats * beat + 0.35, 3), 'sc': sc, 'syl': syl, 'fing': 5 if lh else FING[note],
                           'ln': ln, 'ix': ix, 'len': beats, 'beat': beat, **({'lh': 1} if lh else {})})
            t += beats * beat
    return t

# ---------------- opening: welcome, then the title with the tune ----------------
scene('opener', ['opener'], lead=0.8, tail=1.1)
used = tune('oj_title', 'opener', 1.1 + 0.6 + 0.5, [1], FULL)
scene('oj_title', [], lead=0.6, tail=used - 1.1 - 0.6 + 1.4)

# ---------------- getting ready: video 17's own scenes and lines ----------------
clip('only', 'melody', 'Just the right hand… <break time="0.5s" /> the left hand comes later.', '../video17/only', show='Just the right hand… the left hand comes later.')
clip('showr', 'barnaby', 'Show me your right hand.', '../video7/showr')
clip('thumb', 'barnaby', 'Put your thumb… <break time="0.4s" /> on Middle C.', '../video17/thumb', show='Put your thumb… on Middle C.')
clip('num', 'melody', 'Each finger has a number.', '../video17/num')
for i, src in enumerate(['../video5/c1', '../video5/c2', '../video5/c3', '../video5/c4', '../video1/n5']):
    clip(f'c{i+1}', 'melody', ['One.', 'Two.', 'Three.', 'Four.', 'Five.'][i], src, **({'quiet': True} if i < 4 else {}))
clip('notes', 'barnaby', 'Each finger plays a note.', '../video17/notes')
for l in 'CDEFG': clip('l' + l, 'melody', l + '.', f'../video3/l{l}', show=l, quiet=True)
scene('v17only', ['only', 'showr'], gap=0.8, tail=2.4)
scene('v17thumb', ['thumb'], tail=2.8)
scene('v17nums', ['num', 'c1', 'c2', 'c3', 'c4', 'c5'], gap=0.75, tail=2.6)
scene('v17notes', ['notes', 'lC', 'lD', 'lE', 'lF', 'lG'], gap=0.75, tail=2.4)
for l, n in zip('CDEFG', ['c4', 'd4', 'e4', 'f4', 'g4']):
    events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': 'l' + l, 'off': -0.05, 'vol': 0.45, 'dur': 1.0})

# ---------------- the one left-hand note ----------------
clip('showl', 'barnaby', 'Show me your left hand.', '../video7/showl')
clip('lowg', 'melody', 'G.', '../video3/lG', show='G')
scene('oj_left', ['showl', 'lowg'], gap=1.6, tail=3.6)
events.append({'kind': 'run', 'notes': ['g3'], 'step': 1, 'clip': 'lowg', 'from': 'end', 'off': 0.5, 'vol': 0.55, 'dur': 1.6, 'sc': 'oj_left'})

# ---------------- learning it, line by line: listen, then play with me ----------------
def learn(sid, cid, src, who, text, ln, countin, tail_extra=1.5):
    clip(cid, who, text, src)
    used = tune(sid, cid, 0.7, [ln], LEARN, countin)
    scene(sid, [cid], tail=used + tail_extra)
learn('oj1a', 'listen1', '../video9/listen', 'melody', 'Listen.', 1, False)
learn('oj1b', 'play1', '../video17/play', 'barnaby', 'Play with me!', 1, True)
learn('oj2a', 'listen2', '../video9/listen', 'melody', 'Listen.', 2, False)
learn('oj2b', 'play2', '../video17/play', 'barnaby', 'Play with me!', 2, True)
clip('qwell1', 'barnaby', "You've got it!", '../video2/qwell')
scene('xpraise1', ['qwell1'], tail=2.0)
events.append({'kind': 'sparkle', 'clip': 'qwell1', 'off': -0.1})
learn('oj3a', 'listen3', '../video9/listen', 'melody', 'Listen.', 3, False)
learn('oj3b', 'play3', '../video17/play', 'barnaby', 'Play with me!', 3, True)
learn('oj4', 'play4', '../video17/play', 'barnaby', 'Play with me!', 4, True)
clip('well1', 'barnaby', 'Brilliant!', '../video1/well')
scene('xpraise2', ['well1'], tail=2.0)
events.append({'kind': 'sparkle', 'clip': 'well1', 'off': -0.1})

# ---------------- the whole song, a little faster ----------------
clip('yourturn', 'barnaby', 'Your turn! <break time="0.4s" /> Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
used = tune('ojall', 'yourturn', 0.7, [1, 2, 3, 4], FULL, True)
scene('ojall', ['yourturn'], tail=used + 1.8)
clip('qwell2', 'barnaby', "You've got it!", '../video2/qwell')
scene('xpraise3', ['qwell2'], tail=2.2)
events.append({'kind': 'sparkle', 'clip': 'qwell2', 'off': -0.1})

# ---------------- goodbye ----------------
clip('sub', 'melody', 'Grown-ups, <break time="0.4s" /> subscribe so you never miss a Nugget. <break time="0.5s" /> New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('xout', ['sub', 'bye'], lead=2.6, gap=0.6, tail=3.6)

script = {'title': 'Christmas special · Ode to Joy', 'titleAt': None, 'nugget': None, 'xmas': True,
          'game': 'Christmas music activities', 'gameFile': 'christmas/', 'todayLead': None,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_xmas3.json', 'w'), indent=1, ensure_ascii=False)
print(f'{len(clips)} clips, {len(scenes)} scenes, {len(events)} events; new speech: 0 characters')
