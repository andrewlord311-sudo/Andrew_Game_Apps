// Two Ropes: question-making only. Node and page (TWO_ROPES_QUESTIONS).
// Stop 6: stages 1-4 {kind:'pick', left, right, ask:'more'|'fewer', spread:null|'left'|'right'}
//   (difference 3+, 2, 1, then 0 mixed with 1; spread = that row is stretched out, the other bunched). Answer 'left'|'right'|'same'.
//   5 {kind:'match', have, target} answer: Bobs in the tower after adding or removing (number).
//   6 {kind:'one', n:1-9, ask:'more'|'less'} answer: number.
// Stop 14: 1,2 {kind:'gap', a, b, c}: a + b = ? + c (totals to 10, then 11-20). Answer: number.
//   3 {kind:'three', towers:[x,y,z], ask:'most'|'least'} answer: tower index 0-2.
//   4 {kind:'one', n:1-99, ask} answer: number.
// Stop 24: 1 {kind:'compare', a, b} answer '<'|'>'|'='.  2,3 {kind:'order', numbers:[3 or 4]} answer: smallest first.
//   4 {kind:'measure', what:'height'|'mass'|'capacity', unit, a, b} answer '<'|'>'|'='.
//   5 {kind:'sums', op:'+'|'−', a, b}: "a op b" beside "b op a". Answer '<'|'>'|'='.
(function (root) {
  function sign(a, b) { return a < b ? '<' : a > b ? '>' : '='; }
  function picks(test) {
    return function () {
      var same = [], tricky = [];
      range(1, 10).forEach(function (l) {
        range(1, 10).forEach(function (r) {
          if (!test(Math.abs(l - r))) return;
          ['more', 'fewer'].forEach(function (ask) {
            same.push({ kind: 'pick', left: l, right: r, ask: ask, spread: null });
            // the smaller row is the long one; when level, either
            (l < r ? ['left'] : r < l ? ['right'] : ['left', 'right']).forEach(function (s) {
              tricky.push({ kind: 'pick', left: l, right: r, ask: ask, spread: s });
            });
          });
        });
      });
      return [{ w: 1, list: same }, { w: 1, list: tricky }];
    };
  }
  function ones(a, b) {
    var l = [];
    range(a, b).forEach(function (n) { l.push({ kind: 'one', n: n, ask: 'more' }, { kind: 'one', n: n, ask: 'less' }); });
    return l;
  }
  function gaps(lo, hi) {
    return function () {
      var l = [];
      range(lo, hi).forEach(function (t) {
        range(1, t - 1).forEach(function (a) { range(1, t - 1).forEach(function (c) { l.push({ kind: 'gap', a: a, b: t - a, c: c }); }); });
      });
      return l;
    };
  }
  // Pairs of different numbers in lo..hi, with one "=" question in five.
  function pairs(lo, hi, extra) {
    var diff = [], level = [], r = rng(lo * 1000 + hi + (extra.what || '').length), seen = {};
    function q(a, b) { var o = {}; for (var k in extra) o[k] = extra[k]; o.a = a; o.b = b; return o; }
    while (diff.length < 1200) {
      var a = lo + Math.floor(r() * (hi - lo + 1)), b = lo + Math.floor(r() * (hi - lo + 1));
      if (a !== b && !seen[a + ',' + b]) { seen[a + ',' + b] = 1; diff.push(q(a, b)); }
    }
    range(lo, hi).forEach(function (n) { level.push(q(n, n)); });
    return [{ w: 4, list: diff }, { w: 1, list: level }];
  }
  function orders(n) {
    return function () {
      var l = [], seen = {}, r = rng(n);
      while (l.length < 600) {
        var x = [];
        while (x.length < n) { var v = Math.floor(r() * 101); if (x.indexOf(v) < 0) x.push(v); }
        var key = x.slice().sort().join();
        var sorted = x.slice().sort(function (p, s) { return p - s; });
        if (!seen[key] && x.join() !== sorted.join()) { seen[key] = 1; l.push({ kind: 'order', numbers: x }); }
      }
      return l;
    };
  }
  var STAGES = {
    6: [picks(function (d) { return d >= 3; }), picks(function (d) { return d === 2; }),
        picks(function (d) { return d === 1; }), function () {      // level rows, mixed with rows one apart so "same" is not a habit
          var level = picks(function (d) { return d === 0; })(), close = picks(function (d) { return d === 1; })();
          var all = close[0].list.concat(close[1].list);
          function side(s) { return all.filter(function (q) { return answer(q) === s; }); }
          return [{ w: 1, list: level[0].list.concat(level[1].list) }, { w: 1, list: side('left') }, { w: 1, list: side('right') }];
        },
        function () {
          var l = [];
          range(1, 10).forEach(function (h) { range(1, 10).forEach(function (t) { if (h !== t) l.push({ kind: 'match', have: h, target: t }); }); });
          return l;
        },
        function () { return ones(1, 9); }],
    14: [gaps(2, 10), gaps(11, 20),
         function () {
           var l = [];
           range(1, 20).forEach(function (x) { range(1, 20).forEach(function (y) { range(1, 20).forEach(function (z) {
             if (x !== y && y !== z && x !== z) l.push({ kind: 'three', towers: [x, y, z], ask: (x + y + z) % 2 ? 'most' : 'least' });
           }); }); });
           return l;
         },
         function () { return ones(1, 99); }],
    24: [function () { return pairs(0, 100, { kind: 'compare' }); }, orders(3), orders(4),
         function () {
           var g = [];
           [['height', 'cm', 10], ['mass', 'kg', 1], ['capacity', 'litres', 1]].forEach(function (m) {
             g = g.concat(pairs(m[2], 100, { kind: 'measure', what: m[0], unit: m[1] }));
           });
           return g;
         },
         function () {
           var add = [], more = [], less = [];
           range(1, 10).forEach(function (a) { range(1, 10).forEach(function (b) {
             if (a !== b) add.push({ kind: 'sums', op: '+', a: a, b: b });
             if (a !== b) (a > b ? more : less).push({ kind: 'sums', op: '−', a: a, b: b });
           }); });
           return [{ w: 1, list: add }, { w: 1, list: more }, { w: 1, list: less }];
         }]
  };
  function answer(q) {
    if (q.kind === 'pick') {
      if (q.left === q.right) return 'same';
      return (q.left > q.right) === (q.ask === 'more') ? 'left' : 'right';
    }
    if (q.kind === 'match') return q.target;
    if (q.kind === 'one') return q.n + (q.ask === 'more' ? 1 : -1);
    if (q.kind === 'gap') return q.a + q.b - q.c;
    if (q.kind === 'three') return q.towers.indexOf((q.ask === 'most' ? Math.max : Math.min).apply(null, q.towers));
    if (q.kind === 'order') return q.numbers.slice().sort(function (a, b) { return a - b; });
    if (q.kind === 'sums') return q.op === '+' ? '=' : sign(q.a - q.b, q.b - q.a);
    return sign(q.a, q.b);
  }
  function isRight(q, a) {
    var right = answer(q);
    return q.kind === 'order' ? Array.isArray(a) && a.join() === right.join() : a === right;
  }
  function slip(q) {
    if (q.kind === 'pick') return q.left === q.right ? q.spread || 'left' : answer(q) === 'left' ? 'right' : 'left';
    if (q.kind === 'match') return q.target + (q.have > q.target ? 1 : -1);
    if (q.kind === 'one') return q.n + (q.ask === 'more' ? -1 : 1);
    if (q.kind === 'gap') return q.a + q.b;                       // writes 7 in 3 + 4 = ? + 2
    if (q.kind === 'three') return (answer(q) + 1) % 3;
    if (q.kind === 'order') return answer(q).reverse();
    return answer(q) === '=' ? '>' : '=';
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
  else root.TWO_ROPES_QUESTIONS = Q;
})(this);
