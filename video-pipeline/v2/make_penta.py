#!/usr/bin/env python3
"""Write script_video35.json (Nugget 35, Five-Note Magic) and script_jasmine.json (Jasmine Flower lesson). Drafted 25 Dec 2026; no voice recorded yet."""
import json, pathlib
HERE = pathlib.Path(__file__).parent
SHARED = [{'id': 'opener', 'who': 'melody', 'text': "Welcome to Melody and Barnaby's Music Nuggets!"}, {'id': 'game1', 'who': 'melody', 'text': "Now it's your turn!"}, {'id': 'bye', 'who': 'melody', 'text': 'See you for the next Nugget!'}]
class V:
    def __init__(s): s.clips, s.scenes, s.events = [], [], []
    def say(s, cid, who, text, **kw): s.clips.append({'id': cid, 'who': who, 'text': text, 'show': text, 'speed': 0.85, **kw})
    def scene(s, sid, ids, lead=0.5, gap=0.0, tail=1.5): s.scenes.append({'id': sid, 'clips': ids, 'lead': lead, 'gap': gap, 'tail': tail})
    def notes(s, clip, seq, off=0.4, beat=0.6, frm='end', vol=0.45, **tag):
        t = off
        for i, (n, d) in enumerate(seq):
            extra = {k: (v + i) for k, v in tag.items()}
            s.events.append({'kind': 'run', 'notes': [n], 'step': 0, 'clip': clip, 'from': frm, 'off': round(t, 3), 'vol': vol, 'dur': round(d * beat + 0.5, 2), 'len': round(d * beat * 0.95, 2), **extra})
            t += d * beat
        return t
    def write(s, name, **meta):
        used = {i for sc in s.scenes for i in sc['clips']}
        json.dump({**meta, 'beats': [], 'shared': [c for c in SHARED if c['id'] in used], 'gapOverride': {}, 'clips': s.clips, 'scenes': s.scenes, 'events': s.events}, open(HERE / f'script_{name}.json', 'w'), indent=1, ensure_ascii=False)
        print(name, len(s.scenes), 'scenes, new words', sum(len(c['text']) for c in s.clips if 'src' not in c), 'characters')
def run(notes, d=1): return [(n, d) for n in notes]
OCT = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4']; FIVE = ['c4', 'd4', 'e4', 'g4', 'a4']
MO = [[('as4',1),('as4',.5),('cs5',.5),('ds5',.5),('fs5',.5),('fs5',.5),('ds5',.5)], [('cs5',1),('cs5',.5),('ds5',.5),('cs5',2)],
      [('as4',1),('as4',.5),('cs5',.5),('ds5',.5),('fs5',.5),('fs5',.5),('ds5',.5)], [('cs5',1),('cs5',.5),('ds5',.5),('cs5',2)],
      [('cs5',1),('cs5',1),('cs5',1),('as4',.5),('cs5',.5)], [('ds5',1),('ds5',1),('cs5',2)],
      [('as4',1),('gs4',.5),('as4',.5),('cs5',1),('as4',.5),('gs4',.5)], [('fs4',1),('fs4',.5),('gs4',.5),('fs4',2)]]
def bars(a, b): return sum(MO[a:b], []), len(sum(MO[:a], []))
LANT = [('fs4',1),('gs4',1),('as4',1),('cs5',1),('ds5',2),('cs5',2),('ds5',1),('fs5',1),('ds5',1),('cs5',1),('as4',2),('gs4',2),('fs4',1),('gs4',1),('as4',1),('cs5',1),('ds5',1),('cs5',1),('as4',1),('gs4',1),('as4',1),('gs4',1),('fs4',2),('fs4',4)]

