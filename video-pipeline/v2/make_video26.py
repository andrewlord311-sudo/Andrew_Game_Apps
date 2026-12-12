#!/usr/bin/env python3
"""Write script_video26.json: video 26, "The Waltz Beat" (three beats in a bar, 3/4). Draft 12 Dec 2026.
   python3 make_video26.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video26 --dry && python3 pacing_check.py video26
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

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'the waltz beat!', speed=SP, show='Today we are going to learn about… the waltz beat!')
scene('today', ['today'], tail=2.0)

clip('remember', 'melody', 'Remember the beat?' + B(0.5) + 'We count four beats in every bar.', '../video16/remember', show='Remember the beat? We count four beats in every bar.')
for i in range(1, 5): clip(f'rc{i}', 'melody', ['', 'One.', 'Two.', 'Three.', 'Four.'][i], f'../video5/c{i}')
scene('v26rem', ['remember', 'rc1', 'rc2', 'rc3', 'rc4'], g=0.05, tail=3.0); gap['rc1'] = 0.5
clip('three', 'barnaby', 'But some music…' + B(0.5) + 'has only three beats in a bar.', speed=SP, show='But some music… has only three beats in a bar.')
scene('v26three', ['three'], tail=5.5)

clip('countintro', 'melody', 'Count with me!', speed=SP)
for p in 'ca', 'cb':
    for i in range(1, 4):
        clip(f'{p}{i}', 'melody', ['', 'One.', 'Two.', 'Three.'][i], f'../video5/c{i}')
        beats.append({'track': f'{p}{i}', 'sound': 'drum' if i == 1 else 'clap', 'at': {'clip': f'{p}{i}', 'from': 'start', 'off': -0.12}, 'offsets': [0]})
scene('v26count', ['countintro'] + [f'{p}{i}' for p in ('ca', 'cb') for i in range(1, 4)], g=0.05, tail=2.4); gap['ca1'] = 0.8; gap['cb1'] = 1.2

clip('top', 'barnaby', 'The top number says how many beats…' + B(0.4) + 'three.', speed=SP, show='The top number says how many beats… three.')
clip('bot', 'melody', 'The bottom number says…' + B(0.4) + 'each beat is a crotchet.', speed=SP, show='The bottom number says… each beat is a crotchet.')
clip('name', 'barnaby', 'We call it…' + B(0.4) + 'three-four time.', speed=SP, show='We call it… three-four time.')
scene('v26sig', ['top', 'bot', 'name'], g=0.7, tail=3.0)

clip('waltz', 'barnaby', 'Three-four is the waltz beat.' + B(0.5) + 'One is strong…' + B(0.4) + 'two and three are soft.', speed=SP, show='Three-four is the waltz beat. One is strong… two and three are soft.')
scene('v26waltz', ['waltz'], tail=7.5)
beats.append({'track': 'w1', 'sound': 'drum', 'at': {'clip': 'waltz', 'from': 'end', 'off': 0.4}, 'offsets': [0, 2.25]})
beats.append({'track': 'w2', 'sound': 'clap', 'at': {'clip': 'waltz', 'from': 'end', 'off': 0.4}, 'offsets': [0.75, 1.5, 3.0, 3.75, 5.25, 6.0]})
beats.append({'track': 'w3', 'sound': 'drum', 'at': {'clip': 'waltz', 'from': 'end', 'off': 0.4}, 'offsets': [4.5]})

clip('fill1', 'melody', 'Three crotchets…' + B(0.5) + 'fill the bar.', speed=SP, show='Three crotchets… fill the bar.')
scene('v26fill', ['fill1'], tail=3.0)
events.append({'kind': 'run', 'notes': ['b4', 'b4', 'b4'], 'step': 0.75, 'clip': 'fill1', 'off': 0.5, 'vol': 0.45, 'dur': 0.6})
clip('min26', 'barnaby', 'A minim and a crotchet…' + B(0.5) + 'fill it too.', speed=SP, show='A minim and a crotchet… fill it too.')
scene('v26min', ['min26'], tail=3.0)
events.append({'kind': 'run', 'notes': ['b4', 'b4'], 'step': 1.5, 'clip': 'min26', 'off': 0.5, 'vol': 0.45, 'dur': 1.2})

clip('clapintro', 'melody', 'Clap and count with me!', speed=SP, show='Clap and count with me!')
for p in 'ka', 'kb':
    for i in range(1, 4):
        clip(f'{p}{i}', 'melody', ['', 'One.', 'Two.', 'Three.'][i], f'../video5/c{i}')
        beats.append({'track': f'{p}{i}', 'sound': 'drum' if i == 1 else 'clap', 'at': {'clip': f'{p}{i}', 'from': 'start', 'off': -0.12}, 'offsets': [0]})
scene('v26clap', ['clapintro'] + [f'{p}{i}' for p in ('ka', 'kb') for i in range(1, 4)], g=0.05, tail=2.4); gap['ka1'] = 0.8; gap['kb1'] = 1.2

clip('yourturn26', 'barnaby', 'Your turn!' + B(0.4) + 'Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
clip('q1ask', 'melody', 'How many beats are in this bar?', speed=SP)
clip('a1', 'barnaby', 'Three!', speed=0.85, prev='How many beats are in this bar?')
scene('v26q1', ['yourturn26', 'q1ask', 'a1'], g=0.7, tail=1.8); gap['q1ask'] = 0.8; gap['a1'] = 4.6
clip('q2ask', 'barnaby', 'Is this bar full?', '../video16/q3ask', show='Is this bar full?')
clip('a2', 'melody', 'Yes!' + B(0.4) + 'Two plus one makes three.', speed=0.85, prev='Is this bar full?', show='Yes! Two plus one makes three.')
scene('v26q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 4.4
clip('q3ask', 'melody', 'Is this bar full?', '../video16/q3ask', show='Is this bar full?')
clip('a3', 'barnaby', 'No!' + B(0.4) + 'One beat is missing.', speed=0.85, prev='Is this bar full?', show='No! One beat is missing.')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v26q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['a3'] = 4.4; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'tick', 'clip': 'a2', 'off': -0.2}, {'kind': 'pop', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game26', 'barnaby', 'Play Fill the Waltz Bar' + B(0.3) + 'and count to three!', speed=SP, show='Play Fill the Waltz Bar and count to three!')
scene('outro26', ['game1', 'game26'], lead=0.6, g=0.5, tail=1.6)
clip('sub26', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro26b', ['sub26', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'The Waltz Beat', 'titleAt': 'waltz', 'nugget': 26, 'game': 'Fill the Waltz Bar', 'gameFile': 'fill_the_waltz_bar.html',
          'todayLead': 'Today we are going to learn about', 'beats': beats,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video26.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
