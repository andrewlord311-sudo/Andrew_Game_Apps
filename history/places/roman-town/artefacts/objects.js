/* The Roman town shelf: a cooking jar, an oil lamp and a silver coin, about AD 60.
   These are drawn models of kinds of thing found in Roman Britain, not copies of particular finds.
   Facts: channel/projects/history-world/research/facts/roman-artefacts.md */
(function () {
  var HD = window.HD, M = HD.make, PI = Math.PI, TAU = PI * 2;

  // every spoken line. clips: the ids that have a recording in voice/<id>.mp3; the rest use the device's voice
  var LINES = {
    'jar-say': 'A cooking jar. Turn it round. What can you find?',
    'jar-q1': 'What are these black marks?',
    'jar-a1': 'Soot from a fire! This pot sat by the flames to cook someone’s dinner.',
    'jar-q2': 'Who has been scratching on the pot?',
    'jar-a2': 'It says SECVNDI: “this belongs to Secundus”. Romans wrote U like a V.',
    'jar-q3': 'Why are there rings all the way round?',
    'jar-a3': 'The potter spun wet clay round on a wheel, and drew a wavy line with a stick.',
    'jar-q4': 'What happened to the top?',
    'jar-a4': 'Bash! It was knocked, and a piece broke off. Look for the crack running down.',
    'jar-q5': 'What made the swirls underneath?',
    'jar-a5': 'The potter pulled a string under the wet pot, to cut it off the wheel.',
    'lamp-say': 'An oil lamp. Turn it round. What can you find?',
    'lamp-q1': 'What goes in this hole?',
    'lamp-a1': 'Oil! Often olive oil, which came to Britain by ship.',
    'lamp-q2': 'Why is this end black?',
    'lamp-a2': 'A string called a wick sat here. It soaked up oil and burned, leaving soot.',
    'lamp-q3': 'What is this loop for?',
    'lamp-a3': 'It is a handle, so you can carry your light about without burning your fingers.',
    'lamp-q4': 'What animal can you find?',
    'lamp-a4': 'A dolphin, leaping over the waves! Romans liked pictures on their things.',
    'lamp-q5': 'What is this line round the middle?',
    'lamp-a5': 'The lamp was made in two halves, in a mould, and then stuck together.',
    'coin-say': 'A silver coin. Turn it over. What can you find?',
    'coin-q1': 'Whose face is this?',
    'coin-a1': 'Claudius, the Roman emperor. He sent his army to take over Britain.',
    'coin-q2': 'What is he wearing on his head?',
    'coin-a2': 'A wreath of laurel leaves. It showed everyone that he was a winner.',
    'coin-q3': 'What do the letters say?',
    'coin-a3': 'His name and titles. TI CLAVD is short for Tiberius Claudius.',
    'coin-q4': 'What is on the back?',
    'coin-a4': 'A great arch with a horse on top, to show off winning. DE BRITANN means “over the Britons”.',
    'coin-q5': 'Why isn’t it a perfect circle?',
    'coin-a5': 'Every coin was bashed by hand with a hammer, so they came out a bit wonky.',
    'all-found': 'You found them all, detective!'
  };

  // said aloud differently from how it is written, so no voice spells out the Latin
  var SPOKEN = {
    'jar-a2': 'It says Sekundi: this belongs to Sekundus. Romans wrote U like a V.',
    'coin-a4': 'His name and titles. The first words are short for Tiberius Claudius.',
    'coin-a5': 'A great arch with a horse on top, to show off winning. The words mean, over the Britons.'
  };

  // ================= the cooking jar =================
  function jar() {
    var r = M.rnd(21), SOOT = 1.25, CHIP = .42;
    var m = M.lathe([[0, -1.05], [.3, -1.05], [.5, -1.09], [.57, -1.05], [.66, -.93], [.83, -.66], [.97, -.24], [1.0, .12], [.93, .47], [.73, .76], [.57, .89], [.54, .97], [.6, 1.06], [.72, 1.11], [.755, 1.165], [.72, 1.21], [.63, 1.205], [.55, 1.165], [.485, 1.08], [.47, .98], [.5, .89], [.66, .73], [.85, .45], [.92, .1], [.89, -.23], [.75, -.63], [.55, -.91], [.36, -.99], [0, -.99]], {
      shape: function (th, v, p) {
        var s = Math.sin(th), c = Math.cos(th);
        p.r *= 1 + M.noise(s * 1.3 + 5, p.y * 1.1, c * 1.3) * .022 + M.noise(s * 5, p.y * 5, c * 5) * .004; // thrown by hand, not quite even
        if (v < .52 && p.y > -.95 && p.y < .82) p.r += Math.sin(p.y * 74) * .0032 * (.6 + M.noise(s * 2, p.y * 3, c * 2)); // finger rings
        [.5, .56, -.02].forEach(function (gy) { if (v < .55) p.r -= .014 * Math.exp(-Math.pow((p.y - gy) / .012, 2)); });
        var d = Math.atan2(Math.sin(th - CHIP), Math.cos(th - CHIP)); // a bite out of the rim
        if (p.y > 1.02) { var w = Math.max(0, 1 - Math.pow(Math.abs(d) / (.2 + M.noise(th * 9, 2, 1) * .05), 1.6)); var bite = w * (.14 + M.noise(th * 23, p.y * 9, 3) * .035); p.y = Math.min(p.y, 1.215 - bite); if (w > 0) p.r += M.noise(th * 30, p.y * 30, 7) * .012 * w; }
      },
      tint: function (th, v, at, made) {
        var y = at[1], inside = v > made.vAt(1.205), ao = 1, k = [1, 1, 1];
        if (inside) ao = .28 + .6 * M.smooth(-.6, 1.2, y);
        else ao = 1 - .3 * Math.exp(-Math.pow((y + 1.02) / .16, 2)) - .22 * Math.exp(-Math.pow((y - .98) / .09, 2));
        var d = Math.atan2(Math.sin(th - CHIP), Math.cos(th - CHIP)), w = Math.max(0, 1 - Math.abs(d) / .23); // the fresh break is paler inside the clay
        if (y > 1.03 && w > 0) { var f = Math.min(1, w * 2.5) * M.smooth(1.03, 1.09, y); k = [1 + .34 * f, 1 + .14 * f, 1 - .02 * f]; }
        return [k[0], k[1], k[2], ao];
      }
    });
    var W = 2048, H = 1024, col = M.canvas(W, H, '#857b6f'), dat = M.canvas(W, H, 'rgb(128,128,0)');
    var vy = function (y) { return m.vAt(y) * H; }, ux = function (th) { return (th / TAU + .5) * W; };
    function wrap(fn) { [-W, 0, W].forEach(function (dx) { [col, dat].forEach(function (g) { g.save(); g.translate(dx, 0); }); fn(); col.restore(); dat.restore(); }); }
    function blob(g, x, y, rx, ry, rgba) { rgba = rgba.replace(')', ''); g.save(); g.translate(x, y); g.scale(rx, ry); var gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, rgba + ')'); gr.addColorStop(1, rgba.replace(/[\d.]+$/, '0') + ')'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); }
    // inside: darker, with a pale crust where water boiled
    var rimV = m.vAt(1.205) * H + 14;
    col.fillStyle = '#6f685f'; col.fillRect(0, rimV, W, H);
    for (var i = 0; i < 260; i++) blob(col, r() * W, m.vAt(-.35 + r() * .2 - r() * .5, true) * H, 20 + r() * 50, 8 + r() * 26, 'rgba(188,176,150,' + (.08 + r() * .16));
    // fired a little unevenly
    wrap(function () { blob(col, ux(-1.6), vy(.3), 330, 260, 'rgba(146,112,84,.45)'); blob(col, ux(2.4), vy(-.3), 280, 220, 'rgba(70,68,72,.4)'); blob(col, ux(-.2), vy(.75), 260, 90, 'rgba(160,148,132,.35)'); });
    // old limy stains, scrapes and pits
    for (i = 0; i < 900; i++) { var x = r() * W, y = r() * H, a = r() * PI, L = 4 + r() * r() * 46, light = r() < .7; [[col, light ? 'rgba(205,194,175,' + (.1 + r() * .3) + ')' : 'rgba(40,34,28,.35)'], [dat, 'rgb(' + (light ? 112 : 104) + ',128,0)']].forEach(function (q) { q[0].strokeStyle = q[1]; q[0].lineWidth = 1 + r() * 1.3; q[0].beginPath(); q[0].moveTo(x, y); q[0].quadraticCurveTo(x + Math.cos(a) * L * .5 + 3, y + Math.sin(a) * L * .5, x + Math.cos(a) * L, y + Math.sin(a) * L); q[0].stroke(); }); }
    for (i = 0; i < 1400; i++) { x = r() * W; y = r() * H; var s = .8 + r() * r() * 4; col.fillStyle = r() < .55 ? 'rgba(45,38,30,.6)' : 'rgba(214,204,186,.7)'; dat.fillStyle = 'rgb(90,128,0)'; [col, dat].forEach(function (g) { g.beginPath(); g.ellipse(x, y, s, s * .8, 0, 0, TAU); g.fill(); }); }
    // soot: low down and up one side, where it sat by the fire
    wrap(function () {
      blob(col, ux(SOOT), vy(-.5), 360, 270, 'rgba(14,11,9,.97)'); blob(col, ux(SOOT + .12), vy(-.1), 215, 250, 'rgba(18,14,11,.93)'); blob(col, ux(SOOT - .05), vy(.3), 120, 170, 'rgba(24,18,13,.75)');
      for (var i = 0; i < 90; i++) { var x = ux(SOOT) + (r() - .5) * 700, y = vy(-.7) + (r() - .65) * 420; blob(col, x, y, 14 + r() * 46, 20 + r() * 70, 'rgba(12,9,7,' + (.14 + r() * .3 * Math.max(0, 1 - Math.abs(x - ux(SOOT)) / 380))); }
      blob(dat, ux(SOOT), vy(-.4), 300, 260, 'rgba(128,142,0,.55)');
    });
    // worn pale where hands and shelves rubbed: the foot, the belly, the lip
    [vy(-1.04), vy(.12), m.vAt(1.205) * H].forEach(function (y, n) { for (var i = 0; i < 260; i++) blob(col, r() * W, y + (r() - .5) * 18, 5 + r() * 26, 3 + r() * 8, 'rgba(196,182,160,' + (.12 + r() * (n === 1 ? .12 : .34))); });
    // a wavy line cut with a stick while the clay was soft
    function line(g, style, w, pts) { g.strokeStyle = style; g.lineWidth = w; g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); }
    var wave = []; for (i = 0; i <= 700; i++) { x = i / 700 * W; wave.push([x, vy(.66) + Math.sin(i / 700 * TAU * 30) * 13 + M.noise(i * .05, 3, 3) * 4]); }
    line(dat, 'rgb(84,128,0)', 6, wave); line(col, 'rgba(50,42,34,.42)', 4, wave);
    // a crack running down from the broken rim
    function crack(x, y, x2, y2, w) { var pts = [[x, y]], n = 26; for (var i = 1; i <= n; i++) pts.push([x + (x2 - x) * i / n + M.noise(i * .7, x * .01, 1) * 20 + (r() - .5) * 9, y + (y2 - y) * i / n + (r() - .5) * 7]); for (i = 0; i < n; i++) { var t = w * (1 - i / n * .85); line(dat, 'rgb(30,100,0)', t * 1.5, [pts[i], pts[i + 1]]); line(col, 'rgba(26,18,12,.95)', t, [pts[i], pts[i + 1]]); line(col, 'rgba(210,190,160,.55)', 1.6, [[pts[i][0] + t * .8, pts[i][1]], [pts[i + 1][0] + t * .8, pts[i + 1][1]]]); } return pts; }
    var cr = crack(ux(CHIP), vy(1.09), ux(CHIP + .2), vy(.2), 9); crack(cr[11][0], cr[11][1], ux(CHIP - .18), vy(.4), 4.5); crack(ux(CHIP), rimV, ux(CHIP + .12), m.vAt(.4, true) * H, 6);
    // SECVNDI scratched on the shoulder: "of Secundus"
    var gy = vy(.3), sc = (W / (TAU * m.radius(m.vAt(.3)))) / (H / m.arc), gx = ux(-.2);
    'SECVNDI'.split('').forEach(function (ch) {
      var h = 56, w = M.letterWidth(ch, h) * sc, tilt = (r() - .5) * .12, dy = (r() - .5) * 9;
      [[col, 'rgba(206,192,168,.8)', 3.2, 0], [col, 'rgba(48,37,28,.8)', 1.8, 2], [dat, 'rgb(62,128,0)', 4.5, 0]].forEach(function (q) { var g = q[0]; g.save(); g.translate(gx + w / 2 + q[3], gy + dy - q[3]); g.scale(sc, -1); g.rotate(tilt); g.strokeStyle = q[1]; g.lineWidth = q[2]; M.letter(g, ch, h, false); g.restore(); });
      gx += w * 1.04;
    });
    // underneath: the swirl left by the string that cut it from the wheel
    var vb = m.vAt(-1.09) * H; for (i = 0; i < 22; i++) { var pts = [], y0 = i / 22; for (var j = 0; j <= 120; j++) { var th = j / 120 * TAU - PI; pts.push([ux(th), Math.max(2, (y0 + .16 * Math.sin(th + i * .5)) * vb * .93)]); } line(dat, 'rgb(' + (i % 2 ? 88 : 158) + ',128,0)', 4, pts); line(col, i % 2 ? 'rgba(55,46,38,.38)' : 'rgba(186,172,150,.28)', 3, pts); }
    var sootS = m.spot(SOOT, m.vAt(-.35)), name = m.spot(.02, m.vAt(.3)), rings = m.spot(-.85, m.vAt(.66)), chip = m.spot(CHIP + .02, m.vAt(1.04)), base = m.spot(.3, m.vAt(-1.09) * .55);
    return {
      parts: [{ mesh: m, colour: col.canvas, data: dat.canvas, grain: 15, mottle: .3, speck: .85, bump: 1.5, noiseBump: .2, rough: .72 }],
      radius: 1.42,
      spots: [
        { at: sootS.at, n: sootS.n, q: 'jar-q1', a: 'jar-a1' },
        { at: name.at, n: name.n, q: 'jar-q2', a: 'jar-a2' },
        { at: rings.at, n: rings.n, q: 'jar-q3', a: 'jar-a3' },
        { at: chip.at, n: [Math.sin(CHIP), .55, Math.cos(CHIP)], q: 'jar-q4', a: 'jar-a4' },
        { at: base.at, n: base.n, q: 'jar-q5', a: 'jar-a5' }
      ]
    };
  }

  // ================= the oil lamp =================
  function segd(px, py, ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, t = M.clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(px - ax - dx * t, py - ay - dy * t); }
  function polyd(x, y, p) { var d = 1e9, inside = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) { d = Math.min(d, segd(x, y, p[j][0], p[j][1], p[i][0], p[i][1])); if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) inside = !inside; } return inside ? -d : d; }
  function smin(a, b, k) { var h = M.clamp(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h); }
  function lamp() {
    var r = M.rnd(5), P = 4, C = -.3; // C: where the middle of the round body sits
    // the picture on top: a leaping dolphin, carved as a height picture (design space 1000 across)
    var R = M.relief(512, 512);
    var body = function (g) { g.beginPath(); g.moveTo(170, 560); g.bezierCurveTo(230, 300, 520, 210, 700, 330); g.bezierCurveTo(760, 370, 800, 420, 830, 450); g.bezierCurveTo(870, 470, 920, 490, 925, 512); g.bezierCurveTo(900, 535, 830, 520, 790, 535); g.bezierCurveTo(720, 560, 650, 520, 590, 480); g.bezierCurveTo(470, 420, 330, 450, 260, 600); g.bezierCurveTo(240, 660, 250, 700, 270, 740); g.bezierCurveTo(215, 710, 200, 690, 205, 660); g.bezierCurveTo(175, 700, 130, 720, 85, 715); g.bezierCurveTo(140, 670, 160, 620, 170, 560); g.fill(); };
    R.shape([80, 220, 940, 750], { h: .85, r: 80 }, body);
    R.shape([360, 110, 620, 330], { h: .55, r: 26 }, function (g) { g.beginPath(); g.moveTo(400, 300); g.bezierCurveTo(440, 200, 470, 150, 590, 130); g.bezierCurveTo(540, 190, 545, 240, 570, 290); g.fill(); });
    R.shape([480, 450, 660, 640], { h: .9, r: 24 }, function (g) { g.beginPath(); g.moveTo(560, 470); g.bezierCurveTo(580, 540, 560, 590, 490, 630); g.bezierCurveTo(570, 620, 640, 570, 650, 500); g.fill(); });
    R.shape([180, 340, 900, 560], { h: .2, r: 9, mode: 'cut' }, function (g) { g.lineWidth = 16; g.beginPath(); g.moveTo(200, 620); g.bezierCurveTo(260, 420, 500, 340, 640, 440); g.bezierCurveTo(700, 490, 780, 510, 900, 505); g.stroke(); });
    R.shape([690, 390, 770, 460], { h: .3, r: 14, mode: 'cut' }, function (g) { g.beginPath(); g.arc(730, 425, 22, 0, TAU); g.fill(); });
    R.shape([705, 400, 755, 450], { h: .25, r: 10, mode: 'add' }, function (g) { g.beginPath(); g.arc(732, 427, 11, 0, TAU); g.fill(); });
    for (var w = 0; w < 3; w++) R.shape([140, 730 + w * 55, 860, 830 + w * 55], { h: .45 - w * .08, r: 13 }, function (g) { g.lineWidth = 26; g.beginPath(); for (var i = 0; i <= 8; i++) { var x = 190 + i * 76 + w * 20, y = 780 + w * 55 - Math.abs(Math.sin(i * PI / 2)) * 36; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); });
    R.blur(3, 2);
    var CURL = []; for (var n = 0; n <= 40; n++) { var an = n / 40 * TAU * 1.6, cr = .13 - .11 * n / 40; CURL.push([Math.cos(an + 2.4) * cr, Math.sin(an + 2.4) * cr]); }
    var PIC = .56; // the picture covers a circle of this radius
    var nozzle = [[C + .5, -.34], [1.22, -.2], [1.38, -.4], [1.58, -.24], [1.66, 0], [1.58, .24], [1.38, .4], [1.22, .2], [C + .5, .34]];
    function sdf(x, y, z) {
      var cx = x - C, rr = Math.hypot(cx, z);
      // the round body: a squat drum with soft shoulders
      var side = 1.0 - Math.max(0, -y) * Math.max(0, -y) * 1.9 - Math.max(0, y) * Math.max(0, y) * .9, dr = rr - (side - .12), dy = Math.abs(y) - (.31 - .12);
      var d = Math.min(Math.max(dr, dy), 0) + Math.hypot(Math.max(dr, 0), Math.max(dy, 0)) - .12;
      if (x > 0) { var q = polyd(x, z, nozzle) + .08, qy = Math.abs(y - .02) - (.215 - .08); var dn = Math.min(Math.max(q, qy), 0) + Math.hypot(Math.max(q, 0), Math.max(qy, 0)) - .08; d = smin(d, dn, .09); }
      // ring handle at the back
      if (cx < -.6) { var hx = x - (C - 1.05), hy = y - .13, ring = Math.hypot(Math.hypot(hx, hy) - .29, z * .8) - .09; ring += .022 * Math.exp(-Math.pow(z / .035, 2)); d = smin(d, ring, .08); }
      if (y > .1) {
        // the top: a shallow dish with raised rings round it
        if (rr < .82) { var dish = .085 * (1 - M.smooth(.58, .66, rr)); d += dish; d -= .032 * Math.exp(-Math.pow((rr - .7) / .026, 2)) + .022 * Math.exp(-Math.pow((rr - .79) / .02, 2)); if (rr < PIC + .02) d -= R.get((cx / PIC) * .5 + .5, (z / PIC) * .5 + .5) * .062; }
        // two curls where the spout joins
        var sz = Math.abs(z) - .27, sx = x - (C + 1.04);
        if (Math.hypot(sx, sz) < .2) { var best = 1; for (var k = 1; k < CURL.length; k++) best = Math.min(best, segd(sx, sz, CURL[k - 1][0], CURL[k - 1][1], CURL[k][0], CURL[k][1])); d -= .024 * Math.exp(-Math.pow(best / .019, 2)); }
      }
      // the seam where the two halves of the mould met
      d -= .009 * Math.exp(-Math.pow((y - .015) / .024, 2)) * (cx < .9 ? 1 : .5);
      // little ring to stand on, and the maker's circles
      if (y < -.2) { d -= .03 * Math.exp(-Math.pow((rr - .56) / .03, 2)); d += .014 * Math.exp(-Math.pow((rr - .2) / .014, 2)) + .014 * Math.exp(-Math.pow((rr - .09) / .012, 2)); }
      d += M.noise(x * 6, y * 6, z * 6) * .006;
      // filling hole and wick hole
      d = Math.max(d, -Math.max(Math.hypot(x - (C - .4), z - .36) - .095 + Math.max(0, .12 - y) * .1, -y - .05));
      d = Math.max(d, -Math.max(Math.hypot(x - 1.4, z) - .125 - M.smooth(.15, .24, y) * .025, -y + .0));
      return d;
    }
    var m = M.solid(sdf, [-1.82, -.42, -1.08, 1.74, .56, 1.08], .0145);
    for (var i = 0; i < m.pos.length; i += 3) { // soot round the spout
      var x = m.pos[i], y = m.pos[i + 1], z = m.pos[i + 2], k = i / 3 * 4, dn = Math.hypot(x - 1.55, z * 1.15, (y - .2) * 1.4), soot = (1 - M.smooth(.12, .62 + M.noise(x * 7, y * 7, z * 7) * .2, dn)) * .94;
      m.tint[k] *= 1 - soot; m.tint[k + 1] *= 1 - soot * 1.01; m.tint[k + 2] *= 1 - soot * 1.01;
      if (Math.hypot(x - 1.4, z) < .16 && y < .17) m.tint[k + 3] *= .35; if (Math.hypot(x - (C - .4), z - .36) < .11 && y < .17) m.tint[k + 3] *= .3;
    }
    // colour: two halves of one picture, top on the left, underneath on the right
    var col = M.canvas(2048, 1024, '#b96a3c'), dat = M.canvas(2048, 1024, 'rgb(128,128,0)');
    function at(x, z, under) { return [(x / P + .5) * 1024 + (under ? 1024 : 0), (z / P + .5) * 1024]; }
    function blob(g, p, rad, rgb, a) { var gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], rad); gr.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)'); g.fillStyle = gr; g.beginPath(); g.arc(p[0], p[1], rad, 0, TAU); g.fill(); }
    for (i = 0; i < 2; i++) {
      col.save(); col.beginPath(); col.rect(i * 1024, 0, 1024, 1024); col.clip();
      for (var j = 0; j < 130; j++) blob(col, at((r() - .5) * 3.6, (r() - .5) * 2.2, i), 20 + r() * 90, ['128,62,34', '212,138,82', '150,72,42', '224,170,122', '96,52,34'][j % 5], .14 + r() * .24);
      for (j = 0; j < 700; j++) { var p = at((r() - .5) * 3.6, (r() - .5) * 2.2, i), a = r() * PI, L = 3 + r() * r() * 34; [col, dat].forEach(function (g, n) { g.strokeStyle = n ? 'rgb(104,128,0)' : 'rgba(233,196,158,' + (.15 + r() * .35) + ')'; g.lineWidth = 1 + r(); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); g.stroke(); }); }
      col.restore();
    }
    // the shiny red slip has worn off the high places; dirt stays in the low ones
    var img = col.getImageData(0, 0, 1024, 1024), S = 1024 / P;
    var local = M.blur(R.a, R.w, R.h, 7);
    for (var py = 0; py < 1024; py++) for (var px = 0; px < 1024; px++) {
      var wx = px / S - P / 2 - C, wz = py / S - P / 2, rr = Math.hypot(wx, wz); if (rr > .86) continue; var o = (py * 1024 + px) * 4, f = 0;
      if (rr < PIC) { var u = (wx / PIC) * .5 + .5, v = (wz / PIC) * .5 + .5, h = R.get(u, v); f = M.clamp((h - local[M.clamp(v * R.h | 0, 0, R.h - 1) * R.w + M.clamp(u * R.w | 0, 0, R.w - 1)]) * 3.2 + h * .2, -.42, .38); }
      f += .3 * Math.exp(-Math.pow((rr - .7) / .022, 2)) - .28 * Math.exp(-Math.pow((rr - .625) / .03, 2)) - .25 * Math.exp(-Math.pow((rr - .745) / .018, 2)) + .24 * Math.exp(-Math.pow((rr - .79) / .016, 2));
      for (var c = 0; c < 3; c++) img.data[o + c] = M.clamp(img.data[o + c] + (f > 0 ? f * [120, 130, 120][c] : f * [130, 120, 100][c]), 0, 255);
    }
    col.putImageData(img, 0, 0);
    blob(col, at(1.6, 0), 190, '20,13,9', .9); blob(col, at(1.35, 0), 120, '18,11,8', .85); blob(dat, at(1.5, 0), 150, '128,190,0', .8);
    var top = .3;
    return {
      parts: [{ mesh: m, colour: col.canvas, data: dat.canvas, planar: P, grain: 19, mottle: .24, speck: .7, bump: .9, noiseBump: .17, rough: .5 }],
      radius: 1.75, middle: [0, .06, 0], sdf: sdf,
      spots: [
        { at: [C - .4, .25, .36], n: [-.3, 1, .4], q: 'lamp-q1', a: 'lamp-a1' },
        { at: [1.58, .235, .1], n: [.4, 1, .1], q: 'lamp-q2', a: 'lamp-a2' },
        { at: [C - 1.05, .46, 0], n: [-.6, .8, .2], q: 'lamp-q3', a: 'lamp-a3' },
        { at: [C + .02, .34, -.12], n: [0, 1, 0], q: 'lamp-q4', a: 'lamp-a4' },
        { at: [C + .1, .02, 1.0], n: [.1, .1, 1], q: 'lamp-q5', a: 'lamp-a5' }
      ]
    };
  }

  // ================= the silver coin =================
  function legend(R, text, r, from, to, size) {
    var total = 0, i; for (i = 0; i < text.length; i++) total += M.letterWidth(text[i], size);
    var k = (to - from) / total, a = from;
    for (i = 0; i < text.length; i++) {
      var w = M.letterWidth(text[i], size) * k, mid = a + w / 2; a += w; if (text[i] === ' ') continue;
      var x = 500 + Math.cos(mid) * r, y = 500 + Math.sin(mid) * r;
      R.shape([x - size, y - size, x + size, y + size], { h: .62, r: size * .09 }, function (g) { g.translate(x, y); g.rotate(mid + PI / 2); g.lineWidth = size * .15; M.letter(g, text[i], size * .82, true); });
    }
  }
  function beads(R) { for (var i = 0; i < 92; i++) { var a = i / 92 * TAU, x = 500 + Math.cos(a) * 458, y = 500 + Math.sin(a) * 458; R.shape([x - 14, y - 14, x + 14, y + 14], { h: .55, r: 11 }, function (g) { g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); }); } }
  function poly(g, p) { g.beginPath(); p.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); }
  function stroke(g, w, p) { g.lineWidth = w; g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (var i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); g.lineTo(p[p.length - 1][0], p[p.length - 1][1]); g.stroke(); }
  function oval(g, x, y, rx, ry, a) { g.beginPath(); g.ellipse(x, y, rx, ry, a || 0, 0, TAU); g.fill(); }
  // the head of Claudius, facing right, wearing a laurel wreath
  function heads(R) {
    var rnd = M.rnd(3), all = [200, 200, 800, 850];
    var head = function (g) { g.beginPath(); g.moveTo(388, 772); g.bezierCurveTo(414, 700, 404, 650, 372, 604); g.bezierCurveTo(316, 540, 296, 430, 350, 350); g.bezierCurveTo(410, 262, 540, 250, 614, 318); g.bezierCurveTo(644, 346, 652, 380, 654, 412); g.bezierCurveTo(668, 424, 668, 436, 656, 448); g.bezierCurveTo(668, 474, 694, 506, 712, 530); g.bezierCurveTo(718, 548, 694, 556, 670, 552); g.bezierCurveTo(668, 566, 682, 576, 678, 584); g.bezierCurveTo(668, 590, 656, 592, 652, 596); g.bezierCurveTo(664, 602, 678, 608, 668, 620); g.bezierCurveTo(656, 628, 658, 636, 666, 646); g.bezierCurveTo(682, 668, 672, 696, 642, 700); g.bezierCurveTo(612, 704, 590, 698, 574, 700); g.bezierCurveTo(566, 736, 578, 770, 606, 790); g.bezierCurveTo(540, 830, 440, 824, 388, 772); g.fill(); };
    R.shape(all, { h: .66, r: 105 }, head);
    R.shape(all, { h: .08, r: 105, mode: 'add' }, function (g) { oval(g, 545, 560, 125, 118, .2); });
    R.shape(all, { h: .1, r: 34, mode: 'add' }, function (g) { stroke(g, 74, [[455, 560], [500, 660], [640, 668]]); });          // jaw
    R.shape(all, { h: .09, r: 30, mode: 'add' }, function (g) { stroke(g, 50, [[430, 540], [478, 650], [560, 760]]); });          // neck muscle
    R.shape(all, { h: .12, r: 15, mode: 'add' }, function (g) { stroke(g, 26, [[585, 432], [622, 422], [658, 436]]); });          // brow
    R.shape(all, { h: .1, r: 14, mode: 'cut' }, function (g) { oval(g, 618, 462, 36, 21, -.1); });                               // eye socket
    R.shape(all, { h: .13, r: 15, mode: 'add' }, function (g) { oval(g, 620, 464, 22, 12, -.12); });
    R.shape(all, { h: .09, r: 4, mode: 'add' }, function (g) { stroke(g, 8, [[592, 462], [616, 446], [648, 455]]); stroke(g, 7, [[595, 470], [622, 481], [644, 466]]); });
    R.shape(all, { h: .09, r: 4, mode: 'cut' }, function (g) { oval(g, 632, 462, 5, 7); });
    R.shape(all, { h: .1, r: 10, mode: 'add' }, function (g) { oval(g, 674, 538, 18, 12, -.3); });                               // nostril
    R.shape(all, { h: .11, r: 5, mode: 'cut' }, function (g) { stroke(g, 9, [[662, 550], [674, 546], [682, 538]]); stroke(g, 10, [[676, 590], [650, 597], [622, 590]]); stroke(g, 8, [[666, 535], [644, 565], [636, 586]]); });
    // ear
    R.shape(all, { h: .2, r: 13, mode: 'add' }, function (g) { g.lineWidth = 22; g.beginPath(); g.ellipse(474, 508, 30, 48, -.16, 0, TAU); g.stroke(); });
    R.shape(all, { h: .1, r: 16, mode: 'cut' }, function (g) { oval(g, 476, 508, 19, 34, -.16); });
    R.shape(all, { h: .12, r: 8, mode: 'add' }, function (g) { stroke(g, 15, [[482, 488], [462, 505], [480, 530]]); });
    // hair: comb strokes from the crown
    for (var i = 0; i < 150; i++) {
      var a = 2.3 + rnd() * 3.1, d = 30 + rnd() * 165, x = 488 + Math.cos(a) * d, y = 440 + Math.sin(a) * d * .9; if (Math.hypot(x - 474, y - 508) < 66 || (x > 560 && y > 390)) continue;
      var dir = Math.atan2(y - 320, x - 420) + 1.3 + (rnd() - .5) * .5;
      R.shape([x - 50, y - 50, x + 50, y + 50], { h: (rnd() < .6 ? .075 : .05), r: 5, mode: rnd() < .62 ? 'add' : 'cut' }, function (g) { stroke(g, 9 + rnd() * 5, [[x, y], [x + Math.cos(dir) * 22 + 6, y + Math.sin(dir) * 22], [x + Math.cos(dir + .7) * 38, y + Math.sin(dir + .7) * 38]]); });
    }
    // ribbons tying the wreath
    R.shape(all, { h: .62, r: 12 }, function (g) { stroke(g, 24, [[370, 560], [330, 610], [352, 650], [296, 712]]); stroke(g, 22, [[372, 562], [368, 632], [398, 668], [368, 740]]); oval(g, 372, 556, 20, 22); });
    // laurel leaves, back to front
    var path = function (t) { var p0 = [368, 560], p1 = [356, 318], p2 = [628, 330], s = 1 - t; return [s * s * p0[0] + 2 * s * t * p1[0] + t * t * p2[0], s * s * p0[1] + 2 * s * t * p1[1] + t * t * p2[1]]; };
    function leaf(x, y, a) { var L = 72, W = 22, c = Math.cos(a), s = Math.sin(a), q = function (u, v) { return [x + c * u - s * v, y + s * u + c * v]; }; R.shape([x - 90, y - 90, x + 90, y + 90], { h: .17, r: 14, base: .76 }, function (g) { g.beginPath(); var A = q(0, 0), B = q(L, 0), C1 = q(L * .35, -W * 1.5), C2 = q(L * .35, W * 1.5); g.moveTo(A[0], A[1]); g.quadraticCurveTo(C1[0], C1[1], B[0], B[1]); g.quadraticCurveTo(C2[0], C2[1], A[0], A[1]); g.fill(); }); R.shape([x - 90, y - 90, x + 90, y + 90], { h: .07, r: 3, mode: 'cut' }, function (g) { stroke(g, 5, [q(8, 0), q(L * .5, -2), q(L * .82, 0)]); }); }
    for (i = 0; i < 9; i++) { var t = i / 9.6 + .02, p = path(t), n = path(t + .05), ang = Math.atan2(n[1] - p[1], n[0] - p[0]); leaf(p[0], p[1], ang - .55); leaf(p[0], p[1], ang + .55); }
    legend(R, 'TI CLAVD CAESAR AVG P M TR P VI IMP XI', 398, PI * .66, PI * 2.34, 58);
  }
  // the arch: "DE BRITANN", with a horse and rider on top and a stack of captured arms on each side
  function tails(R) {
    function box(x0, y0, x1, y1, h, r) { R.shape([x0, y0, x1, y1], { h: h, r: r || 6 }, function (g) { g.fillRect(x0, y0, x1 - x0, y1 - y0); }); }
    box(214, 724, 786, 752, .52); box(232, 752, 768, 772, .4);
    // the two piers, their columns and the arch between them
    box(268, 556, 420, 722, .36); box(580, 556, 732, 722, .36);
    [284, 364, 596, 676].forEach(function (x) { box(x, 572, x + 40, 716, .66, 20); box(x - 8, 560, x + 48, 578, .72); box(x - 8, 708, x + 48, 724, .72); [x + 13, x + 27].forEach(function (lx) { R.shape([lx - 6, 584, lx + 6, 704], { h: .08, r: 3, mode: 'cut' }, function (g) { g.fillRect(lx - 3, 586, 6, 116); }); }); });
    R.shape([410, 560, 590, 730], { h: .56, r: 9 }, function (g) { g.lineWidth = 26; g.beginPath(); g.moveTo(428, 722); g.lineTo(428, 644); g.arc(500, 644, 72, PI, TAU); g.lineTo(572, 722); g.stroke(); });
    box(250, 536, 750, 558, .68); box(240, 456, 760, 536, .44, 10); box(228, 434, 772, 458, .72);
    var tx = 'DE BRITANN', size = 52, x = 500, i, total = 0; for (i = 0; i < tx.length; i++) total += M.letterWidth(tx[i], size); x = 500 - total / 2;
    for (i = 0; i < tx.length; i++) { var w = M.letterWidth(tx[i], size), cx = x + w / 2; x += w; if (tx[i] === ' ') continue; R.shape([cx - 40, 462, cx + 40, 532], { h: .46, r: 4, base: .44 }, function (g) { g.translate(cx, 497); g.lineWidth = 8; M.letter(g, tx[i], size * .9, true); }); }
    // the horse, prancing to the left
    R.shape([370, 280, 650, 400], { h: .72, r: 34 }, function (g) { oval(g, 512, 344, 96, 44, .06); });
    R.shape([360, 220, 470, 370], { h: .72, r: 22 }, function (g) { poly(g, [[424, 366], [398, 280], [372, 274], [358, 250], [392, 232], [412, 226], [420, 208], [432, 232], [452, 264], [470, 326]]); });
    R.shape([360, 200, 480, 330], { h: .1, r: 7, mode: 'add' }, function (g) { stroke(g, 16, [[424, 230], [456, 262], [470, 316]]); });
    R.shape([320, 330, 690, 440], { h: .56, r: 9 }, function (g) { stroke(g, 21, [[448, 360], [396, 346], [372, 396]]); stroke(g, 19, [[466, 372], [462, 408], [456, 432]]); stroke(g, 23, [[566, 360], [586, 398], [566, 432]]); stroke(g, 20, [[592, 354], [636, 392], [628, 432]]); stroke(g, 24, [[600, 330], [652, 340], [664, 410]]); });
    // the rider, one arm held up
    R.shape([470, 180, 570, 350], { h: .86, r: 24 }, function (g) { poly(g, [[488, 268], [512, 252], [536, 264], [546, 330], [492, 336]]); oval(g, 512, 228, 21, 25); });
    R.shape([420, 180, 600, 400], { h: .9, r: 9 }, function (g) { stroke(g, 17, [[498, 278], [462, 262], [446, 214]]); stroke(g, 21, [[520, 322], [484, 344], [478, 392]]); stroke(g, 26, [[536, 270], [566, 314], [590, 350]]); });
    // trophies: a post hung with armour and shields
    [300, 700].forEach(function (x) {
      R.shape([x - 75, 250, x + 75, 440], { h: .5, r: 8 }, function (g) { g.fillRect(x - 8, 290, 16, 144); g.fillRect(x - 62, 318, 124, 13); });
      R.shape([x - 40, 270, x + 40, 400], { h: .66, r: 18 }, function (g) { poly(g, [[x - 32, 318], [x + 32, 318], [x + 22, 390], [x - 22, 390]]); oval(g, x, 296, 22, 22); });
      [x - 54, x + 54].forEach(function (sx) { R.shape([sx - 30, 320, sx + 30, 410], { h: .7, r: 16 }, function (g) { oval(g, sx, 366, 22, 36); }); R.shape([sx - 9, 355, sx + 9, 377], { h: .2, r: 8, mode: 'add' }, function (g) { oval(g, sx, 366, 7, 7); }); });
    });
  }
  function coin() {
    var faces = [heads, tails].map(function (draw, n) {
      var R = M.relief(1024, 1024), shift = M.relief(1024, 1024); beads(R); draw(R);
      // struck a little off centre, then worn smooth on top
      var dx = n ? -9 : 14, dy = n ? 12 : -8;
      for (var y = 0; y < 1024; y++) for (var x = 0; x < 1024; x++) shift.a[y * 1024 + x] = R.a[M.clamp(y - dy, 0, 1023) * 1024 + M.clamp(x - dx, 0, 1023)];
      shift.blur(2.2, 2);
      for (var i = 0; i < shift.a.length; i++) if (shift.a[i] > .82) shift.a[i] = .82 + (shift.a[i] - .82) * .55;
      return shift;
    });
    var col = M.canvas(2048, 1024), dat = M.canvas(2048, 1024), r = M.rnd(77);
    faces.forEach(function (R, n) {
      var a = R.a, near = M.blur(a, 1024, 1024, 9), wide = M.blur(a, 1024, 1024, 30), img = col.createImageData(1024, 1024), d = dat.createImageData(1024, 1024);
      for (var y = 0; y < 1024; y++) for (var x = 0; x < 1024; x++) {
        var i = y * 1024 + x, o = i * 4, h = a[i];
        var cav = M.clamp((near[i] - h) * 7 + (wide[i] - h) * 1.6, 0, 1), rub = M.clamp((h - near[i]) * 4 + (h - .25) * .7, 0, 1);
        var stain = M.clamp(M.noise(x / 190, y / 190, n * 7) * .8 + M.noise(x / 60, y / 60, n * 3) * .4 + .1, 0, 1), rim = M.smooth(360, 500, Math.hypot(x - 512, y - 512));
        var t = M.clamp(cav * .9 + stain * .38 + rim * .2 - rub * .5 + M.noise(x / 14, y / 14, 5 + n) * .08, 0, 1);
        var base = [198, 196, 188], dark = [58, 49, 40];
        for (var c = 0; c < 3; c++) img.data[o + c] = base[c] + (dark[c] - base[c]) * t + rub * 36;
        img.data[o + 3] = 255; d.data[o] = 128 + h * 100; d.data[o + 1] = 128 + rub * 70 - t * 70; d.data[o + 2] = 0; d.data[o + 3] = 255;
      }
      col.putImageData(img, n * 1024, 0); dat.putImageData(d, n * 1024, 0);
    });
    for (var i = 0; i < 700; i++) { var x = r() * 2048, y = r() * 1024, a = r() * PI, L = 4 + r() * r() * 70, light = r() < .5; [[col, light ? 'rgba(245,243,235,.55)' : 'rgba(50,42,34,.4)'], [dat, 'rgba(90,150,0,.6)']].forEach(function (q) { q[0].strokeStyle = q[1]; q[0].lineWidth = .7 + r() * 1.2; q[0].beginPath(); q[0].moveTo(x, y); q[0].lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); q[0].stroke(); }); }
    for (i = 0; i < 90; i++) { x = r() * 2048; y = r() * 1024; var s = 2 + r() * r() * 13, gr = col.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, r() < .3 ? 'rgba(88,120,92,.65)' : 'rgba(42,32,24,.6)'); gr.addColorStop(1, 'rgba(60,50,40,0)'); col.fillStyle = gr; col.beginPath(); col.arc(x, y, s, 0, TAU); col.fill(); }
    var edge = function (th) { var d = Math.atan2(Math.sin(th - 2.55), Math.cos(th - 2.55)), crackAt = Math.atan2(Math.sin(th + .95), Math.cos(th + .95)); return 1 + M.noise(Math.cos(th) * 2.2, Math.sin(th) * 2.2, 3) * .038 + M.noise(Math.cos(th) * 7, Math.sin(th) * 7, 9) * .009 - .028 * Math.exp(-d * d * 5) - .075 * Math.max(0, 1 - Math.abs(crackAt) / .028); };
    var m = M.struck({ relief: faces, depth: .085, thick: .11, edge: edge });
    function on(side, x, y) { var u = x / 1000, v = y / 1000, px = side * (u - .5) / .48, py = (.5 - v) / .48; return { at: [px, py, side * (.055 + faces[side > 0 ? 0 : 1].get(u, v) * .085)], n: [0, 0, side] }; }
    var who = on(1, 570, 560), wreath = on(1, 420, 330), words = on(1, 126, 470), arch = on(-1, 500, 600), e = edge(2.55);
    function spot(p, q, a) { return { at: p.at, n: p.n, q: q, a: a }; }
    return {
      parts: [{ mesh: m, colour: col.canvas, data: dat.canvas, grain: 34, mottle: .12, speck: .25, bump: .55, noiseBump: .07, rough: .44, metal: .85 }],
      radius: 1.12,
      spots: [
        spot(who, 'coin-q1', 'coin-a1'),
        spot(wreath, 'coin-q2', 'coin-a2'),
        spot(words, 'coin-q3', 'coin-a3'),
        spot(arch, 'coin-q4', 'coin-a4'),
        { at: [Math.cos(2.55) * e * .97, Math.sin(2.55) * e * .97, .07], n: [-.6, .4, .7], q: 'coin-q5', a: 'coin-a5' }
      ]
    };
  }

  HD.shelf = {
    lines: LINES, spoken: SPOKEN, clips: [],
    door: 'The town that burned', back: '../', title: 'Old things from Roman times',
    note: 'For grown-ups: these are drawn models of kinds of thing found in Roman Britain, not copies of particular finds. The name on the jar is an example. The coin follows a silver coin of Claudius, made about AD 46.',
    objects: [
      { id: 'jar', name: 'A cooking jar', say: 'jar-say', yaw: -.55, pitch: .34, make: jar },
      { id: 'lamp', name: 'An oil lamp', say: 'lamp-say', yaw: -.55, pitch: .72, make: lamp },
      { id: 'coin', name: 'A silver coin', say: 'coin-say', yaw: -.22, pitch: .1, make: coin }
    ]
  };
})();
