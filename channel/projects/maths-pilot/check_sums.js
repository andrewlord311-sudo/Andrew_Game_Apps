// Independent check of every maths question: node channel/projects/maths-pilot/check_sums.js [maths folder] [-v]
// Right answers are worked out here from the question's fields. The files' answer() and slip() are never called,
// and isRight() is only ever the thing being tested. Exit code 1 if anything fails.
// FAIL = marked wrongly, outside the design's ranges, missing, or two answers can be defended. WEAK = giveaway, does not fail.
const path = require('path');
const args = process.argv.slice(2), verbose = args.includes('-v');
const maths = path.resolve(args.find(a => a !== '-v') || path.join(__dirname, '../../../maths'));
const SEEDS = 2000;
const FILES = [['all-aboard', 'questions.js', [1]], ['all-aboard', 'questions-more.js', [5, 11, 22]], ['whos-hiding', 0, [4, 7, 12, 25]],
  ['two-ropes', 0, [6, 14, 24]], ['fill-and-sail', 0, [13, 26, 27]], ['mend-the-jetty', 0, [3, 9, 10, 16, 23]], ['fair-shares', 0, [8, 18, 29]],
  ['cut-the-cake', 0, [19, 30]], ['shell-shop', 0, [17, 28]], ['lighthouse-clock', 0, [21, 31]], ['build-a-boat', 0, [2, 15, 32]],
  ['turn-and-go', 0, [20, 33]], ['catch-of-the-day', 0, [34]]];
const STAGES = { 1: 3, 5: 3, 11: 3, 22: 3, 4: 1, 7: 4, 12: 2, 25: 4, 6: 6, 14: 4, 24: 5, 13: 7, 26: 6, 27: 4, 3: 3, 9: 4, 10: 2, 16: 2, 23: 8,
  8: 3, 18: 3, 29: 7, 19: 4, 30: 5, 17: 3, 28: 7, 21: 6, 31: 5, 2: 5, 15: 2, 32: 5, 20: 3, 33: 3, 34: 6 };

const found = new Map();
function report(level, where, what, q) {
  const key = level + ' ' + where + ': ' + what;
  if (!found.has(key)) found.set(key, { n: 0, eg: q });
  found.get(key).n++;
}
const R = (a, b, s = 1) => { const l = []; for (let i = a; i <= b; i += s) l.push(i); return l; };
const S = JSON.stringify, sum = l => l.reduce((a, b) => a + b, 0), cmp = (a, b) => a < b ? '<' : a > b ? '>' : '=';
const back = n => Number(String(Math.abs(n)).split('').reverse().join(''));
const asc = l => [...l].sort((a, b) => a - b);
const rep = (n, v) => Array(n).fill(v);
const perms = l => l.length < 2 ? [l] : l.flatMap((x, i) => perms([...l.slice(0, i), ...l.slice(i + 1)]).map(p => [x, ...p]));

// ---- answers. Each kind returns {ok: every right answer (or a good sample), no: wrong ones} ----
const num = (n, ...near) => ({ ok: [n], no: [n + 1, n - 1, n + 10, n - 10, back(n), -n, n + 0.5, ...near].filter(x => x !== n) });
const oneOf = (right, all) => ({ ok: [].concat(right), no: all.filter(x => ![].concat(right).includes(x)) });
const SIGNS = ['<', '>', '='];
const list = (right, ...no) => ({ ok: [right], no: [right.slice(1), right.slice(0, -1), [...right, right[0]], [...right].reverse(), ...no].filter(x => S(x) !== S(right)) });

const WORDS = {};
{ const u = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  u.forEach((w, i) => { WORDS[w] = i; });
  'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').forEach((t, i) => { WORDS[t] = 20 + i * 10; for (let k = 1; k < 10; k++) WORDS[t + '-' + u[k]] = 20 + i * 10 + k; });
  WORDS['one hundred'] = 100; }

const DAY = { name: 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' ') };
const SCENE = { wake: 1, breakfast: 2, school: 3, lunch: 4, tea: 5, bath: 6, bed: 7 };
const SOLID = { cube: [6, 12, 8], cuboid: [6, 12, 8], 'square pyramid': [5, 8, 5] };
// Stop 15 teaches that a square is a rectangle, so any solid that prints a square prints a rectangle too.
const FACES = { cube: ['square'], cuboid: ['rectangle'], 'square pyramid': ['square', 'triangle'], cylinder: ['circle'] };   // the rectangle print is oblong
const MONEY = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];

function waysToPay(v) {          // several quite different ways, never using anything but real coins and notes
  const out = [];
  for (const top of MONEY.slice().reverse()) {
    if (top > v || v / top > 120) continue;
    const l = []; let left = v;
    for (const c of MONEY.filter(m => m <= top).reverse()) while (left >= c) { l.push(c); left -= c; }
    out.push(l, [...l].reverse());
  }
  return out;
}

// Triangles of the stop 2 grid as points: each cell is 6 by 6, each triangle is its centre of gravity.
const TRI = { N: [3, 1], E: [5, 3], S: [3, 5], W: [1, 3] };
function turned(tris, turn) {
  let p = tris.map(([x, y, k]) => [6 * x + TRI[k][0], 6 * y + TRI[k][1]]);
  for (let i = 0; i < turn; i++) p = p.map(([x, y]) => [-y, x]);
  const mx = Math.min(...p.map(a => Math.floor(a[0] / 6))), my = Math.min(...p.map(a => Math.floor(a[1] / 6)));
  return p.map(([x, y]) => [x - 6 * mx, y - 6 * my]);
}
const covers = (q, p) => turned(q.shapes[p.piece], p.turn).map(([x, y]) => (x + 6 * p.x) + ',' + (y + 6 * p.y));
function tilings(q, limit) {
  const hole = q.outline.map(k => { const [x, y, t] = k.split(','); return (6 * x + TRI[t][0]) + ',' + (6 * y + TRI[t][1]); });
  const out = [], free = new Set(hole);
  (function go(tray, placed) {
    if (out.length >= limit) return;
    if (!free.size) { if (!tray.length) out.push(placed); return; }
    const spot = free.values().next().value.split(',').map(Number);
    [...new Set(tray)].forEach(piece => R(0, 3).forEach(turn => turned(q.shapes[piece], turn).forEach(([a, b]) => {
      if ((spot[0] - a) % 6 || (spot[1] - b) % 6) return;
      const p = { piece, turn, x: (spot[0] - a) / 6, y: (spot[1] - b) / 6 }, c = covers(q, p);
      if (!c.every(k => free.has(k))) return;
      c.forEach(k => free.delete(k));
      const rest = tray.slice(); rest.splice(rest.indexOf(piece), 1);
      go(rest, [...placed, p]);
      c.forEach(k => free.add(k));
    })));
  })(q.tray, []);
  return out;
}
const partition = (q, a) => a.map(p => covers(q, p).sort().join(' ')).sort().join(';');

function fitting(q) {
  const all = tilings(q, 300), done = q.done && partition(q, q.done), ok = all.filter(a => partition(q, a) !== done), a = all[0];
  return { ok: ok.concat(ok.slice(0, 5).map(x => [...x].reverse())), repeat: done ? all.filter(x => partition(q, x) === done) : [],
    no: a ? [a.slice(1), a.slice(0, -1), [...a, a[0]], a.map((p, i) => i ? p : { ...p, x: p.x + 1 }), a.map(p => ({ ...p, y: p.y + 1 })), a.map((p, i) => i ? p : a[a.length - 1])]
      .filter(x => S(x) !== S(a) && x.map(p => p.piece).sort().join() + partition(q, x) !== a.map(p => p.piece).sort().join() + partition(q, a)) : [] };
}

