// Fill and Sail: question-making only. Node and page (FILL_AND_SAIL_QUESTIONS).
// Every question: {kind:'add'|'take'|'three'|'missing', story:bool, unit:null|'cm'|'p', ...}
// 'add' {a, b}; 'take' {a, b} (a - b); 'three' {a, b, c} added; 'missing' {result, b}: result = ? - b.
// story true = picture story, no written sum. Answer: the number set on the harbour sign.
// Stop 13: 1 a+b to 10; 2 teens not crossing ten; 3 9+2 to 9+9; 4 other sums crossing ten to 20;
//          5 take from 1-10; 6 take from 11-20; 7 'missing'.
// Stop 26: 1 34+5; 2 38+5; 3 48-6; 4 42-6; 5 add or take 10-80; 6 three one-digit numbers.
// Stop 27: 1 two-digit + two-digit, no new ten; 2 new ten; 3 take, no boat opened; 4 boat opened.
(function (root) {
  function sum(kind, a, b) { return { kind: kind, a: a, b: b, story: false, unit: null }; }
  function sums(kind, as, bs, test) {
    var l = [];
    as.forEach(function (a) { bs.forEach(function (b) { if (!test || test(a, b)) l.push(sum(kind, a, b)); }); });
    return l;
  }
  function withStories(make) {          // one in three is a picture story
    return function () {
      var l = make(), s = l.filter(function (q, i) { return i % 2 === 0; }).map(function (q) { var p = copy(q); p.story = true; return p; });
      return [{ w: 2, list: l }, { w: 1, list: s }];
    };
  }
  function withUnits(make) {            // cm or p in one in four
    return function () {
      var l = make(), u = l.filter(function (q, i) { return i % 3 === 0; }).map(function (q, i) { var p = copy(q); p.unit = i % 2 ? 'p' : 'cm'; return p; });
      return [{ w: 3, list: l }, { w: 1, list: u }];
    };
  }
  var D = range(1, 9), TWO = range(10, 99);
  function ones(n) { return n % 10; }
  var STAGES = {
    13: [function () {           // 2 + 1 comes first, then no more often than any other
           var rest = sums('add', range(0, 10), range(0, 10), function (a, b) { return a + b <= 10 && !(a === 2 && b === 1); });
           return [sum('add', 2, 1)].concat(rest);
         },
         function () { return sums('add', range(11, 18), range(1, 8), function (a, b) { return ones(a) + b <= 9; }); },
         function () { return sums('add', [9], range(2, 9)); },
         function () {
           var twenty = [sum('add', 10, 10)];
           range(11, 19).forEach(function (a) { twenty.push(sum('add', a, 20 - a), sum('add', 20 - a, a)); });
           return [{ w: 3, list: sums('add', range(2, 8), range(2, 9), function (a, b) { return a + b > 10; }) }, { w: 1, list: twenty }];
         },
         withStories(function () { return sums('take', range(1, 10), range(0, 10), function (a, b) { return b <= a; }); }),
         withStories(function () { return sums('take', range(11, 20), range(0, 20), function (a, b) { return b <= a; }); }),
         function () {
           var l = [];
           range(0, 19).forEach(function (r) { range(1, 20 - r).forEach(function (b) { l.push({ kind: 'missing', result: r, b: b, story: false, unit: null }); }); });
           return l;
         }],
    26: [function () { return sums('add', range(21, 99), D, function (a, b) { return ones(a) && ones(a) + b <= 9; }); },
         function () { return sums('add', range(21, 99), D, function (a, b) { return ones(a) && ones(a) + b >= 10 && a + b <= 100; }); },
         function () { return sums('take', range(21, 99), D, function (a, b) { return ones(a) && b <= ones(a); }); },
         function () { return sums('take', range(21, 99), D, function (a, b) { return ones(a) && b > ones(a); }); },
         function () {
           var b = range(10, 80, 10);
           return [{ w: 1, list: sums('add', range(1, 90), b, function (a, t) { return a + t <= 100; }) },
                   { w: 1, list: sums('take', range(11, 100), b, function (a, t) { return a - t >= 1; }) }];
         },
         function () {
           var ten = [], not = [];
           D.forEach(function (a) { D.forEach(function (b) { D.forEach(function (c) {
             var t = a + b + c;
             if (t < 6 || t > 27) return;
             (a + b === 10 || a + c === 10 || b + c === 10 ? ten : not).push({ kind: 'three', a: a, b: b, c: c, story: false, unit: null });
           }); }); });
           return [{ w: 1, list: ten }, { w: 1, list: not }];
         }],
    27: [withUnits(function () { return sums('add', TWO, TWO, function (a, b) { return a + b <= 100 && ones(a) + ones(b) <= 9; }); }),
         withUnits(function () { return sums('add', TWO, TWO, function (a, b) { return a + b <= 100 && ones(a) + ones(b) >= 10; }); }),
         withUnits(function () { return sums('take', TWO, TWO, function (a, b) { return a > b && ones(a) >= ones(b); }); }),
         withUnits(function () { return sums('take', TWO, TWO, function (a, b) { return a > b && ones(a) < ones(b); }); })]
  };
  function answer(q) {
    if (q.kind === 'add') return q.a + q.b;
    if (q.kind === 'take') return q.a - q.b;
    if (q.kind === 'three') return q.a + q.b + q.c;
    return q.result + q.b;
  }
  function isRight(q, a) { return a === answer(q); }
  function slip(q) {
    var n = answer(q), ta = q.a % 10, tb = q.b % 10;
    if (q.kind === 'add' && q.a > 9 && q.b > 9 && ta + tb > 9) return (Math.floor(q.a / 10) + Math.floor(q.b / 10)) * 100 + ta + tb;  // 25+38=513
    if (q.kind === 'take' && q.a > 9 && q.b > 9 && ta < tb) return (Math.floor(q.a / 10) - Math.floor(q.b / 10)) * 10 + tb - ta;      // 81-25=64
    return n + 1;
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
  else root.FILL_AND_SAIL_QUESTIONS = Q;
})(this);
