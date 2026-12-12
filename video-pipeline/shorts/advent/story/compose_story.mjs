// node compose_story.mjs -> out/advent_day1_story.mp4 (1080x1920 Instagram story, about 12 s). Needs raw/footage.webm from record_day1.mjs.
// Story safe zones: no text in the top ~250 px or bottom ~250 px (Instagram's own bar and reply box). The link sticker is added in the app.
import { chromium } from '/Users/andrewlord/Projects/family-reel/node_modules/playwright/index.mjs';
import { spawnSync } from 'child_process';
import fs from 'fs';
const here = new URL('.', import.meta.url).pathname, repo = new URL('../../../../', import.meta.url).pathname;
const bgf = here + '../../out/_bg.png', out = here + 'out/advent_day1_story.mp4';
const jingle = '/Users/andrewlord/Library/Mobile Documents/iCloud~md~obsidian/Documents/Andrew Second Brain/Claude Projects/Kids learning/Music teaching/Videos and channel/intro outro.mp3';
// segments of the raw footage [start, end, speed]
const segs = [[0.8, 3.4, 1], [5.0, 7.4, 1], [10.2, 12.2, 1], [19.4, 22.4, 1.25], [22.4, 25.2, 1]];
const lens = segs.map(([a, z, s]) => (z - a) / s), body = lens.reduce((a, b) => a + b, 0), tail = 1.2, dur = body + tail;
const hooks = [[0, 2.6, 'Day 1 is <b>open!</b>'], [2.6, 5, 'Window 1 is <b>ready</b>'], [5, 9.2, 'Draw the <b>magic door</b>'], [9.2, dur, 'Come and <b>open it</b>']];
const html = `<!doctype html><meta charset=utf-8><style>
@font-face{font-family:F;src:url(data:font/woff2;base64,${fs.readFileSync(repo + 'music/fonts/fredoka-one.woff2').toString('base64')})}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1920px;background:transparent;font-family:F,sans-serif;color:#1f1b3a;position:relative}
#hook{position:absolute;left:40px;right:40px;top:270px;text-align:center;font-size:80px;line-height:1.14}#hook b{color:#e8590c}
#foot{position:absolute;left:0;right:0;top:1610px;text-align:center}
#foot .a{display:inline-block;background:#e8590c;color:#fff;font-size:46px;border-radius:50px;padding:14px 44px}
#foot .b{font-size:36px;opacity:.85;margin-top:14px}</style><div id=hook></div><div id=foot><div class=a>Free · every day until Christmas</div></div>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
const tmp = here + 'raw/'; const inputs = []; let chain = '';
// footage -> 638x1380, bottom 20px cropped (hides the "preview: day" label)
const parts = segs.map(([a, z, s], i) => `[0:v]trim=${a}:${z},setpts=(PTS-STARTPTS)/${s},crop=390:824:0:0,scale=560:1183:flags=lanczos[s${i}]`).join(';');
chain = parts + ';' + segs.map((_, i) => `[s${i}]`).join('') + `concat=n=${segs.length}:v=1,tpad=stop_mode=clone:stop_duration=${tail}[fg];[1:v][fg]overlay=260:390:shortest=1[v0]`;
let last = 'v0', n = 3;
for (const [a, z, t] of hooks) {
  await p.evaluate(h => { document.getElementById('hook').innerHTML = h; }, t);
  const f = `${tmp}hook${n}.png`; await p.screenshot({ path: f, omitBackground: true });
  inputs.push('-loop', 1, '-framerate', 30, '-t', dur, '-i', f);
  chain += `;[${last}][${n - 1}:v]overlay=0:0:enable='between(t,${a},${z})'[v${n}]`; last = 'v' + n; n++;
}
await p.evaluate(() => { document.getElementById('hook').innerHTML = ''; }); await p.screenshot({ path: tmp + 'foot.png', omitBackground: true });
inputs.push('-loop', 1, '-framerate', 30, '-t', dur, '-i', tmp + 'foot.png');
chain += `;[${last}][${n - 1}:v]overlay=0:0:enable='gte(t,${body})'[vf]`;
// inputs order: 0 footage, 1 bg, then hooks (2..), foot, then jingle
const args = ['-y', '-loglevel', 'error', '-i', tmp + 'footage.webm', '-loop', 1, '-framerate', 30, '-t', dur, '-i', bgf, ...inputs, '-i', jingle];
const ai = 2 + hooks.length + 1;
const r = spawnSync('ffmpeg', [...args, '-filter_complex', chain.replace(/\[(\d+):v\]overlay=0:0:enable/g, (m, d) => `[${+d}:v]overlay=0:0:enable`), '-map', '[vf]', '-map', `${ai}:a`,
  '-af', `volume=0.55,afade=t=in:d=0.5,afade=t=out:st=${(dur - 1).toFixed(2)}:d=1`, '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', 30, '-c:a', 'aac', '-b:a', '192k', '-t', dur.toFixed(2), out], { stdio: 'inherit' });
console.log(r.status === 0 ? `ok ${out} ${dur.toFixed(1)}s` : 'FAILED'); await b.close();
