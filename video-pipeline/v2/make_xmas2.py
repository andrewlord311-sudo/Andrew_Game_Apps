#!/usr/bin/env python3
"""Write script_xmas2.json: "Sounds of Christmas" (sleigh bells, triangle, bell tree, glockenspiel). Live Wed 16 Dec 2026.
Script note: vault, Music teaching/Videos and channel/Video scripts/Sounds of Christmas (script).md
Instrument sounds are real CC0 recordings (VSCO 2 CE, ~/Projects/instrument-sounds) played by 'smp' events; the glockenspiel
tune is 'run' events with inst='glock'. Reused lines carry src; new lines (no src) are voiced on/after 6 Dec.
   python3 make_xmas2.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py xmas2 --dry && python3 pacing_check.py xmas2
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
FING = {'c4': 1, 'd4': 2, 'e4': 3, 'f4': 4, 'g4': 5}
L1 = [('e4', 1, 'Jin-'), ('e4', 1, 'gle'), ('e4', 2, 'bells,'),
      ('e4', 1, 'jin-'), ('e4', 1, 'gle'), ('e4', 2, 'bells,'),
      ('e4', 1, 'jin-'), ('g4', 1, 'gle'), ('c4', 1, 'all'), ('d4', 1, 'the'),
      ('e4', 4, 'way!')]
L4 = [('f4', 1, 'Oh,'), ('f4', 1, 'what'), ('f4', 1, 'fun'), ('f4', 1, 'it'),
      ('f4', 1, 'is'), ('e4', 1, 'to'), ('e4', 1, 'ride'), ('e4', 1, 'in a'),
      ('g4', 1, 'one-'), ('g4', 1, 'horse'), ('f4', 1, 'o-'), ('d4', 1, 'pen'),
      ('c4', 4, 'sleigh!')]
LINES = {1: L1, 4: L4}
BEAT = 0.62

clips, scenes, events = [], [], []
gap_override = {}
def clip(cid, who, text, src=None, **kw): clips.append({'id': cid, 'who': who, 'text': text, **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, gap=0.0, tail=1.5, grid=None):
    scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': gap, 'tail': tail, **({'grid': grid} if grid else {})})
def smp(inst, anchor, off=0.0, frm='end', sc=None, **kw):
    events.append({'kind': 'smp', 'inst': inst, 'clip': anchor, 'from': frm, 'off': round(off, 3), **({'sc': sc} if sc else {}), **kw})

# ---------------- opening ----------------
scene('opener', ['opener'], lead=0.8, tail=1.1)
clip('today', 'barnaby', 'Today we are going to listen to… <break time="0.5s" /> the sounds of Christmas!', show='Today we are going to listen to… the sounds of Christmas!')
scene('xtoday', ['today'], tail=2.2)

# ---------------- sleigh bells: shaken on the beat ----------------
clip('listen_s', 'melody', 'Listen.', '../video9/listen')
clip('sleigh', 'barnaby', 'Sleigh bells! <break time="0.4s" /> We shake them on the beat.', show='Sleigh bells! We shake them on the beat.')
scene('xi_sleigh', ['listen_s', 'sleigh'], tail=1.6)
gap_override['sleigh'] = 2.6
for i, o in enumerate([0.35, 0.5, 0.65, 1.15, 1.3]): smp('sleigh', 'listen_s', o, sc='xi_sleigh', rr=i % 2 + 1, vol=0.8)
clip('steady', 'melody', 'A steady beat <break time="0.3s" /> never rushes, <break time="0.3s" /> and never stops.', '../video5/steady',
     show='A steady beat never rushes, and never stops.')
for i in range(4): clip(f'n{i+1}', 'melody', ['One.', 'Two.', 'Three.', 'Four.'][i], f'../video5/c{i+1}', quiet=True)
scene('xi_beat', ['steady', 'n1', 'n2', 'n3', 'n4'], gap=0.0, tail=2.4, grid={'from': 1, 'period': 1.1})
gap_override['n1'] = 0.9
for i in range(4): smp('sleigh', f'n{i+1}', -0.02, frm='start', sc='xi_beat', rr=i % 2 + 1, vol=0.75, ci=i + 1)
for i in range(4): smp('sleigh', 'n4', 1.1 * (i + 1) - 0.02, frm='start', sc='xi_beat', rr=i % 2 + 1, vol=0.75, ci=i + 1)

# ---------------- triangle: rings on, until you hold it ----------------
clip('listen_t', 'melody', 'Listen.', '../video9/listen')
clip('tri', 'barnaby', 'A triangle. <break time="0.4s" /> Ting! <break time="0.5s" /> The sound rings on… <break time="0.4s" /> and on.',
     show='A triangle. Ting! The sound rings on… and on.')
clip('hold', 'melody', 'Hold it… <break time="0.5s" /> and the sound stops.', show='Hold it… and the sound stops.')
scene('xi_tri', ['listen_t', 'tri', 'hold'], tail=1.8)
gap_override['tri'] = 2.8; gap_override['hold'] = 0.9
smp('triangle', 'listen_t', 0.35, sc='xi_tri', vol=0.8, dur=5.0)
smp('trimute', 'hold', 0.35, sc='xi_tri', vol=0.8)

# ---------------- bell tree: from high to low ----------------
clip('listen_b', 'melody', 'Listen.', '../video9/listen')
clip('bell', 'barnaby', 'A bell tree! <break time="0.4s" /> The bells go from high… <break time="0.4s" /> to low.', show='A bell tree! The bells go from high… to low.')
clip('lower', 'barnaby', 'Lower!', '../video4/qLower')
scene('xi_bell', ['listen_b', 'bell', 'lower'], tail=3.4)
gap_override['bell'] = 3.0; gap_override['lower'] = 0.6
smp('belltree', 'listen_b', 0.35, sc='xi_bell', vol=0.8, dur=3.6)
smp('belltree', 'lower', 0.3, sc='xi_bell', vol=0.7, dur=3.4, slow=True)

# ---------------- glockenspiel: bars like piano keys, so it plays a tune ----------------
clip('listen_g', 'melody', 'Listen.', '../video9/listen')
clip('glock', 'barnaby', 'A glockenspiel. <break time="0.4s" /> It has bars, like piano keys… <break time="0.5s" /> so it can play a tune.',
     show='A glockenspiel. It has bars, like piano keys… so it can play a tune.')
scene('xi_glock', ['listen_g', 'glock'], tail=1.4)
gap_override['glock'] = 3.4
for i, n in enumerate(['c4', 'd4', 'e4', 'f4', 'g4']):
    events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': 'listen_g', 'from': 'end', 'off': round(0.35 + i * 0.45, 3),
                   'vol': 0.5, 'dur': 1.6, 'inst': 'glock', 'sc': 'xi_glock', 'fing': FING[n]})
for l in 'CDEFG': clip('l' + l, 'melody', l + '.', f'../video3/l{l}', show=l, quiet=True)
scene('xi_bars', ['lC', 'lD', 'lE', 'lF', 'lG'], gap=0.75, tail=2.2)
for l, n in zip('CDEFG', ['c4', 'd4', 'e4', 'f4', 'g4']):
    events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': 'l' + l, 'off': -0.05, 'vol': 0.5, 'dur': 1.4, 'inst': 'glock', 'sc': 'xi_bars', 'fing': FING[n]})

# ---------------- the Christmas band: Jingle Bells, all together ----------------
clip('together', 'melody', "Let's play Jingle Bells… <break time=\"0.5s\" /> all together!", show="Let's play Jingle Bells… all together!")
TOG_TAIL = 1.0
clip('perc', 'barnaby', 'Sleigh bells, triangle, bell tree, glockenspiel… <break time="0.5s" /> they are all in the percussion family!',
     show='Sleigh bells, triangle, bell tree, glockenspiel… they are all in the percussion family!')
clip('perc2', 'melody', 'You shake them, <break time="0.3s" /> or tap them, <break time="0.3s" /> to make a sound.', show='You shake them, or tap them, to make a sound.')
scene('xi_perc', ['perc', 'perc2'], tail=1.4)
gap_override['perc2'] = 0.8
scene('xi_together', ['together'], tail=TOG_TAIL)
t = TOG_TAIL + 1.0                       # into the band scene
for i in range(4):                       # count-in: four shakes of the sleigh bells
    smp('sleigh', 'together', t, sc='xband', rr=i % 2 + 1, vol=0.6, ci=i + 1); t += BEAT
beat_no = 0
for ln in (1, 4):
    for ix, (note, beats, syl) in enumerate(LINES[ln]):
        events.append({'kind': 'run', 'notes': [note], 'step': 1, 'clip': 'together', 'from': 'end', 'off': round(t, 3), 'vol': 0.55,
                       'dur': round(beats * BEAT + 0.6, 3), 'inst': 'glock', 'sc': 'xband', 'syl': syl, 'fing': FING[note],
                       'ln': ln, 'ix': ix, 'len': beats, 'beat': BEAT})
        for b in range(beats):
            tb = t + b * BEAT
            last = ln == 4 and ix == len(LINES[ln]) - 1
            if not (last and b > 0): smp('sleigh', 'together', tb, sc='xband', rr=(beat_no + b) % 2 + 1, vol=0.45, band=1)
            if (beat_no + b) % 4 == 0: smp('triangle', 'together', tb, sc='xband', vol=0.35, dur=1.2, band=1)
        if ln == 4 and ix == len(LINES[ln]) - 1: smp('belltree', 'together', t + 0.15, sc='xband', vol=0.6, dur=3.2, band=1)
        beat_no += beats; t += beats * BEAT
used = t
scene('xband', [], lead=0.6, tail=used - TOG_TAIL - 0.6 + 2.6)

# ---------------- quiz: which instrument is this? ----------------
clip('yourturn', 'melody', 'Your turn! <break time="0.4s" /> Listen and look.', '../video12/yourturn12', show='Your turn! Listen and look.')
scene('xq0', ['yourturn'], tail=1.0)
QUIZ = [('triangle', 'a_tri', 'Triangle!'), ('glockq', 'a_glock', 'Glockenspiel!'), ('sleighq', 'a_sleigh', 'Sleigh bells!')]
for k, (inst, aid, word) in enumerate(QUIZ):
    qid = 'whichq' if k == 0 else f'whichq{k+1}'
    clip(qid, 'barnaby', 'Which instrument is this?', None if k == 0 else 'whichq')
    clip(aid, 'melody', word)
    scene(f'xq{k+1}', [qid, aid], tail=2.4)
    gap_override[aid] = 4.6
    for when, frm in ((0.5, 'end'), (0.15, 'end')):
        anchor = qid if when == 0.5 else aid
        if inst == 'glockq':
            for i, n in enumerate(['c4', 'e4', 'g4']):
                events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': 'end', 'off': round(when + i * 0.4, 3),
                               'vol': 0.5, 'dur': 1.4, 'inst': 'glock', 'sc': f'xq{k+1}', 'fing': FING[n]})
        elif inst == 'sleighq':
            for i, o in enumerate([0, 0.5, 1.0, 1.5]): smp('sleigh', anchor, when + o, sc=f'xq{k+1}', rr=i % 2 + 1, vol=0.75)
        else: smp('triangle', anchor, when, sc=f'xq{k+1}', vol=0.75, dur=3.0)
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('xpraise1', ['qwell'], tail=2.2)
events.append({'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1})

# ---------------- goodbye: the game, subscribe, see you ----------------
clip('gamex', 'barnaby', 'Play Which Instrument… <break time="0.4s" /> and listen for the bells!', show='Play Which Instrument… and listen for the bells!')
scene('outro_x2', ['game1', 'gamex'], lead=1.4, gap=0.5, tail=2.2)
clip('sub', 'melody', 'Grown-ups, <break time="0.4s" /> subscribe so you never miss a Nugget. <break time="0.5s" /> New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('xout', ['sub', 'bye'], lead=2.6, gap=0.6, tail=3.6)

script = {'title': 'Sounds of Christmas', 'titleAt': 'sounds', 'nugget': None, 'xmas': True,
          'todayLead': 'Today we are going to listen to', 'game': 'Which Instrument?', 'gameFile': 'christmas/',
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap_override, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_xmas2.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes, {len(events)} events; new speech {sum(len(c.get("show", c["text"])) for c in new)} chars in {len(new)} clips')
