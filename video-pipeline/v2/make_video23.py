#!/usr/bin/env python3
"""Write script_video23.json: video 23, "Rests" (a rest is a beat of silence; the crotchet rest). Script note: vault,
Music teaching/Videos and channel/Video scripts/Videos 21 to 25 scripts.md (drafts 11 Dec 2026).
   python3 make_video23.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video23 --dry && python3 pacing_check.py video23
"""
import json, pathlib
HERE = pathlib.Path(__file__).parent
clips, scenes, events, beats, gap = [], [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def B(s): return f' <break time="{s}s" /> '
SP = 0.88

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'the squiggle that says…' + B(0.3) + 'shh!', speed=SP, show='Today we are going to learn about… the squiggle that says… shh!')
scene('today', ['today'], tail=2.0)

clip('remember', 'melody', 'Remember the beat?' + B(0.5) + 'We count four beats in every bar.', '../video16/remember', show='Remember the beat? We count four beats in every bar.')
for i in range(1, 5): clip(f'rc{i}', 'melody', ['', 'One.', 'Two.', 'Three.', 'Four.'][i], f'../video5/c{i}')
scene('v23rem', ['remember', 'rc1', 'rc2', 'rc3', 'rc4'], g=0.05, tail=3.0); gap['rc1'] = 0.5
clip('cro3', 'melody', 'Four crotchets…' + B(0.5) + 'fill the bar.', '../video16/cro3', show='Four crotchets… fill the bar.')
scene('v23cro2', ['cro3'], tail=3.0)
events.append({'kind': 'run', 'notes': ['b4', 'b4', 'b4', 'b4'], 'step': 0.75, 'clip': 'cro3', 'off': 0.5, 'vol': 0.45, 'dur': 0.6})

clip('quiet', 'melody', 'But sometimes…' + B(0.5) + 'the music goes quiet.', speed=SP, show='But sometimes… the music goes quiet.')
scene('v23quiet', ['quiet'], tail=5.0)
beats.append({'track': 'q1', 'sound': 'clap', 'at': {'clip': 'quiet', 'from': 'end', 'off': 0.6}, 'offsets': [0, 0.75, 2.25]})
clip('rest', 'barnaby', 'That quiet beat is called…' + B(0.5) + 'a rest.', speed=SP, show='That quiet beat is called… a rest.')
clip('nose', 'melody', 'Look…' + B(0.4) + 'it has a nose!' + B(0.4) + 'It is a sleepy face.', speed=SP, show='Look… it has a nose! It is a sleepy face.')
scene('v23rest', ['rest', 'nose'], g=0.6, tail=5.0)
beats.append({'track': 'r1', 'sound': 'clap', 'at': {'clip': 'rest', 'from': 'end', 'off': 0.6}, 'offsets': [0, 0.75, 2.25]})
events.append({'kind': 'pop', 'clip': 'rest', 'from': 'end', 'off': -0.2})
clip('cnt', 'barnaby', 'Shh…' + B(0.4) + 'Mister Shh is having a nap.', speed=SP, show='Shh… Mr Shh is having a nap.')
clip('cnt2', 'melody', 'He still lasts one beat…' + B(0.5) + 'so we still count it.', speed=SP, show='He still lasts one beat… so we still count it.')
scene('v23count', ['cnt', 'cnt2'], g=0.6, tail=4.0)

clip('clapintro', 'melody', 'Clap the notes…' + B(0.5) + 'and count every beat!', speed=SP, show='Clap the notes… and count every beat!')
for p in 'ka', 'kb':
    for i in range(1, 5):
        clip(f'{p}{i}', 'melody', ['', 'One.', 'Two.', 'Three.', 'Four.'][i], f'../video5/c{i}')
        if i != 3: beats.append({'track': f'{p}{i}', 'sound': 'clap', 'at': {'clip': f'{p}{i}', 'from': 'start', 'off': -0.12}, 'offsets': [0]})
scene('v23clap', ['clapintro'] + [f'{p}{i}' for p in ('ka', 'kb') for i in range(1, 5)], g=0.05, tail=2.4); gap['ka1'] = 0.8; gap['kb1'] = 1.6
clip('silence', 'barnaby', 'Silence is part of the music too.', speed=SP)
scene('v23silence', ['silence'], tail=3.0)

clip('yourturn23', 'barnaby', 'Your turn!' + B(0.4) + 'Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
clip('q1ask', 'melody', 'What is this sign?', speed=SP)
clip('a1', 'barnaby', 'A rest!', speed=0.85, prev='What is this sign?')
scene('v23q1', ['yourturn23', 'q1ask', 'a1'], g=0.7, tail=1.8); gap['q1ask'] = 0.8; gap['a1'] = 4.6
clip('q2ask', 'barnaby', 'Is there a sound…' + B(0.4) + 'on a rest?', speed=SP, show='Is there a sound… on a rest?')
clip('a2', 'melody', 'No…' + B(0.4) + 'but we still count it.', speed=0.85, prev='Is there a sound… on a rest?')
scene('v23q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 4.4
clip('q3ask', 'melody', 'Is this bar full?', '../video16/q3ask', show='Is this bar full?')
clip('a3', 'barnaby', 'Yes!' + B(0.4) + 'The rest counts as a beat.', speed=0.85, prev='Is this bar full?', show='Yes! The rest counts as a beat.')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v23q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['a3'] = 4.4; gap['qwell'] = 1.2
beats.append({'track': 'q3c', 'sound': 'clap', 'at': {'clip': 'q3ask', 'from': 'end', 'off': 0.5}, 'offsets': [0, 1.5, 2.25]})
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'tick', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game23', 'barnaby', 'Play Sound or Shh' + B(0.3) + 'and keep the beat!', speed=SP, show='Play Sound or Shh and keep the beat!')
scene('outro23', ['game1', 'game23'], lead=0.6, g=0.5, tail=1.6)
clip('sub23', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro23b', ['sub23', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'The Squiggle That Says Shh!', 'titleAt': 'shh', 'nugget': 23, 'game': 'Sound or Shh?', 'gameFile': 'sound_or_shh.html',
          'todayLead': 'Today we are going to learn about', 'beats': beats,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video23.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
import re
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
