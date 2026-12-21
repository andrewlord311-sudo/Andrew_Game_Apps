"""Top-100 weekly tunes, melody only (Andrew, 21 Dec 2026). Builds one sheet per tune from the Auld Lang Syne
sheet's layout, plus a review PDF. usage: python3 make_tunes.py"""
import json, re, os, subprocess, urllib.parse
here = os.path.dirname(os.path.abspath(__file__))
T = open(os.path.join(here, '..', 'auld_lang_syne_sheet.html')).read()
PDFS = os.path.expanduser('~/Movies/Music Nuggets/Printables/Top 100 for review')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
# note = key + duration; finger: "L3" left hand, "3" right hand
BOTH = {'g/3': 'L4', 'a/3': 'L3', 'b/3': 'L2', 'c/4': 'L1', 'd/4': '1', 'e/4': '2', 'f/4': '3', 'g/4': '4'}
RIGHT = {'c/4': '1', 'd/4': '2', 'e/4': '3', 'f/4': '4', 'g/4': '5'}
# Both thumbs on Middle C (Andrew, 21 Dec): left hand C B A G F = 1 2 3 4 5, right hand C D E F G = 1 2 3 4 5.
# Rule: fewest hand changes. Notes above Middle C go to the right hand, below it to the left, and Middle C itself
# stays with whichever hand played the note before it (the left hand at the start). A leading L or R forces a hand.
THUMBS_L = {'f3': '5', 'g3': '4', 'a3': '3', 'b3': '2', 'c4': '1'}
THUMBS_R = {'c4': '1', 'd4': '2', 'e4': '3', 'f4': '4', 'g4': '5'}
def bars(text, F):
    if F == 'THUMBS':
        prev, out = 'L', []
        for b in text.split('|'):
            bar = []
            for n in b.split():
                g = re.match(r'([LR]?)([a-g])(\d):(\w+)', n); force, k, o, d = g.groups(); key = k + o
                hand = force or ('L' if key in THUMBS_L and key not in THUMBS_R else 'R' if key in THUMBS_R and key not in THUMBS_L else prev)
                assert key in (THUMBS_L if hand == 'L' else THUMBS_R), (n, hand)
                prev = hand
                bar.append([k + '/' + o, d, '', ('L' + THUMBS_L[key]) if hand == 'L' else THUMBS_R[key]])
            out.append(bar)
        return out
    return [[[k + '/' + o, d, '', F[k + '/' + o]] for k, o, d in (re.match(r'([a-g])(\d):(\w+)', n).groups() for n in b.split())] for b in text.split('|')]
