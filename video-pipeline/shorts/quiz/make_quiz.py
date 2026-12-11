#!/usr/bin/env python3
"""Build the quiz Shorts: voice lines (ElevenLabs, cached), timeline json and mixed audio.
   python3 make_quiz.py [q22 q23 q24]    -> out/<id>.timeline.json + out/<id>.wav   (then: node render_quiz.mjs <id>)"""
import json, sys, subprocess, pathlib, math
import numpy as np
HERE = pathlib.Path(__file__).parent
V2 = HERE.parent.parent / 'v2'
sys.path.insert(0, str(V2))
import gen_audio
SR = 44100
QUIZ = {
 'q22': dict(game='g22', gameName='Note Ladder', who=['barnaby', 'melody', 'barnaby', 'melody'],
   hook='Quick quiz! Which line does the curly clef curl round?', reveal='Line two! It is G!',
   explain='The curl of the treble clef goes round G.', nudge='Play the free game, and find G!'),
 'q23': dict(game='g23', gameName='Sound or Shh?', who=['melody', 'barnaby', 'melody', 'barnaby'],
   hook='Quick quiz! Is this bar full? Watch out for the sneaky squiggle!', reveal='Yes! It is full!',
   explain='The rest is a quiet beat… but we still count it.', nudge='Play the free game, and keep the beat!'),
 'q24': dict(game='g24', gameName='Note Ladder', who=['barnaby', 'melody', 'barnaby', 'melody'],
   hook='Quick quiz! How many Cs are on a whole piano?', reveal='Eight!',
   explain='Every C sounds the same… just higher or lower.', nudge='Play the free game, and climb the ladder!'),
}
def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
def env(n, a, r):
    e = np.ones(n, dtype=np.float32); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[-nr:] = np.minimum(e[-nr:], np.linspace(1, 0, nr))
    return e
def tone(f, dur, vol):
    n = int(dur * SR); x = np.arange(n) / SR
    return (np.sin(2 * math.pi * f * x) * np.exp(-x * 5) * env(n, 0.003, 0.05) * vol).astype(np.float32)
def tick(): n = int(0.09 * SR); x = np.arange(n) / SR; return (np.sin(2 * math.pi * 1250 * x) * env(n, 0.001, 0.03) * 0.3).astype(np.float32)
_P = {}
def piano(midi, dur=1.4, vol=0.55):
    if midi not in _P:
        p = V2 / 'audio' / 'piano' / f'{midi}.wav'
        if p.exists(): w = load(p)
        else:
            base = midi + 12 if midi < 36 else midi - 12; sw = load(V2 / 'audio' / 'piano' / f'{base}.wav'); f = 0.5 if midi < 36 else 2.0
            w = np.interp(np.arange(int(len(sw) / f)) * f, np.arange(len(sw)), sw).astype(np.float32)
        _P[midi] = w / (np.abs(w).max() + 1e-9)
    w = _P[midi][:int(dur * SR)].copy(); n = len(w); fade = min(int(0.4 * SR), n); w[n - fade:] *= np.linspace(1, 0, fade); return (w * vol).astype(np.float32)
def put(buf, t, w):
    i = int(t * SR); j = min(len(buf), i + len(w)); buf[i:j] += w[:j - i]
def dur(path): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(path)], capture_output=True, text=True).stdout)

for qid in (sys.argv[1:] or QUIZ):
    q = QUIZ[qid]; names = ['hook', 'reveal', 'explain', 'nudge']; files = {}; spent = 0
    for who, nm in zip(q['who'], names):
        f = HERE / 'audio' / qid / f'{nm}.mp3'; spent += gen_audio.gen(who, q[nm], f); files[nm] = f
    d = {nm: dur(files[nm]) for nm in names}
    T = {}; T['hook'] = (0.4, 0.4 + d['hook']); th = T['hook'][1] + 0.5; T['think'] = th
    T['count'] = [th, th + 1.1, th + 2.2]; rv = th + 3.4; T['reveal'] = (rv, rv + d['reveal'])
    cs = []
    if qid == 'q24':
        cs = [T['reveal'][1] + 0.5 + i * 0.5 for i in range(8)]; ex = cs[-1] + 1.2
    else: ex = T['reveal'][1] + 0.6
    T['explain'] = (ex, ex + d['explain']); T['nudge'] = (T['explain'][1] + 0.5, T['explain'][1] + 0.5 + d['nudge']); T['cs'] = cs
    T['end'] = T['nudge'][1] + 1.6; T['who'] = dict(zip(names, q['who'])); T['game'] = q['game']; T['gameName'] = q['gameName']
    buf = np.zeros(int((T['end'] + 0.5) * SR), dtype=np.float32)
    for nm in names: put(buf, T[nm][0] if nm != 'explain' else T['explain'][0], load(files[nm]) * 1.0)
    for t in T['count']: put(buf, t, tick())
    for i, f in enumerate([1046, 1318, 1568, 2093]): put(buf, rv - 0.05 + i * 0.06, tone(f, 0.5, 0.12))
    for i, t in enumerate(cs): put(buf, t, piano(24 + 12 * i, 1.0, 0.5))   # C1 (midi 24) up to C8 (midi 108)
    buf /= max(1.0, np.abs(buf).max() / 0.9)
    import wave
    w = wave.open(str(HERE / 'out' / f'{qid}.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf * 32767).astype(np.int16).tobytes()); w.close()
    json.dump(T, open(HERE / 'out' / f'{qid}.timeline.json', 'w'), indent=1)
    print(qid, 'credits', spent, 'duration', round(T['end'], 1))
