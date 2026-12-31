/* Building blocks for the printed sheets. Everything is A4 HTML with outlines from the games. */
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '../../../..'), M = require(root + '/puzzles/kit/make.js');
let ART = {}; let BOX = {}; const load = (box, ...f) => { BOX = JSON.parse(fs.readFileSync(box)); f.forEach(x => Object.assign(ART, JSON.parse(fs.readFileSync(x)))); };
const esc = t => String(t).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;');
const FIG = { maya: 'h:fig-maya///smile/0/0/0/0/0', theo: 'h:fig-theo///smile/0/0/0/0/0', 'maya-wow': 'h:fig-maya//120,-230/wow/0/0/0/0/0' };
// a picture, w by h millimetres. o.m 'c' for colour. o.vb crops. o.flip mirrors.
function pic(k, w, h, o = {}) {
  k = FIG[k] || k; const a = ART[k]; if (!a) throw new Error('no picture ' + k); const B = BOX[/^m:solid/.test(k) ? 'm:solid-cube' : k] && { ...BOX[k], sw: BOX[/^m:solid/.test(k) ? 'm:solid-cube' : k].sw }; let vb = o.vb || (B ? B.b.map((n, i) => i < 2 ? n - 1 : n + 2).join(' ') : a.vb);
  const v = vb.split(' ').map(Number); let art = a[o.m || 'l'];
  // even line weight on paper: fine for small pictures, bolder for big ones
  if (B && B.sw && !/q-cactus|tree-winter|coach-col|h:hook/.test(k) && (o.m || 'l') === 'l') { const mm = Math.min(w / v[2], (h || w) / v[3]), want = .34 + Math.min(110, Math.sqrt(v[2] * v[3]) * mm) / 110 * .62, f = Math.min(6, Math.max(.25, want / (B.sw * mm))); art = art.replace(/ stroke-width="([\d.]+)"/g, (_, n) => ` stroke-width="${+(n * f).toFixed(2)}"`); if (EVEN.test(k)) art = even(art, want / mm * .8, want / mm * 1.35); }
  const t = o.flip ? `<g transform="translate(${2 * v[0] + v[2]} 0) scale(-1 1)">${art}</g>` : art;
  return `<svg class="pic" style="width:${w}mm;height:${h || w}mm;${o.s || ''}" viewBox="${vb}">${t}</svg>`;
}
// The landmark stamps mix drawings of very different sizes. Give every line in them much the same thickness on paper.
const EVEN = /^w:st-(pyramids|vicfalls|madagascar|greatwall|taj|everest|petra|eiffel|pisa|causeway|windmills|liberty|panama|churchill|machu|galapagos|sydney|uluru|rapanui|southpole)$/;
function even(art, lo, hi) { const st = [1]; return art.replace(/<g\b[^>]*>|<\/g>|<path[^>]*\/>(?=<path class="s")|<path class="s"[^>]*\/>|<(?:path|circle)[^>]* stroke-width="[\d.]+"[^>]*\/>/g, (t, i) => { if (art.startsWith('<path class="s"', i + t.length)) return t; if (t === '</g>') { st.pop(); return t; } if (t.startsWith('<g')) { const m = t.match(/scale\((-?[\d.]+)/); st.push(st[st.length - 1] * (m ? Math.abs(+m[1]) : 1)); return t; } if (/class="s"/.test(t)) return t; const k = st[st.length - 1]; return t.replace(/ stroke-width="([\d.]+)"/, (_, n) => ` stroke-width="${+(Math.min(hi, Math.max(lo, n * k)) / k).toFixed(2)}"`); }); }
const put = (x, y, w, h, inner, s = '') => `<div style="position:absolute;left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm;${s}">${inner}</div>`;
const at = (k, x, y, w, h, o) => put(x, y, w, h || w, pic(k, w, h, o));
const grid = (n, items, gap = 5, s = '') => `<div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:${gap}mm;${s}">${items.map(i => `<div>${i}</div>`).join('')}</div>`;
const line = (w, s = '') => `<span class="line" style="width:${w}mm;${s}"></span>`;
const box = (w = 13, h = w, t = '') => `<span class="box" style="width:${w}mm;height:${h}mm">${t}</span>`;
const lines = (n, h = 11) => Array.from({ length: n }, () => `<div class="wl" style="height:${h}mm"></div>`).join('');
const svg = (w, h, inner, s = '') => `<svg class="pic" style="width:${w}mm;height:${h}mm;${s}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const T = (x, y, t, z = 5, a = 'middle', e = '') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" ${e}>${esc(t)}</text>`;

const KIND = { colour: 'Colouring', puzzle: 'Puzzles', work: 'Worksheets', test: 'Quizzes and check-ups', make: 'Things to make' };
const W = {}; let cur = null;
function world(id, name, folder) { cur = W[id] = { id, name, folder, sheets: [] }; }
// sheet(id, kind, title, instruction, body, {ages, ans, name:false, bare})
function sheet(id, kind, title, sub, body, o = {}) { if (cur.sheets.some(s => s.id === id)) throw new Error('twice ' + id); cur.sheets.push({ id, kind, title, sub, body, ages: o.ages || '5 to 7', ans: o.ans, o }); }
function html(s, w) {
  const o = s.o; return `<section class="page ${o.cls || ''}">${o.bare ? '' : `<header><h1>${esc(s.title)}</h1>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}</header>`}${o.name === false || o.bare || s.kind === 'colour' || s.kind === 'make' ? '' : `<div class="nm">Name ${line(58)}</div>`}
  <main>${s.body}</main><footer><span>${esc(w.name)}</span><span>melodyandbarnaby.com</span></footer></section>`;
}
const CSS = `@import url("/music/fonts.css"); @page{size:A4 portrait;margin:0} *{box-sizing:border-box} html,body{margin:0;background:#fff;color:#111}
body{font:600 5mm/1.35 Quicksand,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;width:210mm;height:296.8mm;padding:11mm 14mm 13mm;overflow:hidden;break-after:page;display:flex;flex-direction:column} header{text-align:center} h1{font:400 10.4mm/1.12 "Fredoka One",Quicksand,sans-serif;margin:0} header p{margin:1.5mm 6mm 0;font-size:5.2mm}
.nm{margin:3.5mm 0 0;font-size:5mm} main{position:relative;flex:1;margin-top:5mm;min-height:0} footer{position:absolute;left:14mm;right:14mm;bottom:6mm;display:flex;justify-content:space-between;font-size:3.4mm;color:#444}
.pic{display:block;margin:0 auto;overflow:hidden} .pic text{font-family:"Fredoka One",Quicksand,sans-serif} .q .pic text,.t text{font-family:Quicksand,sans-serif;font-weight:700}
.line{display:inline-block;border-bottom:.5mm solid #111;height:1.1em;vertical-align:baseline} .box{display:inline-flex;align-items:center;justify-content:center;border:.6mm solid #111;border-radius:2mm;vertical-align:middle;font-weight:700} .wl{border-bottom:.4mm solid #777}
.card{border:.6mm solid #111;border-radius:4mm;padding:3mm;text-align:center;height:100%} .cut{border:.45mm dashed #333;text-align:center;padding:2mm;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center} .c{text-align:center} .big{font-size:7.4mm} .huge{font-size:10mm} b{font-weight:700} .r{display:flex;align-items:center;gap:4mm} .mid{display:flex;align-items:center;justify-content:center}
ol,ul{margin:0;padding-left:8mm} td,th{padding:1.5mm} table{border-collapse:collapse;margin:0 auto} .tick{display:inline-block;width:6mm;height:6mm;border:.6mm solid #111;border-radius:1.4mm;vertical-align:-1mm;margin-right:2mm}`;