// Cakes: cuts whose piece sizes are known by geometry, so nothing has to be measured.
function chord(shape, deg, ratio = 1) {           // a line through the middle, in fractions of the box
  const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
  const k = shape === 'circle' ? 0.5 : 0.5 / Math.max(Math.abs(c), Math.abs(s));
  return [0.5 - k * c, 0.5 - k * s, 0.5 + k * c, 0.5 + k * s];
}
const UP = p => [p, 0, p, 1], ACROSS = p => [0, p, 1, p];
const spokes = (n, o) => R(0, n - 1).map(i => { const t = (o + i * 360 / n) * Math.PI / 180; return [0.5, 0.5, 0.5 + 0.5 * Math.cos(t), 0.5 + 0.5 * Math.sin(t)]; });
function cakes(shape, parts) {                    // [name, cuts]
  const turn = c => c.map(l => [l[2], l[3], l[0], l[1]]);
  let l = [];
  if (parts === 2) l = [0, 20, 45, 70, 90, 135, 160].map(d => ['line through the middle at ' + d, [chord(shape, d)]]);
  if (parts === 3) l = shape === 'circle' ? [0, 17, 60, 90].map(o => ['three spokes from ' + o, spokes(3, o)]) :
    [['strips', [UP(1 / 3), UP(2 / 3)]], ['strips across', [ACROSS(1 / 3), ACROSS(2 / 3)]], ['one third, then halve the rest', [UP(1 / 3), [1 / 3, 0.5, 1, 0.5]]]];
  if (parts === 4) {
    l = [0, 20, 45, 70].map(o => ['crossed lines at ' + o, [chord(shape, o), chord(shape, o + 90)]]);
    l.push(['four spokes', spokes(4, 0)]);
    if (shape !== 'circle') l.push(['strips', [0.25, 0.5, 0.75].map(UP)], ['strips across', [0.25, 0.5, 0.75].map(ACROSS)],
      ['halve, then halve each half its own way', [UP(0.5), [0, 0.5, 0.5, 0.5], [0.75, 0, 0.75, 1]]],
      ['half, then two triangles each side', [UP(0.5), [0, 0, 0.5, 1], [0.5, 0, 1, 1]]]);
    if (shape !== 'circle') l = l.filter(x => x[0] !== 'four spokes').concat([['four half-lines', [[0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.5, 1], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 1, 0.5]]]]);
  }
  if (parts === 4 && shape !== 'circle') [0.005, 0.01, 0.02].forEach(g => l.push(['halves, strings stop ' + g + ' short', [UP(0.5), [0, 0.5, 0.5 - g, 0.5], [0.5 + g, 0.5, 1, 0.5]]]));
  return l.concat(l.map(([n, c]) => [n + ', drawn backwards', turn(c)]));
}
function badCakes(shape, parts) {
  const good = parts === 2 ? [[UP(0.58)], [ACROSS(0.4)], [UP(0.15)], [UP(1 / 3), UP(2 / 3)], [[0.5, 0, 0.5, 0.6]]] :
    parts === 3 ? [[UP(0.25), UP(0.5)], [UP(0.27), UP(0.73)], [UP(0.5)], [UP(0.5), ACROSS(0.5)]] :
      [[UP(0.5)], [UP(0.6), ACROSS(0.5)], [UP(0.2), UP(0.5), UP(0.8)], [UP(1 / 3), UP(2 / 3)], [UP(0.5), [0, 0.5, 0.4, 0.5], [0.6, 0.5, 1, 0.5]]];
  if (shape === 'circle') good.push(parts === 3 ? [UP(1 / 3), UP(2 / 3)] : parts === 4 ? [UP(0.25), UP(0.5), UP(0.75)] : [UP(0.62)]);
  return [...good, [], [[]], [null]];
}
const segs = cuts => {                             // a drawing as a set of points, so four half-lines equal two whole ones
  const s = new Set();
  cuts.forEach(c => { for (let i = 0; i <= 200; i++) s.add(Math.round((c[0] + (c[2] - c[0]) * i / 200) * 20) + ',' + Math.round((c[1] + (c[3] - c[1]) * i / 200) * 20)); });
  return s;
};
const sameDrawing = (a, b) => { const x = segs(a), y = segs(b), near = (s, k) => { const [u, v] = k.split(',').map(Number); return R(-1, 1).some(i => R(-1, 1).some(j => s.has((u + i) + ',' + (v + j)))); };
  return [...x].every(k => near(y, k)) && [...y].every(k => near(x, k)); };
const area = p => Math.abs(sum(p.map((a, i) => { const b = p[(i + 1) % p.length]; return a[0] * b[1] - b[0] * a[1]; }))) / 2;

const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
function sail(q, cards) {
  let { x, y, face } = q.boat;
  for (const c of cards) {
    if (c === 'R') face = (face + 1) % 4; else if (c === 'L') face = (face + 3) % 4;
    else for (let n = Number(c[1]); n > 0; n--) {
      x += DX[face]; y += DY[face];
      if (x < 0 || y < 0 || x > q.size - 1 || y > q.size - 1 || q.rocks.some(r => r[0] === x && r[1] === y)) return null;
    }
  }
  return x === q.chest[0] && y === q.chest[1];
}
function allRoutes(q) {
  const ok = [], no = []; let i = 0;
  (function go(cards) {
    if (cards.length) { const r = sail(q, cards); if (r) ok.push(cards); else if (++i % 97 === 0 || q.max < 4) no.push(cards); if (r === null) return; }
    if (cards.length < q.max) q.deck.forEach(c => go([...cards, c]));
  })([]);
  return { ok, no };
}
function chartValue(q, c) {
  const n = q.counts, at = v => n.indexOf(v);
  return { howmany: () => n[c.of[0]], most: () => at(Math.max(...n)), fewest: () => at(Math.min(...n)), order: () => asc(n).map(at),
    altogether: () => sum(n), more: () => n[c.of[0]] - n[c.of[1]] }[c.ask]();
}
function chartWrong(q, c, v) {
  if (c.ask === 'order') return [[...v].reverse(), v.slice(1), [], asc(q.counts)].filter(x => S(x) !== S(v));
  if (c.ask === 'most' || c.ask === 'fewest') return q.counts.map((x, i) => i).filter(i => i !== v).concat(-1, q.counts.length);
  const l = [v + 1, v - 1, back(v), v + 10];
  if (c.ask === 'more') l.push(q.counts[c.of[0]], q.counts[c.of[1]], sum(c.of.map(i => q.counts[i])), -v);
  if (q.worth) l.push(v / q.worth, v * q.worth);
  return l.filter(x => x !== v);
}

