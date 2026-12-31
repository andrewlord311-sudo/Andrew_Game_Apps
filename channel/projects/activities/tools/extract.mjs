// Saves every picture from the History and World kits as SVG (colour and outline): node extract.mjs <base url> <out.json>
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { webkit } = createRequire(process.env.HOME + '/Projects/family-reel/package.json')('playwright');
const base = process.argv[2] || 'http://localhost:8130', outFile = process.argv[3], here = path.dirname(fileURLToPath(import.meta.url));
const init = fs.readFileSync(here + '/svg_words.js', 'utf8'), root = path.resolve(here, '../../../..'), all = {};
const br = await webkit.launch(), cx = await br.newContext({ viewport: { width: 1024, height: 768 } });
await cx.addInitScript(() => { for (const k of ['AudioContext', 'webkitAudioContext']) { const C = window[k]; if (C) C.prototype.resume = () => Promise.resolve(); } HTMLMediaElement.prototype.play = () => Promise.resolve(); });
await cx.addInitScript(init);
const jobs = [['w', '/geography/hello-world/'], ['h', '/history/detectives/'], ...fs.readdirSync(root + '/history/places').map(p => ['h', `/history/places/${p}/`, p])];
async function one([tag, url, sub]) {
  const p = await cx.newPage(); await p.goto(base + url); await p.waitForTimeout(2500);
  const r = await p.evaluate(() => { const o = {}; for (const k in window.__arts) { if (/^(bub-|badge|stamp-|fig-p)/.test(k)) continue; try { const c = SVGW.make(k, 'c'), l = SVGW.make(k, 'l'); if (c.svg.length < 250000) o[k] = { vb: c.vb, c: c.svg, l: l.svg }; } catch (e) { o[k] = { err: e.message }; } } return o; });
  for (const k in r) { const id = tag + ':' + k; if (!all[id]) all[id] = r[k]; } await p.close();
}
const q = jobs.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await one(q.shift()); }));
await br.close(); fs.writeFileSync(outFile, JSON.stringify(all)); console.log(Object.keys(all).length, 'pictures', Object.values(all).filter(x => x.err).length, 'errors', fs.statSync(outFile).size);
