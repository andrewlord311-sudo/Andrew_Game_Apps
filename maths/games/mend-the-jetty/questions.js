// Mend the Jetty: question-making only. Node and page (MEND_THE_JETTY_QUESTIONS).
// kind 'pattern' (stop 3 shells, stop 23 shapes): {task:'copy'|'continue'|'gap'|'own', type:'AB'..,
//   row:[names, null = hole], planks:[5 names]}. 'own' has no row, only `length`.
//   Answer: array of names filling the holes in order (copy: the whole row; own: any `length` names in that pattern).
// kind 'gap' (numbers): {row:[n|null], gaps:[indexes], step, planks:[5 numbers]}. Answer: array for the holes in order.
// kind 'near': {n, ask:'before'|'after', planks}. Answer: number.
// kind 'fog': {lo, hi, n, tol}: drop plank n between the end posts. Answer: the mark it was dropped on (number).
// kind 'turn' (draw each shape lopsided, so a flip never looks like a turn): {shape, dir:'cw'|'ccw', row:[degrees|null], planks:[0,90,180,270,'flip']}. Answer: [degrees].
// Stop 3: 1 AB; 2 ABB, AAB; 3 ABC.   Stop 9: 1 0-10; 2 10-20; 3 20-30; 4 before/after.
// Stop 10: 1 forwards; 2 backwards.  Stop 16: 1 2s,5s,10s forwards; 2 backwards.
// Stop 23: 1 3s; 2 3s back; 3 2s, 5s; 4 tens; 5 fog 0-20, 0-100; 6 fog 20-30, 40-60; 7 shapes; 8 quarter turns.
(function (root) {
  var SHELLS = ['scallop', 'cone', 'snail', 'cockle', 'starfish'], SHAPES = ['circle', 'triangle', 'square', 'star', 'heart'];
  var TURNERS = ['flag', 'boot', 'mitten', 'key', 'sock'];
  function fill(type, names) { return type.split('').map(function (c) { return names[c.charCodeAt(0) - 65]; }); }
  function units(type, names) {
    var n = new Set(type.split('')).size, out = [];
    (function add(p) {
      if (p.length === n) return out.push(fill(type, p));
      names.forEach(function (x) { if (p.indexOf(x) < 0) add(p.concat(x)); });
    })([]);
    return out;
  }
  function rep(unit, len) { return range(0, len - 1).map(function (i) { return unit[i % unit.length]; }); }
  function patterns(types, names, tasks) {
    return function () {
      var lists = tasks.map(function () { return []; });
      types.forEach(function (type) {
        var u = type.length;
        units(type, names).forEach(function (unit) {
          tasks.forEach(function (task, t) {
            function add(row, extra) {
              var q = { kind: 'pattern', task: task, type: type, row: row, planks: names };
              for (var k in extra) q[k] = extra[k];
              lists[t].push(q);
            }
            if (task === 'copy') add(rep(unit, 2 * u));
            if (task === 'continue') range(2 * u, 3 * u - 1).forEach(function (len) { add(rep(unit, len).concat(null)); });
            if (task === 'gap') range(0, 3 * u - 1).forEach(function (i) { var r = rep(unit, 3 * u); r[i] = null; add(r); });
          });
        });
        var own = tasks.indexOf('own');
        if (own >= 0) [2 * u, 3 * u].forEach(function (len) { lists[own].push({ kind: 'pattern', task: 'own', type: type, length: len, planks: names }); });
      });
      return lists.map(function (l) { return { w: 1, list: l }; });
    };
  }
  // Five planks to choose from, none past `top`, chosen so that no habit pays: something as near the row as
  // the answer on each side of it, and in a counting-in-steps row other numbers just as round.
  function roundness(n) { return n % 10 === 0 ? 3 : n % 5 === 0 ? 2 : n % 2 === 0 ? 1 : 0; }
  function planks(full, gaps, top, must) {
    var out = gaps.map(function (i) { return full[i]; }), v = out[0];
    var r = rng(v * 131 + full[0] * 17 + gaps[0] * 5 + full.length); r(); r();   // the first draws of near seeds run alike
    function free(c) { return c >= 0 && c <= top && full.indexOf(c) < 0 && out.indexOf(c) < 0; }
    function add(c) { if (out.length < 5 && free(c)) out.push(c); }
    function some(list, n) { return shuffled(list.slice(0, n + 2), Math.floor(r() * 1e6)).slice(0, n); }
    must.forEach(add);
    var step = Math.abs(full[1] - full[0]);
    if (step > 1 && roundness(v)) {
      var peers = range(0, top).filter(function (c) { return free(c) && roundness(c) >= roundness(v); })
        .sort(function (a, b) { return Math.abs(a - v) - Math.abs(b - v); });
      some(peers, Math.min(2, 5 - out.length)).forEach(add);
    }
    var below = [], above = [];
    [1, 2, 9, 10, 11, 3, 4, 5, 6, 7, 8, 12, 13, 14, 15].forEach(function (d) {
      if (free(v - d)) below.push(v - d);
      if (free(v + d)) above.push(v + d);
    });
    var need = 5 - out.length, low = Math.max(Math.min(Math.floor(r() * (need + 1)), below.length), need - above.length);
    some(below, low).concat(some(above, need - low), below, above).forEach(add);
    return shuffled(out, v * 31 + full[0]);
  }
  function gapQ(full, gaps, step, top, must) {
    // in ones, the numbers just off each end of the row are as near to it as the answer
    var ends = Math.abs(step) === 1 ? [Math.min.apply(null, full) - 1, Math.max.apply(null, full) + 1] : [];
    return { kind: 'gap', row: full.map(function (n, i) { return gaps.indexOf(i) < 0 ? n : null; }), gaps: gaps, step: step, planks: planks(full, gaps, top || 110, must || ends) };
  }
  function window5(start, step) { return range(0, 4).map(function (i) { return start + i * step; }); }
  function ones(lo, hi) {
    return function () {
      var l = [];
      range(lo, hi - 4).forEach(function (s) { range(0, 4).forEach(function (i) { l.push(gapQ(window5(s, 1), [i], 1, 30)); }); });
      return l;
    };
  }
  function past(dir) {
    return function () {
      var cross = [], stay = [], sets = [];
      range(0, 4).forEach(function (i) { sets.push([i]); range(i + 1, 4).forEach(function (j) { sets.push([i, j]); }); });
      range(0, 106).forEach(function (lo) {
        var full = window5(dir > 0 ? lo : lo + 4, dir);
        sets.forEach(function (g) { (Math.floor(lo / 10) === Math.floor((lo + 4) / 10) ? stay : cross).push(gapQ(full, g, dir)); });
      });
      return [{ w: 1, list: cross }, { w: 1, list: stay }];
    };
  }
  function counting(size, top, dir) {
    var l = [], values = range(0, top, size);
    if (dir < 0) values.reverse();
    range(0, values.length - 5).forEach(function (s) {
      range(0, 4).forEach(function (i) { l.push(gapQ(values.slice(s, s + 5), [i], size * dir)); });
    });
    return l;
  }
  function steps(dir) { return function () { return [[2, 20], [5, 60], [10, 100]].map(function (t) { return { w: 1, list: counting(t[0], t[1], dir) }; }); }; }
  function tens() {       // rows stay within 0-110 and always show at least two numbers
    var f = [], b = [];
    function add(list, start, step) {
      var full = window5(start, step).filter(function (x) { return x >= 0 && x <= 110; });
      // two more planks with the same ending, so matching the last digit isn't enough
      var lo = Math.min.apply(null, full), hi = Math.max.apply(null, full);
      var same = [lo - 10, hi + 10, lo - 20, hi + 20, lo - 30, hi + 30].filter(function (x) { return x >= 0 && x <= 110; }).slice(0, 2);
      range(0, full.length - 1).forEach(function (i) { list.push(gapQ(full, [i], step, 110, same)); });
    }
    range(1, 90).forEach(function (n) { add(f, n, 10); });
    range(20, 99).forEach(function (n) { add(b, n, -10); });
    return [{ w: 1, list: f }, { w: 1, list: b }];
  }
  function fog(lines) {
    return function () {
      return lines.map(function (e) {
        var tol = e[0] === 0 && e[1] === 100 ? 5 : 1;
        return { w: 1, list: range(e[0] + 1, e[1] - 1).map(function (n) { return { kind: 'fog', lo: e[0], hi: e[1], n: n, tol: tol }; }) };
      });
    };
  }
  function turns() {
    var l = [];
    TURNERS.forEach(function (shape) { [1, -1].forEach(function (d) { range(0, 3).forEach(function (s) { range(0, 4).forEach(function (i) {
      var row = range(0, 4).map(function (k) { return ((s + d * k) * 90 + 720) % 360; });
      row[i] = null;
      l.push({ kind: 'turn', shape: shape, dir: d > 0 ? 'cw' : 'ccw', row: row, planks: [0, 90, 180, 270, 'flip'] });
    }); }); }); });
    return l;
  }
  var TASKS = ['copy', 'continue', 'gap', 'own'];
  var STAGES = {
    3: [patterns(['AB'], SHELLS, TASKS), patterns(['ABB', 'AAB'], SHELLS, TASKS), patterns(['ABC'], SHELLS, TASKS)],
    9: [ones(0, 10), ones(10, 20), ones(20, 30),
        function () {
          var l = [];
          range(0, 30).forEach(function (n) {
            ['before', 'after'].forEach(function (ask) {
              var v = ask === 'before' ? n - 1 : n + 1;
              if (v >= 0 && v <= 30) l.push({ kind: 'near', n: n, ask: ask, planks: planks([n, v], [1], 30, [2 * n - v]) });   // both neighbours, always
            });
          });
          return l;
        }],
    10: [past(1), past(-1)],
    16: [steps(1), steps(-1)],
    23: [function () { return counting(3, 36, 1); }, function () { return counting(3, 36, -1); },
         function () { return [[2, 24], [5, 60]].map(function (t) { return { w: 1, list: counting(t[0], t[1], 1).concat(counting(t[0], t[1], -1)) }; }); },
         tens, fog([[0, 20], [0, 100]]), fog([[20, 30], [40, 60]]),
         patterns(['AB', 'ABB', 'AAB', 'ABC'], SHAPES, ['continue', 'gap']), turns]
  };
  function full(q) {     // the whole row of a number or turn question
    if (q.kind === 'turn') {
      var k = q.row[0] === null ? 1 : 0, d = q.dir === 'cw' ? 90 : -90;
      return q.row.map(function (x, i) { return (q.row[k] + (i - k) * d + 720) % 360; });
    }
    var j = 0; while (q.row[j] === null) j++;
    return q.row.map(function (x, i) { return q.row[j] + (i - j) * q.step; });
  }
  function answer(q) {
    if (q.kind === 'near') return q.n + (q.ask === 'before' ? -1 : 1);
    if (q.kind === 'fog') return q.n;
    if (q.kind === 'pattern') {
      if (q.task === 'own') return rep(fill(q.type, q.planks), q.length);
      if (q.task === 'copy') return q.row.slice();
      var u = q.type.length;
      return q.row.reduce(function (out, x, i) {
        if (x === null) out.push(q.row.filter(function (y, j) { return y !== null && j % u === i % u; })[0]);
        return out;
      }, []);
    }
    var f = full(q);
    return q.row.reduce(function (out, x, i) { if (x === null) out.push(f[i]); return out; }, []);
  }
  function isRight(q, a) {
    if (q.kind === 'near') return a === answer(q);
    if (q.kind === 'fog') return typeof a === 'number' && Math.abs(a - q.n) <= q.tol;
    if (!Array.isArray(a)) return false;
    if (q.kind === 'pattern' && q.task === 'own') {      // any shells, so long as the pattern holds
      var u = q.type.length;
      return a.length === q.length && a.every(function (x, i) { return q.planks.indexOf(x) >= 0 && x === a[i % u]; }) &&
        range(0, u - 1).every(function (i) { return range(0, u - 1).every(function (j) { return (a[i] === a[j]) === (q.type[i] === q.type[j]); }); });
    }
    return a.join() === answer(q).join();
  }
  function slip(q) {
    if (q.kind === 'fog') return q.n + (q.n + q.tol + 2 <= q.hi ? 1 : -1) * (q.tol + 2);
    if (q.kind === 'near') return q.n + (q.ask === 'before' ? 1 : -1);
    var right = answer(q), wrong = q.planks.filter(function (p) { return p !== right[right.length - 1]; })[0];
    return right.slice(0, -1).concat(wrong);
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
  else root.MEND_THE_JETTY_QUESTIONS = Q;
})(this);