TUNES = [
 dict(file='01_happy_birthday', date='Mon 4 Jan', title='Happy Birthday', credit='Mildred J. Hill and Patty S. Hill, 1893', time='3/4', tempo='Brightly', pickup=True, pos='THUMBS', lines=[3, 3, 3],
      bars="g3:8 g3:8 | a3:q g3:q c4:q | b3:h g3:8 g3:8 | a3:q g3:q d4:q | c4:h g3:8 g3:8 | g4:q e4:q c4:q | b3:q a3:q f4:8 f4:8 | e4:q c4:q d4:q | c4:hd"),
 dict(file='02_mary_had_a_little_lamb', date='Mon 11 Jan', title='Mary Had a Little Lamb', credit='Traditional nursery rhyme', time='4/4', tempo='Gently', pos=RIGHT, lines=[4, 4],
      bars="e4:q d4:q c4:q d4:q | e4:q e4:q e4:h | d4:q d4:q d4:h | e4:q g4:q g4:h | e4:q d4:q c4:q d4:q | e4:q e4:q e4:q e4:q | d4:q d4:q e4:q d4:q | c4:w"),
 dict(file='03_old_macdonald', date='Mon 18 Jan', title='Old MacDonald', credit='Traditional', time='4/4', tempo='Cheerfully', pos='THUMBS', lines=[4, 4, 4, 4],
      bars="c4:q c4:q c4:q g3:q | a3:q a3:q g3:h | e4:q e4:q d4:q d4:q | c4:hd g3:q | c4:q c4:q c4:q g3:q | a3:q a3:q g3:h | e4:q e4:q d4:q d4:q | c4:w | "
           "Lg3:8 Lg3:8 Lc4:q Lc4:q Lc4:q | Lg3:8 Lg3:8 Lc4:q Lc4:q Lc4:q | Lc4:8 Lc4:8 Lc4:q Rc4:8 Rc4:8 Rc4:q | Lc4:8 Lc4:8 Lc4:8 Lc4:8 Rc4:q Rc4:q | "
           "Lc4:q c4:q c4:q g3:q | a3:q a3:q g3:h | e4:q e4:q d4:q d4:q | c4:w"),
 dict(file='04_row_your_boat', date='Mon 25 Jan', title='Row, Row, Row Your Boat', credit='Traditional', time='6/8', tempo='Rocking', pos=BOTH, lines=[4, 4],
      bars="g3:qd g3:qd | g3:q a3:8 b3:qd | b3:q a3:8 b3:q c4:8 | d4:hd | g4:8 g4:8 g4:8 d4:8 d4:8 d4:8 | b3:8 b3:8 b3:8 g3:8 g3:8 g3:8 | d4:q c4:8 b3:q a3:8 | g3:hd"),
]
KEYS_THUMBS = '''(function keys() {
  const k = document.getElementById("keys"), W = 46, names = ["F","G","A","B","C","D","E","F","G"];
  // both thumbs share Middle C: left hand fingers 5 4 3 2 1 on F G A B C (blue), right hand 1 2 3 4 5 on C D E F G (black)
  const F = { 0: [["5", "#1d4ed8"]], 1: [["4", "#1d4ed8"]], 2: [["3", "#1d4ed8"]], 3: [["2", "#1d4ed8"]],
              4: [["1", "#1d4ed8"], ["1", "#1d1a17"]], 5: [["2", "#1d1a17"]], 6: [["3", "#1d1a17"]], 7: [["4", "#1d1a17"]], 8: [["5", "#1d1a17"]] };
  names.forEach((nm, i) => {
    const x = 5 + i * W, on = F[i];
    el(k, "rect", { x, y: 10, width: W - 3, height: 120, rx: 6, fill: i < 4 ? "#e8efff" : i === 4 ? "#f3f0ff" : "#fff6e8", stroke: "#1d1a17", "stroke-width": 2.5 });
    el(k, "text", { x: x + (W - 3) / 2, y: 122, "text-anchor": "middle", "font-family": "Quicksand", "font-size": 18, "font-weight": 700, fill: "#1d1a17" }, nm);
    on.forEach(([num, col], j) => {
      const cx = x + (W - 3) / 2 + (on.length > 1 ? (j === 0 ? -9 : 9) : 0), r = on.length > 1 ? 9.5 : 13;
      el(k, "circle", { cx, cy: 90, r, fill: col });
      el(k, "text", { x: cx, y: 90 + (on.length > 1 ? 5 : 6), "text-anchor": "middle", "font-family": "Quicksand", "font-size": on.length > 1 ? 13 : 17, "font-weight": 700, fill: "#fff" }, num);
    });
  });
  [0, 1, 2, 4, 5, 7].forEach(i => el(k, "rect", { x: 5 + i * W + W - 14, y: 10, width: 24, height: 58, rx: 4, fill: "#1d1a17" }));
  el(k, "text", { x: 5 + 4 * W + (W - 3) / 2, y: 147, "text-anchor": "middle", "font-family": "Quicksand", "font-size": 15, "font-weight": 700, fill: "#c8102e" }, "Middle C");
})();'''
def sub(s, a, b, n=1):
    assert s.count(a) >= 1, a
    return s.replace(a, b, n)
