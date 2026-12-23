// Catch of the Day: question-making only. Node and page (CATCH_OF_THE_DAY_QUESTIONS).
// Every question has the chart: {chart:'blocks'|'tallies'|'table'|'pictures', kinds:[names], counts:[totals]}.
// Pictures charts also have worth (2, 5, 10: one picture's value) and pictures:[number drawn, may end .5].
// kind 'chart' adds ask: 'howmany' {of:[i]} answer number; 'most' / 'fewest' answer kind index;
//   'order' answer kind indexes, fewest first; 'altogether' answer number; 'more' {of:[i,j]} how many
//   more i than j, answer number.
// kind 'cards' adds cards:[{ask, of, dollop: Dollop's answer, maybe wrong}]. The child picks any card and
//   gives the true answer: answer {card: index, value}.
// Stop 34: 1 three kinds; 2 four kinds; 3 tallies to 20; 4 table; 5 pictures, totals to 50; 6 cards for Dollop.
(function (root) {
  var KINDS = ['crab', 'herring', 'mackerel', 'starfish', 'shrimp', 'boot'];
  var ASKS = ['howmany', 'most', 'fewest', 'order', 'altogether', 'more'];
  function chart(r, type, i) {
    var n = type.n, c = [], worth = type.chart === 'pictures' ? [2, 5, 10][i % 3] : 0;
    for (;;) {
      var step = worth === 2 ? 1 : worth ? 5 : 1, top = worth ? Math.floor(worth === 2 ? 16 : 30) : type.top;
      c = [];
      while (c.length < n) { var v = step * (1 + Math.floor(r() * top / step)); if (c.indexOf(v) < 0) c.push(v); }
      var total = c.reduce(function (a, b) { return a + b; }, 0);
      var near = c.some(function (a) { return c.some(function (b) { return a - b >= 1 && a - b <= 10; }); });
      if (near && (!worth || total <= 50)) break;
    }
    var q = { chart: type.chart, kinds: shuffled(KINDS, Math.floor(r() * 1e6)).slice(0, n), counts: c };
    if (worth) { q.worth = worth; q.pictures = c.map(function (x) { return x / worth; }); }
    return q;
  }
  function question(r, q, ask) {
    var o = { ask: ask };
    if (ask === 'howmany') o.of = [Math.floor(r() * q.counts.length)];
    if (ask === 'more') {
      var pairs = [];
      q.counts.forEach(function (a, i) { q.counts.forEach(function (b, j) { if (a - b >= 1 && a - b <= 10) pairs.push([i, j]); }); });
      o.of = pairs[Math.floor(r() * pairs.length)];
    }
    return o;
  }
  function charts(types, seed) {
    return function () {
      var r = rng(seed), lists = ASKS.map(function () { return []; });
      for (var i = 0; i < 90; i++) {
        var q = chart(r, types[i % types.length], Math.floor(i / types.length));
        ASKS.forEach(function (ask, a) {
          var out = copy(q), extra = question(r, q, ask);
          out.kind = 'chart';
          for (var k in extra) out[k] = extra[k];
          lists[a].push(out);
        });
      }
      return lists.map(function (l) { return { w: 1, list: l }; });
    };
  }
  var STAGES = {
    34: [charts([{ chart: 'blocks', n: 3, top: 10 }], 1), charts([{ chart: 'blocks', n: 4, top: 10 }], 2),
         charts([{ chart: 'tallies', n: 4, top: 20 }], 3), charts([{ chart: 'table', n: 4, top: 20 }], 4),
         charts([{ chart: 'pictures', n: 3 }, { chart: 'pictures', n: 4 }], 5),
         function () {
           var r = rng(6), types = [{ chart: 'blocks', n: 4, top: 10 }, { chart: 'tallies', n: 4, top: 20 },
             { chart: 'table', n: 4, top: 20 }, { chart: 'pictures', n: 3 }];
           return range(0, 119).map(function (i) {
             var q = chart(r, types[i % 4], Math.floor(i / 4));
             q.kind = 'cards';
             q.cards = shuffled(ASKS, i + 1).slice(0, 3).map(function (ask, k) {
               var card = question(r, q, ask);
               card.dollop = (i + k) % 3 ? wrong(q, card) : value(q, card);
               return card;
             });
             return q;
           });
         }]
  };
  function value(q, c) {
    var n = q.counts, order = n.map(function (x, i) { return i; }).sort(function (a, b) { return n[a] - n[b]; });
    switch (c.ask) {
      case 'howmany': return n[c.of[0]];
      case 'most': return order[order.length - 1];
      case 'fewest': return order[0];
      case 'order': return order;
      case 'altogether': return n.reduce(function (a, b) { return a + b; }, 0);
      case 'more': return n[c.of[0]] - n[c.of[1]];
    }
  }
  function wrong(q, c) {
    var v = value(q, c);
    if (c.ask === 'most' || c.ask === 'fewest') return (v + 1) % q.counts.length;
    if (c.ask === 'order') return v.slice().reverse();
    if (c.ask === 'more') return q.counts[c.of[0]];                    // gives the bigger number
    if (c.ask === 'howmany' && q.worth) { var pics = Math.ceil(q.counts[c.of[0]] / q.worth); return pics === v ? v + 1 : pics; }  // counts pictures, a half as one
    return v + 1;
  }
  function answer(q) { return q.kind === 'cards' ? { card: 0, value: value(q, q.cards[0]) } : value(q, q); }
  function isRight(q, a) {
    if (q.kind === 'cards') return !!q.cards[a.card] && JSON.stringify(a.value) === JSON.stringify(value(q, q.cards[a.card]));
    return JSON.stringify(a) === JSON.stringify(value(q, q));
  }
  function slip(q) { return q.kind === 'cards' ? { card: 0, value: wrong(q, q.cards[0]) } : wrong(q, q); }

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
  else root.CATCH_OF_THE_DAY_QUESTIONS = Q;
})(this);