# ---------------- Nugget 35
v = V()
v.scene('opener', ['opener'], lead=0.8, tail=0.8)
v.say('today', 'melody', 'Today we are going to find… five magic notes!'); v.scene('today35', ['today'], tail=1.8)
v.say('most', 'barnaby', 'Most scales have seven notes. Listen.'); v.scene('p_seven', ['most'], tail=6.0); v.notes('most', run(OCT), beat=0.7)
v.say('miss', 'melody', "Now let's miss two out."); v.scene('p_miss', ['miss'], tail=5.6); v.notes('miss', run(FIVE), off=1.4, beat=0.7)
v.say('five', 'barnaby', 'Five notes!'); v.scene('p_five', ['five'], tail=3.0)
v.say('name', 'melody', 'It has a long name… penta, tonic!'); v.say('means', 'barnaby', 'Penta means five.'); v.scene('p_name', ['name', 'means'], gap=0.8, tail=2.2)
v.say('look', 'melody', 'And here is the magic. Look at the black keys!'); v.scene('p_black', ['look'], tail=2.6)
v.say('count', 'barnaby', 'Two… and three. That makes five!'); v.scene('p_count', ['count'], tail=3.2)
for i, n in enumerate(['cs4', 'ds4', 'fs4', 'gs4', 'as4']): v.notes('count', [(n, 1)], off=0.4 + i * 0.7, frm='start', beat=0.6)
v.say('order', 'melody', 'Play them in any order. Listen!'); end = v.notes('order', LANT, beat=0.55, lan=0); v.scene('p_tune', ['order'], tail=round(end + 1.2, 1))
v.say('friendly', 'barnaby', 'It all sounds friendly together!'); v.scene('p_drone', ['friendly'], tail=4.6); v.notes('friendly', run(['as4', 'ds5', 'fs5', 'cs5', 'gs4'], 1), beat=0.7); 
for n in ('cs4', 'gs4'): v.events.append({'kind': 'run', 'notes': [n], 'step': 0, 'clip': 'friendly', 'from': 'end', 'off': 0.4, 'vol': 0.28, 'dur': 4.2, 'len': 4.0})
tune, ix0 = bars(0, 2)
v.say('remember', 'melody', 'Do you remember this one?'); end = v.notes('remember', tune, beat=0.65, ix=ix0); v.scene('p_remember', ['remember'], tail=round(end + 1.2, 1))
v.say('china', 'barnaby', 'Jasmine Flower, from China. Just five notes!'); v.say('world', 'melody', 'All over the world, people sing with five notes.'); v.scene('p_where', ['china', 'world'], gap=1.0, tail=2.4)
v.say('turn', 'melody', 'Your turn! Five notes… or seven?'); v.scene('p_turn', ['turn'], tail=1.4)
for cid, seq, ans, word, sid in (('q5', FIVE + ['c5'], 'a5', 'Five!', 'p_q5'), ('q7', OCT + ['c5'], 'a7', 'Seven!', 'p_q7')):
    v.say(cid, 'melody', 'Listen.'); v.say(ans, 'barnaby', word); v.scene(sid, [cid, ans], gap=round(len(seq) * 0.5 + 3.0, 1), tail=1.6); v.notes(cid, run(seq), beat=0.5)
v.say('now', 'melody', 'Now go to your piano. Make up your own tune, on the black keys!'); v.scene('p_yours', ['now'], tail=4.0); v.notes('now', run(['fs4', 'as4', 'cs5', 'ds5', 'cs5', 'fs5']), beat=0.5)
v.say('game35', 'melody', 'Play Five Notes or Seven, and see if you can hear it!'); v.scene('p_game', ['game35'], tail=2.0)
v.clips.append({'id': 'like31', 'who': 'barnaby', 'text': 'And if you liked this Nugget, please give it a like! It helps the channel grow.', 'src': '../video31/like31'}); v.scene('outro31like', ['like31'], lead=0.4, tail=1.4)
v.clips.append({'id': 'sub35', 'who': 'melody', 'text': 'Grown-ups, subscribe so you never miss a Nugget. New ones every Wednesday and Saturday.', 'src': '../video12/sub12'}); v.scene('outro12b', ['sub35', 'bye'], lead=0.5, gap=0.6, tail=3.4)
v.write('video35', title='Five-Note Magic', titleAt='five', nugget=35, game='Five Notes or Seven?', gameFile='five_or_seven.html', todayLead='Today we are going to find')

