/* Artefact room: short ways to describe an object, so a new door is one small file (places/<door>/artefacts/objects.js).
     HD.door({slug, title, door, note, objects:[{id, name, say, yaw, pitch, make}]})
     make() returns HD.pot(...), HD.struck(...), HD.model(...) or HD.sheet(...), each with spots that carry their own words. */
(function () {
  var HD = window.HD, M = HD.make, PI = Math.PI, TAU = PI * 2;
  var MAT = HD.MAT = {
    clay: { grain: 16, mottle: .26, speck: .7, bump: 1.2, noiseBump: .18, rough: .72 },
    glaze: { grain: 12, mottle: .14, speck: .25, bump: .8, noiseBump: .05, rough: .22 },
    stone: { grain: 11, mottle: .32, speck: 1, bump: 1.4, noiseBump: .32, rough: .85 },
    wood: { grain: 20, mottle: .18, speck: .15, bump: 1.1, noiseBump: .08, rough: .55, wood: .34 },
    paint: { grain: 24, mottle: .08, speck: .1, bump: .8, noiseBump: .04, rough: .3 },
    iron: { grain: 18, mottle: .35, speck: .7, bump: 1, noiseBump: .16, rough: .52, metal: .7 },
    steel: { grain: 30, mottle: .14, speck: .2, bump: .7, noiseBump: .04, rough: .3, metal: .9 },
    brass: { grain: 24, mottle: .24, speck: .3, bump: .8, noiseBump: .06, rough: .34, metal: .9 },
    silver: { grain: 34, mottle: .12, speck: .25, bump: .55, noiseBump: .07, rough: .44, metal: .85 },
    paper: { grain: 34, mottle: .08, speck: .18, bump: .6, noiseBump: .1, rough: .9 },
    leather: { grain: 24, mottle: .24, speck: .3, bump: 1, noiseBump: .3, rough: .55 },
    cloth: { grain: 46, mottle: .14, speck: .3, bump: 1, noiseBump: .42, rough: .95 },
    wax: { grain: 14, mottle: .14, speck: .1, bump: 1, noiseBump: .1, rough: .38 },
    bone: { grain: 22, mottle: .18, speck: .35, bump: .9, noiseBump: .08, rough: .5 }
  };
  function mat(name, more) { return Object.assign({ metal: 0 }, MAT[name] || MAT.clay, more); }
  var hex = HD.hex = function (c) { var n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };

  // ---- painting on a canvas, with a second canvas for height and shine
  function painter(W, H, base, seed) {
    var col = M.canvas(W, H, base), dat = M.canvas(W, H, 'rgb(128,128,0)'), r = M.rnd(seed || 4);
    var P = { col: col, dat: dat, W: W, H: H, r: r };
    P.blob = function (x, y, rx, ry, rgb, a, g) { g = g || col; g.save(); g.translate(x, y); g.scale(rx, ry); var gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
    P.line = function (pts, style, w, depth) { [[col, style], [dat, depth === undefined ? null : 'rgb(' + depth + ',128,0)']].forEach(function (q) { if (!q[1]) return; var g = q[0]; g.strokeStyle = q[1]; g.lineWidth = w; g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); }); };
    P.fill = function (pts, style, depth, gloss) { [[col, style], [dat, depth === undefined ? null : 'rgb(' + depth + ',' + (gloss || 128) + ',0)']].forEach(function (q) { if (!q[1]) return; var g = q[0]; g.fillStyle = q[1]; g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); }); };
    // words: font letters on the colour, pressed in or raised on the height picture
    P.text = function (str, x, y, size, style, o) {
      o = o || {}; [[col, style], [dat, o.depth === undefined ? null : 'rgb(' + o.depth + ',128,0)']].forEach(function (q) {
        if (!q[1]) return; var g = q[0]; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(o.sx || 1, o.flip ? -1 : 1); g.font = (o.font || 'bold') + ' ' + size + 'px ' + (o.family || 'Georgia, "Times New Roman", serif'); g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.fillStyle = q[1]; g.fillText(str, 0, 0); g.restore();
      });
    };
    P.wear = function (n, light, dark) { // scrapes, pits and soft stains
      var i, x, y; n = n || 1; light = light || '232,224,206'; dark = dark || '46,36,28';
      for (i = 0; i < 70 * n; i++) P.blob(r() * W, r() * H, 20 + r() * 120, 14 + r() * 70, r() < .6 ? dark : light, .05 + r() * .12);
      for (i = 0; i < 600 * n; i++) { x = r() * W; y = r() * H; var a = r() * PI, L = 4 + r() * r() * 40, lit = r() < .65; P.line([[x, y], [x + Math.cos(a) * L, y + Math.sin(a) * L]], 'rgba(' + (lit ? light : dark) + ',' + (.1 + r() * .28) + ')', 1 + r(), lit ? 112 : 106); }
      for (i = 0; i < 500 * n; i++) { x = r() * W; y = r() * H; col.fillStyle = 'rgba(' + (r() < .6 ? dark : light) + ',.5)'; col.beginPath(); col.arc(x, y, .8 + r() * r() * 3, 0, TAU); col.fill(); }
    };
    return P;
  }

  // ---- round things turned or thrown: profile [radius, height] from the middle of the bottom, up, over the rim and down inside
  HD.pot = function (o) {
    var prof = o.profile, ys = prof.map(function (p) { return p[1]; }), lo = Math.min.apply(0, ys), hi = Math.max.apply(0, ys), m;
    m = M.lathe(prof, {
      rows: o.rows, shape: function (th, v, p) { p.r *= 1 + M.noise(Math.sin(th) * 1.3 + 5, p.y * 1.1, Math.cos(th) * 1.3) * (o.wobble === undefined ? .012 : o.wobble); if (o.shape) o.shape(th, v, p); },
      tint: function (th, v, at, made) { var y = at[1], inside = v > made.vAt(hi - .002) + .01, ao = inside ? .3 + .55 * M.smooth(lo, hi, y) : 1 - .28 * Math.exp(-Math.pow((y - lo) / .14, 2)); return [1, 1, 1, ao]; }
    });
    var W = 2048, H = 1024, P = painter(W, H, o.base || '#a9795a', o.seed);
    P.x = function (th) { return (th / TAU + .5) * W; };
    P.y = function (y) { return m.vAt(y) * H; };
    P.inside = function (y) { return m.vAt(y, true) * H; };
    P.wrap = function (fn) { [-W, 0, W].forEach(function (d) { P.col.save(); P.dat.save(); P.col.translate(d, 0); P.dat.translate(d, 0); fn(); P.col.restore(); P.dat.restore(); }); };
    P.band = function (y0, y1, style, depth, gloss) { var a = P.y(y0), b = P.y(y1); P.fill([[0, a], [W, a], [W, b], [0, b]], style, depth, gloss); };
    P.ring = function (y, style, w, depth) { P.line([[0, P.y(y)], [W, P.y(y)]], style, w, depth); };
    // how much wider than tall a painted pixel is at this height, so writing is not stretched
    P.squash = function (y) { return (W / (TAU * Math.max(.2, m.radius(m.vAt(y))))) / (H / m.arc); };
    P.word = function (str, th, y, size, style, opt) { P.text(str, P.x(th), P.y(y), size, style, Object.assign({ flip: true, sx: P.squash(y) }, opt)); };
    if (o.paint) o.paint(P);
    if (o.wear !== 0) P.wear(o.wear);
    return { parts: [Object.assign({ mesh: m, colour: P.col.canvas, data: P.dat.canvas }, mat(o.mat || 'clay', o.look))],
      spots: o.spots.map(function (s) { var th = s[0], y = s[1], p = m.spot(th, m.vAt(y, !!s[4])); return { at: p.at, n: s[5] || (s[4] ? [-p.at[0] * .3, 1, -p.at[2] * .3] : [Math.sin(th), p.n[1] * .8, Math.cos(th)]), q: s[2], a: s[3] }; }) };
  };

  // ---- a picture-maker's tool box, for coins, medals, badges and seals (design space 1000 x 1000, middle 500,500)
  var H = HD.carve = {
    poly: function (g, p) { g.beginPath(); p.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); },
    line: function (g, w, p) { g.lineWidth = w; g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (var i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); g.lineTo(p[p.length - 1][0], p[p.length - 1][1]); g.stroke(); },
    oval: function (g, x, y, rx, ry, a) { g.beginPath(); g.ellipse(x, y, rx, ry || rx, a || 0, 0, TAU); g.fill(); },
    ring: function (R, x, y, r, w, h) { R.shape([x - r - w, y - r - w, x + r + w, y + r + w], { h: h || .5, r: w / 2 }, function (g) { g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); }); },
    dot: function (R, x, y, r, h) { R.shape([x - r - 3, y - r - 3, x + r + 3, y + r + 3], { h: h || .55, r: r }, function (g) { H.oval(g, x, y, r); }); },
    beads: function (R, rad, n) { for (var i = 0; i < n; i++) { var a = i / n * TAU; H.dot(R, 500 + Math.cos(a) * rad, 500 + Math.sin(a) * rad, rad * .024); } },
    // words round the edge, from angle to angle (0 is three o'clock, clockwise). under: upright along the bottom
    legend: function (R, text, rad, from, to, size, under) {
      var total = 0, i; for (i = 0; i < text.length; i++) total += M.letterWidth(text[i], size);
      var span = to - from, used = Math.min(Math.abs(span), total / rad * 1.08), a = from + (span - used * Math.sign(span)) / 2, dir = Math.sign(span);
      for (i = 0; i < text.length; i++) {
        var w = M.letterWidth(text[i], size) / total * used * dir, mid = a + w / 2; a += w; if (text[i] === ' ') continue;
        (function (ch, mid) { var x = 500 + Math.cos(mid) * rad, y = 500 + Math.sin(mid) * rad; R.shape([x - size, y - size, x + size, y + size], { h: .62, r: size * .09 }, function (g) { g.translate(x, y); g.rotate(mid + (under ? -PI / 2 : PI / 2)); g.lineWidth = size * .15; M.letter(g, ch, size * .82, true); }); })(text[i], mid);
      }
    },
    // a straight row of letters or numbers; digits come from the device's serif font
    word: function (R, text, x, y, size, h) { var w = size * .7 * text.length; R.shape([x - w, y - size, x + w, y + size], { h: h || .6, r: size * .07 }, function (g) { g.font = 'bold ' + size + 'px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y); }); },
    // a head seen from the side, facing right (or left with flip). o: hair 'short'|'bun'|'long', crown, wreath, beard, veil, cap
    head: function (R, o) {
      o = o || {}; var all = [150, 150, 850, 880], rnd = M.rnd(o.seed || 3), s = o.size || 1, ox = o.x || 0, oy = o.y || 0, f = o.flip ? -1 : 1;
      function sh(opt, draw) { R.shape(all, opt, function (g) { g.translate(500 + ox, 500 + oy); g.scale(f * s, s); g.translate(-500, -500); draw(g); }); }
      sh({ h: .62, r: 105 * s }, function (g) { g.beginPath(); g.moveTo(400, 770); g.bezierCurveTo(424, 700, 414, 650, 380, 604); g.bezierCurveTo(320, 540, 300, 430, 355, 350); g.bezierCurveTo(415, 262, 545, 250, 614, 318); g.bezierCurveTo(644, 346, 650, 390, 650, 420); g.bezierCurveTo(664, 470, 690, 505, 702, 528); g.bezierCurveTo(704, 548, 676, 546, 662, 552); g.bezierCurveTo(664, 570, 672, 580, 660, 594); g.bezierCurveTo(668, 610, 660, 624, 652, 632); g.bezierCurveTo(668, 660, 660, 690, 632, 694); g.bezierCurveTo(602, 698, 580, 692, 566, 694); g.bezierCurveTo(560, 730, 570, 766, 598, 788); g.bezierCurveTo(540, 826, 450, 822, 400, 770); g.fill(); });
      sh({ h: .1, r: 30 * s, mode: 'add' }, function (g) { H.line(g, 40, [[462, 540], [510, 650], [628, 664]]); });
      sh({ h: .1, r: 13 * s, mode: 'add' }, function (g) { H.line(g, 22, [[590, 430], [624, 422], [652, 434]]); });
      sh({ h: .1, r: 12 * s, mode: 'add' }, function (g) { H.oval(g, 622, 462, 20, 11, -.1); });
      sh({ h: .09, r: 4 * s, mode: 'cut' }, function (g) { H.line(g, 9, [[598, 448], [622, 440], [648, 452]]); H.oval(g, 632, 462, 5, 7); H.line(g, 9, [[660, 584], [636, 590], [614, 584]]); H.line(g, 7, [[668, 540], [650, 560], [640, 578]]); });
      if (!o.long && o.hair !== 'long') { sh({ h: .16, r: 12 * s, mode: 'add' }, function (g) { g.lineWidth = 18; g.beginPath(); g.ellipse(476, 508, 26, 42, -.16, 0, TAU); g.stroke(); }); }
      for (var i = 0; i < 120; i++) { var a = 2.2 + rnd() * 3.2, d = 30 + rnd() * 165, x = 488 + Math.cos(a) * d, y = 440 + Math.sin(a) * d * .9; if ((o.hair !== 'long' && Math.hypot(x - 476, y - 508) < 60) || (x > 560 && y > 390)) continue; var dir = Math.atan2(y - 320, x - 420) + 1.3 + (rnd() - .5) * .5; (function (x, y, dir, up, w) { sh({ h: up ? .07 : .05, r: 5, mode: up ? 'add' : 'cut' }, function (g) { H.line(g, w, [[x, y], [x + Math.cos(dir) * 22 + 6, y + Math.sin(dir) * 22], [x + Math.cos(dir + .7) * 38, y + Math.sin(dir + .7) * 38]]); }); })(x, y, dir, rnd() < .62, 9 + rnd() * 5); }
      if (o.hair === 'long') for (i = 0; i < 9; i++) (function (i) { sh({ h: .1 + i * .004, r: 10, mode: 'add' }, function (g) { H.line(g, 20, [[540 - i * 22, 300 + i * 6], [430 - i * 9, 480 + i * 8], [500 - i * 20, 620], [480 - i * 18, 760 - i * 4]]); }); })(i);
      if (o.hair === 'bun') { sh({ h: .55, r: 45 * s }, function (g) { H.oval(g, 335, 545, 66, 72, .4); }); for (i = 0; i < 5; i++) (function (i) { sh({ h: .06, r: 4, mode: 'cut' }, function (g) { g.lineWidth = 7; g.beginPath(); g.ellipse(335, 545, 56 - i * 10, 62 - i * 11, .4, i, i + 4.4); g.stroke(); }); })(i); }
      if (o.beard) { sh({ h: .2, r: 26 * s, mode: 'add' }, function (g) { H.poly(g, [[540, 560], [665, 585], [672, 660], [640, 730], [590, 725], [548, 650]]); }); for (i = 0; i < 40; i++) (function (x, y) { sh({ h: .06, r: 4, mode: i % 3 ? 'add' : 'cut' }, function (g) { H.line(g, 8, [[x, y], [x + 8, y + 22], [x + 2, y + 38]]); }); })(548 + rnd() * 108, 570 + rnd() * 120); }
      if (o.veil) { sh({ h: .16, r: 20, mode: 'add' }, function (g) { H.poly(g, [[540, 280], [380, 300], [300, 420], [262, 640], [240, 800], [372, 764], [362, 560], [420, 380]]); }); [0, 1, 2].forEach(function (k) { sh({ h: .07, r: 5, mode: 'cut' }, function (g) { H.line(g, 9, [[470 - k * 34, 320 + k * 16], [330 - k * 6, 520], [290 + k * 26, 770]]); }); }); }
      if (o.crown) { var cy = o.veil ? 232 : 268; sh({ h: .8, r: 12 * s }, function (g) { H.poly(g, [[420, cy + 64], [604, cy + 70], [622, cy - 28], [580, cy + 14], [556, cy - 54], [522, cy + 10], [490, cy - 58], [460, cy + 8], [424, cy - 36]]); }); [424, 490, 556, 622].forEach(function (x, k) { sh({ h: .85, r: 11 }, function (g) { H.oval(g, x, cy - [36, 58, 54, 28][k], 13); }); }); }
      if (o.wreath) { var path = function (t) { var u = 1 - t; return [u * u * 368 + 2 * u * t * 356 + t * t * 628, u * u * 560 + 2 * u * t * 300 + t * t * 326]; }; for (i = 0; i < 9; i++) { var t = i / 9.6 + .02, p = path(t), n = path(t + .05), ang = Math.atan2(n[1] - p[1], n[0] - p[0]); [-.55, .55].forEach(function (off) { var c = Math.cos(ang + off), sn = Math.sin(ang + off), Q = function (u, v) { return [p[0] + c * u - sn * v, p[1] + sn * u + c * v]; }; sh({ h: .18, r: 13, base: .7 }, function (g) { var A = Q(0, 0), B = Q(70, 0), C1 = Q(24, -32), C2 = Q(24, 32); g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(C1[0], C1[1], B[0], B[1]); g.quadraticCurveTo(C2[0], C2[1], A[0], A[1]); g.fill(); }); }); } }
      if (o.more) o.more(sh);
    }
  };
  var TONES = { silver: [[198, 196, 188], [58, 49, 40]], gold: [[232, 192, 104], [96, 62, 22]], bronze: [[176, 122, 78], [46, 30, 22]], copper: [[196, 128, 92], [68, 36, 26]], brass: [[214, 178, 108], [70, 52, 24]], iron: [[104, 102, 100], [30, 26, 24]], wax: [[176, 44, 38], [74, 14, 14]], bone: [[228, 214, 184], [118, 92, 60]], lead: [[150, 152, 156], [52, 52, 56]] };

  // ---- struck or cast flat things. o: faces [draw(R), draw(R)], tone, round (wobble 0..1), edge(theta), depth, thick, paint(P, face)
  HD.struck = function (o) {
    var faces = o.faces.map(function (draw) { var R = M.relief(768, 768); draw(R, H); R.blur(2.2, 2); for (var i = 0; i < R.a.length; i++) if (R.a[i] > .82) R.a[i] = .82 + (R.a[i] - .82) * .55; return R; });
    var N = 768, col = M.canvas(N * 2, N), dat = M.canvas(N * 2, N), r = M.rnd(o.seed || 7), tone = TONES[o.tone || 'silver'];
    faces.forEach(function (R, n) {
      var a = R.a, near = M.blur(a, N, N, 7), wide = M.blur(a, N, N, 23), img = col.createImageData(N, N), d = dat.createImageData(N, N);
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var i = y * N + x, k = i * 4, h = a[i], cav = M.clamp((near[i] - h) * 7 + (wide[i] - h) * 1.6, 0, 1), rub = M.clamp((h - near[i]) * 4 + (h - .25) * .7, 0, 1);
        var stain = M.clamp(M.noise(x / 142, y / 142, n * 7) * .8 + M.noise(x / 45, y / 45, n * 3) * .4 + .1, 0, 1), rim = M.smooth(270, 375, Math.hypot(x - N / 2, y - N / 2));
        var t = M.clamp(cav * .9 + stain * (o.stain === undefined ? .36 : o.stain) + rim * .18 - rub * .5 + M.noise(x / 11, y / 11, 5 + n) * .07, 0, 1);
        for (var c = 0; c < 3; c++) img.data[k + c] = tone[0][c] + (tone[1][c] - tone[0][c]) * t + rub * 34;
        img.data[k + 3] = 255; d.data[k] = 128 + h * 100; d.data[k + 1] = 128 + rub * 70 - t * 70; d.data[k + 3] = 255;
      }
      col.putImageData(img, n * N, 0); dat.putImageData(d, n * N, 0);
    });
    if (o.paint) [0, 1].forEach(function (n) { col.save(); col.translate(n * N, 0); col.scale(N / 1000, N / 1000); o.paint(col, n); col.restore(); });
    for (var i = 0; i < 420; i++) { var x = r() * N * 2, y = r() * N, ang = r() * PI, L = 4 + r() * r() * 50; col.strokeStyle = r() < .5 ? 'rgba(250,246,232,.4)' : 'rgba(40,30,22,.32)'; col.lineWidth = .7 + r(); col.beginPath(); col.moveTo(x, y); col.lineTo(x + Math.cos(ang) * L, y + Math.sin(ang) * L); col.stroke(); }
    var wob = o.round === undefined ? .2 : o.round, edge = function (th) { return (o.edge ? o.edge(th) : 1) + (M.noise(Math.cos(th) * 2.2, Math.sin(th) * 2.2, 3) * .036 + M.noise(Math.cos(th) * 7, Math.sin(th) * 7, 9) * .008) * wob; };
    var thick = o.thick || .11, depth = o.depth || .085, m = M.struck({ relief: faces, depth: depth, thick: thick, edge: edge });
    var look = mat(o.tone === 'wax' ? 'wax' : o.tone === 'bone' ? 'bone' : 'silver', { grain: 34, mottle: .12, speck: .25, bump: .55, noiseBump: .07 }); if (o.tone !== 'wax' && o.tone !== 'bone') { look.metal = .85; look.rough = o.tone === 'iron' || o.tone === 'lead' ? .55 : .42; }
    return { parts: [Object.assign({ mesh: m, colour: col.canvas, data: dat.canvas }, look, o.look)],
      spots: o.spots.map(function (s) { var side = s[0], u = s[1] / 1000, v = s[2] / 1000; return { at: [side * (u - .5) / .48, (.5 - v) / .48, side * (thick / 2 + faces[side > 0 ? 0 : 1].get(u, v) * depth)], n: s[5] || [0, 0, side], q: s[3], a: s[4] }; }) };
  };

  // ---- solid shapes to melt together (all return a distance)
  var len = Math.hypot, max = Math.max, min = Math.min, abs = Math.abs;
  // each shape says roughly where it is (a ball round it), so a join of many shapes can skip the far ones
  function near(f, c, r) { f.c = c; f.r = r; return f; }
  function join(f) {
    var d0 = function (x, y, z) { var d = 1e9; for (var i = 0; i < f.length; i++) { var g = f[i]; if (g.c && d < 1e8) { var dx = x - g.c[0], dy = y - g.c[1], dz = z - g.c[2], reach = d + g.r; if (reach > 0 && dx * dx + dy * dy + dz * dz >= reach * reach) continue; } d = min(d, g(x, y, z)); } return d; };
    if (f.every(function (g) { return g.c; })) { var c = [0, 1, 2].map(function (k) { var lo = 1e9, hi = -1e9; f.forEach(function (g) { lo = min(lo, g.c[k] - g.r); hi = max(hi, g.c[k] + g.r); }); return (lo + hi) / 2; }); var r = 0; f.forEach(function (g) { r = max(r, len(g.c[0] - c[0], g.c[1] - c[1], g.c[2] - c[2]) + g.r); }); near(d0, c, r); }
    return d0;
  }
  var S = HD.S = {
    near: near,
    box: function (c, h, r) { r = r || .02; return near(function (x, y, z) { var dx = abs(x - c[0]) - h[0] + r, dy = abs(y - c[1]) - h[1] + r, dz = abs(z - c[2]) - h[2] + r; return min(max(dx, dy, dz), 0) + len(max(dx, 0), max(dy, 0), max(dz, 0)) - r; }, c, len(h[0], h[1], h[2])); },
    ball: function (c, r, sc) { sc = sc || [1, 1, 1]; var k = min(sc[0], sc[1], sc[2]); return near(function (x, y, z) { return (len((x - c[0]) / sc[0], (y - c[1]) / sc[1], (z - c[2]) / sc[2]) - r) * k; }, c, r * max(sc[0], sc[1], sc[2])); },
    // a drum along an axis (0 x, 1 y, 2 z); r2 makes it taper from r at one end to r2 at the other
    drum: function (axis, c, r, half, round, r2) { round = round || .02; var i = (axis + 1) % 3, j = (axis + 2) % 3; return near(function (x, y, z) { var p = [x - c[0], y - c[1], z - c[2]], R = r2 === undefined ? r : r + (r2 - r) * M.clamp(p[axis] / half * .5 + .5, 0, 1), a = len(p[i], p[j]) - R + round, b = abs(p[axis]) - half + round; return min(max(a, b), 0) + len(max(a, 0), max(b, 0)) - round; }, c, len(max(r, r2 || 0), half)); },
    rod: function (a, b, r, r2) { var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l2 = dx * dx + dy * dy + dz * dz; return near(function (x, y, z) { var t = M.clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / l2, 0, 1); return len(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - (r2 === undefined ? r : r + (r2 - r) * t); }, [a[0] + dx / 2, a[1] + dy / 2, a[2] + dz / 2], Math.sqrt(l2) / 2 + max(r, r2 || 0)); },
    path: function (pts, r) { var rods = []; for (var i = 1; i < pts.length; i++) rods.push(S.rod(pts[i - 1], pts[i], r)); return S.join.apply(0, rods); },
    torus: function (axis, c, R, r) { var i = (axis + 1) % 3, j = (axis + 2) % 3; return near(function (x, y, z) { var p = [x - c[0], y - c[1], z - c[2]]; return len(len(p[i], p[j]) - R, p[axis]) - r; }, c, R + r); },
    // a flat outline (points in the two other directions, in x,y,z order) given thickness along an axis
    slab: function (axis, poly, at, half, round) {
      round = round || .02; var i = axis === 0 ? 1 : 0, j = axis === 2 ? 1 : 2;
      return function (x, y, z) { var p = [x, y, z], px = p[i], py = p[j], d = 1e9, inside = false; for (var k = 0, l = poly.length - 1; k < poly.length; l = k++) { var ax = poly[l][0], ay = poly[l][1], bx = poly[k][0], by = poly[k][1], ex = bx - ax, ey = by - ay, t = M.clamp(((px - ax) * ex + (py - ay) * ey) / (ex * ex + ey * ey || 1), 0, 1); d = min(d, len(px - ax - ex * t, py - ay - ey * t)); if ((by > py) !== (ay > py) && px < (ax - bx) * (py - by) / (ay - by) + bx) inside = !inside; } var a = (inside ? -d : d) + round, b = abs(p[axis] - at) - half + round; return min(max(a, b), 0) + len(max(a, 0), max(b, 0)) - round; };
    },
    join: function () { return join([].slice.call(arguments)); },
    melt: function (k) { var f = [].slice.call(arguments, 1); return function (x, y, z) { var d = f[0](x, y, z); for (var i = 1; i < f.length; i++) { var b = f[i](x, y, z), h = M.clamp(.5 + .5 * (b - d) / k, 0, 1); d = b + (d - b) * h - k * h * (1 - h); } return d; }; },
    cut: function (a) { var f = [].slice.call(arguments, 1); return function (x, y, z) { var d = a(x, y, z); for (var i = 0; i < f.length; i++) d = max(d, -f[i](x, y, z)); return d; }; },
    both: function (a, b) { return function (x, y, z) { return max(a(x, y, z), b(x, y, z)); }; },
    shell: function (a, t) { return function (x, y, z) { return abs(a(x, y, z)) - t; }; }
  };
  // ---- a thing built from solids. parts: {sdf, box:[x0,y0,z0,x1,y1,z1], mat, colour, cell, axis (0 top, 1 front, 2 side), paint(P, X, Y)}
  HD.model = function (o) {
    var whole = S.join.apply(0, o.parts.map(function (p) { return p.sdf; }));
    return { sdf: whole, parts: o.parts.map(function (p, n) {
      var b = p.box || o.box, pad = .06, box = [b[0] - pad, b[1] - pad, b[2] - pad, b[3] + pad, b[4] + pad, b[5] + pad];
      var mesh = M.solid(p.sdf, box, p.cell || o.cell || .018, whole), size = p.size || o.size || 4, axis = p.axis === undefined ? 1 : p.axis;
      var P = painter(p.paint ? 2048 : 256, p.paint ? 1024 : 128, p.colour || '#8a8078', (o.seed || 3) + n * 11);
      if (p.paint) {
        // X(x, back), Y(y): where a point of the object lands on the canvas (front half, then back half)
        var U = 1024 / size;
        var X = function (h, back) { return (((back ? -h : h) / size) + .5) * 1024 + (back ? 1024 : 0); }, Y = function (v) { return (axis === 0 ? v / size + .5 : .5 - v / size) * 1024; };
        p.paint(P, X, Y, U);
      }
      if (p.wear !== 0) P.wear(p.wear || (p.paint ? .3 : .12));
      return Object.assign({ mesh: mesh, colour: P.col.canvas, data: P.dat.canvas, planar: size, axis: axis }, mat(p.mat, p.look));
    }), spots: o.spots.map(function (s) { return { at: s[0], n: s[1], q: s[2], a: s[3] }; }) };
  };

  // ---- paper and card: letters, tickets, pictures. front(g, w, h) and back(g, w, h) paint each side
  HD.sheet = function (o) {
    var w = o.w, h = o.h, unit = 2 / max(w, h), W = w * unit, Ht = h * unit, cols = 141, rows = 141, nf = cols * rows, pos = new Float32Array(nf * 6), uv = new Float32Array(nf * 4), tint = new Float32Array(nf * 8).fill(1), idx = new Uint32Array((cols - 1) * (rows - 1) * 12), at = 0, ragged = o.ragged === undefined ? .012 : o.ragged, curl = o.curl === undefined ? .09 : o.curl, folds = o.folds || [];
    function point(u, v, side) {
      var ex = ragged * M.noise(v * 26, u * 2, 1), ey = ragged * M.noise(u * 26, v * 2, 5), x = (u - .5) * W * (1 + ex), y = (.5 - v) * Ht * (1 + ey), z = curl * (Math.pow(u - .5, 2) * 1.6 + Math.pow(v - .5, 2) * .6 - .15) + M.noise(u * 4, v * 4, 9) * .012;
      folds.forEach(function (f) { var d = f[0] === 'v' ? u - f[1] : v - f[1]; z += .045 * (abs(d) < .25 ? (.25 - abs(d)) : 0) - .004; });
      return [x, y, z + side * .007];
    }
    [1, -1].forEach(function (side, s) {
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) { var k = s * nf + j * cols + i, u = i / (cols - 1), v = j / (rows - 1), p = point(u, v, side); pos.set(p, k * 3); uv[k * 2] = (side > 0 ? u : 1 - u) / 2 + (side > 0 ? 0 : .5); uv[k * 2 + 1] = v; var edge = max(abs(u - .5), abs(v - .5)) * 2, e = 1 - .16 * M.smooth(.86, 1, edge); tint.set([e, e * .985, e * .955, 1], k * 4); }
      for (j = 0; j < rows - 1; j++) for (i = 0; i < cols - 1; i++) { var a = s * nf + j * cols + i, b = a + 1, c = a + cols, d = c + 1; idx.set(side > 0 ? [a, c, b, b, c, d] : [a, b, c, b, d, c], at); at += 6; }
    });
    var mesh = M.normals({ pos: pos, nor: new Float32Array(nf * 6), uv: uv, tint: tint, idx: idx });
    var tw = 1024, th = M.clamp(Math.round(1024 * h / w), 256, 1500), P = painter(tw * 2, th, o.paper || '#e9dcb8', o.seed);
    [o.front, o.back].forEach(function (draw, n) { if (!draw) return; P.col.save(); P.dat.save(); P.col.beginPath(); P.col.rect(n * tw, 0, tw, th); P.col.clip(); P.col.translate(n * tw, 0); P.dat.translate(n * tw, 0); draw(P.col, tw, th, P, n * tw); P.col.restore(); P.dat.restore(); });
    for (var i = 0; i < 90; i++) P.blob(P.r() * tw * 2, P.r() * th, 10 + P.r() * 90, 8 + P.r() * 60, '150,110,60', .03 + P.r() * .11);
    folds.forEach(function (f) { [0, tw].forEach(function (off) { var x = f[0] === 'v' ? (off ? 1 - f[1] : f[1]) * tw + off : null, pts = x !== null ? [[x, 0], [x, th]] : [[off, f[1] * th], [off + tw, f[1] * th]]; P.line(pts, 'rgba(120,90,55,.28)', 4, 100); }); });
    return { parts: [Object.assign({ mesh: mesh, colour: P.col.canvas, data: P.dat.canvas }, mat('paper', o.look))],
      spots: o.spots.map(function (s) { var side = s[0], u = side > 0 ? s[1] : 1 - s[1]; return { at: point(u, s[2], side), n: [0, 0, side], q: s[3], a: s[4] }; }) };
  };
  // handwriting, printing and simple drawings on paper
  HD.ink = {
    text: function (g, str, x, y, size, o) { o = o || {}; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.font = (o.font || '') + ' ' + size + 'px ' + (o.hand ? '"Snell Roundhand", "Savoye LET", "Apple Chancery", cursive' : o.family || 'Georgia, "Times New Roman", serif'); g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.fillStyle = o.colour || '#2c2018'; g.fillText(str, 0, 0, o.max); g.restore(); },
    scrawl: function (g, x, y, w, size, lines, seed, colour) { var r = M.rnd(seed || 8); g.strokeStyle = colour || 'rgba(52,36,24,.85)'; g.lineWidth = Math.max(1.6, size * .09); for (var l = 0; l < lines; l++) { var cx = x, cy = y + l * size * 1.5; while (cx < x + w - size) { var word = (2 + r() * 6 | 0); g.beginPath(); g.moveTo(cx, cy); for (var i = 0; i < word; i++) { var up = r() < .2 ? size * .9 : size * .36; g.bezierCurveTo(cx + size * .3, cy - up, cx + size * .1, cy - up * .4, cx + size * .34, cy + (r() < .1 ? size * .45 : 0)); cx += size * .34; } g.stroke(); cx += size * .5; } } }
  };

  // ---- a whole door: gathers every spoken line into one list, so it can be counted and recorded later
  HD.door = function (d) {
    var lines = { 'all-found': 'You found them all, detective!' };
    d.objects.forEach(function (o) {
      var id = d.slug + '-' + o.id, make = o.make, words = o.say || (o.name + '. Turn it round. What can you find?');
      o.id = id; o.say = id + '-say'; lines[o.say] = words;
      o.make = function () { var made = make(); made.spots.forEach(function (s, i) { var q = id + '-q' + (i + 1), a = id + '-a' + (i + 1); lines[q] = s.q; lines[a] = s.a; s.q = q; s.a = a; }); return tidy(made); };
    });
    HD.shelf = { lines: lines, clips: d.clips || [], door: d.door, back: '../', title: d.title, note: 'For grown-ups: these are drawn models of kinds of thing from the time, not copies of particular finds. ' + (d.note || ''), objects: d.objects };
  };
  // find the middle and the size, so nothing has to be measured by hand
  function tidy(made) {
    var lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    made.parts.forEach(function (p) { var P = p.mesh.pos; for (var i = 0; i < P.length; i++) { var k = i % 3; if (P[i] < lo[k]) lo[k] = P[i]; if (P[i] > hi[k]) hi[k] = P[i]; } });
    var mid = [0, 1, 2].map(function (k) { return (lo[k] + hi[k]) / 2; }), r = 0;
    made.parts.forEach(function (p) { var P = p.mesh.pos; for (var i = 0; i < P.length; i += 3) r = max(r, len(P[i] - mid[0], P[i + 1] - mid[1], P[i + 2] - mid[2])); });
    made.middle = mid; made.radius = r * 1.02; return made;
  }
})();
