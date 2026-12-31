#!/usr/bin/env python3
"""Switch the maths section on. ONLY after Andrew says yes.
   switch_on.py --try          rehearse on a fresh copy of the repo in a temporary folder; nothing here changes
   switch_on.py --for-real     do it here (then look, commit and push)
It lets search engines in (noindex becomes a description and a permanent address), puts a door on /maths/ and rebuilds the
sitemap. The kit's demo and gallery, and Pip's Maths, are not touched. To undo: git revert the commit."""
import re, subprocess, sys, tempfile
from pathlib import Path
REPO = Path(__file__).resolve().parents[4]; SITE = 'https://melodyandbarnaby.com/'
ABOUT = {
 'harbour': 'Free maths games for ages 4 to 7: sail round Tenpenny Harbour counting, adding, sharing and telling the time. No adverts, no sign-up.',
 'grown-ups': 'How Tenpenny Harbour works: what each maths game practises, how to help, and what to do away from the screen.',
 'games/all-aboard': 'A free counting game: load the right number of Bobs on the boat, from 1 to 100.',
 'games/whos-hiding': "A free number bonds game: how many Bobs are under the blanket?",
 'games/two-ropes': 'A free comparing game: more, fewer, the same, and putting numbers in order.',
 'games/fill-and-sail': 'A free adding and taking away game: fill the boat to ten, then sail on.',
 'games/mend-the-jetty': 'A free number line game: patterns, missing numbers and counting in steps.',
 'games/fair-shares': 'A free sharing game: doubles, equal groups, times tables and division with biscuits.',
 'games/cut-the-cake': 'A free fractions game: cut cakes into halves, thirds and quarters.',
 'games/shell-shop': 'A free money game: coins, notes, prices and change.',
 'games/lighthouse-clock': "A free telling the time game: o'clock, half past, quarters and five minutes.",
 'games/build-a-boat': 'A free shapes game: fit, turn and name flat and solid shapes.',
 'games/turn-and-go': 'A free directions game: steer the boat with turns and steps.',
 'games/catch-of-the-day': 'A free charts game: sort the catch, build a chart and answer questions from it.',
 'print/number-writing': 'Free printable: writing the numbers 0 to 9.',
 'print/boat-and-bobs': 'Free printable: a ten-seat boat and counters to cut out.',
 'print/moving-clock': 'Free printable: a clock with hands that move.',
 'print/week-and-year-wheel': 'Free printable: a wheel of the days and months.',
 'print/measuring-hunt': 'Free printable: a measuring hunt around the house.',
 'print/blank-sums-and-chart': 'Free printable: blank sums, fractions and a chart to fill in.'}
NOINDEX = '<meta name="robots" content="noindex">'
DOOR = ('  <div><p class="new">New, for ages 4 to 7</p><h2>Tenpenny Harbour</h2><p class="lead">Twelve little maths games in one busy harbour: '
        'counting, adding, sharing, shapes, money and time.</p>\n   <div class="acts"><a class="btn main" href="/maths/harbour/">Play Tenpenny Harbour</a>'
        '<a class="btn" href="/maths/grown-ups/">For grown-ups</a></div></div>\n')

def switch(root):
    for path, about in ABOUT.items():
        f = root / 'maths' / path / 'index.html'; s = f.read_text()
        if s.count(NOINDEX) != 1: sys.exit(f'{f}: expected one noindex tag, found {s.count(NOINDEX)}. Nothing more was changed.')
        f.write_text(s.replace(NOINDEX, f'<meta name="description" content="{about}">\n<link rel="canonical" href="{SITE}maths/{path}/">'))
    f = root / 'maths/index.html'; s = f.read_text(); mark = ' <main id="main" class="hero" style="grid-template-columns:1fr">\n'
    if s.count(mark) != 1 or '/maths/harbour/' in s: sys.exit('maths/index.html is not as expected; add the door by hand.')
    f.write_text(s.replace(mark, mark + DOOR))
    print(subprocess.run([sys.executable, 'channel/build_sitemap.py'], cwd=root, capture_output=True, text=True, check=True).stdout.strip())

def check(root):
    bad = []; site = (root / 'sitemap.xml').read_text(); links = 0
    for path in ABOUT:
        if f'<loc>{SITE}maths/{path}/</loc>' not in site: bad.append(f'not in sitemap: {path}')
    for no in ('maths/kit/', 'maths/games/pips-maths/'):
        if no in site and no == 'maths/kit/': bad.append(f'should not be in sitemap: {no}')
    for f in [root / 'maths/index.html'] + [root / 'maths' / p / 'index.html' for p in ABOUT]:
        for a in re.findall(r'(?:href|src)="([^"#?]+)', f.read_text()):
            if re.match(r'[a-z]+:', a) or "'" in a: continue      # other sites, and links built by the page's code
            t = root / a[1:] if a[0] == '/' else f.parent / a; links += 1
            if a.endswith('/') or t.is_dir(): t = t / 'index.html'
            if not t.exists(): bad.append(f'{f.relative_to(root)} -> {a}')
    print(f'{len(ABOUT)} pages, {links} links checked, {len(bad)} faults'); [print(' ', b) for b in bad]
    return not bad

if '--for-real' in sys.argv: root = REPO
elif '--try' in sys.argv:
    root = Path(tempfile.mkdtemp(prefix='maths-switch-')) / 'site'
    subprocess.run(['git', 'clone', '-q', '--local', str(REPO), str(root)], check=True)
else: sys.exit(__doc__)
missing = [p for p in ABOUT if not (root / 'maths' / p / 'index.html').exists()]
if missing: sys.exit('Not built yet: ' + ', '.join(missing))
switch(root); ok = check(root); print('Folder:', root); sys.exit(0 if ok else 1)
