// The whole trip, silently: timeline -> door -> place -> back again, by mouse and by keyboard. node journey.mjs map | node journey.mjs keys <slug>
import { createRequire } from 'module'; import { homedir } from 'os'; import { createServer } from 'http'; import { existsSync, statSync, createReadStream, mkdirSync } from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { webkit } = createRequire(homedir() + '/Projects/family-reel/package.json')('playwright'), [what = 'map', slug = 'toys'] = process.argv.slice(2), root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2' };
const s = createServer((q, r) => { let f = path.join(root, q.url.split('?')[0]); if (existsSync(f) && statSync(f).isDirectory()) f += '/index.html'; if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'text/plain' }); createReadStream(f).pipe(r); }).listen(0); await new Promise(k => s.on('listening', k));
const O = '/tmp/history-shots/journey'; mkdirSync(O, { recursive: true }); const at = `http://localhost:${s.address().port}/history/`, b = await webkit.launch(), cx = await b.newContext({ viewport: { width: 1024, height: 768 }, reducedMotion: what === 'keys' ? 'reduce' : 'no-preference' }); await cx.addInitScript(() => { try { speechSynthesis.speak = () => {}; } catch (e) {} });
const g = await cx.newPage(); let bad = 0; g.on('pageerror', e => { bad++; console.log('error', e.message); }); const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', n); }, pic = n => g.screenshot({ path: `${O}/${n}.jpg`, type: 'jpeg', quality: 75 });
const labels = () => g.evaluate(() => [...document.querySelectorAll('.hd-hot')].filter(x => { const r = x.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth && r.width; }).map(x => x.getAttribute('aria-label')));
if (what === 'map') {
  await g.goto(at + 'detectives/'); await g.waitForTimeout(1500); console.log((await labels()).join(' | ')); await pic('1-start');
  for (const by of ['mouse', 'keys']) {
    await g.goto(at + 'detectives/?at=toys'); await g.waitForTimeout(1500); const name = (await labels()).find(l => /toy/i.test(l)); ok('toys door on screen: ' + name, name); const d = g.locator(`.hd-hot[aria-label="${name}"]`).first();
    if (by === 'mouse') { const r = await d.boundingBox(); await g.mouse.click(r.x + r.width / 2, r.y + r.height / 2); } else { await d.focus(); await g.keyboard.press('Enter'); }
    await g.waitForURL(/places\/toys/, { timeout: 9000 }).catch(() => {}); ok(by + ' opens the toys place', /places\/toys/.test(g.url())); await g.waitForTimeout(800);
    await g.locator('.hd-home, [aria-label*="imeline"], [aria-label*="ome"]').first().click(); await g.waitForURL(/detectives/, { timeout: 6000 }).catch(() => {}); ok(by + ' home button goes back: ' + g.url().split('/history/')[1], /detectives/.test(g.url()));
  }
  await g.evaluate(() => localStorage.setItem('history.v1', JSON.stringify({ done: ['toys'], at: 'toys', met: 1 }))); await g.goto(at + 'detectives/?at=toys'); await g.waitForTimeout(2500); await pic('2-back-from-toys');
  await g.goto(at + 'detectives/?at=cavell&quiet=1'); await g.waitForTimeout(2500); await pic('3-quiet');
  await g.evaluate(() => { const d = HD.PLACES.map(p => p.slug); localStorage.setItem('history.v1', JSON.stringify({ done: d, at: 'toys', met: 1 })); }); await g.goto(at + 'detectives/?at=toys'); await g.waitForTimeout(3000); await pic('4-all-done'); console.log('says:', await g.evaluate(() => document.querySelector('.hd-cap p')?.textContent));
} else { // only Tab-able buttons, Enter and Space; motion reduced. Random but legal, helped by the place's own hint half the time.
  await g.goto(at + `places/${slug}/?fast=6`); let last = '', t0 = Date.now(), n = 0, seen = Date.now();
  while (Date.now() - t0 < 170000) {
    if (await g.evaluate(() => !!HD.done)) break; const step = await g.evaluate(() => document.querySelectorAll('.hd-bar li.done, .hd-bar .done').length + '');
    if (step !== last) { last = step; seen = Date.now(); }
    const i = await g.evaluate(() => { const l = [...document.querySelectorAll('.hd-hot:not([disabled])')], nx = [...document.querySelectorAll('.hd-next')].filter(x => !x.hidden); if (nx.length) { nx[0].focus(); return 1; } if (!l.length) return 0; l[Math.floor(Math.random() * l.length)].focus(); return document.activeElement !== document.body ? 1 : 0; });
    if (i) { n++; const k = n % 3 ? 'Enter' : ' '; await g.keyboard.down(k); await g.waitForTimeout(n % 4 ? 30 : 700); await g.keyboard.up(k); } await g.waitForTimeout(60);
  }
  ok(`${slug}: finished by keyboard alone, reduced motion, ${n} presses, ${Math.round((Date.now() - t0) / 1000)} s`, await g.evaluate(() => !!HD.done)); await pic('keys-' + slug); if (bad) console.log(await labels(), await g.evaluate(() => document.querySelector('.hd-cap p')?.textContent));
}
await b.close(); s.close(); process.exit(bad ? 1 : 0);
