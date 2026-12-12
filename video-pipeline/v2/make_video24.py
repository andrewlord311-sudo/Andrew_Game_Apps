#!/usr/bin/env python3
"""Write script_video24.json: video 24, "The five Cs" (grand staff: treble + bass are one ladder, five Cs).
Script note: vault, Music teaching/Videos and channel/Video scripts/Videos 21 to 25 scripts.md (drafts 11 Dec 2026).
   python3 make_video24.py && ~/Projects/finances/.venv/bin/python3 build_timeline.py video24 --dry && python3 pacing_check.py video24
"""
import json, pathlib, re
HERE = pathlib.Path(__file__).parent
clips, scenes, events, gap = [], [], [], {}
def clip(cid, who, text, src=None, **kw):
    show = kw.pop('show', None)
    clips.append({'id': cid, 'who': who, 'text': text, **({'show': show} if show else {}), **({'src': src} if src else {}), **kw})
def scene(sid, ids, lead=0.5, g=0.0, tail=1.5): scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': g, 'tail': tail})
def note(n, anchor, off, frm='end', dur=1.2): events.append({'kind': 'run', 'notes': [n], 'step': 1, 'clip': anchor, 'from': frm, 'off': off, 'vol': 0.45, 'dur': dur})
def B(s): return f' <break time="{s}s" /> '
SP = 0.88

scene('opener', ['opener'], lead=0.8, tail=0.8)
clip('today', 'barnaby', 'Today' + B(0.3) + 'we are going to…' + B(0.4) + 'climb the piano\'s secret ladder.', speed=SP, show='Today we are going to… climb the piano\'s secret ladder.')
scene('today', ['today'], tail=2.0)

def play(ns, clipid, word=None, off=0.0, frm='start', step=0.0, dur=1.4, nth=0):
    e = {'kind': 'run', 'notes': ns, 'step': step, 'clip': clipid, 'off': off, 'vol': 0.45, 'dur': dur}
    if word: e['word'] = word; e['nth'] = nth
    else: e['from'] = frm
    events.append(e)

# 1. why are they all called C?
clip('why1', 'melody', 'Did you know…' + B(0.6) + 'every Cee on the piano…' + B(0.5) + 'has the very same name?', speed=SP, show='Did you know… every C on the piano… has the very same name?')
scene('v24why1', ['why1'], tail=3.8)
clip('why2', 'barnaby', 'Why?' + B(0.7) + 'Because they sound the same…' + B(0.6) + 'only higher… or lower.', speed=SP, show='Why? Because they sound the same… only higher… or lower.')
scene('v24why2', ['why2'], tail=3.2)
play(['c3'], 'why2', 'sound', 0.3); play(['c5'], 'why2', 'higher', 0.1)
clip('cc', 'barnaby', 'Listen…' + B(0.6) + 'a low Cee…' + B(0.7) + 'and a high Cee…' + B(0.7) + 'together.', speed=SP, show='Listen… a low C… and a high C… together.')
clip('ccb', 'melody', 'They blend…' + B(0.5) + 'into one smooth sound.', speed=SP, show='They blend… into one smooth sound.')
scene('v24cc', ['cc', 'ccb'], g=0.8, tail=3.6)
play(['c3'], 'cc', 'low', 0.1); play(['c5'], 'cc', 'high', 0.1); play(['c3', 'c5'], 'cc', 'together', 0.3, dur=2.4); play(['c3', 'c5'], 'ccb', 'blend', 0.9, dur=2.4)
clip('cd', 'melody', 'Now Cee…' + B(0.6) + 'and Dee…' + B(0.8) + 'together.', speed=SP, show='Now C… and D… together.')
clip('cdb', 'barnaby', 'They rub against each other…' + B(0.5) + 'because they are different notes.' + B(0.6) + 'But every Cee blends with every other Cee…' + B(0.5) + 'so they all share one name… Cee!', speed=SP, show='They rub against each other… because they are different notes. But every C blends with every other C… so they all share one name… C!')
scene('v24cd', ['cd', 'cdb'], g=0.8, tail=3.6)
play(['c4'], 'cd', 'now', 0.5); play(['d4'], 'cd', 'and', 0.2); play(['c4', 'd4'], 'cd', 'together', 0.3, dur=2.4); play(['c4', 'd4'], 'cdb', 'rub', 0.9, dur=2.4)

# 2. how many Cs on a piano? Mel hops up a ladder with a rung above each C
clip('count', 'melody', 'Let us count the Cees…' + B(0.7) + 'all the way up the piano.', speed=SP, show='Let us count the Cs… all the way up the piano.')
clip('eight', 'barnaby', 'Eight Cees!' + B(0.8) + 'That is the piano\'s secret ladder.', speed=SP, show='Eight Cs! That is the piano\'s secret ladder.')
scene('v24count', ['count', 'eight'], g=6.6, tail=3.8)
for k, n in enumerate(['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']): play([n], 'count', None, 0.7 + k * 0.7, 'end', dur=0.9)

