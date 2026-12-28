// Plays places and games to the end by following the hand a child sees. Silent. Every step runs in its own tab, a few at a time, so it takes well under a minute.
//   node play.mjs <id id ..|all> [--browser webkit|chromium] [--size 1024x768] [--shots folder] [--wrong] [--wild] [--tabs 5] [--fast 6]
// --wrong: drops things in the wrong place first, and taps wrong answers. --wild: random taps in between. Prints PASS or FAIL for each, and makes <shots>/<id>.jpg
import { open, serve } from './lib.mjs'; import { mkdirSync, rmSync } from 'fs'; import { execFileSync } from 'child_process';
const a = process.argv.slice(2), opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; }, has = n => a.includes('--' + n), ids = []; for (const x of a) { if (x.startsWith('--')) break; ids.push(x); }
const [w, h] = opt('size', '1024x768').split('x').map(Number), out = opt('shots', '/tmp/hello-shots'), wrong = has('wrong'), wild = has('wild'), fast = +opt('fast', 6), name = opt('browser', 'webkit'); mkdirSync(out, { recursive: true });
const { url, close } = await serve(), { page: probe, browser, faults: pf } = await open(name, w, h), ctx = probe.context();
await probe.goto(url + '/geography/hello-world/?fast=6'); await probe.waitForFunction(() => window.HD && HD.ready, null, { timeout: 6000 }).catch(() => { console.log('FAIL the page did not start', pf); process.exit(1); });
const all = await probe.evaluate(() => HD.places.map(d => ({ id: d.id, n: d.steps.length + 2, lines: Object.keys(d.L) })).concat(HD.games.map(d => ({ id: d.id, n: d.steps.length, lines: Object.keys(d.L) })))); await probe.close();
const jobs = [], res = {}; for (const d of all) if (ids.includes('all') || ids.includes(d.id)) { res[d.id] = { faults: new Set(), said: new Set(), shots: [], d, moves: 0 }; rmSync(`${out}/${d.id}`, { recursive: true, force: true }); mkdirSync(`${out}/${d.id}`, { recursive: true }); for (let s = 0; s < d.n; s++) jobs.push([d.id, s]); }
const init = () => { try { if (window.speechSynthesis) speechSynthesis.speak = () => {}; } catch (e) {} HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; };
async function one(id, step) {
  const r = res[id], page = await browser.newPage({ viewport: { width: w, height: h } }); await page.addInitScript(init); page.on('pageerror', e => r.faults.add('script error: ' + e.message)); page.on('console', m => { if (m.type() === 'error') r.faults.add('console: ' + m.text().slice(0, 200)); });
  let n = 0; const snap = async () => { const p = `${out}/${id}/${step}-${String(n++).padStart(2, '0')}.jpg`; await page.screenshot({ path: p, type: 'jpeg', quality: 70 }); r.shots.push(p); };
  await page.goto(`${url}/geography/hello-world/?go=${id}&step=${step}&fast=${fast}`); await page.waitForFunction(() => window.HD && HD.ready, null, { timeout: 8000 }); await page.waitForTimeout(250);
  const t0 = Date.now(); let quiet = t0, shot = 0, ok = false, k = 0;
  while (Date.now() - quiet < 7000 && Date.now() - t0 < 40000) {
    const s = await page.evaluate(() => { const n = document.querySelector('.hd-next'), b = n && !n.hidden && n.getBoundingClientRect(); return { step: HD.stepNow, done: HD.done, next: b ? [b.x + b.width / 2, b.y + b.height / 2] : null, move: HD.nextMove() }; });
    if (s.done || s.step !== step) { ok = true; break; } if (Date.now() - shot > 900 && n < 9) { await snap(); shot = Date.now(); }
    if (wild && k % 2 === 0) { for (let i = 0; i < 2; i++) { const p = [Math.random() * w, 90 + Math.random() * (h - 190)]; await page.mouse.move(...p); await page.mouse.down(); if (Math.random() < .5) await page.mouse.move(Math.random() * w, 90 + Math.random() * (h - 190), { steps: 3 }); await page.mouse.up(); } if (Math.random() < .2) await page.evaluate(() => { document.querySelector('.hd-again').click(); }); s.move = await page.evaluate(() => HD.nextMove()); }
    k++;
    if (s.move) { const p = s.move.pts; quiet = Date.now(); r.moves++; if (!p.every(([x, y]) => x >= 0 && y >= 0 && x <= w && y <= h)) r.faults.add(`step ${step}: the hand goes off the screen ${JSON.stringify(p.map(q => q.map(Math.round)))}`);
      const bad = wrong && k % 3 === 1;
      if (s.move.kind === 'tap') { if (bad) await page.evaluate(([x, y]) => { const b = [...document.querySelectorAll('.hd-hot')].filter(e => { const r = e.getBoundingClientRect(); return r.x > 0 && (x < r.x || x > r.right); })[0]; if (b) b.click(); }, p[0]); else await page.mouse.click(...p[0]); }
      else if (s.move.kind === 'hold') { await page.mouse.move(...p[0]); await page.mouse.down(); await page.waitForTimeout(450); await page.mouse.up(); }
      else { const q = bad && s.move.kind === 'drag' ? [p[0], [w - p[1][0], h * .5]] : p; await page.mouse.move(...q[0]); await page.mouse.down(); for (let i = 1; i < q.length; i++) await page.mouse.move(...q[i], { steps: q.length > 10 ? 1 : 7 }); await page.mouse.up(); }
      quiet = Date.now(); await page.waitForTimeout(60); }
    else if (s.next) { quiet = Date.now(); await snap(); await page.mouse.click(...s.next); await page.waitForTimeout(80); } else await page.waitForTimeout(70);
  }
  if (!ok) { r.faults.add('stuck at step ' + step + ' after ' + Math.round((Date.now() - t0) / 1000) + ' s, waiting on ' + JSON.stringify(await page.evaluate(() => ({ move: HD.nextMove(), said: HD.said && [...HD.said].slice(-1) })))); await snap(); } (await page.evaluate(() => HD.said)).forEach(x => r.said.add(x)); await page.close();
}
await Promise.all([...Array(+opt('tabs', 5))].map(async () => { while (jobs.length) { const j = jobs.shift(); await one(...j).catch(e => res[j[0]].faults.add(`step ${j[1]}: the test broke: ` + e.message.slice(0, 140))); } })); await browser.close(); close();
const py = `import sys\nfrom PIL import Image\nf=sys.argv[2:]\nims=[Image.open(x).convert('RGB') for x in f]\nw=380;h=int(w*ims[0].height/ims[0].width);c=5\ns=Image.new('RGB',(c*w,-(-len(ims)//c)*h),'white')\nfor i,m in enumerate(ims): s.paste(m.resize((w,h)),(i%c*w,i//c*h))\ns.save(sys.argv[1],quality=80)`;
let bad = 0; for (const id in res) { const r = res[id]; r.shots.sort(); try { execFileSync('python3', ['-c', py, `${out}/${id}.jpg`, ...r.shots]); } catch (e) { console.log('no sheet', String(e.stderr || e.message).slice(-120)); } if (r.faults.size) bad++; console.log(`${r.faults.size ? 'FAIL' : 'PASS'} ${id} (${name} ${w}x${h}, ${r.moves} moves)`); r.faults.forEach(f => console.log('   - ' + f)); } process.exit(bad ? 1 : 0);
