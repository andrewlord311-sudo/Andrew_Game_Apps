/* History Detectives: scenery and things that more than one place uses. Each HD.pics.name(...) returns a picture (HD.art) to give to HD.add.
   Place-only things belong in that place's own file. */
(function () {
  var HD = window.HD, A = HD.art, pics = HD.pics = {};
  // The whole picture behind a scene. It runs well past the edges so any shape of screen is filled.
  // HD.backdrop('key', {sky, skyLine, ground, groundLine, y (ground level), more(function drawing extra scenery)})
  HD.backdrop = function (key, o) {
    var w = o.world || 1600, y = o.y || 700, tall = HD.view.h > HD.view.w, T = tall ? -1150 : -500, B = tall ? 2150 : 1400; HD.scene = { top: HD.pale(o.sky || '#fffdf6', .1), bottom: HD.pale(o.ground || C.green, .1) };
    return HD.add({ z: 0, x: 0, y: 0, art: A('bg-' + key + (tall ? '-tall' : ''), [-700, T, w + 700, B], function () {
      P(poly([-720, T - 20], [w + 720, T - 20], [w + 720, y + 20], [-720, y + 20]), { f: o.sky || '#fffdf6', w: 0, flat: o.sky === undefined });
      if (o.far) o.far();
      var pts = [[-720, y]]; for (var x = -560; x < w + 720; x += 170) pts.push([x, y + J(6)]); pts.push([w + 720, y], [w + 720, B + 20], [-720, B + 20]);
      P(poly.apply(null, pts), { f: o.ground || C.green, s: o.groundLine || C.dkgreen, w: 8 });
      if (o.more) o.more();
    }, { frames: 1 }) });
  };
  pics.sun = A('sun', [-160, -160, 160, 160], function () { for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283; P(ln([Math.cos(a) * 92, Math.sin(a) * 92], [Math.cos(a) * 138, Math.sin(a) * 138]), { s: C.orange, w: 9 }); } P(ell(0, 0, 70), { f: C.yellow, s: C.orange, w: 8 }); dot(-22, -12, 7); dot(22, -12, 7); P(cr([[-26, 14], [0, 34], [26, 14]]), { w: 6 }); });
  pics.moon = A('moon', [-80, -80, 80, 80], function () { P(ell(0, 0, 62), { f: '#fdf3b4', s: C.gold, w: 6 }); P(ell(-18, -14, 11), { s: C.gold, w: 4 }); P(ell(20, 16, 8), { s: C.gold, w: 4 }); });
  pics.cloud = A('cloud', [-130, -75, 130, 60], function () { P(cr([[-100, 35], [-112, -5], [-68, -26], [-40, -58], [12, -50], [48, -40], [92, -20], [104, 20], [80, 38], [-100, 35]]), { f: '#ffffff', s: C.sky, w: 6 }); });
  pics.tree = A('tree', [-95, -260, 95, 12], function () { P(ln([0, 0], [0, -110]), { s: C.timber, w: 26 }); P(ln([0, 0], [0, -110]), { s: C.brown, w: 16 }); P(bumpy(0, -165, 76, 74, .1, 7), { f: C.green, s: C.dkgreen, w: 7 }); });
  pics.fire = A('fire', [-80, -190, 80, 20], function () { P(tear(0, 0, 60, 165), { f: C.red, s: C.red, w: 5 }); P(tear(0, 0, 40, 115), { f: C.orange, s: C.orange, w: 5 }); P(tear(0, 0, 21, 66), { f: C.yellow, s: C.yellow, w: 4 }); }, { frames: 3 });
  HD.fire = function (x, y, sc, z) { return HD.add({ art: pics.fire, x: x, y: y, z: z || 30, sx: sc || 1, base: sc || 1, idle: function (a, t) { var k = HD.calm ? 0 : Math.sin(t / 90 + a.n) * .06; a.sx = a.base * (1 - k); a.sy = a.base * (1 + k * 1.8); } }); };
  pics.crayon = A('crayon', [-40, -240, 40, 20], function () { P(poly([-22, -44], [22, -44], [22, -225], [-22, -225]), { f: C.red, s: '#8a1f15', w: 7 }); P(poly([-22, -44], [22, -44], [0, 8]), { f: C.red, s: '#8a1f15', w: 7 }); P(ln([-22, -92], [22, -92]), { s: C.white, w: 8 }); P(ln([-22, -178], [22, -178]), { s: C.white, w: 8 }); });
  HD.drawMagnifier = function (s) { at(0, 0, s || 1, function () { P(ln([34, 34], [92, 92]), { s: C.timber, w: 24 }); P(ln([34, 34], [92, 92]), { s: C.brown, w: 15 }); P(ell(0, 0, 48), { f: '#dff3ff', s: C.brown, w: 12 }); P(cr([[-24, -8], [-12, -26], [8, -30]]), { s: C.white, w: 7 }); }); };
  pics.magnifier = A('magnifier', [-70, -70, 115, 115], function () { HD.drawMagnifier(1); });
  pics.tick = A('tick', [-46, -46, 46, 46], function () { P(ell(0, 0, 34), { f: C.white, s: C.dkgreen, w: 6, flat: true }); P(ln([-16, 2], [-4, 15], [18, -15]), { s: C.green, w: 12 }); });
  pics.doorShut = A('door-shut', [-190, -580, 190, 20], function () { P(poly([-160, 0], [-160, -540], [160, -540], [160, 0]), { f: '#c46a3a', s: '#7a3a1a', w: 11 }); P(poly([-118, -40], [-118, -240], [118, -240], [118, -40]), { s: '#7a3a1a', w: 7 }); P(poly([-118, -290], [-118, -500], [118, -500], [118, -290]), { s: '#7a3a1a', w: 7 }); P(ell(126, -264, 14), { f: C.gold, s: '#7a3a1a', w: 6 }); });
  pics.doorOpen = A('door-open', [-320, -600, 200, 70], function () { P(poly([-160, 0], [-160, -540], [160, -540], [160, 0]), { f: C.yellow, s: '#7a3a1a', w: 11 }); for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283; P(ln([Math.cos(a) * 34, -270 + Math.sin(a) * 60], [Math.cos(a) * 120, -270 + Math.sin(a) * 215]), { s: C.white, w: 8 }); } P(poly([-160, 0], [-160, -540], [-280, -490], [-280, 48]), { f: '#c46a3a', s: '#7a3a1a', w: 11 }); P(ell(-256, -250, 11), { f: C.gold, s: '#7a3a1a', w: 6 }); });
  // The den, where every adventure begins and ends.
  HD.den = function () {
    HD.backdrop('den', { sky: C.wall, y: 770, ground: C.floor, groundLine: C.brown, far: function () {
      P(poly([1230, 70], [1530, 70], [1530, 340], [1230, 340]), { f: C.sky, s: C.brown, w: 12 }); P(ell(1340, 170, 38), { f: C.yellow, s: C.orange, w: 6 }); P(ln([1380, 70], [1380, 340]), { s: C.brown, w: 9 }); P(ln([1230, 210], [1530, 210]), { s: C.brown, w: 9 });
      for (var i = 0; i < 12; i++) { P(poly([-20 + i * 130, 0], [60 + i * 130, 0], [20 + i * 130, 62]), { f: HD.RAINBOW[i % 5], w: 5 }); } P(cr([[-60, 4], [400, 12], [800, 2], [1200, 12], [1660, 2]]), { w: 6 });
      P(poly([40, 520], [230, 520], [230, 760], [40, 760]), { f: C.straw, s: C.brown, w: 9 }); P(ln([40, 600], [230, 600]), { s: C.brown, w: 7 }); P(ln([40, 680], [230, 680]), { s: C.brown, w: 7 }); [[60, C.red], [88, C.blue], [116, C.green], [152, C.purple], [184, C.orange]].forEach(function (b) { P(poly([b[0], 596], [b[0], 540], [b[0] + 22, 540], [b[0] + 22, 596]), { f: b[1], w: 4 }); });
    }, more: function () { P(ln([-720, 850], [2300, 854]), { s: C.brown, w: 5 }); P(ln([-720, 960], [2300, 964]), { s: C.brown, w: 5 }); P(ell(800, 850, 470, 62), { f: '#f0a79c', s: C.red, w: 7 }); } });
  };

  // ---- building blocks for drawing inside your own pictures (call these within a drawing function)
  var draw = HD.draw = {};
  draw.wood = function (x, y, w, h, o) {            // timber-framed house: door at the bottom middle, upper floor sticking out over the street
    o = o || {}; var a = h * .5, j = o.jetty === undefined ? 14 : o.jetty;
    P(poly([x - w / 2, y], [x - w / 2, y - a], [x + w / 2, y - a], [x + w / 2, y]), { f: o.wall || C.plaster, s: C.timber, w: 8 });
    P(poly([x - w / 2 - j, y - a], [x - w / 2 - j, y - h], [x + w / 2 + j, y - h], [x + w / 2 + j, y - a]), { f: o.wall || C.plaster, s: C.timber, w: 9 });
    P(ln([x - w / 2 - j, y - h * .98], [x - w * .18, y - a]), { s: C.timber, w: 7 }); P(ln([x + w / 2 + j, y - h * .98], [x + w * .18, y - a]), { s: C.timber, w: 7 }); P(ln([x, y - h], [x, y - a]), { s: C.timber, w: 7 });
    [-1, 1].forEach(function (k) { P(poly([x + k * w * .26 - 14, y - h * .88], [x + k * w * .26 + 14, y - h * .88], [x + k * w * .26 + 14, y - h * .66], [x + k * w * .26 - 14, y - h * .66]), { f: o.lit ? C.orange : '#cfe6ee', s: C.timber, w: 5 }); });
    P(cr([[x - 21, y], [x - 21, y - a * .55], [x, y - a * .74], [x + 21, y - a * .55], [x + 21, y]]), { f: C.brown, s: C.timber, w: 6 });
    P(poly([x - w / 2 - j - 16, y - h], [x, y - h - w * .62], [x + w / 2 + j + 16, y - h]), { f: o.roof || '#b5653a', s: C.timber, w: 9 });
  };
  draw.brick = function (x, y, w, h, o) {
    o = o || {}; P(poly([x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]), { f: o.wall || C.brick, s: '#6d2a1c', w: 8 });
    for (var i = 1; i < 7; i++) for (var k = 0; k < 3; k++) P(ln([x - w / 2 + 14 + k * w * .32 + (i % 2) * 14, y - h * i / 7], [x - w / 2 + 32 + k * w * .32 + (i % 2) * 14, y - h * i / 7]), { s: '#8e3a28', w: 4 });
    for (var r = 0; r < (o.floors || 2); r++) [-1, 1].forEach(function (q) { var yy = y - h * (.92 - r * .43); if (r === (o.floors || 2) - 1 && q === (o.doorSide || 0)) return; P(poly([x + q * w * .25 - 15, yy], [x + q * w * .25 + 15, yy], [x + q * w * .25 + 15, yy + h * .22], [x + q * w * .25 - 15, yy + h * .22]), { f: '#e4f3fa', s: C.white, w: 6 }); });
    P(poly([x - 15, y], [x - 15, y - h * .3], [x + 15, y - h * .3], [x + 15, y]), { f: o.door || C.blue, w: 6 });
    P(poly([x + w * .2, y - h - 20], [x + w * .2, y - h - w * .56], [x + w * .36, y - h - w * .56], [x + w * .36, y - h - 6]), { f: C.brick, s: '#6d2a1c', w: 6 });
    P(poly([x - w / 2 - 12, y - h], [x - w * .3, y - h - w * .36], [x + w * .3, y - h - w * .36], [x + w / 2 + 12, y - h]), { f: C.slate, s: C.ink, w: 8 });
  };
  draw.paperCard = function (w, h, c) { P(poly([-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]), { f: c || '#ffffff', w: 8, flat: true }); };
  draw.book = function (w, h, lines) { P(poly([-w, -h / 2], [0, -h / 2 + 12], [w, -h / 2], [w, h / 2], [0, h / 2 + 12], [-w, h / 2]), { f: '#fffaf0', s: C.brown, w: 7, flat: true }); P(ln([0, -h / 2 + 12], [0, h / 2 + 12]), { s: C.brown, w: 6 }); if (lines !== false) for (var i = 0; i < 4; i++) [-1, 1].forEach(function (k) { P(cr([[k * w * .2, -h * .25 + i * h * .17], [k * w * .5, -h * .27 + i * h * .17], [k * w * .82, -h * .25 + i * h * .17]]), { s: C.dkgrey, w: 4 }); }); };
  draw.photo = function (w, h, fn) { P(poly([-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]), { f: '#ffffff', w: 6, flat: true }); P(poly([-w / 2 + 14, -h / 2 + 14], [w / 2 - 14, -h / 2 + 14], [w / 2 - 14, h / 2 - 34], [-w / 2 + 14, h / 2 - 34]), { f: '#cfcabb', s: C.dkgrey, w: 4 }); if (fn) fn(); };
  draw.camera = function (s) { at(0, 0, s || 1, function () { P(poly([-62, -40], [62, -40], [62, 44], [-62, 44]), { f: C.dkgrey, w: 7 }); P(poly([-22, -40], [-14, -60], [22, -60], [28, -40]), { f: C.dkgrey, w: 6 }); P(ell(0, 4, 31), { f: '#cfe6ee', w: 7 }); P(ell(0, 4, 14), { f: C.ink, w: 4 }); dot(44, -24, 6, C.red); }); };
  draw.phone = function (s) { at(0, 0, s || 1, function () { P(poly([-38, -72], [38, -72], [38, 72], [-38, 72]), { f: C.ink, w: 8 }); P(poly([-29, -56], [29, -56], [29, 50], [-29, 50]), { f: C.sky, w: 3 }); dot(0, 61, 5, C.white); P(cr([[-14, -4], [0, 12], [14, -4]]), { s: C.white, w: 5 }); dot(-10, -22, 4, C.white); dot(10, -22, 4, C.white); }); };
})();
