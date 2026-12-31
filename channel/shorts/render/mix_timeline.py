#!/usr/bin/env python3
"""Sound for a Short from its timeline (events: t, m midi, d seconds): the site's own piano recordings (music/christmas/piano/<midi>.mp3)."""
import json, sys, subprocess, wave, pathlib
import numpy as np
SR = 48000
PIANO = pathlib.Path(__file__).resolve().parents[3] / 'music' / 'christmas' / 'piano'
tl = json.load(open(sys.argv[1])); out = sys.argv[2]
mix = np.zeros(int((tl['duration'] + 3) * SR), dtype=np.float32)
cache = {}
def load(m):
    if m not in cache:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(PIANO / f'{m}.mp3'), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        w = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768; cache[m] = w / (np.abs(w).max() + 1e-9)
    return cache[m]
for e in tl['events']:
    w = load(e['m']); keep = min(e['d'] + 0.6, 3.2); n = min(len(w), int(keep * SR)); s = w[:n].copy()
    fade = int(min(0.6, keep * .5) * SR); s[-fade:] *= np.linspace(1, 0, fade) ** 2
    i = int(e['t'] * SR); mix[i:i + n] += s * 0.55
mix = mix[:int(tl['duration'] * SR)]
# fade the tail under the end card
fe = int(tl['end'] * SR); mix[fe:] *= np.linspace(1, 0, len(mix) - fe)
peak = np.abs(mix).max(); mix = mix / peak * 0.85
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('mixed', out, f"{tl['duration']:.1f}s")