function solve(q, stop, stage) {
  switch (q.kind) {
    case 'dots': case 'numeral': case 'porthole': case 'honks': return num(q.n);
    case 'tens': return num(q.n, q.n / 10, q.n / 10 + 10);
    case 'boats': if (q.whole) return num(q.whole - q.seen, q.whole, q.seen, (q.whole - q.seen) / 10); return num(q.tens * 10 + q.ones, q.tens + q.ones);
    case 'word': return num(WORDS[q.word]);
    case 'twoways': {
      const w = []; for (let o = q.n % 10; o <= 19; o += 10) w.push({ tens: (q.n - o) / 10, ones: o });
      const ok = w.flatMap((a, i) => w.filter((b, j) => i !== j).map(b => [a, b]));
      const t = w[0];
      return { ok, no: [[t, t], [t], [w[1], w[1]], [{ tens: t.ones, ones: t.tens }, w[1]], [t, { tens: t.tens, ones: t.ones + 10 }], [t, { tens: t.tens - 2, ones: t.ones + 20 }], [...ok[0], t]]
        .filter(a => !ok.some(k => S(k) === S(a))) };
    }
    case 'hide': case 'nextten': case 'facts': return num(q.whole - q.seen, q.whole, q.seen, q.whole + q.seen);
    case 'sum': return num(q.whole - q.seen, q.whole, q.seen, q.whole + q.seen);
    case 'pick': return oneOf(q.left === q.right ? 'same' : (q.ask === 'more' ? q.left > q.right : q.left < q.right) ? 'left' : 'right', ['left', 'right', 'same']);
    case 'match': return stopIsShop ? oneOf(q.price, MONEY) : num(q.target, q.have, q.have + q.target);
    case 'one': return num(q.ask === 'more' ? q.n + 1 : q.n - 1, q.n, q.ask === 'more' ? q.n - 1 : q.n + 1);
    case 'three': if (q.towers) return oneOf(q.towers.indexOf(asc(q.towers)[q.ask === 'most' ? 2 : 0]), [-1, 0, 1, 2, 3, ...q.towers.filter(t => t > 3)]);
      return num(q.a + q.b + q.c, q.a + q.b, q.b + q.c, q.a + q.b - q.c);
    case 'order': if (q.cards) { const r = [...q.cards].sort((a, b) => SCENE[a] - SCENE[b]); return { ok: [r], no: perms(q.cards).filter(p => S(p) !== S(r)) }; }
      { const r = asc(q.numbers); return { ok: [r], no: perms(q.numbers).filter(p => S(p) !== S(r)).concat([r.slice(1)]) }; }
    case 'measure': return oneOf(cmp(q.a, q.b), SIGNS);
    case 'sums': return oneOf(q.op === '+' ? cmp(q.a + q.b, q.b + q.a) : cmp(q.a - q.b, q.b - q.a), SIGNS);
    case 'compare': if (q.lengths) return oneOf(cmp(...q.lengths), SIGNS);
      if (q.left) { const d = area(q.left) - area(q.right); return oneOf(Math.abs(d) < 1e-6 ? 'same' : d > 0 ? 'left' : 'right', ['left', 'right', 'same']); }
      return oneOf(cmp(q.a, q.b), SIGNS);
    case 'add': return num(q.a + q.b, Math.abs(q.a - q.b), Number('' + (Math.floor(q.a / 10) + Math.floor(q.b / 10) || '') + (q.a % 10 + q.b % 10)));
    case 'take': return num(q.a - q.b, q.a + q.b, q.b - q.a, 10 * (Math.floor(q.a / 10) - Math.floor(q.b / 10)) + Math.abs(q.a % 10 - q.b % 10));
    case 'missing': return num(q.result + q.b, q.b - q.result, q.result - q.b, q.b, q.result);
    case 'turn':
      if (q.whole) return num(q.whole - q.b, q.whole, q.b, q.whole + q.b);
      if (q.row) { const k = q.row.findIndex(x => x !== null), d = q.dir === 'cw' ? 90 : 270, h = q.row.indexOf(null);
        const v = ((q.row[k] + (h - k) * d) % 360 + 360) % 360; return { ok: [[v]], no: q.planks.filter(p => p !== v).map(p => [p]).concat([v, [v, v]]) }; }
      if (q.turn) { const n = { quarter: 1, half: 2, 'three-quarter': 3, whole: 4 }[q.turn];
        return { ok: [rep(n, 'R'), rep(n, 'L')], no: [rep(n + 1, 'R'), rep(n - 1, 'L'), rep(4 - n, 'L'), ['R', ...rep(n - 1, 'L')], rep(n, 'F')].filter(a => a.length !== n || new Set(a).size > 1 || a[0] === 'F') }; }
      return oneOf(cmp(q.a * q.b, q.c * q.d), SIGNS);
    case 'pattern': {
      const u = q.type.length;
      if (q.task === 'own') {
        const letters = [...new Set(q.type)], ok = [], no = [rep(q.length, q.planks[0])];
        (function pick(m) {
          if (m.length < letters.length) return q.planks.forEach(p => { if (!m.includes(p)) pick([...m, p]); });
          const r = R(0, q.length - 1).map(i => m[letters.indexOf(q.type[i % u])]);
          ok.push(r); no.push(r.slice(1), r.slice(0, -1), [...r.slice(0, -1), q.planks.find(p => p !== r[r.length - 1])]);
        })([]);
        if (q.type.length > 2) no.push(R(0, q.length - 1).map(i => q.planks[i % 2]));
        return { ok, no };
      }
      if (q.task === 'copy') return list(q.row);
      const h = q.row.indexOf(null), v = q.row.find((x, i) => x !== null && i % u === h % u);
      return { ok: [[v]], no: q.planks.filter(p => p !== v).map(p => [p]).concat([v + 'x', [v, v]]) };
    }
    case 'gap':
      if (!q.row) return num(q.a + q.b - q.c, q.a + q.b, q.a + q.b + q.c, q.c);
      { const k = q.row.findIndex(x => x !== null), r = q.row.map((x, i) => q.row[k] + (i - k) * q.step), a = r.filter((x, i) => q.row[i] === null);
        return { ok: [a], no: [a.map(x => x + 1), a.map(x => x - 1), a.map(x => x + 10), [...a, a[0]], a.slice(1), a.length > 1 ? [...a].reverse() : [back(a[0])]]
          .concat(q.planks.filter(p => p !== a[0]).map(p => [p, ...a.slice(1)])).filter(x => S(x) !== S(a)) }; }
    case 'near': return num(q.ask === 'before' ? q.n - 1 : q.n + 1, q.n, q.ask === 'before' ? q.n + 1 : q.n - 1);
    case 'fog': { const t = q.lo === 0 && q.hi === 100 ? 5 : 1; return { ok: [q.n, q.n - t, q.n + t], no: [q.n + t + 1, q.n - t - 1, q.n + t + 0.5, q.lo - 50, q.hi + 50] }; }
    case 'share': { const e = Math.floor(q.total / q.plates), p = rep(q.plates, e), left = q.total - e * q.plates;
      const un = [...p]; un[0]++; un[1]--;
      return { ok: [{ plates: p, left }, { left, plates: p }], no: [{ plates: un, left }, { plates: p, left: left + 1 }, { plates: p }, { plates: p.slice(1), left }, { plates: p.map(x => x - 1), left: left + q.plates }, { plates: p.map(x => x + 1), left }] }; }
    case 'double': return num(2 * q.n, q.n, q.n + 2);
    case 'groups': return list(rep(q.total / q.size, q.size), rep(q.size, q.total / q.size), [q.total], [q.size - 1, ...rep(q.total / q.size - 1, q.size), 1]);
    case 'rows': return list(rep(q.rows, q.cols), rep(q.cols, q.rows), [q.rows * q.cols], rep(q.rows, q.cols + 1));
    case 'total': return num(q.groups * q.size, q.groups + q.size);
    case 'howmany': return num(q.total / q.size, q.size, q.total, q.total - q.size);
    case 'each': return num(q.total / q.groups, q.groups, q.total, q.total - q.groups);
    case 'sign': { const [x, y, z] = q.numbers, all = ['×', '÷', '=', '+', '−'].flatMap(a => ['×', '÷', '=', '+', '−'].map(b => [a, b]));
      const t = (a, s, b, r) => s === '×' ? a * b === r : s === '÷' ? a === b * r : false;
      const good = all.filter(([a, b]) => b === '=' && t(x, a, y, z) || a === '=' && t(y, b, z, x));
      return { ok: good, no: all.filter(a => !good.includes(a)).concat([['='], ['×', '=', '=']]) }; }
    case 'sharing': return oneOf(cmp(q.a / q.b, q.b / q.a), SIGNS);
    case 'parity': return oneOf(q.n % 2 ? 'odd' : 'even', ['odd', 'even', 'both']);
    case 'cut': { const all = cakes(q.shape, q.parts), again = c => q.done && sameDrawing(c[1], q.done);
      return { ok: all.filter(c => !again(c)).map(c => c[1]), no: badCakes(q.shape, q.parts), repeat: all.filter(again).map(c => c[1]) }; }
    case 'shape': { const all = cakes(q.shape, q.parts).map(c => c[1]);
      return { ok: all.map(c => ({ cuts: c, take: q.take })), no: badCakes(q.shape, q.parts).map(c => ({ cuts: c, take: q.take })).concat([{ cuts: all[0], take: q.take + 1 }, { cuts: all[0], take: q.take - 1 }, { cuts: all[0] }, { take: q.take }]) }; }
    case 'set': return num(q.total / q.parts * q.take, q.parts, q.total, q.total - q.parts, q.take > 1 ? q.total / q.parts : -1);
    case 'ribbon': return num(q.cm / q.parts * q.take, q.cm, q.cm * 10, q.take > 1 ? q.cm / q.parts : -1);
    case 'write': { const r = q.total / q.parts * q.take, f = { take: q.take, parts: q.parts, result: r }, ok = [f];
      if (q.take === 2 && q.parts === 4) ok.push({ take: 1, parts: 2, result: r });
      if (q.take === 1 && q.parts === 2) ok.push({ take: 2, parts: 4, result: r });
      return { ok, no: [{ ...f, result: r + 1 }, { ...f, result: r - 1 }, { take: q.parts, parts: q.take, result: r }, { ...f, take: q.take + 1 }, { ...f, parts: q.parts + 1 }, { result: r }],
        blank: [{ take: 0, parts: 0, result: r }, { take: null, parts: null, result: r }, { take: '', parts: '', result: r }] }; }
    case 'cover': return num(2, 4);
    case 'more': if (q.coins) return oneOf(q.coins[0] > q.coins[1] ? 0 : 1, [0, 1, 2, ...q.coins.filter(c => c > 2)]); break;
    case 'make': case 'another': case 'two': case 'change': {
      if (q.tray) return fitting(q);
      const v = q.kind === 'two' ? q.items[0] + q.items[1] : q.kind === 'change' ? q.paid - q.price : q.price, all = waysToPay(v), used = q.used && S(asc(q.used));
      const bad = [all[0].concat(1), waysToPay(v - 1)[0] || [], waysToPay(v + 1)[0], [v].filter(c => !MONEY.includes(c)), all[0].map(c => c * 100), [v - 1, 1].filter(c => !MONEY.includes(c)), [-1, ...waysToPay(v + 1)[0]]];
      if (back(v) !== v) bad.push(waysToPay(back(v))[0]);
      if (q.kind === 'change' && q.price !== v) bad.push(waysToPay(q.price)[0]);
      if (q.kind === 'two') bad.push(waysToPay(q.items[1])[0]);
      return { ok: all.filter(a => S(asc(a)) !== used), no: bad, repeat: used ? all.filter(a => S(asc(a)) === used) : [] }; }
    case 'day': { const i = DAY.name.indexOf(q.today); return oneOf(DAY.name[(i + { yesterday: 6, tomorrow: 1 }[q.ask]) % 7], DAY.name); }
    case 'time': { const h = q.h % 12, f = (a, b) => ({ h: a, m: b });
      return { ok: [f(q.h, q.m), ...(h ? [] : [f(0, q.m), f(12, q.m)])], no: [f(q.h % 12 + 1, q.m), f((q.h + 10) % 12 + 1, q.m), f(q.h, (q.m + 5) % 60), f(q.h, (q.m + 55) % 60), f(q.h, q.m + 1), f(q.h, q.m === 0 || q.m === 30 ? (q.m + 30) % 60 : 60 - q.m), q.start,
        q.m === q.h * 5 % 60 && (Math.round(q.m / 5) || 12) === q.h ? f(q.h, q.m + 1) : f(Math.round(q.m / 5) || 12, q.h * 5 % 60)] }; }
    case 'hands': { const s = (q.h * 30 + q.m / 2) % 360, l = q.m * 6, f = (short, long) => ({ short, long });
      const no = [f(s + 15, l), f(s - 15, l), f(s + 30, l), f(s, l + 15), f(s, l + 180), f(s)];
      if (Math.abs(s - l) > 10) no.push(f(l, s));
      return { ok: [f(s, l), f((s + 5) % 360, l), f((s + 355) % 360, (l + 355) % 360), f(s, (l + 5) % 360)], no }; }
    case 'sort': if (q.lengths) { const r = asc(q.lengths); return { ok: [r], no: perms(q.lengths).filter(p => S(p) !== S(r)) }; }
      { const t = { 'three sides': s => s === 3, 'four sides': s => s === 4, 'no corners': s => s === 0, 'more than four sides': s => s > 4 }[q.rule];
        const r = q.items.map((x, i) => i).filter(i => t(q.items[i].sides)), other = q.items.map((x, i) => i).filter(i => !r.includes(i));
        return { ok: [r, [...r].reverse()], no: [r.slice(1), r.slice(0, -1), [...r, other[0]], other, [...r, r[0]]] }; }
    case 'fact': return num({ 'half-turn': 30, turn: 60, 'one-trip': 12, 'two-trips': 24 }[q.ask]);
    case 'fit': return fitting(q);
    case 'fetch': { const is = s => s === q.name || q.name === 'rectangle' && s === 'square' || q.name === 'cuboid' && s === 'cube';
      return { ok: q.tray.map((t, i) => i).filter(i => is(q.tray[i].shape)), no: q.tray.map((t, i) => i).filter(i => !is(q.tray[i].shape)).concat(-1, q.tray.length) }; }
    case 'sides': { const p = q.points, n = p.filter((b, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length];
      const turn = Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]));
      return turn > 0.17; }).length; return num(n); }           // a real corner turns 10 degrees or more, and always outwards
    case 'mirror': { const r = q.cells.map(([x, y]) => [5 - x, y]), k = l => l.map(String).sort().join(';');
      return { ok: [r, [...r].reverse()], no: [q.cells, q.cells.map(([x, y]) => [x + 3, y]), q.cells.map(([x, y]) => [5 - x, 3 - y]), r.slice(1), [...r, [6, 0]]].filter(l => k(l) !== k(r)) }; }
    case 'print': return q.solid ? oneOf(FACES[q.solid], q.choices) : oneOf(q.choices.filter(c => FACES[c].includes(q.print)), q.choices);
    case 'count': return num(SOLID[q.solid][['faces', 'edges', 'corners'].indexOf(q.of)], ...SOLID[q.solid]);
    case 'buoy': { const [a, b] = q.rocks, ok = [], no = [];
      R(-1, q.size).forEach(x => R(-1, q.size).forEach(y => {
        const water = x >= 0 && y >= 0 && x < q.size && y < q.size && !q.rocks.some(r => r[0] === x && r[1] === y);
        const so = { above: x === a[0] && y < a[1], below: x === a[0] && y > a[1], left: y === a[1] && x < a[0], right: y === a[1] && x > a[0],
          between: b && (x - a[0]) * (x - b[0]) + (y - a[1]) * (y - b[1]) < 0 && (x - a[0]) * (b[1] - a[1]) === (y - a[1]) * (b[0] - a[0]) }[q.where];
        (water && so ? ok : no).push([x, y]);
      })); return { ok, no }; }
    case 'move': { const c = q.way === 'forwards' ? 'F' : 'B'; return { ok: [rep(q.steps, c)], no: [rep(q.steps + 1, c), rep(q.steps - 1, c), rep(q.steps, c === 'F' ? 'B' : 'F'), ['R', ...rep(q.steps, c)]] }; }
    case 'route': return allRoutes(q);
    case 'angles': return num({ quarter: 1, half: 2, 'three-quarter': 3, whole: 4 }[q.turn]);
    case 'chart': { const v = chartValue(q, q); return { ok: [v], no: chartWrong(q, q, v) }; }
    case 'cards': return { ok: q.cards.map((c, card) => ({ card, value: chartValue(q, c) })),
      no: q.cards.flatMap((c, card) => chartWrong(q, c, chartValue(q, c)).map(value => ({ card, value }))).concat([{ card: 3, value: 1 }, { value: 1 }, { card: 0 }]) };
  }
  return null;
}
let stopIsShop = false;

