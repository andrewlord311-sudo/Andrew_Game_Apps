#!/usr/bin/env python3
"""Render the sound clips for the Which Instrument? game (music/which_instrument.html) from the same real CC0 recordings
as the Sounds of Christmas video (VSCO 2 CE and VSCO 1, ~/Projects/instrument-sounds). Writes music/audio/instruments/*.mp3.
   ~/Projects/finances/.venv/bin/python3 make_instrument_sounds.py
Clips: two per instrument (stage 1 and 2), plus the Christmas band playing Jingle Bells, complete and with each instrument
missing (stage 3). The band follows make_xmas2.py: glockenspiel tune, sleigh bells on every beat, triangle every bar,
a bell tree sweep at the end."""
import pathlib, subprocess, numpy as np
SR = 44100
HOME = pathlib.Path.home()
VSCO = HOME / 'Projects/instrument-sounds/VSCO-2-CE/Percussion'
BELLTREE = HOME / 'Projects/instrument-sounds/VSCO-2-CE/VSCO 1 Percussion/varMetal/various/bell_tree_scrape2.wav'
BELLTREE_SLOW = HOME / 'Projects/instrument-sounds/derived/bell_tree_scrape2_half_speed.wav'
OUT = pathlib.Path(__file__).resolve().parents[2] / 'music' / 'audio' / 'instruments'

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    w = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    return w / (np.abs(w).max() + 1e-9)
_c = {}
def wav(p):
    if p not in _c: _c[p] = load(p)
    return _c[p]
def trimmed(w, dur, vol, fout=0.4):
    w = w[:int(dur * SR)].copy(); n = len(w); f = min(int(fout * SR), n); w[n - f:] *= np.linspace(1, 0, f); return w * vol
def shifted(w, semis):
    if not semis: return w
    r = 2 ** (semis / 12); return np.interp(np.arange(0, len(w) - 1, r), np.arange(len(w)), w).astype(np.float32)
SEMI = {'c': 0, 'd': 2, 'e': 4, 'f': 5, 'g': 7, 'a': 9, 'b': 11}
GLOCK = {67: 'G4', 72: 'C5', 79: 'G5', 84: 'C6', 91: 'G6', 96: 'C7'}
def glock(note, dur=1.6, vol=0.5):       # written c4..g4 sounds an octave up, as in the video
    midi = (int(note[1]) + 1) * 12 + SEMI[note[0]] + 12; base = min(GLOCK, key=lambda k: (abs(k - midi), k))
    return trimmed(shifted(wav(VSCO / f'Glock/glock_medium_{GLOCK[base]}.wav'), midi - base), dur, vol * 0.9, 0.5)
def sleigh(i, vol=0.8): return trimmed(wav(VSCO / f'Sleighbells_Hit_v1_rr{i % 2 + 1}_Mid.wav'), 1.2, vol * 1.5)
def triangle(dur=4.0, vol=0.8): return trimmed(wav(VSCO / 'Triangle3-Hit_v1_rr1_Sum.wav'), dur, vol, 1.0)
def trimute(vol=0.8): return trimmed(wav(VSCO / 'Triangle3-HitM_v1_rr1_Sum.wav'), 1.5, vol)
def belltree(slow=False, dur=3.6, vol=0.8): return trimmed(wav(BELLTREE_SLOW if slow else BELLTREE), dur, vol, 0.8)

def mix(parts, length):
    buf = np.zeros(int(length * SR) + SR, np.float32)
    for at, sig in parts:
        i = int(at * SR); buf[i:i + len(sig)] += sig[:len(buf) - i]
    buf = buf[:int(length * SR)]; n = int(0.3 * SR); buf[-n:] *= np.linspace(1, 0, n)
    return buf / max(np.abs(buf).max(), 1e-9) * 0.89
