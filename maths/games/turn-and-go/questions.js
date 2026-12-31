// Turn and Go: question-making only. Node and page (TURN_AND_GO_QUESTIONS).
// Grid: x 0 left, y 0 top. face: 0 up, 1 right, 2 down, 3 left. Cards: 'F' 'B' (one square),
// 'R' 'L' (quarter turn clockwise, anticlockwise), 'F1'..'F5' (forward that many).
// kind 'buoy' {size, where:'above'|'below'|'left'|'right'|'between', rocks:[[x,y]..]}: answer [x,y],
//   any free square that is so (straight line from the rock; 'between' two rocks).
// kind 'move' {size, boat:{x,y,face}, way:'forwards'|'backwards', steps}: answer ['F','F'] or ['B'].
// kind 'turn' {turn:'quarter'|'half'|'three-quarter'|'whole', quarters, face}: answer all 'R' or all 'L'.
// kind 'route' {size, boat, chest:[x,y], rocks, deck:[cards], max}: answer any list of up to max cards that
//   ends on the chest without hitting a rock or the edge.
// kind 'angles' {turn, way:'clockwise'|'anticlockwise', face}: how many right angles? Answer 1-4.
// Stop 20: 1 buoy; 2 move; 3 turns.   Stop 33: 1 4 by 4, 2-3 cards; 2 6 by 6, 4-6 cards, rocks; 3 right angles.
(function (root) {
  var STEP = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  var TURNS = ['quarter', 'half', 'three-quarter', 'whole'];
  function has(list, x, y) { return list.some(function (p) { return p[0] === x && p[1] === y; }); }
  function go(q, b, card) {       // one card; null if it runs into a rock or the edge
    if (card === 'R' || card === 'L') return { x: b.x, y: b.y, face: (b.face + (card === 'R' ? 1 : 3)) % 4 };
    var x = b.x, y = b.y;
    for (var i = 0; i < +card.slice(1); i++) {
      x += STEP[b.face][0]; y += STEP[b.face][1];
      if (x < 0 || y < 0 || x >= q.size || y >= q.size || has(q.rocks, x, y)) return null;
    }
    return { x: x, y: y, face: b.face };
  }
  function solve(q) {             // shortest route, or null
    var seen = {}, todo = [[q.boat, []]];
    for (var i = 0; i < todo.length; i++) {
      var b = todo[i][0], path = todo[i][1];
      if (b.x === q.chest[0] && b.y === q.chest[1]) return path;
      if (path.length >= q.max) continue;
      for (var j = 0; j < q.deck.length; j++) {
        var n = go(q, b, q.deck[j]);
        if (n && !seen[n.x + ',' + n.y + ',' + n.face]) { seen[n.x + ',' + n.y + ',' + n.face] = 1; todo.push([n, path.concat(q.deck[j])]); }
      }
    }
    return null;
  }
  function routes(size, far, min, max, rocks, howMany) {
    return function () {
      var r = rng(size * 33), out = [], seen = {}, byLength = {};
      var at = function () { return Math.floor(r() * size); };
      for (var tries = 0; out.length < howMany && tries < 200000; tries++) {
        var want = min + out.length % (max - min + 1);
        var q = { kind: 'route', size: size, boat: { x: at(), y: at(), face: at() % 4 }, chest: [at(), at()], rocks: [],
                  deck: range(1, far).map(function (n) { return 'F' + n; }).concat('L', 'R'), max: max };
        for (var k = 0; k < rocks; k++) {
          var x = at(), y = at();
          if (!has(q.rocks, x, y) && !(x === q.boat.x && y === q.boat.y) && !(x === q.chest[0] && y === q.chest[1])) q.rocks.push([x, y]);
        }
        var s = solve(q), key = JSON.stringify(q);
        // a 6th card is rarely needed, so take the longer lengths only while they keep turning up
        if (s && s.length >= min && !seen[key] && (byLength[s.length] || 0) < howMany / 2 && (s.length === want || tries % 3 === 0)) {
          seen[key] = 1; byLength[s.length] = (byLength[s.length] || 0) + 1; out.push(q);
        }
      }
      return out;
    };
  }
  function buoys() {
    var size = 5, groups = [];
    ['above', 'below', 'left', 'right'].forEach(function (w) {
      var l = [];
      range(1, 3).forEach(function (x) { range(1, 3).forEach(function (y) { l.push({ kind: 'buoy', size: size, where: w, rocks: [[x, y]] }); }); });
      groups.push({ w: 1, list: l });
    });
    var between = [];
    range(0, 4).forEach(function (line) { [[0, 2], [1, 3], [2, 4], [0, 3], [1, 4]].forEach(function (p) {
      between.push({ kind: 'buoy', size: size, where: 'between', rocks: [[p[0], line], [p[1], line]] },
                   { kind: 'buoy', size: size, where: 'between', rocks: [[line, p[0]], [line, p[1]]] });
    }); });
    groups.push({ w: 1, list: between });
    return groups;
  }
  function moves() {
    var l = [], size = 5;
    range(0, 3).forEach(function (face) { ['forwards', 'backwards'].forEach(function (way) { range(1, 3).forEach(function (steps) {
      range(0, 4).forEach(function (across) {
        var d = STEP[way === 'forwards' ? face : (face + 2) % 4];
        var x = d[0] ? (d[0] > 0 ? 0 : 4) : across, y = d[1] ? (d[1] > 0 ? 0 : 4) : across;
        l.push({ kind: 'move', size: size, boat: { x: x, y: y, face: face }, way: way, steps: steps });
      });
    }); }); });
    return l;
  }
  var STAGES = {
    20: [buoys, moves,
         function () {
           var l = [];
           TURNS.forEach(function (t, i) { range(0, 3).forEach(function (f) { l.push({ kind: 'turn', turn: t, quarters: i + 1, face: f }); }); });
           return l;
         }],
    33: [routes(4, 3, 2, 3, 0, 120), routes(6, 5, 4, 6, 7, 120),
         function () {
           var l = [];
           TURNS.forEach(function (t, i) { ['clockwise', 'anticlockwise'].forEach(function (w) { l.push({ kind: 'angles', turn: t, way: w, face: i }); }); });
           return l;
         }]
  };
  function isSo(q, x, y) {
    if (x < 0 || y < 0 || x >= q.size || y >= q.size || x % 1 || y % 1 || has(q.rocks, x, y)) return false;
    var a = q.rocks[0], b = q.rocks[1];
    if (q.where === 'above') return x === a[0] && y < a[1];
    if (q.where === 'below') return x === a[0] && y > a[1];
    if (q.where === 'left') return y === a[1] && x < a[0];
    if (q.where === 'right') return y === a[1] && x > a[0];
    return a[0] === b[0] ? x === a[0] && y > Math.min(a[1], b[1]) && y < Math.max(a[1], b[1])
                         : y === a[1] && x > Math.min(a[0], b[0]) && x < Math.max(a[0], b[0]);
  }
  function fill(n, v) { return range(1, n).map(function () { return v; }); }
  function answer(q) {
    switch (q.kind) {
      case 'buoy':
        for (var y = 0; y < q.size; y++) for (var x = 0; x < q.size; x++) if (isSo(q, x, y)) return [x, y];
        return null;
      case 'move': return fill(q.steps, q.way === 'forwards' ? 'F' : 'B');
      case 'turn': return fill(q.quarters, 'R');
      case 'route': return solve(q);
      case 'angles': return TURNS.indexOf(q.turn) + 1;
    }
  }
  function isRight(q, a) {
    if (q.kind === 'angles') return a === answer(q);
    if (!Array.isArray(a)) return false;
    if (q.kind === 'buoy') return isSo(q, a[0], a[1]);
    if (q.kind === 'move') return a.join() === answer(q).join();
    if (q.kind === 'turn') return a.join() === fill(q.quarters, 'R').join() || a.join() === fill(q.quarters, 'L').join();
    var b = q.boat;
    if (a.length > q.max) return false;
    for (var i = 0; i < a.length; i++) if (q.deck.indexOf(a[i]) < 0 || !(b = go(q, b, a[i]))) return false;
    return b.x === q.chest[0] && b.y === q.chest[1];
  }
  function slip(q) {
    var right = answer(q);
    if (q.kind === 'angles') return right % 4 + 1;
    if (q.kind === 'buoy') return q.rocks[0];
    if (q.kind === 'move') return right.map(function (c) { return c === 'F' ? 'B' : 'F'; });
    if (q.kind === 'turn') return right.concat('R');
    var swapped = right.map(function (c) { return c === 'L' ? 'R' : c === 'R' ? 'L' : c; });   // left and right mixed up
    return isRight(q, swapped) ? right.slice(0, -1) : swapped;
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
  else root.TURN_AND_GO_QUESTIONS = Q;
})(this);
