/* Hello, World!: cut paper. Every shape is a piece of coloured paper with a soft shadow under it, kept as a sprite.
   Ported from the History Detectives crayon (same drawing words), so games made for one kit read like the other.
     HD.art('hut', [left,top,right,bottom], () => { P(poly([-90,0],[-90,-90],[90,-90],[90,0]), {f:C.straw}); });
   The box must hold the whole picture. (0,0) is the anchor, usually the feet.
   P(path,{f fill, s stroke, w width, lift shadow size, flat no shadow}) · dot(x,y,r,colour) · TX(text,x,y,{size,c})
   paths: ln(pt,pt..), cr([pts]) smooth, blob([pts]) smooth and closed, poly(pt..) , ell(x,y,rx,ry), bumpy(x,y,rx,ry,b,k), tear(x,y,w,h) */
(function () {
  var HD = window.HD = window.HD || {};
  var C = HD.C = { ink: '#2b2250', white: '#fffdf7', cream: '#fbeed3', paper: '#fff7e6', red: '#e4523f', coral: '#ff7f66', orange: '#f59433', yellow: '#ffcb3d', gold: '#e9a92b',
    lime: '#a8cf45', green: '#5bb258', dkgreen: '#2f7f56', deepgreen: '#1c5a48', teal: '#2bb5a5', sky: '#9bdcf2', sea: '#3b9ed6', blue: '#2c74c2', navy: '#23407f', night: '#1f2459',
    purple: '#7f5ac6', lilac: '#c1a5ea', pink: '#f7a3b8', brown: '#8a5a3c', dkbrown: '#5b3a2c', tan: '#d9a766', sand: '#f0d08c', straw: '#e6bd55', soil: '#a8683f',
    grey: '#a5adb8', dkgrey: '#5e6779', stone: '#cfc8bb', ice: '#dff3fa', iceblue: '#a9d8ec', black: '#2a2a3c' };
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
  var g = null, now = 1; // now: device pixels per unit of the picture being made
  function pale(hex, u) {
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    var n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return Math.round(v + (255 - v) * u); });
    return 'rgb(' + c + ')';
  }
  HD.pale = pale;
  function P(d, o) {
    o = o || {}; var p = new Path2D(d);
    g.save(); g.lineCap = g.lineJoin = 'round';
    if (o.f) {
      if (!o.flat) { g.shadowColor = 'rgba(28,22,66,.30)'; g.shadowBlur = (o.lift || 7) * now; g.shadowOffsetY = (o.lift || 7) * .5 * now; }
      g.fillStyle = o.f; g.fill(p); g.shadowColor = 'transparent';
    }
    if (o.s) { g.strokeStyle = o.s; g.lineWidth = o.w || 6; g.stroke(p); }
    g.restore(); return '';
  }
  function blob(p) { var n = p.length, d = 'M' + f(p[0]); for (var i = 0; i < n; i++) { var a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; d += 'C' + f([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]) + ' ' + f([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]) + ' ' + f(c); } return d + 'Z'; }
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

  HD.words = { blob: blob, C: C, P: P, dot: dot, TX: TX, turn: turn, at: at, ln: ln, cr: cr, poly: poly, ell: ell, bumpy: bumpy, tear: tear, R: R, J: J, mix: mix };
  for (var k in HD.words) window[k] = HD.words[k];

  // ---- sprites
  var S = 1, cache = {}, grain = null;            // S: device pixels per drawing unit
  function makeGrain() {
    var c = document.createElement('canvas'); c.width = c.height = 220;
    var q = c.getContext('2d'), im = q.createImageData(220, 220), r = seed(9), d = im.data;
    for (var i = 0; i < d.length; i += 4) { var v = r(); d[i] = d[i + 1] = d[i + 2] = v > .5 ? 255 : 20; d[i + 3] = Math.abs(v - .5) * 24; }
    q.putImageData(im, 0, 0); return c;
  }
  HD.setScale = function (s) { if (Math.abs(s - S) / S > 0.12) { S = s; cache = {}; } };
  // frames: how many hand-drawn versions to flick between (2 makes it 'boil'; use 1 for big still things)
  // res: draw at this many times normal size, for a picture that will be shown enlarged.
  HD.art = function (key, box, fn, o) { o = o || {}; return { key: key, box: box, fn: fn, frames: o.frames || 1, res: o.res || 1, flat: o.flat }; };
  HD.sprite = function (a, frame) {
    var n = (frame || 0) % a.frames, id = a.key + '|' + n, hit = cache[id];
    if (hit) return hit;
    var b = a.box, s = S * a.res, w = Math.ceil((b[2] - b[0]) * s), h = Math.ceil((b[3] - b[1]) * s);
    var most = 2600; if (Math.max(w, h) > most) { s *= most / Math.max(w, h); w = Math.ceil((b[2] - b[0]) * s); h = Math.ceil((b[3] - b[1]) * s); }
    var c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h);
    var was = g, wasRng = rng, wasNow = now; now = s; g = c.getContext('2d'); rng = seed(hash(a.key) + n * 977);
    g.setTransform(s, 0, 0, s, -b[0] * s, -b[1] * s);
    try { a.fn(); } catch (e) { console.error('drawing ' + a.key, e); }
    grain = grain || makeGrain();
    if (!a.flat) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-atop'; g.fillStyle = g.createPattern(grain, 'repeat'); g.fillRect(0, 0, w, h); }
    g = was; rng = wasRng; now = wasNow;
    return cache[id] = c;
  };
  HD.artCanvas = function (a, cssW) {                // a picture as an ordinary <canvas>, for buttons and pages
    var b = a.box, r = Math.min(2, window.devicePixelRatio || 1) * cssW / (b[2] - b[0]), was = S, wasC = cache; S = r; cache = {};
    var c = HD.sprite({ key: a.key, box: b, fn: a.fn, frames: 1, res: 1 }, 0); S = was; cache = wasC;
    c.style.width = cssW + 'px'; c.style.height = cssW * (b[3] - b[1]) / (b[2] - b[0]) + 'px'; return c;
  };
})();
