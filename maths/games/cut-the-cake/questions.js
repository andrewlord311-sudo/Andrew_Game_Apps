// Cut the Cake: question-making only. Node and page (CUT_THE_CAKE_QUESTIONS).
// A cut is a string [x1,y1,x2,y2] in fractions of the cake's box (0-1, y down). The circle fills a square box.
// Any cuts that leave the right number of pieces of equal area are accepted, however they are shaped.
// kind 'cut' {shape:'circle'|'square'|'rectangle', ratio: width/height, parts, done:null|[cuts]}
//   answer [cuts]. done = one way already shown: cut it a different way.
// kind 'compare' {ratio, left:[[x,y]..], right:[[x,y]..]} two pieces of one cake. Answer 'left'|'right'|'same' (bigger).
// kind 'set' {take, parts, total}: answer number of things taken.
// kind 'shape' {shape, ratio, take, parts}: answer {cuts:[..], take: pieces taken}.
// kind 'ribbon' {cm:12|24, take, parts}: answer length in cm.
// kind 'write' {take, parts, total}: "take/parts of total = result". Answer {take, parts, result} (2/4 = 1/2 is fine).
// kind 'cover' {on:'circle'|'square'|'rectangle'|'ribbon', cm}: how many quarters cover the half? Answer 2.
// Stop 19: 1 halves; 2 quarters; 3 compare; 4 half and quarter of sets.
// Stop 30: 1 shapes and ribbons; 2 thirds, quarters of sets; 3 2/4, 3/4 of sets; 4 write; 5 lay 2/4 on 1/2, then write 2/4 and 1/2 of sets.
(function (root) {
  var SHAPES = [['circle', 1], ['square', 1], ['rectangle', 1.6], ['rectangle', 0.6]];
  var R = 0.5, S3 = Math.sqrt(3) / 2;
  function radius(deg) { var t = deg * Math.PI / 180; return [0.5, 0.5, 0.5 + R * Math.sin(t), 0.5 - R * Math.cos(t)]; }
  function strips(n, upright) { return range(1, n - 1).map(function (i) { var p = i / n; return upright ? [p, 0, p, 1] : [0, p, 1, p]; }); }
  var CROSS = [[0.5, 0, 0.5, 1], [0, 0.5, 1, 0.5]], DIAGONALS = [[0, 0, 1, 1], [1, 0, 0, 1]];
  function ways(shape, parts) {
    if (shape === 'circle') {
      return parts === 2 ? [[[0.5, 0, 0.5, 1]], [[0, 0.5, 1, 0.5]]]
        : [0, 45].map(function (o) { return range(0, parts - 1).map(function (i) { return radius(o + i * 360 / parts); }); });
    }
    if (parts === 2) return [strips(2, true), strips(2, false), [DIAGONALS[0]]];
    if (parts === 3) return [strips(3, true), strips(3, false)];
    return [CROSS, DIAGONALS, strips(4, true), strips(4, false)];
  }
  function cutQ(s, parts, done) { return { kind: 'cut', shape: s[0], ratio: s[1], parts: parts, done: done }; }

  // Pieces of a cut cake, as shares of its area: flood a fine grid that cannot cross a string.
  function pieces(shape, cuts) {
    var N = 100, inside = [], i, x, y;
    function px(k) { return (k + 0.5137) / N; }
    function py(k) { return (k + 0.4871) / N; }
    for (y = 0; y < N; y++) for (x = 0; x < N; x++)
      inside[y * N + x] = shape !== 'circle' || Math.pow(px(x) - 0.5, 2) + Math.pow(py(y) - 0.5, 2) <= 0.25;
    var lines = cuts.map(function (c) {   // leeway: each end runs a little on, so strings that nearly meet do meet
      var dx = c[2] - c[0], dy = c[3] - c[1], len = Math.hypot(dx, dy) || 1, ux = dx / len * 0.03, uy = dy / len * 0.03;
      return [c[0] - ux, c[1] - uy, c[2] + ux, c[3] + uy];
    });
    function side(ax, ay, bx, by, cx, cy) { return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); }
    function blocked(ax, ay, bx, by) {
      return lines.some(function (l) {
        return side(l[0], l[1], l[2], l[3], ax, ay) * side(l[0], l[1], l[2], l[3], bx, by) <= 0 &&
          side(ax, ay, bx, by, l[0], l[1]) * side(ax, ay, bx, by, l[2], l[3]) <= 0;
      });
    }
    var seen = [], sizes = [], count = inside.filter(Boolean).length;
    for (i = 0; i < N * N; i++) {
      if (!inside[i] || seen[i]) continue;
      var stack = [i], n = 0; seen[i] = true;
      while (stack.length) {
        var k = stack.pop(); n++;
        x = k % N; y = (k - x) / N;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          var u = x + d[0], v = y + d[1], j = v * N + u;
          if (u >= 0 && v >= 0 && u < N && v < N && inside[j] && !seen[j] && !blocked(px(x), py(y), px(u), py(v))) { seen[j] = true; stack.push(j); }
        });
      }
      if (n / count > 0.01) sizes.push(n / count);
    }
    return sizes;
  }
  function equal(shape, cuts, parts) {
    if (!Array.isArray(cuts) || !cuts.every(function (c) { return Array.isArray(c) && c.length === 4; })) return false;
    var p = pieces(shape, cuts);
    return p.length === parts && p.every(function (s) { return Math.abs(s - 1 / parts) < 0.025; });
  }
  // Two drawings are the same if each lies along the other, however the strings were split up.
  function sameCuts(a, b) {
    function off(x, y, d) {
      var dx = d[2] - d[0], dy = d[3] - d[1], t = Math.max(0, Math.min(1, ((x - d[0]) * dx + (y - d[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(x - d[0] - t * dx, y - d[1] - t * dy);
    }
    function along(p, q) {
      return p.every(function (c) {
        return range(0, 40).every(function (i) {
          var x = c[0] + (c[2] - c[0]) * i / 40, y = c[1] + (c[3] - c[1]) * i / 40;
          return q.some(function (d) { return off(x, y, d) < 0.05; });
        });
      });
    }
    return along(a, b) && along(b, a);
  }

  function area(p) {
    return Math.abs(p.reduce(function (t, a, i) { var b = p[(i + 1) % p.length]; return t + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  }
  var PIECES = {
    top: [[0, 0], [1, 0], [0.5, 0.5]], side: [[0, 0], [0.5, 0.5], [0, 1]], corner: [[0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]],
    strip: [[0, 0], [0.25, 0], [0.25, 1], [0, 1]], slice: [[0, 0], [1, 0], [1, 0.25], [0, 0.25]], half: [[0, 0], [0.5, 0], [0.5, 1], [0, 1]],
    sliver: [[0, 0], [1, 0], [1, 0.12], [0, 0.12]], slab: [[0, 0], [1, 0], [1, 0.4], [0, 0.4]]
  };
  function compares() {
    var same = [], differ = [], names = Object.keys(PIECES);
    [1.6, 2].forEach(function (ratio) {
      names.forEach(function (a) { names.forEach(function (b) {
        if (a === b) return;
        var q = { kind: 'compare', ratio: ratio, left: PIECES[a], right: PIECES[b] };
        (Math.abs(area(PIECES[a]) - area(PIECES[b])) < 0.001 ? same : differ).push(q);
      }); });
    });
    return [{ w: 2, list: same }, { w: 3, list: differ }];   // always saying 'same' must not pay
  }
  function sets(kind, take, parts, lo, hi) {
    return range(lo, hi, parts).map(function (n) { return { kind: kind, take: take, parts: parts, total: n }; });
  }
  var FRACTIONS = [[1, 3], [1, 4], [2, 4], [3, 4]];
  var STAGES = {
    19: [function () {      // half of them show the string down the middle already done: find a different fair cut
           return [{ w: 1, list: SHAPES.map(function (s) { return cutQ(s, 2, null); }) },
                   { w: 1, list: SHAPES.map(function (s) { return cutQ(s, 2, ways(s[0], 2)[0]); }) }];
         },
         function () {
           // Half the questions show the plain cross already done, so always cutting a cross wins only half.
           var fresh = SHAPES.map(function (s) { return cutQ(s, 4, null); }), crossed = [], again = [];
           SHAPES.forEach(function (s) { ways(s[0], 4).forEach(function (w, i) { (i ? again : crossed).push(cutQ(s, 4, w)); }); });
           return [{ w: 1, list: fresh }, { w: 2, list: crossed }, { w: 1, list: again }];
         },
         compares,
         function () { return [{ w: 2, list: sets('set', 1, 2, 2, 20) }, { w: 1, list: sets('set', 1, 4, 4, 20) }]; }],
    30: [function () {
           var shapes = [], ribbons = [];
           FRACTIONS.forEach(function (f) {
             SHAPES.forEach(function (s) { shapes.push({ kind: 'shape', shape: s[0], ratio: s[1], take: f[0], parts: f[1] }); });
             [12, 24].forEach(function (cm) { ribbons.push({ kind: 'ribbon', cm: cm, take: f[0], parts: f[1] }); });
           });
           return [{ w: 2, list: shapes }, { w: 1, list: ribbons }];
         },
         function () { return [{ w: 1, list: sets('set', 1, 3, 3, 30) }, { w: 1, list: sets('set', 1, 4, 4, 40) }]; },
         function () { return [{ w: 1, list: sets('set', 2, 4, 4, 40) }, { w: 1, list: sets('set', 3, 4, 4, 40) }]; },
         function () {
           return [sets('write', 1, 2, 2, 20), sets('write', 1, 3, 3, 30), sets('write', 1, 4, 4, 40),
                   sets('write', 2, 4, 4, 40), sets('write', 3, 4, 4, 40)].map(function (l) { return { w: 1, list: l }; });
         },
         function () {
           var cover = SHAPES.map(function (s) { return { kind: 'cover', on: s[0], ratio: s[1] }; })
             .concat([12, 24].map(function (cm) { return { kind: 'cover', on: 'ribbon', cm: cm }; }));
           return [{ w: 1, list: cover }, { w: 1, list: sets('write', 2, 4, 4, 40).concat(sets('write', 1, 2, 4, 20).filter(function (q) { return q.total % 4 === 0; })) }];
         }]
  };
  function answer(q) {
    switch (q.kind) {
      case 'cut': return ways(q.shape, q.parts).filter(function (w) { return !q.done || !sameCuts(w, q.done); })[0];
      case 'compare': var d = area(q.left) - area(q.right); return Math.abs(d) < 0.001 ? 'same' : d > 0 ? 'left' : 'right';
      case 'set': return q.total * q.take / q.parts;
      case 'shape': return { cuts: ways(q.shape, q.parts)[0], take: q.take };
      case 'ribbon': return q.cm * q.take / q.parts;
      case 'write': return { take: q.take, parts: q.parts, result: q.total * q.take / q.parts };
      case 'cover': return 2;
    }
  }
  function isRight(q, a) {
    if (q.kind === 'cut') return equal(q.shape, a, q.parts) && !(q.done && sameCuts(a, q.done));
    if (q.kind === 'shape') return a.take === q.take && equal(q.shape, a.cuts, q.parts);
    if (q.kind === 'write') return a.take > 0 && a.parts > 0 && a.take * q.parts === q.take * a.parts && a.result === q.total * q.take / q.parts;
    return a === answer(q);
  }
  function slip(q) {
    var right = answer(q);
    switch (q.kind) {
      case 'cut': return right.map(function (c, i) {          // "the bigger half"
        return i ? c : c.map(function (v, k) { return v + (Math.abs(c[0] - c[2]) < Math.abs(c[1] - c[3]) ? (k % 2 ? 0 : 0.15) : (k % 2 ? 0.15 : 0)); });
      });
      case 'shape': return { cuts: right.cuts, take: q.take + 1 };
      case 'compare': return right === 'same' ? 'left' : 'same';
      case 'write': return { take: q.take, parts: q.parts, result: right.result + 1 };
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
  else root.CUT_THE_CAKE_QUESTIONS = Q;
})(this);
