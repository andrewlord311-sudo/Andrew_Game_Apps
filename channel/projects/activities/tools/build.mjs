/* Makes the printed sheets. node build.mjs <base url> <boxes.json> <art.json> <art_m.json> <look folder> [world ...]
   SHEETS=certificate node build.mjs ... remakes only the named sheets (commas between) and their packs, and leaves every other file alone.
   Writes <world>/activities/print/<sheet>.pdf, the packs, the previews, and sheets.json for the hub page. Contact sheets go to the look folder. */
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
const require = createRequire(import.meta.url), { chromium } = createRequire(process.env.HOME + '/Projects/family-reel/package.json')('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..'), [base, bx, a1, a2, look, ...only] = process.argv.slice(2);
const L = require('../sheets/lib.cjs'); L.load(bx, a1, a2); const some = (process.env.SHEETS || '').split(',').filter(Boolean), ids = only.length ? only : ['history', 'maths', 'world']; ids.forEach(w => require(`../sheets/${w}.cjs`));
const br = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] }), cx = await br.newContext({ viewport: { width: 794, height: 1122 } });
const doc = (b, x = '') => `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><base href="${base}/"><title>Activities</title><style>${L.CSS}${x}</style></head><body>${b}</body></html>`;
async function open(b, x) { const p = await cx.newPage(); await p.route('**/__sheet', r => r.fulfill({ contentType: 'text/html', body: doc(b, x) })); await p.goto(base + '/__sheet'); await p.evaluate(() => document.fonts.ready); return p; }
for (const id of ids) {
  const w = L.W[id], dir = `${root}/${w.folder}/activities`, pr = dir + '/print', pv = dir + '/previews'; for (const d of [pr, pv]) { if (!some.length) fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); }
  const faults = [], meta = [], q = w.sheets.filter(s => !some.length || some.includes(s.id)), kinds = new Set(q.map(s => s.kind)); let n = 0;
  await Promise.all([0, 1, 2, 3, 4].map(async () => { while (q.length) { const s = q.shift(), p = await open(L.html(s, w));
    const bad = await p.evaluate(() => { const pg = document.querySelector('.page'), m = pg.querySelector('main'), o = [], B = pg.getBoundingClientRect(), foot = pg.querySelector('footer').getBoundingClientRect().top; let low = 0; m.querySelectorAll('*').forEach(e => { if (e.closest('svg') && e.tagName !== 'svg') return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return; if (r.bottom > low) low = r.bottom; if (r.right > B.right - 18 || r.left < B.left + 18) o.push('side ' + e.tagName + ' ' + (e.textContent || '').trim().slice(0, 30)); if (e.scrollWidth > e.clientWidth + 6 && e.clientWidth && getComputedStyle(e).display !== 'inline') o.push('wide ' + (e.textContent || '').trim().slice(0, 40)); }); m.querySelectorAll('.card,.cut,.cert').forEach(c => { if (c.scrollHeight > c.clientHeight + 2) o.push('tall ' + c.textContent.trim().slice(0, 40)); }); if (low > foot + 1) o.push('runs past the bottom by ' + Math.round((low - foot) / 3.78) + 'mm'); return [...new Set(o)].slice(0, 4); });
    if (bad.length) faults.push(s.id + ': ' + bad.join(' | '));
    await p.pdf({ path: `${pr}/${s.id}.pdf`, preferCSSPageSize: true, printBackground: true }); await p.screenshot({ path: `${pv}/${s.id}.png`, clip: { x: 0, y: 0, width: 794, height: 1122 }, scale: 'css' }); await p.close(); n++; } }));
  w.sheets.forEach(s => meta.push({ id: s.id, kind: s.kind, title: s.o.label || s.title, ages: s.ages }));
  if (!some.length) {
  const ans = `<div class="ansdoc"><h1>${w.name}: answers</h1><p>For grown-ups. Many worksheets have more than one good answer, so ask “How do you know?”</p><div class="cols">${w.sheets.filter(s => s.ans).map(s => `<div class="a"><b>${L.esc(s.o.label || s.title)}</b><div>${s.ans}</div></div>`).join('')}</div></div>`;
  const ax = '@page{size:A4;margin:13mm} .ansdoc{font-size:4mm} .cols{columns:2;column-gap:9mm} .a{break-inside:avoid;margin:0 0 6mm} .a .pic{margin:2mm 0} li{margin-bottom:.8mm} .a table{margin:2mm 0} h1{font-size:9mm}';
  const p = await open(ans, ax); await p.pdf({ path: `${pr}/answers.pdf`, preferCSSPageSize: true, printBackground: true }); await p.screenshot({ path: `${look}/${id}-answers.png`, fullPage: true }); await p.close(); }
  for (const k of Object.keys(L.KIND)) { const l = w.sheets.filter(s => s.kind === k); if (!l.length || !kinds.has(k)) continue; const p = await open(l.map(s => L.html(s, w)).join('')); await p.pdf({ path: `${pr}/pack-${k}.pdf`, preferCSSPageSize: true, printBackground: true }); await p.close(); }
  fs.writeFileSync(dir + '/sheets.json', JSON.stringify(meta));
  // look sheets, twelve to a page
  const files = w.sheets.map(s => s.id); for (let i = 0; i * 12 < files.length; i++) { const p = await cx.newPage(); await p.setViewportSize({ width: 1800, height: 852 }); await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;background:#888}img{width:100%;display:block}</style>${files.slice(i * 12, i * 12 + 12).map(f => `<img src="data:image/png;base64,${fs.readFileSync(`${pv}/${f}.png`).toString('base64')}">`).join('')}`); await p.screenshot({ path: `${look}/${id}-${i}.png` }); await p.close(); }
  console.log(w.name, n, 'sheets.', faults.length ? 'FAULTS\n  ' + faults.join('\n  ') : 'no layout faults');
}
await br.close();
