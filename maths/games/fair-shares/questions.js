// Fair Shares: question-making only. Node and page (FAIR_SHARES_QUESTIONS).
// kind 'share' {total, plates}: answer {plates:[biscuits on each], left: number over}.
// kind 'double' {n}: n + n, answer number.   kind 'groups' {total, size}: answer [size, size, ...] (each group).
// kind 'rows' {rows, cols}: answer [cols, cols, ...] (one entry per row).
// kind 'total' {groups, size} answer total; 'howmany' {total, size} answer number of groups;
// kind 'each' {total, groups} answer size of each.
// kind 'sign' {numbers:[x,y,z]}: put signs in x _ y _ z. Answer ['×','='] (or ÷, or = first): any true sentence.
// kind 'turn' {a, b, c, d}: a × b beside c × d (the tray turned, sometimes a row more or fewer).
// kind 'sharing' {a, b}: a shared by b beside b shared by a (the smaller shared by the bigger runs out).
//   Both answer '<' | '=' | '>'.   kind 'parity' {n}: answer 'odd' | 'even'.
// Stop 8: 1 between two, 1-10; 2 doubles; 3 among three or four.
// Stop 18: 1 share; 2 make groups; 3 rows.   Stop 29: 1 total; 2 how many; 3 each; 4 signs; 5 turn; 6 sharing; 7 odd/even.
(function (root) {
  function share(total, plates) { return { kind: 'share', total: total, plates: plates }; }
  function table(make) {
    return function () {
      return [2, 5, 10].map(function (t) { return { w: 1, list: range(1, 12).map(function (k) { return make(t, k); }) }; });
    };
  }
  var STAGES = {
    8: [function () { return range(1, 10).map(function (n) { return share(n, 2); }); },
        function () { return range(1, 5).map(function (n) { return { kind: 'double', n: n }; }); },
        function () { return [share(6, 3), share(9, 3), share(8, 4)]; }],
    18: [function () {
           var l = [];
           [2, 4, 5].forEach(function (p) { range(6, 20).forEach(function (n) { if (n % p === 0) l.push(share(n, p)); }); });
           return l;
         },
         function () {
           return [[2, 20], [5, 30], [10, 50]].map(function (g) {
             return { w: 1, list: range(g[0], g[1], g[0]).map(function (n) { return { kind: 'groups', total: n, size: g[0] }; }) };
           });
         },
         function () {
           var l = [];
           range(1, 5).forEach(function (r) { range(1, 5).forEach(function (c) { l.push({ kind: 'rows', rows: r, cols: c }); }); });
           return l;
         }],
    29: [table(function (t, k) { return { kind: 'total', groups: k, size: t }; }),
         table(function (t, k) { return { kind: 'howmany', total: k * t, size: t }; }),
         table(function (t, k) { return { kind: 'each', total: k * t, groups: t }; }),
         function () {
           var times = table(function (t, k) { return { kind: 'sign', numbers: [k, t, k * t] }; })();
           var by = table(function (t, k) { return { kind: 'sign', numbers: [k * t, t, k] }; })();
           return times.concat(by);
         },
         function () {                  // the turned tray, sometimes with a row more or fewer
           var same = [], less = [], more = [];
           function add(a, b) {
             same.push({ kind: 'turn', a: a, b: b, c: b, d: a });
             // change the number that isn't 2, 5 or 10, so both sides stay table facts
             var first = [2, 5, 10].indexOf(a) >= 0, n = first ? b : a;
             function nudged(m) { return { kind: 'turn', a: a, b: b, c: first ? m : b, d: first ? a : m }; }
             if (n < 12) less.push(nudged(n + 1));
             if (n > 1) more.push(nudged(n - 1));
           }
           [2, 5, 10].forEach(function (t) { range(1, 12).forEach(function (k) {
             if (k !== t && !([2, 5, 10].indexOf(k) >= 0 && k > t)) { add(k, t); add(t, k); }
           }); });
           return [{ w: 1, list: same }, { w: 1, list: less }, { w: 1, list: more }];
         },
         function () {
           var fits = [], out = [], seen = {};
           [2, 5, 10].forEach(function (t) { range(2, 12).forEach(function (k) {
             if (!seen[k * t + '/' + t]) {
               seen[k * t + '/' + t] = 1;
               fits.push({ kind: 'sharing', a: k * t, b: t }); out.push({ kind: 'sharing', a: t, b: k * t });
             }
           }); });
           var level = [2, 5, 10].map(function (n) { return { kind: 'sharing', a: n, b: n }; });
           return [{ w: 1, list: fits }, { w: 1, list: out }, { w: 1, list: level }];
         },
         function () { return range(1, 100).map(function (n) { return { kind: 'parity', n: n }; }); }]
  };
  function fill(len, v) { return range(1, len).map(function () { return v; }); }
  function sign(x, y) { return x < y ? '<' : x > y ? '>' : '='; }
  // The same answer whatever order its keys come in.
  function plain(x) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) return JSON.stringify(x);
    return Object.keys(x).sort().map(function (k) { return k + ':' + plain(x[k]); }).join();
  }
  function answer(q) {
    switch (q.kind) {
      case 'share': return { plates: fill(q.plates, Math.floor(q.total / q.plates)), left: q.total % q.plates };
      case 'double': return 2 * q.n;
      case 'groups': return fill(q.total / q.size, q.size);
      case 'rows': return fill(q.rows, q.cols);
      case 'total': return q.groups * q.size;
      case 'howmany': return q.total / q.size;
      case 'each': return q.total / q.groups;
      case 'sign': var n = q.numbers; return n[0] * n[1] === n[2] ? ['×', '='] : ['÷', '='];
      case 'turn': return sign(q.a * q.b, q.c * q.d);
      case 'sharing': return sign(q.a / q.b, q.b / q.a);
      case 'parity': return q.n % 2 ? 'odd' : 'even';
    }
  }
  function isRight(q, a) {
    if (q.kind === 'sign') {
      var n = q.numbers, op = function (x, s, y) { return s === '×' ? x * y : s === '÷' ? x / y : NaN; };
      return Array.isArray(a) && a.length === 2 &&
        (a[1] === '=' && op(n[0], a[0], n[1]) === n[2] || a[0] === '=' && op(n[1], a[1], n[2]) === n[0]);
    }
    return plain(a) === plain(answer(q));
  }
  function slip(q) {
    var right = answer(q);
    switch (q.kind) {
      case 'share':       // dealt unequally
        if (right.plates[0] > 0) { right.plates[0]++; right.plates[1]--; } else { right.plates[0] = 1; right.left = 0; }
        return right;
      case 'groups': case 'rows': return right.concat(1);
      case 'total': return q.groups + q.size === right ? right + 1 : q.groups + q.size;     // 5 × 2 = 7
      case 'sign': return ['=', '='];
      case 'turn': case 'sharing': return right === '=' ? '>' : '=';
      case 'parity': return right === 'odd' ? 'even' : 'odd';
      default: return right + 1;
    }
  }

  // ---- same in every file: lists, seeds, export ----
  var cache = {};
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function range(a, b, step) { var l = []; for (var i = a; i <= b; i += step || 1) l.push(i); return l; }
  function rng(seed) { var s = Math.imul((seed >>> 0) + 1, 2654435761) >>> 0; s = (s ^ (s >>> 15)) >>> 0; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function shuffled(list, seed) {
    var r = rng(seed), l = list.slice();
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function groups(stop, stage) {
    var key = stop + ':' + stage, f = STAGES[stop] && STAGES[stop][stage - 1];
    if (!f) return null;
    if (!cache[key]) { var g = f(); cache[key] = g[0] && g[0].list ? g : [{ w: 1, list: g }]; }
    return cache[key];
  }
  // Walks the whole list in a mixed-up order before anything comes back.
  function pick(list, i) {
    var n = list.length, step = Math.max(1, Math.round(n * 0.618));
    while (gcd(step, n) > 1) step++;
    return list[(i % n) * step % n];
  }
  var Q = {
    stages: function (stop) { return STAGES[stop] ? STAGES[stop].length : 0; },
    all: function (stop, stage) {
      var g = groups(stop, stage);
      if (!g) return [];
      var l = [].concat.apply([], g.map(function (x) { return x.list; }));
      if (l.length > 5000) l = range(0, 4999).map(function (i) { return l[Math.floor(i * l.length / 5000)]; });
      return copy(l);
    },
    // Weighted groups keep the mix the design asks for (say, one in three).
    make: function (stop, stage, seed) {
      var g = groups(stop, stage);
      if (!g) return null;
      var s = Math.floor(Math.abs(seed)) || 0, total = g.reduce(function (t, x) { return t + x.w; }, 0);
      var slot = s % total, cycle = Math.floor(s / total);
      for (var i = 0; slot >= g[i].w; i++) slot -= g[i].w;
      return copy(pick(g[i].list, cycle * g[i].w + slot));
    },
    isRight: function (q, a) { return a !== null && a !== undefined && isRight(q, a); },
    answer: function (q) { return copy(answer(q)); },
    slip: function (q) { return copy(slip(q)); }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Q;
  else root.FAIR_SHARES_QUESTIONS = Q;
})(this);
