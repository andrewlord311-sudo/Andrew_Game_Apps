// Build a Boat: question-making only. Node and page (BUILD_A_BOAT_QUESTIONS).
// Stop 2 grid: each square cell is four triangles N,E,S,W; an outline is a list of "x,y,N" keys (y down).
//   PIECES (in q.shapes) give each piece's triangles at turn 0; turn = quarter turns clockwise, then the piece is
//   pushed to the top left; a placement is {piece, turn, x, y}.
//   kind 'fit' {outline, tray:[piece names], shapes}; 'another' also has done:[placements] (fit it differently).
//   q.solution is one way (don't show it). Answer: [placements]. Any arrangement that fills the outline exactly is accepted.
// kind 'fetch' {name, tray:[{shape, size, tilt}]} answer: index of any item that is one (a square is a rectangle,
//   a cube is a cuboid).
// kind 'sides' {sides, points:[[x,y]..], tilt}: answer number of sides.
// kind 'mirror' {cells:[[x,y]..]} left half of a 6 by 4 grid, mirror at x = 3. Answer: the right half's cells.
// kind 'print' {print, choices} answer a solid; or {solid, choices} answer a print.
// kind 'count' {solid, of:'faces'|'edges'|'corners'} answer number.
// kind 'sort' {rule, items:[{name, sides}]} answer: indexes of all that fit the rule, any order.
// Stop 2: 1 two pieces; 2 three or four; 3 five or six; 4 square from two triangles; 5 another way.
// Stop 15: 1 flat shapes; 2 solids.   Stop 32: 1 sides; 2 mirror; 3 prints; 4 counts; 5 sort.
(function (root) {
  var Qs = 'NESW';
  function cell(x, y, q) { return (q || 'NESW').split('').map(function (k) { return [x, y, k]; }); }
  var PIECES = {
    square: cell(0, 0), rect: cell(0, 0).concat(cell(1, 0)), tri: cell(0, 0, 'NW'),
    bigtri: cell(0, 0).concat(cell(1, 0, 'NW'), cell(0, 1, 'NW')), ell: cell(0, 0).concat(cell(0, 1), cell(1, 1))
  };
  function cells(p) {
    if (!PIECES[p.piece]) return [];
    var c = PIECES[p.piece];
    for (var t = 0; t < ((p.turn % 4) + 4) % 4; t++) c = c.map(function (k) { return [-k[1], k[0], Qs[(Qs.indexOf(k[2]) + 1) % 4]]; });
    var mx = Math.min.apply(null, c.map(function (k) { return k[0]; })), my = Math.min.apply(null, c.map(function (k) { return k[1]; }));
    return c.map(function (k) { return (k[0] - mx + p.x) + ',' + (k[1] - my + p.y) + ',' + k[2]; });
  }
  function neighbours(key) {
    var a = key.split(','), x = +a[0], y = +a[1], i = Qs.indexOf(a[2]);
    var d = [[0, -1], [1, 0], [0, 1], [-1, 0]][i];
    return [x + ',' + y + ',' + Qs[(i + 1) % 4], x + ',' + y + ',' + Qs[(i + 3) % 4], (x + d[0]) + ',' + (y + d[1]) + ',' + Qs[(i + 2) % 4]];
  }
  function fitQ(kind, solution, done) {
    var all = [].concat.apply([], solution.map(cells)).map(function (k) { return k.split(','); });
    var mx = Math.min.apply(null, all.map(function (a) { return +a[0]; })), my = Math.min.apply(null, all.map(function (a) { return +a[1]; }));
    var moved = solution.map(function (p) { return { piece: p.piece, turn: p.turn, x: p.x - mx, y: p.y - my }; });
    var tray = moved.map(function (p) { return p.piece; }).sort(), shapes = {};
    tray.forEach(function (n) { shapes[n] = PIECES[n]; });
    var q = { kind: kind, outline: [].concat.apply([], moved.map(cells)).sort(), tray: tray, shapes: shapes };
    q.solution = moved;
    if (done) q.done = done;
    return q;
  }
  // Join pieces edge to edge, with no overlaps.
  function outlines(counts, howMany) {
    return function () {
      var r = rng(counts[0] * 97), out = [], seen = {}, names = Object.keys(PIECES);
      while (out.length < howMany) {
        var n = counts[out.length % counts.length], placed = [], used = {};
        for (var tries = 0; placed.length < n && tries < 400; tries++) {
          var p = { piece: names[Math.floor(r() * (n > 4 ? 3 : names.length))], turn: Math.floor(r() * 4), x: Math.floor(r() * 7) - 3, y: Math.floor(r() * 7) - 3 };
          if (!placed.length) p.x = p.y = 0;
          var c = cells(p);
          if (c.some(function (k) { return used[k]; })) continue;
          if (placed.length && !c.some(function (k) { return neighbours(k).some(function (m) { return used[m]; }); })) continue;
          var all = Object.keys(used).concat(c).map(function (k) { return k.split(','); });
          var wide = function (i) { var v = all.map(function (a) { return +a[i]; }); return Math.max.apply(null, v) - Math.min.apply(null, v) + 1; };
          if (wide(0) > 4 || wide(1) > 4) continue;
          c.forEach(function (k) { used[k] = 1; });
          placed.push(p);
        }
        if (placed.length < n) continue;
        var q = fitQ('fit', placed), key = q.outline.join(';');
        if (!seen[key]) { seen[key] = 1; out.push(q); }
      }
      return out;
    };
  }
  function place(piece, turn, x, y) { return { piece: piece, turn: turn, x: x, y: y }; }
  var SQUARES = [[place('tri', 0, 0, 0), place('tri', 2, 0, 0)], [place('tri', 1, 0, 0), place('tri', 3, 0, 0)],
                 [place('bigtri', 0, 0, 0), place('bigtri', 2, 0, 0)], [place('bigtri', 1, 0, 0), place('bigtri', 3, 0, 0)]];

  var FLAT = ['circle', 'triangle', 'square', 'rectangle'], SOLIDS = ['cube', 'cuboid', 'sphere', 'pyramid'];
  function counts(name, shape) { return shape === name || name === 'rectangle' && shape === 'square' || name === 'cuboid' && shape === 'cube'; }
  function fetch(names) {
    return function () {
      return names.map(function (name, n) {
        return { w: 1, list: range(1, 12).map(function (i) {
          var r = rng((n + 1) * 1000 + i);
          // A square is a rectangle and a cube is a cuboid: true, but only offered now and then, or always picking the square would pay.
          var twin = { rectangle: 'square', cuboid: 'cube' }[name], bag = twin && i % 4 ? names.map(function (s) { return s === twin ? names[i % 2 ? 0 : names === FLAT ? 1 : 3] : s; }) : names;
          return { kind: 'fetch', name: name, tray: shuffled(bag, n * 50 + i).map(function (s) {
            return { shape: s, size: [0.5, 0.65, 0.8, 1][Math.floor(r() * 4)], tilt: names === FLAT ? Math.floor(r() * 12) * 15 + 10 : 0 };
          }) };
        }) };
      });
    };
  }
  // Prints are left by flat faces only (a cylinder leaves a circle). The rectangle print is drawn oblong, so a cube can't leave it.
  var PRINTS = { cube: ['square'], cuboid: ['rectangle'], 'square pyramid': ['square', 'triangle'], cylinder: ['circle'] };
  var COUNTS = { cube: { faces: 6, edges: 12, corners: 8 }, cuboid: { faces: 6, edges: 12, corners: 8 }, 'square pyramid': { faces: 5, edges: 8, corners: 5 } };
  var THINGS = [['triangle', 3], ['square', 4], ['rectangle', 4], ['pentagon', 5], ['hexagon', 6], ['circle', 0],
    ['sail', 3], ['pennant', 3], ['window', 4], ['door', 4], ['crate lid', 4], ['porthole', 0], ['lifebuoy', 0], ['wheel', 0], ['hatch', 6], ['lamp glass', 5]];
  var RULES = { 'three sides': function (s) { return s === 3; }, 'four sides': function (s) { return s === 4; },
    'no corners': function (s) { return s === 0; }, 'more than four sides': function (s) { return s > 4; } };

  var STAGES = {
    2: [outlines([2], 30), outlines([3, 4], 40), outlines([5, 6], 40),
        function () { return [fitQ('fit', SQUARES[0]), fitQ('fit', SQUARES[2])]; },
        function () { return [0, 1, 2, 3].map(function (i) { return fitQ('another', SQUARES[i ^ 1], SQUARES[i]); }); }],
    15: [fetch(FLAT), fetch(SOLIDS)],
    32: [function () {
           return [3, 4, 5, 6].map(function (n) {
             return { w: 1, list: range(1, 8).map(function (i) {
               var r = rng(n * 100 + i), tilt = Math.floor(r() * 360);
               return { kind: 'sides', sides: n, tilt: tilt, points: range(0, n - 1).map(function (k) {
                 var t = (k * 360 / n + (i > 2 ? r() * 24 - 12 : 0) + tilt) * Math.PI / 180, d = i > 2 ? 0.4 + r() * 0.1 : 0.48;
                 return [Math.round((0.5 + d * Math.cos(t)) * 1000) / 1000, Math.round((0.5 + d * Math.sin(t)) * 1000) / 1000];
               }) };
             }) };
           });
         },
         function () {
           var r = rng(32), out = [], seen = {};
           while (out.length < 60) {
             var n = 3 + out.length % 4, set = {};
             while (Object.keys(set).length < n) set[Math.floor(r() * 3) + ',' + Math.floor(r() * 4)] = 1;
             var c = Object.keys(set).sort().map(function (k) { return k.split(',').map(Number); });
             var q = { kind: 'mirror', cells: c }, slid = slip(q).map(String).sort().join(';');
             if (!seen[c.join(';')] && slid !== answer(q).map(String).sort().join(';')) { seen[c.join(';')] = 1; out.push(q); }
           }
           return out;
         },
         function () {
           // The pyramid could answer two of the four, so it is left out of one, and the square out of its own question.
           var solids = Object.keys(PRINTS), flats = ['square', 'rectangle', 'triangle', 'circle'];
           return [{ w: 1, list: flats.map(function (p) { return { kind: 'print', print: p, choices: solids.filter(function (s) { return p !== 'square' || s !== 'square pyramid'; }) }; }) },
                   { w: 1, list: solids.map(function (s) { return { kind: 'print', solid: s, choices: flats.filter(function (p) { return s !== 'square pyramid' || p !== 'square'; }) }; }) }];
         },
         function () {
           var l = [];
           Object.keys(COUNTS).forEach(function (s) { ['faces', 'edges', 'corners'].forEach(function (of) { l.push({ kind: 'count', solid: s, of: of }); }); });
           return l;
         },
         function () {
           return Object.keys(RULES).map(function (rule, n) {
             var test = RULES[rule], yes = THINGS.filter(function (t) { return test(t[1]); }), no = THINGS.filter(function (t) { return !test(t[1]); });
             return { w: 1, list: range(1, 8).map(function (i) {
               var k = 2 + i % 2, items = shuffled(yes, n * 100 + i).slice(0, k).concat(shuffled(no, n * 100 + i + 50).slice(0, 6 - k));
               return { kind: 'sort', rule: rule, items: shuffled(items, i + n * 9).map(function (t) { return { name: t[0], sides: t[1] }; }) };
             }) };
           });
         }]
  };
  function fits(q, i) { return counts(q.name, q.tray[i].shape); }
  function answer(q) {
    switch (q.kind) {
      case 'fit': case 'another': return q.solution;
      case 'fetch': return range(0, q.tray.length - 1).filter(function (i) { return fits(q, i); })[0];
      case 'sides': return q.sides;
      case 'mirror': return q.cells.map(function (c) { return [5 - c[0], c[1]]; });
      case 'print': return q.solid ? PRINTS[q.solid].filter(function (p) { return q.choices.indexOf(p) >= 0; })[0] : q.choices.filter(function (s) { return PRINTS[s].indexOf(q.print) >= 0; })[0];
      case 'count': return COUNTS[q.solid][q.of];
      case 'sort': return range(0, q.items.length - 1).filter(function (i) { return RULES[q.rule](q.items[i].sides); });
    }
  }
  function shapeKey(list) { return list.map(function (p) { return cells(p).sort().join(' '); }).sort().join(';'); }
  function isRight(q, a) {
    switch (q.kind) {
      case 'fit': case 'another':
        if (!Array.isArray(a) || !a.every(function (p) { return p && PIECES[p.piece]; }) || a.map(function (p) { return p.piece; }).sort().join() !== q.tray.join()) return false;
        return [].concat.apply([], a.map(cells)).sort().join(';') === q.outline.join(';') &&
          !(q.done && shapeKey(a) === shapeKey(q.done));
      case 'fetch': return !!q.tray[a] && fits(q, a);
      case 'mirror': return Array.isArray(a) && a.map(String).sort().join(';') === answer(q).map(String).sort().join(';');
      case 'print': return q.solid ? PRINTS[q.solid].indexOf(a) >= 0 : !!PRINTS[a] && PRINTS[a].indexOf(q.print) >= 0;
      case 'sort': return Array.isArray(a) && a.slice().sort().join() === answer(q).join();
      default: return a === answer(q);
    }
  }
  function slip(q) {
    switch (q.kind) {
      case 'fit': return q.solution.slice(0, -1);
      case 'another': return q.done;
      case 'fetch': return range(0, q.tray.length - 1).filter(function (i) { return !fits(q, i); })[0];
      case 'mirror': return q.cells.map(function (c) { return [c[0] + 3, c[1]]; });     // slid, not flipped
      case 'print': return q.choices.filter(function (c) { return !isRight(q, c); })[0];
      case 'sort': return answer(q).slice(1);
      default: return answer(q) + 1;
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
  else root.BUILD_A_BOAT_QUESTIONS = Q;
})(this);
