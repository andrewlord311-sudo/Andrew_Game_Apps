#!/usr/bin/env python3
"""Write script_video27.json: video 27, "The Major Scale" (C major on the white keys: tone, tone, semitone, tone, tone, tone, semitone). Draft 12 Dec 2026.
   python3 make_video27.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video27 --dry && python3 pacing_check.py video27
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def B(s): return f' <break time="{s}s" /> '
def run(notes, step, cid, off, frm='end'): events.append({'kind': 'run', 'notes': notes, 'step': step, 'clip': cid, 'off': off, 'vol': 0.45, 'dur': 1.2, 'from': frm})
SP = 0.88
SCALE = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4', 'c5']

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'the major scale!', speed=SP, show='Today we are going to learn about… the major scale!')
scene('today', ['today'], tail=2.0)

clip('rem27', 'melody', 'Remember?' + B(0.4) + 'A tone is two semitones.', speed=SP, show='Remember? A tone is two semitones.')
scene('v27rem', ['rem27'], tail=4.0); run(['c4', 'cs4', 'd4'], 0.6, 'rem27', 0.5)

clip('lad1', 'barnaby', 'A scale is a ladder of notes.', speed=SP, show='A scale is a ladder of notes.')
clip('lad2', 'melody', 'Start on C…' + B(0.4) + 'and climb up eight white keys.', speed=SP, show='Start on C… and climb up eight white keys.')
scene('v27ladder', ['lad1', 'lad2'], g=0.5, tail=6.8); run(SCALE, 0.6, 'lad2', 0.6)

clip('gap2', 'barnaby', 'Between most notes…' + B(0.4) + 'there is a tone.', speed=SP, show='Between most notes… there is a tone.')
clip('gap3', 'melody', 'But from E to F…' + B(0.4) + 'and from B to C…' + B(0.4) + 'there is only a semitone.', speed=SP, show='But from E to F… and from B to C… there is only a semitone.')
scene('v27gaps', ['gap2', 'gap3'], g=0.6, tail=4.0)

clip('rec', 'barnaby', 'The major scale pattern is…' + B(0.5) + 'tone, tone, semitone, tone, tone, tone, semitone.', speed=SP, show='The major scale pattern is… tone, tone, semitone, tone, tone, tone, semitone.')
scene('v27recipe', ['rec'], tail=4.5)

clip('play27', 'melody', 'Now listen to the C major scale!', speed=SP, show='Now listen to the C major scale!')
scene('v27play', ['play27'], tail=6.6); run(SCALE, 0.62, 'play27', 0.5)

clip('start1', 'barnaby', 'A scale does not have to start on C.', speed=SP, show='A scale does not have to start on C.')
clip('start2', 'melody', 'Start on D…' + B(0.4) + 'use the same pattern…' + B(0.4) + 'and some black keys join in!', speed=SP, show='Start on D… use the same pattern… and some black keys join in!')
scene('v27start', ['start1', 'start2'], g=0.5, tail=7.4); run(['d3', 'e3', 'fs3', 'g3', 'a3', 'b3', 'cs4', 'd4'], 0.62, 'start2', 0.6)

clip('yourturn27', 'melody', 'Your turn!' + B(0.4) + 'Listen and look.', '../video12/yourturn12', show='Your turn! Listen and look.')
clip('q1ask', 'melody', 'Semitone…' + B(0.4) + 'or tone?', '../video19/q1ask', show='Semitone… or tone?')
clip('a1', 'barnaby', 'A tone.', '../video19/a1')
scene('v27q1', ['yourturn27', 'q1ask', 'a1'], g=0.7, tail=2.6); gap['a1'] = 4.2
run(['d4', 'ds4', 'e4'], 0.55, 'q1ask', 0.4)
clip('q2ask', 'melody', 'Semitone… or tone?', '../video19/q1ask', show='Semitone… or tone?')
clip('a2', 'barnaby', 'A semitone.', '../video19/a2')
scene('v27q2', ['q2ask', 'a2'], tail=2.0); gap['a2'] = 4.2
run(['e4', 'f4'], 0.6, 'q2ask', 0.4)
clip('q3ask', 'melody', 'How many notes are in the scale?', speed=SP, show='How many notes are in the scale?')
clip('a3', 'barnaby', 'Eight!', speed=0.85, prev='How many notes are in the scale?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v27q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['a3'] = 4.8; gap['qwell'] = 1.2
run(SCALE, 0.5, 'q3ask', 0.4)
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'tick', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game27', 'barnaby', 'Play Build the Scale' + B(0.3) + 'and climb the ladder!', speed=SP, show='Play Build the Scale and climb the ladder!')
scene('outro27', ['game1', 'game27'], lead=0.6, g=0.5, tail=1.6)
clip('sub27', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro27b', ['sub27', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'The Major Scale', 'titleAt': 'scale', 'nugget': 27, 'game': 'Build the Scale', 'gameFile': 'build_the_scale.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video27.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