# ---------------- Jasmine Flower lesson (a tune lesson, not a numbered Nugget)
v = V()
v.scene('opener', ['opener'], lead=0.8, tail=0.8)
v.say('title', 'melody', "Today's tune is Jasmine Flower!"); v.scene('j_title', ['title'], tail=2.0)
v.say('from', 'barnaby', 'It is a very old song from China. In Chinese, Mo Li Hua.'); v.scene('j_where', ['from'], tail=2.0)
v.say('first', 'melody', 'First, just listen.')
allnotes, _ = bars(0, 8)
for a in range(0, 8, 2):
    seq, ix0 = bars(a, a + 2)
    if a == 0: end = v.notes('first', seq, beat=0.62, ix=ix0); v.scene('j_all1', ['first'], tail=round(end + 0.3, 1))
    else:
        v.clips.append({'id': f'w{a}', 'who': 'melody', 'text': '', 'show': '', 'quiet': True}); end = v.notes(f'w{a}', seq, off=0.0, beat=0.62, ix=ix0); v.scene(f'j_all{a // 2 + 1}', [f'w{a}'], lead=0.0, tail=round(end + 0.1, 1))
v.say('black', 'melody', 'Every note is on a black key!'); v.scene('j_keys', ['black'], tail=2.6)
v.say('fivej', 'barnaby', 'And it only uses five different notes.'); v.scene('j_five', ['fivej'], tail=3.0)
for i, n in enumerate(['fs4', 'gs4', 'as4', 'cs5', 'ds5']): v.notes('fivej', [(n, 1)], off=0.4 + i * 0.6, frm='start', beat=0.55)
v.say('hand', 'melody', 'Right hand. Thumb on A sharp, the top of the three.'); v.scene('j_hand', ['hand'], tail=3.0)
for i, n in enumerate(['as4', 'cs5', 'ds5', 'fs5']): v.notes('hand', [(n, 1)], off=0.4 + i * 0.8, frm='start', beat=0.7)
LINES = [('l1', 'Line one. Watch, then you play.'), ('l2', 'Line two is the same. Easy!'), ('l3', 'Line three. Lots of the same note.'), ('l4', 'Line four. Move your thumb down!')]
for k, (cid, text) in enumerate(LINES):
    if k == 3: v.say('move', 'barnaby', 'Thumb moves down to F sharp.'); v.scene('j_move', ['move'], tail=3.0)
    seq, ix0 = bars(2 * k, 2 * k + 2)
    v.say(cid, 'melody', text)
    end = v.notes(cid, seq, beat=0.85, ix=ix0)
    v.say(f'{cid}y', 'barnaby', 'Your turn!')
    v.scene(f'j_line{k + 1}', [cid, f'{cid}y'], gap=round(end + 0.4, 1), tail=round(end - 0.4 + 0.8, 1)); v.notes(f'{cid}y', seq, off=0.5, beat=0.85, vol=0.16, ix=ix0)
v.say('together', 'melody', 'Now all four lines together!')
for a in range(0, 8, 2):
    seq, ix0 = bars(a, a + 2); cid = 'together' if a == 0 else f't{a}'
    if a: v.clips.append({'id': cid, 'who': 'melody', 'text': '', 'show': '', 'quiet': True})
    end = v.notes(cid, seq, off=0.3 if a == 0 else 0.0, beat=0.7, ix=ix0)
    v.scenes.append({'id': f'j_all{a // 2 + 1}b', 'clips': [cid], 'lead': 0.3 if a == 0 else 0.0, 'gap': 0, 'tail': round(end + 0.1, 1)})
v.say('well', 'barnaby', 'You played a song from China!'); v.scene('j_well', ['well'], tail=2.0)
v.clips.append({'id': 'like31', 'who': 'barnaby', 'text': 'And if you liked this, please give it a like! It helps the channel grow.'}); v.scene('outro31like', ['like31'], lead=0.4, tail=1.4)
v.clips.append({'id': 'sub0', 'who': 'melody', 'text': 'Grown-ups, subscribe for a new tune to play together.'}); v.scene('outro12b', ['sub0', 'bye'], lead=0.5, gap=0.6, tail=3.4)
v.write('jasmine', title='Jasmine Flower', nugget=0, game='Five Notes or Seven?', gameFile='five_or_seven.html')
