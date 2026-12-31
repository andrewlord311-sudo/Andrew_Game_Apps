// Shell Shop: question-making only. Node and page (SHELL_SHOP_QUESTIONS).
// All money is in pence (£1 = 100). Coins and notes: 1,2,5,10,20,50,100,200,500,1000,2000,5000.
// kind 'match' {price, choices:[coins]}: tap the coin. Answer: its value.
// kind 'more' {coins:[a,b]}: which buys more? Answer: index 0 or 1.
// kind 'make' {price} / 'another' {price, used:[coins]} / 'two' {items:[a,b]} / 'change' {paid, price}
//   Answer: array of coin values, any order. 'another' must differ from `used`.
// Stop 17: 1 1p-10p; 2 20p, 50p; 3 pounds and notes.
// Stop 28: 1 make 3p-20p; 2 21p-99p; 3 £3-£50; 4 another way; 5 two items to 50p; 6 change from 10p,20p,50p; 7 £1 in fives.
(function (root) {
  var COINS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];
  // How wide each looks (mm). Half the "which has more" pairs have the smaller coin worth more, so size is no clue.
  var WIDE = { 1: 20.3, 2: 25.9, 5: 18, 10: 24.5, 20: 21.4, 50: 27.3, 100: 23.4, 200: 28.4, 500: 125, 1000: 132, 2000: 139, 5000: 146 };
  function coinStage(fresh, choices, old) {
    return function () {
      var match = fresh.map(function (c) { return { kind: 'match', price: c, choices: choices }; }), more = [], tricky = [];
      choices.forEach(function (a) { choices.forEach(function (b) {
        if (a !== b && (fresh.indexOf(a) >= 0 || fresh.indexOf(b) >= 0)) (WIDE[a] < WIDE[b] === a > b ? tricky : more).push({ kind: 'more', coins: [a, b] });
      }); });
      (old || []).forEach(function (c) { tricky.push({ kind: 'more', coins: [c, 100] }, { kind: 'more', coins: [100, c] }); });
      return [{ w: match.length, list: match }, { w: match.length, list: more }, { w: match.length, list: tricky }];
    };
  }
  function greedy(v) {
    var out = [];
    for (var i = COINS.length - 1; i >= 0; i--) while (v >= COINS[i]) { out.push(COINS[i]); v -= COINS[i]; }
    return out;
  }
  function other(used) {       // break the biggest coin that can be broken, or join pennies
    var c = used.slice().sort(function (a, b) { return b - a; });
    if (c.every(function (v) { return v >= 100; })) return c[0] > 100 ? greedy(c[0] - 100).concat(100, c.slice(1)) : c.length > 1 ? greedy(c.length * 100) : [50, 50];
    if (c[0] > 1) return greedy(c[0] - 1).concat(1, c.slice(1));
    return greedy(c.length);
  }
  function make(lo, hi, unit) {
    return function () { return range(lo, hi).map(function (n) { return { kind: 'make', price: n * (unit || 1) }; }); };
  }
  function change(paid, step) { return range(step, paid - step, step).map(function (p) { return { kind: 'change', paid: paid, price: p }; }); }
  var STAGES = {
    17: [coinStage([1, 2, 5, 10], [1, 2, 5, 10]), coinStage([20, 50], [1, 2, 5, 10, 20, 50]),
         coinStage([100, 200, 500, 1000, 2000, 5000], [100, 200, 500, 1000, 2000, 5000], [2, 10, 50])],
    28: [make(3, 20), make(21, 99), make(3, 50, 100),
         function () {
           var f = function (p) { return { kind: 'another', price: p, used: greedy(p) }; };
           return [{ w: 3, list: range(3, 99).map(f) }, { w: 1, list: range(300, 5000, 100).map(f) }];
         },
         function () {
           var l = [];
           range(1, 49).forEach(function (a) { range(a, 50 - a).forEach(function (b) { l.push({ kind: 'two', items: [a, b] }); }); });
           return l;
         },
         function () { return [10, 20, 50].map(function (p) { return { w: 1, list: change(p, 1) }; }); },
         function () { return change(100, 5); }]
  };
  function due(q) { return q.kind === 'two' ? q.items[0] + q.items[1] : q.kind === 'change' ? q.paid - q.price : q.price; }
  function answer(q) {
    if (q.kind === 'match') return q.price;
    if (q.kind === 'more') return q.coins[0] > q.coins[1] ? 0 : 1;
    return q.kind === 'another' ? other(q.used) : greedy(due(q));
  }
  function sorted(c) { return c.slice().sort(function (a, b) { return a - b; }).join(); }
  function isRight(q, a) {
    if (q.kind === 'match' || q.kind === 'more') return a === answer(q);
    if (!Array.isArray(a) || !a.every(function (c) { return COINS.indexOf(c) >= 0; })) return false;
    if (a.reduce(function (t, c) { return t + c; }, 0) !== due(q)) return false;
    return q.kind !== 'another' || sorted(a) !== sorted(q.used);
  }
  function slip(q) {
    if (q.kind === 'match') return q.choices.filter(function (c) { return c !== q.price; })[0];
    if (q.kind === 'more') return 1 - answer(q);
    if (q.kind === 'another') return q.used;
    if (q.kind === 'change') return greedy(q.price === due(q) ? q.price + 1 : q.price);   // hands back the price
    return greedy(due(q) - 1);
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
  else root.SHELL_SHOP_QUESTIONS = Q;
})(this);
