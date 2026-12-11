// node render_quiz.mjs q22   -> out/q22.mp4 (1080x1920, 30 fps). Needs: python3 -m http.server 8767 from ~/Projects/Andrew_Game_Apps
import { chromium } from '/Users/andrewlord/Projects/family-reel/node_modules/playwright/index.mjs';
import { spawn } from 'child_process';
const id = process.argv[2], dir = new URL('.', import.meta.url).pathname, FPS = 30;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.goto(`http://localhost:8767/video-pipeline/shorts/quiz/quiz_short.html?q=${id}`); await p.waitForFunction('window.READY===true');
const dur = await p.evaluate('window.DURATION'); const still = process.argv[3];
if (still) { await p.evaluate(t => window.renderAt(t), +still); await p.screenshot({ path: `${dir}out/${id}_still_${still}.png` }); await b.close(); process.exit(0); }
const out = `${dir}out/${id}.mp4`;
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', `${dir}out/${id}.wav`,
  '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100,pan=stereo|c0=c0|c1=c0', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', out]);
ff.stderr.on('data', d => process.stderr.write(d));
const n = Math.round(dur * FPS);
for (let i = 0; i < n; i++) { await p.evaluate(t => window.renderAt(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('wrote', out);
