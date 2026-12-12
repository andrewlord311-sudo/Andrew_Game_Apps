#!/usr/bin/env python3
"""Mix the sound for one Name That Carol Short from its plan (written by render_shorts.mjs).
   ~/Projects/finances/.venv/bin/python3 mix_short.py plan.json out.wav
Piano notes are the same recordings as the videos (video-pipeline/v2/audio/piano/<midi>.wav); ticks and the sparkle are synthesised."""
import json, sys, math, subprocess, wave, pathlib
import numpy as np
SR = 44100
PIANO = pathlib.Path(__file__).resolve().parents[3] / 'video-pipeline' / 'v2' / 'audio' / 'piano'
plan = json.load(open(sys.argv[1])); out = sys.argv[2]
mix = np.zeros(int((plan['duration'] + 1) * SR), dtype=np.float32)
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
def put(sig, t, g=1.0):
    i = int(t * SR); n = min(len(sig), len(mix) - i)
    if n > 0: mix[i:i + n] += sig[:n] * g
def env(n, a, d): x = np.arange(n) / SR; return np.minimum(x / a, 1) * np.exp(-x / d)
def tick(vol=0.35): n = int(0.08 * SR); x = np.arange(n) / SR; return (np.sin(2 * math.pi * 1250 * x) * env(n, 0.001, 0.02) * vol).astype(np.float32)
def tone(f, dur, vol):
    n = int(dur * SR); x = np.arange(n) / SR
    return ((np.sin(2 * math.pi * f * x) + 0.4 * np.sin(4 * math.pi * f * x)) * env(n, 0.01, 0.35) * vol).astype(np.float32)
cache = {}
for s in plan['sounds']:
    if s['kind'] == 'piano':
        m = s['midi']
        if m not in cache: w = load(PIANO / f'{m}.wav'); cache[m] = w / (np.abs(w).max() + 1e-9)
        d = s['dur']; w = cache[m][:int((d + 0.5) * SR)].copy(); n = len(w)
        hold = int(min(n, d * SR)); fade = n - hold
        if fade > 0: w[hold:] *= np.linspace(1, 0, fade)
        put(w, s['t'], 0.5)
    elif s['kind'] == 'tick': put(tick(), s['t'])
    elif s['kind'] == 'sparkle':
        for i, f in enumerate([1046, 1318, 1568, 2093]): put(tone(f, 0.5, 0.11), s['t'] + i * 0.07)
mix = mix[:int(plan['duration'] * SR)]
peak = np.abs(mix).max(); mix = mix / peak * 0.89 if peak > 0.89 else mix
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('mixed', out, f"{plan['duration']:.1f}s")
