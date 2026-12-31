#!/usr/bin/env python3
"""Build the render page for a Monday-tune Short from the tune sheet itself (music/top100/NN_name.html: the BARS array
holds every note with its hand and finger). usage: make_tune_short.py 01_happy_birthday   -> tune_01_happy_birthday.html"""
import json, re, sys, pathlib
here = pathlib.Path(__file__).resolve().parent
root = here.parents[2]
T = open(here / 'auld_lang_syne_short.html').read()
CFG = {
 '01_happy_birthday': dict(title='Happy Birthday', bpm=84, bars=None, kicker='Tune of the week',
   c1='Happy Birthday —<br>play it for <span>every birthday</span>', c2='Both thumbs on Middle C<small>The tune passes between your hands</small>', c3='Play it at the <span>next birthday!</span>',
   tag2='Both thumbs on Middle C · two hands on two staves', l1='The birthday song.<br>Play it at the next party.', hands='both'),
 '02_mary_had_a_little_lamb': dict(title='Mary Had a Little Lamb', bpm=84, bars=None, kicker='Tune of the week',
   c1='Mary Had a Little Lamb —<br>a tune for <span>one hand</span>', c2='Right thumb on <span>Middle C</span><small>One finger for each key, up to G</small>', c3='Learn it <span>one line at a time</span>',
   tag2='Right hand · thumb on Middle C', l1='A tune for your right hand.<br>One finger for each key.', hands='right'),
 '03_old_macdonald': dict(title='Old MacDonald', bpm=96, bars=12, kicker='Tune of the week',
   c1='Old MacDonald —<br>with the <span>moo moo</span> verse', c2='Both thumbs on Middle C<small>Hands take turns on the moo moos</small>', c3='Moo moo here, <span>moo moo there!</span>',
   tag2='Both thumbs on Middle C · two hands on two staves', l1='E-I-E-I-O!<br>With a moo moo here.', hands='both'),
 '04_row_your_boat': dict(title='Row, Row, Row Your Boat', bpm=92, bars=None, kicker='Tune of the week',
   c1='Row, Row, Row Your Boat —<br>a <span>rocking</span> tune', c2='Left thumb on Middle C<br>Right thumb on <span>D</span><small>Two hands, one tune: it passes between them</small>', c3='Rock it gently <span>down the stream</span>',
   tag2='Two hands on two staves · rocking in 6/8', l1='Rock it like a boat.<br>Gently down the stream.', hands='both'),
}
key = sys.argv[1]; c = CFG[key]
src = open(root / 'music' / 'top100' / (key + '.html')).read()
B = json.loads(re.search(r'const BARS = (\[.*?\]);\n', src, re.S).group(1))
if c['bars']: B = B[:c['bars']]
DUR = {'8': .5, 'q': 1, 'qd': 1.5, 'h': 2, 'hd': 3, 'w': 4}
SEMI = dict(c=0, d=2, e=4, f=5, g=7, a=9, b=11)
NAMES = {60: 'Middle C'}
def midi(k): n, o = k.split('/'); return (int(o) + 1) * 12 + SEMI[n]
def name(m):
    if m == 60: return 'Middle C'
    n = 'C C# D D# E F F# G G# A A# B'.split()[m % 12]
    return ('Low ' if m < 60 else '') + n
lines = []
for bar in B:
    for k, d, _, f in bar:
        m = midi(k); left = f.startswith('L'); fin = f[1:] if left else f
        hand = 'Left' if left else 'Right'
        fing = hand + (' thumb' if fin == '1' else ' hand · finger ' + fin)
        lines.append('    [%d,%s,"%s","%s","%s"]' % (m, DUR[d], 'L' if left else 'R', name(m), fing))
first = ',\n'.join(lines)
s = T
a, b = s.index('var FIRST = ['), s.index('var EV=[]')
s = s[:a] + 'var FIRST = [\n' + first + '\n  ];\n' + s[b:]
s = s.replace('var bpm=72', 'var bpm=%d' % c['bpm'])
s = s.replace('<title>Auld Lang Syne Short (render page)</title>', '<title>%s Short (render page)</title>' % c['title'])
s = s.replace('<div class="kicker">New Year\'s Eve</div><h1>Auld Lang Syne</h1><div class="sub">First half · slowly</div>',
              '<div class="kicker">%s</div><h1>%s</h1><div class="sub">%s</div>' % (c['kicker'], c['title'], 'Slowly' if not c['bars'] else 'Farm verse and moo verse'))
s = re.sub(r'<div class="cap" id="c1">.*?</div>', '<div class="cap" id="c1">%s</div>' % c['c1'], s, count=1)
s = re.sub(r'<div class="cap" id="c2">.*?</div>', '<div class="cap" id="c2">%s</div>' % c['c2'], s, count=1)
s = re.sub(r'<div class="cap" id="c3">.*?</div>', '<div class="cap" id="c3">%s</div>' % c['c3'], s, count=1)
s = s.replace('<img id="sheetimg" src="sheet.png"><div class="tag">Free printable</div><div class="tag2">Step 1 and Step 2 · two hands on two staves</div>',
              '<img id="sheetimg" src="sheet_%s.png"><div class="tag">Free printable</div><div class="tag2">%s</div>' % (key, c['tag2']))
s = re.sub(r'<h2>Auld Lang Syne</h2><p class="l1">.*?</p>', '<h2 style="font-size:96px">%s</h2><p class="l1">%s</p>' % (c['title'], c['l1']), s, count=1)
if len(c['title']) > 18: s = s.replace('<h1>', '<h1 style="font-size:76px">', 1)
if c['hands'] == 'right': s = s.replace('<span class="l">● Left hand</span>', '')
s = s.replace('"Ready?";$("fing").textContent="Left hand starts, on the G below Middle C"', '"Ready?";$("fing").textContent="Watch the hands, then play along"')
s = s.replace('$("fing").className="fing L"}', '$("fing").className="fing"}')
s = s.replace('op($("c1"),T,-1,3.6,.35);op($("c2"),T,4.0,11.5,.35);op($("c3"),T,13,MUSIC_END-.5,.4);',
              'op($("c1"),T,-1,3.6,.35);op($("c2"),T,4.0,Math.min(11.5,MUSIC_END-.6),.35);op($("c3"),T,Math.min(13,MUSIC_END-6),MUSIC_END-.5,.4);')
out = here / ('tune_%s.html' % key); open(out, 'w').write(s); print(out, len(lines), 'notes')
