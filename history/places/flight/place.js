/* The Wright brothers' first flight, 1903. Facts: channel/projects/history-world/research/facts/flight.md
   What the child does: tests wing shapes in the wind, builds the Flyer, sees the first try break it and mends it, points it into the wind,
   takes the photograph, balances it for twelve seconds, then compares the first and fourth flights. The point: try, fail, mend, try again. */
(function () {
  var A = HD.art, CLOTH = '#f6ecd2', WOOD = C.brown;
  // The Flyer, seen from one side and a little above, flying to the right. o: cloth, engine, props, pilot (coat colour), mono, spin
  function flyer(o) {
    var m = o.mono, cloth = m ? '#e9e6dc' : CLOTH, wood = m ? C.dkgrey : WOOD, dark = m ? '#4b4b4b' : C.timber;
    function p(u, v, h) { return [u + 118 * v, -62 * v - h]; }
    function wing(u0, u1, s, h) { var c = [p(u0, -s, h), p(u1, -s, h), p(u1, s, h), p(u0, s, h)]; if (o.cloth) P(poly.apply(null, c), { f: cloth, s: dark, w: 6 }); else P(poly.apply(null, c), { s: wood, w: 7 }); for (var i = -3; i <= 3; i++) P(ln(p(u0 + 3, i / 3.6 * s, h), p(u1 - 3, i / 3.6 * s, h)), { s: o.cloth ? '#cdbb8e' : wood, w: o.cloth ? 3 : 5 }); }
    [-.07, .09].forEach(function (v) { P(ln(p(-45, v, 88), p(-140, v, 62)), { s: wood, w: 5 }); P(ln(p(-45, v, 4), p(-140, v, 8)), { s: wood, w: 5 }); });
    [.1, -.08].forEach(function (v) { P(poly(p(-168, v, 4), p(-136, v, 4), p(-136, v, 72), p(-168, v, 72)), { f: o.cloth ? cloth : undefined, s: o.cloth ? dark : wood, w: 5 }); });
    [.24, -.24].forEach(function (v) { P(cr([p(-62, v, -44), p(20, v, -46), p(100, v, -38), p(150, v, 6)]), { s: wood, w: 9 }); P(ln(p(-30, v, -44), p(-34, v, 0)), { s: wood, w: 6 }); P(ln(p(32, v, -44), p(34, v, 0)), { s: wood, w: 6 }); });
    wing(-45, 45, 1, 0);
    if (o.engine) { var e = p(-8, .32, 8); P(poly([e[0] - 24, e[1] + 6], [e[0] - 24, e[1] - 22], [e[0] + 24, e[1] - 22], [e[0] + 24, e[1] + 6]), { f: m ? C.grey : C.iron, w: 5 }); for (var i = 0; i < 4; i++) P(ln([e[0] - 17 + i * 11, e[1] - 22], [e[0] - 17 + i * 11, e[1] - 31]), { w: 6 }); }
    if (o.pilot) { var b = p(0, -.2, 14); P(ln([b[0] - 82, b[1] + 2], [b[0] - 28, b[1]]), { s: C.ink, w: 18 }); P(ln([b[0] - 34, b[1] - 3], [b[0] + 20, b[1] - 8]), { s: C.ink, w: 34 }); P(ln([b[0] - 34, b[1] - 3], [b[0] + 20, b[1] - 8]), { s: m ? C.grey : o.pilot, w: 26 }); P(ln([b[0] + 14, b[1] + 2], [b[0] + 48, b[1] + 4]), { s: m ? C.grey : o.pilot, w: 10 }); P(ell(b[0] + 38, b[1] - 20, 17), { f: m ? '#dcd8cc' : C.skin, w: 5 }); P(cr([[b[0] + 22, b[1] - 24], [b[0] + 28, b[1] - 38], [b[0] + 44, b[1] - 38]]), { s: C.timber, w: 9 }); dot(b[0] + 45, b[1] - 21, 3.4); }
    [.95, .48, -.48, -.95].forEach(function (v) { [-38, 38].forEach(function (u) { P(ln(p(u, v, 0), p(u, v, 95)), { s: wood, w: 6 }); }); if (o.cloth) P(ln(p(-38, v, 2), p(38, v, 92)), { s: C.grey, w: 2.5 }); });
    wing(-45, 45, 1, 95);
    if (o.props) [.5, -.5].forEach(function (v) { var c = p(-60, v, 44); if (o.spin) P(ell(c[0], c[1], 13, 44), { f: '#ffffff', s: C.tin, w: 4 }); P(ln([c[0] - (o.spin === 2 ? 9 : 2), c[1] - (o.spin === 2 ? 24 : 42)], [c[0] + (o.spin === 2 ? 9 : 2), c[1] + (o.spin === 2 ? 24 : 42)]), { s: dark, w: 12 }); dot(c[0], c[1], 5, C.gold); });
    [-.2, .2].forEach(function (v) { P(ln(p(45, v, 2), p(142, v, 8)), { s: wood, w: 5 }); }); wing(126, 160, .36, 4); wing(126, 160, .36, 34);
  }
  var FB = [-240, -195, 250, 105];
  function pic(o) { return A('flight-f' + JSON.stringify(o), FB, function () { flyer(o); }); }
  function live(pilot) { var a = pic({ cloth: 1, engine: 1, props: 1, pilot: pilot, spin: 1 }), b = pic({ cloth: 1, engine: 1, props: 1, pilot: pilot, spin: 2 }), s = pic({ cloth: 1, engine: 1, props: 1, pilot: pilot }); return function (me, t) { return !me.run ? s : Math.floor(t / 90) % 2 ? a : b; }; }
  function tie(c) { return function () { P(ln([0, -272], [0, -226]), { s: c, w: 11 }); }; }
  var COATW = '#4d5a68', COATO = '#7a5238';
  var WILBUR = { id: 'wilbur', wear: 'suit', c: COATW, legs: C.dkgrey, hair: C.timber, badge: tie(C.navy) }, ORVILLE = { id: 'orville', wear: 'suit', c: COATO, legs: C.ink, hair: '#3a261a', tache: '#3a261a', badge: tie(C.dkgreen) };
  var DANIELS = { id: 'daniels', wear: 'coat', c: C.navy, legs: C.dkgrey, hair: C.brown };
  var SAND = { sky: '#c3d0d8', ground: '#ecd9a6', groundLine: '#b89a5c', y: 610 };
  function dunes() { P(cr([[-700, 610], [-300, 560], [60, 604], [420, 580], [800, 606], [1240, 552], [1640, 604], [2300, 570], [2300, 620], [-700, 620]]), { f: '#dcc58c', s: '#b89a5c', w: 6 }); }
  function grass() { [[90, 690], [1500, 660], [640, 880], [1130, 700]].forEach(function (q) { for (var i = -2; i < 3; i++) P(ln([q[0], q[1]], [q[0] - 22 + i * 9, q[1] - 34 + Math.abs(i) * 5]), { s: C.dkgreen, w: 5 }); }); }
  function rail(x0, x1, y) { return HD.add({ x: x0, y: y, z: 9, art: A('flight-rail' + (x1 - x0), [-20, -20, x1 - x0 + 20, 36], function () { for (var x = 20; x < x1 - x0; x += 90) P(ln([x, 0], [x, 24]), { s: C.timber, w: 9 }); P(ln([0, 0], [x1 - x0, 0]), { s: C.timber, w: 13 }); }) }); }
  function breeze(o) { return HD.add({ z: o.z || 4, paint: function (g, t) { g.strokeStyle = o.c || 'rgba(255,255,255,.9)'; g.lineWidth = 8; g.lineCap = 'round'; for (var i = 0; i < 5; i++) { var x = 2000 - (t * .5 + i * 470) % 2400, y = 170 + i * 68; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 70, y - 30, x + 140, y + 28, x + 215, y); g.stroke(); } } }); }
  var hum = function () { return HD.loop('engine', 400); };

  // ---- 1. Which shape does the wind lift?
  async function tunnel(ctx) {
    var k = ctx.scene({ key: 'tunnel', sky: '#e7cf9f', ground: '#b98a5a', groundLine: C.timber, y: 690, maya: [120, 830, .72], theo: [270, 838, .72], far: function () {
      for (var i = 0; i < 14; i++) P(ln([-680 + i * 220, -480], [-680 + i * 220, 690]), { s: '#cdb07a', w: 6 });
      P(poly([90, 110], [330, 110], [330, 260], [90, 260]), { f: C.sky, s: C.timber, w: 11 }); P(ln([210, 110], [210, 260]), { s: C.timber, w: 7 });
      P(ln([1180, 220], [1530, 220]), { s: C.timber, w: 13 }); [[1220, 60], [1290, 84], [1370, 48], [1450, 74]].forEach(function (s, i) { P(ln([s[0], 214], [s[0], 214 - s[1]]), { s: i % 2 ? C.iron : C.brown, w: 13 }); });
      [440, 1130].forEach(function (x) { P(ln([x, 560], [x - 46, 700]), { s: C.timber, w: 15 }); P(ln([x, 560], [x + 46, 700]), { s: C.timber, w: 15 }); });
      P(poly([400, 270], [1180, 270], [1180, 570], [400, 570]), { f: C.brown, s: C.timber, w: 12 }); P(poly([440, 308], [1140, 308], [1140, 532], [440, 532]), { f: '#eef7fb', s: C.timber, w: 9 }); } });
    var wil = HD.person(WILBUR, { x: 1310, y: 780, sc: .74, z: 24 }), orv = HD.person(ORVILLE, { x: 1460, y: 790, sc: .74, z: 25 });
    var wind = 0, fan = HD.add({ x: 330, y: 420, z: 14, art: A('flight-fan', [-105, -105, 105, 105], function () { P(ell(0, 0, 88), { f: '#d8e2e8', s: C.timber, w: 11 }); for (var i = 0; i < 4; i++) turn(i * 90 + 20, 0, 0, function () { P(cr([[0, 0], [-26, -40], [-12, -74], [16, -70], [10, -30], [0, 0]]), { f: C.copper, w: 5 }); }); dot(0, 0, 13, C.gold); }) });
    HD.add({ z: 12, paint: function (g, t) { if (wind < .04) return; g.strokeStyle = C.sea; g.globalAlpha = Math.min(.9, wind); g.lineWidth = 7; g.lineCap = 'round'; for (var i = 0; i < 6; i++) { var x = 450 + (t * .55 + i * 137) % 600, y = 336 + i * 33; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 70, y); g.stroke(); } } });
    var SH = [
      { n: 'A block', say: 'tblock', lift: 0, fn: function () { P(poly([-62, 30], [-62, -36], [62, -36], [62, 30]), { f: C.bronze, s: C.timber, w: 8 }); P(ln([-44, -12], [44, -14]), { s: C.timber, w: 4 }); } },
      { n: 'A flat board', say: 'tflat', lift: .3, fn: function () { P(poly([-92, 10], [-92, -10], [92, -10], [92, 10]), { f: C.straw, s: C.timber, w: 8 }); } },
      { n: 'A curved wing', say: 'tcurve', lift: 1, fn: function () { P(cr([[-94, 14], [-74, -22], [-20, -40], [40, -24], [96, 16], [30, -2], [-30, -8], [-94, 14]]), { f: CLOTH, s: C.timber, w: 8 }); } }];
    var pole = HD.add({ z: 13, paint: function (g) { if (!pole.top) return; g.strokeStyle = C.iron; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(800, 530); g.lineTo(800, pole.top.y + 10); g.stroke(); } });
    var shapes = SH.map(function (s, i) { var a = HD.add({ x: 560 + i * 240, y: 800, z: 30, ringR: 92, tapBox: [-105, -70, 105, 60], art: A('flight-shape' + i, [-110, -60, 110, 50], s.fn) }); a.s = s; a.home0 = a.x; return a; });
    HD.add({ x: 800, y: 845, z: 28, art: A('flight-bench', [-400, -20, 400, 60], function () { P(poly([-380, 0], [380, 0], [380, 26], [-380, 26]), { f: C.brown, s: C.timber, w: 8 }); }) });
    ctx.say('shop').then(function () { if (first) ctx.say('test'); }); var first = true, left = shapes.slice();
    while (left.length) {
      var a = await HD.tap(left, left.map(function (q) { return q.s.n; })); first = false; HD.sound('whoosh'); await HD.move(a, { x: 800, y: 480 }, 450); pole.top = a; HD.sound('clunk'); ctx.say('blow');
      var next = 0; await HD.rub({ x: 220, y: 300, w: 230, h: 240, need: 1500, ring: true, label: 'Spin the fan', onMove: function (u) { wind = u; fan.rot += .22; a.y = 480 - a.s.lift * 118 * u; a.rot = a.s.lift === .3 ? Math.sin(u * 22) * .16 : 0; if (++next % 9 === 0) HD.sound('pump'); } });
      if (a.s.lift === 1) { ctx.good(800, 360); wil.cheer(); orv.cheer(); } else if (!a.s.lift) { HD.sound('clunk'); HD.wobble(a); }
      await ctx.say(a.s.say); a.rot = 0; pole.top = null; wind = 0; await HD.move(a, { x: a.home0, y: 800 }, 380);
      if (a.s.lift) HD.pop(HD.add({ x: a.home0 + 104, y: 800, z: 32, sx: a.s.lift === 1 ? 1 : .5, art: A('flight-up', [-30, -70, 30, 20], function () { P(ln([0, 10], [0, -54]), { s: C.dkgreen, w: 13 }); P(ln([-18, -34], [0, -58], [18, -34]), { s: C.dkgreen, w: 13 }); }) }));
      left = left.filter(function (q) { return q !== a; });
    }
    ctx.say('pick'); while (true) { var c = await HD.tap(shapes, SH.map(function (s) { return s.n; }), { right: shapes[2] }); if (c === shapes[2]) break; HD.wobble(c); await ctx.say('pickno'); }
    ctx.good(1040, 760); k.maya.cheer(); k.theo.cheer(); await ctx.say('picked'); await ctx.next();
  }

  // ---- 2. Build it
  async function build(ctx) {
    var k = ctx.scene({ key: 'shed', sky: '#d9c08e', ground: '#e2cc97', groundLine: '#a98a50', y: 660, maya: [125, 720, .7, 16], theo: [1475, 720, .7, 16], far: function () { for (var i = 0; i < 20; i++) P(ln([-690 + i * 150, -480], [-690 + i * 150, 660]), { s: '#b7985f', w: 7 }); P(ln([-700, 150], [2300, 150]), { s: C.timber, w: 17 }); } });
    var st = {}, fl = HD.add({ x: 790, y: 590, z: 12, sx: 2.1, ringR: 200 }); function draw() { fl.art = pic(st); } draw();
    var wil = HD.person(WILBUR, { x: 275, y: 700, sc: .74, z: 8 }), orv = HD.person(ORVILLE, { x: 1345, y: 700, sc: .74, z: 8 });
    var iron = HD.add({ x: 330, y: 790, z: 30, art: A('flight-iron', [-120, -80, 120, 70], function () { P(poly([-100, -50], [100, -60], [104, 46], [-96, 52]), { f: C.iron, w: 9 }); [[-78, -32], [80, -40], [84, 28], [-76, 32]].forEach(function (q) { dot(q[0], q[1], 7, C.tin); }); }) });
    var cloth = HD.add({ x: 1260, y: 790, z: 30, art: A('flight-cloth', [-130, -80, 130, 80], function () { P(cr([[-60, -36], [40, -40], [110, -10], [118, 50], [60, 40], [-50, 44], [-60, -36]]), { f: CLOTH, s: C.bronze, w: 7 }); P(ell(-64, 4, 40, 44), { f: CLOTH, s: C.bronze, w: 7 }); P(ell(-64, 4, 20, 23), { s: C.bronze, w: 5 }); }) });
    ctx.say('cover');
    await new Promise(function (ok) { var over = false; HD.drag({ items: [cloth, iron], labels: ['Light cloth', 'Heavy iron'], targets: [fl], targetLabels: ['Cover the wings'], accept: function (it) { return it === cloth; },
      onMiss: function () { ctx.say('heavy'); HD.sound('clunk'); HD.shake(8); HD.puff('dust', 790, 720, { n: 9, spread: 300 }); HD.move(fl, { y: 625, sy: 1.75 }, 200, 'in').then(function () { return HD.wait(700); }).then(function () { HD.move(fl, { y: 590, sy: 2.1 }, 400); }); },
      onDrop: function () { if (over) return; over = true; HD.remove([cloth, iron]); HD.sound('paper'); st = { cloth: 1 }; draw(); HD.puff('star', 790, 480, { n: 10, spread: 500 }); ok(); } }); });
    fl.y = 590; fl.sy = 2.1; ctx.say('cloth').then(function () { if (!busy) ctx.say('parts'); }); var busy = false;
    var propArt = A('flight-prop', [-34, -100, 34, 100], function () { P(cr([[-10, -86], [16, -60], [6, 0], [10, 60], [-16, 86], [-6, 0], [-22, -56], [-10, -86]]), { f: C.bronze, s: C.timber, w: 7 }); dot(0, 0, 9, C.gold); });
    var eng = HD.add({ x: 330, y: 800, z: 30, art: A('flight-eng', [-90, -80, 90, 60], function () { P(poly([-70, 44], [-70, -22], [70, -22], [70, 44]), { f: C.iron, w: 8 }); for (var i = 0; i < 4; i++) P(poly([-58 + i * 32, -22], [-58 + i * 32, -56], [-38 + i * 32, -56], [-38 + i * 32, -22]), { f: C.tin, w: 6 }); }) });
    var pr = [1190, 1300].map(function (x) { return HD.add({ x: x, y: 780, z: 30, art: propArt, sx: .92 }); }); [eng].concat(pr).forEach(function (a) { HD.pop(a); });
    var se = HD.add({ x: 740, y: 490, w: 120, h: 80, z: 1 }), sp = HD.add({ x: 490, y: 385, w: 100, h: 270, z: 1 }), np = 0;
    await HD.drag({ items: [eng].concat(pr), labels: ['The engine', 'A propeller', 'Another propeller'], targets: [se, sp], targetLabels: ['The middle of the wing', 'Behind the wings'], showTargets: true, near: 110, accept: function (it, tg) { return (it === eng) === (tg === se); }, onMiss: function (it) { busy = true; ctx.say(it === eng ? 'engno' : 'propno'); }, at: function (it) { return it === eng ? [860, 530] : [np ? 780 : 540, np ? 430 : 560]; },
      onDrop: function (it) { busy = true; HD.sound('clunk'); if (it === eng) { HD.remove(it); st = Object.assign({}, st, { engine: 1 }); draw(); } else if (++np === 2) { HD.remove(pr); st = Object.assign({}, st, { props: 1 }); draw(); } return HD.wait(150); } });
    fl.art = live(); fl.run = true; HD.sound('engine'); HD.puff('smoke', 850, 470, { n: 4, wind: -160 }); [wil, orv, k.maya, k.theo].forEach(function (p) { p.cheer(); }); await ctx.say('built'); fl.run = false; await ctx.next();
  }

  // ---- 3. The first try, 14 December: it breaks, and they mend it
  async function firstTry(ctx) {
    var k = ctx.scene(Object.assign({ key: 'try', maya: [1275, 868, .62], theo: [1390, 868, .62], far: dunes, more: grass }, SAND)); rail(180, 820, 722);
    var fl = HD.add({ art: live(COATW), x: 410, y: 634, z: 20, sx: 1.4, ringR: 165 }), orv = HD.person(ORVILLE, { x: 105, y: 660, sc: .62, z: 12 });
    ctx.say('try'); var stop = null;
    await HD.hold({ actor: fl, ring: true, ms: 1500, label: 'Hold to start the engine', onHold: function (u, down) { fl.run = down; if (down && !stop) stop = hum(); if (!down && stop) { stop(); stop = null; } fl.y = 634 + (down ? Math.sin(HD.now() / 25) * 3 : 0); } });
    fl.run = true; await HD.move(fl, { x: 780 }, 900, 'in'); HD.sound('whoosh'); await HD.move(fl, { x: 880, y: 500, rot: -.24 }, 480, 'out'); await HD.move(fl, { x: 940, y: 662, rot: .16 }, 420, 'in');
    if (stop) stop(); fl.run = false; HD.sound('crash'); HD.shake(9); HD.puff('dust', 1040, 740, { n: 18, spread: 260, up: 220, push: 340 }); [k.maya, k.theo, orv].forEach(function (p) { p.pose({ mouth: 'oh' }); }); orv.walk(620, 1100, 720);
    var snap = A('flight-snap', [-62, -62, 62, 62], function () { P(ln([-44, 26], [-6, 2], [-16, -14]), { s: C.timber, w: 15 }); P(ln([-44, 26], [-6, 2]), { s: C.bronze, w: 8 }); P(ln([10, -2], [46, -26]), { s: C.timber, w: 15 }); P(ln([14, -4], [46, -26]), { s: C.bronze, w: 8 }); P(ln([-2, -40], [6, -24]), { s: C.red, w: 7 }); P(ln([22, 34], [14, 18]), { s: C.red, w: 7 }); });
    var bits = [[1140, 678], [870, 560], [790, 745]].map(function (b) { return HD.add({ art: snap, x: b[0], y: b[1], z: 26, ringR: 70 }); });
    await ctx.say('bump'); ctx.say('mend');
    while (bits.length) { var b = await HD.tap(bits, 'Mend this part'); HD.sound('clunk'); var h = HD.add({ x: b.x + 60, y: b.y - 60, z: 50, rot: .6, art: A('flight-hammer', [-50, -40, 50, 120], function () { P(ln([0, 0], [0, 106]), { s: C.brown, w: 14 }); P(poly([-40, -22], [40, -22], [40, 12], [-40, 12]), { f: C.iron, w: 7 }); }) }); await HD.move(h, { rot: -.5 }, 160, 'in'); HD.sound('clunk'); HD.puff('star', b.x, b.y, { n: 5 }); HD.remove([h, b]); bits = bits.filter(function (q) { return q !== b; }); await HD.move(fl, { rot: .053 * bits.length }, 200); }
    HD.move(fl, { y: 652 }, 300); fl.run = true; HD.sound('engine'); [k.maya, k.theo, orv].forEach(function (p) { p.pose({ mouth: 'smile' }); p.cheer(); }); await ctx.say('again'); await ctx.next();
  }

  // ---- 4. Into the wind, and the photograph
  async function launch(ctx) {
    var k = ctx.scene(Object.assign({ key: 'launch', maya: [150, 865, .62], theo: [290, 865, .62], far: dunes, more: grass }, SAND)); rail(240, 1130, 722); breeze({});
    var fl = HD.add({ art: live(COATO), x: 690, y: 634, z: 20, sx: 1.3, ringR: 165 }), wil = HD.person(WILBUR, { x: 330, y: 660, sc: .62, z: 12 });
    var dan = HD.person(DANIELS, { x: 1440, y: 800, sc: .66, z: 30 }), cam = HD.add({ x: 1290, y: 810, z: 31, ringR: 95, art: A('flight-cam', [-90, -260, 90, 14], function () { [-62, 4, 62].forEach(function (x) { P(ln([0, -120], [x, 0]), { s: C.timber, w: 10 }); }); P(poly([-46, -118], [-46, -216], [30, -216], [30, -118]), { f: C.brown, s: C.timber, w: 8 }); P(poly([-46, -126], [-72, -138], [-72, -196], [-46, -208]), { f: C.dkgrey, w: 6 }); P(ell(-74, -167, 9, 24), { f: C.gold, w: 5 }); }) }); dan.face(-1);
    function arrow(x, d) { return HD.add({ x: x, y: 806, z: 32, sx: d, sy: 1, ringR: 92, art: A('flight-arrow', [-100, -60, 100, 60], function () { P(poly([-82, -22], [14, -22], [14, -48], [84, 0], [14, 48], [14, 22], [-82, 22]), { f: C.red, w: 8 }); }) }); }
    ctx.say('wind'); var pair = [arrow(570, -1), arrow(820, 1)];
    while (true) {
      var a = await HD.tap(pair, ['Point it that way, with the wind behind', 'Point it this way, into the wind'], { right: pair[1] });
      if (a === pair[1]) break; HD.sound('whoosh'); await HD.move(fl, { sx: -1.3 }, 300); fl.run = true; HD.sound('engine'); await HD.move(fl, { x: 430 }, 1100, 'in'); HD.puff('dust', 330, 730, { n: 8 }); HD.wobble(fl); fl.run = false; await ctx.say('windno'); await HD.move(fl, { x: 690, sx: 1.3 }, 500);
    }
    HD.remove(pair); HD.sound('ding'); ctx.say('windyes'); var stop = null;
    await HD.hold({ actor: fl, ring: true, ms: 1400, label: 'Hold to start the engine', onHold: function (u, down) { fl.run = down; if (down && !stop) stop = hum(); if (!down && stop) { stop(); stop = null; } fl.x = 690 + (down ? Math.sin(HD.now() / 25) * 3 : 0); } });
    if (!stop) stop = hum(); fl.run = true; wil.walk(760, 1500); await HD.move(fl, { x: 930 }, 1100, 'in'); await HD.move(fl, { x: 1010, y: 470, rot: -.07 }, 600, 'out'); fl.idle = function (q, t) { q.y = 470 + Math.sin(t / 240) * 9; }; k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' });
    ctx.say('photo'); await HD.tap(cam, 'Take the photograph'); HD.sound('clunk'); stop();
    var flash = HD.add({ z: 90, paint: function (g) { g.fillStyle = '#fff'; g.fillRect(-900, -700, 3400, 2400); } }); await HD.move(flash, { alpha: 0 }, 600); HD.remove(flash);
    HD.pop(HD.add({ x: 385, y: 330, z: 80, rot: -.04, sx: 1.12, art: photo }), 500); await ctx.say('snap'); await ctx.next();
  }
  function photoIn() { P(poly([-206, 62], [206, 58], [206, 112], [-206, 112]), { f: '#f0ede4', s: C.grey, w: 4 }); P(ln([-190, 88], [40, 82]), { s: C.dkgrey, w: 6 }); at(-10, -10, .78, function () { flyer({ cloth: 1, engine: 1, props: 1, pilot: C.grey, mono: 1 }); }); at(172, 96, .24, function () { HD.figure({ wear: 'suit', c: C.dkgrey, legs: C.ink, skin: '#dcd8cc', hair: C.ink }, { step: 1 }); }); }
  var photo = A('flight-photo', [-240, -170, 240, 170], function () { HD.draw.photo(440, 310, photoIn); });

  // ---- 5. Twelve seconds. Slide Orville to the high side to keep the wings level; the count only runs while it is steady.
  async function twelve(ctx) {
    var k = ctx.scene({ key: 'twelve', sky: '#c3d0d8', ground: '#ecd9a6', groundLine: '#b89a5c', y: 520, maya: [170, 850, .66], theo: [1330, 850, .66], far: function () { P(cr([[-700, 520], [-200, 486], [300, 516], [900, 494], [1500, 514], [2300, 480], [2300, 530], [-700, 530]]), { f: '#dcc58c', s: '#b89a5c', w: 6 }); } });
    k.theo.face(1); [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'wow' }); }); var over = false, going = false;
    HD.add({ z: 3, paint: function (g, t) { g.strokeStyle = '#c9ab69'; g.lineCap = 'round'; for (var i = 0; i < 18; i++) { var u = ((going ? t * .00055 : 0) + i / 18) % 1, y = 535 + u * u * 420, d = ((i * 7) % 11 - 5) * (26 + u * u * 330); g.lineWidth = 3 + u * 11; g.beginPath(); g.moveTo(800 + d, y); g.lineTo(800 + d * 1.05, y + 6 + u * 24); g.stroke(); } } });
    var craft = HD.add({ x: 800, y: 445, z: 20, art: A('flight-back', [-520, -190, 520, 150], function () {
      P(poly([-170, -8], [170, -8], [170, 14], [-170, 14]), { f: CLOTH, s: C.timber, w: 5 });
      [-480, -330, -170, 170, 330, 480].forEach(function (x) { P(ln([x, -138], [x, 96]), { s: C.brown, w: 8 }); }); [[-480, -330], [330, 480]].forEach(function (q) { P(ln([q[0], -132], [q[1], 92]), { s: C.grey, w: 3 }); P(ln([q[1], -132], [q[0], 92]), { s: C.grey, w: 3 }); });
      P(poly([-506, -168], [506, -168], [500, -128], [-500, -128]), { f: CLOTH, s: C.timber, w: 7 }); P(poly([-506, 84], [506, 84], [500, 122], [-500, 122]), { f: CLOTH, s: C.timber, w: 7 }); for (var i = -8; i < 9; i++) { P(ln([i * 58, -164], [i * 58, -132]), { s: '#cdbb8e', w: 4 }); P(ln([i * 58, 88], [i * 58, 118]), { s: '#cdbb8e', w: 4 }); }
      [-130, 130].forEach(function (x) { P(ln([x, 122], [x, 146]), { s: C.brown, w: 10 }); }); }) });
    var spin = HD.add({ z: 22, x: 800, y: 445, paint: function (g, t) { [-250, 250].forEach(function (x, i) { g.save(); g.translate(x, -20); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.arc(0, 0, 100, 0, 7); g.fill(); g.rotate((i ? 1 : -1) * (over ? 1 : t / 70)); g.strokeStyle = C.timber; g.lineWidth = 25; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -90); g.lineTo(0, 90); g.stroke(); g.strokeStyle = C.bronze; g.lineWidth = 14; g.stroke(); g.fillStyle = C.gold; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); g.restore(); }); } });
    var orv = HD.add({ z: 24, ringR: 84, tapBox: [-85, -100, 85, 60], art: A('flight-orv', [-125, -130, 125, 45], function () {
      [-1, 1].forEach(function (k) { P(ln([k * 36, -36], [k * 78, -34], [k * 104, 12]), { s: C.ink, w: 25 }); P(ln([k * 36, -36], [k * 78, -34], [k * 104, 12]), { s: COATO, w: 16 }); P(ell(k * 104, 14, 9), { f: C.skin, w: 4 }); P(ell(k * 30, -84, 8, 10), { f: C.skin, w: 5 }); });
      P(ell(0, -86, 29, 30), { f: '#3a261a', w: 6 }); P(ln([-13, -56], [13, -56]), { s: C.white, w: 10 }); P(cr([[-46, 0], [-50, -38], [0, -54], [50, -38], [46, 0], [-46, 0]]), { f: COATO, w: 7 }); P(ln([0, -46], [0, -6]), { w: 4 });
      [-25, 25].forEach(function (x) { P(ln([x * .8, -4], [x, 12]), { s: C.dkgrey, w: 26 }); P(ell(x, 16, 21, 19), { f: C.ink, s: C.grey, w: 5 }); P(ln([x - 11, 24], [x + 11, 24]), { s: C.grey, w: 5 }); });
    }) });
    var LIM = 170, K = .42, pos = 0, tilt = 0, count = 0, gust = [.3, -.26, .36, -.32], tips = 0, shown = 0, stop = hum(), wantHint = function () { return Math.max(-LIM, Math.min(LIM, -gust[Math.min(3, Math.floor(count / 3))] / K * LIM)); };
    var num = HD.add({ x: 800, y: 222, z: 60, paint: function (g) { if (!shown) return; g.font = '400 130px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = '#fff'; g.strokeText(shown, 0, 0); g.fillStyle = C.red; g.fillText(shown, 0, 0); } });
    function set() { var c = Math.cos(craft.rot), s = Math.sin(craft.rot); spin.x = craft.x; spin.y = craft.y; spin.rot = orv.rot = craft.rot; orv.x = craft.x + pos * c - 66 * s; orv.y = craft.y + pos * s + 66 * c; } set();
    ctx.say('lean'); going = true; var idle = 0, told = false;
    await new Promise(function (ok) {
      var h = HD.hot(orv, 'Slide Orville left or right', { down: function (e) { var x0 = e.clientX, p0 = pos, b = h.b; function mv(ev) { HD.poke(); pos = Math.max(-LIM, Math.min(LIM, p0 + (ev.clientX - x0) / HD.view.s)); } function up() { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); } b.addEventListener('pointermove', mv); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); } });
      h.b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (d) { e.preventDefault(); HD.poke(); pos = Math.max(-LIM, Math.min(LIM, pos + d * 30)); } });
      HD.hint(function () { var w = wantHint(); return Math.abs(pos - w) > 50 ? { path: [[orv.x, orv.y - 20], [orv.x + w - pos, orv.y - 20]] } : null; });
      HD.every(function (dt, t) {
        var want = gust[Math.min(3, Math.floor(count / 3))] + pos / LIM * K; tilt += (want - tilt) * Math.min(1, dt / 420); var steady = Math.abs(tilt) < .14; craft.rot = tilt + Math.sin(t / 300) * .012; craft.y = 445 + Math.min(70, Math.abs(tilt) * 190) + Math.sin(t / 420) * 8; set();
        [k.maya, k.theo].forEach(function (p) { p.step = Math.floor(t / 130) % 4; });
        if (steady) { idle = 0; count += dt / 1000; var n = Math.min(12, Math.floor(count)); if (n > shown) { shown = n; HD.sound('tick'); num.sx = num.sy = 1.35; HD.move(num, { sx: 1, sy: 1 }, 250); } } else { idle += dt; if (idle > 7000 && !told) { told = true; ctx.say('tip'); } }
        if (count >= 12) { HD.unhot(h); HD.hint(null); ok(); return true; }
      });
    });
    await HD.move(craft, { y: 590, rot: 0 }, 900); HD.every(function () { set(); return true; }); over = true; going = false; stop(); HD.puff('dust', 800, 730, { n: 16, spread: 700, up: 130 }); [k.maya, k.theo].forEach(function (p) { p.step = 0; p.cheer(); }); HD.cheer(); await ctx.say('land'); await ctx.next();
  }

  // ---- 6. How far? Two flights to the same scale (37 m is 170 units, 260 m is 1,195), then a plane of today
  async function far(ctx) {
    var k = ctx.scene({ key: 'far', sky: '#c3d0d8', ground: '#ecd9a6', groundLine: '#b89a5c', y: 330, maya: [640, 872, .58], theo: [780, 872, .58], far: function () { P(cr([[-700, 330], [-200, 296], [300, 324], [900, 300], [1500, 322], [2300, 290], [2300, 340], [-700, 340]]), { f: '#dcc58c', s: '#b89a5c', w: 6 }); }, more: function () { [[1450, 420], [1060, 830], [300, 820]].forEach(function (q) { for (var i = -2; i < 3; i++) P(ln([q[0], q[1]], [q[0] - 22 + i * 9, q[1] - 34 + Math.abs(i) * 5]), { s: C.dkgreen, w: 5 }); }); } });
    HD.person(ORVILLE, { x: 80, y: 480, sc: .42, z: 12 }); HD.person(WILBUR, { x: 80, y: 700, sc: .42, z: 13 });
    function flag(x, y, t, d) { HD.pop(HD.add({ x: x, y: y, z: 25, art: A('flight-flag' + t, [-270, -190, 270, 12], function () { P(ln([0, 0], [0, -172]), { s: C.timber, w: 11 }); P(poly([4 * d, -176], [250 * d, -176], [250 * d, -112], [4 * d, -112]), { f: '#ffffff', w: 7, flat: true }); TX(t + ' seconds', 128 * d, -131, { size: 40, c: C.red }); }) })); }
    async function go(coat, y, pts, t) { var a = HD.add({ art: live(coat), x: pts[0][0], y: y, z: 30, sx: .42 }), stop = hum(); a.run = true; await HD.trace(pts, { near: 80, width: 8, ink: C.blue, keep: true, z: 11, label: 'Follow the flight', onMove: function (u, p) { a.x = p[0]; a.y = p[1]; } }); stop(); a.run = false; HD.puff('dust', a.x, y + 20, { n: 6 }); flag(pts[pts.length - 1][0] + (t === 12 ? 68 : 62), y + 34, t, t === 12 ? 1 : -1); HD.sound('ding'); }
    ctx.say('far1'); await go(COATO, 440, [[180, 440], [265, 400], [350, 440]], 12); await HD.wait(500);
    ctx.say('far4'); await go(COATW, 670, [[180, 670], [330, 580], [560, 640], [800, 575], [1060, 635], [1240, 585], [1375, 670]], 59); k.maya.cheer(); k.theo.cheer(); await HD.wait(900);
    var jet = HD.add({ x: -500, y: 215, z: 40, sx: 1.15, art: A('flight-jet', [-430, -170, 430, 150], function () { P(poly([-350, -30], [-400, -150], [-340, -150], [-250, -40]), { f: C.blue, w: 8 }); P(poly([40, -40], [-40, -100], [-10, -100], [120, -40]), { f: C.tin, w: 7 }); P(cr([[-380, -26], [-250, -52], [260, -54], [370, -28], [404, 8], [360, 34], [240, 46], [-240, 44], [-380, -26]]), { f: '#ffffff', w: 8 }); for (var i = 0; i < 13; i++) P(ell(-215 + i * 37, -14, 10, 13), { f: C.sky, w: 5 }); P(poly([330, -22], [356, -22], [378, -2], [330, -2]), { f: C.sky, w: 5 }); P(poly([-20, 14], [110, 14], [-70, 126], [-122, 126]), { f: C.tin, w: 8 }); P(ell(-10, 92, 42, 19), { f: C.blue, w: 7 }); }) });
    HD.sound('roar'); HD.move(jet, { x: 830 }, 2600, 'out'); k.maya.pose({ mouth: 'wow', rh: [70, -330] }); k.theo.pose({ mouth: 'wow', lh: [-70, -330] }); await ctx.say('now'); await ctx.next();
  }

  var bunk = function () { [-70, 70].forEach(function (x) { P(ln([x, 62], [x, -66]), { s: C.brown, w: 11 }); }); [-26, 40].forEach(function (y) { P(poly([-68, y], [68, y], [68, y - 20], [-68, y - 20]), { f: y < 0 ? C.blue : C.red, w: 5 }); P(ell(-46, y - 26, 17, 10), { f: C.white, w: 5 }); }); [[-1, -96], [1, 96]].forEach(function (q) { P(cr([[78 * q[0], 0], [q[1], -34], [q[1] + 4 * q[0], 6], [78 * q[0], 16]]), { f: '#ffffff', w: 5 }); }); };
  HD.place({
    slug: 'flight',
    L: {
      q: 'What is this? It’s made of sticks and cloth!', guess: 'It’s a flying bunk bed! I want the top bunk!',
      shop: 'Meet Wilbur and Orville Wright. They want to fly, using an engine.', test: 'Which shape will the wind lift? Pick one to test!', blow: 'Rub the fan to make the wind blow.', tblock: 'The block just sits there.', tflat: 'The flat one wobbles. It lifts a little bit.', tcurve: 'Up it goes! The wind lifts the curved one best.', pick: 'So which shape is best for a wing?', pickno: 'That one hardly lifted. Which one flew up high?', picked: 'Yes, a curved wing!',
      cover: 'Now let’s build! What shall we cover the wings with?', heavy: 'Iron is much too heavy to fly. Try something light.', cloth: 'Thin, light cloth. Perfect!', parts: 'Now it needs an engine, and two propellers.', engno: 'The engine sits in the middle.', propno: 'The propellers go behind the wings, to push.', built: 'Wings to lift it, and an engine to push it. They called it the Flyer!',
      'try': 'Kitty Hawk, in America, 1903. Wilbur lies flat on the wing. Hold the Flyer to start the engine!', bump: 'Bump! It didn’t work, and now the Flyer is broken.', mend: 'Do they give up? No! Tap the broken bits to mend them.', again: 'Three days later, they are ready to try again.',
      wind: 'Now it’s Orville’s turn. The wind is strong! Which way should the Flyer point?', windno: 'With the wind behind, lifting is much harder. Try the other way!', windyes: 'Yes! Now the wind rushes over the wings. Start the engine!', photo: 'It’s flying! Quick, take the photo!', snap: 'A man called John Daniels really did take a photo, just as it took off.',
      lean: 'Orville steers by sliding his hips. Slide him, to keep the wings level!', tip: 'Slide him towards the high side.', land: 'Twelve seconds! People had flown in balloons and gliders, but this one had an engine!',
      far1: 'This is how far Orville flew. Follow the line!', far4: 'They kept taking turns. Now follow Wilbur’s longest flight!', now: 'Today, planes carry hundreds of people, for hours and hours.',
      clue: 'Which of these could be real clues from 1903?', c1: 'The real Flyer. You can see it in a museum in America.', c2: 'A photograph of a jumbo jet, taken in 1903.', c2no: 'It can’t be! Big jets like that came much, much later.', c3: 'John Daniels’ photograph of the first flight.', c4: 'The message the brothers sent to tell their father.',
      answer: 'It’s an aeroplane, Theo! The pilot lay down on the bottom wing.', end: 'It broke, they mended it, and they tried again. That’s how they flew!'
    },
    ask: { thing: A('flight-ask', FB, function () { flyer({ cloth: 1, engine: 1, props: 1 }); }, { res: 1.8 }), sc: 1.8, y: 480, q: 'q', guess: 'guess', guessPic: bunk },
    steps: [tunnel, build, firstTry, launch, twelve, far],
    clues: { say: 'clue', cards: [
      { label: 'The Flyer in a museum', say: 'c1', real: true, pic: function () { P(ln([-60, -140], [-44, -56]), { s: C.grey, w: 4 }); P(ln([70, -140], [56, -80]), { s: C.grey, w: 4 }); at(-6, 14, .64, function () { flyer({ cloth: 1, engine: 1, props: 1 }); }); P(poly([-60, 92], [60, 92], [60, 128], [-60, 128]), { f: C.gold, w: 5 }); } },
      { label: 'A jumbo jet', say: 'c2', real: false, why: 'c2no', pic: function () { P(poly([-150, -104], [150, -104], [150, 104], [-150, 104]), { f: C.sky, w: 7, flat: true }); P(cr([[-112, -8], [-122, -70], [-92, -70], [-62, -16]]) + 'Z', { f: C.red, w: 7 }); P(cr([[-124, -4], [-60, -22], [70, -24], [118, -4], [122, 12], [70, 24], [-60, 20]]) + 'Z', { f: '#ffffff', w: 8 }); [-40, -14, 12, 38].forEach(function (x) { dot(x, -6, 6, C.blue); }); P(cr([[-20, 8], [30, 8], [-30, 78], [-58, 78]]) + 'Z', { f: C.tin, w: 7 }); P(ell(6, 46, 20, 11), { f: C.dkgrey, w: 5 }); } },
      { label: 'A photograph', say: 'c3', real: true, pic: function () { at(0, 0, .72, function () { HD.draw.photo(440, 310, photoIn); }); } },
      { label: 'A telegram', say: 'c4', real: true, pic: function () { P(poly([-140, -92], [140, -98], [136, 96], [-144, 92]), { f: C.straw, s: C.brown, w: 7 }); TX('TELEGRAM', 0, -50, { size: 38, c: C.timber }); P(ln([-118, -34], [118, -36]), { s: C.timber, w: 5 }); for (var i = 0; i < 3; i++) for (var j = 0; j < 4 - i % 2; j++) P(ln([-112 + j * 60, -2 + i * 32], [-70 + j * 60, -2 + i * 32]), { s: C.dkgrey, w: 8 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
