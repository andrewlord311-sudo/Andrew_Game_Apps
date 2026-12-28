/* Puzzle makers shared by the printed sheets (Node) and the on-screen puzzles (browser). Same seed, same puzzle.
   MAKE.rng(seed) · shuffle(list, r) · wordsearch(words, size, seed, hard) · maze(cols, rows, seed) · solve(maze) · crossword([[word, clue]..], seed) */
(function (root) {
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(l, r) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  var RUDE = /ASS|BUM|TIT|SEX|FUK|FUC|CUNT|CNT|POO|WEE|DIE|KIL|GUN|WAR|DICK|COCK|CRAP|SHIT|ARSE|PISS|NAZI|FAT|HELL|SLUT|TWAT|WANK|KKK|GOD|DAMN/;
  function wordsearch(words, n, seed, hard, most) {
    for (var tries = 0; tries < (most || 400); tries++) {
      var r = rng(seed * 1000 + tries), g = [], at = [], ok = true, y, x, D = hard ? [[1, 0], [0, 1], [1, 1]] : [[1, 0], [0, 1]];
      for (y = 0; y < n; y++) g.push(new Array(n).fill(''));
      words.slice().sort(function (a, b) { return b.length - a.length; }).forEach(function (w) {
        if (!ok) return; var spots = [];
        D.forEach(function (d) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { if (x + d[0] * (w.length - 1) >= n || y + d[1] * (w.length - 1) >= n) continue; for (var i = 0, fit = 1; i < w.length && fit; i++) { var c = g[y + d[1] * i][x + d[0] * i]; if (c && c !== w[i]) fit = 0; } if (fit) spots.push([x, y, d]); } });
        if (!spots.length) { ok = false; return; } var by = D.map(function (d) { return spots.filter(function (s) { return s[2] === d; }); }).filter(function (l) { return l.length; }), l = by[Math.floor(r() * by.length)], s = l[Math.floor(r() * l.length)];
        for (var i = 0; i < w.length; i++) g[s[1] + s[2][1] * i][s[0] + s[2][0] * i] = w[i]; at.push({ w: w, x: s[0], y: s[1], dx: s[2][0], dy: s[2][1] });
      });
      if (!ok) continue; var used = g.map(function (q) { return q.map(function (c) { return !!c; }); }), AL = 'ABCDEFGHILMNOPRSTUY';
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (!g[y][x]) g[y][x] = AL[Math.floor(r() * AL.length)];
      var lines = []; for (y = 0; y < n; y++) { lines.push(g[y].join('')); lines.push(g.map(function (q) { return q[y]; }).join('')); } for (var k = -n; k < n; k++) { var a = '', b = ''; for (y = 0; y < n; y++) { if (g[y][y + k]) a += g[y][y + k]; if (g[y][k + n - y]) b += g[y][k + n - y]; } lines.push(a, b); }
      var bad = lines.some(function (t) { return [t, t.split('').reverse().join('')].some(function (q) { var m = q; words.forEach(function (w) { m = m.split(w).join('.'); }); return RUDE.test(m); }); });
      // each word must be there exactly once, or a child finds the "wrong" one
      var twice = words.some(function (w) { var c = 0; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [-1, -1], [1, -1], [-1, 1]].forEach(function (d) { for (var i = 0; i < w.length; i++) if ((g[y + d[1] * i] || [])[x + d[0] * i] !== w[i]) return; c++; }); return c !== 1; });
      if (!bad && !twice) return { grid: g, at: at, used: used, n: n };
    } throw new Error('no wordsearch for ' + words);
  }
  // cells[y][x] = {r: open to the right, d: open below}
  function maze(W, H, seed) {
    var r = rng(seed), c = [], seen = [], y, x; for (y = 0; y < H; y++) { c.push([]); seen.push([]); for (x = 0; x < W; x++) c[y].push({ r: 0, d: 0 }); }
    var st = [[0, 0]]; seen[0][0] = 1; while (st.length) { var p = st[st.length - 1], o = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (d) { return [p[0] + d[0], p[1] + d[1]]; }).filter(function (q) { return q[0] >= 0 && q[1] >= 0 && q[0] < W && q[1] < H && !seen[q[1]][q[0]]; }); if (!o.length) { st.pop(); continue; } var q = o[Math.floor(r() * o.length)]; if (q[0] > p[0]) c[p[1]][p[0]].r = 1; else if (q[0] < p[0]) c[q[1]][q[0]].r = 1; else if (q[1] > p[1]) c[p[1]][p[0]].d = 1; else c[q[1]][q[0]].d = 1; seen[q[1]][q[0]] = 1; st.push(q); }
    return { W: W, H: H, c: c };
  }
  function open(m, a, b) { var c = m.c; if (a[1] === b[1]) return Math.abs(a[0] - b[0]) === 1 && !!c[a[1]][Math.min(a[0], b[0])].r; return a[0] === b[0] && Math.abs(a[1] - b[1]) === 1 && !!c[Math.min(a[1], b[1])][a[0]].d; }
  function solve(m) { var q = [[0, 0]], from = { '0,0': null }; while (q.length) { var p = q.shift(); if (p[0] === m.W - 1 && p[1] === m.H - 1) { var out = []; while (p) { out.unshift(p); p = from[p]; } return out; } [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var n = [p[0] + d[0], p[1] + d[1]]; if (n[0] < 0 || n[1] < 0 || n[0] >= m.W || n[1] >= m.H || n in from || !open(m, p, n)) return; from[n] = p; q.push(n); }); } return null; }
  function mazePath(m, s) { var d = 'M0,0H' + m.W * s + 'V' + m.H * s + 'H0Z', x, y; for (y = 0; y < m.H; y++) for (x = 0; x < m.W; x++) { if (x < m.W - 1 && !m.c[y][x].r) d += 'M' + (x + 1) * s + ',' + y * s + 'v' + s; if (y < m.H - 1 && !m.c[y][x].d) d += 'M' + x * s + ',' + (y + 1) * s + 'h' + s; } return d; }
  function crossword(list, seed) {
    var best = null; for (var t = 0; t < 1500; t++) {
      var r = rng(seed * 997 + t), ws = shuffle(list, r).sort(function (a, b) { return b[0].length - a[0].length + (r() - .5) * 4; }), g = {}, put = [];
      function get(x, y) { return g[x + ',' + y]; }
      function fits(w, x, y, dx) { var dy = 1 - dx, cross = 0; if (get(x - dx, y - dy) || get(x + dx * w.length, y + dy * w.length)) return -1; for (var i = 0; i < w.length; i++) { var a = x + dx * i, b = y + dy * i, c = get(a, b); if (c) { if (c !== w[i]) return -1; cross++; } else if (get(a + dy, b + dx) || get(a - dy, b - dx)) return -1; } return cross === w.length ? -1 : cross; }
      ws.forEach(function (e, k) { var w = e[0], opts = []; if (!k) opts.push([0, 0, 1, 1]); else put.forEach(function (p) { for (var i = 0; i < p.w.length; i++) for (var j = 0; j < w.length; j++) if (p.w[i] === w[j]) { var dx = p.dx ? 0 : 1, x = p.x + p.dx * i - dx * j, y = p.y + (1 - p.dx) * i - (1 - dx) * j, f = fits(w, x, y, dx); if (f > 0) opts.push([x, y, dx, f]); } });
        if (!opts.length) return; var bx = function (o) { var X = put.map(function (p) { return [p.x, p.x + p.dx * (p.w.length - 1), p.y, p.y + (1 - p.dx) * (p.w.length - 1)]; }).concat([[o[0], o[0] + o[2] * (w.length - 1), o[1], o[1] + (1 - o[2]) * (w.length - 1)]]); return Math.max.apply(null, X.map(function (q) { return q[1]; })) - Math.min.apply(null, X.map(function (q) { return q[0]; })) + Math.max.apply(null, X.map(function (q) { return q[3]; })) - Math.min.apply(null, X.map(function (q) { return q[2]; })); };
        opts.sort(function (a, b) { return bx(a) - bx(b) - (a[3] - b[3]) * 2; }); var o = opts[0]; for (var i = 0; i < w.length; i++) g[(o[0] + o[2] * i) + ',' + (o[1] + (1 - o[2]) * i)] = w[i]; put.push({ w: w, clue: e[1], x: o[0], y: o[1], dx: o[2] }); });
      var xs = Object.keys(g).map(function (k) { return +k.split(',')[0]; }), ys = Object.keys(g).map(function (k) { return +k.split(',')[1]; }), x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), W = Math.max.apply(null, xs) - x0 + 1, H = Math.max.apply(null, ys) - y0 + 1, score = put.length * 100 - Math.max(W, H * 1.35) * 5 - (W + H);
      if (!best || score > best.score) best = { score: score, put: put.map(function (p) { return { w: p.w, clue: p.clue, x: p.x - x0, y: p.y - y0, dx: p.dx }; }), W: W, H: H };
    }
    var n = 0, num = {}; best.put.sort(function (a, b) { return a.y - b.y || a.x - b.x; }).forEach(function (p) { var k = p.x + ',' + p.y; p.n = num[k] = num[k] || ++n; }); best.all = best.put.length === list.length; return best;
  }
  var M = { rng: rng, shuffle: shuffle, wordsearch: wordsearch, maze: maze, solve: solve, open: open, mazePath: mazePath, crossword: crossword };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MAKE = M;
})(typeof window !== 'undefined' ? window : globalThis);