# 3. the grand staff: five of the eight fit
clip('two', 'barnaby', 'On paper we use two staves.' + B(0.7) + 'The treble stave is for high notes…' + B(0.6) + 'the bass stave is for low notes.', speed=SP, show='On paper we use two staves. The treble stave is for high notes… the bass stave is for low notes.')
scene('v24two', ['two'], tail=3.0)
clip('join', 'melody', 'Put them together…' + B(0.6) + 'and they make one long ladder.', speed=SP, show='Put them together… and they make one long ladder.')
scene('v24join', ['join'], tail=3.4)
clip('meet', 'barnaby', 'Where do they meet?' + B(0.8) + 'At Middle Cee.', speed=SP, show='Where do they meet? At Middle C.')
scene('v24meet', ['meet'], tail=3.0); play(['c4'], 'meet', None, 0.8, 'end')
clip('c5', 'melody', 'Here is the next Cee up…' + B(0.6) + 'in the treble stave.', speed=SP, show='Here is the next C up… in the treble stave.')
scene('v24c5', ['c5'], tail=3.0); play(['c5'], 'c5', None, 0.9, 'end')
clip('c3', 'barnaby', 'And the next Cee down…' + B(0.6) + 'in the bass stave.', speed=SP, show='And the next C down… in the bass stave.')
scene('v24c3', ['c3'], tail=3.0); play(['c3'], 'c3', None, 0.9, 'end')
clip('outer', 'melody', 'Two more Cees…' + B(0.5) + 'one very high…' + B(0.6) + 'one very low.' + B(0.7) + 'They sit on little extra lines.', speed=SP, show='Two more Cs… one very high… one very low. They sit on little extra lines.')
scene('v24outer', ['outer'], tail=3.0); play(['c6'], 'outer', 'high', 0.5); play(['c2'], 'outer', 'low', 0.5)
clip('five', 'barnaby', 'Five of the eight Cees…' + B(0.6) + 'fit on our two staves!', speed=SP, show='Five of the eight Cs… fit on our two staves!')
scene('v24five', ['five'], tail=4.2)
for i, n in enumerate(['c2', 'c3', 'c4', 'c5', 'c6']): play([n], 'five', 'five', 1.8 + i * 0.8, dur=0.9)

clip('yourturn24', 'barnaby', 'Your turn!' + B(0.4) + 'Look and listen.', '../video14/yourturn14', show='Your turn! Look and listen.')
clip('q1ask', 'melody', 'Where do the two staves meet?', speed=SP)
clip('a1', 'barnaby', 'At Middle Cee!', speed=0.85, prev='Where do the two staves meet?', show='At Middle C!')
scene('v24q1', ['yourturn24', 'q1ask', 'a1'], g=0.7, tail=1.8); gap['q1ask'] = 0.8; gap['a1'] = 3.8
clip('q2ask', 'barnaby', 'Which Cee is this?', speed=SP, show='Which C is this?')
clip('a2', 'melody', 'The Cee above Middle Cee!', speed=0.85, prev='Which Cee is this?', show='The C above Middle C!')
scene('v24q2', ['q2ask', 'a2'], tail=1.8); gap['a2'] = 3.6
clip('q3ask', 'melody', 'How many Cees are on a whole piano?', speed=SP, show='How many Cs are on a whole piano?')
clip('a3', 'barnaby', 'Eight!', speed=0.85, prev='How many Cees are on a whole piano?')
clip('qwell', 'barnaby', "You've got it!", '../video2/qwell')
scene('v24q3', ['q3ask', 'a3', 'qwell'], tail=1.4); gap['a3'] = 3.6; gap['qwell'] = 3.6
for k, n in enumerate(['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']): play([n], 'a3', None, 0.1 + 0.45 * k, 'start', dur=0.8)
events += [{'kind': 'tick', 'clip': 'a1', 'off': -0.2}, {'kind': 'pop', 'clip': 'a2', 'off': -0.2}, {'kind': 'tick', 'clip': 'a3', 'off': -0.2}, {'kind': 'sparkle', 'clip': 'qwell', 'off': -0.1}]

clip('game24', 'barnaby', 'Play Note Ladder' + B(0.3) + 'and climb the whole ladder!', speed=SP, show='Play Note Ladder and climb the whole ladder!')
scene('outro24', ['game1', 'game24'], lead=0.6, g=0.5, tail=1.6)
clip('sub24', 'melody', 'Grown-ups,' + B(0.4) + 'subscribe so you never miss a Nugget.' + B(0.5) + 'New ones every Wednesday and Saturday.', '../video12/sub12',
     show='Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.')
scene('outro24b', ['sub24', 'bye'], lead=0.5, g=0.6, tail=3.4)

script = {'title': "Climb the Piano's Secret Ladder", 'titleAt': 'climb', 'nugget': 24, 'game': 'Note Ladder', 'gameFile': 'note_ladder.html',
          'todayLead': 'Today we are going to', 'beats': [],
          'shared': [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"},
                     {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"},
                     {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}],
          'gapOverride': gap, 'clips': clips, 'scenes': scenes, 'events': events}
json.dump(script, open(HERE / 'script_video24.json', 'w'), indent=1, ensure_ascii=False)
new = [c for c in clips if 'src' not in c]
print(f'{len(clips)} clips, {len(scenes)} scenes; new speech {sum(len(re.sub("<[^>]+>", "", c["text"]).strip()) for c in new)} chars in {len(new)} clips')
