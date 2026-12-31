// Lighthouse Clock: question-making only. Node and page (LIGHTHOUSE_CLOCK_QUESTIONS).
// kind 'order' {cards:[scene names, jumbled]}: answer the same names, earliest first.
// kind 'day' {today, ask:'yesterday'|'tomorrow'}: answer a day name.
// kind 'time' {h:1-12, m, start:{h,m}}: turn the long hand from start (within 2 hours). Answer {h, m}.
//   Stop 31 'to' times also carry {to: minutes to, toHour}.
// kind 'hands' {h, m}: place both hands. Answer {short, long} in degrees clockwise from 12 (10 degrees leeway).
// kind 'compare' {lengths:[a,b]} minutes: answer '<'|'>'|'='.  kind 'sort' {lengths:[3]}: answer shortest first.
// kind 'fact' {ask:'half-turn'|'turn'|'one-trip'|'two-trips', unit}: answer number.
// Stop 21: 1 order three; 2 order four; 3 yesterday, tomorrow; 4 o'clock; 5 half past; 6 both hands.
// Stop 31: 1 five-minute steps; 2 quarter past, quarter to; 3 'to' times; 4 lengths; 5 turns and trips.
(function (root) {
  var SCENES = ['wake', 'breakfast', 'school', 'lunch', 'tea', 'bath', 'bed'];
  var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var FACTS = { 'half-turn': [30, 'minutes'], turn: [60, 'minutes'], 'one-trip': [12, 'hours'], 'two-trips': [24, 'hours'] };
  // Never a whole number of hours, or the long hand would stand right before anything is done.
  var OFF = [-90, -30, 30, 90], FIVES = [-95, -70, -50, -25, 25, 50, 70, 95];
  function order(n) {
    return function () {
      var l = [];
      (function add(from, got) {
        if (got.length === n) {
          var cards = shuffled(got, l.length + 1);
          if (cards.join() === got.join()) cards.reverse();
          return l.push({ kind: 'order', cards: cards });
        }
        for (var i = from; i < SCENES.length; i++) add(i + 1, got.concat(SCENES[i]));
      })(0, []);
      return l;
    };
  }
  function time(h, m, fives) {
    var off = fives ? FIVES : OFF, at = ((h % 12) * 60 + m + off[(h * 3 + m / 5) % off.length] + 720) % 720;
    return { kind: 'time', h: h, m: m, start: { h: Math.floor(at / 60) || 12, m: at % 60 } };
  }
  function times(ms, fives) {
    return function () {
      var l = [];
      ms.forEach(function (m) { range(1, 12).forEach(function (h) { l.push(time(h, m, fives)); }); });
      return l;
    };
  }
  var STAGES = {
    21: [order(3), order(4),
         function () {
           var l = [];
           DAYS.forEach(function (d) { l.push({ kind: 'day', today: d, ask: 'yesterday' }, { kind: 'day', today: d, ask: 'tomorrow' }); });
           return l;
         },
         times([0]), times([30]),
         function () {
           var l = [];
           [0, 30].forEach(function (m) { range(1, 12).forEach(function (h) { l.push({ kind: 'hands', h: h, m: m }); }); });
           return l;
         }],
    31: [times(range(0, 55, 5), true), times([15, 45], true),
         function () {
           return times([35, 40, 50, 55], true)().map(function (q) { q.to = 60 - q.m; q.toHour = q.h % 12 + 1; return q; });
         },
         function () {
           var two = [], three = [], m = range(5, 60, 5);
           m.forEach(function (a) { m.forEach(function (b) { two.push({ kind: 'compare', lengths: [a, b] }); }); });
           m.forEach(function (a) { m.forEach(function (b) { m.forEach(function (c) {
             if (a < b && b < c) {
               var mixed = [[a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
               three.push({ kind: 'sort', lengths: mixed[Math.floor(rng(three.length)() * 5)] });
             }
           }); }); });
           return [{ w: 1, list: two }, { w: 1, list: three }];
         },
         function () { return Object.keys(FACTS).map(function (k) { return { kind: 'fact', ask: k, unit: FACTS[k][1] }; }); }]
  };
  function angles(q) { return { short: (q.h % 12) * 30 + q.m / 2, long: q.m * 6 }; }
  function answer(q) {
    switch (q.kind) {
      case 'order': return q.cards.slice().sort(function (a, b) { return SCENES.indexOf(a) - SCENES.indexOf(b); });
      case 'day': return DAYS[(DAYS.indexOf(q.today) + (q.ask === 'tomorrow' ? 1 : 6)) % 7];
      case 'time': return { h: q.h, m: q.m };
      case 'hands': return angles(q);
      case 'compare': var a = q.lengths[0], b = q.lengths[1]; return a < b ? '<' : a > b ? '>' : '=';
      case 'sort': return q.lengths.slice().sort(function (x, y) { return x - y; });
      case 'fact': return FACTS[q.ask][0];
    }
  }
  function near(a, b) { var d = Math.abs(a - b) % 360; return Math.min(d, 360 - d) <= 10; }
  function isRight(q, a) {
    if (q.kind === 'time') return a.h % 12 === q.h % 12 && a.m === q.m;
    if (q.kind === 'hands') return near(a.short, angles(q).short) && near(a.long, angles(q).long);
    if (q.kind === 'order' || q.kind === 'sort') return Array.isArray(a) && a.join() === answer(q).join();
    return a === answer(q);
  }
  function slip(q) {
    var right = answer(q);
    switch (q.kind) {
      case 'order': case 'sort': return right.reverse();
      case 'day': return q.today;
      case 'time': return q.m === 0 ? { h: 12, m: q.h === 12 ? 15 : q.h * 5 % 60 } : { h: q.h % 12 + 1, m: q.m };  // hands swapped
      case 'hands':          // hands swapped (at 12 o'clock that changes nothing, so the short hand is off)
        var swapped = { short: right.long, long: right.short };
        return isRight(q, swapped) ? { short: right.short + 90, long: right.long } : swapped;
      case 'compare': return right === '=' ? '<' : '=';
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
  else root.LIGHTHOUSE_CLOCK_QUESTIONS = Q;
})(this);
