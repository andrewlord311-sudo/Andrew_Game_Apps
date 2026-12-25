// Renders the Jasmine Flower Short (6 Feb 2027); no voice (1080x1920) from stage.html. Serve the repo root on :8769 first.  node render.mjs [name ...]
import { chromium } from '/Users/andrewlord/Projects/family-reel/node_modules/playwright/index.mjs';
import { spawn, execFileSync } from 'child_process';
import fs from 'fs';
import { shorts } from './jasmine.mjs';
const OUT = process.env.HOME + '/Movies/Music Nuggets/Shorts for review', BASE = 'http://localhost:8769', FPS = 30;
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '/video-pipeline/shorts/stage.html', { waitUntil: 'networkidle' });
await p.evaluate(async () => { await document.fonts.load('20px "Fredoka One"'); await document.fonts.load('700 20px Quicksand'); });
const want = process.argv.slice(2);
for (const [name, scenes] of Object.entries(shorts)) {
  if (want.length && !want.includes(name)) continue;
  const total = scenes.reduce((a, s) => a + s.dur, 0), wav = `/private/tmp/claude-502/s/518411894758/scratchpad/${name}.wav`, mp4 = `${OUT}/${name}.mp4`;
  await p.evaluate(s => window.load(s), scenes);
  fs.writeFileSync(wav, Buffer.from(await p.evaluate(() => window.audio()), 'base64'));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', wav,
    '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-af', `afade=t=out:st=${total - 1.2}:d=1.2`, '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  let last = null, img = null;
  for (let f = 0; f < Math.round(total * FPS); f++) {
    const h = await p.evaluate(t => window.html(t), f / FPS);
    if (h !== last) { await p.evaluate(x => window.show(x), h); img = await p.screenshot({ type: 'jpeg', quality: 92 }); last = h; }
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise((res, rej) => ff.on('close', c => c ? rej(c) : res()));
  console.log(name, total.toFixed(1) + 's', (fs.statSync(mp4).size / 1e6).toFixed(1) + 'MB');
}
console.log('errors', errs); await b.close();
