/* Colchester Castle and the Normans, about 1076. Facts: channel/projects/history-world/research/facts/castle.md
   What the child does: finds ground strong enough (soft ground lets the castle sink), digs out old Roman bricks and fits them in the new wall, finds that lifting
   stone takes many hands, climbs the great stair, winds the years on to see the castle's other jobs, then spots the Roman bricks in the wall today.
   The point: the building itself is the clue. Roman underneath, Roman bricks in the walls, Norman castle on top. */
(function () {
  var A = function (k, b, f, o) { return HD.art('castle-' + k, b, f, o); }, ST = '#d8c6a0', ED = '#6e6047', TILE = '#c9592f', S = HD.SKIN;
  // ---- drawing. The keep, feet at (0,0). o.h height, o.top broken|flat, o.caps red caps and a tree (today), o.bars, o.sign
  function keep(o) {
    o = o || {}; var h = o.h || 260, W = 210, i, y;
    function tower(x) { var t = h + (o.low ? 26 : 34); P(poly([x - 46, 0], [x - 46, -t], [x + 46, -t], [x + 46, 0]), { f: ST, s: ED, w: 8 }); for (y = -34; y > -t + 20; y -= 58) P(ln([x - 38, y], [x + 38, y]), { s: TILE, w: 9 }); if (h > 120) P(ln([x, -h * .62], [x, -h * .62 + 30]), { w: 11 }); if (o.caps) P(poly([x - 54, -t], [x - 26, -t - 34], [x + 26, -t - 34], [x + 54, -t]), { f: TILE, s: '#7a3018', w: 7 }); }
    P(poly([-W, 0], [-W, -h], [W, -h], [W, 0]), { f: ST, s: ED, w: 9 }); for (y = -62; y > -h + 14; y -= 58) P(ln([-W + 40, y], [W - 40, y]), { s: TILE, w: 9 });
    for (i = 0; i < 14; i++) { var sx = -150 + (i * 97) % 300, sy = -20 - (i * 61) % Math.max(40, h - 40); P(ell(sx, sy, 15, 9), { f: '#b9a57c', s: ED, w: 3 }); }
    [-82, 82].forEach(function (x) { P(poly([x - 15, 0], [x - 15, -h], [x + 15, -h], [x + 15, 0]), { f: '#e2d3b2', s: ED, w: 6 }); });
    if (h > 150) [-125, -36, 36, 125].forEach(function (x) { P(poly([x - 8, -h * .55 - 34], [x + 8, -h * .55 - 34], [x + 8, -h * .55], [x - 8, -h * .55]), { f: C.ink, w: 5 }); if (o.bars) P(poly([x - 16, -h * .28 - 22], [x + 16, -h * .28 - 22], [x + 16, -h * .28 + 8], [x - 16, -h * .28 + 8]), { f: '#3a3230', w: 5 }); if (o.bars) [-6, 6].forEach(function (d) { P(ln([x + d, -h * .28 - 20], [x + d, -h * .28 + 6]), { s: C.tin, w: 4 }); }); });
    tower(-W); tower(W);
    if (h > 90) P(cr([[-32, 0], [-32, -56], [-20, -78], [0, -88], [20, -78], [32, -56], [32, 0]]), { f: o.open ? C.yellow : C.timber, s: ED, w: 9 });
    if (o.caps) at(W, -h - 58, .62, function () { P(ln([0, 0], [0, -60]), { s: C.timber, w: 18 }); P(bumpy(0, -104, 58, 52, .1, 7), { f: C.green, s: C.dkgreen, w: 8 }); });
    if (o.sign) { P(poly([-104, -h * .86], [104, -h * .86], [104, -h * .86 + 48], [-104, -h * .86 + 48]), { f: C.red, s: '#8a1f15', w: 6 }); TX('MUSEUM', 0, -h * .86 + 38, { size: 40, c: C.white }); }
  }
  var KB = [-280, -480, 280, 16];
  function brick() { P(poly([-80, -17], [80, -17], [80, 17], [-80, 17]), { f: TILE, s: '#7a3018', w: 7 }); [-40, 0, 44].forEach(function (x) { P(ln([x, -4], [x + 14, -5]), { s: '#e08a62', w: 4 }); }); }
  function block() { P(poly([-56, -50], [50, -54], [58, 48], [-52, 52]), { f: '#c4b189', s: ED, w: 8 }); P(ln([-30, -20], [-8, -26]), { s: ED, w: 4 }); P(ln([10, 14], [30, 8]), { s: ED, w: 4 }); }
  function basket(full) { P(cr([[-38, -40], [0, -104], [38, -40]]), { s: C.timber, w: 7 }); if (full) [[-20, -48], [18, -50], [0, -66]].forEach(function (p) { P(ell(p[0], p[1], 21, 16), { f: '#c4b189', s: ED, w: 5 }); }); P(poly([-46, -42], [46, -42], [34, 6], [-34, 6]), { f: C.straw, s: C.timber, w: 7 }); P(ln([-42, -20], [42, -20]), { s: C.bronze, w: 5 }); }
  var FIELD = { sky: '#b9e3f7', ground: '#a9c66a', groundLine: C.dkgreen };
  var MEN = [{ id: 'cs-b1', c: C.bronze, legs: C.brown, belt: C.timber, hair: '#7a3a1a', beard: '#7a3a1a', hat: 'soft', hatc: C.brown }, { id: 'cs-b2', c: C.dkgreen, legs: C.dkgrey, belt: C.timber, hair: C.ink, skin: S[1] }, { id: 'cs-b3', c: C.blue, legs: C.brown, belt: C.timber, hair: C.straw, hat: 'head', hatc: '#c9b48c' }];
  var KING = { id: 'cs-king', wear: 'robe', c: C.red, c2: C.gold, cloak: C.purple, hat: 'crown', hair: '#7a3a1a', belt: C.gold, tache: '#7a3a1a' };
  function guard(sh) { return { id: 'cs-guard', wear: 'coat', c: C.tin, c2: C.tin, button: C.dkgrey, legs: C.brown, hat: 'norman', holdKey: 'spear', hold: function () { P(ln([0, 130], [0, -250]), { s: C.timber, w: 10 }); P(tear(0, -240, 13, 48), { f: C.iron, w: 5 }); }, holdL: function () { P(cr([[-46, -56], [0, -74], [46, -56], [38, 40], [0, 128], [-38, 40], [-46, -56]]), { f: C.blue, w: 8 }); P(cr([[-34, -34], [-10, -20], [12, -34], [34, -22]]), { s: C.gold, w: 12 }); P(cr([[-28, 32], [-8, 44], [10, 32], [28, 42]]), { s: C.gold, w: 12 }); dot(0, 4, 9, C.gold); } }; }

  // ---- 1. Where will it stand?
  async function spot(ctx) {
    var k = ctx.scene(Object.assign({ key: 'spot', y: 650, maya: [860, 880, .6], theo: [975, 880, .6], far: function () { P(cr([[-720, 652], [-200, 560], [300, 590], [800, 540], [1400, 590], [2320, 560], [2320, 660], [-720, 660]]), { f: '#8fbf6a', s: C.dkgreen, w: 6 }); } }, FIELD));
    var mud = HD.add({ x: 235, y: 720, z: 8, art: A('mud', [-200, -60, 200, 60], function () { P(bumpy(0, 0, 165, 40, .06, 6), { f: '#8a6a4a', s: C.timber, w: 8 }); [[-70, -6], [40, 10], [90, -12]].forEach(function (p) { P(ell(p[0], p[1], 28, 8), { s: '#c9b08a', w: 5 }); }); }) });
    var sand = HD.add({ x: 660, y: 720, z: 8, art: A('sand', [-200, -110, 200, 30], function () { P(cr([[-170, 4], [-90, -56], [0, -82], [90, -58], [170, 4], [-170, 4]]), { f: C.straw, s: C.bronze, w: 8 }); for (var i = 0; i < 12; i++) dot(-90 + i * 17, -14 - (i * 29) % 40, 4, C.bronze); }) });
    var base = HD.add({ x: 1280, y: 720, z: 8, art: A('base', [-270, -190, 270, 40], function () { P(poly([-245, 20], [-245, -34], [245, -34], [245, 20]), { f: C.stone, s: ED, w: 9 }); for (var i = 0; i < 6; i++) P(ln([-200 + i * 80, -32], [-200 + i * 80, 18]), { s: ED, w: 5 }); [[-190, 120], [-96, 58], [150, 90]].forEach(function (c) { P(poly([c[0] - 19, -36], [c[0] - 17, -36 - c[1]], [c[0] - 4, -48 - c[1]], [c[0] + 6, -32 - c[1]], [c[0] + 17, -42 - c[1]], [c[0] + 19, -36]), { f: '#ffffff', s: ED, w: 7 }); }); P(cr([[-150, -36], [-140, -62], [-120, -36]]), { s: C.dkgreen, w: 8 }); }) });
    base.tapBox = [-245, -130, 245, 30]; HD.person(KING, { x: 446, y: 744, sc: .72, z: 20 }).pose({ rh: [104, -330] });
    var model = A('keep-spot', KB, function () { keep({ h: 250 }); }), c = HD.add({ art: model, x: 640, y: 882, z: 46, sx: .4 }); c.tapBox = [-256, -290, 256, 10];
    await ctx.say('king'); ctx.say('spot');
    await HD.drag({ items: [c], labels: ['The castle'], targets: [mud, sand, base], targetLabels: ['The wet mud', 'The sandy heap', 'The old stone base'], showTargets: true, near: 110, accept: function (it, tg) { return tg === base; }, at: function () { return [1280, 690]; },
      onMiss: function (it, tg) { ctx.say('soft'); it.alpha = 0; var y = tg === mud ? 716 : 652, f = HD.add({ art: model, x: tg.x, y: y, z: 9, sx: .55 }), lip = HD.add({ x: tg.x, y: tg === mud ? 738 : 706, z: 9.5, art: tg === mud ? A('lip', [-200, -40, 200, 40], function () { P(cr([[-160, -14], [-80, 0], [0, -8], [80, 2], [160, -14], [110, 26], [-110, 26], [-160, -14]]), { f: '#8a6a4a', s: '#8a6a4a', w: 6 }); }) : A('lips', [-200, -60, 200, 40], function () { P(cr([[-168, 12], [-90, -30], [0, -40], [90, -30], [168, 12], [-168, 12]]), { f: C.straw, s: C.straw, w: 6 }); }) }); HD.sound('splash'); HD.move(f, { sy: .2, y: y + 14, rot: tg === mud ? .07 : -.12 }, 1100, 'in'); if (tg === mud) HD.puff('drop', tg.x, 700, { n: 10, up: 160, push: 260, fall: 500, life: 700 }); else HD.puff('dust', tg.x, 660, { n: 10, spread: 200 }); k.theo.pose({ mouth: 'oh' });
        HD.wait(1800).then(function () { return HD.move(f, { alpha: 0 }, 250); }).then(function () { HD.remove([f, lip]); it.alpha = 1; if (!it.held) HD.pop(it); k.theo.pose({ mouth: 'smile' }); }); },
      onDrop: function (it) { it.z = 9; HD.sound('crash'); HD.shake(9); HD.puff('dust', 1280, 690, { n: 12, spread: 420 }); return HD.move(it, { sx: .95, sy: .95 }, 420, 'bounce'); } });
    k.maya.cheer(); k.theo.cheer(); await ctx.say('firm'); await HD.next();
  }

  // ---- 2. Rome's leftovers
  async function bricks(ctx) {
    var X = 1090, k = ctx.scene(Object.assign({ key: 'bricks', y: 690, maya: [620, 866, .66], theo: [765, 866, .66] }, FIELD));
    HD.add({ x: X, y: 700, z: 6, art: A('wall', [-360, -480, 360, 16], function () {
      P(poly([-330, 0], [-330, -430], [330, -430], [330, 0]), { f: ST, s: ED, w: 10 }); for (var y = 0; y < 7; y++) for (var x = 0; x < 6; x++) P(ell(-275 + x * 108 + (y % 2) * 24, -34 - y * 60, 38, 20), { f: y % 3 === 1 ? '#c4b189' : C.stone, s: ED, w: 5 });
      [[-180, -330], [150, -90]].forEach(function (p) { P(poly([p[0] - 90, p[1] - 25], [p[0] + 90, p[1] - 25], [p[0] + 90, p[1] + 25], [p[0] - 90, p[1] + 25]), { f: '#4a3a30', s: C.ink, w: 7 }); }); [[140, -300], [-170, -130]].forEach(function (p) { P(poly([p[0] - 66, p[1] - 60], [p[0] + 62, p[1] - 62], [p[0] + 66, p[1] + 60], [p[0] - 62, p[1] + 60]), { f: '#4a3a30', s: C.ink, w: 7 }); }); }) });
    HD.add({ x: X, y: 700, z: 5, art: A('scaffold', [-420, -560, 420, 16], function () { [-380, 380].forEach(function (x) { P(ln([x, 0], [x, -540]), { s: C.timber, w: 17 }); }); P(ln([-400, -470], [400, -470]), { s: C.timber, w: 17 }); }) });
    var gaps = [[-180, 370, 1], [150, 610, 1], [140, 400, 0], [-170, 570, 0]].map(function (g) { return HD.add({ x: X + g[0] - (g[2] ? 90 : 64), y: g[1] - (g[2] ? 25 : 60), w: g[2] ? 180 : 128, h: g[2] ? 50 : 120, z: 7, flat: !!g[2] }); });
    var mound = HD.add({ x: 310, y: 740, z: 12, art: A('mound', [-250, -200, 250, 30], function () { P(cr([[-225, 8], [-130, -100], [0, -165], [130, -104], [225, 8], [-225, 8]]), { f: C.soil, s: C.timber, w: 9 }); [[-110, -50], [30, -110], [100, -40], [-20, -40]].forEach(function (p) { P(ln([p[0], p[1]], [p[0] - 9, p[1] - 28]), { s: C.dkgreen, w: 8 }); P(ln([p[0], p[1]], [p[0] + 12, p[1] - 24]), { s: C.green, w: 8 }); }); P(poly([-60, -84], [-4, -92], [-2, -72], [-56, -64]), { f: TILE, s: '#7a3018', w: 6 }); }) });
    var bA = A('brick', [-92, -28, 92, 28], brick), sA = A('block', [-70, -66, 70, 66], block), its = [[170, 640, 1], [410, 790, 1], [390, 660, 0], [165, 770, 0]].map(function (p) { return HD.add({ art: p[2] ? bA : sA, x: 310, y: 720, tx: p[0], ty: p[1], z: 11, flat: !!p[2], alpha: 0 }); });
    ctx.say('ruins');
    await HD.rub({ x: 90, y: 570, w: 440, h: 200, need: 1900, label: 'Rub the earth away', onMove: function (u) { mound.sy = 1 - u * .85; mound.alpha = 1 - u * u; if (Math.random() < .3) { HD.puff('dust', 200 + Math.random() * 220, 690, { n: 1, up: 150, wind: -60 }); HD.sound('scribble'); } } });
    HD.remove(mound); its.forEach(function (a) { a.alpha = 1; a.z = 30; HD.move(a, { x: a.tx, y: a.ty }, 420, 'bounce'); }); HD.sound('magic'); ctx.good(310, 690); await HD.wait(430); ctx.say('reuse');
    await HD.drag({ items: its, labels: ['A thin Roman brick', 'A thin Roman brick', 'A big stone', 'A big stone'], targets: gaps, targetLabels: ['A thin gap', 'A thin gap', 'A big gap', 'A big gap'], once: true, near: 90, accept: function (it, g) { return it.flat === g.flat; },
      onMiss: function () { ctx.say('shape'); }, onDrop: function (it, g) { it.z = 9; HD.sound('clunk'); HD.puff('dust', it.x, it.y, { n: 5 }); } });
    k.maya.cheer(); k.theo.cheer(); await ctx.say('thrifty'); await HD.next();
  }

  // ---- 3. Many hands on the rope
  async function lift(ctx) {
    var CX = 1030, Y = 700, RX = 440, k = ctx.scene(Object.assign({ key: 'lift', y: 690, maya: [335, 800, .7, 24], theo: [250, 806, .7, 25] }, FIELD)), H = [110, 190, 270], arts = H.map(function (h, i) { return A('grow' + i, KB, function () { keep({ h: h }); }); });
    var c = HD.add({ art: arts[0], x: CX, y: Y, z: 6, sx: 1.35 }), bk = HD.add({ x: 640, y: Y + 6, z: 16, art: A('basket', [-60, -120, 60, 20], function () { basket(true); }) }), top = 190;
    HD.add({ x: 0, y: 0, z: 5, art: A('crane', [380, 90, 720, 720], function () { P(ln([540, 706], [540, 130]), { s: C.timber, w: 24 }); P(ln([410, 140], [680, 140]), { s: C.timber, w: 20 }); P(ln([540, 260], [640, 146]), { s: C.timber, w: 14 }); P(ln([540, 260], [440, 146]), { s: C.timber, w: 14 }); [RX, 640].forEach(function (x) { HD.wheel(x, 166, 22, C.bronze); }); }) });
    HD.add({ z: 15, paint: function (g) { g.strokeStyle = '#8a6a3a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(640, bk.y - 100); g.lineTo(640, 166); g.moveTo(RX, 166); g.lineTo(RX, 690); g.stroke(); } });
    var men = MEN.map(function (m, i) { return HD.person(m, { x: 760 + i * 170, y: 838, sc: .78, z: 30 }); }), crew = [k.maya, k.theo]; crew.forEach(function (p) { p.face(1).pose({ rh: [130, -240], lh: [90, -200] }); }); men.forEach(function (m) { m.ringR = 110; });
    function pull(need, h) { return HD.rub({ x: RX - 90, y: 330, w: 180, h: 420, axis: 'y', need: need, label: 'Pull the rope', onMove: function (u, dx, dy) { bk.y = Y + 6 - h * u; var d = Math.sin(u * 40) > 0; crew.forEach(function (p) { p.pose({ rh: [130, d ? -280 : -200], lh: [90, d ? -240 : -160] }); }); if (Math.random() < .08) HD.sound('pump'); } }); }
    ctx.say('pull'); await pull(700, 60); HD.sound('chuff'); k.maya.pose({ mouth: 'oh' }); k.theo.pose({ mouth: 'oh' }); await HD.move(bk, { y: Y + 6 }, 260, 'in'); HD.sound('clunk'); HD.shake(6); ctx.say('heavy');
    var left = men.slice(), spots = [[175, 812], [110, 826], [520, 806]];
    while (left.length) { var m = await HD.tap(left, left.map(function () { return 'Ask this builder to help'; })); var s = spots[3 - left.length]; left = left.filter(function (z) { return z !== m; }); HD.sound('ding'); m.pose({ mouth: 'grin' }); var go = m.walk(s[0], 620, s[1]); (function (m, s) { go.then(function () { m.face(s[0] > RX ? -1 : 1).pose({ rh: [130, -270], lh: [90, -230] }); }); })(m, s); crew.push(m); m.z = 22; await (left.length ? HD.wait(150) : go); }
    ctx.say('together');
    for (var n = 1; n < 3; n++) {
      await pull(1000, Y - 130 - top); HD.sound('ding'); await HD.move(bk, { x: 760, rot: .6 }, 260); HD.sound('crash'); HD.shake(7); HD.puff('dust', CX, 470 - n * 60, { n: 14, spread: 500, up: 140 }); c.art = arts[n]; c.sy = 1.18; await HD.move(c, { sy: 1.35 }, 320, 'bounce'); await HD.move(bk, { x: 640, y: Y + 6, rot: 0 }, 420);
    }
    HD.cheer(CX, 240); crew.forEach(function (p) { p.cheer(); }); await ctx.say('biggest'); await HD.next();
  }

  // ---- 4. Up the great stair, and a look from the top
  async function stair(ctx) {
    var F = [[480, 786], [1120, 640], [480, 500], [1120, 360], [640, 250]], k = ctx.scene({ key: 'stair', sky: '#8d7f66', ground: '#5f5444', groundLine: C.timber, y: 800, far: function () {
      for (var y = 0; y < 16; y++) for (var x = 0; x < 22; x++) P(ell(-660 + x * 136 + (y % 2) * 60, -420 + y * 78, 52, 27), { s: '#75684f', w: 5 });
      P(poly([400, 806], [400, 100], [1200, 100], [1200, 806]), { f: '#b9a888', s: C.timber, w: 12 }); flight(1); flight(3);
      P(poly([772, 100], [828, 100], [828, 806], [772, 806]), { f: C.stone, s: ED, w: 8 }); flight(0); flight(2); [[440, 640], [1160, 510], [1160, 230], [440, 350]].forEach(function (w) { P(poly([w[0] - 9, w[1] - 38], [w[0] + 9, w[1] - 38], [w[0] + 9, w[1] + 26], [w[0] - 9, w[1] + 26]), { f: C.sky, s: ED, w: 6 }); }); } });
    function flight(i) { // stairs in front of the middle post are light, the ones behind it are in shadow
      var a = F[i], b = F[i + 1], n = 9, up = []; for (var j = 0; j < n; j++) { var p = mix(a, b, j / n), q = mix(a, b, (j + 1) / n); up.push([p[0], q[1]], [q[0], q[1]]); }
      P(poly.apply(null, up.concat([[b[0], b[1] + 44], [a[0], a[1] + 20]])), { f: i % 2 ? '#a08c68' : '#ead9b2', s: ED, w: 7 }); }
    var m = HD.maya({ x: 540, y: 790, sc: .5, z: 45 }), t = HD.theo({ x: 460, y: 800, sc: .5, z: 44 }), line = F.slice(0, 4).map(function (p) { return [p[0], p[1] - 50]; }), trail = [], c = 0;
    m.hold(function () { P(cr([[-16, -56], [0, -74], [16, -56]]), { w: 6 }); P(poly([-22, -56], [22, -56], [22, 4], [-22, 4]), { f: '#fff3b0', s: C.timber, w: 8 }); P(tear(0, -8, 8, 28), { f: C.orange, s: C.yellow, w: 4 }); }, 'lantern'); m.pose({ rh: [84, -200] });
    HD.add({ z: 43, paint: function (g, t) { var r = 190 + (HD.calm ? 0 : Math.sin(t / 120) * 8), q = g.createRadialGradient(m.x + 40, m.y - 110, 10, m.x + 40, m.y - 110, r); q.addColorStop(0, 'rgba(255,225,120,.55)'); q.addColorStop(1, 'rgba(255,225,120,0)'); g.fillStyle = q; g.fillRect(m.x - 220, m.y - 370, 520, 520); } });
    ctx.say('stair');
    await HD.trace(line, { label: 'Climb the stairs', ink: false, near: 100, z: 46, onMove: function (u, p) { var dx = p[0] - m.x; if (Math.abs(dx) > 1) m.face(dx); m.x = p[0]; m.y = p[1] + 56; trail.push([m.x, m.y]); var b = trail[Math.max(0, trail.length - 6)]; if (Math.abs(b[0] - t.x) > 1) t.face(b[0] - t.x); t.x = b[0]; t.y = b[1]; if (++c % 3 === 0) HD.sound('step'); m.step = t.step = c % 4; } });
    m.step = t.step = 0; await Promise.all([m.walk(700, 900, 270), t.walk(800, 900, 286)]); HD.sound('whoosh'); await HD.wait(250);
    // the roof: what can you see?
    k = ctx.scene(Object.assign({ key: 'roof', y: 560, maya: [620, 850, .8, 45], theo: [860, 850, .8, 45], far: function () { P(cr([[-720, 470], [0, 420], [700, 450], [1500, 410], [2320, 460], [2320, 580], [-720, 580]]), { f: '#8fbf6a', s: C.dkgreen, w: 6 }); }, more: function () { P(poly([-720, 740], [2320, 740], [2320, 1400], [-720, 1400]), { f: ST, s: ED, w: 9 }); for (var i = 0; i < 24; i++) P(ell(-640 + i * 128, 800 + (i % 2) * 70, 46, 20), { s: '#b9a57c', w: 5 }); } }, FIELD));
    HD.add({ x: 800, y: 745, z: 14, art: A('rail', [-1520, -110, 1520, 14], function () { P(poly([-1500, 0], [-1500, -46], [1500, -46], [1500, 0]), { f: ST, s: ED, w: 9 }); for (var i = 0; i < 15; i++) P(poly([-1480 + i * 210, -44], [-1480 + i * 210, -96], [-1370 + i * 210, -96], [-1370 + i * 210, -44]), { f: ST, s: ED, w: 8 }); }, { frames: 1 }) });
    var g = HD.person(guard(), { x: 240, y: 850, sc: .8, z: 40 }), hut = HD.add({ x: 700, y: 604, z: 8, art: A('village', [-240, -170, 240, 14], function () { [[-206, -34], [-104, -40], [2, -44], [108, -40], [208, -32], [-150, 0], [-46, -8], [58, -4], [160, 2]].forEach(function (h) { at(h[0], h[1], .62, function () { P(poly([-90, 0], [-90, -72], [90, -72], [90, 0]), { f: '#e3cfa0', s: C.timber, w: 9 }); P(poly([-118, -62], [-60, -170], [60, -170], [118, -62]), { f: C.straw, s: C.bronze, w: 10 }); P(poly([-18, 0], [-18, -50], [18, -50], [18, 0]), { f: C.timber, w: 6 }); }); }); }) });
    var old = HD.add({ x: 1230, y: 604, z: 8, art: A('oldwall', [-270, -190, 270, 14], function () { P(poly([-250, 0], [-250, -86], [-190, -98], [-120, -88], [-70, -94], [-70, 0]), { f: C.stone, s: ED, w: 8 }); P(poly([70, 0], [70, -96], [140, -86], [200, -100], [250, -82], [250, 0]), { f: C.stone, s: ED, w: 8 }); P(poly([-84, 0], [-84, -150], [84, -150], [84, 0]), { f: C.stone, s: ED, w: 8 }); P(cr([[-40, 0], [-40, -66], [0, -104], [40, -66], [40, 0]]), { f: '#8fbf6a', s: TILE, w: 13 }); [-30, -64].forEach(function (y) { P(ln([-242, y], [-90, y]), { s: TILE, w: 9 }); P(ln([90, y], [242, y]), { s: TILE, w: 9 }); }); }) });
    g.ringR = 150; ctx.say('top');
    await ctx.look([
      { a: g, label: 'A Norman guard', say: 'guard', stand: 470, act: function () { HD.sound('clunk'); return HD.jump(g, 24); } },
      { a: hut, label: 'The town', say: 'english', act: function () { for (var i = 0; i < 3; i++) HD.puff('smoke', 610 + i * 90, 500, { n: 1, up: 70, size: .7 }); return HD.wait(500); } },
      { a: old, label: 'An old wall', say: 'oldwall', act: function (a) { HD.puff('star', a.x, 500, { n: 8 }); return HD.wobble(a); } }
    ], { kids: k, min: 3 });
  }

  // ---- 5. The same castle, new jobs
  async function jobs(ctx) {
    var X = 800, Y = 690, k = ctx.scene(Object.assign({ key: 'jobs', y: 680, maya: [270, 850, .7], theo: [1340, 850, .7] }, FIELD)), tall = A('tall', KB, function () { keep({ h: 330 }); }), prison = A('prison', KB, function () { keep({ h: 330, bars: true }); }), low = A('low', KB, function () { keep({ h: 250, low: true }); }), mus = A('museum', KB, function () { keep({ h: 250, low: true, caps: true, sign: true }); }), open = A('museum-open', KB, function () { keep({ h: 250, low: true, caps: true, sign: true, open: true }); });
    var c = HD.add({ art: tall, x: X, y: Y, z: 8, sx: 1.3 }), yr = 1076, sun = HD.add({ art: HD.pics.sun, x: 200, y: 250, z: 2, sx: .7 }), shade = HD.add({ z: 60, alpha: 0, paint: function (g) { g.fillStyle = '#1c2350'; g.fillRect(-1200, -1200, 4000, 3600); } });
    HD.add({ x: 1360, y: 210, z: 30, paint: function (g) { g.font = '400 88px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = '#fff'; g.strokeText(Math.round(yr), 0, 0); g.fillStyle = C.red; g.fillText(Math.round(yr), 0, 0); } });
    function wind(to, art) { var from = yr, cut = false, n = 0; return HD.rub({ x: 380, y: 745, w: 840, h: 110, axis: 'x', need: 1100, label: 'Swipe to make the years go by', onMove: function (u) { yr = from + (to - from) * u; var a = (u * 3 + .22) % 1; sun.x = -100 + a * 1800; sun.y = 420 - Math.sin(a * Math.PI) * 280; shade.alpha = .32 * Math.max(0, Math.cos(u * 3 * 6.283 - .3)) * (1 - u); if (++n % 6 === 0) HD.sound('tick'); if (u > .6 && !cut) { cut = true; c.art = art; } } }).then(function () { yr = to; shade.alpha = 0; HD.sound('bell'); return HD.move(sun, { x: 210, y: 250 }, 400); }); }
    var arrows = HD.add({ x: 800, y: 800, z: 11, art: A('swipe', [-330, -50, 330, 50], function () { P(ln([-290, 0], [270, 0]), { s: C.red, w: 14 }); P(ln([236, -32], [290, 0], [236, 32]), { s: C.red, w: 14 }); }), idle: function (a, t) { a.x = 800 + (HD.calm ? 0 : Math.sin(t / 260) * 14); } });
    ctx.say('wind'); await wind(1250, prison); arrows.alpha = 0; k.maya.pose({ mouth: 'flat' }); k.theo.pose({ mouth: 'flat' }); await ctx.say('prison'); k.maya.pose({ mouth: 'smile' }); k.theo.pose({ mouth: 'smile' });
    arrows.alpha = 1; await wind(1694, tall); HD.remove(arrows); ctx.say('sell');
    var tops = [-150, 0, 150].map(function (d) { return HD.add({ x: X + d, y: 256, z: 12, ringR: 74, art: A('top' + d, [-90, -60, 90, 70], function () { P(poly([-74, 52], [-74, -34], [-40, -42], [70, -36], [74, 52]), { f: ST, s: ED, w: 8 }); P(ln([-66, 10], [66, 10]), { s: TILE, w: 9 }); P(ell(-30, -14, 15, 9), { f: '#b9a57c', s: ED, w: 4 }); P(ell(30, 34, 15, 8), { f: '#b9a57c', s: ED, w: 4 }); }) }); }), up = tops.slice(), n = 0;
    while (up.length) { var p = await HD.tap(up, up.map(function () { return 'Knock this piece down'; })); up = up.filter(function (z) { return z !== p; }); HD.sound('crash'); HD.shake(9); HD.puff('dust', p.x, 280, { n: 9, spread: 120 }); HD.move(p, { x: p.x + (p.x < X ? -420 : p.x > X ? 420 : 300), rot: 2.4 }, 700, 'line'); HD.move(p, { y: 800 }, 700, 'in').then(function (q) { HD.puff('dust', q.x, 780, { n: 5 }); HD.sound('clunk'); HD.remove(q); }); if (!up.length) { c.art = low; HD.puff('dust', X, 340, { n: 14, spread: 560 }); } await HD.wait(220); }
    await ctx.say('stopped'); arrows = HD.add(Object.assign({}, arrows, { alpha: 1 })); await wind(1860, mus); HD.remove(arrows); ctx.say('museum');
    var door = HD.add({ x: X - 60, y: Y - 130, w: 120, h: 140, z: 1 }); await HD.tap(door, 'Open the museum door'); HD.sound('clunk'); c.art = open; ctx.good(X, 600); await Promise.all([k.maya.walk(X - 60, 900, 740), k.theo.walk(X + 60, 900, 740)]); k.maya.cheer(); await k.theo.cheer(); await HD.next();
  }

  // ---- 6. Find the clue in the wall
  async function spotit(ctx) {
    var k = ctx.scene({ key: 'close', sky: '#cbb78e', ground: '#a9c66a', groundLine: C.dkgreen, y: 740, maya: [180, 866, .7], theo: [1310, 866, .7], far: function () { for (var y = 0; y < 14; y++) for (var x = 0; x < 20; x++) P(ell(-680 + x * 152 + (y % 2) * 66, -430 + y * 88, 60, 31), { f: '#d3c19a', s: '#a8946a', w: 4 }); } });
    var BR = [3, 9, 14, 21], stone = [0, 1, 2].map(function (n) { return A('st' + n, [-92, -52, 92, 52], function () { P(bumpy(0, 0, 74 - n * 5, 36 - n * 3, .05, 4 + n), { f: ['#c4b189', C.stone, '#b9a57c'][n], s: ED, w: 7 }); P(ln([-24, -8], [2, -12]), { s: ED, w: 4 }); }); }), br = A('brick2', [-92, -28, 92, 28], brick), all = [];
    for (var i = 0; i < 24; i++) all.push(HD.add({ x: 205 + (i % 6) * 232 + (Math.floor(i / 6) % 2) * 60, y: 190 + Math.floor(i / 6) * 132, z: 8, roman: BR.indexOf(i) >= 0, art: BR.indexOf(i) >= 0 ? br : stone[i % 3], rot: (i % 3 - 1) * .04 }));
    var glass = HD.add({ x: 760, y: 800, z: 50, sx: 1.7, art: HD.pics.magnifier }), got = 0; ctx.say('spotit');
    while (got < 3) {
      var left = all.filter(function (a) { return !a.found; }), pick = await HD.tap(left, left.map(function (a) { return a.roman ? 'A thin red one' : 'A round grey one'; }), { ring: false, right: left.filter(function (a) { return a.roman; })[got === 0 ? 1 : 0] });
      if (pick.roman) { pick.found = true; got++; await HD.move(glass, { x: pick.x, y: pick.y }, 260, 'out'); pick.z = 51; HD.move(pick, { sx: 1.3, sy: 1.3 }, 260, 'bounce'); ctx.good(pick.x, pick.y); HD.add({ art: HD.pics.tick, x: pick.x + 96, y: pick.y - 34, z: 52 }); await HD.wait(250); }
      else { ctx.say('justa'); pick.z = 51; await HD.move(glass, { x: pick.x, y: pick.y }, 260, 'out'); await HD.wobble(pick); pick.z = 8; }
    }
    HD.move(glass, { x: 760, y: 800 }, 300); k.maya.cheer(); k.theo.cheer(); HD.cheer(); await ctx.say('spotted'); await HD.next();
  }

  var pictureKeep = function (s, y) { at(0, y, s, function () { keep({ h: 250, low: true }); }); };
  HD.place({
    slug: 'castle',
    L: {
      q: 'This castle has thin red bricks in its walls. Where did they come from?', guess: 'I know! They ordered them online, with next-day delivery!',
      king: 'This is King William. He came from Normandy, in France, and took over England by fighting.', spot: 'Now he wants a huge stone castle. Drag it to the strongest ground.', soft: 'Uh-oh! The ground is too soft. The castle is much too heavy!', firm: 'That’s strong! It’s the stone base of an old Roman temple.',
      ruins: 'There isn’t much good stone near here. But what’s under this earth? Rub it!', reuse: 'Old Roman bricks and stones! Fit them into the new wall.', shape: 'That’s not the right shape for this gap.', thrifty: 'Clever builders! Those bricks were already about a thousand years old.',
      pull: 'Now build it up high! Pull the rope, to lift the stones.', heavy: 'It’s too heavy for two. Who can help?', together: 'Now, all together. Pull!', biggest: 'What a castle! Many people say it’s the biggest castle keep in Europe.',
      stair: 'Inside is a huge round stair, as wide as a car is long. Climb to the top!', top: 'You can see for miles! What can you spot?', guard: 'A Norman guard. His helmet has a metal bar, to keep his nose safe.', english: 'Many English people lost their homes and land. The castle helped the new king keep his power.', oldwall: 'Look, the Romans’ town wall is still standing!',
      wind: 'What happened next? Swipe, to make the years go by.', prison: 'For a long time, the castle was a prison. Some people locked up here had done nothing wrong.', sell: 'Later, a man pulled down the top, to sell the stones. Tap the top!', stopped: 'Then he stopped. So the castle is shorter now.', museum: 'And then it became a museum. Open the door!',
      spotit: 'Here’s the castle wall today. Can you find three Roman bricks?', justa: 'That’s a stone. Look for something thin and red.', spotted: 'You found them! Roman bricks, in a Norman castle.',
      clue: 'How do we know who built the castle? Which could be real clues?', c1: 'The castle walls, with Roman bricks in them.', c2: 'A big yellow digger that dug the ground.', c2no: 'There were no diggers then! People dug with spades.', c3: 'The Roman temple’s stone base, still hiding under the castle.', c4: 'A very old book. It says the castle was started in about 1076.',
      answer: 'Nobody ordered them online, Theo. The builders used the Romans’ bricks all over again!', end: 'Case solved! Great work, detective.'
    },
    ask: { thing: A('pic', [-300, -240, 300, 240], function () { P(poly([-280, -215], [280, -215], [280, 215], [-280, 215]), { f: '#dff1fb', s: C.brown, w: 14 }); P(poly([-272, 140], [272, 140], [272, 206], [-272, 206]), { f: C.green, s: C.dkgreen, w: 5 }); pictureKeep(.92, 160); }), y: 430, q: 'q', guess: 'guess', guessPic: function () { P(poly([-60, -26], [60, -26], [60, 54], [-60, 54]), { f: '#d9a866', s: C.brown, w: 7 }); P(poly([-60, -26], [-40, -58], [78, -58], [60, -26]), { f: '#e8c48c', s: C.brown, w: 6 }); P(ln([0, -56], [-4, 52]), { s: C.straw, w: 13 }); P(poly([-46, 14], [-14, 14], [-14, 40], [-46, 40]), { f: C.white, w: 4 }); } },
    steps: [spot, bricks, lift, stair, jobs, spotit],
    clues: { say: 'clue', cards: [
      { label: 'The castle walls', say: 'c1', real: true, pic: function () { for (var y = 0; y < 4; y++) for (var x = 0; x < 3; x++) { if (y % 2 === 0) P(ell(-98 + x * 98, -92 + y * 62, 42, 25), { f: C.stone, s: ED, w: 6 }); else at(-88 + x * 88, -92 + y * 62, .5, brick); } } },
      { label: 'A yellow digger', say: 'c2', real: false, why: 'c2no', pic: function () { P(ln([20, -20], [84, -104], [128, -30]), { s: C.ink, w: 26 }); P(ln([20, -20], [84, -104], [128, -30]), { s: C.yellow, w: 15 }); P(cr([[104, -34], [150, -30], [140, 14], [104, 10]]) + 'Z', { f: C.dkgrey, w: 7 }); P(poly([-120, 30], [-120, -24], [-90, -24], [-90, -92], [-10, -92], [6, -24], [40, -24], [40, 30]), { f: C.yellow, w: 9 }); P(poly([-74, -76], [-22, -76], [-12, -28], [-74, -28]), { f: C.sky, w: 6 }); P(cr([[-120, 44], [-132, 66], [-116, 90], [36, 90], [52, 66], [40, 44]]) + 'Z', { f: C.dkgrey, w: 9 }); [-92, -40, 14].forEach(function (x) { dot(x, 67, 13, '#ffffff'); }); } },
      { label: 'The stone base', say: 'c3', real: true, pic: function () { pictureKeep(.44, 20); P(poly([-130, 26], [130, 26], [130, 112], [-130, 112]), { f: C.stone, s: ED, w: 8 }); for (var i = 0; i < 4; i++) P(ln([-78 + i * 52, 30], [-78 + i * 52, 108]), { s: ED, w: 6 }); P(ln([-128, 70], [128, 70]), { s: ED, w: 6 }); } },
      { label: 'A very old book', say: 'c4', real: true, pic: function () { HD.draw.book(132, 176); P(poly([-112, -62], [-74, -62], [-74, -24], [-112, -24]), { f: C.red, s: C.gold, w: 6 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
