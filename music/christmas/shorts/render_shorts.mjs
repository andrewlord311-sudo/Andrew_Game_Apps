// node render_shorts.mjs [carolId ...]  -> out/ntc_dayNN_<id>.mp4  (1080x1920, 30 fps; needs the local server: python3 -m http.server 8767 from the repo root)
// The 12 Days of Christmas "Name that carol in 5 seconds" Shorts. Each page frame is a pure function of time (renderAt), so sound and picture cannot drift.
import { chromium } from '/Users/andrewlord/Projects/family-reel/node_modules/playwright/index.mjs';
import { spawn, spawnSync } from 'child_process';
import fs from 'fs';
const here = new URL('.', import.meta.url).pathname;
const DAYS = { jingle: 1, deck: 2, silent: 3, wish: 5, joy: 6, hark: 8, wenceslas: 9, twelve: 11 };   // days 4, 7, 10 and 12 are clips from the Jingle Bells special
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DAYS);
fs.mkdirSync(here + 'out', { recursive: true });
const PY = '/Users/andrewlord/Projects/finances/.venv/bin/python3';
const b = await chromium.launch();
for (const id of want) {
  const day = DAYS[id], name = `ntc_day${String(day).padStart(2, '0')}_${id}`;
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('page error', e.message));
  await p.goto(`http://localhost:8767/music/christmas/shorts/name_that_carol.html?carol=${id}&day=${day}`);
  await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
  await p.evaluate(() => document.fonts.ready);
  const plan = await p.evaluate(() => window.PLAN);
  fs.writeFileSync(`${here}out/${name}.json`, JSON.stringify(plan));
  const mx = spawnSync(PY, [here + 'mix_short.py', `${here}out/${name}.json`, `${here}out/${name}.wav`], { stdio: 'inherit' });
  if (mx.status) throw new Error('mix failed');
  const out = `${here}out/${name}.mp4`;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-i', `${here}out/${name}.wav`,
    '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11,pan=stereo|c0=c0|c1=c0,aresample=44100', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', out]);
  ff.stderr.on('data', d => process.stderr.write(d));
  const n = Math.round(plan.duration * 30);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.renderAt(t), i / 30);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92, timeout: 120000 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await p.close();
  console.log('wrote', out, plan.duration + 's');
}
await b.close();