# every clip is set to the same loudness (EBU R128), not the same peak: the triangle's ring and the sleigh bells' short
# shakes have sharp peaks, so peak-normalising left them much quieter than the rest (Andrew, 9 Dec: "too quiet").
# They get a further lift, and a limiter catches the peaks.
LOUD = {'sleigh': -12.5, 'triangle': -12.5}
def loudness(path):
    out = subprocess.run(['ffmpeg', '-nostats', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float([l for l in out.splitlines() if l.strip().startswith('I:')][-1].split()[1])
def save(name, buf):
    OUT.mkdir(parents=True, exist_ok=True); tmp = OUT / f'_{name}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', str(tmp)], input=buf.astype(np.float32).tobytes(), check=True)
    kind = name.split('_')[0]; target = LOUD.get(kind, -14.5)
    comp = 'acompressor=threshold=0.08:ratio=4:attack=3:release=250:makeup=1,' if kind in LOUD else ''   # lift the ring, not the strike
    gain = 0.0
    for _ in range(4):                      # the limiter eats some of the gain: nudge until within 0.3 dB
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', f'{comp}volume={gain:.2f}dB,alimiter=limit=0.94:attack=1:release=60:level=false',
                        '-ar', str(SR), '-b:a', '96k', str(OUT / f'{name}.mp3')], check=True)
        miss = target - loudness(OUT / f'{name}.mp3')
        if abs(miss) < 0.3: break
        gain += miss
    tmp.unlink(); print(f'{name}.mp3  {len(buf) / SR:.1f}s  {loudness(OUT / f"{name}.mp3"):.1f} LUFS')

BEAT = 0.62
L1 = [('e4', 1), ('e4', 1), ('e4', 2), ('e4', 1), ('e4', 1), ('e4', 2), ('e4', 1), ('g4', 1), ('c4', 1), ('d4', 1), ('e4', 4)]
L4 = [('f4', 1), ('f4', 1), ('f4', 1), ('f4', 1), ('f4', 1), ('e4', 1), ('e4', 1), ('e4', 1), ('g4', 1), ('g4', 1), ('f4', 1), ('d4', 1), ('c4', 4)]

# ---- one instrument at a time (two clips each, so the rounds vary) ----
save('sleigh_1', mix([(0.15 + i * 0.55, sleigh(i)) for i in range(6)], 4.0))
save('sleigh_2', mix([(0.15 + o, sleigh(i)) for i, o in enumerate([0, 0.15, 0.3, 0.9, 1.05, 1.2, 1.8, 2.4])], 4.0))
save('triangle_1', mix([(0.15, triangle(4.0))], 4.2))
save('triangle_2', mix([(0.15, trimute()), (0.75, trimute()), (1.35, triangle(3.0))], 4.4))
save('belltree_1', mix([(0.15, belltree())], 3.8))
save('belltree_2', mix([(0.15, belltree(slow=True, dur=4.2))], 4.4))
t, parts = 0.15, []
for n, b in L1: parts.append((t, glock(n, b * 0.42 + 0.6))); t += b * 0.42     # the first line of Jingle Bells, a little quicker
save('glock_1', mix(parts, t + 0.8))
save('glock_2', mix([(0.15 + i * 0.45, glock(n, 1.4)) for i, n in enumerate(['c4', 'd4', 'e4', 'f4', 'g4'])] +
                    [(0.15 + 5 * 0.45 + 0.3, glock('c4', 1.6))], 4.4))

# ---- the Christmas band: Jingle Bells line 1; every version has the same length ----
def band(without=None):
    parts, t, beat_no = [], 0.15, 0
    for i in range(4):                                   # count-in on the sleigh bells (kept even without them, softly, on the triangle)
        parts.append((t, sleigh(i, 0.6) if without != 'sleigh' else trimute(0.4))); t += BEAT
    for line in (L1,):                                   # one line: short enough for a quick round
        for ix, (n, b) in enumerate(line):
            last = ix == len(line) - 1
            if without != 'glock': parts.append((t, glock(n, b * BEAT + 0.6, 0.55)))
            for k in range(b):
                tb = t + k * BEAT
                if without != 'sleigh' and not (last and k > 0): parts.append((tb, sleigh(beat_no + k, 0.65)))
                if without != 'triangle' and (beat_no + k) % 4 == 0: parts.append((tb, triangle(1.2, 0.6)))
            if last and without != 'belltree': parts.append((t + 0.15, belltree(dur=3.2, vol=0.6)))
            beat_no += b; t += b * BEAT
    return mix(parts, t + 2.2)
save('band_all', band())
for inst in ('sleigh', 'triangle', 'belltree', 'glock'): save(f'band_no_{inst}', band(inst))