// ---- ranges, written from DESIGN.md. want: every key that must turn up; anything else is outside the range ----
const cross = (a, b) => a.flatMap(x => b.map(y => [x, y]));
const K = f => ({ key: f });
const W = (f, want, only = true) => ({ key: f, want: new Set(want.map(String)), only });
const gapKey = q => q.row.map(x => x === null ? '_' : x).join();
const holes = (r, one) => { const l = r.map((x, i) => r.map((y, j) => i === j ? '_' : y).join()); if (!one) r.forEach((x, i) => r.forEach((y, j) => { if (i < j) l.push(r.map((z, k) => k === i || k === j ? '_' : z).join()); })); return l; };
const windows = (lo, hi, s) => R(lo, hi - 4 * s, s).map(a => R(a, a + 4 * s, s));
const rev = l => l.map(r => [...r].reverse());
const splits = (lo, hi, t = () => true) => R(lo, hi).flatMap(w => R(0, w).filter(s => t(s, w - s)).map(s => w + ',' + s));
const wk = q => q.whole + ',' + q.seen, sk = q => q.kind + q.a + ',' + q.b;
const adds = (as, bs, t) => cross(as, bs).filter(([a, b]) => t(a, b)).map(([a, b]) => 'add' + a + ',' + b);
const takes = (as, bs, t) => cross(as, bs).filter(([a, b]) => t(a, b)).map(([a, b]) => 'take' + a + ',' + b);
const T = [2, 5, 10], one = R(1, 9), two = R(10, 99);
const near = d => q => q.left + ',' + q.right + q.ask, rows = t => cross(R(1, 10), R(1, 10)).filter(([a, b]) => t(Math.abs(a - b))).flatMap(([a, b]) => ['more', 'fewer'].map(k => a + ',' + b + k));
const scenes = n => { const l = [], s = Object.keys(SCENE); (function go(i, g) { if (g.length === n) return l.push(g.join()); for (; i < s.length; i++) go(i + 1, [...g, s[i]]); })(0, []); return l; };
const hm = q => q.h + ':' + q.m, clock = ms => cross(R(1, 12), ms).map(([h, m]) => h + ':' + m);
const fr = q => q.take + '/' + q.parts + ' ' + (q.total || q.cm || q.shape + q.ratio);
const frs = (t, p, lo, hi) => R(lo, hi, p).map(n => t + '/' + p + ' ' + n);
const RANGE = {
  '1.1': W(q => q.n, R(1, 5)), '1.2': W(q => q.n, R(1, 5)), '1.3': W(q => q.n, R(1, 5)),
  '5.1': W(q => q.n, R(6, 10)), '5.2': W(q => q.n, R(11, 20)), '5.3': W(q => q.n, R(2, 6)),
  '11.1': W(q => q.kind + q.n, [...R(11, 20).map(n => 'numeral' + n), ...R(1, 20).map(n => 'word' + n)]), '11.2': W(q => q.n, R(20, 100, 10)), '11.3': W(q => q.n, R(21, 100)),
  '22.1': W(q => q.n, [13, ...R(21, 100)]), '22.2': W(q => q.n, R(21, 100)), '22.3': W(q => q.n, R(21, 59)),
  '4.1': W(wk, splits(3, 5)), '7.1': W(wk, splits(6, 10, (a, b) => a === 5 || b === 5)), '7.2': W(wk, ['6,3', '8,4', '10,5']), '7.3': W(wk, splits(10, 10)),
  '7.4': W(wk, splits(6, 9, (a, b) => a !== 5 && b !== 5 && a !== b)),
  '12.1': W(q => q.form + wk(q), R(11, 20).flatMap(w => ['add' + w + ',10', 'take' + w + ',' + (w - 10)])), '12.2': W(q => q.form + wk(q), splits(11, 20).flatMap(s => ['add' + s, 'take' + s])),
  '25.1': W(q => q.form + wk(q), splits(1, 20).flatMap(s => ['add' + s, 'take' + s])),
  '25.2': W(q => q.form + wk(q), splits(2, 10, (a, b) => a && b).flatMap(s => ['add', 'take'].map(f => f + s.split(',').map(x => x * 10)))),
  '25.3': W(wk, R(21, 89).filter(n => n % 10).map(n => Math.ceil(n / 10) * 10 + ',' + n)), '25.4': W(q => q.a + ',' + q.b, cross(R(1, 19), R(1, 19)).filter(([a, b]) => a + b <= 20)),
  '6.1': W(near(3), rows(d => d >= 3)), '6.2': W(near(), rows(d => d === 2)), '6.3': W(near(), rows(d => d === 1)), '6.4': W(near(), rows(d => d < 2)),
  '6.5': W(q => q.have + ',' + q.target, cross(R(1, 10), R(1, 10)).filter(([a, b]) => a !== b)), '6.6': W(q => q.n + q.ask, cross(one, ['more', 'less']).map(p => p.join(''))),
  '14.1': W(q => [q.a, q.b, q.c].join(), R(2, 10).flatMap(t => cross(R(1, t - 1), R(1, t - 1)).map(([a, c]) => [a, t - a, c].join()))),
  '14.2': W(q => [q.a, q.b, q.c].join(), R(11, 20).flatMap(t => cross(R(1, t - 1), R(1, t - 1)).map(([a, c]) => [a, t - a, c].join()))),
  '14.3': K(q => q.towers.every(x => x >= 1 && x <= 20) && new Set(q.towers).size === 3), '14.4': W(q => q.n + q.ask, cross(R(1, 99), ['more', 'less']).map(p => p.join(''))),
  '24.1': K(q => [q.a, q.b].every(x => x >= 0 && x <= 100)), '24.2': K(q => q.numbers.length === 3 && q.numbers.every(x => x >= 0 && x <= 100) && new Set(q.numbers).size === 3),
  '24.3': K(q => q.numbers.length === 4 && q.numbers.every(x => x >= 0 && x <= 100) && new Set(q.numbers).size === 4),
  '24.4': K(q => { const m = { height: ['cm', 10], mass: ['kg', 1], capacity: ['litres', 1] }[q.what]; return q.unit === m[0] && [q.a, q.b].every(x => x >= m[1] && x <= 100); }),
  '24.5': W(q => q.op + [q.a, q.b], cross(R(1, 10), R(1, 10)).filter(([a, b]) => a !== b).flatMap(p => ['+' + p, '−' + p])),
  '13.1': W(sk, adds(R(0, 10), R(0, 10), (a, b) => a + b <= 10)), '13.2': K(q => q.a > 10 && q.b > 0 && q.a % 10 + q.b < 10), '13.3': W(sk, adds([9], R(2, 9), () => 1)),
  '13.4': W(sk, [...adds(R(2, 8), R(2, 9), (a, b) => a + b > 10), ...adds(R(1, 19), R(1, 19), (a, b) => a + b === 20)]), '13.5': W(sk, takes(R(1, 10), R(0, 10), (a, b) => a >= b)), '13.6': W(sk, takes(R(11, 20), R(0, 20), (a, b) => a >= b)),
  '13.7': W(q => q.result + ',' + q.b, cross(R(0, 19), R(1, 20)).filter(([r, b]) => r + b <= 20)),
  '26.1': W(sk, adds(R(21, 99), one, (a, b) => a % 10 && a % 10 + b < 10)), '26.2': W(sk, adds(R(21, 99), one, (a, b) => a % 10 + b > 9 && a + b <= 100)),
  '26.3': W(sk, takes(R(21, 99), one, (a, b) => b <= a % 10)), '26.4': W(sk, takes(R(21, 99), one, (a, b) => a % 10 && b > a % 10)),
  '26.5': W(sk, [...adds(R(1, 90), R(10, 80, 10), (a, b) => a + b <= 100), ...takes(R(11, 100), R(10, 80, 10), (a, b) => a > b)]),
  '26.6': W(q => [q.a, q.b, q.c].join(), cross(one, cross(one, one)).map(p => p.flat()).filter(p => sum(p) >= 6).map(p => p.join())),
  '27.1': W(sk, adds(two, two, (a, b) => a + b <= 100 && a % 10 + b % 10 < 10)), '27.2': W(sk, adds(two, two, (a, b) => a + b <= 100 && a % 10 + b % 10 > 9)),
  '27.3': W(sk, takes(two, two, (a, b) => a > b && a % 10 >= b % 10)), '27.4': W(sk, takes(two, two, (a, b) => a > b && a % 10 < b % 10)),
  '3.1': K(q => q.type === 'AB'), '3.2': K(q => ['ABB', 'AAB'].includes(q.type)), '3.3': K(q => q.type === 'ABC'),
  '9.1': W(gapKey, windows(0, 10, 1).flatMap(r => holes(r, 1))), '9.2': W(gapKey, windows(10, 20, 1).flatMap(r => holes(r, 1))), '9.3': W(gapKey, windows(20, 30, 1).flatMap(r => holes(r, 1))),
  '9.4': W(q => q.ask + q.n, [...R(1, 30).map(n => 'before' + n), ...R(0, 29).map(n => 'after' + n)]),
  '10.1': W(gapKey, windows(0, 110, 1).flatMap(r => holes(r))), '10.2': W(gapKey, rev(windows(0, 110, 1)).flatMap(r => holes(r))),
  '16.1': W(gapKey, [[2, 20], [5, 60], [10, 100]].flatMap(([s, t]) => windows(0, t, s)).flatMap(r => holes(r, 1))), '16.2': W(gapKey, rev([[2, 20], [5, 60], [10, 100]].flatMap(([s, t]) => windows(0, t, s))).flatMap(r => holes(r, 1))),
  '23.1': W(gapKey, windows(0, 36, 3).flatMap(r => holes(r, 1))), '23.2': W(gapKey, rev(windows(0, 36, 3)).flatMap(r => holes(r, 1))),
  '23.3': W(gapKey, [[2, 24], [5, 60]].flatMap(([s, t]) => windows(0, t, s)).flatMap(r => [...holes(r, 1), ...holes([...r].reverse(), 1)])),
  '23.4': K(q => { const s = q.row.map((x, i) => x === null ? null : x - i * q.step).find(x => x !== null); return Math.abs(q.step) === 10 && s >= (q.step > 0 ? 1 : 11) && s <= 99; }),
  '23.5': W(q => [q.lo, q.hi, q.n].join(), [...R(1, 19).map(n => '0,20,' + n), ...R(1, 99).map(n => '0,100,' + n)]), '23.6': W(q => [q.lo, q.hi, q.n].join(), [...R(21, 29).map(n => '20,30,' + n), ...R(41, 59).map(n => '40,60,' + n)]),
  '23.7': K(q => q.kind === 'pattern'), '23.8': K(q => q.kind === 'turn'),
  '8.1': W(q => q.total + '/' + q.plates, R(1, 10).map(n => n + '/2')), '8.2': W(q => q.n, R(1, 5)), '8.3': W(q => q.total + '/' + q.plates, ['6/3', '9/3', '8/4']),
  '18.1': W(q => q.total + '/' + q.plates, [2, 4, 5].flatMap(p => R(6, 20).filter(n => n % p === 0).map(n => n + '/' + p))),
  '18.2': W(q => q.total + '/' + q.size, [[2, 20], [5, 30], [10, 50]].flatMap(([s, t]) => R(s, t, s).map(n => n + '/' + s))), '18.3': W(q => q.rows + ',' + q.cols, cross(R(1, 5), R(1, 5))),
  '29.1': W(q => q.groups + ',' + q.size, cross(R(1, 12), T)), '29.2': W(q => q.total / q.size + ',' + q.size, cross(R(1, 12), T)), '29.3': W(q => q.total / q.groups + ',' + q.groups, cross(R(1, 12), T)),
  '29.4': W(q => q.numbers, cross(R(1, 12), T).flatMap(([k, t]) => [[k, t, k * t], [k * t, t, k]])), '29.5': W(q => [[q.a, q.b], [q.c, q.d]].some(([x, y]) => !(T.includes(x) && y >= 1 && y <= 12 || T.includes(y) && x >= 1 && x <= 12)) ? 'not a 2, 5 or 10 table fact' : q.c === q.b && q.d === q.a ? q.a + ',' + q.b : 'other',
    ['other', ...cross(R(1, 12), T).filter(([k, t]) => k !== t).flatMap(([k, t]) => [[k, t], [t, k]])]),
  '29.6': W(q => q.a + ',' + q.b, [...cross(R(2, 12), T).flatMap(([k, t]) => [[k * t, t], [t, k * t]]), ...T.map(t => [t, t])]), '29.7': W(q => q.n, R(1, 100)),
  '19.1': W(q => q.shape, ['circle', 'square', 'rectangle']), '19.2': W(q => q.shape + !!q.done, cross(['circle', 'square', 'rectangle'], [true, false]).map(p => p.join(''))), '19.3': K(q => q.kind === 'compare'),
  '19.4': W(fr, [...frs(1, 2, 2, 20), ...frs(1, 4, 4, 20)]),
  '30.1': W(q => q.take + '/' + q.parts + (q.cm || q.shape), cross(['1/3', '1/4', '2/4', '3/4'], ['circle', 'square', 'rectangle', 12, 24]).map(p => p.join(''))), '30.2': W(fr, [...frs(1, 3, 3, 30), ...frs(1, 4, 4, 40)]),
  '30.3': W(fr, [...frs(2, 4, 4, 40), ...frs(3, 4, 4, 40)]), '30.4': K(q => q.total % q.parts === 0 && q.total <= 40), '30.5': K(q => q.kind === 'cover' || (q.kind === 'write' && q.total % 4 === 0 && ((q.take === 2 && q.parts === 4 && q.total <= 40) || (q.take === 1 && q.parts === 2 && q.total <= 20)))),
  '17.1': K(q => (q.coins || [q.price]).every(c => c <= 10)), '17.2': K(q => (q.coins || [q.price]).every(c => c <= 50)), '17.3': K(q => (q.coins || [q.price]).every(c => c >= 100) || (q.kind === 'more' && q.coins.includes(100) && q.coins.some(c => [2, 10, 50].includes(c)))),
  '28.1': W(q => q.price, R(3, 20)), '28.2': W(q => q.price, R(21, 99)), '28.3': W(q => q.price, R(300, 5000, 100)), '28.4': W(q => q.price, [...R(3, 99), ...R(300, 5000, 100)]),
  '28.5': W(q => asc(q.items), cross(R(1, 49), R(1, 49)).filter(([a, b]) => a <= b && a + b <= 50)), '28.6': W(q => q.paid + '-' + q.price, [10, 20, 50].flatMap(p => R(1, p - 1).map(c => p + '-' + c))), '28.7': W(q => q.paid + '-' + q.price, R(5, 95, 5).map(c => '100-' + c)),
  '21.1': W(q => [...q.cards].sort((a, b) => SCENE[a] - SCENE[b]).join(), scenes(3)), '21.2': W(q => [...q.cards].sort((a, b) => SCENE[a] - SCENE[b]).join(), scenes(4)),
  '21.3': W(q => q.today + q.ask, cross(DAY.name, ['yesterday', 'tomorrow']).map(p => p.join(''))), '21.4': W(hm, clock([0])), '21.5': W(hm, clock([30])), '21.6': W(hm, clock([0, 30])),
  '31.1': W(hm, clock(R(0, 55, 5))), '31.2': W(hm, clock([15, 45])), '31.3': W(hm, clock([35, 40, 50, 55])),
  '31.4': W(q => q.lengths.length === 2 ? q.lengths : asc(q.lengths), [...cross(R(5, 60, 5), R(5, 60, 5)), ...cross(R(5, 60, 5), cross(R(5, 60, 5), R(5, 60, 5))).map(p => p.flat()).filter(([a, b, c]) => a < b && b < c)]),
  '31.5': W(q => q.ask, ['turn', 'two-trips'], false),
  '2.1': K(q => q.tray.length === 2), '2.2': K(q => [3, 4].includes(q.tray.length)), '2.3': K(q => [5, 6].includes(q.tray.length)), '2.4': K(q => q.tray.length === 2 && new Set(q.tray).size === 1), '2.5': K(q => q.kind === 'another'),
  '15.1': W(q => q.name, ['circle', 'triangle', 'square', 'rectangle']), '15.2': W(q => q.name, ['cube', 'cuboid', 'sphere', 'pyramid']),
  '32.1': W(q => q.points.length, R(3, 6)), '32.2': K(q => q.cells.every(([x, y]) => x >= 0 && x < 3 && y >= 0 && y < 4)), '32.3': W(q => q.solid || q.print, [...Object.keys(FACES), 'square', 'rectangle', 'triangle', 'circle']),
  '32.4': W(q => q.solid + q.of, cross(Object.keys(SOLID), ['faces', 'edges', 'corners']).map(p => p.join(''))), '32.5': W(q => q.rule, ['three sides', 'four sides', 'no corners', 'more than four sides']),
  '20.1': W(q => q.where, ['above', 'below', 'left', 'right', 'between']), '20.2': W(q => q.way + q.steps, cross(['forwards', 'backwards'], [1, 2, 3]).map(p => p.join(''))), '20.3': W(q => q.turn + q.face, cross(['quarter', 'half', 'three-quarter', 'whole'], R(0, 3)).map(p => p.join(''))),
  '33.1': K(q => q.size === 4 && q.max === 3 && q.deck.every(c => 'LR'.includes(c) || c[1] <= 3)), '33.2': K(q => q.size === 6 && q.max === 6 && q.deck.every(c => 'LR'.includes(c) || c[1] <= 5)), '33.3': W(q => q.turn + q.way, cross(['quarter', 'half', 'three-quarter', 'whole'], ['clockwise', 'anticlockwise']).map(p => p.join('')))
};
R(1, 6).forEach(s => { RANGE['34.' + s] = K(q => {
  const c = q.counts, n = c.length, type = [0, 'blocks', 'blocks', 'tallies', 'table', 'pictures'][s];
  if (type && q.chart !== type || new Set(c).size < n || q.kinds.length !== n || new Set(q.kinds).size < n || s === 1 && n !== 3 || s === 2 && n !== 4) return false;
  if (q.chart === 'pictures') return T.includes(q.worth) && sum(c) <= 50 && c.every((x, i) => q.pictures[i] * q.worth === x && (q.pictures[i] * 2) % (q.worth === 5 ? 2 : 1) === 0);
  return c.every(x => Number.isInteger(x) && x >= 1 && x <= (q.chart === 'blocks' ? 10 : 20)) && (q.cards || [q]).every(k => k.ask !== 'more' || chartValue(q, k) >= 1 && chartValue(q, k) <= 10);
}); });