// ---------- ready-made kinds of sheet
function colour(id, title, fact, art, o = {}) { sheet(id, 'colour', title, '', `<div style="position:relative;height:214mm">${art}</div><p class="c big" style="margin:3mm 4mm 0">${esc(fact)}</p>`, { ages: '4 to 8', ...o }); }
function wordsearch(id, title, words, n, seed, hard, decor = '', o = {}) {
  const s = M.wordsearch(words, n, seed, hard), z = Math.min(15, 164 / n);
  const g = (z, hi) => svg(n * z, n * z, `<rect x=".4" y=".4" width="${n * z - .8}" height="${n * z - .8}" rx="4" fill="none" stroke="#111" stroke-width=".7"/>` + (hi ? s.at.map(a => `<line x1="${(a.x + .5) * z}" y1="${(a.y + .5) * z}" x2="${(a.x + a.dx * (a.w.length - 1) + .5) * z}" y2="${(a.y + a.dy * (a.w.length - 1) + .5) * z}" stroke="#ccc" stroke-width="${z * .7}" stroke-linecap="round"/>`).join('') : '') + s.grid.map((r, y) => r.map((c, x) => T((x + .5) * z, (y + .7) * z, c, z * .56)).join('')).join(''), '');
  sheet(id, 'puzzle', title, hard ? 'Look across, down and diagonally. Loop each word you find.' : 'Look across and down. Loop each word you find.', `<div class="q">${g(z)}</div><div class="big c" style="display:grid;grid-template-columns:repeat(${words.length > 9 ? 4 : 3},1fr);gap:2.5mm;margin-top:6mm">${words.map(w => `<span>${w}</span>`).join('')}</div>${decor}`, { ages: hard ? '6 to 8' : '5 to 7', ans: g(4.4, true), ...o });
}
function maze(id, title, sub, w, h, seed, a, b, o = {}) {
  const m = M.maze(w, h, seed), s = Math.min(150 / w, 165 / h), sol = M.solve(m), d = M.mazePath(m, s), X = (182 - w * s) / 2;
  const draw = (sc, ans) => `<svg class="pic" style="width:${w * s * sc + 2}mm;height:${h * s * sc + 2}mm" viewBox="-1 -1 ${w * s + 2} ${h * s + 2}"><path d="${d}" fill="none" stroke="#111" stroke-width="${ans ? 1 : 1.3}" stroke-linecap="round"/><path d="M0,${s * .12}V${s * .88}M${w * s},${h * s - s * .88}V${h * s - s * .12}" stroke="#fff" stroke-width="2.6"/>${ans ? `<polyline points="${sol.map(p => (p[0] + .5) * s + ',' + (p[1] + .5) * s).join(' ')}" fill="none" stroke="#888" stroke-width="2.4"/>` : ''}</svg>`;
  sheet(id, 'puzzle', title, sub, `<div style="position:relative;height:232mm">${at(a, 0, 0, 38, 32)}${put(41, 10, 80, 12, '<b class="big">Start here</b>')}${put(0, 34, 182, 170, draw(1))}${put(X, 34 + s * .2, 1, 1, '')}${put(62, 210, 80, 12, '<b class="big" style="float:right">Finish</b>')}${b[0] === '<' ? put(144, 201, 38, 32, b) : at(b, 144, 201, 38, 32)}</div>`, { ages: '5 to 8', ans: draw(.3, true), ...o });
}
function crossword(id, title, list, seed, o = {}) {
  const c = M.crossword(list, seed); if (!c.all) throw new Error('crossword ' + id + ' left out ' + list.filter(l => !c.put.some(p => p.w === l[0])));
  const z = Math.min(13, 178 / c.W, 128 / c.H), cell = {}; c.put.forEach(p => { for (let i = 0; i < p.w.length; i++) cell[(p.x + p.dx * i) + ',' + (p.y + (1 - p.dx) * i)] = p.w[i]; });
  const g = (z, full) => svg(c.W * z + 1, c.H * z + 1, Object.entries(cell).map(([k, l]) => { const [x, y] = k.split(',').map(Number); return `<rect x="${x * z + .5}" y="${y * z + .5}" width="${z}" height="${z}" fill="#fff" stroke="#111" stroke-width=".5"/>` + (full ? T((x + .5) * z + .5, (y + .75) * z, l, z * .62) : ''); }).join('') + (full ? '' : c.put.map(p => T(p.x * z + 1.4, p.y * z + 4, p.n, 3.3, 'start')).join('')));
  const cl = d => c.put.filter(p => p.dx === d).sort((a, b) => a.n - b.n).map(p => `<div style="margin:1mm 0"><b>${p.n}</b> ${esc(p.clue)} (${p.w.length})</div>`).join('');
  sheet(id, 'puzzle', title, 'Read each clue. Write one letter in each square.', `<div class="q">${g(z)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:5mm;font-size:4.7mm"><div><b class="big">Across</b>${cl(1)}</div><div><b class="big">Down</b>${cl(0)}</div></div>`, { ages: '6 to 8', ans: g(4.6, true), ...o });
}
// dots: pts in millimetres. extra: SVG already on the page. step: count in 1s, 2s, 5s
function dots(id, title, sub, pts, extra = '', o = {}) {
  const st = o.step || 1, cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length, n = pts.length;
  const lab = pts.map((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1; let d = [-(u[0] / lu + v[0] / lv), -(u[1] / lu + v[1] / lv)], l = Math.hypot(...d); if (l < .25) { d = [-(v[1] / lv - u[1] / lu), v[0] / lv - u[0] / lu]; l = Math.hypot(...d) || 1; if (d[0] * (p[0] - cx) + d[1] * (p[1] - cy) < 0) d = [-d[0], -d[1]]; } if (p[2] !== undefined) { d = [p[2], p[3]]; l = 1; } const t = String((i + 1) * st); return `<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#111"/>` + T(p[0] + d[0] / l * (5.4 + t.length * .5), p[1] + d[1] / l * 5.4 + 1.8, t, 5.2); }).join('');
  sheet(id, 'puzzle', title, sub, `<div class="q">${svg(182, 205, extra + lab)}</div>`, { ages: o.ages || '4 to 7', ...o, dots: { pts, extra, step: st } });
}
// pixels: rows of characters; key: {char: [label for the key, colour name]}, code(char) -> what to print in the square
function pixels(id, kind, title, sub, rows, key, code, o = {}) {
  const w = rows[0].length, h = rows.length; if (rows.some(r => r.length !== w)) throw new Error(id + ' rows ' + rows.map(r => r.length)); const z = Math.min(182 / w, 176 / h);
  const g = (z, col) => svg(w * z + 1, h * z + 1, rows.map((r, y) => [...r].map((c, x) => `<rect x="${x * z + .5}" y="${y * z + .5}" width="${z}" height="${z}" fill="${col ? key[c][2] : '#fff'}" stroke="#111" stroke-width="${col ? .1 : .4}"/>` + (col ? '' : T((x + .5) * z + .5, (y + .5) * z + 1.9, code(c, x, y), o.fs || Math.min(5.4, z * .5)))).join('')).join(''));
  sheet(id, kind, title, sub, `<div class="q">${g(z)}</div><div class="big" style="display:flex;flex-wrap:wrap;justify-content:center;gap:4mm 9mm;margin-top:6mm">${Object.values(key).map(k => `<span>${box(10, 9, k[0])} ${k[1]}</span>`).join('')}</div>`, { ans: g(1.9, true), ...o });
}
function spot(id, title, items, change, o = {}) { // items: [key,x,y,w,h,opts]; change: {index: null | [new item], text}
  const W0 = 180, H0 = 100, draw = l => `<div style="position:relative;width:${W0}mm;height:${H0}mm;border:.8mm solid #111;border-radius:4mm;overflow:hidden;margin:0 auto 5mm">${l.map(i => i && at(...i)).join('')}</div>`;
  const other = items.map((it, i) => i in change.to ? change.to[i] : it); if (change.add) other.push(...change.add);
  sheet(id, 'puzzle', title, `Find ${change.say.length} differences. Circle them on the bottom picture.`, draw(items) + draw(other), { ans: `<ol>${change.say.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`, ...o });
}
function sudoku(id, title, keys, solution, holes, o = {}) {
  const z = 34, cell = (k, z, on = 1) => on ? pic(k, z - 6, z - 6) : '', tab = (z, all) => `<table>${solution.map((r, y) => `<tr>${r.map((v, x) => `<td style="width:${z}mm;height:${z}mm;padding:0;border:.4mm solid #111;border-right-width:${x === 1 ? 1.4 : .4}mm;border-bottom-width:${y === 1 ? 1.4 : .4}mm"><div class="mid" style="height:100%">${cell(keys[v], z, all || !holes.includes(y * 4 + x))}</div></td>`).join('')}</tr>`).join('')}</table>`;
  // one answer only?
  let n = 0; const g = solution.map(r => r.slice()); holes.forEach(h => g[h >> 2][h % 4] = -1); (function go(i) { if (n > 1) return; if (i === holes.length) { n++; return; } const y = holes[i] >> 2, x = holes[i] % 4; for (let v = 0; v < 4; v++) { let ok = true; for (let q = 0; q < 4; q++) if (g[y][q] === v || g[q][x] === v || g[(y >> 1) * 2 + (q >> 1)][(x >> 1) * 2 + q % 2] === v) ok = false; if (ok) { g[y][x] = v; go(i + 1); g[y][x] = -1; } } })(0); if (n !== 1) throw new Error(id + ' has ' + n + ' answers');
  sheet(id, 'puzzle', title, 'Every row, every column and every block of four has one of each picture. Draw or stick in the missing ones.', tab(z) + `<p class="c" style="margin:7mm 0 3mm">Cut these out, or draw your own.</p><div style="display:grid;grid-template-columns:repeat(${holes.length > 6 ? 4 : holes.length},1fr)">${holes.map(h => solution[h >> 2][h % 4]).sort().map(v => `<div class="cut" style="height:26mm">${pic(keys[v], 20)}</div>`).join('')}</div>`, { ages: '5 to 8', ans: tab(17, true), ...o });
}
function code(id, title, sub, question, answer, o = {}) { // picture alphabet: only the letters needed, each with a number or picture
  const ls = [...new Set(answer.replace(/[^A-Z]/g, ''))].sort(), sym = o.sym || (i => String(i + 1)), extra = o.extra || '', all = [...new Set([...ls, ...extra])].sort();
  const map = {}; all.forEach((l, i) => map[l] = sym(i, l));
  sheet(id, 'puzzle', title, sub, `<div style="display:grid;grid-template-columns:repeat(${Math.min(8, Math.ceil(all.length / 2))},1fr);gap:2.5mm">${all.map(l => `<div class="card" style="padding:1.5mm"><div class="big mid" style="height:12mm">${map[l]}</div><b class="huge">${l}</b></div>`).join('')}</div><p class="big c" style="margin:9mm 0 6mm">${esc(question)}</p>
  ${answer.split('/').map(row => `<div style="display:flex;justify-content:center;gap:7mm;margin-bottom:6mm">${row.split(' ').map(w => `<div style="display:flex;gap:1.5mm">${[...w].map(c => /[A-Z]/.test(c) ? `<div class="c"><div class="mid" style="height:11mm;min-width:12mm">${map[c]}</div>${box(12, 14)}</div>` : `<b class="huge" style="align-self:flex-end">${c}</b>`).join('')}</div>`).join('')}</div>`).join('')}${o.after || ''}`, { ages: '6 to 8', ans: `<b>${answer.replace(/\//g, ' ')}</b>`, ...o });
}
function pairs(id, title, sub, items, o = {}) { sheet(id, 'make', title, sub, grid(4, items.map(([a, t]) => `<div class="cut" style="height:52mm">${a.startsWith('<') || a.length < 6 && !a.includes(':') ? `<div class="mid" style="height:36mm;font:400 13mm 'Fredoka One'">${a}</div>` : pic(a, 34, 36)}${t ? `<b style="font-size:4.4mm;line-height:1.1">${esc(t)}</b>` : ''}</div>`), 0), { ages: '4 to 8', ...o }); }
function certificate(id, title, line1, art) { sheet(id, 'make', '', '', `<div class="cert" style="height:264mm;border:2mm double #111;border-radius:8mm;padding:10mm 8mm;text-align:center"><div style="font:400 17mm/1.1 'Fredoka One'">${title}</div><p class="huge" style="margin:6mm 0 0">This is to say that</p><div style="margin:4mm auto 0;width:130mm;border-bottom:.7mm solid #111;height:12mm"></div><p class="huge" style="margin:5mm 6mm">${line1}</p><div style="position:relative;height:104mm;width:166mm;margin:0 auto">${art}</div><p class="big" style="margin-top:3mm">Date ${line(42)} &nbsp; Signed ${line(46)}</p></div>`, { bare: true, ages: '4 to 8', label: title.replace(/<[^>]+>/g, ' ') }); }
// quizzes: [{q, a:[right first, wrong, wrong], why, p:[pictures for the answers] | pic}]. The right answer is moved about by seed.
function mix(qs, seed) { const r = M.rng(seed); let last = -1, run = 0; return qs.map(q => { const o = q.a.map((t, i) => ({ t, p: q.p && q.p[i], ok: i === 0 })); let s; do { s = M.shuffle(o, r); } while (s.findIndex(x => x.ok) === last && run > 0); const k = s.findIndex(x => x.ok); run = k === last ? run + 1 : 0; last = k; return { ...q, o: s, k }; }); }
function quiz(id, title, sub, qs, seed, o = {}) {
  const Q = mix(qs, seed), per = 5, L = 'ABC'; for (let p = 0; p * per < Q.length; p++) { const part = Q.slice(p * per, p * per + per), many = Q.length > per;
    sheet(id + (many ? '-' + (p + 1) : ''), 'test', title + (many ? `: part ${p + 1}` : ''), sub, part.map((q, i) => `<div style="margin-bottom:${o.gap || 6}mm"><div class="big r" style="align-items:flex-start;gap:3mm;line-height:1.2"><b>${p * per + i + 1}</b><span>${esc(q.q)}</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-top:2mm">${q.o.map(x => x.p ? `<div class="card" style="padding:2mm">${pic(x.p, 34, 21)}<span style="white-space:nowrap"><span class="tick"></span>${esc(x.t)}</span></div>` : `<div class="card" style="padding:2.4mm 2mm;text-align:left"><span class="tick"></span>${esc(x.t)}</div>`).join('')}</div></div>`).join('') + ((p + 1) * per >= Q.length ? `<p class="c big" style="margin:3mm 0 0">I got ${line(18)} out of ${Q.length}</p>` : ''), { ages: o.ages, ans: `<ol start="${p * per + 1}">${part.map(q => `<li><b>${esc(q.a[0])}</b>. ${esc(q.why || '')}</li>`).join('')}</ol>` }); }
}
module.exports = { M, load, pic, put, at, grid, line, box, lines, svg, T, esc, world, sheet, html, CSS, W, KIND, colour, wordsearch, maze, crossword, dots, pixels, spot, sudoku, code, pairs, certificate, quiz, mix, get ART() { return ART; }, get BOX() { return BOX; } };
