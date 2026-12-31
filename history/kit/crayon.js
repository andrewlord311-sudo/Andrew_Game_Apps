/* History Detectives: the crayon. Draws wobbly wax-crayon pictures on canvas and keeps them as sprites.
   Ported from kids-videos/ks1-history/lib/core.js, so the look matches the Maya and Theo films.

   A picture is a function that calls the drawing words below, with (0,0) as its anchor (usually the feet):
     HD.art('hut', [-100,-200,100,10], () => { P(poly([-90,0],[-90,-90],[90,-90],[90,0]), {f:C.straw}); });
   The box is [left, top, right, bottom] and must hold the whole picture: anything outside is cut off.

   Drawing words (all global through HD.words): P(path,{f fill,s stroke,w width,flat}) · dot(x,y,r,colour) ·
   paths: ln(pt,pt..) straight-ish, cr([pts]) smooth curve, poly(pt,pt..) closed, ell(x,y,rx,ry), bumpy(x,y,rx,ry,b,k), tear(x,y,w,h) ·
   TX(text,x,y,{size,c|cols,anchor}) · turn(degrees,x,y,fn) · at(x,y,scale,fn) · R(a,b) J(v) seeded random. */
(function () {
  var HD = window.HD = window.HD || {};
  var C = HD.C = { ink: '#2b2b2b', red: '#e8392c', orange: '#f28c28', yellow: '#f7d117', green: '#43b04a',
    dkgreen: '#2a7f33', blue: '#2f7de1', sky: '#8fd0fa', sea: '#4a93ea', brown: '#8a5a2b', grey: '#9a9a9a',
    dkgrey: '#5d6168', pink: '#f59ac0', bronze: '#d08a2e', gold: '#f2c230', purple: '#8e4fc9', skin: '#f6c9a0',
    copper: '#d9692a', tin: '#b9c3cc', iron: '#5b6470', straw: '#eccb5e', soil: '#a8744a', white: '#ffffff',
    paper: '#fffdf6', wall: '#fff0c4', wallEdge: '#d9b36a', floor: '#d29b5f', brick: '#c4543a', slate: '#6f7885',
    timber: '#5a3a1e', plaster: '#eadbb4', night: '#39477a', stone: '#c9c2b4', cream: '#f4e6c8', navy: '#28407a' };
  HD.SKIN = ['#f6c9a0', '#e8b088', '#c98f5d', '#9a6238', '#6f4426'];
  HD.RAINBOW = [C.red, C.orange, C.green, C.blue, C.purple];

  // ---- seeded randomness: each picture always wobbles the same way
  var rng = seed(1);
  function seed(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(s) { for (var h = 7, i = 0; i < s.length; i++) h = Math.imul(h, 31) + s.charCodeAt(i) | 0; return h; }
  function R(a, b) { return a + (b - a) * rng(); }
  function J(v) { return R(-v, v); }
  function f(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
  function mix(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }

  // ---- wobbly paths
  function cr(p) {
    var d = 'M' + f(p[0]);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += 'C' + f([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]) + ' ' + f([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]) + ' ' + f(c);
    }
    return d;
  }
  function ln() {
    var pts = [].slice.call(arguments), out = [pts[0]];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 110));
      for (var k = 1; k <= m; k++) {
        var p = mix(a, b, k / m);
        if (k < m) { p[0] += J(3); p[1] += J(3); } else if (L > 30) { p[0] += J(1.6); p[1] += J(1.6); }
        // a doubled point keeps corners crisp instead of swinging wide
        if (k === m && i < pts.length - 1) out.push(mix(a, p, 0.96));
        out.push(p);
        if (k === m && i < pts.length - 1) out.push(mix(p, pts[i + 1], 0.04));
      }
    }
    return cr(out);
  }
  function poly() { var p = [].slice.call(arguments); return ln.apply(null, p.concat([p[0], mix(p[0], p[1], 0.08)])); }
  function ell(cx, cy, rx, ry) {
    if (ry === undefined) ry = rx;
    var a0 = R(0, 6.283), n = 18, turns = 1.04 + R(0, 0.05), pts = [];
    for (var i = 0; i <= n; i++) {
      var a = a0 + i / n * Math.PI * 2 * turns, k = 1 + J(0.025) + (0.5 - i / n) * 0.04;
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return cr(pts);
  }
  function bumpy(cx, cy, rx, ry, b, k) {
    b = b || 0.1; k = k || 7;
    var a0 = R(0, 6.283), n = 40, pts = [];
    for (var i = 0; i <= n + 2; i++) { var a = a0 + i / n * Math.PI * 2, r = 1 + b * Math.sin(k * a) + J(0.02); pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); }
    return cr(pts);
  }
  function tear(x, y, w, h) { return cr([[x, y], [x - w, y - h * 0.3], [x - w * 0.45, y - h * 0.75], [x, y - h], [x + w * 0.5, y - h * 0.7], [x + w, y - h * 0.28], [x + w * 0.3, y + 2], [x, y]]); }

  // ---- putting wax on paper. g is the canvas being drawn on.
  var g = null;
  function pale(hex, u) {
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    var n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return Math.round(v + (255 - v) * u); });
    return 'rgb(' + c + ')';
  }
  HD.pale = pale;
  function P(d, o) {
    o = o || {};
    var p = new Path2D(d), w = o.w === undefined ? 7 : o.w;
    g.lineCap = g.lineJoin = 'round';
    if (o.f) {
      g.fillStyle = o.f[0] === '#' ? pale(o.f, 0.2) : o.f; g.fill(p);
      if (!o.flat && o.f[0] === '#') {              // colouring in: one long zigzag, kept inside the lines
        var n = d.match(/-?[\d.]+/g).map(Number), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (var i = 0; i < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); }
        var size = Math.max(x1 - x0, y1 - y0), gap = Math.max(5, Math.min(15, size / 14)), h = y1 - y0, z = [], lean = h * 0.35;
        for (var x = x0 - lean, k = 0; x < x1 + gap; x += gap, k++) z.push(k % 2 ? [x + J(gap * .3), y1 + 3] : [x + lean + J(gap * .3), y0 - 3]);
        if (z.length > 1) {
          g.save(); g.clip(p); g.strokeStyle = o.f; g.lineWidth = gap * 0.86; g.globalAlpha = 0.85;
          g.beginPath(); g.moveTo(z[0][0], z[0][1]); z.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.stroke(); g.restore();
        }
      }
    }
    if (w > 0) {
      g.strokeStyle = o.s || C.ink; g.lineWidth = w; g.stroke(p);
      if (w > 4) { g.save(); g.globalAlpha = 0.45; g.translate(1.2, 0.8); g.lineWidth = w * 0.7; g.stroke(p); g.restore(); }
    }
    return '';
  }
  function dot(x, y, r, c) { g.fillStyle = c || C.ink; g.beginPath(); g.arc(x, y, r || 6, 0, 7); g.fill(); return ''; }
  function TX(str, x, y, o) {
    o = o || {}; var size = o.size || 48, cols = o.cols || [o.c || C.ink];
    str = String(str);
    g.font = '400 ' + size + 'px "Fredoka One","Chalkboard SE",sans-serif'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    var ch = str.split(''), ws = ch.map(function (q) { return g.measureText(q).width; }), W = ws.reduce(function (a, b) { return a + b; }, 0);
    var cx = o.anchor === 'start' ? x : o.anchor === 'end' ? x - W : x - W / 2, wob = o.still ? 0 : 1;
    ch.forEach(function (q, i) {
      g.save(); g.translate(cx + ws[i] / 2, y + J(size * 0.035) * wob); g.rotate(J(0.06) * wob);
      if (o.edge) { g.lineWidth = size * 0.16; g.lineJoin = 'round'; g.strokeStyle = o.edge; g.strokeText(q, -ws[i] / 2, 0); }
      g.fillStyle = cols[i % cols.length]; g.fillText(q, -ws[i] / 2, 0); g.restore(); cx += ws[i];
    });
    return '';
  }
  function turn(deg, x, y, fn) { g.save(); g.translate(x, y); g.rotate(deg * Math.PI / 180); g.translate(-x, -y); fn(); g.restore(); return ''; }
  function at(x, y, s, fn) { g.save(); g.translate(x, y); g.scale(s, s === undefined ? 1 : Math.abs(s)); fn(); g.restore(); return ''; }

  HD.words = { C: C, P: P, dot: dot, TX: TX, turn: turn, at: at, ln: ln, cr: cr, poly: poly, ell: ell, bumpy: bumpy, tear: tear, R: R, J: J, mix: mix };
  for (var k in HD.words) window[k] = HD.words[k];

  // ---- sprites
  var S = 1, cache = {}, grain = null;            // S: device pixels per drawing unit
  function makeGrain() {
    var c = document.createElement('canvas'); c.width = c.height = 220;
    var q = c.getContext('2d'), im = q.createImageData(220, 220), r = seed(9), d = im.data;
    for (var i = 0; i < d.length; i += 4) { d[i] = 255; d[i + 1] = 253; d[i + 2] = 246; var v = r(); d[i + 3] = v > 0.86 ? 150 : v > 0.7 ? 55 : 0; }
    q.putImageData(im, 0, 0); return c;
  }
  HD.setScale = function (s) { if (Math.abs(s - S) / S > 0.12) { S = s; cache = {}; } };
  // frames: how many hand-drawn versions to flick between (2 makes it 'boil'; use 1 for big still things)
  // res: draw at this many times normal size, for a picture that will be shown enlarged.
  HD.art = function (key, box, fn, o) { o = o || {}; return { key: key, box: box, fn: fn, frames: o.frames || 2, res: o.res || 1, flat: o.flat }; };
  HD.sprite = function (a, frame) {
    var n = (frame || 0) % a.frames, id = a.key + '|' + n, hit = cache[id];
    if (hit) return hit;
    var b = a.box, s = S * a.res, w = Math.ceil((b[2] - b[0]) * s), h = Math.ceil((b[3] - b[1]) * s);
    var most = 2600; if (Math.max(w, h) > most) { s *= most / Math.max(w, h); w = Math.ceil((b[2] - b[0]) * s); h = Math.ceil((b[3] - b[1]) * s); }
    var c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h);
    var was = g, wasRng = rng; g = c.getContext('2d'); rng = seed(hash(a.key) + n * 977);
    g.setTransform(s, 0, 0, s, -b[0] * s, -b[1] * s);
    try { a.fn(); } catch (e) { console.error('drawing ' + a.key, e); }
    grain = grain || makeGrain();
    if (!a.flat) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-atop'; g.fillStyle = g.createPattern(grain, 'repeat'); g.fillRect(0, 0, w, h); }
    g = was; rng = wasRng;
    return cache[id] = c;
  };
  HD.artCanvas = function (a, cssW) {                // a picture as an ordinary <canvas>, for buttons and pages
    var b = a.box, r = Math.min(2, window.devicePixelRatio || 1) * cssW / (b[2] - b[0]), was = S, wasC = cache; S = r; cache = {};
    var c = HD.sprite({ key: a.key, box: b, fn: a.fn, frames: 1, res: 1 }, 0); S = was; cache = wasC;
    c.style.width = cssW + 'px'; c.style.height = cssW * (b[3] - b[1]) / (b[2] - b[0]) + 'px'; return c;
  };
})();