// ---- two answers a child could defend, and things not met yet ----
function doubts(q, stop, stage, F) {
  if (q.kind === 'gap' && q.row && q.row.filter(x => x !== null).length < 2) F('only one number shows, so the rule cannot be known');
  if (q.kind === 'gap' && q.row || q.kind === 'near') {
    const top = { 9: 30, 10: 110, 16: 110, 23: 110 }[stop], most = Math.max(...q.planks, ...(q.row || [q.n]));
    if (Math.max(...(q.row || [q.n])) > top || q.row && solve(q).ok[0].some(v => v > top)) F('the row itself goes past ' + top + ', which no stop has taught');
    else if (most > top) F('a plank to choose from is past ' + top + ', not met by this stop');
    if (new Set(q.planks).size !== 5) F('not five different planks');
  }
  if (q.kind === 'near' && !q.planks.includes(q.ask === 'before' ? q.n - 1 : q.n + 1)) F('right plank is missing');
  if (q.kind === 'gap' && q.row && !solve(q).ok[0].every(v => q.planks.includes(v))) F('right plank is missing');
  if (q.kind === 'pattern' && q.row && q.task !== 'copy') {
    const h = q.row.indexOf(null), can = new Set();
    R(1, Math.floor(q.row.length / 2)).forEach(p => q.planks.forEach(v => { const r = [...q.row]; r[h] = v; if (r.every((x, i) => i < p || x === r[i - p])) can.add(v); }));
    if (can.size !== 1) F('more than one repeating pattern fits');
    if (q.planks.includes('square') && q.planks.includes('diamond')) F('"diamond" offered beside "square": stops 15 and 32 teach that a tilted square is still a square');
  }
  if (q.kind === 'turn' && q.planks && ['arrow', 'anchor', 'star', 'heart'].includes(q.shape)) F(q.shape + ' is the same flipped, so the "flip" plank looks like one of the turns');
  if (q.kind === 'order' && q.cards && !q.cards.every(c => SCENE[c])) F('a picture with no fixed place in the day');
  if (q.kind === 'cards' && q.cards.length < 2) F('no choice of cards');
  if (q.kind === 'route' && tooShort(q)) F('chest can be reached in fewer cards than the stage asks');
  if (q.kind === 'word' && WORDS[q.word] !== q.n) F('word does not match the number');
  if (q.tens !== undefined && q.tens * 10 + q.ones !== q.n) F('tens and ones do not make the number');
  if (q.small && (q.small.whole * 10 !== q.whole || q.small.seen * 10 !== q.seen)) F('small picture does not match');
  if (q.hidden !== undefined && q.seen + q.hidden !== q.whole) F('parts do not make the whole');
  if (q.kind === 'turn' && q.whole && q.a + q.b !== q.whole) F('the two facts do not match');
  if (q.kind === 'sides' && q.sides !== solve(q).ok[0]) F('drawn shape has a different number of sides');
  if (q.kind === 'time') { const d = Math.abs((q.start.h % 12) * 60 + q.start.m - (q.h % 12) * 60 - q.m), away = Math.min(d, 720 - d); if (!away || away > 120) F('clock does not start within two hours'); }
  if (q.to !== undefined && (q.to !== 60 - q.m || q.toHour !== q.h % 12 + 1)) F('"to" words do not match the time');
  if (q.kind === 'set' && !Number.isInteger(solve(q).ok[0])) F('not a whole number');
  if (q.kind === 'another' && q.price && S(asc(q.used)) && sum(q.used) !== q.price) F('shown coins do not make the price');
}
function tooShort(q) { const min = q.size === 4 ? 2 : 4; return allRoutes({ ...q, max: min - 1 }).ok.length > 0; }

