// Tests every maths question: node channel/projects/maths-pilot/check_questions.js
// For every game, stop and stage: answer() is right, slip() is not, ranges hold, make() repeats nothing.
// The ranges below are written from DESIGN.md section 4, separately from the generators.
const path = require('path');
const maths = path.join(__dirname, '../../../maths');
const stops = require(path.join(maths, 'kit/stops.js'));
const { makeRound } = require(path.join(maths, 'kit/play.js'));
const load = (slug, file) => require(path.join(maths, 'games', slug, file || 'questions.js'));

let failures = 0, checked = 0;
const fail = (where, what, q) => { if (++failures <= 30) console.log('FAIL', where, what, q ? JSON.stringify(q).slice(0, 200) : ''); };
const In = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const u = q => q.n % 10;
const two = (a, b) => In(a, 10, 99) && In(b, 10, 99);
const cross = row => new Set(row.map(n => Math.floor(n / 10))).size > 1;
const filled = (q, Q) => { const a = Q.answer(q); let i = 0; return q.row.map(x => x === null ? a[i++] : x); };
const stepsBy = (r, d) => r.every((v, i) => !i || v - r[i - 1] === d);

// RULES[slug][stop][stage-1](q, Q) -> true when the question is inside the stage's range
const RULES = {
  'all-aboard': {
    1: [1, 2, 3].map(() => q => In(q.n, 1, 5)),
    5: [q => In(q.n, 6, 10) && q.boats === 1, q => In(q.n, 11, 20) && q.boats === 2, q => q.kind === 'honks' && In(q.n, 2, 6)],
    11: [q => q.kind === 'word' ? In(q.n, 1, 20) && !!q.word : In(q.n, 11, 20), q => q.n % 10 === 0 && In(q.n, 20, 100), q => In(q.n, 21, 100) && q.tens * 10 + q.ones === q.n],
    22: [q => q.kind === 'boats' && (In(q.n, 21, 100) || q.n === 13), q => q.kind === 'word' && In(q.n, 21, 100), q => q.kind === 'twoways' && In(q.n, 21, 59)]
  },
  'whos-hiding': {
    4: [q => In(q.whole, 3, 5)],
    7: [q => In(q.whole, 6, 10) && (q.seen === 5 || q.hidden === 5), q => q.seen === q.hidden && In(q.hidden, 3, 5), q => q.whole === 10, q => In(q.whole, 6, 9)],
    12: [q => In(q.whole, 11, 20) && (q.form === 'add' ? q.seen === 10 : q.hidden === 10), q => In(q.whole, 11, 20)],
    25: [q => In(q.whole, 1, 20), q => q.whole % 10 === 0 && In(q.whole, 20, 100) && q.hidden === q.small.hidden * 10 && q.seen === q.small.seen * 10,
      q => In(q.seen, 21, 89) && q.whole % 10 === 0 && In(q.hidden, 1, 9), q => In(q.whole, 2, 20) && q.a + q.b === q.whole && q.hidden === q.a && q.seen === q.b]
  },
  'two-ropes': {
    6: [d => d >= 3, d => d === 2, d => d === 1, d => d <= 1].map(t => q => In(q.left, 1, 10) && In(q.right, 1, 10) && t(Math.abs(q.left - q.right)))
      .concat(q => In(q.have, 1, 10) && In(q.target, 1, 10) && q.have !== q.target, q => In(q.n, 1, 9)),
    14: [q => In(q.a + q.b, 2, 10) && In(q.a + q.b - q.c, 1, 9), q => In(q.a + q.b, 11, 20) && In(q.a + q.b - q.c, 1, 19),
      q => new Set(q.towers).size === 3 && q.towers.every(t => In(t, 1, 20)), q => In(q.n, 1, 99)],
    24: [q => In(q.a, 0, 100) && In(q.b, 0, 100)].concat([3, 4].map(n => q => q.numbers.length === n && new Set(q.numbers).size === n && q.numbers.every(x => In(x, 0, 100))),
      q => { const lo = q.what === 'height' ? 10 : 1; return In(q.a, lo, 100) && In(q.b, lo, 100) && !!q.unit; },
      q => In(q.a, 1, 10) && In(q.b, 1, 10) && q.a !== q.b)
  },
  'fill-and-sail': {
    13: [q => q.a + q.b <= 10, q => In(q.a, 11, 19) && q.a % 10 + q.b <= 9, q => q.a === 9 && In(q.b, 2, 9),
      q => In(q.a + q.b, 11, 20) && (q.a + q.b === 20 || In(q.a, 2, 9) && In(q.b, 2, 9)),
      q => q.kind === 'take' && In(q.a, 1, 10) && In(q.b, 0, q.a), q => q.kind === 'take' && In(q.a, 11, 20) && In(q.b, 0, q.a),
      q => q.kind === 'missing' && In(q.result, 0, 20) && In(q.b, 1, 20) && q.result + q.b <= 20],
    26: [...[[1, false], [1, true], [-1, false], [-1, true]].map(([s, over]) => q => In(q.a, 21, 99) && In(q.b, 1, 9) && q.a % 10 > 0 &&
        q.kind === (s > 0 ? 'add' : 'take') && (s > 0 ? (q.a % 10 + q.b >= 10) === over && q.a + q.b <= 100 : (q.b > q.a % 10) === over)),
      q => q.b % 10 === 0 && In(q.b, 10, 80) && In(q.kind === 'add' ? q.a + q.b : q.a - q.b, 1, 100),
      q => [q.a, q.b, q.c].every(x => In(x, 1, 9)) && In(q.a + q.b + q.c, 6, 27)],
    27: [q => two(q.a, q.b) && q.a + q.b <= 100 && q.a % 10 + q.b % 10 <= 9, q => two(q.a, q.b) && q.a + q.b <= 100 && q.a % 10 + q.b % 10 >= 10,
      q => two(q.a, q.b) && q.a > q.b && q.a % 10 >= q.b % 10, q => two(q.a, q.b) && q.a > q.b && q.a % 10 < q.b % 10]
  },
  'mend-the-jetty': {
    3: [['AB'], ['ABB', 'AAB'], ['ABC']].map(t => q => t.includes(q.type) && q.planks.length === 5),
    9: [[0, 10], [10, 20], [20, 30]].map(([a, b]) => (q, Q) => q.gaps.length === 1 && filled(q, Q).every(n => In(n, a, b)) && stepsBy(filled(q, Q), 1))
      .concat((q, Q) => In(q.n, 0, 30) && In(Q.answer(q), 0, 30)),
    10: [1, -1].map(d => (q, Q) => { const r = filled(q, Q); return r.length === 5 && In(q.gaps.length, 1, 2) && stepsBy(r, d) && r.every(n => In(n, 0, 110)); }),
    16: [1, -1].map(d => (q, Q) => { const r = filled(q, Q), s = Math.abs(q.step); return [2, 5, 10].includes(s) && q.step === d * s && stepsBy(r, q.step) && r.every(n => n % s === 0 && In(n, 0, { 2: 20, 5: 60, 10: 100 }[s])); }),
    23: [1, -1].map(d => (q, Q) => q.step === 3 * d && stepsBy(filled(q, Q), q.step) && filled(q, Q).every(n => n % 3 === 0 && In(n, 0, 36)))
      .concat((q, Q) => { const s = Math.abs(q.step); return [2, 5].includes(s) && stepsBy(filled(q, Q), q.step) && filled(q, Q).every(n => n % s === 0 && In(n, 0, s === 2 ? 24 : 60)); },
        (q, Q) => { const r = filled(q, Q); return Math.abs(q.step) === 10 && stepsBy(r, q.step) && (q.step > 0 ? In(r[0], 1, 99) : In(r[0], 11, 99) && r.every(n => n >= 0)); },
        q => (q.lo === 0 && (q.hi === 20 && q.tol === 1 || q.hi === 100 && q.tol === 5)) && In(q.n, q.lo + 1, q.hi - 1),
        q => q.tol === 1 && (q.lo === 20 && q.hi === 30 || q.lo === 40 && q.hi === 60) && In(q.n, q.lo + 1, q.hi - 1),
        q => q.kind === 'pattern' && ['continue', 'gap'].includes(q.task), q => q.kind === 'turn' && q.row.filter(x => x === null).length === 1)
  },
  'fair-shares': {
    8: [q => q.plates === 2 && In(q.total, 1, 10), q => In(q.n, 1, 5), q => ['6/3', '9/3', '8/4'].includes(q.total + '/' + q.plates)],
    18: [q => In(q.total, 6, 20) && [2, 4, 5].includes(q.plates) && q.total % q.plates === 0,
      q => [2, 5, 10].includes(q.size) && q.total % q.size === 0 && q.total <= { 2: 20, 5: 30, 10: 50 }[q.size], q => In(q.rows, 1, 5) && In(q.cols, 1, 5)],
    29: [q => [2, 5, 10].includes(q.size) && In(q.groups, 1, 12), q => [2, 5, 10].includes(q.size) && In(q.total / q.size, 1, 12),
      q => [2, 5, 10].includes(q.groups) && In(q.total / q.groups, 1, 12), q => q.numbers.length === 3,
      q => [[q.a, q.b], [q.c, q.d]].every(p => p.some(x => [2, 5, 10].includes(x)) && p.every(x => In(x, 1, 12))) && q.a !== q.b,
      q => [q.a, q.b].some(x => [2, 5, 10].includes(x)) && (q.a % q.b === 0 || q.b % q.a === 0), q => In(q.n, 1, 100)]
  },
  'cut-the-cake': {
    19: [q => q.parts === 2, q => q.parts === 4, q => q.left.length > 2 && q.right.length > 2,
      q => q.total % q.parts === 0 && (q.parts === 2 ? In(q.total, 2, 20) : q.parts === 4 && In(q.total, 4, 20))],
    30: [q => [3, 4].includes(q.parts) && q.take < q.parts && (q.kind === 'shape' || [12, 24].includes(q.cm)),
      q => q.take === 1 && q.total % q.parts === 0 && (q.parts === 3 ? In(q.total, 3, 30) : q.parts === 4 && In(q.total, 4, 40)),
      q => [2, 3].includes(q.take) && q.parts === 4 && q.total % 4 === 0 && In(q.total, 4, 40),
      q => q.total % q.parts === 0 && In(q.total, 2, 40), q => q.kind === 'cover' || (q.kind === 'write' && q.total % 4 === 0 && ((q.take === 2 && q.parts === 4 && q.total <= 40) || (q.take === 1 && q.parts === 2 && q.total <= 20)))]
  },
  'shell-shop': {
    17: [[1, 2, 5, 10], [20, 50], [100, 200, 500, 1000, 2000, 5000]].map(n => q => q.kind === 'match' ? n.includes(q.price) : q.coins.some(c => n.includes(c))),
    28: [q => In(q.price, 3, 20), q => In(q.price, 21, 99), q => q.price % 100 === 0 && In(q.price, 300, 5000),
      q => In(q.price, 3, 99) || In(q.price, 300, 5000), q => q.items.length === 2 && q.items[0] + q.items[1] <= 50,
      q => [10, 20, 50].includes(q.paid) && In(q.price, 1, q.paid - 1), q => q.paid === 100 && q.price % 5 === 0 && In(q.price, 5, 95)]
  },
  'lighthouse-clock': (() => {
    const gap = q => { const d = ((q.start.h * 60 + q.start.m) - (q.h * 60 + q.m) + 1440) % 720; return Math.min(d, 720 - d); };
    const time = ms => q => In(q.h, 1, 12) && ms.includes(q.m) && In(gap(q), 1, 120);
    const mins = q => q.lengths.every(m => In(m, 5, 60));
    return {
      21: [q => q.cards.length === 3, q => q.cards.length === 4, q => q.kind === 'day', time([0]), time([30]), q => [0, 30].includes(q.m) && In(q.h, 1, 12)],
      31: [time([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), time([15, 45]), time([35, 40, 50, 55]), mins, q => q.kind === 'fact']
    };
  })(),
  'build-a-boat': {
    2: [[2], [3, 4], [5, 6]].map(n => q => n.includes(q.tray.length) && new Set(q.outline).size === q.outline.length)
      .concat(q => q.tray.length === 2 && q.tray.every(p => /tri/.test(p)), q => !!q.done),
    15: [['circle', 'triangle', 'square', 'rectangle'], ['cube', 'cuboid', 'sphere', 'pyramid']].map(n => q => n.includes(q.name) && q.tray.every(t => n.includes(t.shape))),
    32: [q => In(q.sides, 3, 6) && q.points.length === q.sides, q => q.cells.every(([x, y]) => In(x, 0, 2) && In(y, 0, 3)),
      q => !q.solid || ['cube', 'cuboid', 'square pyramid', 'cylinder'].includes(q.solid), q => ['cube', 'cuboid', 'square pyramid'].includes(q.solid), q => q.items.length === 6]
  },
  'turn-and-go': {
    20: [q => ['above', 'below', 'left', 'right', 'between'].includes(q.where), q => In(q.steps, 1, 3), q => In(q.quarters, 1, 4)],
    33: [[4, 3, 2, 3], [6, 5, 4, 6]].map(([size, far, lo, hi]) => (q, Q) => q.size === size && q.max === hi && In(Q.answer(q).length, lo, hi) &&
        q.deck.filter(c => c[0] === 'F').length === far).concat((q, Q) => In(Q.answer(q), 1, 4))
  },
  'catch-of-the-day': {
    34: [['blocks', [3], 10], ['blocks', [4], 10], ['tallies', [4], 20], ['table', [4], 20], ['pictures', [3, 4], 50], [null, [3, 4], 50]].map(([chart, n, top]) => q =>
      (!chart || q.chart === chart) && n.includes(q.counts.length) && q.counts.every(c => In(c, 1, q.chart === 'blocks' ? 10 : top)) &&
      new Set(q.counts).size === q.counts.length && (q.chart !== 'pictures' || [2, 5, 10].includes(q.worth) && q.counts.reduce((a, b) => a + b) <= 50 &&
        q.pictures.every(p => Number.isInteger(p) || p % 1 === 0.5 && q.worth !== 5)) &&
      (q.ask !== 'more' || In(q.counts[q.of[0]] - q.counts[q.of[1]], 1, 10)))
  }
};

// Other right answers that must be accepted too: returns [answers to accept, answers to refuse].
const OTHERS = {
  'shell-shop': q => q.kind === 'make' ? [[Array(Math.min(q.price, 200)).fill(1).concat(q.price > 200 ? [q.price - 200] : [])].filter(() => q.price <= 200), [[q.price + 1]]] : null,
  'cut-the-cake': q => {
    if (q.kind !== 'cut' || q.done) return null;
    const line = a => { const c = Math.cos(a), s = Math.sin(a), r = 0.5 / (q.shape === 'circle' ? 1 : Math.max(Math.abs(c), Math.abs(s))); return [0.5 - r * c, 0.5 - r * s, 0.5 + r * c, 0.5 + r * s]; };
    const good = q.parts === 2 ? [0.3, 1.2, 2.5].map(a => [line(a)]) : [[line(0.4), line(0.4 + Math.PI / 2)]].filter(() => q.shape !== 'rectangle');
    return [good, [[], [[0.2, 0, 0.2, 1]], [[0.5, 0, 0.5, 0.6]]]];
  },
  'turn-and-go': q => q.kind === 'turn' ? [[Array(q.quarters).fill('L'), Array(q.quarters).fill('R')], [Array(q.quarters % 4 + 1).fill('R')]] : null,
  'build-a-boat': q => q.kind === 'fit' ? [[q.solution.slice().reverse()], [[]]] : null,
  'fair-shares': q => q.kind === 'sign' && q.numbers[1] === 1 ? [[['×', '='], ['÷', '=']], []] : null,
  'all-aboard': (q, Q) => q.kind === 'twoways' ? [[Q.answer(q).reverse()], [[Q.answer(q)[0], Q.answer(q)[0]]]] : null
};

function question(Q, rule, q, where) {
  checked++;
  try {
    if (!rule(q, Q)) fail(where, 'out of range', q);
    if (!Q.isRight(q, Q.answer(q))) fail(where, 'answer() not accepted', q);
    const s = Q.slip(q);
    if (s === undefined || Q.isRight(q, s)) fail(where, 'slip() accepted', q);
    if (Q.isRight(q, null) || Q.isRight(q, undefined)) fail(where, 'empty answer accepted', q);
  } catch (e) { fail(where, e.message, q); }
}

const counts = {};
for (const s of stops) {
  const files = s.slug === 'all-aboard' ? [s.stop === 1 ? 'questions.js' : 'questions-more.js'] : ['questions.js'];
  const Q = Object.assign({}, load(s.slug, files[0]));
  if (s.stop === 1) { Q.answer = q => q.n; Q.slip = q => q.n - 1; }   // the first piece has neither
  const n = Q.stages(s.stop), rules = (RULES[s.slug] || {})[s.stop] || [];
  if (!n || n !== rules.length) { fail(s.slug + ' ' + s.stop, 'stages ' + n + ', expected ' + rules.length); continue; }
  for (let stage = 1; stage <= n; stage++) {
    const where = `${s.slug} stop ${s.stop} stage ${stage}`, all = Q.all(s.stop, stage), rule = rules[stage - 1];
    (counts[s.slug] = counts[s.slug] || {})[s.stop] = (counts[s.slug][s.stop] || []).concat(all.length);
    if (!all.length || all.length > 5000) fail(where, 'all() has ' + all.length);
    if (new Set(all.map(q => JSON.stringify(q))).size !== all.length) fail(where, 'all() repeats');
    all.forEach(q => question(Q, rule, q, where));
    const other = OTHERS[s.slug];
    if (other) all.filter((q, i) => i % Math.ceil(all.length / 60) === 0).forEach(q => {
      const o = other(q, Q);
      if (!o) return;
      o[0].forEach(a => { if (!Q.isRight(q, a)) fail(where, 'other right answer refused ' + JSON.stringify(a), q); });
      o[1].forEach(a => { if (Q.isRight(q, a)) fail(where, 'wrong answer accepted ' + JSON.stringify(a), q); });
    });
    // make(): valid questions, no early repeats, and full rounds with none
    const first = [];
    for (let seed = 0; seed < 24; seed++) { const q = Q.make(s.stop, stage, seed * 977 + seed); question(Q, rule, q, where + ' make'); }
    for (let seed = 0; seed < Math.min(5, all.length); seed++) first.push(JSON.stringify(Q.make(s.stop, stage, seed)));
    if (s.stop !== 1 && new Set(first).size !== first.length) fail(where, 'make() repeats in seeds 0-4');
    for (const seed of [1, 12345, 987654321, Date.now()]) {
      const round = makeRound(Q, s.stop, stage, n, seed);
      const want = Math.min(6, all.length);   // the two from an earlier stage may be the same sum
      if (s.stop !== 1 && round.length < want) fail(where, `round of ${round.length}, wanted ${want}`);
      if (new Set(round.map(q => JSON.stringify(q))).size !== round.length) fail(where, 'round repeats');
    }
  }
}
for (const [slug, byStop] of Object.entries(counts))
  console.log(slug.padEnd(17), Object.entries(byStop).map(([st, c]) => `${st}: ${c.join(' ')}`).join(' | '));
console.log(failures ? `${failures} FAILURES` : `All ${checked} checks of questions passed.`);
process.exit(failures ? 1 : 0);
