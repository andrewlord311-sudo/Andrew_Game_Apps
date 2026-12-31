// Cut the Cake: stretch a string over a cake to cut equal parts. Stops 19 and 30. Snick the crab is host.
(function () {
  var H = window.HARBOUR, Q = window.CUT_THE_CAKE_QUESTIONS, mount = document.getElementById('game');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!/[?&]stop=/.test(location.search)) history.replaceState(null, '', location.search ? location.search + '&stop=19' : '?stop=19');

  var INK = '#2b2250', M = 16, DEEP = 9, uid = 0, turns = 0;
  var FLAVOURS = [['#ffd3e2', '#ff5d8f'], ['#c98a62', '#fff3dc'], ['#ffe680', '#ff8f3f'], ['#c5efd6', '#3f8fdc'], ['#e3cdf7', '#ffb020']];

  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function svg(tag, attrs, parent) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }
  function num(n) { return H.numberIds(n); }
  var taught = {};
  function words() { return [].concat.apply([], [].slice.call(arguments).map(function (a) { return typeof a === 'number' ? num(a) : a; })); }
  function frac(a, b) { return '<span class="ct-f"><b>' + a + '</b><b>' + b + '</b></span>'; }
  function fracIds(take, parts) {
    if (take === 1) return [parts === 2 ? 'half' : parts === 3 ? 'third' : 'quarter'];
    return words(take, 'quarters');
  }
  function shuffle(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  // Three number tiles: the right one is smallest, middle or biggest equally often, so no habit wins.
  function choices(right, others) {
    var small = [], big = [];
    others.forEach(function (v) { var l = v < right ? small : v > right ? big : null; if (l && v > 0 && l.indexOf(v) < 0) l.push(v); });
        for (var k = 1; big.length < 2; k++) if (big.indexOf(right + k) < 0) big.push(right + k);
    for (k = 1; small.length < 2 && right - k >= 0; k++) if (small.indexOf(right - k) < 0) small.push(right - k);
    shuffle(small); shuffle(big);
    var rank = Math.floor(Math.random() * 3);
    if (rank > small.length) rank = Math.floor(Math.random() * (small.length + 1));
    return small.slice(0, rank).concat([right], big.slice(0, 2 - rank)).sort(function (a, b) { return a - b; });
  }

  // ------------------------------------------------------------ geometry, in fractions of the cake's box
  function outline(shape) {
    if (shape !== 'circle') return [[0, 0], [1, 0], [1, 1], [0, 1]];
    var l = [];
    for (var a = 0; a < 360; a += 5) l.push(rim(a));
    return l;
  }
  function rim(deg) { var t = deg * Math.PI / 180; return [0.5 + 0.5 * Math.sin(t), 0.5 - 0.5 * Math.cos(t)]; }
  function pegsFor(shape, parts) {
    if (shape === 'circle') return (parts === 3 ? [0, 60, 90, 120, 180, 240, 270, 300] : [0, 45, 90, 135, 180, 225, 270, 315]).map(rim).concat([[0.5, 0.5]]);
    var at = parts === 3 ? [0, 1 / 3, 0.5, 2 / 3, 1] : [0, 0.25, 0.5, 0.75, 1], l = [];
    at.forEach(function (t) { l.push([t, 0], [t, 1]); });
    at.slice(1, -1).forEach(function (t) { l.push([0, t], [1, t]); });
    return l;
  }
  function area(p) { var t = 0; p.forEach(function (a, i) { var b = p[(i + 1) % p.length]; t += a[0] * b[1] - b[0] * a[1]; }); return t / 2; }
  function centroid(p) {
    var x = 0, y = 0, A = 0;
    p.forEach(function (a, i) { var b = p[(i + 1) % p.length], c = a[0] * b[1] - b[0] * a[1]; A += c; x += (a[0] + b[0]) * c; y += (a[1] + b[1]) * c; });
    return [x / (3 * A), y / (3 * A)];
  }
  function inside(pt, p) {
    var c = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++)
      if ((p[i][1] > pt[1]) !== (p[j][1] > pt[1]) && pt[0] < (p[j][0] - p[i][0]) * (pt[1] - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
    return c;
  }
  // The pieces the strings really make: every face of the drawing, as a polygon.
  function faces(shape, cuts) {
    var out = outline(shape), segs = out.map(function (p, i) { return [p, out[(i + 1) % out.length]]; });
    cuts.forEach(function (c) { segs.push([[c[0], c[1]], [c[2], c[3]]]); });
    var nodes = [], adj = [];
    function node(p) {
      for (var i = 0; i < nodes.length; i++) if (Math.hypot(nodes[i][0] - p[0], nodes[i][1] - p[1]) < 0.012) return i;
      nodes.push(p); adj.push([]); return nodes.length - 1;
    }
    segs.forEach(function (s) {
      var a = s[0], b = s[1], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, ts = [0, 1];
      if (!L) return;
      segs.forEach(function (o) {
        var c = o[0], d = o[1], ex = d[0] - c[0], ey = d[1] - c[1], den = dx * ey - dy * ex;
        if (Math.abs(den) > 1e-9) {
          var t = ((c[0] - a[0]) * ey - (c[1] - a[1]) * ex) / den, u = ((c[0] - a[0]) * dy - (c[1] - a[1]) * dx) / den;
          if (t > 1e-6 && t < 1 - 1e-6 && u > -0.01 && u < 1.01) ts.push(t);
        }
        [c, d].forEach(function (p) {
          var t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L;
          if (t > 0 && t < 1 && Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]) < 0.008) ts.push(t);
        });
      });
      ts.sort(function (x, y) { return x - y; });
      var last = null;
      ts.forEach(function (t) {
        var n = node([a[0] + t * dx, a[1] + t * dy]);
        if (last !== null && last !== n && adj[last].indexOf(n) < 0) { adj[last].push(n); adj[n].push(last); }
        last = n;
      });
    });
    for (var again = true; again;) {                      // loose ends cut nothing
      again = false;
      adj.forEach(function (l, i) { if (l.length === 1) { var j = l[0]; adj[j].splice(adj[j].indexOf(i), 1); adj[i] = []; again = true; } });
    }
    adj.forEach(function (l, i) {
      l.sort(function (a, b) { return Math.atan2(nodes[a][1] - nodes[i][1], nodes[a][0] - nodes[i][0]) - Math.atan2(nodes[b][1] - nodes[i][1], nodes[b][0] - nodes[i][0]); });
    });
    var seen = {}, res = [];
    adj.forEach(function (l, i) {
      l.forEach(function (j) {
        var u = i, v = j, poly = [];
        while (!seen[u + '-' + v]) {
          seen[u + '-' + v] = 1; poly.push(nodes[u]);
          var k = adj[v].indexOf(u), w = adj[v][(k - 1 + adj[v].length) % adj[v].length];
          u = v; v = w;
        }
        if (poly.length > 2 && area(poly) > 0.008) res.push(poly);
      });
    });
    return res.sort(function (a, b) { var p = centroid(a), q = centroid(b); return Math.round((p[1] - q[1]) * 20) || p[0] - q[0]; });
  }

  // ------------------------------------------------------------ the cake
  function W100(ratio) { return 100 * (ratio || 1); }
  function path(poly, w, dy) { return 'M' + poly.map(function (p) { return (p[0] * w).toFixed(2) + ',' + (p[1] * 100 + (dy || 0)).toFixed(2); }).join('L') + 'Z'; }
  function faceArt(w) {
    var s = Math.min(w, 100) / 100;
    return '<g transform="translate(' + w / 2 + ' 50) scale(' + s + ')"><g fill="' + INK + '"><ellipse cx="-17" cy="-10" rx="6" ry="8"/><ellipse cx="17" cy="-10" rx="6" ry="8"/></g><circle cx="-15" cy="-13" r="2.4" fill="#fff"/><circle cx="19" cy="-13" r="2.4" fill="#fff"/><ellipse cx="-29" cy="8" rx="8" ry="5" fill="#ff5d7f" opacity=".7"/><ellipse cx="29" cy="8" rx="8" ry="5" fill="#ff5d7f" opacity=".7"/><path d="M-21,9 Q0,35 21,9" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>';
  }
  // One piece: sponge with its jam, then the icing with sprinkles.
  function pieceArt(g, poly, w, fl, mark) {
    var side = '';
    poly.forEach(function (p, i) {
      var q = poly[(i + 1) % poly.length];
      function band(a, b, fill) { side += '<path d="M' + p[0] * w + ',' + (p[1] * 100 + a) + 'L' + q[0] * w + ',' + (q[1] * 100 + a) + 'L' + q[0] * w + ',' + (q[1] * 100 + b) + 'L' + p[0] * w + ',' + (p[1] * 100 + b) + 'Z" fill="' + fill + '"/>'; }
      band(0, DEEP, '#e9ab59'); band(DEEP * .42, DEEP * .66, '#d9486b');
      side += '<path d="M' + p[0] * w + ',' + (p[1] * 100 + DEEP) + 'L' + q[0] * w + ',' + (q[1] * 100 + DEEP) + '" stroke="' + INK + '" stroke-width="1.2" stroke-linecap="round"/>';
    });
    var id = 'ct-c' + (++uid), dots = '';
    for (var k = 0; k < 46; k++) {
      var x = (k * 61.8 % 100) / 100, y = (k * 37.3 % 100) / 100, pt = [x, y];
      if (inside(pt, poly)) dots += '<path d="M' + x * w + ',' + y * 100 + 'l' + [2.4, 1, -1.8][k % 3] + ',' + [.8, 2.4, 1.8][k % 3] + '" stroke="' + (k % 2 ? fl[1] : '#fffdf7') + '" stroke-width="1.7" stroke-linecap="round"/>';
    }
    g.innerHTML = side + '<clipPath id="' + id + '"><path d="' + path(poly, w) + '"/></clipPath>' +
      '<path class="ct-top" d="' + path(poly, w) + '" fill="' + (mark ? '#fff27a' : fl[0]) + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<g clip-path="url(#' + id + ')" pointer-events="none">' + dots + '<g class="ct-face" opacity="0">' + faceArt(w) + '</g></g>';
    if (mark) { var c = centroid(poly); g.insertAdjacentHTML('beforeend', '<g transform="translate(' + c[0] * w + ' ' + c[1] * 100 + ')" pointer-events="none"><circle r="6.5" fill="#ec3f4e" stroke="' + INK + '" stroke-width="1.4"/><path d="M0,-6 q1,-7 7,-8" fill="none" stroke="#3c8a4a" stroke-width="1.8"/><circle cx="-2" cy="-2" r="1.8" fill="#fff"/></g>'); }
  }
  // opt: shape, ratio, parts, flavour, edit(onChange), pick (tap pieces), pegs:false
  function cake(host, opt) {
    var w = W100(opt.ratio), shape = opt.shape, fl = FLAVOURS[opt.flavour % FLAVOURS.length];
    var root = svg('svg', { 'class': 'ct-cake' + (opt.edit ? ' is-cut' : ''), viewBox: -M + ' ' + -M + ' ' + (w + 2 * M) + ' ' + (100 + 2 * M + DEEP), preserveAspectRatio: 'xMidYMax meet' });
    var board = svg('g', {}, root);
    function plate(dy, fill) {
      var a = { fill: fill, stroke: INK, 'stroke-width': 1.4 };
      if (shape === 'circle') { a.cx = 50; a.cy = 50 + DEEP + dy; a.r = 57; svg('circle', a, board); }
      else { a.x = -8; a.y = -8 + DEEP + dy; a.width = w + 16; a.height = 116; a.rx = 12; svg('rect', a, board); }
    }
    plate(3, '#8fb3dc'); plate(0, '#fffdf6');
    var body = svg('g', {}, root), strings = svg('g', {}, root), crumbs = svg('g', { 'pointer-events': 'none' }, root), labels = svg('g', { 'pointer-events': 'none' }, root), pegG = svg('g', {}, root);
    var cuts = [], taken = [], polys = [], groups = [], pegs = [], armed = null, down = null, rubber = null, locked = false, apart = 0;
    host.appendChild(root);

    function pieces() { return faces(shape, cuts); }
    function draw() {
      body.innerHTML = ''; polys = pieces(); groups = [];
      // Taken pieces are remembered by where their middles are.
      var marks = polys.map(function (p) { return taken.some(function (t) { return inside(t, p); }); });
      polys.map(function (p, i) { return i; }).sort(function (a, b) { return centroid(polys[a])[1] - centroid(polys[b])[1]; }).forEach(function (i) {
        var g = svg('g', { 'class': 'ct-piece' }, body); pieceArt(g, polys[i], w, fl, marks[i]); groups[i] = g;
        if (opt.pick) {
          g.classList.add('ct-hit'); g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Piece ' + (i + 1)); g.dataset.i = i;
          g.addEventListener('click', function (e) { if (!e.detail) toggle(i); });
          g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(i); var n = groups[i]; if (n) n.focus(); } });
        }
      });
      strings.innerHTML = '';
      cuts.forEach(function (c) { string(c, strings); });
      pegG.style.pointerEvents = picking() ? 'none' : '';
      pegs.forEach(function (g) { g.setAttribute('tabindex', picking() ? -1 : 0); });
    }
    // All the pieces asked for are cut: now the child picks them, and the pegs take nothing.
    function picking() { return !!opt.pick && polys.length >= opt.parts; }
    function string(c, into) {
      var a = { x1: c[0] * w, y1: c[1] * 100, x2: c[2] * w, y2: c[3] * 100, 'stroke-linecap': 'round' };
      a.stroke = INK; a['stroke-width'] = 2.8; var u = svg('line', a, into);
      a.stroke = '#fffdf7'; a['stroke-width'] = 1.4; var v = svg('line', a, into);
      return [u, v];
    }
    function crumb(c) {
      for (var i = 0; i < 9; i++) {
        var t = (i + .5) / 9, x = (c[0] + (c[2] - c[0]) * t) * w + (i % 3 - 1) * 2.2, y = (c[1] + (c[3] - c[1]) * t) * 100 + (i % 2 ? 2 : -1.6);
        var d = svg('circle', { cx: x, cy: y, r: i % 3 ? 1.1 : 1.7, fill: '#e9ab59', stroke: INK, 'stroke-width': .5 }, crumbs);
        move(d, [{ transform: 'translateY(-7px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 350, delay: i * 30, fill: 'backwards' });
      }
    }
    function changed() { taken = opt.pick ? taken : []; draw(); if (opt.onChange) opt.onChange(); }
    function toggle(i) {
      if (locked || !polys[i] || polys.length < 2) return;
      var k = -1; taken.forEach(function (t, j) { if (inside(t, polys[i])) k = j; });
      if (k >= 0) taken.splice(k, 1); else taken.push(centroid(polys[i]));
      H.noise('bob'); draw(); if (opt.onChange) opt.onChange();
    }
    function same(c, d) {
      function near(a, b, x, y) { return Math.hypot(a - x, b - y) < .01; }
      return (near(c[0], c[1], d[0], d[1]) && near(c[2], c[3], d[2], d[3])) || (near(c[0], c[1], d[2], d[3]) && near(c[2], c[3], d[0], d[1]));
    }
    function add(c) {
      if (locked) return;
      var had = cuts.filter(function (d) { return same(c, d); })[0];
      if (had) cuts.splice(cuts.indexOf(had), 1);
      else {
        // a string along the edge cuts nothing
        var mx = (c[0] + c[2]) / 2, my = (c[1] + c[3]) / 2;
        if (shape !== 'circle' && (mx < .01 || mx > .99 || my < .01 || my > .99)) { wobble(c); return; }
        cuts.push(c); if (cuts.length > 6) cuts.shift();
        H.tick(); H.noise('bob');
      }
      crumbs.innerHTML = ''; if (!had) crumb(c);
      changed();
    }
    function wobble(c) {
      string(c, strings).forEach(function (l) { move(l, [{ transform: 'translate(0,0)' }, { transform: 'translate(2px,2px)' }, { transform: 'translate(-2px,-2px)' }, { opacity: 0 }], { duration: 500 }); setTimeout(function () { l.remove(); }, 480); });
    }

    // ---- pegs: tap two, or drag from one to another ----
    function pegAt(x, y) { return [x * w, y * 100]; }
    function choose(i) {
      if (locked || picking()) return;
      if (armed === null) { armed = i; pegs[i].classList.add('is-on'); H.tick(); return; }
      var a = armed; disarm();
      if (a !== i) add([opt.pegs[a][0], opt.pegs[a][1], opt.pegs[i][0], opt.pegs[i][1]]);
    }
    function disarm() { if (armed !== null) pegs[armed].classList.remove('is-on'); armed = null; }
    if (opt.pegs) opt.pegs.forEach(function (p, i) {
      var at = pegAt(p[0], p[1]), g = svg('g', { 'class': 'ct-peg', tabindex: 0, role: 'button', 'aria-label': 'Peg ' + (i + 1), transform: 'translate(' + at[0] + ' ' + at[1] + ')' }, pegG);
      svg('circle', { 'class': 'ct-dot', r: 3 }, g);
      g.addEventListener('click', function (e) { if (!e.detail) choose(i); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); choose(i); } });
      pegs.push(g);
    });
    function point(e) {
      var m = root.getScreenCTM(); if (!m) return null;
      return { x: (e.clientX - m.e) / m.a, y: (e.clientY - m.f) / m.d, k: m.a };
    }
    function nearest(pt, px) {
      var best = null, far = px / pt.k;
      opt.pegs.forEach(function (p, i) { var at = pegAt(p[0], p[1]), d = Math.hypot(at[0] - pt.x, at[1] - pt.y); if (d < far) { far = d; best = i; } });
      return best;
    }
    if (opt.pegs) {
      root.addEventListener('pointerdown', function (e) {
        if (locked || down) return;
        var pt = point(e); if (!pt) return;
        var i = picking() ? null : nearest(pt, opt.pick ? 30 : 64);
        if (i === null) {
          var g = opt.pick && e.target.closest ? e.target.closest('.ct-piece') : null;
          if (g) toggle(+g.dataset.i);
          return;
        }
        down = { i: i, id: e.pointerId, x: e.clientX, y: e.clientY };
        try { root.setPointerCapture(e.pointerId); } catch (x) {}
        e.preventDefault();
      });
      root.addEventListener('pointermove', function (e) {
        if (!down || e.pointerId !== down.id || locked) return;
        if (!rubber && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12) return;
        var pt = point(e), a = pegAt(opt.pegs[down.i][0], opt.pegs[down.i][1]);
        if (rubber) rubber.forEach(function (l) { l.remove(); });
        rubber = string([a[0] / w, a[1] / 100, pt.x / w, pt.y / 100], pegG);
        rubber.forEach(function (l) { l.setAttribute('pointer-events', 'none'); });
      });
      var up = function (e) {
        if (!down || e.pointerId !== down.id) return;
        var d = down; down = null;
        var dragged = !!rubber;
        if (rubber) { rubber.forEach(function (l) { l.remove(); }); rubber = null; }
        if (e.type === 'pointercancel' || locked) return;
        if (!dragged) return choose(d.i);
        var j = nearest(point(e), 70);
        disarm();
        if (j !== null && j !== d.i) add([opt.pegs[d.i][0], opt.pegs[d.i][1], opt.pegs[j][0], opt.pegs[j][1]]);
      };
      root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    }
    draw();

    var api = {
      el: root, w: w, add: add,
      cuts: function () { return cuts.map(function (c) { return c.slice(); }); },
      polys: function () { return polys; },
      groups: function () { return groups; },
      taken: function () { return polys.filter(function (p) { return taken.some(function (t) { return inside(t, p); }); }).length; },
      toggle: toggle,
      isTaken: function (i) { return !!polys[i] && taken.some(function (t) { return inside(t, polys[i]); }); },
      armed: function () { return armed === null ? null : pegs[armed]; },
      // The middle of a piece, on the screen.
      at: function (i) {
        var p = centroid(polys[i]), m = root.getScreenCTM(), x = p[0] * w, y = p[1] * 100;
        return { x: m.a * x + m.e, y: m.d * y + m.f };
      },
      // For the shows: the string is stretched from one dot to the other.
      stretch: function (s, ms) {
        var a = [s[0], s[1]], line = null, n = 0, of = 16;
        var from = api.peg(s[0], s[1]); from.classList.add('is-on');
        (function grow() {
          if (!root.isConnected) return;
          if (line) line.forEach(function (l) { l.remove(); });
          if (++n > of) { from.classList.remove('is-on'); disarm(); add(s); return; }
          line = string([a[0], a[1], a[0] + (s[2] - a[0]) * n / of, a[1] + (s[3] - a[1]) * n / of], pegG);
          line.forEach(function (l) { l.setAttribute('pointer-events', 'none'); });
          setTimeout(grow, ms / of);
        })();
      },
      // Every piece laid on the first, turned or flipped to fit, a little step up each so all can be counted.
      stack: function () {
        function px(p) { return p.map(function (q) { return [q[0] * w, q[1] * 100]; }); }
        // the lowest piece is the base, so the pile has room to grow
        var base = polys.length - 1, P = px(polys[base]), cp = centroid(P), up = 0;
        strings.style.display = pegG.style.display = 'none'; crumbs.innerHTML = '';
        polys.forEach(function (poly, k) {
          if (k === base) return;
          up++;
          var S = px(poly), cs = centroid(S), best = null;
          [[1, 0, 0, 1], [-1, 0, 0, 1], [1, 0, 0, -1], [0, 1, -1, 0], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, 1, 0], [0, -1, -1, 0]].forEach(function (m) {
            var T = S.map(function (p) { var x = p[0] - cs[0], y = p[1] - cs[1]; return [m[0] * x + m[2] * y + cp[0], m[1] * x + m[3] * y + cp[1]]; });
            var hit = 0;
            for (var i = 0; i < 400; i++) { var pt = [(i % 20 + .5) * w / 20, (Math.floor(i / 20) + .5) * 5]; if (inside(pt, T) !== inside(pt, P)) hit--; }
            if (!best || hit > best.hit) best = { hit: hit, m: m };
          });
          var m = best.m, e = cp[0] - (m[0] * cs[0] + m[2] * cs[1]) + up * 3, f = cp[1] - (m[1] * cs[0] + m[3] * cs[1]) - up * 7;
          groups[base].parentNode.appendChild(groups[k]);
          groups[k].style.transform = 'matrix(' + m.join(',') + ',' + e + ',' + f + ')';
        });
        groups[base].style.transform = '';
        groups[base].parentNode.insertBefore(groups[base], groups[base].parentNode.firstChild);
      },
      set: function (list, marks) { cuts = list.map(function (c) { return c.slice(); }); taken = []; crumbs.innerHTML = ''; labels.innerHTML = ''; apart = 0; disarm(); draw(); if (marks) { for (var i = 0; i < marks; i++) taken.push(centroid(polys[i])); draw(); } },
      undo: function () { if (locked || !cuts.length) return; cuts.pop(); crumbs.innerHTML = ''; H.tick(); changed(); },
      lock: function (v) { locked = v; if (v) disarm(); },
      pegs: function (show) { pegG.style.display = show ? '' : 'none'; },
      help: function (ways) { pegs.forEach(function (g, i) { g.classList.toggle('is-help', ways.some(function (c) { return same([c[0], c[1], opt.pegs[i][0], opt.pegs[i][1]], c) || same([opt.pegs[i][0], opt.pegs[i][1], c[2], c[3]], c); })); }); },
      peg: function (x, y) { var best = 0, far = 9; opt.pegs.forEach(function (p, i) { var d = Math.hypot(p[0] - x, p[1] - y); if (d < far) { far = d; best = i; } }); return pegs[best]; },
      // the proper cut: pieces part, the strings drop away
      part: function (k) {
        apart = k; strings.style.display = k ? 'none' : ''; pegG.style.display = k ? 'none' : '';
        polys.forEach(function (p, i) {
          var c = centroid(p), dx = (c[0] - .5) * w, dy = (c[1] - .5) * 100;
          groups[i].style.transform = 'translate(' + (dx * k).toFixed(2) + 'px,' + (dy * k).toFixed(2) + 'px)';
        });
        if (k) board.style.opacity = .85; else board.style.opacity = 1;
      },
      face: function (on) { body.querySelectorAll('.ct-face').forEach(function (f) { f.style.transition = 'opacity .5s'; f.setAttribute('opacity', on ? 1 : 0); }); },
      // back together after a slip, the child's strings and cherries as they were
      redraw: function () { crumbs.innerHTML = ''; labels.innerHTML = ''; apart = 0; strings.style.display = pegG.style.display = ''; board.style.opacity = 1; draw(); },
      number: function (i) {
        var c = centroid(polys[i]), x = (c[0] + (c[0] - .5) * apart) * w, y = (c[1] + (c[1] - .5) * apart) * 100;
        var g = svg('g', { transform: 'translate(' + x + ' ' + y + ')' }, labels);
        g.innerHTML = '<circle r="8" fill="#fffdf7" stroke="' + INK + '" stroke-width="1.4"/><text y="4" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="11" fill="' + INK + '">' + (i + 1) + '</text>';
      },
      // Lay the smallest piece on the biggest: what sticks out shows which is bigger.
      lay: function () {
        var order = polys.map(function (p, i) { return i; }).sort(function (a, b) { return area(polys[b]) - area(polys[a]); });
        if (order.length < 2) return;
        var big = order[0], small = order[order.length - 1];
        api.part(0); strings.style.display = 'none'; pegG.style.display = 'none'; labels.innerHTML = ''; crumbs.innerHTML = '';
        var P = polys[big].map(function (p) { return [p[0] * w, p[1] * 100]; }), S = polys[small].map(function (p) { return [p[0] * w, p[1] * 100]; });
        var cp = centroid(P), cs = centroid(S), best = null;
        [[1, 0, 0, 1], [-1, 0, 0, 1], [1, 0, 0, -1], [-1, 0, 0, -1], [0, 1, -1, 0], [0, -1, 1, 0], [0, 1, 1, 0], [0, -1, -1, 0]].forEach(function (m) {
          var T = S.map(function (p) { var x = p[0] - cs[0], y = p[1] - cs[1]; return [m[0] * x + m[2] * y, m[1] * x + m[3] * y]; });
          // try the middles together, and each corner to each corner
          var shifts = [cp];
          T.forEach(function (t, i) { if (i % Math.ceil(T.length / 8) === 0) P.forEach(function (q, j) { if (j % Math.ceil(P.length / 8) === 0) shifts.push([q[0] - t[0], q[1] - t[1]]); }); });
          shifts.forEach(function (s, n) {
            var hit = 0, all = 0;
            for (var i = 0; i < 100; i++) {
              var pt = [(i % 10 - 4.5) * 12, (Math.floor(i / 10) - 4.5) * 12];
              if (!inside(pt, T)) continue;
              all++; if (inside([pt[0] + s[0], pt[1] + s[1]], P)) hit++;
            }
            var score = all ? hit / all - (n ? 0 : -.001) : 0;
            if (!best || score > best.score) best = { score: score, m: m, s: s };
          });
        });
        var m = best.m, s = best.s, e = s[0] - (m[0] * cs[0] + m[2] * cs[1]), f = s[1] - (m[1] * cs[0] + m[3] * cs[1]);
        groups.forEach(function (g, i) { g.style.opacity = i === big || i === small ? 1 : .18; });
        body.appendChild(groups[big]); body.appendChild(groups[small]);
        groups[big].querySelector('.ct-top').setAttribute('fill', '#ff9f43');
        svg('path', { d: path(polys[big], w), 'class': 'ct-stick' }, groups[big]);
        groups[small].style.transform = 'matrix(' + m.join(',') + ',' + e + ',' + f + ')';
      }
    };
    return api;
  }
  // A little picture of a cake already cut.
  function mini(shape, ratio, cuts) {
    var w = W100(ratio), s = '<svg class="ct-old" viewBox="-4 -4 ' + (w + 8) + ' 108" aria-label="Already cut like this">';
    s += shape === 'circle' ? '<circle cx="50" cy="50" r="50" fill="#ffd3e2" stroke="' + INK + '" stroke-width="5"/>' : '<rect width="' + w + '" height="100" fill="#ffd3e2" stroke="' + INK + '" stroke-width="5"/>';
    cuts.forEach(function (c) { s += '<path d="M' + c[0] * w + ',' + c[1] * 100 + 'L' + c[2] * w + ',' + c[3] * 100 + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>'; });
    return s + '</svg>';
  }
  // The cake as it should be: equal pieces a little apart, the right number cherried.
  function finished(shape, ratio, cuts, take, fl) {
    var w = W100(ratio), s = svg('svg', { viewBox: -M + ' ' + -M + ' ' + (w + 2 * M) + ' ' + (100 + 2 * M + DEEP), preserveAspectRatio: 'xMidYMid meet' });
    faces(shape, cuts).forEach(function (p, i) {
      var c = centroid(p), g = svg('g', { transform: 'translate(' + (c[0] - .5) * w * .16 + ' ' + (c[1] - .5) * 16 + ')' }, s);
      pieceArt(g, p, w, FLAVOURS[fl % FLAVOURS.length], i < take);
    });
    return s;
  }
  function cherry() {
    return '<svg viewBox="0 0 40 40"><path d="M20,15 Q22,4 33,3" fill="none" stroke="#3c8a4a" stroke-width="3.4" stroke-linecap="round"/><circle cx="19" cy="24" r="13.5" fill="#ec3f4e" stroke="' + INK + '" stroke-width="3"/><circle cx="14" cy="19" r="4" fill="#fff" opacity=".85"/></svg>';
  }

  // ------------------------------------------------------------ one question
  function show(el, q, ctx) {
    var root = make('div', 'ct'), card = make('div', 'ct-card'), main = make('div', 'ct-main'), ctl = make('div', 'ct-ctl');
    var writing = q.kind === 'write';
    var snick = make('div', 'ct-snick'), serial = ++turns, mended = null, view, after = [], shares = [], flavour = ctx.stage - 1 + (ctx.stop === 30 ? 2 : 0);
    function alive() { return serial === turns; }
    // Only the first question of a stage may be shown a first step, and only the first time.
    var lesson = ctx.stop + ':' + ctx.stage, opening = !taught[lesson]; taught[lesson] = true;
    // Where there is a choice the hand floats over it and never presses.
    function hover(list) { document.body.classList.add('ct-hover'); return [].slice.call(list); }
    function pose(p) { snick.innerHTML = H.who.snick({ pose: p }); }
    pose('idle');
    root.append(card, main, ctl, snick); el.append(root);
    if (ctx.scene) ctx.scene.still(true);
    function bell() { return document.querySelector('.hb-bell'); }

    // In the show and the first go the counting is done out loud, where a child can see it.
    var showing = !!(ctx.watching || ctx.helping), demoing = showing, busy = false;
    function demo(run) { busy = true; run().then(function () { if (alive()) { busy = false; ctx.changed(); } }); return false; }
    function hurry() { demoing = busy = false; }     // the test hooks do not wait for the counting
    function tap(e) { return { el: e, act: function () { e.dispatchEvent(new MouseEvent('click')); } }; }
    function mid(e) { var r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    // Count 1, 2, 3 on the things themselves; then the last number goes into its place in the fraction.
    function counting(points, into) {
      var tags = [], n = points.length;
      return points.reduce(function (chain, p, i) {
        return chain.then(function () {
          if (!alive()) return;
          var t = make('b', 'ct-num', String(i + 1)); t.style.left = p.x + 'px'; t.style.top = p.y + 'px';
          document.body.append(t); tags.push(t); H.say(num(i + 1)); H.tick();
          return wait(380);
        });
      }, Promise.resolve()).then(function () {
        if (!alive() || !n) return;
        var z = mid(into), t = tags[n - 1]; t.style.left = z.x + 'px'; t.style.top = z.y + 'px';
        return wait(700).then(function () {
          if (!alive()) return;
          into.textContent = n; into.classList.add('ct-lit'); H.noise('bob');
          tags.forEach(function (e) { e.remove(); });
          return wait(200);
        });
      });
    }
    function half(i) { return card.querySelectorAll('.ct-order .ct-f b')[i]; }     // 0 top, 1 bottom

    function set(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = Math.max(0, w) + 'px'; e.style.height = Math.max(0, h) + 'px'; }
    // Order at the top (or left), the cake as big as it will go, keys below (or right), Snick in the corner.
    function arrange() {
      var W = innerWidth, Ht = innerHeight, bar = document.querySelector('.hb-bar');
      var top = (bar ? bar.getBoundingClientRect().bottom : 70) + 2;
      var b = bell() && bell().getBoundingClientRect(), bellTop = b && b.height ? b.top : Ht - 100;
            ctl.classList.toggle('is-wide', W > Ht && !writing);
      var sw;
      if (W <= Ht) {
        var ch = Ht < 700 ? 70 : 108, kh = ctl.childNodes.length ? (view && view.tall || (Ht < 700 ? 80 : 108)) : 0;
        set(card, 4, top, W - 8, ch);
        set(ctl, 4, bellTop - kh - 2, W - 8, kh);
        set(main, W * .02, top + ch + 4, W * .96, bellTop - kh - top - ch - 10);
        sw = Math.min(170, (W - (b ? b.width : 100)) / 2 - 8);
        set(snick, 4, Ht - sw * .72 - 4, sw, sw * .72);
      } else {
        var side = Math.round(Math.max(112, Math.min(260, W * .21)));
        var low = Ht < 500, keys = ctl.childNodes.length ? Math.max(side, view && view.side || 0) : (low ? 80 : 0);
        sw = Math.min(side, low ? 110 : 210);
        var kb = low ? Ht - 90 : bellTop - 4;
        set(card, 6, top, side, Ht - top - sw * .72 - 10);
        set(ctl, W - keys - 6, top, keys, kb - top);
        // the bell sits in the middle on a tall-enough screen: the cake stops above it
        var mw = W - side - keys - 20, mb = b && b.height && b.left < side + 10 + mw && b.right > side + 10 ? bellTop - 4 : Ht - 8;
        set(main, side + 10, top, mw, mb - top);
        set(snick, 6, Ht - sw * .72 - 4, sw, sw * .72);
      }
      snick.style.display = sw < 70 ? 'none' : '';
      after.forEach(function (f) { f(); });
    }
    document.addEventListener('harbour:place', arrange); window.addEventListener('resize', arrange);

    function changed() {
      ctx.changed();
      if (mended && view.answer() != null && Q.isRight(q, view.answer())) {
        var done = mended; mended = null; lock(true); pose('happy'); done();
      }
    }
    function lock(v) { if (view.lock) view.lock(v); shares.forEach(function (s) { s.lock(v); }); }
    function order(html, label, say) {
      var b = make('button', 'ct-order', html); b.type = 'button'; b.setAttribute('aria-label', label);
      b.addEventListener('click', function () { H.say(say || prompt(q)); ctx.changed(); });
      card.append(b); return b;
    }
    function key(label, html, onTap, into) {
      var b = make('button', 'hb-btn ct-key', html); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', onTap); (into || ctl).append(b); return b;
    }
    function friends(n) { var s = '<span class="ct-friends">'; for (var i = 0; i < n; i++) s += H.bob({ look: 'ahead' }); return s + '</span>'; }
    function praise(more) { return words(turns % 2 ? 'yes' : 'brilliant', more || []); }

    function finishView(v) {
      view = v;
      var t = v.test;
      v.test = { right: function () { hurry(); t.right(); }, wrong: function () { hurry(); t.wrong(); }, mend: function () { hurry(); t.mend.call(t); } };
      var right = v.right, slip = v.slip, reveal = v.reveal, ghost = v.ghost;
      v.ghost = function () { document.body.classList.remove('ct-hover'); return ghost(); };
      v.right = function () { lock(true); pose('happy'); return right(); };
      v.slip = function (a) { lock(true); pose('oops'); return wait(500).then(function () { if (alive()) return slip(a); }); };
      v.mend = function () { pose('point'); if (v.again) v.again(); lock(false); return new Promise(function (ok) { mended = ok; }); };
      v.reveal = function () {
        lock(true); pose('point');
        return wait(500).then(function () { if (alive()) return reveal(); }).then(function () { if (alive()) { pose('happy'); return wait(900); } });
      };
      v.destroy = function () {
        turns++; shares.forEach(function (s) { s.destroy(); });
        document.body.classList.remove('ct-hover');
        document.querySelectorAll('.ct-fly, .ct-num').forEach(function (f) { f.remove(); });
        document.removeEventListener('harbour:place', arrange); window.removeEventListener('resize', arrange);
      };
      arrange();
      return v;
    }

    // ================= cut the cake (and take pieces) =================
    if (q.kind === 'cut' || q.kind === 'shape') {
      var taking = q.kind === 'shape';
      var box = make('div', 'ct-box'); main.append(box);
      var target = null, kept = false;     // kept: the child's wrong cake is still just as they left it
      // The cake keeps as big as it can, with the target beside it or under it.
      var fit = function () {
        if (!target) return;
        var W = main.clientWidth, Ht = main.clientHeight, pw = W100(q.ratio) + 2 * M, ph = 100 + 2 * M + DEEP;
        var tw = Math.max(76, Math.min(230, W * .26)), th = Math.max(70, Math.min(200, Ht * .26));
        var beside = Math.min((W - tw - 8) / pw, Ht / ph) >= Math.min(W / pw, (Ht - th - 8) / ph);
        box.style.right = beside ? tw + 8 + 'px' : '0'; box.style.bottom = beside ? '0' : th + 8 + 'px';
        if (beside) th = Math.min(Ht, tw * ph / pw + 6); else tw = Math.min(W, th * pw / ph + 6);
        set(target, W - tw - (beside ? 0 : (W - tw) / 2), beside ? (Ht - th) / 2 : Ht - th, tw, th);
      };
      after.push(fit);
      var c = cake(box, { shape: q.shape, ratio: q.ratio, pegs: pegsFor(q.shape, q.parts), pick: taking, parts: q.parts, flavour: flavour + q.parts, onChange: function () { kept = false; undo.disabled = !c.cuts().length; if (demoing && taking) tally_(); changed(); } });
      var evenCut = function () {
        var sizes = c.polys().map(area);
        return sizes.length === q.parts && Math.max.apply(null, sizes) - Math.min.apply(null, sizes) < .02 * (q.shape === 'circle' ? .8 : 1);
      };
      // Taking: first the equal parts are counted (the bottom number), then the ones taken (the top).
      var counted = false, topped = false, noted = false;
      var tally_ = function () {
        if (busy || !evenCut()) return;
        var all = c.polys().map(function (p, i) { return i; });
        if (!counted) { counted = true; demo(function () { return wait(300).then(function () { return counting(all.map(c.at), half(1)); }); }); return; }
        if (c.taken() !== q.take) { topped = false; return; }
        if (!topped) { topped = true; demo(function () { return wait(300).then(function () { return counting(all.filter(c.isTaken).map(c.at), half(0)); }); }); }
      };
      // The next string towards a fair cut, from however the cake is now.
      var cutStep = function () {
        var key_ = function (s) { return [s.slice(0, 2), s.slice(2)].map(String).sort().join(); };
        var want = cutsOf(), have = c.cuts().map(key_), good = want.map(key_);
        if (have.some(function (h) { return good.indexOf(h) < 0; })) return undo;
        var s = want.filter(function (w) { return have.indexOf(key_(w)) < 0; })[0];
        if (!s) return undo;
        var a = c.peg(s[0], s[1]), b = c.peg(s[2], s[3]), held = c.armed();
        if (held === a) return tap(b);
        if (held === b) return tap(a);
        if (held) return tap(held);
        return { el: a, to: b, act: function () { c.stretch(s, 700); }, ms: 950 };
      };
      if (taking) order(frac(q.take, q.parts) + '<span>of the cake</span>', q.take + ' out of ' + q.parts + ' of the cake');
      else {
        var name = q.parts === 2 ? 'halves' : 'quarters';
        // The way already used, with a "not this" sign; then the same cake whole again, with a question mark.
        var newWay = function () {
          var w = W100(q.ratio), blank = mini(q.shape, q.ratio, []).replace('ct-old', 'ct-blank').replace('Already cut like this', 'Another way?');
          var no = '<g transform="translate(' + (w - 2) + ' 6) scale(.72)"><circle r="42" fill="#fff"/><circle r="33" fill="none" stroke="' + INK + '" stroke-width="13"/><path d="M-23,-23 L23,23" stroke="' + INK + '" stroke-width="13"/></g>';      // the same "not this way" sign as in Build a Boat
          return '<span class="ct-ways">' + mini(q.shape, q.ratio, q.done).replace('</svg>', no + '</svg>') + '<b>&rarr;</b>' + blank.replace('</svg>', '<text x="' + w / 2 + '" y="76" text-anchor="middle" font-family="Fredoka One,Quicksand" font-size="76" fill="' + INK + '">?</text></svg>') + '</span>';
        };
        var o = order(friends(q.parts) + '<span>' + name + '</span>' + (q.done ? newWay() + '<span class="ct-new">a new way</span>' : ''), q.parts + ' equal parts' + (q.done ? ', cut a new way' : ''));
      }
      var undo = key('Lift the last string', '<svg viewBox="0 0 40 40" width="36" height="36"><path d="M9,18 Q20,6 31,16 Q38,27 24,32" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M4,8 L8,23 L22,18 Z" fill="' + INK + '"/></svg>', function () { c.undo(); });
      undo.disabled = true;
      var way = function () { return Q.answer(q); };
      var cutsOf = function () { return taking ? way().cuts : way(); };
      var draw = function (list) { c.set([]); list.forEach(function (s) { c.peg(s[0], s[1]).dispatchEvent(new MouseEvent('click')); c.peg(s[2], s[3]).dispatchEvent(new MouseEvent('click')); }); };
      var takeN = function (n) { for (var i = 0; i < n; i++) { var g = c.groups()[i]; if (g) g.dispatchEvent(new MouseEvent('click')); } };
      var parted = function (k) {
        c.pegs(false); c.part(k);
      };
      // Equal pieces part, and each one has its share of a face; push them together and it is whole.
      var surprise = function () {
        H.noise('snick'); parted(.24);
        return wait(500).then(function () { if (!alive()) return; c.face(true); return wait(1100); })
          .then(function () { if (!alive()) return; c.part(0); c.pegs(false); H.noise('bob'); return wait(1000); });
      };
      var count = function (k) {
        return (function go(i) {
          if (i >= k || !alive()) return Promise.resolve();
          c.number(i); H.say(num(i + 1)); H.tick();
          return wait(650).then(function () { return go(i + 1); });
        })(0);
      };
      return finishView({
        goal: function () { return card.firstChild; },
        match: function () { return c.groups(); },
        step: function () {
          if (busy) return false;
          if (q.done && !noted) {          // not the way on the card: it fades
            noted = true;
            var old = card.querySelector('.ct-old');
            return demo(function () {
              var box_ = make('span', 'ct-not'); old.replaceWith(box_); box_.append(old);
              move(box_, [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 900, iterations: 2 });
              return wait(1800);
            });
          }
          if (!taking) return Q.isRight(q, c.cuts()) ? null : cutStep();
          if (!evenCut()) return cutStep();
          tally_();
          if (busy) return false;
          var g = c.groups(), n = c.taken();
          for (var i = 0; i < g.length; i++) {
            if (n < q.take && !c.isTaken(i)) return tap(g[i]);
            if (n > q.take && c.isTaken(i)) return tap(g[i]);
          }
          return null;
        },
        answer: function () {
          if (busy || !c.cuts().length) return null;
          if (!taking) return c.cuts();
          return c.taken() ? { cuts: c.cuts(), take: c.taken() } : null;
        },
        lock: function (v) { c.lock(v); undo.style.visibility = v ? 'hidden' : ''; },
        again: function () {
          box.style.opacity = 1;
          if (target) { c.redraw(); kept = true; undo.disabled = !c.cuts().length; return; }
          c.set([]); c.pegs(true); undo.disabled = true;
        },
        right: function () {
          H.say(praise(taking ? fracIds(q.take, q.parts) : ['equal-parts']));
          if (!showing || taking) return surprise();
          // The pieces laid on each other: all the same size.
          H.noise('snick'); parted(.24);
          return wait(700).then(function () { if (!alive()) return; c.stack(); H.noise('bob'); return wait(2000); })
            .then(function () { if (alive()) return surprise(); });
        },
        slip: function (a) {
          if (taking && ctx.stop === 30 && ctx.stage === 1 && !target) {
            target = make('div', 'ct-target'); target.setAttribute('role', 'img'); target.setAttribute('aria-label', 'Finished like this: ' + q.take + ' out of ' + q.parts);
            target.append(finished(q.shape, q.ratio, cutsOf(), q.take, flavour + q.parts)); main.append(target); fit();
          }
          var p = c.polys(), sizes = p.map(area), even = p.length > 1 && Math.max.apply(null, sizes) - Math.min.apply(null, sizes) < .02 * (q.shape === 'circle' ? .8 : 1);
          if (p.length < 2) {                                  // nothing comes apart
            move(c.el, [{ transform: 'translateX(0)' }, { transform: 'translateX(-3%)' }, { transform: 'translateX(3%)' }, { transform: 'translateX(0)' }], { duration: 700, iterations: 2 });
            return wait(2000);
          }
          if (!even) {                                          // the bigger half
            parted(.2);
            return wait(1100).then(function () { if (!alive()) return; c.lay(); H.noise('bob'); return wait(2800); });
          }
          parted(.22);
          return wait(900).then(function () {
            if (!alive()) return;
            if (p.length !== q.parts) { H.say('equal-parts'); return count(p.length).then(function () { return wait(1400); }); }
            if (taking) { H.say(fracIds(q.take, q.parts)); return wait(2200); }
            // right shares, but cut the same way as before
            var old = card.querySelector('.ct-old');
            move(old, [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 800, iterations: 3 });
            return wait(2600);
          });
        },
        help: function () { c.help(cutsOf()); },
        reveal: function () {
          c.set([]); c.pegs(true);
          var list = cutsOf();
          return new Promise(function (done) {
            var n = 0;
            (function step() {
              if (!alive()) return done();
              if (n >= list.length) return done();
              n++; c.set(list.slice(0, n)); H.tick(); setTimeout(step, 700);
            })();
          }).then(function () {
            if (!alive()) return;
            if (taking) c.set(list, q.take);
            return surprise();
          });
        },
        ghost: function () {
          var sizes = c.polys().map(area), n = sizes.length, even = Math.max.apply(null, sizes) - Math.min.apply(null, sizes) < .02 * (q.shape === 'circle' ? .8 : 1);
          if (c.cuts().length) {
            // Just after a slip, with strings that don't belong: lift one first.
            var at = function (s) { return [s.slice(0, 2), s.slice(2)].map(String).sort().join(); };
            var good = cutsOf().map(at), stray = c.cuts().some(function (s) { return good.indexOf(at(s)) < 0; });
            if (mended && kept && n < q.parts && stray) return [undo];
            if (n > q.parts || (n === q.parts && !even)) return mended ? [undo] : [];
            if (taking && n === q.parts && !c.taken()) return hover(c.groups());
            return mended ? [] : [bell()];
          }
          // Where to begin; a whole string only once, and never when one string is the whole answer.
          var list = cutsOf(), s = list[0], whole = opening && !mended && list.length > 1; opening = false;
          return whole ? [c.peg(s[0], s[1]), c.peg(s[2], s[3])] : [c.peg(s[0], s[1])];
        },
        key: function (e) { if (e.key === 'Backspace') { c.undo(); e.preventDefault(); } },
        test: {
          right: function () { draw(cutsOf()); if (taking) takeN(q.take); },
          wrong: function () {
            if (taking) { draw(cutsOf()); takeN(q.take + 1); return; }
            // the bigger half: one string off the middle
            var off = q.shape === 'circle' ? [rim(0).concat(rim(135))] : [[0.25, 0, 0.25, 1]];
            draw(off);
          },
          mend: function () { this.right(); changed(); }
        }
      });
    }

    // ================= which piece is bigger? =================
    if (q.kind === 'compare') {
      var two = make('div', 'ct-two'), picked = null, buttons = {};
      order('<span>Which is bigger?</span>', 'Which piece is bigger?', 'which-has-more');
      var w = W100(q.ratio);
      var pickBtn = function (id, poly) {
        var b = make('button', 'ct-pick'); b.type = 'button'; b.setAttribute('aria-label', id === 'left' ? 'The first piece' : 'The second piece');
        var s = svg('svg', { viewBox: -6 + ' ' + -6 + ' ' + (w + 12) + ' ' + (112 + DEEP), preserveAspectRatio: 'xMidYMid meet' });
        svg('rect', { x: 0, y: 0, width: w, height: 100, fill: 'none' }, s);      // unseen: the whole cake's box, to measure by
        svg('rect', { 'class': 'ct-plate', x: -5, y: -5, width: w + 10, height: 110 + DEEP, rx: 7, fill: '#fffdf7' }, s);      // a plate, so the pale cake shows
        pieceArt(svg('g', { opacity: .38 }, s), [[0, 0], [1, 0], [1, 1], [0, 1]], w, FLAVOURS[flavour % FLAVOURS.length]);
        pieceArt(svg('g', { 'class': 'ct-part' }, s), poly, w, FLAVOURS[flavour % FLAVOURS.length]);
        b.append(s); b.addEventListener('click', function () { choose(id); });
        buttons[id] = b; return b;
      };
      var choose = function (id) {
        picked = id; Object.keys(buttons).forEach(function (k) { buttons[k].classList.toggle('is-on', k === id); buttons[k].setAttribute('aria-pressed', k === id); });
        H.noise('bob'); changed();
      };
      two.append(pickBtn('left', q.left));
      var sameKey = key('They are the same', '=', function () { choose('same'); }, two); sameKey.classList.add('ct-same'); buttons.same = sameKey;
      two.append(pickBtn('right', q.right));
      main.append(two);
      after.push(function () { var W = main.clientWidth, Ht = main.clientHeight, pw = w + 12, ph = 112 + DEEP;      // whichever way shows the pieces bigger
        two.classList.toggle('is-tall', Math.min(W / pw, (Ht - 70) / 2 / ph) > Math.min((W - 80) / 2 / pw, Ht / ph)); });
      var whereIn = function (id) {
        var r = buttons[id].querySelector('rect').getBoundingClientRect();
        return function (p) { return [r.left + p[0] * r.width, r.top + p[1] * r.height]; };
      };
      // Snip the first piece into squares and fit them into the second: any left over, or any gap, shows.
      // The squares are worked out from the two pieces, so each is a whole number of them and equal pieces
      // hold exactly as many. A slanting edge takes the squares that lie most inside it.
      var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
      var squares = function (k, want) {
        var step = 1;
        q.left.concat(q.right).forEach(function (p) {
          for (var d = 1; Math.abs(p[k] * d - Math.round(p[k] * d)) > 1e-9; d++);
          step = step / gcd(step, d) * d;
        });
        return step > 12 ? Math.round(want) : step * Math.max(1, Math.round(want / step));
      };
      var nx = squares(0, 8 * q.ratio), ny = squares(1, 8);
      var cells = function (poly) {
        var l = [];
        for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) {
          for (var i = 0, hit = 0; i < 36; i++) if (inside([(x + (i % 6 + .5) / 6) / nx, (y + (Math.floor(i / 6) + .52) / 6) / ny], poly)) hit++;
          l.push({ hit: hit, n: l.length, at: [x / nx, y / ny, 1 / nx, 1 / ny] });
        }
        l.sort(function (a, b) { return b.hit - a.hit || a.n - b.n; });
        return l.slice(0, Math.round(Math.abs(area(poly)) * nx * ny)).sort(function (a, b) { return a.n - b.n; }).map(function (c) { return c.at; });
      };
      var rearrange = function (keep) {
        document.querySelectorAll('.ct-fly').forEach(function (f) { f.remove(); });
        var from = cells(q.left), to = cells(q.right), a = whereIn('left'), b = whereIn('right'), flies = [];
        from.forEach(function (c) {
          var f = make('i', 'ct-fly'), p = a([c[0], c[1]]), z = a([c[0] + c[2], c[1] + c[3]]);
          f.style.left = p[0] + 'px'; f.style.top = p[1] + 'px'; f.style.width = z[0] - p[0] + 'px'; f.style.height = z[1] - p[1] + 'px'; f.style.background = '#fff27a';
          document.body.append(f); flies.push(f);
        });
        buttons.left.querySelector('.ct-part').style.opacity = .25;
        return wait(700).then(function () {
          if (!alive()) return;
          H.noise('snick');
          flies.forEach(function (f, i) {
            var t = to[i], p = t ? b([t[0], t[1]]) : b([(i - to.length) % 8 / 8, 1.04]);
            f.style.transitionDelay = (i % 12) * 40 + 'ms'; f.style.left = p[0] + 'px'; f.style.top = p[1] + 'px';
          });
          return wait(2800);
        }).then(function () { if (keep) return; flies.forEach(function (f) { f.remove(); }); if (alive()) buttons.left.querySelector('.ct-part').style.opacity = 1; });
      };
      var truth = Q.answer(q), moved = false;
      return finishView({
        goal: function () { return [buttons.left.querySelector('.ct-part'), buttons.right.querySelector('.ct-part')]; },
        match: function () { return picked ? buttons[picked].querySelector('.ct-plate') || buttons[picked] : null; },
        step: function () {
          if (busy) return false;
          // One piece is moved on to the other first, and stays there: any over, or any gap?
          if (!moved) { moved = true; return demo(function () { return rearrange(true); }); }
          return picked === truth ? null : buttons[truth];
        },
        answer: function () { return busy ? null : picked; },
        lock: function () {},
        again: function () { picked = null; Object.keys(buttons).forEach(function (k) { buttons[k].classList.remove('is-on'); }); },
        right: function () { H.say(praise(truth === 'same' ? ['the-same'] : [])); return truth === 'same' && !showing ? rearrange() : wait(1200); },
        slip: function () { H.say(truth === 'same' ? 'the-same' : 'lets-look'); return rearrange(); },
        help: function () {
          Object.keys(buttons).forEach(function (k) {
            if (k === 'same') return;
            var s = buttons[k].querySelector('svg'), d = '';
            for (var i = 0; i <= nx; i++) d += 'M' + i * w / nx + ',0V100';
            for (i = 0; i <= ny; i++) d += 'M0,' + i * 100 / ny + 'H' + w;
            svg('path', { d: d, stroke: INK, 'stroke-width': .5, fill: 'none', opacity: .55, 'pointer-events': 'none' }, s);
          });
        },
        reveal: function () { return rearrange().then(function () { if (alive()) { choose(truth); return wait(600); } }); },
        ghost: function () { return picked && !mended ? [bell()] : hover([buttons.left, buttons.same, buttons.right]); },
        test: {
          right: function () { buttons[truth].click(); },
          wrong: function () { buttons[Q.slip(q)].click(); },
          mend: function () { this.right(); }
        }
      });
    }

    // ================= sets of cherries: share, then how many are taken =================
    if (q.kind === 'set' || q.kind === 'write') {
      var per = q.total / q.parts, result = per * q.take;
      var plates = make('div', 'ct-box'); main.append(plates);
      var taken = [], value = null, chosen = null;
      var share = H.share(plates, {
        places: q.parts, total: writing ? undefined : q.total, tin: writing ? null : ctl, per: q.total > 10 ? 'round' : 'one', tap: 'none',
        counts: writing ? Array.apply(null, Array(q.parts)).map(function () { return per; }) : null, drag: !writing,
        item: cherry, sitter: q.parts <= 4 && q.total <= 24 ? function () { return H.bob({ look: 'ahead' }); } : null,
        onChange: function () { refresh(); changed(); }
      });
      shares.push(share);
      var mark = function (i, on) {
        var p = share.places[i]; taken[i] = on; p.classList.toggle('ct-taken', on); p.dataset.n = share.counts()[i];
      };
      var plain = function () { share.places.forEach(function (p, i) { mark(i, false); }); };
      share.places.forEach(function (p, i) {
        p.addEventListener('click', function () { if (writing || share.left() || p.dataset.locked) return; mark(i, !taken[i]); H.say(num(share.counts()[i])); if (demoing) topUp(); ctx.changed(); });
      });
      // The plates are counted for the bottom number, the taken plates for the top.
      var counted = false, topped = false;
      var takenList = function () { return share.places.filter(function (p, i) { return taken[i]; }); };
      var over = function (p) { var r = p.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + Math.min(30, r.height / 3) }; };
      var topUp = function () {
        if (takenList().length !== q.take) { topped = false; return; }
        if (!topped && !busy) { topped = true; demo(function () { return counting(takenList().map(over), half(0)); }); }
      };
      var taken_ = function () { return takenList().reduce(function (t, p) { return t + share.counts()[share.places.indexOf(p)]; }, 0); };
      var tiles = make('div', 'ct-row'), fracs = make('div', 'ct-row'), slotF, slotN;
      var nums = choices(result, [per, per * 2, per * 3, q.total - result, result - 1, result + 1, result + 2, q.total]);
      nums.forEach(function (n) {
        var b = key(n + '', n, function () { value = n; lit(tiles, b); if (slotN) slotN.textContent = n; H.say(num(n)); changed(); }, tiles);
        b.dataset.v = n;
      });
      var lit = function (group, b) { [].forEach.call(group.children, function (o) { o.classList.toggle('is-on', o === b); }); };
      if (writing) {
        var all = [[1, 2], [1, 3], [1, 4], [3, 4]], eq = function (f) { return f[0] * q.parts === q.take * f[1]; };
        var cards = shuffle([[q.take, q.parts]].concat(shuffle(all.filter(function (f) { return !eq(f); })).slice(0, 2)));
        cards.forEach(function (f) {
          var b = key(f[0] + ' over ' + f[1], frac(f[0], f[1]), function () { chosen = f; lit(fracs, b); slotF.innerHTML = frac(f[0], f[1]); H.say(fracIds(f[0], f[1])); changed(); }, fracs);
          b.dataset.v = f.join('/');
        });
        var o2 = order('<span class="ct-slot">?</span><span>of ' + q.total + ' =</span><span class="ct-slot">?</span>', 'Write it: which part of ' + q.total + ' is taken, and how many', 'your-turn');
        slotF = o2.firstChild; slotN = o2.lastChild;
        if (demoing) slotF.innerHTML = frac('?', '?');
        for (var i = 0; i < q.take; i++) mark(i, true);
        ctl.append(fracs, tiles);
      } else {
        order(frac(q.take, q.parts) + '<span>of ' + q.total + '</span>', q.take + ' out of ' + q.parts + ' of ' + q.total);
        ctl.append(tiles);
      }
      var refresh = function () {
        if (writing) return;
        var done = !share.left();
        tiles.style.display = done ? '' : 'none'; share.tin.style.display = done ? 'none' : '';
        if (!done) { value = null; lit(tiles, null); plain(); }
      };
      refresh();
      var level = function () { var n = share.counts(); return n.every(function (v) { return v === n[0]; }); };
      var tile = function (v) { return [].filter.call(tiles.children, function (b) { return +b.dataset.v === v; })[0]; };
      var card_ = function (f) { return [].filter.call(fracs.children, function (b) { var p = b.dataset.v.split('/'); return f(+p[0], +p[1]); })[0]; };
      var dealAll = function () { while (share.left()) share.tin.click(); };
      var takeAndCount = function () {
        plain();
        return (function go(i) {
          if (i >= q.take || !alive()) return Promise.resolve();
          mark(i, true); H.say(num(per * (i + 1))); H.noise('bob');
          return wait(900).then(function () { return go(i + 1); });
        })(0);
      };
      return finishView({
        goal: function () { return card.firstChild; },
        match: function () { return takenList(); },
        // How many cherries are on the taken plates.
        tally: function () { return demoing && (!writing || chosen) ? taken_() : 0; },
        tallyAt: function () { var l = takenList(); return l[l.length - 1]; },
        step: function () {
          if (busy) return false;
          if (!counted) {
            counted = true;
            return demo(function () {
              return counting(share.places.map(over), half(1)).then(function () {
                if (writing && alive()) { topped = true; return counting(takenList().map(over), half(0)); }
              });
            });
          }
          if (!writing) {
            if (share.left()) {
              // One at a time, to see that it is fair; in the show the rest then run on by themselves.
              if (ctx.watching && share.counts()[0]) return { el: share.tin, act: function () { (function on_() { if (alive() && share.left()) { share.tin.click(); setTimeout(on_, 180); } })(); }, ms: 1500 };
              return share.tin;
            }
            var n = share.counts();
            if (!level()) return { el: share.places[n.indexOf(Math.max.apply(null, n))], to: share.places[n.indexOf(Math.min.apply(null, n))], act: function () { share.set(n.map(function () { return per; })); refresh(); } };
            var up = takenList().length;
            var next = share.places.filter(function (p, i) { return up < q.take ? !taken[i] : taken[i]; })[0];
            if (ctx.watching && up && up < q.take) return { el: next, act: function () { for (var i = up; i < q.take; i++) share.places[i].click(); }, ms: 200 };
            if (up !== q.take) return next;
          } else if (!chosen || chosen[0] * q.parts !== q.take * chosen[1]) return card_(function (a, b) { return a * q.parts === q.take * b; });
          return value === result ? null : tile(result);
        },
        side: writing ? (innerHeight < 500 ? 130 : 180) : 0,
        tall: writing ? (innerHeight < 700 ? 150 : 172) : 0,
        lock: function (v) { share.places.forEach(function (p) { p.dataset.locked = v ? '1' : ''; }); tiles.style.pointerEvents = fracs.style.pointerEvents = v ? 'none' : ''; },
        answer: function () {
          if (busy || value === null) return null;
          if (writing) return chosen ? { take: chosen[0], parts: chosen[1], result: value } : null;
          return level() && !share.left() ? value : -1;
        },
        again: function () {
          value = null; chosen = null; lit(tiles, null); lit(fracs, null);
          if (writing) { slotF.textContent = '?'; slotN.textContent = '?'; } else { share.set(Array.apply(null, Array(q.parts)).map(function () { return 0; })); plain(); refresh(); }
        },
        right: function () { H.say(praise(words(result))); if (writing) return wait(1200); return takeAndCount().then(function () { return wait(500); }); },
        slip: function (a) {
          if (writing) {
            var okF = a.take * q.parts === q.take * a.parts;
            var glow = card.querySelectorAll('.ct-slot')[okF ? 1 : 0];
            move(glow, [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 700, iterations: 3 });
            if (!okF) { H.say(fracIds(q.take, q.parts)); share.places.forEach(function (p) { move(p, [{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 4 }); }); return wait(2600); }
          }
          return takeAndCount().then(function () { return wait(1600); });
        },
        help: function () { if (!writing) share.ghosts(Array.apply(null, Array(q.parts)).map(function () { return per; })); },
        reveal: function () {
          if (!writing) { share.set(Array.apply(null, Array(q.parts)).map(function () { return 0; })); refresh(); share.set(Array.apply(null, Array(q.parts)).map(function () { return per; })); refresh(); }
          return takeAndCount().then(function () {
            if (!alive()) return;
            if (writing) { slotF.innerHTML = frac(q.take, q.parts); slotN.textContent = result; lit(fracs, card_(function (a, b) { return a * q.parts === q.take * b; })); }
            lit(tiles, tile(result));
            return wait(900);
          });
        },
        ghost: function () {
          if (writing && !chosen) return hover(fracs.children);
          if (!writing) {
            if (share.left()) return [share.tin];
            if (value === null && !taken.some(Boolean)) return [share.places[0]];
          }
          if (value === null) return hover(tiles.children);
          return mended ? [] : [bell()];
        },
        key: function (e) {
          if (writing) return;
          if (e.key === '+') { share.deal(); e.preventDefault(); }
        },
        test: {
          right: function () {
            if (writing) card_(function (a, b) { return a * q.parts === q.take * b; }).click(); else { dealAll(); for (var i = 0; i < q.take; i++) share.places[i].click(); }
            tile(result).click();
          },
          wrong: function () {
            if (writing) card_(function (a, b) { return a * q.parts === q.take * b; }).click(); else dealAll();
            tile(nums.filter(function (n) { return n !== result; })[0]).click();
          },
          mend: function () { this.right(); }
        }
      });
    }

    // ================= ribbons: snip it at the right place =================
    if (q.kind === 'ribbon' || (q.kind === 'cover' && q.on === 'ribbon')) {
      var covering = q.kind === 'cover', cm = q.cm, at = null, quarters = [false, false, false, false];
      var wrap = make('div', 'ct-box ct-hit'); main.append(wrap);
      var s = svg('svg', { 'class': 'ct-cake' }); wrap.append(s);
      var box2 = { w: 1, h: 1, up: false, x0: 0, len: 1, th: 60, y: 0 };
      var out = make('span', 'ct-slot'), extra = null;
      var ribbonDraw = function (show) {
        var W = main.clientWidth || 300, Ht = main.clientHeight || 200, up = Ht > W * 1.05;
        var len = (up ? Ht : W) - 56, th = Math.min(130, (up ? W : Ht) * .24);
        s.setAttribute('viewBox', '0 0 ' + W + ' ' + Ht);
        box2 = { up: up, x0: 28, len: len, th: th, mid: (up ? W : Ht) * .5, W: W, H: Ht };
        s.innerHTML = '';
        function R(a, b, off, t, fill, more) {
          var x = 28 + a / cm * len, l = (b - a) / cm * len, y = box2.mid + off - t / 2;
          var at_ = up ? { x: y, y: x, width: t, height: l } : { x: x, y: y, width: l, height: t };
          at_.fill = fill; at_.stroke = INK; at_['stroke-width'] = 3; at_.rx = 4; for (var k in more) at_[k] = more[k];
          return svg('rect', at_, s);
        }
        function L(text, pos, off, size) {
          var p = 28 + pos / cm * len, o = box2.mid + off;
          var t = svg('text', { x: up ? o : p, y: (up ? p : o) + size * .35, 'text-anchor': 'middle', 'font-family': 'Fredoka One,sans-serif', 'font-size': size, fill: INK, stroke: '#fffdf7', 'stroke-width': 5, 'paint-order': 'stroke' }, s);
          t.textContent = text;
        }
        var cuts_ = show && show.cut != null ? show.cut : at;
        R(0, cm, 0, th, '#ff7fa8', {});
        if (covering) {
          R(0, cm / 2, 0, th, '#ffd3e2', { 'class': 'ct-halfway' }); L('1/2', cm / 4, 0, 26);
          quarters.forEach(function (on, i) {
            var g = R(i * cm / 4, (i + 1) * cm / 4, th * 1.25, th, on ? '#ffc737' : 'rgba(255,253,247,.8)', on ? {} : { 'stroke-dasharray': '7 7' });
            g.setAttribute('class', 'ct-q');
            if (show && show.help && i < 2) { g.setAttribute('stroke', '#e4572e'); g.setAttribute('stroke-width', 6); }
            if (on) L('1/4', (i + .5) * cm / 4, th * 1.25, 20);
          });
        } else {
          if (cuts_ != null) R(0, cuts_, 0, th, '#ffc737', {});
          var every = len / cm >= 26 ? 1 : len / cm >= 13 ? 2 : 4;
          for (var i = 0; i <= cm; i++) {
            var p = 28 + i / cm * len, o1 = box2.mid + th / 2, o2 = o1 + (i % every ? 8 : 15);
            svg('path', { d: up ? 'M' + o1 + ',' + p + 'H' + o2 : 'M' + p + ',' + o1 + 'V' + o2, stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round' }, s);
            if (!(i % every)) L(i, i, th / 2 + 30, 18);
          }
          if (cuts_ != null) {
            var x = 28 + cuts_ / cm * len, m = box2.mid;
            svg('path', { d: up ? 'M' + (m - th * .8) + ',' + x + 'H' + (m + th * .8) : 'M' + x + ',' + (m - th * .8) + 'V' + (m + th * .8), stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }, s);
            L(cuts_ + ' cm', cuts_, -th / 2 - 34, 30);
          }
          if (show && show.folds != null) {
            var off = -(th * .85 + 58), wide = th * .7;
            if (up) {                              // upright, the cm number sits beside the ribbon: the folds go beyond it
              wide = Math.max(34, Math.min(wide, box2.mid - th / 2 - 86));
              off = -(th / 2 + 84 + wide / 2);
            }
            for (i = 0; i < q.parts; i++) {
              R(i * cm / q.parts, (i + 1) * cm / q.parts, off, wide, i < show.folds ? '#ffc737' : '#fffdf7', { 'class': 'ct-fold' });
              if (!show.bare) L(cm / q.parts + '', (i + .5) * cm / q.parts, off, 22);
            }
          }
          // In the show: the place to snip, where the taken parts end.
          if (show && show.spot) {
            var at2 = 28 + Q.answer(q) / cm * len;
            svg('circle', { 'class': 'ct-spot', cx: up ? box2.mid : at2, cy: up ? at2 : box2.mid, r: 17, fill: '#fff27a', stroke: '#e4572e', 'stroke-width': 5 }, s);
          }
        }
      };
      var snipAt = function (v) { at = Math.max(1, Math.min(cm - 1, v)); H.tick(); ribbonDraw(shown); changed(); };
      // A place along the ribbon for the hand to float over.
      var along = function (t) {
        return { getBoundingClientRect: function () {
          var r = s.getBoundingClientRect(), p = 28 + t * box2.len;
          return { left: r.left + (box2.up ? box2.mid : p), top: r.top + (box2.up ? p : box2.mid), width: 0, height: 0 };
        } };
      };
      var lockedR = false, shown = null, helped = false;
      var pos = function (e) {
        var r = s.getBoundingClientRect(), p = box2.up ? e.clientY - r.top : e.clientX - r.left;
        return Math.round((p - 28) / box2.len * cm);
      };
      var layQ = function (i) { if (lockedR) return; quarters[i] = !quarters[i]; H.noise('bob'); ribbonDraw(shown); changed(); };
      var nextQ = function (d) {
        if (lockedR) return;
        var i = d > 0 ? quarters.indexOf(false) : quarters.lastIndexOf(true);
        if (i >= 0) layQ(i);
      };
      var dragging = false;
      s.addEventListener('pointerdown', function (e) {
        if (lockedR) return;
        if (covering) { var v = pos(e); if (v >= 0 && v <= cm) layQ(Math.min(3, Math.floor(v / cm * 4))); return; }
        dragging = true; try { s.setPointerCapture(e.pointerId); } catch (x) {} snipAt(pos(e)); e.preventDefault();
      });
      s.addEventListener('pointermove', function (e) { if (dragging && !lockedR) { var v = Math.max(1, Math.min(cm - 1, pos(e))); if (v !== at) snipAt(v); } });
      s.addEventListener('pointerup', function () { dragging = false; });
      s.addEventListener('pointercancel', function () { dragging = false; });
      var row = make('div', 'ct-row'); ctl.append(row);
      var minus = key(covering ? 'Take a quarter off' : 'Snip one centimetre shorter', '−', function () { if (covering) nextQ(-1); else snipAt(at === null ? cm - 1 : at - 1); }, row);
      var plus = key(covering ? 'Lay on a quarter' : 'Snip one centimetre longer', covering ? '+' + frac(1, 4) : '+', function () { if (covering) nextQ(1); else snipAt(at === null ? 1 : at + 1); }, row);
      if (covering) order(frac(1, 2) + '<span>= how many</span>' + frac(1, 4) + '<span>?</span>', 'How many quarters cover the half?', words('how-many', 'quarters'));
      else order(frac(q.take, q.parts) + '<span>of ' + cm + ' cm</span>', q.take + ' out of ' + q.parts + ' of ' + cm + ' centimetres');
      after.push(function () { ribbonDraw(shown); });
      var covered = function () { var n = quarters.filter(Boolean).length; if (!n) return null; return n === 2 && !(quarters[0] && quarters[1]) ? -1 : n; };
      var goal = covering ? 2 : Q.answer(q);
      var tapUntil = function (v) { if (at === null) plus.click(); while (at !== v) (at < v ? plus : minus).click(); };
      var layUntil = function (n) { while (quarters.filter(Boolean).length) minus.click(); for (var i = 0; i < n; i++) plus.click(); };
      var counted = false;
      var folds = function (n) { return [].slice.call(s.querySelectorAll('.ct-fold'), 0, n).map(mid); };
      return finishView({
        goal: function () { return covering ? s.querySelector('.ct-halfway') : card.firstChild; },
        match: function () { return covering ? [].slice.call(s.querySelectorAll('.ct-q'), 0, 2) : s.querySelectorAll('rect')[1]; },
        tally: covering ? function () { return demoing ? quarters.filter(Boolean).length : 0; } : null,
        step: function () {
          if (busy) return false;
          if (covering) {
            var i = quarters[2] ? 2 : quarters[3] ? 3 : !quarters[0] ? 0 : !quarters[1] ? 1 : -1;
            return i < 0 ? null : { el: s.querySelectorAll('.ct-q')[i], act: function () { layQ(i); } };
          }
          // Fold it: count the equal parts (bottom), count the ones taken (top), then snip where they end.
          if (!counted) {
            counted = true;
            return demo(function () {
              shown = { folds: 0, bare: true }; ribbonDraw(shown);
              return wait(500).then(function () { if (alive()) return counting(folds(q.parts), half(1)); })
                .then(function () { if (!alive()) return; shown = { folds: q.take, bare: true }; ribbonDraw(shown); return counting(folds(q.take), half(0)); })
                .then(function () { if (!alive()) return; shown = { folds: q.take, spot: true }; ribbonDraw(shown); });
            });
          }
          return at === goal ? null : { el: s.querySelector('.ct-spot') || along(goal / cm), act: function () { snipAt(goal); } };
        },
        answer: function () { return busy ? null : covering ? covered() : at; },
        lock: function (v) { lockedR = v; minus.disabled = plus.disabled = v; },
        again: function () { at = null; shown = helped ? (covering ? { help: true } : { folds: 0 }) : null; quarters = [false, false, false, false]; ribbonDraw(shown); },
        right: function () {
          H.say(praise(covering ? words(2, 'quarters') : words(goal)));
          if (!covering) { shown = { folds: q.take }; ribbonDraw(shown); }
          return wait(1800);
        },
        slip: function () {
          if (covering) { H.say(words('half')); move(s, [{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 700, iterations: 3 }); return wait(2400); }
          // fold it into equal parts, and light the ones asked for
          shown = { folds: q.take }; ribbonDraw(shown); H.say(fracIds(q.take, q.parts));
          return wait(3600);
        },
        help: function () { helped = true; shown = covering ? { help: true } : { folds: 0 }; ribbonDraw(shown); },
        reveal: function () {
          if (covering) { quarters = [true, false, false, false]; ribbonDraw(); return wait(900).then(function () { if (!alive()) return; quarters[1] = true; ribbonDraw(); H.say(words(2, 'quarters')); return wait(1200); }); }
          at = null; shown = { folds: 0 }; ribbonDraw(shown);
          return wait(1100).then(function () { if (!alive()) return; at = goal; shown = { folds: q.take }; ribbonDraw(shown); H.say(num(goal)); return wait(2000); });
        },
        ghost: function () {
          if (!mended && (covering ? covered() : at !== null)) return [bell()];
          return hover([along(.1), along(.9)]);
        },
        key: function (e) { if (e.key === '+') plus.click(); else if (e.key === '-' || e.key === 'Backspace') minus.click(); else return; e.preventDefault(); },
        test: {
          right: function () { if (covering) layUntil(2); else tapUntil(goal); },
          wrong: function () { if (covering) layUntil(3); else tapUntil(goal + 1); },
          mend: function () { this.right(); }
        }
      });
    }

    // ================= lay quarters on the half =================
    var on = [false, false, false, false], qw = W100(q.ratio), lockedC = false;
    var box3 = make('div', 'ct-box'); main.append(box3);
    var sv = svg('svg', { 'class': 'ct-cake', viewBox: -M + ' ' + -M + ' ' + (qw + 2 * M) + ' ' + (100 + 2 * M + DEEP), preserveAspectRatio: 'xMidYMid meet' }); box3.append(sv);
    // Quarters 0 and 1 make the left half.
    var slots = q.on === 'circle'
      ? [0, 1, 2, 3].map(function (i) { var from = [180, 270, 0, 90][i], l = [[.5, .5]]; for (var a = from; a <= from + 90; a += 5) l.push(rim(a % 360)); return l; })
      : [[0, .5], [0, 0], [.5, 0], [.5, .5]].map(function (p) { return [[p[0], p[1]], [p[0] + .5, p[1]], [p[0] + .5, p[1] + .5], [p[0], p[1] + .5]]; });
    var halfShape = q.on === 'circle' ? (function () { var l = []; for (var a = 180; a <= 360; a += 5) l.push(rim(a % 360)); return l; })() : [[0, 0], [.5, 0], [.5, 1], [0, 1]];
    var slotG = [];
    var coverDraw = function () {
      sv.innerHTML = ''; slotG = [];
      pieceArt(svg('g', {}, sv), outline(q.on), qw, ['#fff3dc', '#e9ab59']);
      pieceArt(svg('g', { 'class': 'ct-halfway' }, sv), halfShape, qw, ['#ffd3e2', '#ff5d8f']);
      var half = svg('text', { x: qw * .25, y: 56, 'text-anchor': 'middle', 'font-family': 'Fredoka One,sans-serif', 'font-size': 17, fill: INK }, sv); half.textContent = '1/2';
      slots.forEach(function (p, i) {
        var g = svg('g', { 'class': 'ct-piece ct-hit', tabindex: 0, role: 'button', 'aria-label': 'Quarter place ' + (i + 1) }, sv), c = centroid(p);
        svg('path', { d: path(p, qw), fill: on[i] ? '#ffc737' : 'rgba(255,255,255,.01)', 'fill-opacity': on[i] ? .93 : 1, stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': on[i] ? 'none' : '4 4' }, g);
        if (on[i]) { var t = svg('text', { x: c[0] * qw, y: c[1] * 100 + 5, 'text-anchor': 'middle', 'font-family': 'Fredoka One,sans-serif', 'font-size': 14, fill: INK }, g); t.textContent = '1/4'; }
        g.addEventListener('click', function () { lay(i); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); lay(i); slotG[i].focus(); } });
        slotG.push(g);
      });
    };
    var lay = function (i) { if (lockedC) return; on[i] = !on[i]; H.noise('bob'); coverDraw(); changed(); };
    var count4 = function () { return on.filter(Boolean).length; };
    var next4 = function (d) { if (lockedC) return; var i = d > 0 ? on.indexOf(false) : on.lastIndexOf(true); if (i >= 0) lay(i); };
    var row3 = make('div', 'ct-row'); ctl.append(row3);
    var less = key('Take a quarter off', '−', function () { next4(-1); }, row3), more = key('Lay on a quarter', '+' + frac(1, 4), function () { next4(1); }, row3);
    order(frac(1, 2) + '<span>= how many</span>' + frac(1, 4) + '<span>?</span>', 'How many quarters cover the half?', words('how-many', 'quarters'));
    coverDraw();
    var layN = function (n) { while (count4()) less.click(); for (var i = 0; i < n; i++) more.click(); };
    return finishView({
      goal: function () { return sv.querySelector('.ct-halfway'); },
      match: function () { return slotG.filter(function (g, i) { return on[i]; }); },
      tally: function () { return demoing ? count4() : 0; },
      step: function () {
        var i = on[2] ? 2 : on[3] ? 3 : !on[0] ? 0 : !on[1] ? 1 : -1;
        return i < 0 ? null : tap(slotG[i]);
      },
      answer: function () { var n = count4(); if (!n) return null; return n === 2 && !(on[0] && on[1]) ? -1 : n; },
      lock: function (v) { lockedC = v; less.disabled = more.disabled = v; },
      again: function () { on = [false, false, false, false]; coverDraw(); },
      right: function () { H.say(praise(words(2, 'quarters'))); H.noise('snick'); return wait(1600); },
      slip: function () {
        // the half underneath flashes: these two quarters are it
        H.say('half');
        return wait(700).then(function () { if (!alive()) return; on = [true, true, false, false]; coverDraw(); move(sv, [{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 700, iterations: 2 }); return wait(2400); });
      },
      help: function () { [0, 1].forEach(function (i) { slotG[i].firstChild.setAttribute('stroke', '#e4572e'); slotG[i].firstChild.setAttribute('stroke-width', 3); }); },
      reveal: function () { on = [true, false, false, false]; coverDraw(); return wait(900).then(function () { if (!alive()) return; on[1] = true; coverDraw(); H.say(words(2, 'quarters')); return wait(1200); }); },
      ghost: function () { return !count4() ? [more] : mended ? [] : [bell()]; },
      key: function (e) { if (e.key === '+') next4(1); else if (e.key === '-' || e.key === 'Backspace') next4(-1); else return; e.preventDefault(); },
      test: { right: function () { layN(2); }, wrong: function () { layN(3); }, mend: function () { layN(2); } }
    });
  }

  // ------------------------------------------------------------ pictures
  function tale(el) {
    var t = make('div', 'ct-tale'); el.append(t);
    // play.js puts the plain harbour behind "between" and "finish": lay the bakery there too.
    var over = el.parentElement;
    if (over && over.classList.contains('hb-over') && !over.querySelector('.hb-place-bakery')) {
      var old = over.querySelector('.hb-scene'); if (old) old.remove();
      H.place(over, 'bakery');
    }
    return t;
  }
  function who(t, html) { var d = make('div', null, html); t.append(d); return d; }
  function put(n, x, y, w, h) { n.style.left = x + 'px'; n.style.top = y + 'px'; n.style.width = w + 'px'; n.style.height = h + 'px'; }
  // A big cake on the counter, Snick one side and Dollop the other. top = space kept for title or buttons.
  function scene(el, opt) {
    var t = tale(el), box = who(t, ''), sn = who(t, H.who.snick({ pose: opt.snick || 'idle' })), dl = who(t, H.who.dollop({ pose: opt.dollop || 'idle' }));
    var c = cake(box, { shape: opt.shape || 'circle', ratio: 1, flavour: opt.flavour || 0 });
    if (opt.cuts) c.set(opt.cuts);
    function arrange() {
      if (!t.isConnected) return;
      var W = innerWidth, Ht = innerHeight, wide = W > Ht;
      var low = wide && Ht < 500;                 // short screens: stay above the buttons
      var d = wide ? Math.min(W * .4, Ht * (low ? .42 : opt.top || .56)) : Math.min(W * .76, Ht * .4);
      var foot = wide ? Ht * (low ? .66 : opt.foot || .8) : Ht * .7;
      put(box, W / 2 - d / 2, foot - d * 1.08, d, d * 1.08);
      var s = wide ? Math.min(W * .24, Ht * .34) : W * .34;
      put(sn, wide ? W * .5 - d * .5 - s * 1.02 : W * .04, (wide ? foot : Ht * .86) - s * .72, s, s * .72);
      var dw = wide ? Math.min(W * .2, Ht * .38) : W * .28;
      put(dl, wide ? W * .5 + d * .5 + dw * .06 : W * .68, (wide ? foot : Ht * .86) - dw * 1.4, dw, dw * 1.4);
    }
    window.addEventListener('resize', arrange); arrange(); requestAnimationFrame(arrange); setTimeout(arrange, 0);
    return { t: t, cake: c, box: box, snick: sn, dollop: dl };
  }
  var HALF = [[0.5, 0, 0.5, 1]], CROSS = HALF.concat([[0, 0.5, 1, 0.5]]);

  function prompt(q) {
    switch (q.kind) {
      case 'cut': return (q.done ? ['another-way'] : []).concat(words(q.parts, 'equal-parts'));
      case 'compare': return ['which-has-more'];
      case 'set': case 'shape': case 'ribbon': return fracIds(q.take, q.parts);
      case 'write': return ['your-turn'];
      case 'cover': return words('how-many', 'quarters');
    }
  }
  // One name for each kind of turn that looks or works differently.
  function task(q) {
    if (q.kind === 'cut') return 'cut-' + q.parts + (q.done ? '-new' : '');
    if (q.kind === 'shape') return 'take';
    if (q.kind === 'compare') return Q.answer(q) === 'same' ? 'compare-same' : 'compare';
    if (q.kind === 'set') return q.take > 1 ? 'set-some' : 'set';
    if (q.kind === 'cover') return q.on === 'ribbon' ? 'cover-ribbon' : 'cover';
    return q.kind;
  }
  function sample(q) {
    function cut(shape, parts, done) { return { kind: 'cut', shape: shape, ratio: 1, parts: parts, done: done }; }
    return {
      'cut-2': cut('circle', 2, null), 'cut-2-new': cut('square', 2, HALF), 'cut-4': cut('square', 4, null), 'cut-4-new': cut('square', 4, CROSS),
      take: { kind: 'shape', shape: 'square', ratio: 1, take: 3, parts: 4 },
      // Two shapes that do not look alike but are the same size: the one a child would not guess.
      compare: { kind: 'compare', ratio: 1.6, left: [[0, 0], [0.25, 0], [0.25, 1], [0, 1]], right: [[0, 0], [0.5, 0], [0.5, 1], [0, 1]] },
      'compare-same': { kind: 'compare', ratio: 1.6, left: [[0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]], right: [[0, 0], [0.25, 0], [0.25, 1], [0, 1]] },
      set: { kind: 'set', take: 1, parts: 4, total: 8 }, 'set-some': { kind: 'set', take: 3, parts: 4, total: 8 },
      ribbon: { kind: 'ribbon', cm: 12, take: 3, parts: 4 }, write: { kind: 'write', take: 3, parts: 4, total: 8 },
      cover: { kind: 'cover', on: 'circle', ratio: 1 }, 'cover-ribbon': { kind: 'cover', on: 'ribbon', cm: 12 }
    }[task(q)];
  }

  H.play({
    mount: mount,
    questions: Q,
    game: {
      id: 'cut-the-cake', title: 'Cut the Cake', who: 'snick', place: 'bakery',
      task: task,
      after: { 'cut-2-new': 'cut-2', 'cut-4-new': 'cut-4' },
      sample: sample,
      prompt: prompt,
      show: show,
      cover: function (el) { var s = scene(el, { snick: 'happy', dollop: 'happy', top: .46, foot: .76 }); s.cake.set(HALF); },
      between: function (el, stop, sg) {
        var s = scene(el, { snick: 'happy', dollop: 'happy', flavour: sg - 1, cuts: [[0.5, 0, 0.5, 1], [0, 0.5, 1, 0.5]] });
        s.cake.face(true); setTimeout(function () { if (s.t.isConnected) { s.cake.part(.2); H.noise('snick'); } }, 600);
        move(s.snick, [{ transform: 'translateX(-20%)' }, { transform: 'translateX(20%)' }, { transform: 'translateX(0)' }], { duration: 1500 });
        return 2600;
      },
      finish: function (el) { var s = scene(el, { snick: 'happy', dollop: 'happy', top: .42, foot: .74 }); s.cake.face(true); }
    }
  });
})();