os.makedirs(PDFS, exist_ok=True)
for t in TUNES:
    B = bars(t['bars'], t['pos']); beats = int(t['time'][0]) * 4 / int(t['time'][2])
    for i, b in enumerate(B):
        got = sum({'8': .5, 'q': 1, 'qd': 1.5, 'h': 2, 'hd': 3, 'w': 4}[n[1]] for n in b)
        assert got == (1 if t.get('pickup') and i == 0 else beats), (t['title'], i, got)
    s = T
    s = re.sub(r'<!--.*?-->', f"<!-- Top-100 weekly tune, {t['date']} 2027. Made by make_tunes.py; DRAFT for Andrew to check, not listed yet. -->", s, count=1, flags=re.S)
    s = s.replace('href="fonts.css"', 'href="../fonts.css"').replace('src="mascots.js"', 'src="../mascots.js"').replace('src="../video-pipeline/', 'src="../../video-pipeline/').replace('href="../print/"', 'href="../../print/"')
    s = sub(s, '<title>Auld Lang Syne – print and play</title>', f"<title>{t['title']} – print and play</title>")
    s = sub(s, '<h1>Auld Lang Syne</h1>', f"<h1 style=\"white-space:normal;font-size:66px\">{t['title']}</h1>")
    s = sub(s, 'Traditional Scottish tune<br>Words by Robert Burns, 1788<br>', t['credit'] + '<br>')
    s = sub(s, '<span>Traditional tune · this', '<span>Melody out of copyright · this')
    right = t['pos'] is RIGHT
    thumbs = t['pos'] == 'THUMBS'
    lesson = '<b>Right hand</b> Right thumb on Middle C' if right else ('<b>Both hands</b> Both thumbs on Middle C' if thumbs else '<b>Both hands</b> Left thumb on Middle C · right thumb on D')
    s = sub(s, '<b>Both hands</b> Left thumb on Middle C · right thumb on D', lesson)
    s = re.sub(r'<div class="look">.*?\n  </div>\n  <footer>', '<footer>', s, count=1, flags=re.S)
    s = sub(s, 'Left thumb on Middle C. Right thumb next door, on D.', 'Thumb on Middle C, one finger for each key up to G.' if right else ('Both thumbs sit on Middle C. The left hand plays the low notes, the right hand the high ones.' if thumbs else 'Left thumb on Middle C. Right thumb next door, on D.'))
    if thumbs:
        s = re.sub(r'\(function keys\(\) \{.*?\n\}\)\(\);', KEYS_THUMBS, s, count=1, flags=re.S)
    if right:
        s = sub(s, 'Top line: right hand, black numbers. Bottom line: left hand, blue numbers. Learn it slowly, one line at a time.', 'The numbers are your right-hand fingers. Learn it slowly, one line at a time.')
        s = sub(s, 'left = i < 5, col', 'left = false, col')
        s = sub(s, 'left ? "#e8efff" : "#fff6e8"', 'i >= 4 && i <= 8 ? "#fff6e8" : "#fff"')
        s = sub(s, '    el(k, "circle", { cx: x + (W - 3) / 2, cy: 90', '    if (i < 4 || i > 8) return;\n    el(k, "circle", { cx: x + (W - 3) / 2, cy: 90')
        s = sub(s, 'left ? 5 - i : i - 4', 'i - 3')
    # music: bars, time, systems, beams
    a, b = s.index('  const BARS = ['), s.index('  // children')
    s = s[:a] + '  const BARS = ' + json.dumps(B) + ';\n' + s[b:]
    froms, n = [], 0
    for c in t['lines']:
        c2 = c + (1 if t.get('pickup') and n == 0 and False else 0); froms.append([n, c2]); n += c2
    assert n == len(B), (t['title'], n, len(B))
    s = sub(s, '[[0, 5], [5, 4], [9, 4], [13, 4]]', json.dumps(froms))
    if len(froms) != 4: s = sub(s, 'SYSH = 222, W = 1040, H = 910, S = H / (30 + SYSH * 4)', f'SYSH = 250, W = 1040, H = {int(1040 * (30 + 250 * len(froms)) / 930)}, S = H / (30 + SYSH * {len(froms)})')
    s = sub(s, 'const weight = i => si === 0 && i === 0 ? 1.6 : 4;', 'const weight = i => ' + ('si === 0 && i === 0 ? 1.6 : 4;' if t.get('pickup') else '4;'))
    s = s.replace('addTimeSignature("4/4")', f'addTimeSignature("{t["time"]}")')
    s = sub(s, 'voices[0].draw(ctx, top_); voices[1].draw(ctx, low);',
        '''const beams = [];                                    // beam quavers inside one beat group
      hands.forEach(h => { const g = {}; h.notes.forEach(n => { if (n.spec && n.spec[1] === "8") (g[Math.floor(n.at / %s)] ||= []).push(n); });
        Object.values(g).forEach(x => { if (x.length > 1) beams.push(new VF.Beam(x, true)); }); });
      voices[0].draw(ctx, top_); voices[1].draw(ctx, low); beams.forEach(x => x.setContext(ctx).draw());''' % (1.5 if t['time'] == '6/8' else 1))
    s = sub(s, '"Slowly"', json.dumps(t['tempo']))
    # bar numbers (the template counts a pickup bar as 0), whole-bar rests, and rests that suit the time signature
    if not t.get('pickup'): s = sub(s, 'String(sys.from)', 'String(sys.from + 1)')
    s = sub(s, '&& beats === 4)', '&& beats === %g)' % beats)
    if t['time'] == '6/8':
        s = sub(s, 'const d = at % 2 === 0 && pos - at >= 2 ? "h" : at % 1 === 0 && pos - at >= 1 ? "q" : "8";', 'const d = at % 1.5 === 0 && pos - at >= 1.5 ? "qd" : at % 1.5 === 0 && pos - at >= 1 ? "q" : "8";')
        s = sub(s, 'const r_ = rest(d + "r");', 'const r_ = rest(d + "r"); if (d === "qd") Dot.buildAndAttach([r_], { all: true });')
    if t['time'] == '3/4': s = sub(s, 'at % 2 === 0 && pos - at >= 2 ? "h" : ', '')
    # daytime banner: blue sky, sun, green hills; no fireworks, stars or snow
    s = sub(s, '${burst(88, 52, 22, "#ffd25a")}${burst(150, 30, 16, "#ff8a80")}${burst(52, 88, 14, "#7ddba3")}', '<circle cx="70" cy="52" r="22" fill="#ffd25a"/><g fill="#fff"><ellipse cx="160" cy="46" rx="26" ry="10"/><ellipse cx="176" cy="38" rx="16" ry="10"/></g>')
    s = re.sub(r'\n    \$\{\[\[30,30\].*', '', s, count=1); s = re.sub(r'\n    <path d="M330,20 a13.*', '', s, count=1)
    s = re.sub(r'\n    \$\{\[\.\.\.Array\(30\)\].*', '', s, count=1); s = re.sub(r'\n    <path d="M232,40 l4,10.*', '', s, count=1)
    i, j = s.index('<g clip-path="url(#bc)">'), s.index('<svg x="232" y="40"')
    ban = s[i:j]
    for x, y in [('#1e2a5c', '#cdeeff'), ('#28356f', '#b5e3fb'), ('#3d3a86', '#a9dcae'), ('#ffffff', '#8fd19a'), ('#e6ecfb', '#6fbf7f')]: ban = ban.replace(x, y)
    s = s[:i] + ban + s[j:]
    s = sub(s, '"Both hands", "end"', ('"Right hand", "end"' if right else '"Both hands", "end"'))
    s = sub(s, 'const BEATS = { "8": .5, q: 1, qd: 1.5, h: 2, hd: 3, w: 4 };', 'const BEATS = { "8": .5, q: 1, qd: 1.5, h: 2, hd: 3, w: 4 };')
    p = os.path.join(here, t['file'] + '.html'); open(p, 'w').write(s)
    url = 'file://' + urllib.parse.quote(p)
    base = [CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=8000']
    subprocess.run(base + ['--no-pdf-header-footer', f"--print-to-pdf={PDFS}/{t['file']}.pdf", url], check=True, capture_output=True)
    subprocess.run(base + ['--hide-scrollbars', '--window-size=1256,1830', f"--screenshot={PDFS}/{t['file']}.png", url], check=True, capture_output=True)
    print(t['title'], 'ok')
