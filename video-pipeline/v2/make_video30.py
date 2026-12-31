#!/usr/bin/env python3
"""Write script_video30.json: Nugget 30, "Ledger Lines" (treble clef; the last Nugget of Season 1, with a short season montage). Draft 21 Dec 2026.
   python3 make_video30.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video30 --dry && python3 pacing_check.py video30
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, beats, gap = [], [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def B(s): return f' <break time="{s}s" /> '
def note(n, anchor, off=-0.45, frm='end', dur=1.6): events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': frm, 'off': off, 'vol': 0.45, 'dur': dur})
SP = 0.88

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'ledger lines!', speed=SP, show='Today we are going to learn about… ledger lines!')
scene('today', ['today'], tail=2.0)

# the stave, recalled
clip('rem30', 'melody', 'Remember the stave?' + B(0.5) + 'Five lines…' + B(0.5) + 'and four spaces.', speed=SP, show='Remember the stave? Five lines… and four spaces.')
scene('v30rem', ['rem30'], tail=3.0)

# the top of the stave
clip('topF', 'barnaby', 'The top line is…' + B(0.4) + 'F.', speed=SP, show='The top line is… F.')
clip('topG', 'melody', 'The space above it is…' + B(0.4) + 'G.', speed=SP, show='The space above it is… G.')
scene('v30top', ['topF', 'topG'], g=0.7, tail=2.6)
note('f5', 'topF'); note('g5', 'topG')

# too high
clip('high30', 'barnaby', 'What if the tune climbs even higher?', speed=SP)
clip('led1', 'melody', 'There is no line' + B(0.4) + 'for this note to sit on!', speed=0.8)
scene('v30high', ['high30', 'led1'], g=0.7, tail=3.0)
note('a5', 'high30', off=0.2)
clip('led2', 'barnaby', 'So the music borrows…' + B(0.4) + 'a tiny extra line.', speed=SP, show='So the music borrows… a tiny extra line.')
clip('led3', 'melody', 'It is called…' + B(0.4) + 'a ledger line.', speed=SP, show='It is called… a ledger line.')
clip('ledA', 'barnaby', 'This note is…' + B(0.4) + 'A.', speed=SP, show='This note is… A.')
scene('v30led', ['led2', 'led3', 'ledA'], g=0.7, tail=3.0)
note('a5', 'ledA')

# going down: middle C
clip('down1', 'melody', 'Now let us go down.', speed=0.8)
clip('lowE', 'barnaby', 'The bottom line is…' + B(0.4) + 'E.', speed=SP, show='The bottom line is… E.')
clip('lowD', 'melody', 'The space below is…' + B(0.4) + 'D.', speed=SP, show='The space below is… D.')
clip('lowC', 'barnaby', 'And below that,' + B(0.4) + 'on a ledger line…' + B(0.5) + 'is Middle C!', speed=SP, show='And below that, on a ledger line… is Middle C!')
scene('v30low', ['down1', 'lowE', 'lowD'], g=0.7, tail=2.0)
scene('v30low2', ['lowC'], tail=3.0)
note('e4', 'lowE'); note('d4', 'lowD'); note('c4', 'lowC')
clip('midC', 'melody', 'It is the same Middle C that you find…' + B(0.4) + 'in the middle of the piano!', speed=0.8, show='It is the same Middle C that you find… in the middle of the piano!')
scene('v30mid', ['midC'], tail=4.0)
note('c4', 'midC', off=-3.4)

# keep counting
clip('keep1', 'barnaby', 'The letters just keep counting.', speed=SP)
clip('upB', 'melody', 'Above A is…' + B(0.4) + 'B.', speed=SP, show='Above A is… B.')
clip('upC', 'barnaby', 'And a second ledger line holds…' + B(0.4) + 'C.', speed=SP, show='And a second ledger line holds… C.')
scene('v30up', ['keep1', 'upB', 'upC'], g=0.7, tail=2.8)
note('b5', 'upB'); note('c6', 'upC')
clip('dnB', 'melody', 'Below Middle C is…' + B(0.4) + 'B.', speed=SP, show='Below Middle C is… B.')
clip('dnA', 'barnaby', 'And a second ledger line below holds…' + B(0.4) + 'A.', speed=SP, show='And a second ledger line below holds… A.')
scene('v30dn', ['dnB', 'dnA'], g=0.7, tail=2.8)
note('b3', 'dnB'); note('a3', 'dnA')

clip('short30', 'melody', 'A ledger line is short…' + B(0.4) + 'just wide enough for one note.', speed=SP, show='A ledger line is short… just wide enough for one note.')
scene('v30short', ['short30'], tail=4.0)

# your turn
clip('yourturn30', 'barnaby', 'Your turn!' + B(0.4) + 'Can you name the notes?', speed=SP, show='Your turn! Can you name the notes?')
scene('v30turn', ['yourturn30'], tail=1.5)
clip('q1ask', 'melody', 'Which note is this?', speed=0.85)
clip('a1', 'barnaby', 'Middle C!', speed=0.85, prev='Which note is this?')
scene('v30q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.8
clip('q2ask', 'barnaby', 'And this one, above the stave?', speed=0.85)
clip('a2', 'melody', 'A!', speed=0.85, prev='And this one, above the stave?')
scene('v30q2', ['q2ask', 'a2'], g=0.7, tail=1.8); gap['a2'] = 4.8
clip('q3ask', 'melody', 'And this one, on the second ledger line above?', speed=0.85)
clip('a3', 'barnaby', 'C!', speed=0.85, prev='And this one, on the second ledger line above?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v30q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['q3ask'] = 0.2; gap['a3'] = 5.0; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'tick', 'clip': 'a2', 'off': -0.2}, {'kind': 'pop', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

# the end of Season 1
clip('fin1', 'melody', 'That was the last Nugget of Season One!', speed=0.8, show='That was the last Nugget of Season One!')
clip('fin2', 'barnaby', 'You have learned the beat…' + B(0.4) + 'the notes…' + B(0.4) + 'the stave…' + B(0.4) + 'the keys…' + B(0.4) + 'the time signature…' + B(0.4) + 'and the home note.',
     speed=SP, show='You have learned the beat… the notes… the stave… the keys… the time signature… and the home note.')
scene('v30fin', ['fin1', 'fin2'], g=0.6, tail=2.5)
clip('fin3', 'melody', 'Season Two starts on Saturday!' + B(0.4) + 'We will learn to play the C major scale.', speed=SP, show='Season Two starts on Saturday! We will learn to play the C major scale.')
scene('v30next', ['fin3'], tail=3.5)

clip('game30', 'barnaby', 'Play Ledger Line Climb' + B(0.3) + 'and name the notes above and below the stave!', speed=SP, show='Play Ledger Line Climb and name the notes above and below the stave!')
scene('outro30', ['game1', 'game30'], lead=0.6, g=0.5, tail=1.6)
clip('sub30', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro30b', ['sub30', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Ledger Lines', 'titleAt': 'ledger', 'nugget': 30, 'game': 'Ledger Line Climb', 'gameFile': 'ledger_line_climb.html',
          'todayLead': 'Today we are going to learn about', 'beats': beats,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video30.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
