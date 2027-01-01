#!/usr/bin/env python3
"""Write script_birthday.json: the full Happy Birthday play-along piano tutorial (Andrew agreed, 1 Jan 2027).

The arrangement is the approved Tune of the week one (music/top100/make_tunes.py): two hands, both thumbs on Middle C,
left hand G A B (and C), right hand C D E F G, so neither hand has to move. Words and tune are out of copyright; the
arrangement is our own. Sung line 3 says "dear someone": no child's name.

Every spoken line is an existing recording (no new ElevenLabs credits).
   python3 make_birthday.py && python3 build_timeline.py birthday && python3 pacing_check.py birthday && node render.mjs birthday
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
# note -> (hand, finger)
HAND = {'g3': ('L', 4), 'a3': ('L', 3), 'b3': ('L', 2), 'c4': ('R', 1), 'd4': ('R', 2), 'e4': ('R', 3), 'f4': ('R', 4), 'g4': ('R', 5)}
# (note, beats, syllable). A syllable ending in "-" joins to the next one. Each line starts with a one-beat pick-up.
UP = [('g3', .5, 'Hap-'), ('g3', .5, 'py')]
L1 = UP + [('a3', 1, 'birth-'), ('g3', 1, 'day'), ('c4', 1, 'to'), ('b3', 2, 'you,')]
L2 = UP + [('a3', 1, 'birth-'), ('g3', 1, 'day'), ('d4', 1, 'to'), ('c4', 2, 'you,')]
L3 = UP + [('g4', 1, 'birth-'), ('e4', 1, 'day'), ('c4', 1, 'dear'), ('b3', 1, 'some-'), ('a3', 1, 'one,')]
L4 = [('f4', .5, 'Hap-'), ('f4', .5, 'py'), ('e4', 1, 'birth-'), ('c4', 1, 'day'), ('d4', 1, 'to'), ('c4', 3, 'you!')]
LINES = {1: L1, 2: L2, 3: L3, 4: L4}
LEARN, FULL, PARTY = 0.80, 0.68, 0.58      # seconds per crotchet

clips, scenes, events = [], [], []
def clip(cid, who, text, src, **kw): clips.append({'id': cid, 'who': who, 'text': text, 'src': src, **kw})
def scene(sid, ids, lead=0.5, gap=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': gap, 'tail': tail})
def note(sc, anchor, off, n, beats, beat, **kw):
    hand, fing = HAND[n]
    events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': 'end', 'off': round(off, 3), 'vol': 0.5,
                   'dur': round(beats * beat + 0.35, 3), 'sc': sc, 'fing': fing, 'len': beats, 'beat': beat,
                   **({'lh': 1} if hand == 'L' else {}), **kw})
def tune(sc, anchor, off, lines, beat, countin=False):
    """piano notes for `lines`, starting `off` s after clip `anchor` ends; returns the time used after the anchor"""
    t = off
    if countin:     # three beats in a bar: count one whole bar and two more, and the pick-up "Happy" lands on three
        for i, c in enumerate([1, 2, 3, 1, 2]):
            events.append({'kind': 'tick', 'clip': anchor, 'from': 'end', 'off': round(t, 3), 'sc': sc, 'ci': c}); t += beat
    for ln in lines:
        for ix, (n, beats, syl) in enumerate(LINES[ln]):
            note(sc, anchor, t, n, beats, beat, syl=syl, ln=ln, ix=ix)
            t += beats * beat
    return t

# ---------------- opening: welcome, then the title with the tune ----------------
scene('opener', ['opener'], lead=0.8, tail=1.1)
used = tune('hb_title', 'opener', 1.1 + 0.6 + 0.5, [1], FULL)
scene('hb_title', [], lead=0.6, tail=used - 1.1 - 0.6 + 1.6)

# ---------------- getting ready: two hands, thumbs share Middle C ----------------
clip('showl', 'barnaby', 'Show me your left hand.', '../video7/showl')
clip('showr', 'barnaby', 'Show me your right hand.', '../video7/showr')
scene('hb_hands', ['showl', 'showr'], gap=1.8, tail=2.6)
clip('meet', 'barnaby', 'Middle C is where the hands meet.', '../video11/handsmeet')
scene('hb_meet', ['meet'], tail=4.0)
note('hb_meet', 'meet', 0.9, 'c4', 2, 0.6)
clip('play2h', 'melody', 'Your left hand plays the low sounds. <break time="0.6s" /> Your right hand plays the high sounds.', '../video7/handsplay',
     show='Your left hand plays the low sounds. Your right hand plays the high sounds.')
scene('hb_lowhigh', ['play2h'], tail=2.2)
clip('num', 'melody', 'Each finger has a number.', '../video17/num')
for i, src in enumerate(['../video5/c1', '../video5/c2', '../video5/c3', '../video5/c4', '../video1/n5']):
    clip(f'c{i+1}', 'melody', ['One.', 'Two.', 'Three.', 'Four.', 'Five.'][i], src, **({'quiet': True} if i < 4 else {}))
scene('hb_nums', ['num', 'c1', 'c2', 'c3', 'c4', 'c5'], gap=0.75, tail=2.6)
# the left hand's notes, then the right hand's, one at a time
clip('showl2', 'barnaby', 'Show me your left hand.', '../video7/showl')
for l in 'GAB': clip('low' + l, 'melody', l + '.', f'../video3/l{l}', show=l, quiet=True)
scene('hb_left', ['showl2', 'lowG', 'lowA', 'lowB'], gap=0.9, tail=2.4)
for l, n in zip('GAB', ['g3', 'a3', 'b3']): note('hb_left', 'low' + l, -0.35, n, 1, 1.0)
clip('showr2', 'barnaby', 'Show me your right hand.', '../video7/showr')
for l in 'CDEFG': clip('l' + l, 'melody', l + '.', f'../video3/l{l}', show=l, quiet=True)
scene('hb_right', ['showr2', 'lC', 'lD', 'lE', 'lF', 'lG'], gap=0.9, tail=2.6)
for l, n in zip('CDEFG', ['c4', 'd4', 'e4', 'f4', 'g4']): note('hb_right', 'l' + l, -0.35, n, 1, 1.0)

# ---------------- learning it, line by line: listen, then play with me ----------------
def learn(sid, cid, src, who, text, ln, countin, tail_extra=1.6):
    clip(cid, who, text, src)
    used = tune(sid, cid, 0.7, [ln], LEARN, countin)
    scene(sid, [cid], tail=used + tail_extra)
def praise(sid, cid, text, src):
    clip(cid, 'barnaby', text, src)
    scene(sid, [cid], tail=2.0)
    events.append({'kind': 'sparkle', 'clip': cid, 'off': -0.1})
learn('hb1a', 'listen1', '../video9/listen', 'melody', 'Listen.', 1, False)
learn('hb1b', 'play1', '../video17/play', 'barnaby', 'Play with me!', 1, True)
learn('hb2a', 'listen2', '../video9/listen', 'melody', 'Listen.', 2, False)
learn('hb2b', 'play2', '../video17/play', 'barnaby', 'Play with me!', 2, True)
praise('hbpraise1', 'qwell1', "You've got it!", '../video2/qwell')
learn('hb3a', 'listen3', '../video9/listen', 'melody', 'Listen.', 3, False)
learn('hb3b', 'play3', '../video17/play', 'barnaby', 'Play with me!', 3, True)
learn('hb3c', 'play3b', '../video17/play', 'barnaby', 'Play with me!', 3, True)    # the hard line twice
learn('hb4a', 'listen4', '../video9/listen', 'melody', 'Listen.', 4, False)
learn('hb4b', 'play4', '../video17/play', 'barnaby', 'Play with me!', 4, True)
praise('hbpraise2', 'well1', 'Brilliant!', '../video1/well')

# ---------------- the whole song: steady, then party speed ----------------
clip('yourturn', 'barnaby', 'Your turn! <break time="0.4s" /> Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
used = tune('hball', 'yourturn', 0.7, [1, 2, 3, 4], FULL, True)
scene('hball', ['yourturn'], tail=used + 1.8)
praise('hbpraise3', 'qwell2', "You've got it!", '../video2/qwell')
clip('again', 'barnaby', 'Play with me!', '../video17/play')
used = tune('hbparty', 'again', 0.7, [1, 2, 3, 4], PARTY, True)
scene('hbparty', ['again'], tail=used + 2.0)
praise('hbpraise4', 'well2', 'Brilliant!', '../video1/well')

# ---------------- goodbye ----------------
clip('sub', 'melody', 'Grown-ups, <break time="0.4s" /> subscribe so you never miss a Nugget. <break time="0.5s" /> New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('hb_out', ['sub', 'bye'], lead=2.6, gap=0.6, tail=4.6)

script = {'title': 'Play Happy Birthday', 'titleAt': None, 'nugget': None,
          'game': 'Printable piano music', 'gameFile': 'print/', 'todayLead': None,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_birthday.json', 'w'), indent=1, ensure_ascii=False)
print(f'{len(clips)} clips, {len(scenes)} scenes, {len(events)} events; new speech: 0 characters')
