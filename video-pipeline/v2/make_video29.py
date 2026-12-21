#!/usr/bin/env python3
"""Write script_video29.json: Nugget 29, "Home and Away" (key of C taught through four cadences: perfect, plagal, imperfect, interrupted). Draft 21 Dec 2026.
   python3 make_video29.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video29 --dry && python3 pacing_check.py video29
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, beats, gap = [], [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def B(s): return f' <break time="{s}s" /> '
SP = 0.88


# chords: (high notes, bass). Smooth voice leading: common notes held.
CH = {'C': (['c4', 'e4', 'g4'], 'c3'), 'F': (['c4', 'f4', 'a4'], 'f3'), 'G': (['b3', 'd4', 'g4'], 'g3'), 'Am': (['c4', 'e4', 'a4'], 'a3'), 'CE': (['c4', 'e4', 'g4', 'c5'], 'c3')}
# phrases: [(chord, start offset, hold)] from the end of the clip that introduces them (+ the scene's own `off`)
PH = {'perf': [('C', 0, 1.0), ('F', 1.0, 1.0), ('G', 2.0, 1.0), ('CE', 3.0, 2.4)],
      'plag': [('C', 0, 1.0), ('F', 1.0, 1.0), ('CE', 2.0, 2.4)],
      'imp':  [('C', 0, 1.0), ('F', 1.0, 1.0), ('G', 2.0, 2.4)],
      'intr': [('C', 0, 1.0), ('F', 1.0, 1.0), ('G', 2.0, 1.0), ('Am', 3.0, 2.4)]}
def chord(cid, off, name, dur):
    hi, bass = CH[name]
    events.append({'kind': 'run', 'notes': hi + [bass], 'step': 0, 'clip': cid, 'off': off, 'vol': 0.36, 'dur': dur, 'from': 'end'})
def phrase(cid, off, kind):
    for nm, at, hold in PH[kind]: chord(cid, off + at, nm, hold)
def scale(cid, off, notes, step=0.35):
    events.append({'kind': 'run', 'notes': notes, 'step': step, 'clip': cid, 'off': off, 'vol': 0.45, 'dur': 0.9, 'from': 'end'})
UP = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4', 'c5']

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'home and away!', speed=SP, show='Today we are going to learn about… home and away!')
scene('today', ['today'], tail=2.0)

clip('rem29', 'melody', 'Remember the C major scale?', speed=0.78)
clip('fin29', 'barnaby', 'Ahh…' + B(0.4) + 'it sounds finished.' + B(0.4) + 'We are home.', speed=SP, show='Ahh… it sounds finished. We are home.')
scene('v29scale', ['rem29', 'fin29'], tail=3.4); gap['fin29'] = 3.9; scale('rem29', 0.3, UP)
clip('stop1', 'melody', 'Listen again…' + B(0.4) + 'but stop one note early.', speed=SP, show='Listen again… but stop one note early.')
clip('stop2', 'barnaby', 'Oh!' + B(0.3) + 'It sounds unfinished.' + B(0.5) + 'Your ears want to go home!', speed=SP, show='Oh! It sounds unfinished. Your ears want to go home!')
scene('v29stop', ['stop1', 'stop2'], tail=3.6); gap['stop2'] = 3.3; scale('stop1', 0.3, UP[:-1])
clip('home1', 'melody', 'Home is the note…' + B(0.4) + 'that the music settles on.', speed=SP, show='Home is the note… that the music settles on.')
clip('key1', 'barnaby', 'A home note, and the notes that belong with it…' + B(0.5) + 'make a key.' + B(0.5) + 'This one is the key of C.', speed=SP, show='A home note, and the notes that belong with it… make a key. This one is the key of C.')
scene('v29home', ['home1'], tail=3.0)
scene('v29key', ['key1'], tail=4.2)

clip('fam1', 'melody', 'The key of C has a family of chords.', speed=0.72)
clip('fam2', 'barnaby', 'C is home.' + B(0.4) + 'Then F…' + B(0.4) + 'G…' + B(0.4) + 'and A minor.', speed=SP, show='C is home. Then F… G… and A minor.')
scene('v29fam', ['fam1', 'fam2'], g=0.7, tail=5.2)
for i, nm in enumerate(['C', 'F', 'G', 'Am']): chord('fam2', 0.4 + i * 1.0, nm, 1.0)
clip('fam3', 'melody', 'Other keys have other families,' + B(0.4) + 'with other homes.' + B(0.5) + 'We will visit them later!', speed=SP, show='Other keys have other families, with other homes. We will visit them later!')
scene('v29fam2', ['fam3'], tail=4.0)

clip('cad1', 'barnaby', 'Music has sentences too.' + B(0.5) + 'A cadence is how a musical sentence ends.', speed=SP, show='Music has sentences too. A cadence is how a musical sentence ends.')
scene('v29cad', ['cad1'], tail=3.6)

clip('perfA', 'melody', 'This is a perfect cadence.' + B(0.5) + 'It comes home…' + B(0.4) + 'like a full stop.', speed=SP, show='This is a perfect cadence. It comes home… like a full stop.')
scene('v29perf', ['perfA'], tail=6.8); phrase('perfA', 0.4, 'perf')
clip('plagA', 'barnaby', 'This is a plagal cadence.' + B(0.5) + 'It comes home too…' + B(0.4) + 'but softly.' + B(0.5) + 'Like saying… Amen.', speed=SP, show='This is a plagal cadence. It comes home too… but softly. Like saying… Amen.')
scene('v29plag', ['plagA'], tail=6.0); phrase('plagA', 0.4, 'plag')
clip('impA', 'melody', 'This is an imperfect cadence.' + B(0.5) + 'It stays away…' + B(0.4) + 'like a comma.' + B(0.5) + 'There is more to say.', speed=SP, show='This is an imperfect cadence. It stays away… like a comma. There is more to say.')
scene('v29imp', ['impA'], tail=6.0); phrase('impA', 0.4, 'imp')
clip('intrA', 'barnaby', 'This is an interrupted cadence.', speed=SP)
scene('v29intr', ['intrA'], tail=6.4); phrase('intrA', 0.4, 'intr')
clip('intrB', 'melody', 'A surprise!' + B(0.5) + 'We expected home…' + B(0.4) + 'but the music went somewhere else.', speed=SP, show='A surprise! We expected home… but the music went somewhere else.')
scene('v29intr2', ['intrB'], tail=3.4)

clip('yourturn29', 'barnaby', 'Your turn!' + B(0.4) + 'Did the music come home…' + B(0.4) + 'or stay away?', speed=SP, show='Your turn! Did the music come home… or stay away?')
scene('v29turn', ['yourturn29'], tail=1.5)
clip('q1ask', 'melody', 'Listen. Did it come home…' + B(0.4) + 'or stay away?', speed=0.72)
clip('a1', 'barnaby', 'Home!', speed=0.85, prev='Listen. Did it come home… or stay away?')
scene('v29q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 5.6; phrase('q1ask', 0.4, 'perf')
clip('q2ask', 'barnaby', 'Listen. Did it come home…' + B(0.4) + 'or stay away?', speed=0.72)
clip('a2', 'melody', 'Away!', speed=0.85, prev='Listen. Did it come home… or stay away?')
scene('v29q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 5.6; phrase('q2ask', 0.4, 'intr')
clip('q3ask', 'melody', 'Listen. Did it come home…' + B(0.4) + 'or stay away?', speed=0.72)
clip('a3', 'barnaby', 'Home!', speed=0.85, prev='Listen. Did it come home… or stay away?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v29q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['q3ask'] = 0.2; gap['a3'] = 5.2; gap['qwell'] = 1.2; phrase('q3ask', 0.4, 'plag')
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'tick', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game29', 'barnaby', 'Play Home or Away…' + B(0.4) + 'it is a hard game,' + B(0.3) + 'so keep coming back to it!', speed=SP, show='Play Home or Away… it is a hard game, so keep coming back to it!')
scene('outro29', ['game1', 'game29'], lead=0.6, g=0.5, tail=1.6)
clip('sub29', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro29b', ['sub29', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Home and Away', 'titleAt': 'home', 'nugget': 29, 'game': 'Home or Away', 'gameFile': 'home_or_away.html',
          'todayLead': 'Today we are going to learn about', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video29.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
