// Melody, Barnaby and the harbour characters and props as SVG, in colour and as outlines: node extract_maths.mjs <base> <out.json>
import { createRequire } from 'module'; import fs from 'fs';
const { webkit } = createRequire(process.env.HOME + '/Projects/family-reel/package.json')('playwright');
const br = await webkit.launch(), p = await br.newPage(); await p.goto((process.argv[2] || 'http://localhost:8130') + '/privacy/');
for (const s of ['/music/mascots.js', '/maths/kit/characters.js', '/maths/kit/props.js']) await p.addScriptTag({ url: s });
const r = await p.evaluate(() => {
  const H = HARBOUR, X = H.props, o = {}, lum = c => { const q = (c.match(/[\d.]+/g) || [255, 255, 255]).map(Number); return (q[0] * .3 + q[1] * .59 + q[2] * .11) / 255; };
  const add = (k, s) => {
    const d = document.createElement('div'); d.innerHTML = s; document.body.append(d); const e = d.firstElementChild, vb = e.getAttribute('viewBox');
    e.querySelectorAll('[class]').forEach(q => { q.removeAttribute('class'); q.removeAttribute('style'); }); const out = {};
    const clean = () => new XMLSerializer().serializeToString(e).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/ xmlns="[^"]*"/g, '').replace(/<!--.*?-->/gs, '').replace(/\s*\n\s*/g, ' ');
    out.c = clean(); const box = e.getBoundingClientRect(), k2 = +vb.split(' ')[2];
    e.querySelectorAll('path,circle,ellipse,rect,polygon,line,polyline,text').forEach(q => {
      const c = getComputedStyle(q), f = c.fill, st = c.stroke, w = parseFloat(c.strokeWidth); let op = 1; for (let z = q; z !== e; z = z.parentNode) op *= +getComputedStyle(z).opacity * (z === q ? +c.fillOpacity : 1);
      if (op < .8 && q.tagName !== 'text') { if (st !== 'none' && f === 'none' && lum(st) < .3) { q.setAttribute('opacity', 1); return; } q.remove(); return; }
      if (q.tagName === 'text') { q.setAttribute('fill', '#111'); return; }
      const b = q.getBBox(), dark = f !== 'none' && lum(f) < .26 && Math.max(b.width, b.height) < k2 * .2;
      if (f !== 'none') { if (st === 'none' && !dark && lum(f) > .93 && Math.max(b.width, b.height) < k2 * .09) { q.setAttribute('fill', '#fff'); return; }
        q.setAttribute('fill', dark ? '#111' : '#fff'); if (!dark) q.setAttribute('class', 'r'); if (st === 'none' && !dark) { q.setAttribute('stroke', '#111'); q.setAttribute('stroke-width', k2 * .009); return; } }
      if (st !== 'none') { const ink = lum(st) < .3; if (ink) q.setAttribute('stroke', '#111'); else if (f === 'none' && w >= 3.4) q.setAttribute('stroke', '#fff'); else if (lum(st) > .85) { if (f === 'none') q.remove(); else q.setAttribute('stroke', '#111'); } else { q.setAttribute('stroke', '#111'); q.setAttribute('stroke-width', Math.min(w, k2 * .01)); } }
    });
    out.l = clean(); out.vb = /^bob-(?!happy)/.test(k) ? (k === 'bob-case' ? '-2 -24 76 90' : '-4 -26 68 92') : vb; o['m:' + k] = out; d.remove();
  };
  for (const n of ['melody', 'barnaby']) for (const pose of ['idle', 'wave', 'point', 'cheer', 'think']) add(n + '-' + pose, MASCOTS[n]({ pose, mouth: pose === 'cheer' ? .8 : .15 }));
  for (const n of ['dollop', 'twill', 'snick', 'fettle']) for (const pose of ['idle', 'happy', 'point', 'joke']) add(n + '-' + pose, H.who[n]({ pose }));
  add('bob', H.bob({})); add('bob-happy', H.bob({ look: 'happy' })); for (const h of ['bobble', 'rain', 'captain', 'party', 'bow']) add('bob-' + h, H.bob({ hat: h, look: 'happy' })); add('bob-case', H.bob({ suitcase: true, hat: 'bobble' })); add('bell', H.bell());
  for (const k of ['scallop', 'spiral', 'auger', 'limpet', 'mussel']) add('shell-' + k, X.shell({ kind: k }));
  for (const k of ['herring', 'plaice', 'puffer', 'angel']) add('fish-' + k, X.fish({ kind: k })); add('boot', X.boot()); add('trophy', X.trophy());
  for (const v of ['1p', '2p', '5p', '10p', '20p', '50p', '£1', '£2']) add('coin-' + v, X.coin({ value: v, fit: true }));
  for (const k of ['circle', 'triangle', 'square', 'rectangle', 'pentagon', 'hexagon']) add('shape-' + k, X.shape({ kind: k })); for (const k of ['cube', 'cuboid', 'pyramid', 'cylinder', 'sphere']) add('solid-' + k, X.solid({ kind: k }));
  add('tenboat', X.tenboat({})); add('biscuit', X.biscuit({})); add('teacup', X.teacup({})); add('ferry', X.ferry({ h: 3, m: 0 })); add('chest', X.chest({ open: true })); add('buoy', X.buoy()); add('rowboat', X.rowboat({ fettle: true })); add('snail', X.snail({}));
  for (const h of ['bobble', 'rain', 'captain', 'party', 'bow']) add('hat-' + h, X.hat({ kind: h }));
  return o;
});
await br.close(); fs.writeFileSync(process.argv[3], JSON.stringify(r)); console.log(Object.keys(r).length, fs.statSync(process.argv[3]).size);
