#!/usr/bin/env python3
"""Join finished Nuggets into longer videos (26 Dec 2026). The welcome is kept on the first Nugget only and the
"Now it's your turn" game plug / subscribe / goodbye on the last only; a short title card starts each later Nugget.
  python3 make_compilations.py [A B C]     -> ~/Movies/Music Nuggets/Nuggets compilations/ (video + chapters .txt)"""
import json, re, subprocess, sys, pathlib, os, base64
HOME = pathlib.Path.home(); SRC = HOME / 'Movies/Music Nuggets/Nuggets videos'; OUT = HOME / 'Movies/Music Nuggets/Nuggets compilations'
HERE = pathlib.Path(__file__).resolve().parent; WORK = HERE / 'work'; WORK.mkdir(exist_ok=True); OUT.mkdir(exist_ok=True)
WHISPER = '/opt/homebrew/bin/whisper-cli'; MODEL = HOME / 'Projects/voice-journal/models/ggml-small.en.bin'
SETS = {'A': (range(1, 7), 'Music for Kids 1 - First steps (Nuggets 1-6)'),
        'B': (range(7, 14), 'Music for Kids 2 - Finding notes and counting (Nuggets 7-13)'),
        'C': (range(14, 21), 'Music for Kids 3 - Playing and listening (Nuggets 14-20)')}
FIX = {'Left Right Higher Lower': 'Left, Right, Higher, Lower', 'Higher Lower or Same': 'Higher, Lower or Same', 'Black-Key Groups': 'Black-Key Groups', 'Next-Door Notes': 'Next-Door Notes'}
def run(*a): return subprocess.run(a, capture_output=True, text=True, check=True)
def src(n): return next(SRC.glob(f'{n:02d} *.mp4'))
def title(n): t = src(n).stem[3:]; return FIX.get(t, t)
def cuts(n):
    f = src(n); wav = WORK / f'{n:02d}.wav'; js = WORK / f'{n:02d}.json'
    if not js.exists():
        run('ffmpeg', '-v', 'error', '-y', '-i', str(f), '-ar', '16000', '-ac', '1', str(wav))
        run(WHISPER, '-m', str(MODEL), '-f', str(wav), '-oj', '-of', str(WORK / f'{n:02d}'), '-np')
    seg = [(s['offsets']['from'] / 1000, s['text'].lower()) for s in json.load(open(js))['transcription']]
    start = next(t for t, x in seg if t >= 3 and 'welcome' not in x)
    end = [t for t, x in seg if re.search(r"now it'?s your turn", x)][-1]
    err = subprocess.run(['ffmpeg', '-i', str(f), '-af', 'silencedetect=noise=-38dB:d=0.25', '-vn', '-f', 'null', '-'], capture_output=True, text=True).stderr
    sil = list(zip(map(float, re.findall(r'silence_start: ([\d.]+)', err)), map(float, re.findall(r'silence_end: ([\d.]+)', err))))
    def snap(t):
        near = [(abs((a + b) / 2 - t), a, b) for a, b in sil if a - 1.2 <= t <= b + 1.2]
        if not near: return t, False
        _, a, b = min(near); return (b - 0.2 if b - a > 0.4 else (a + b) / 2), True
    s, ok1 = snap(start); e, ok2 = snap(end)
    dur = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)).stdout)
    return s, e, dur, ok1, ok2
def cards(ns):
    js = f"""
import {{ chromium }} from '{HOME}/Projects/family-reel/node_modules/playwright/index.mjs';
import fs from 'fs';
const A='{HERE.parent}/assets/', f=n=>fs.readFileSync(A+n+'.b64','utf8').trim(), mascots=fs.readFileSync('{HERE.parent.parent}/music/mascots.js','utf8');
const b=await chromium.launch({{channel:'chrome'}}); const p=await b.newPage({{viewport:{{width:1280,height:720}}}});
for (const [n,t] of {json.dumps([[n, title(n)] for n in ns])}) {{
 await p.setContent(`<style>@font-face{{font-family:F;src:url(data:font/woff2;base64,${{f('fredoka-one')}})}}body{{margin:0;width:1280px;height:720px;background:radial-gradient(circle at 50% 38%,#fef3c7 0%,#bae6fd 100%);font-family:F;color:#241f3d;text-align:center;overflow:hidden}}
 .n{{display:inline-block;margin-top:150px;background:#ea580c;color:#fff;border-radius:99px;padding:8px 34px;font-size:36px}} .t{{font-size:${{t.length>20?80:100}}px;margin:40px 40px 0}} .m{{position:absolute;bottom:40px;width:200px}} .m svg{{width:100%}}</style>
 <div class=n>Nugget ${{n}}</div><div class=t>${{t}}</div><div class=m id=a style="left:90px"></div><div class=m id=b style="right:90px"></div>`);
 await p.addScriptTag({{content:mascots}}); await p.evaluate(()=>{{a.innerHTML=MASCOTS.melody({{pose:'wave'}});b.innerHTML=MASCOTS.barnaby({{pose:'waveL'}})}}); await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({{path:'{WORK}/card'+n+'.png'}});
}} await b.close();"""
    (WORK / 'cards.mjs').write_text(js); run('node', str(WORK / 'cards.mjs'))
ENC = ['-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-ac', '2', '-video_track_timescale', '15360']
VF = 'scale=1280:720,setsar=1'
for key in (sys.argv[1:] or SETS):
    ns, name = SETS[key]; ns = list(ns); cards(ns[1:]); parts = []; chapters = []; t = 0.0
    for i, n in enumerate(ns):
        s, e, dur, ok1, ok2 = cuts(n); a = 0 if i == 0 else s; b = dur if i == len(ns) - 1 else e; L = b - a
        print(f'{key} Nugget {n}: keep {a:.1f}-{b:.1f} of {dur:.0f}s' + ('' if ok1 and ok2 else '  CHECK: no quiet gap at a cut'))
        chapters.append(f"{int(t) // 60}:{int(t) % 60:02d} {'Welcome and ' if i == 0 else ''}{title(n)}")
        if i:
            c = WORK / f'{key}_{n:02d}c.mp4'
            run('ffmpeg', '-v', 'error', '-y', '-loop', '1', '-t', '2', '-i', str(WORK / f'card{n}.png'), '-f', 'lavfi', '-t', '2', '-i', 'anullsrc=r=44100:cl=stereo', '-vf', VF + ',fade=in:0:8,fade=out:52:8', *ENC, str(c)); parts.append(c); t += 2
        p = WORK / f'{key}_{n:02d}.mp4'
        vf = VF + (f',fade=in:st=0:d=0.25' if i else '') + (f',fade=out:st={L - 0.25:.3f}:d=0.25' if i < len(ns) - 1 else '')
        run('ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', str(src(n)), '-t', f'{L:.3f}', '-vf', vf, '-af', f'afade=in:st=0:d=0.08,afade=out:st={L - 0.12:.3f}:d=0.12', *ENC, str(p)); parts.append(p); t += L
    lst = WORK / f'{key}.txt'; lst.write_text(''.join(f"file '{p}'\n" for p in parts))
    out = OUT / f'{name}.mp4'
    run('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', '-movflags', '+faststart', str(out))
    (OUT / f'{name} - chapters.txt').write_text('\n'.join(chapters) + '\n')
    d = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out)).stdout)
    print(f'{out.name}: {int(d) // 60}:{int(d) % 60:02d}')
