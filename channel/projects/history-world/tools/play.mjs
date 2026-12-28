// Plays a place to the end by following the same hand a child sees, silently, and takes a picture at each step.
// Splits the place into parts and plays them side by side in one browser, so a whole place takes well under a minute.
//   node play.mjs <slug> [--browser webkit|chromium] [--size 1024x768] [--shots folder] [--from 3] [--to 5] [--fast 6] [--wrong] [--every ms] [--parts 5]
// --wild: random taps and drags on anything, between the right moves, as a small child would. It must still be able to finish.
// --wrong: also makes mistakes (drops things in the wrong place first). Prints FAIL with the reason, or PASS. Writes sheet.jpg in the folder.
import { createRequire } from 'module'; import { homedir } from 'os'; import { mkdirSync, rmSync, readdirSync, readFileSync, createReadStream, existsSync, statSync } from 'fs'; import { createServer } from 'http'; import { execFileSync } from 'child_process'; import path from 'path'; import { fileURLToPath } from 'url';
const { webkit, chromium } = createRequire(homedir() + '/Projects/family-reel/package.json')('playwright');
const a = process.argv.slice(2), slug = a[0], opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..'), [w, h] = opt('size', '1024x768').split('x').map(Number), out = path.resolve(opt('shots', '/tmp/history-shots/' + slug)), from = +opt('from', 0), to = +opt('to', 99), fast = +opt('fast', 6), wrong = a.includes('--wrong'), wild = a.includes('--wild');
// Only two test browsers at a time on this Mac: wait for a free turn (a turn left behind by a crash expires after 3 minutes).
let turn = null; while (!turn) { for (const i of [1, 2]) { const d = '/tmp/history-turn-' + i; try { if (existsSync(d) && Date.now() - statSync(d).mtimeMs > 180000) rmSync(d, { recursive: true, force: true }); mkdirSync(d); turn = d; break; } catch (e) {} } if (!turn) await new Promise(k => setTimeout(k, 700)); }
process.on('exit', () => { try { rmSync(turn, { recursive: true, force: true }); } catch (e) {} }); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1));
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2', json: 'application/json', mp3: 'audio/mpeg', png: 'image/png', jpg: 'image/jpeg' };
const server = createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (existsSync(f) && statSync(f).isDirectory()) f += '/index.html'; if (!f.startsWith(root) || !existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'text/plain' }); createReadStream(f).pipe(r); }).listen(0);
await new Promise(k => server.on('listening', k)); const port = server.address().port;
const name = opt('browser', 'webkit'), browser = await (name === 'webkit' ? webkit.launch() : chromium.launch({ channel: 'chrome', args: ['--mute-audio'] }));
const faults = []; let moves = 0;
async function run(from, to) { let mine = 0;
const page = await browser.newPage({ viewport: { width: w, height: h } });
await page.addInitScript(() => { try { if (window.speechSynthesis) speechSynthesis.speak = () => {}; } catch (e) {} HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; });
page.on('pageerror', e => faults.push('script error: ' + e.message)); page.on('console', m => { if (m.type() === 'error') faults.push('console: ' + m.text().slice(0, 200)); }); page.on('response', r => { if (r.status() >= 400) faults.push(r.status() + ' ' + r.url()); });
await page.goto(`http://localhost:${port}/history/places/${slug}/?fast=${fast}&step=${from}`); await page.waitForFunction(() => window.HD && HD.stepCount, null, { timeout: 15000 }); let step = -1, quiet = Date.now(), shot = 0, done = false, start = Date.now(), lastWrong = -1;
const snap = async (tag) => page.screenshot({ path: `${out}/${String(from).padStart(2, '0')}-${String(shot++).padStart(3, '0')}-${tag}.jpg`, type: 'jpeg', quality: 70 });
let lastShot = 0; const every = +opt('every', 900);
while (Date.now() - quiet < 12000 && Date.now() - start < 50000) {
  const s = await page.evaluate(() => { const n = document.querySelector('.hd-next'), b = n && !n.hidden && n.getBoundingClientRect(); return { step: HD.stepNow, count: HD.stepCount, done: HD.done, soft: n && n.classList.contains('soft'), next: b ? [b.x + b.width / 2, b.y + b.height / 2] : null, move: HD.nextMove && HD.nextMove() }; }).catch(() => null);
  if (!s) { await page.waitForTimeout(100); continue; }
  if (s.done) { done = true; await snap('done'); break; } if (s.step > to) { done = true; break; }
  if (s.step !== step) { step = s.step; quiet = Date.now(); await page.waitForTimeout(500); await snap('step' + step); lastShot = Date.now(); }
  if (Date.now() - lastShot > every && shot < 90) { await snap('step' + step); lastShot = Date.now(); }
  if (wild) {
    const b = await page.evaluate(() => [...document.querySelectorAll('.hd-hot')].map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width * Math.random(), r.y + r.height * Math.random()]; })).catch(() => []);
    for (let i = 0; i < 2; i++) { const p = b.length && Math.random() < .8 ? b[Math.floor(Math.random() * b.length)] : [Math.random() * w, 90 + Math.random() * (h - 200)]; if (p[0] < 0 || p[1] < 80 || p[0] > w || p[1] > h - 100) continue; await page.mouse.move(...p); await page.mouse.down(); if (Math.random() < .5) await page.mouse.move(Math.random() * w, 90 + Math.random() * (h - 200), { steps: 4 }); await page.mouse.up(); if (Math.random() < .4) await page.mouse.dblclick(...p); }
    if (Math.random() < .3) await page.evaluate(() => document.querySelector('.hd-again').click()).catch(() => {}); // children love the say-it-again button
    if (Math.random() < .06) await page.evaluate(() => document.querySelector('#hd-mute').click()).catch(() => {});
    const n = await page.evaluate(() => HD.nextMove && HD.nextMove()).catch(() => null); s.move = n;
  }
  if (s.move) {
    const p = s.move.pts; quiet = Date.now(); moves++; mine++; const inside = p.every(([x, y]) => x >= 0 && y >= 0 && x <= w && y <= h); if (!inside) faults.push(`step ${step}: the move goes off the screen ${JSON.stringify(p)}`);
    if (s.move.kind === 'tap') await page.mouse.click(...p[0]);
    else if (s.move.kind === 'hold') { await page.mouse.move(...p[0]); await page.mouse.down(); await page.waitForTimeout(400); await page.mouse.up(); }
    else { const pts = wrong && s.move.kind === 'drag' && lastWrong !== mine - 1 ? (lastWrong = mine, [p[0], [w - p[1][0], p[1][1]]]) : p; await page.mouse.move(...pts[0]); await page.mouse.down(); for (let i = 1; i < pts.length; i++) await page.mouse.move(...pts[i], { steps: 7 }); await page.mouse.up(); }
    await page.waitForTimeout(70);
  } else if (s.next && !(s.soft && step === 2)) { quiet = Date.now(); if (shot < 90) await snap('step' + step + '-end'); await page.mouse.click(...s.next); await page.waitForTimeout(120); }
  else await page.waitForTimeout(80);
}
if (!done) { faults.push(`stuck at step ${step}`); await snap('stuck'); }
return await page.evaluate(() => { const L = HD.def.L, said = HD.said; return { total: Object.keys(L).filter(k => HD.COMMON[k] !== L[k]).length, chars: Object.keys(L).filter(k => HD.COMMON[k] !== L[k]).reduce((n, k) => n + L[k].length, 0), unsaid: Object.keys(L).filter(k => HD.COMMON[k] === undefined && said.indexOf(L[k]) < 0) }; }).finally(() => page.close());
}
const probe = await browser.newPage(); await probe.goto(`http://localhost:${port}/history/places/${slug}/?fast=1`); const n = await probe.waitForFunction(() => window.HD && HD.stepCount, null, { timeout: 15000 }).then(v => v.jsonValue()).catch(() => 0); await probe.close();
if (!n) { console.log('FAIL ' + slug + ': the page did not start'); await browser.close(); process.exit(1); }
const end = Math.min(to, n - 1), parts = Math.min(+opt('parts', 5), end - from + 1), cuts = [...Array(parts + 1).keys()].map(i => from + Math.round(i * (end - from + 1) / parts));
const got = await Promise.all(cuts.slice(0, -1).map((c, i) => run(c, i === parts - 1 ? to : cuts[i + 1] - 1).catch(e => { faults.push('the test itself broke: ' + e.message.slice(0, 160)); return null; })));
const lines = got.filter(Boolean)[0] || { total: 0, chars: 0, unsaid: [] }; lines.unsaid = lines.unsaid.filter(k => got.every(g => !g || g.unsaid.includes(k)));
await browser.close(); server.close();
const py = `import sys,glob\nfrom PIL import Image\nf=sorted(glob.glob(sys.argv[1]+'/*.jpg'))[:60]\nif f:\n  ims=[Image.open(x).convert('RGB') for x in f]\n  w=360;h=int(w*ims[0].height/ims[0].width);c=5;s=Image.new('RGB',(c*w,-(-len(ims)//c)*h),'white')\n  for i,m in enumerate(ims): s.paste(m.resize((w,h)),(i%c*w,i//c*h))\n  s.save(sys.argv[1]+'/sheet.jpg',quality=78)`;
try { execFileSync('python3', ['-c', py, out]); } catch (e) { console.log('no sheet: ' + String(e.message).slice(0, 90)); }
console.log(`${faults.length ? 'FAIL' : 'PASS'} ${slug} ${name} ${w}x${h}: ${moves} moves, ${lines.total} lines, ${lines.chars} characters to voice${from ? '' : ', never said: ' + (lines.unsaid.join(' ') || 'none')}`); [...new Set(faults)].forEach(f => console.log('  - ' + f)); process.exit(faults.length ? 1 : 0);
