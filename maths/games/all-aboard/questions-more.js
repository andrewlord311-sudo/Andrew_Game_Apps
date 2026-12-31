// All Aboard, stops 5, 11 and 22: question-making only. Node and page (ALL_ABOARD_MORE_QUESTIONS).
// Every question has `kind`. Answers are the number of Bobs loaded, except 'twoways'.
// Stop 5:  1 {kind:'numeral', n:6-10, boats:1}   2 {kind:'numeral', n:11-20, boats:2}
//          3 {kind:'honks', n:2-6}  (fog: count the honks)            answer: n
// Stop 11: 1 {kind:'numeral', n:11-20} or {kind:'word', n:1-20, word}
//          2 {kind:'tens', n:20,30..100}
//          3 {kind:'boats', n:21-100, tens, ones}  (ready-filled boats)   answer: n
// Stop 22: 1 {kind:'boats', n:21-100 and 13, tens, ones}  (boats and single dinghies)
//          2 {kind:'word', n:21-100, word, tens, ones}                    answer: n
//          3 {kind:'twoways', n:21-59}   answer: two different loads, either order,
//             [{tens:3, ones:4}, {tens:2, ones:14}]; ones is never over 19.
(function (root) {
  var UNITS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function word(n) { return n === 100 ? 'one hundred' : n < 20 ? UNITS[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + UNITS[n % 10] : ''); }
  function split(kind, n) { return { kind: kind, n: n, tens: Math.floor(n / 10), ones: n % 10 }; }
  function numeral(a, b, boats) { return function () { return range(a, b).map(function (n) { return { kind: 'numeral', n: n, boats: boats }; }); }; }
  var STAGES = {
    5: [numeral(6, 10, 1), numeral(11, 20, 2),
        function () { return range(2, 6).map(function (n) { return { kind: 'honks', n: n }; }); }],
    11: [function () {
          return [{ w: 1, list: numeral(11, 20, 2)() },
                  { w: 1, list: range(1, 20).map(function (n) { return { kind: 'word', n: n, word: word(n) }; }) }];
        },
        function () { return range(20, 100, 10).map(function (n) { return { kind: 'tens', n: n }; }); },
        function () { return range(21, 100).map(function (n) { return split('boats', n); }); }],
    22: [function () {
          var pairs = [13, 31, 24, 42, 36, 63, 40, 70];
          return [{ w: 2, list: range(21, 100).filter(function (n) { return pairs.indexOf(n) < 0; }).map(function (n) { return split('boats', n); }) },
                  { w: 1, list: pairs.map(function (n) { return split('boats', n); }) }];
        },
        function () { return range(21, 100).map(function (n) { var q = split('word', n); q.word = word(n); return q; }); },
        function () { return range(21, 59).map(function (n) { return { kind: 'twoways', n: n }; }); }]
  };
  function answer(q) {
    if (q.kind !== 'twoways') return q.n;
    var t = Math.floor(q.n / 10), o = q.n % 10;
    return [{ tens: t, ones: o }, { tens: t - 1, ones: o + 10 }];
  }
  function isRight(q, a) {
    if (q.kind !== 'twoways') return a === q.n;
    return Array.isArray(a) && a.length === 2 && a.every(function (w) {
      return w && w.tens >= 0 && w.ones >= 0 && w.ones <= 19 && w.tens * 10 + w.ones === q.n;
    }) && a[0].tens !== a[1].tens;
  }
  function slip(q) {
    if (q.kind === 'twoways') { var w = answer(q)[0]; return [w, w]; }
    if (q.kind === 'tens') return q.n / 10 + 10;            // 50 read as 15
    if (q.kind === 'numeral' || q.kind === 'honks') return q.n - 1;
    var back = Number(String(q.n).split('').reverse().join(''));   // 31 loaded as 13
    return back !== q.n ? back : q.n - 1;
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
  else root.ALL_ABOARD_MORE_QUESTIONS = Q;
})(this);
