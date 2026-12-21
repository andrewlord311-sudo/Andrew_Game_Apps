#!/usr/bin/env python3
"""Write script_video28.json: Nugget 28, "Time Signatures" (secret code is the way in) (time signatures: 4/4 and 3/4; bottom 2 and 8 only hinted). Draft 20 Dec 2026.
   python3 make_video28.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video28 --dry && python3 pacing_check.py video28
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
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to learn about…' + B(0.4) + 'time signatures!', speed=SP, show='Today we are going to learn about… time signatures!')
scene('today', ['today'], tail=2.0)

# recap: four beats, then three (audio and pictures reused from Nuggets 16, 5 and 26)
clip('remember', 'melody', 'Remember the beat?' + B(0.5) + 'We count four beats in every bar.', '../video16/remember', show='Remember the beat? We count four beats in every bar.')
for i in range(1, 5): clip(f'rc{i}', 'melody', ['', 'One.', 'Two.', 'Three.', 'Four.'][i], f'../video5/c{i}')
scene('v28rem', ['remember', 'rc1', 'rc2', 'rc3', 'rc4'], g=0.05, tail=3.0); gap['rc1'] = 0.5
clip('three', 'barnaby', 'But some music…' + B(0.5) + 'has only three beats in a bar.', '../video26/three', speed=SP, show='But some music… has only three beats in a bar.')
scene('v28three', ['three'], tail=4.0)

clip('code1', 'barnaby', 'At the very start of the music…' + B(0.5) + 'there are two little numbers.', speed=SP, show='At the very start of the music… there are two little numbers.')
clip('code2', 'melody', 'Together,' + B(0.4) + 'they are called the time signature.', speed=SP, show='Together, they are called the time signature.')
clip('code3', 'barnaby', 'It is like a secret code!', speed=0.8)
scene('v28code', ['code1'], tail=3.0)
scene('v28code2', ['code2', 'code3'], g=0.8, tail=3.5)

clip('top4', 'melody', 'The top number of the time signature says…' + B(0.4) + 'how many beats are in each bar.' + B(0.6) + 'Here, four.', speed=SP, show='The top number of the time signature says… how many beats are in each bar. Here, four.')
scene('v28top', ['top4'], tail=4.0)

clip('bot4', 'barnaby', 'The bottom number of the time signature says…' + B(0.4) + 'what kind of beat.' + B(0.6) + 'A four means…' + B(0.5) + 'crotchets,' + B(0.4) + 'or quarter notes.', speed=SP, show='The bottom number of the time signature says… what kind of beat. A four means… crotchets, or quarter notes.')
scene('v28bot', ['bot4'], tail=4.0)

clip('name44', 'melody', 'Four crotchet beats in every bar…' + B(0.5) + 'this time signature is called four-four time.' + B(0.5) + 'Like a march!', speed=SP, show='Four crotchet beats in every bar… this time signature is called four-four time. Like a march!')
scene('v28n44', ['name44'], tail=4.5)

clip('sig3', 'barnaby', 'Change the top number to three…' + B(0.5) + 'and there are three beats.' + B(0.6) + 'This time signature is called three-four time.', speed=SP, show='Change the top number to three… and there are three beats. This time signature is called three-four time.')
scene('v28n34', ['sig3'], tail=4.5)

clip('later', 'melody', 'Later, we will meet other time signatures.' + B(0.6) + 'A bottom two means minim beats.' + B(0.5) + 'A bottom eight means quaver beats.', speed=SP, show='Later, we will meet other time signatures. A bottom two means minim beats. A bottom eight means quaver beats.')
scene('v28later', ['later'], tail=4.0)

clip('yourturn28', 'barnaby', 'Your turn!' + B(0.4) + 'Can you crack the code?', speed=SP, show='Your turn! Can you crack the code?')
clip('q1ask', 'melody', 'The time signature has a top four. How many beats are in each bar?', speed=0.8)
clip('a1', 'barnaby', 'Four!', speed=0.85, prev='The time signature has a top four. How many beats are in each bar?')
scene('v28turn', ['yourturn28'], tail=1.5)
scene('v28q1', ['q1ask', 'a1'], g=0.7, tail=1.8); gap['a1'] = 4.8
clip('q2ask', 'barnaby', 'The time signature has a bottom four. What kind of beat is it?', speed=SP)
clip('a2', 'melody', 'Crotchets! Also called quarter notes!', speed=0.85, prev='The time signature has a bottom four. What kind of beat is it?')
scene('v28q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 4.8
clip('q3ask', 'melody', 'Three crotchet beats in a bar. What is the time signature?', speed=SP)
clip('a3', 'barnaby', 'Three-four!', speed=0.85, prev='Three crotchet beats in a bar. What is the time signature?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v28q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['q3ask'] = 0.2; gap['a3'] = 5.0; gap['qwell'] = 1.2
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'tick', 'clip': 'a2', 'off': -0.2}, {'kind': 'pop', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game28', 'barnaby', 'Play Decode the Time Signature' + B(0.3) + 'and crack the code!', speed=SP, show='Play Decode the Time Signature and crack the code!')
scene('outro28', ['game1', 'game28'], lead=0.6, g=0.5, tail=1.6)
clip('sub28', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro28b', ['sub28', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': 'Time Signatures', 'titleAt': 'time', 'nugget': 28, 'game': 'Decode the Time Signature', 'gameFile': 'decode_the_time_signature.html',
          'todayLead': 'Today we are going to learn about', 'beats': beats,
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video28.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
