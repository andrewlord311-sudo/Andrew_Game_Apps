// Who's Hiding: question-making only. Node and page (WHOS_HIDING_QUESTIONS).
// Every question: {kind, whole, seen, hidden}; seen + hidden = whole. Answer: the number hidden.
// kind 'hide' (stops 4, 7). Stop 4: one stage, wholes 3-5.
// Stop 7: 1 five and a bit, 2 doubles, 3 splits of 10, 4 the rest of 6-9.
// Stop 12: 1 ten and a bit, 2 any split of 11-20. kind 'sum', form 'add' (13 = seen + ?) or 'take' (13 - seen = ?).
// Stop 25: 1 kind 'facts' (form as above; picture only after the bell), 2 kind 'boats' (each Bob a full
//   boat; also small:{whole,seen,hidden} to show beside it; form 'add' 30 + ? = 100, 'take' 100 - 30 = ?),
//   3 kind 'nextten' (23 + ? = 30), 4 kind 'turn' {a, b}: show a + b = whole (b + a when `swap`), ask whole - b = ?.
(function (root) {
  function h(kind, whole, hidden, extra) {
    var q = { kind: kind, whole: whole, seen: whole - hidden, hidden: hidden };
    for (var k in extra) q[k] = extra[k];
    return q;
  }
  function splits(kind, wholes, extra) {
    var l = [];
    wholes.forEach(function (w) { range(0, w).forEach(function (x) { l.push(h(kind, w, x, extra)); }); });
    return l;
  }
  function forms(kind, a, b) { return [].concat(splits(kind, range(a, b), { form: 'add' }), splits(kind, range(a, b), { form: 'take' })); }
  function five(q) { return q.whole > 5 && (q.seen === 5 || q.hidden === 5); }
  function isDouble(q) { return q.seen === q.hidden; }
  var STAGES = {
    4: [function () { return splits('hide', [3, 4, 5]); }],
    7: [function () { return splits('hide', range(6, 10)).filter(five); },
        function () { return [3, 4, 5].map(function (n) { return h('hide', n * 2, n); }); },
        function () { return splits('hide', [10]); },
        function () { return splits('hide', range(6, 9)).filter(function (q) { return !five(q) && !(isDouble(q) && q.hidden < 5); }); }],
    12: [function () {
           var l = [];
           range(1, 10).forEach(function (b) {
             l.push(h('sum', 10 + b, b, { form: 'add' }), h('sum', 10 + b, 10, { form: 'take' }));
           });
           return l;
         },
         function () { return forms('sum', 11, 20); }],
    25: [function () { return forms('facts', 1, 20); },
         function () {
           var l = [];
           range(2, 10).forEach(function (w) {
             range(1, w - 1).forEach(function (x) {
               ['add', 'take'].forEach(function (f) {
                 l.push(h('boats', w * 10, x * 10, { form: f, small: { whole: w, seen: w - x, hidden: x } }));
               });
             });
           });
           return l;
         },
         function () {
           return range(21, 89).filter(function (n) { return n % 10; }).map(function (n) { return h('nextten', n - n % 10 + 10, 10 - n % 10); });
         },
         function () {
           var l = [];
           range(1, 19).forEach(function (a) { range(1, 20 - a).forEach(function (b) { l.push(h('turn', a + b, a, { a: a, b: b, swap: (a * 2 + b) % 4 < 2 })); }); });
           return l;
         }]
  };
  function answer(q) { return q.hidden; }
  function isRight(q, a) { return a === q.hidden; }
  function slip(q) { return [q.whole, q.seen, q.hidden + 1].filter(function (x) { return x !== q.hidden; })[0]; }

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
  else root.WHOS_HIDING_QUESTIONS = Q;
})(this);