// The mixes the design asks for, measured over the draws: [share, which questions count]
const MIX = { '10.1': [1 / 2, q => { const r = q.row.map((x, i) => solve(q).ok[0][q.gaps.indexOf(i)] ?? x); return new Set(r.map(x => Math.floor(x / 10))).size > 1; }],
  '13.5': [1 / 3, q => q.story], '13.6': [1 / 3, q => q.story], '26.6': [1 / 2, q => [q.a + q.b, q.a + q.c, q.b + q.c].includes(10)] };
MIX['10.2'] = MIX['10.1'];
R(1, 4).forEach(s => { MIX['27.' + s] = [1 / 4, q => q.unit === 'cm' || q.unit === 'p']; });

// ---- run ----
const tested = {}, figures = [];
for (const [slug, file, stops] of FILES) {
  const Q = require(path.join(maths, 'games', slug, file || 'questions.js'));
  stopIsShop = slug === 'shell-shop'; tested[slug] = tested[slug] || { asked: 0, different: 0, tries: 0 };
  for (const stop of stops) {
    if (Q.stages(stop) !== STAGES[stop]) report('FAIL', slug + ' stop ' + stop, 'has ' + Q.stages(stop) + ' stages, not ' + STAGES[stop]);
    for (let stage = 1; stage <= STAGES[stop]; stage++) {
      const where = slug + ' stop ' + stop + ' stage ' + stage, F = (what, q) => report('FAIL', where, what, q);
      const seen = new Map(), all = Q.all(stop, stage), drawn = new Map();
      all.forEach(q => seen.set(S(q), q));
      const more = all.length >= 5000 ? 40000 : SEEDS;
      for (let s = 0; s < more; s++) { const q = Q.make(stop, stage, s), k = S(q); if (!q) { F('make() gave nothing'); break; } if (!seen.has(k)) seen.set(k, q); if (s < SEEDS) drawn.set(k, (drawn.get(k) || 0) + 1); }
      if (!all.length) F('all() is empty');
      tested[slug].asked += all.length + SEEDS; tested[slug].different += seen.size;
      const rule = RANGE[stop + '.' + stage], keys = new Set(), answers = new Map(), rank = [0, 0, 0, 0, 0], seat = [0, 0, 0, 0, 0], orders = new Set();
      for (const q of seen.values()) {
        let r;
        try { r = solve(q, stop, stage); } catch (e) { F('fields do not make sense (' + e.message + ')', q); continue; }
        if (!r) { F('unknown kind ' + q.kind, q); continue; }
        const mark = a => { tested[slug].tries++; try { return Q.isRight(q, a); } catch (e) { return 'crash'; } };
        if (!r.ok.length || r.ok[0] === undefined) F('has no right answer', q);
        r.ok.forEach(a => { const m = mark(a); if (m !== true) F(m === 'crash' ? 'crashes on a right answer' : 'refuses a right answer', { q, answer: a }); });
        r.no.concat([null, undefined, '', [], {}, NaN, [null], [undefined, null], [[]], {}]).forEach(a => { const m = mark(a); if (m === 'crash') F('crashes on a wrong or half-made answer', { q, answer: a }); else if (m) F('accepts a wrong answer', { q, answer: a }); });
        (r.repeat || []).forEach(a => { if (mark(a)) F('"another way" accepts the way already shown', { q, answer: a }); });
        (r.blank || []).forEach(a => { if (mark(a)) F('accepts a blank or 0/0 fraction', { q, answer: a }); });
        if (rule.want) { const k = String(rule.key(q)); keys.add(k); if (rule.only && !rule.want.has(k)) F('outside the range', q); } else if (!rule.key(q)) F('outside the range', q);
        doubts(q, stop, stage, what => F(what, q));
        if (q.kind !== 'cards' && r.ok.length < 3) { const k = S(r.ok[0]); answers.set(k, (answers.get(k) || 0) + 1); } else answers.set(S(q), 1);
        if (q.planks && typeof q.planks[0] === 'number' && (q.kind === 'near' || q.kind === 'gap' && q.gaps.length === 1)) { const v = [].concat(r.ok[0])[0]; rank[asc(q.planks).indexOf(v)]++; seat[q.planks.indexOf(v)]++; }
        if (q.kind === 'sort' && q.lengths) orders.add(q.lengths.map(x => asc(q.lengths).indexOf(x)).join());
      }
      if (rule.want) [...rule.want].filter(k => !keys.has(k)).forEach(k => F('missing from the range', k));
      const m = MIX[stop + '.' + stage];
      if (m) { const share = sum(R(0, SEEDS - 1).map(i => m[1](Q.make(stop, stage, i)) ? 1 : 0)) / SEEDS; if (Math.abs(share - m[0]) > 0.03) F('mix is ' + share.toFixed(2) + ', design asks for ' + m[0].toFixed(2)); }
      const W2 = (what, q) => report('WEAK', where, what, q);
      if (answers.size === 1 && seen.size > 1) W2('the answer is ' + [...answers.keys()][0] + ' every time', [...seen.values()][0]);
      if (orders.size === 1) W2('cards always come jumbled the same way (' + [...orders][0] + ')', [...seen.values()].find(q => q.kind === 'sort'));
if (rank.some(x => x)) {
        const share = l => l.map(x => Math.round(100 * x / sum(l)));
        figures.push(where + ': ' + share(rank).join(' ') + ' | ' + share(seat).join(' '));
        if (Math.max(...share(rank), ...share(seat)) > 40) W2('right plank has a favourite place: by size ' + share(rank) + '%, by position ' + share(seat) + '%');
      }
      const signs = {}; let n = 0;
      for (let i = 0; i < SEEDS; i++) { const q = Q.make(stop, stage, i); if (!['turn', 'sharing', 'sums', 'pick', 'compare'].includes(q.kind) || q.row || q.whole || q.turn) continue; const k = solve(q).ok[0]; signs[k] = (signs[k] || 0) + 1; n++; }
      if (n && ['29.5', '29.6', '6.4', '24.5'].includes(stop + '.' + stage)) {
        figures.push(where + ': ' + Object.entries(signs).map(([k, v]) => k + ' ' + Math.round(100 * v / n) + '%').join(', '));
        if (Object.keys(signs).length < 3 || Math.max(...Object.values(signs)) / n > 0.45) F('one answer wins too often ' + S(signs));
      }
      const often = [...drawn].sort((a, b) => b[1] - a[1])[0];
      if (seen.size > 20 && often[1] / SEEDS > 0.1) W2('one question is ' + Math.round(100 * often[1] / SEEDS) + '% of all draws', often[0]);
      if (stop + '.' + stage === '24.5' && !answers.has('"<"')) W2('"<" is never the answer');
    }
  }
  if (slug === 'fill-and-sail') {
    const made = new Set([2, 3, 4].flatMap(s => Q.all(13, s)).map(q => q.a + q.b));
    R(11, 20).filter(t => !made.has(t)).forEach(t => report('FAIL', 'fill-and-sail stop 13 stages 2-4', 'no sum ever makes ' + t + ' (design: up to 20)'));
  }
}
Object.keys(tested).forEach(s => console.log(s.padEnd(18), tested[s].asked + ' questions, ' + tested[s].different + ' different, ' + tested[s].tries + ' answers tried'));
if (verbose) console.log('Right plank, % by size (smallest first) | by position; and answer mixes:\n' + figures.join('\n'));
let bad = 0;
[...found].sort((a, b) => a[0] < b[0] ? -1 : 1).forEach(([k, v]) => { if (k.startsWith('FAIL')) bad++; console.log(k + ' (' + v.n + ')' + (v.eg === undefined ? '' : '\n     e.g. ' + (S(v.eg) || '').slice(0, verbose ? 2000 : 260))); });
console.log(bad ? 'FAIL: ' + bad + ' kinds of fault' : 'PASS');
process.exitCode = bad ? 1 : 0;
