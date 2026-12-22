#!/usr/bin/env python3
"""Voice a list of words for the maths kit in one go, then cut it into clips (manager only).
   voice_batch.py <batch.json> [--send]
A batch is {"name": "numbers", "groups": [[["six","Six."], ["seven","Seven."]], ...]}: clip id, words.
Each group is one request, so the words keep an even tone. The whole take is kept in ~/Movies/Maths pilot/voice takes,
so cutting again is free. Without --send it only counts characters. Never prints the key."""
import base64, json, os, subprocess, sys, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parents[4]; HERE = Path(__file__).resolve().parents[1]
OUT = ROOT / 'maths/kit/voice'; TAKES = Path.home() / 'Movies/Maths pilot/voice takes'
batch = json.load(open(sys.argv[1])); send = '--send' in sys.argv
text = [' '.join(w for _, w in g) for g in batch['groups']]
todo = [i for i in range(len(text)) if not (TAKES / f"{batch['name']}-{i}.json").exists()]
n = sum(len(text[i]) for i in todo); print(f"{n} characters to send in {len(todo)} requests")
if not send: sys.exit()
if n and subprocess.run([sys.executable, str(Path.home() / 'Projects/vault-tools/agent-team/team.py'), str(HERE), 'voice', str(n), batch['name']]).returncode: sys.exit('stopped by the cap')
env = dict(l.strip().split('=', 1) for l in open(ROOT / '.env') if '=' in l and not l.startswith('#'))
env = {k: v.strip(' "\'') for k, v in env.items()}
TAKES.mkdir(parents=True, exist_ok=True); OUT.mkdir(parents=True, exist_ok=True)
for i in todo:
    body = json.dumps({"text": text[i], "model_id": "eleven_multilingual_v2",
        "voice_settings": {"stability": 0.6, "similarity_boost": 0.75, "style": 0.2, "speed": 0.92}}).encode()
    r = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{env['ELEVENLABS_MELODY_VOICE_ID']}/with-timestamps?output_format=mp3_44100_128",
        body, {"xi-api-key": env['ELEVENLABS_API_KEY'], "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(r, timeout=120))
    (TAKES / f"{batch['name']}-{i}.mp3").write_bytes(base64.b64decode(d['audio_base64']))
    json.dump({"text": text[i], "alignment": d['alignment']}, open(TAKES / f"{batch['name']}-{i}.json", 'w'))
for i, g in enumerate(batch['groups']):
    a = json.load(open(TAKES / f"{batch['name']}-{i}.json"))['alignment']; pos = 0
    st, en = a['character_start_times_seconds'], a['character_end_times_seconds']
    for id_, w in g:
        letters = len(w.rstrip('.!?…'))
        s = max(0, st[pos] - .06); nxt = pos + len(w) + 1
        e = min(en[pos + letters - 1] + .25, (st[nxt] - .06) if nxt < len(st) else 1e9)
        # trim the silence at both ends, soften the edges
        f = f"atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,afade=t=in:d=0.03,areverse,afade=t=in:d=0.005,loudnorm=I=-17:TP=-1.5,aresample=44100"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(TAKES / f"{batch['name']}-{i}.mp3"), '-af', f, '-ac', '1', '-b:a', '96k', str(OUT / f'{id_}.mp3')], check=True)
        pos += len(w) + 1
print('cut', sum(map(len, batch['groups'])), 'clips')
