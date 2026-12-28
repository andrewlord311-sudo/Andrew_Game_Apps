/* Titanic, 1912. Facts: channel/projects/history-world/research/facts/titanic.md
   What the child does: loads the ship, finds how much of an iceberg hides under the sea, tests slow and fast with a toy ship, taps out the call for help,
   finds the lifeboats run out, guides the rescue ship in, then makes ships safer. The point: cause and result. Told gently: nobody is shown in the water. */
(function () {
  var A = HD.art, HULL = '#33363d', WHITE = '#fbfaf5', BUFF = '#e0a94f';
  // Titanic from the side, front to the right. The sea comes up to y = 75.
  function titanic(o) {
    o = o || {}; var glass = o.lit ? C.yellow : '#cfe6ee', i;
    [[-392, -46], [392, -52]].forEach(function (m) { P(ln([m[0], m[1]], [m[0] - 9, -318]), { s: C.timber, w: 9 }); }); [[-401, -316, -286, -240], [383, -316, 266, -238]].forEach(function (r) { P(ln([r[0], r[1]], [r[2], r[3]]), { s: C.grey, w: 3 }); }); P(ln([-398, -312], [380, -312]), { s: C.grey, w: 3 });
    [-215, -80, 55, 190].forEach(function (x) { P(poly([x - 27, -122], [x - 41, -262], [x + 13, -262], [x + 27, -122]), { f: BUFF, w: 7 }); P(poly([x - 38, -232], [x - 41, -264], [x + 13, -264], [x + 16, -232]), { f: C.ink, w: 6 }); });
    P(poly([-300, -128], [262, -128], [280, -94], [-316, -94]), { f: WHITE, w: 7 }); P(poly([-372, -96], [318, -96], [338, -46], [-392, -46]), { f: WHITE, w: 7 });
    for (i = 0; i < 21; i++) P(poly([-352 + i * 33, -82], [-336 + i * 33, -82], [-336 + i * 33, -62], [-352 + i * 33, -62]), { f: glass, w: 3 }); for (i = 0; i < 8; i++) { var bx = -262 + i * 68; P(cr([[bx - 22, -132], [bx - 14, -114], [bx + 14, -114], [bx + 22, -132], [bx - 22, -132]]), { f: WHITE, s: C.brown, w: 5 }); }
    P(cr([[-462, -46], [-470, -10], [-440, 40], [-428, 78]]), { w: 8 }); P(poly([-466, -50], [478, -58], [452, 78], [-430, 78]), { f: HULL, w: 9 }); P(ln([-458, -36], [470, -44]), { s: BUFF, w: 5 }); P(poly([-430, 76], [452, 76], [444, 104], [-418, 104]), { f: C.red, s: '#8a2a20', w: 7 });
    if (!o.cut) for (var r = 0; r < 2; r++) for (i = 0; i < 24; i++) dot(-420 + i * 36, -8 + r * 38, 6, o.lit ? C.yellow : '#e6eef2');
  }
  var TB = [-500, -340, 500, 120], ship = A('titanic-ship', TB, function () { titanic(); }, { res: 1.2 }), shipLit = A('titanic-lit', TB, function () { titanic({ lit: 1 }); });
  function carpathia() { [-205, -95, 95, 205].forEach(function (x) { P(ln([x, -40], [x, -190]), { s: C.timber, w: 8 }); }); P(poly([-28, -80], [-34, -190], [20, -190], [26, -80]), { f: C.red, w: 7 }); P(poly([-33, -166], [-35, -192], [21, -192], [22, -166]), { f: C.ink, w: 5 }); P(poly([-140, -84], [120, -84], [132, -42], [-150, -42]), { f: WHITE, w: 7 }); for (var i = 0; i < 8; i++) P(poly([-128 + i * 32, -70], [-114 + i * 32, -70], [-114 + i * 32, -54], [-128 + i * 32, -54]), { f: C.yellow, w: 3 }); P(poly([-236, -44], [248, -50], [222, 44], [-212, 44]), { f: HULL, w: 9 }); for (i = 0; i < 11; i++) dot(-190 + i * 38, -8, 6, C.yellow); }
  var carp = A('titanic-carp', [-260, -210, 270, 60], carpathia);
  function berg(tipOnly) {
    var ice = '#dff2fb', edge = '#5b9ec4'; if (!tipOnly) { P(cr([[-150, -8], [-300, 60], [-372, 170], [-318, 300], [-190, 390], [-20, 436], [150, 396], [300, 300], [376, 160], [290, 50], [150, -8], [-150, -8]]), { f: '#bfe3f5', s: edge, w: 9 }); P(ln([-210, 90], [-130, 210], [-190, 310]), { s: edge, w: 5 }); P(ln([90, 60], [160, 190], [80, 330]), { s: edge, w: 5 }); P(ln([-30, 130], [-10, 260]), { s: edge, w: 5 }); }
    P(poly([-168, 6], [-128, -84], [-74, -100], [-18, -184], [48, -118], [92, -132], [170, 6]), { f: ice, s: edge, w: 9 }); P(ln([-18, -180], [-34, -84], [-4, 0]), { s: edge, w: 5 }); P(ln([92, -128], [70, -54], [104, 0]), { s: edge, w: 5 });
  }
  var bergTip = A('titanic-tip', [-190, -205, 190, 24], function () { berg(true); }), bergAll = A('titanic-berg', [-400, -205, 400, 460], function () { berg(false); });
  function boat(seats) { P(cr([[-112, -34], [-88, 26], [88, 26], [112, -34], [-112, -34]]), { f: WHITE, s: C.brown, w: 8 }); P(cr([[-102, -10], [0, 2], [102, -10]]), { s: C.brown, w: 4 }); if (seats) [-60, 0, 60].forEach(function (x) { P(ell(x, -34, 19, 7), { f: C.bronze, s: C.brown, w: 4 }); }); }
  var boatArt = A('titanic-boat', [-125, -50, 125, 42], function () { boat(true); });
  var CROWD = [C.blue, C.red, C.dkgreen, C.purple, C.orange, C.slate];
  function pawn(c, s) { P(cr([[-19, 0], [-15, -34], [0, -44], [15, -34], [19, 0], [-19, 0]]), { f: c, w: 5 }); P(ell(0, -56, 14), { f: HD.SKIN[s % 5], w: 5 }); }
  function pawnArt(i) { return A('titanic-pawn' + i % 12, [-28, -78, 28, 8], function () { pawn(CROWD[i % 6], [0, 2, 1, 0, 3, 1, 2, 0, 1, 4, 0, 2][i % 12]); }); }
  var fullBoat = A('titanic-full', [-125, -100, 125, 42], function () { [-66, -34, 0, 34, 66].forEach(function (x, i) { at(x, -12, .9, function () { pawn(CROWD[(i * 2 + 1) % 6], i); }); }); boat(false); P(ln([-50, -8], [-104, 34]), { s: C.timber, w: 7 }); P(ln([50, -8], [104, 34]), { s: C.timber, w: 7 }); });
  function ripples(c, y0) { return function () { for (var i = 0; i < 26; i++) { var x = -600 + (i * 367) % 2800, y = y0 + (i * 83) % 330; P(cr([[x - 40, y], [x - 20, y - 9], [x, y], [x + 20, y - 9], [x + 40, y]]), { s: c, w: 5 }); } }; }
  function hop(a, x, y, ms) { var y0 = a.y, x0 = a.x, u = 0; return new Promise(function (ok) { HD.every(function (dt) { u = Math.min(1, u + dt / (ms || 420)); a.x = x0 + (x - x0) * u; a.y = y0 + (y - y0) * u - Math.sin(u * Math.PI) * 90; if (u >= 1) { HD.sound('step'); ok(); return true; } }); }); }

  // ---- 1. Load the ship
  async function dock(ctx) {
    var k = ctx.scene({ key: 'dock', sky: '#a9dcf7', ground: '#c9c2b4', groundLine: C.dkgrey, y: 640, maya: [140, 850, .64], theo: [270, 858, .64], far: function () { P(poly([-700, 520], [2300, 520], [2300, 660], [-700, 660]), { f: C.sea, s: C.blue, w: 7 }); }, more: function () { for (var i = 0; i < 14; i++) P(ln([-600 + i * 210, 650], [-640 + i * 210, 760]), { s: '#a79f8f', w: 5 }); P(ln([-700, 760], [2300, 764]), { s: '#a79f8f', w: 5 }); [60, 1540].forEach(function (x) { P(poly([x - 18, 672], [x - 22, 632], [x + 22, 632], [x + 18, 672]), { f: C.dkgrey, w: 6 }); }); } });
    HD.add({ art: HD.pics.cloud, x: 330, y: 130, z: 1 }); HD.add({ art: HD.pics.cloud, x: 1300, y: 160, z: 1, sx: .8 });
    var tit = HD.add({ art: ship, x: 790, y: 470, z: 5, sx: 1.4 }), rooms = [
      function () { P(ln([-84, -6], [84, -6]), { s: C.brown, w: 7 }); [[-60, 34], [0, 34], [54, 34], [-30, -34], [40, -34]].forEach(function (q) { P(poly([q[0] - 24, q[1] - 15], [q[0] + 24, q[1] - 15], [q[0] + 24, q[1] + 15], [q[0] - 24, q[1] + 15]), { f: '#ffffff', w: 4, flat: true }); P(ln([q[0] - 22, q[1] - 13], [q[0], q[1] + 3], [q[0] + 22, q[1] - 13]), { w: 3 }); }); },
      function () { at(-34, 4, .9, function () { P(poly([-46, 56], [-46, 0], [46, 0], [46, 56]), { f: C.bronze, s: C.timber, w: 6 }); P(poly([-62, 4], [0, -48], [62, 4]), { f: C.red, s: C.timber, w: 6 }); P(cr([[-18, 56], [-18, 26], [0, 12], [18, 26], [18, 56]]), { f: C.ink, w: 4 }); }); },
      function () { P(poly([-86, 58], [-86, -6], [86, -6], [86, 58]), { f: C.sky, s: C.blue, w: 5 }); [10, 34].forEach(function (y) { P(cr([[-70, y], [-46, y - 8], [-22, y], [2, y - 8], [26, y]]), { s: C.blue, w: 5 }); }); [44, 68].forEach(function (x) { P(ln([x, -40], [x, 34]), { s: C.gold, w: 6 }); }); [-24, -6, 14].forEach(function (y) { P(ln([44, y], [68, y]), { s: C.gold, w: 5 }); }); }
    ].map(function (fn, i) { return HD.add({ x: 480 + i * 290, y: 484, z: 6, ringR: 100, art: A('titanic-room' + i, [-112, -80, 112, 80], function () { P(poly([-98, -66], [98, -66], [98, 66], [-98, 66]), { f: '#fff3cf', s: BUFF, w: 9 }); fn(); }) }); });
    var things = [
      function () { P(cr([[-52, 50], [-66, 0], [-40, -44], [-22, -56], [22, -56], [40, -44], [66, 0], [52, 50], [-52, 50]]), { f: C.straw, s: C.brown, w: 8 }); P(ln([-26, -46], [26, -46]), { s: C.red, w: 9 }); P(poly([-28, -14], [28, -14], [28, 24], [-28, 24]), { f: '#ffffff', w: 5, flat: true }); P(ln([-26, -12], [0, 8], [26, -12]), { w: 4 }); },
      function () { P(cr([[56, -8], [80, -34], [84, -54]]), { s: C.brown, w: 13 }); [-34, -18, 32, 48].forEach(function (x) { P(ln([x, 14], [x, 50]), { s: C.brown, w: 13 }); }); P(cr([[-46, 20], [-44, -18], [50, -20], [60, 16], [-46, 20]]), { f: C.brown, w: 7 }); P(ell(-54, -34, 29, 26), { f: C.brown, w: 7 }); P(ell(-34, -36, 11, 21), { f: C.timber, w: 5 }); P(ell(-76, -26, 14, 11), { f: C.white, w: 4 }); dot(-86, -30, 6); dot(-60, -42, 4.5); P(ln([-50, -8], [-32, -4]), { s: C.red, w: 9 }); },
      function () { P(poly([-34, -58], [-20, -58], [-14, -34], [14, -34], [20, -58], [34, -58], [36, 34], [44, 58], [8, 58], [0, 42], [-8, 58], [-44, 58], [-36, 34]), { f: '#ffffff', w: 7 }); [-14, 8, 30].forEach(function (y) { P(ln([-32, y], [32, y]), { s: C.blue, w: 10 }); }); }
    ].map(function (fn, i) { return HD.add({ x: [730, 1010, 470][i], y: 790, z: 30, art: A('titanic-item' + i, [-100, -76, 100, 70], fn) }); });
    ctx.say('dock').then(function () { if (!busy) ctx.say('load'); }); var busy = false, told = ['post', 'dog', 'pool'];
    await HD.drag({ items: things, labels: ['The bag of post', 'The dog', 'The swimming costume'], targets: rooms, targetLabels: ['The post room', 'The kennel', 'The swimming pool'], near: 90, accept: function (it, r) { return things.indexOf(it) === rooms.indexOf(r); }, at: function (it, r) { return things.indexOf(it) === 1 ? [r.x + 46, r.y + 22] : [r.x, r.y + 6]; }, onMiss: function () { busy = true; ctx.say('room'); },
      onDrop: function (it) { busy = true; var i = things.indexOf(it); HD.move(it, { sx: .62, sy: .62 }, 200); HD.puff('star', it.x, 480, { n: 6 }); if (i === 1) HD.jump(it, 24); ctx.say(told[i]); return HD.wait(1500); } });
    var rope = HD.add({ x: 1120, y: 770, z: 30, art: A('titanic-rope', [-70, -260, 70, 60], function () { P(ln([0, -250], [0, -30]), { s: C.straw, w: 15 }); P(ln([0, -250], [0, -30]), { s: C.bronze, w: 4 }); P(cr([[-40, 34], [-46, -6], [0, -34], [46, -6], [40, 34], [-40, 34]]), { f: C.red, w: 8 }); }), tapBox: [-70, -60, 70, 60] }); HD.pop(rope);
    ctx.say('whistle'); var last = 0;
    await HD.hold({ actor: rope, ring: true, ms: 1500, label: 'Pull the whistle rope', onHold: function (u, down) { rope.y = 770 + (down ? 26 : 0); if (down && HD.now() - last > 650) { last = HD.now(); HD.sound('whistle'); [0, 1, 2].forEach(function (i) { HD.puff('steam', 790 + (55 + 135 - i * 135 - 14) * 1.4, 100, { n: 2, up: 60, z: 4, wind: -60 }); }); } } });
    HD.remove(rope); k.maya.pose({ rh: [80, -330], mouth: 'grin' }); k.theo.pose({ rh: [80, -330], mouth: 'grin' }); HD.every(function () { if (tit.x > 2000) return true; if (Math.random() < .12) HD.puff('smoke', tit.x + (Math.floor(Math.random() * 3) * 135 - 94) * 1.4, 106, { n: 1, up: 60, wind: -150, z: 4 }); });
    [tit].concat(rooms, things).forEach(function (a) { HD.move(a, { x: a.x + 230 }, 5000, 'in'); }); await ctx.say('off'); await ctx.next();
  }

  // ---- 2. How big is an iceberg really?
  async function ice(ctx) {
    var TOP = 400, k = ctx.scene({ key: 'ice', sky: '#c4dbe8', ground: '#4d86bd', groundLine: C.blue, y: TOP, maya: [225, 452, .56, 14], theo: [355, 452, .56, 14] });
    HD.add({ x: 290, y: 410, z: 15, sx: 1.35, art: A('titanic-row', [-125, -50, 125, 42], function () { boat(false); }) }); HD.add({ x: 930, y: TOP, z: 10, art: bergAll });
    [[430, 700, 1], [1390, 640, -1]].forEach(function (f, i) { HD.add({ x: f[0], y: f[1], z: 11, sx: f[2], sy: 1, idle: function (a, t) { a.x = f[0] + Math.sin(t / 1600 + i) * 40; }, art: A('titanic-fish', [-60, -34, 60, 34], function () { P(poly([-26, 0], [-52, -22], [-50, 22]), { f: C.orange, w: 5 }); P(ell(4, 0, 34, 19), { f: C.orange, w: 6 }); dot(20, -5, 4); }) }); });
    var deep = HD.add({ x: 0, y: TOP, z: 12, art: A('titanic-deep', [-700, 0, 2300, 1000], function () { P(poly([-720, 4], [2320, 4], [2320, 1020], [-720, 1020]), { f: '#2f63a3', s: '#2f63a3', w: 6 }); }, { frames: 1 }) });
    HD.add({ z: 16, paint: function (g, t) { g.fillStyle = 'rgba(47,125,225,.2)'; g.fillRect(-900, TOP, 3400, 1200); g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round'; for (var i = 0; i < 12; i++) { var x = -300 + i * 190 + Math.sin(t / 900 + i) * 14; g.beginPath(); g.moveTo(x, TOP + 6); g.quadraticCurveTo(x + 30, TOP - 6, x + 60, TOP + 6); g.stroke(); } } });
    await ctx.say('warn'); ctx.say('under'); k.theo.pose({ rh: [96, -250] });
    await HD.trace([[930, 410], [930, 850]], { label: 'Slide down under the water', ink: false, onMove: function (u) { deep.y = TOP + u * 480; if (Math.random() < .3) HD.puff('steam', 930 + (Math.random() - .5) * 500, deep.y, { n: 1, up: 90, size: .3, life: 900, z: 13 }); } });
    HD.move(deep, { y: 1000 }, 500); ctx.good(930, 620); k.maya.pose({ mouth: 'wow', rh: [90, -230] }); k.theo.pose({ mouth: 'wow' }); await ctx.say('big'); await ctx.next();
  }

  // ---- 3. Slow or fast? A test with a toy ship, then the real night
  async function speed(ctx) {
    var k = ctx.scene({ key: 'pond', sky: C.wall, ground: C.floor, groundLine: C.brown, y: 250, maya: [600, 284, .56, 5], theo: [1000, 284, .56, 5], more: function () { [420, 620, 820].forEach(function (y) { P(ln([-700, y], [2300, y + 4]), { s: C.brown, w: 5 }); }); P(ell(800, 500, 705, 232), { f: C.tin, w: 10 }); P(ell(800, 494, 660, 198), { f: '#2f4a86', s: C.navy, w: 8 }); [[500, 400], [1010, 610], [380, 560], [760, 640], [1240, 430]].forEach(function (q) { P(cr([[q[0] - 34, q[1]], [q[0], q[1] - 10], [q[0] + 34, q[1]]]), { s: C.sea, w: 5 }); }); } });
    var X0 = 300, Y0 = 520, toy = HD.add({ art: ship, x: X0, y: Y0, z: 20, sx: .27 }), rock = HD.add({ art: bergTip, x: 1090, y: 545, z: 18, sx: .72, alpha: 0 });
    function card(i, x) { return HD.add({ x: x, y: 806, z: 30, art: A('titanic-speed' + i, [-125, -78, 125, 78], function () { HD.draw.paperCard(224, 132, i ? '#ffe3d6' : '#e2f3dc');
      if (!i) { [-38, 30].forEach(function (q) { P(ln([q, 22], [q - 4, 46]), { s: C.dkgreen, w: 14 }); }); P(ell(74, 6, 20, 16), { f: C.green, w: 6 }); dot(80, 2, 4); P(cr([[-68, 24], [-54, -24], [-4, -46], [44, -22], [58, 24], [-68, 24]]), { f: C.brown, w: 7 }); P(ln([-30, 18], [-14, -34]), { s: C.straw, w: 5 }); P(ln([24, 18], [12, -34]), { s: C.straw, w: 5 }); }
      else { P(cr([[-60, 20], [-92, 38]]), { s: C.bronze, w: 13 }); P(cr([[40, 20], [84, 36]]), { s: C.bronze, w: 13 }); P(cr([[-72, 16], [-40, -22], [26, -16], [46, 14], [-10, 32], [-72, 16]]), { f: C.bronze, w: 7 }); P(ell(62, -12, 23, 18), { f: C.bronze, w: 6 }); P(cr([[52, -26], [18, -56], [10, -48], [42, -18]]), { f: C.bronze, w: 5 }); dot(70, -16, 4); P(ell(-76, 4, 11), { f: C.white, w: 4 }); [-24, 0].forEach(function (y) { P(ln([-106, y], [-88, y]), { s: C.dkgrey, w: 5 }); }); } }) }); }
    var cards = [card(0, 440), card(1, 720)], wheel = A('titanic-wheel', [-95, -95, 95, 95], function () { for (var i = 0; i < 8; i++) { var a = i * .7854; P(ln([0, 0], [Math.cos(a) * 82, Math.sin(a) * 82]), { s: C.timber, w: 13 }); } P(ell(0, 0, 56), { s: C.timber, w: 21 }); P(ell(0, 0, 56), { s: C.brown, w: 12 }); dot(0, 0, 14, C.gold); });
    ctx.say('toy').then(function () { if (cards.length === 2 && !picked) ctx.say('which'); }); var picked = false;
    while (cards.length) {
      var c = await HD.tap(cards, cards.map(function (q) { return q.x === 440 ? 'Slow, like a tortoise' : 'Fast, like a hare'; })), fast = c.x !== 440; picked = true; cards = cards.filter(function (q) { return q !== c; }); [c].concat(cards).forEach(function (q) { q.alpha = q === c ? 1 : .25; });
      HD.sound('chuff'); await HD.move(toy, { x: 740 }, fast ? 750 : 2600, 'line'); HD.move(rock, { alpha: 1 }, 250); k.maya.pose({ mouth: 'oh' });
      var w = HD.add({ x: 1080, y: 800, z: 30, art: wheel }); HD.pop(w); ctx.say('turn'); await HD.tap(w, 'Turn the ship’s wheel'); HD.move(w, { rot: -3 }, 700); HD.sound('clunk');
      if (!fast) { await HD.move(toy, { x: 850, y: 440, rot: -.14 }, 900, 'line'); await HD.move(toy, { x: 1070, y: 356, rot: -.05 }, 1100, 'line'); await HD.move(toy, { x: 1300, y: 420, rot: .06 }, 1000, 'line'); ctx.good(1290, 380); k.maya.pose({ mouth: 'grin' }); await ctx.say('slow'); }
      else { await HD.move(toy, { x: 958, y: 505, rot: -.07 }, 330, 'line'); HD.sound('clunk'); HD.wobble(rock); HD.puff('drop', 1010, 500, { n: 7 }); await HD.move(toy, { x: 910, y: 512, rot: .03 }, 400, 'out'); k.maya.pose({ mouth: 'oh' }); await ctx.say('fast'); }
      HD.remove(w); if (cards.length) { await Promise.all([HD.move(toy, { x: X0, y: Y0, rot: 0 }, 500), HD.move(rock, { alpha: 0 }, 300)]); c.alpha = .25; cards[0].alpha = 1; k.maya.pose({ mouth: 'smile' }); ctx.say('other'); }
    }
    await ctx.say('room2'); await ctx.next();
    // The real night: very dark, very calm. No bright moon.
    ctx.scene({ key: 'night', sky: '#1d2747', ground: '#16305a', groundLine: '#2a4a80', y: 560, more: ripples('#2a4a80', 610) });
    var real = HD.add({ art: shipLit, x: 330, y: 540, z: 12, sx: .56 }), b = HD.add({ art: bergTip, x: 1160, y: 590, z: 11, sx: 1.05, alpha: .05 }), dark = HD.add({ x: 960, y: 370, w: 400, h: 260, z: 1 });
    ctx.say('night'); await HD.hold({ actor: dark, ring: true, ms: 1700, label: 'Look hard into the dark', onHold: function (u) { b.alpha = .05 + u * .6; } });
    HD.sound('bell'); ctx.say('real'); await HD.move(real, { x: 905, y: 548 }, 3800, 'line'); HD.sound('clunk'); HD.shake(4); await HD.move(real, { x: 945, rot: .012 }, 500, 'out'); await HD.wait(1800); await ctx.say('hit'); await ctx.next();
  }

  // ---- 4. The call for help: short, long, short
  async function radio(ctx) {
    var k = ctx.scene({ key: 'radio', sky: '#8a6f4d', ground: '#6b4a2e', groundLine: C.timber, y: 640, maya: [1240, 640, .68, 8], theo: [1390, 640, .68, 8], far: function () { for (var i = 0; i < 12; i++) P(ln([-650 + i * 260, -480], [-650 + i * 260, 640]), { s: '#6d5638', w: 6 }); P(ell(215, 185, 72), { f: '#1d2747', s: C.gold, w: 15 }); P(poly([90, 300], [330, 300], [330, 560], [90, 560]), { f: C.timber, w: 8 }); [150, 270].forEach(function (x) { P(ell(x, 370, 32), { f: C.cream, s: C.gold, w: 7 }); P(ln([x, 370], [x + 14, 350]), { s: C.red, w: 5 }); }); [470, 510].forEach(function (y) { for (var q = 0; q < 5; q++) P(ell(130 + q * 40, y, 13), { f: C.copper, w: 4 }); }); }, more: function () { P(poly([-700, 590], [2300, 590], [2300, 1420], [-700, 1420]), { f: C.brown, s: C.timber, w: 10 }); P(ln([-700, 640], [2300, 640]), { s: C.timber, w: 7 }); } });
    [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'flat' }); });
    var desk = HD.add({ x: 0, y: 0, z: 9, art: A('titanic-desk', [-700, 575, 2300, 1400], function () { P(poly([-720, 590], [2320, 590], [2320, 1420], [-720, 1420]), { f: C.brown, s: C.timber, w: 10 }); P(ln([-700, 646], [2300, 646]), { s: C.timber, w: 7 }); }, { frames: 1 }) }); [k.maya, k.theo].forEach(function (p) { p.z = 8; });
    HD.person({ id: 'sparks', wear: 'suit', c: C.navy, legs: C.ink, hair: C.brown, scarf: C.white }, { x: 480, y: 740, sc: .9, z: 7 }).pose({ rh: [150, -170], mouth: 'flat' });
    var slots = [0, 0, 0, 1, 1, 1, 0, 0, 0], sx = 545, marks = slots.map(function (l, i) { var w = l ? 96 : 34, a = HD.add({ x: sx + w / 2, y: 205, z: 20, on1: false }); sx += w + 26; a.paint = function (g) { g.lineCap = 'round'; g.lineWidth = 40; g.strokeStyle = '#2b2b2b'; var d = l ? 34 : .1; g.beginPath(); g.moveTo(-d, 0); g.lineTo(d, 0); g.stroke(); g.lineWidth = 27; g.strokeStyle = a.lit ? '#f7d117' : '#d9cdb8'; g.beginPath(); g.moveTo(-d, 0); g.lineTo(d, 0); g.stroke(); }; return a; });
    HD.add({ x: 895, y: 205, z: 19, art: A('titanic-strip', [-400, -62, 400, 62], function () { P(poly([-372, -48], [372, -48], [372, 48], [-372, 48]), { f: C.paper, s: C.timber, w: 8, flat: true }); }) });
    var down = 0, base = HD.add({ x: 830, y: 760, z: 21, art: A('titanic-keybase', [-250, -60, 250, 80], function () { P(poly([-230, 0], [230, 0], [236, 60], [-236, 60]), { f: '#f0d9a8', s: C.timber, w: 9 }); P(poly([-150, 0], [-150, -46], [-104, -46], [-104, 0]), { f: C.gold, s: '#9c7a10', w: 7 }); P(poly([120, 0], [120, -16], [176, -16], [176, 0]), { f: C.gold, s: '#9c7a10', w: 6 }); }) });
    var key = HD.add({ x: 704, y: 716, z: 22, tapBox: [90, -120, 340, 90], ringR: 118, art: A('titanic-key', [-90, -110, 340, 40], function () { P(ln([-60, 4], [270, -10]), { s: '#9c7a10', w: 25 }); P(ln([-60, 4], [270, -10]), { s: C.gold, w: 15 }); P(ln([236, -14], [236, -48]), { w: 15 }); P(ell(236, -66, 62, 24), { f: C.ink, s: C.dkgrey, w: 7 }); }), idle: function (a) { a.rot += ((down ? .1 : 0) - a.rot) * .5; } });
    HD.add({ z: 18, paint: function (g, t) { if (!down) return; g.strokeStyle = '#f7d117'; g.lineWidth = 8; for (var i = 0; i < 3; i++) { g.globalAlpha = 1 - ((t / 700 + i / 3) % 1); g.beginPath(); g.arc(940, 640, 90 + ((t / 700 + i / 3) % 1) * 280, -2.4, -.75); g.stroke(); } g.globalAlpha = 1; } });
    ctx.say('radio').then(function () { if (n < 1) ctx.say('dots'); }); var n = 0;
    for (var i = 0; i < 9; i++) {
      if (i === 3) ctx.say('dash'); if (i === 6) ctx.say('dots2');
      if (slots[i]) { var last = 0; await HD.hold({ actor: key, ring: true, ms: 650, label: 'Press and hold', onHold: function (u, d) { down = d ? 1 : 0; if (d && HD.now() - last > 330) { last = HD.now(); HD.sound('ring'); } } }); down = 0; await HD.wait(120); }
      else { await HD.tap(key, 'A short tap'); down = 1; HD.sound('tick'); await HD.wait(140); down = 0; await HD.wait(60); }
      n++; marks[i].lit = true; HD.pop(marks[i], 200);
    }
    HD.sound('ding'); await ctx.say('help');
    HD.pop(HD.add({ x: 865, y: 400, z: 40, sx: .88, art: A('titanic-answer', [-330, -150, 330, 150], function () { P(poly([-310, -130], [310, -130], [310, 130], [-310, 130]), { f: '#24386b', s: C.gold, w: 11 }); at(0, 40, .82, carpathia); P(ln([-300, 78], [300, 78]), { s: C.sea, w: 11 }); }) }), 500); k.maya.pose({ mouth: 'smile' }); k.theo.pose({ mouth: 'smile' }); await ctx.say('carp'); await ctx.next();
  }

  // The counters. 22 figures and 12 seats keep the true proportion: about 2,200 people, 1,178 places.
  function board(ctx, key) {
    var k = ctx.scene({ key: key, sky: '#26315a', ground: '#4a5578', groundLine: '#26315a', y: 700, maya: [110, 850, .66], theo: [1290, 850, .66], far: function () { P(poly([-700, 190], [2300, 190], [2300, 580], [-700, 580]), { f: '#234470', s: '#3a5f96', w: 8 }); ripples('#41669c', 215)(); P(poly([-700, 575], [2300, 575], [2300, 700], [-700, 700]), { f: '#6b4a32', s: C.timber, w: 8 }); [[180, 90], [420, 140], [700, 70], [960, 130], [1230, 80], [1450, 150]].forEach(function (s) { dot(s[0], s[1], 6, '#fff6b8'); }); } });
    k.maya.pose({ mouth: 'flat' }); k.theo.pose({ mouth: 'flat' });
    k.folk = []; for (var i = 0; i < 22; i++) k.folk.push(HD.add({ x: 300 + (i % 11) * 87, y: i < 11 ? 742 : 838, z: i < 11 ? 25 : 26, sx: 1.12, art: pawnArt(i) })); return k;
  }
  var BX = [260, 620, 980, 1340];
  function fill(b, folk) { return Promise.all(folk.map(function (p, i) { return HD.wait(i * 170).then(function () { p.z = b.z - .5; return hop(p, b.x + (i - 1) * 60 * b.sx, b.y - 26); }); })); }

  // ---- 5. Not enough boats. Then the morning, and the rescue
  async function boats(ctx) {
    var k = board(ctx, 'count'), bs = BX.map(function (x) { return HD.add({ x: x, y: 420, z: 30, sx: 1.25, art: boatArt }); }), left = bs.slice(), folk = k.folk.slice();
    ctx.say('boats'); while (left.length) { var b = await HD.tap(left, 'Fill this lifeboat'); left = left.filter(function (q) { return q !== b; }); await fill(b, folk.splice(0, 3)); HD.sound('snap'); }
    k.maya.pose({ mouth: 'oh' }); k.theo.pose({ mouth: 'oh' }); folk.forEach(function (p, i) { HD.wait(i * 90).then(function () { HD.jump(p, 16); }); }); await ctx.say('full'); await ctx.next();
    // Maya and Theo are not here: this part belongs to the people it happened to.
    ctx.scene({ key: 'dawn', sky: '#33436f', ground: '#234470', groundLine: '#3a5f96', y: 470, more: ripples('#41669c', 520) });
    var glow = HD.add({ z: 1, alpha: 0, x: 0, y: 0, art: A('titanic-glow', [-700, -500, 2300, 480], function () { P(poly([-720, -520], [2320, -520], [2320, 474], [-720, 474]), { f: '#f0c3a8', w: 0 }); P(poly([-720, 330], [2320, 330], [2320, 474], [-720, 474]), { f: '#f7d9a0', w: 0 }); P(ell(1240, 474, 92), { f: C.yellow, s: C.orange, w: 7 }); }, { frames: 1 }) });
    HD.add({ z: 2, x: 0, y: 0, art: A('titanic-sea2', [-700, 460, 2300, 1400], function () { P(poly([-720, 472], [2320, 472], [2320, 1420], [-720, 1420]), { f: '#2c5486', s: '#3a5f96', w: 7 }); ripples('#4f78b0', 520)(); }, { frames: 1 }) });
    [[1010, 640, .8], [1260, 700, .95], [1090, 800, 1.1], [820, 730, .9]].forEach(function (q, i) { HD.add({ x: q[0], y: q[1], z: 14 + i, sx: q[2], art: fullBoat, idle: function (a, t) { a.y = q[1] + (HD.calm ? 0 : Math.sin(t / 900 + i) * 4); } }); });
    await ctx.say('sad'); var c = HD.add({ art: carp, x: 190, y: 500, z: 10, sx: .5 }); ctx.say('dawn');
    await HD.trace([[190, 500], [330, 560], [450, 530], [580, 580], [700, 585]], { near: 85, z: 9, ink: false, label: 'Guide the Carpathia to the lifeboats', onMove: function (u, p) { c.x = p[0]; c.y = p[1]; c.sx = c.sy = .5 + u * .55; glow.alpha = u; } });
    HD.sound('bell'); await ctx.say('saved'); await ctx.next();
  }

  // ---- 6. Make ships safer
  async function safer(ctx) {
    var k = board(ctx, 'more'), bs = BX.map(function (x) { return HD.add({ x: x, y: 330, z: 30, sx: 1.25, art: boatArt }); }), folk = k.folk.slice(); bs.forEach(function (b) { folk.splice(0, 3).forEach(function (p, i) { p.x = b.x + (i - 1) * 75; p.y = b.y - 26; p.z = 29.5; }); });
    var dash = A('titanic-slot', [-150, -60, 150, 60], function () { P(cr([[-138, -42], [-108, 34], [108, 34], [138, -42], [-138, -42]]), { s: C.white, w: 9 }); }), slots = BX.map(function (x) { return HD.add({ x: x, y: 510, z: 8, art: dash }); }), spare = BX.map(function (x, i) { return HD.add({ x: 470 + i * 220, y: 655, z: 34 + i, sx: .8, art: boatArt }); });
    ctx.say('safer');
    await HD.drag({ items: spare, labels: spare.map(function () { return 'Another lifeboat'; }), targets: slots, targetLabels: slots.map(function () { return 'Put a lifeboat here'; }), once: true, near: 160, at: function (b, s) { return [s.x, s.y]; }, onDrop: function (b, s) { b.sx = b.sy = 1.25; b.z = 40; s.alpha = 0; HD.sound('splash'); return HD.wait(190).then(function () { return fill(b, folk.splice(0, 3)); }); } });
    ctx.good(800, 420); k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); await ctx.say('place');
    // One radio, always on, tells the ship about the ice in time
    k = ctx.scene({ key: 'watch', sky: '#39477a', ground: '#27497e', groundLine: C.blue, y: 300, maya: [120, 850, .62], theo: [560, 850, .62], more: ripples('#3f68a6', 360) });
    HD.add({ art: HD.pics.moon, x: 1260, y: 170, z: 1 }); HD.add({ x: 340, y: 860, z: 20, art: A('titanic-shelf', [-150, -150, 150, 30], function () { P(poly([-130, 0], [-130, -110], [130, -110], [130, 0]), { f: C.brown, s: C.timber, w: 9 }); }) });
    var on = false, set = HD.add({ x: 340, y: 660, z: 21, art: A('titanic-set', [-115, -110, 115, 100], function () { P(poly([-98, 88], [-98, -46], [98, -46], [98, 88]), { f: C.timber, w: 9 }); P(ln([54, -48], [70, -100]), { s: C.tin, w: 7 }); P(ell(-34, 18, 42), { f: C.cream, s: C.gold, w: 7 }); P(ell(50, 40, 21), { f: C.gold, w: 6 }); P(ln([50, 40], [50, 24]), { w: 5 }); }) }); dotOn();
    function dotOn() { HD.add({ x: 390, y: 648, z: 23, paint: function (g, t) { g.fillStyle = on ? (Math.sin(t / 160) > -.3 ? '#5fe06b' : '#2a7f33') : '#5d6168'; g.strokeStyle = '#2b2b2b'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); g.stroke(); } }); }
    HD.add({ z: 12, paint: function (g, t) { if (!on) return; g.strokeStyle = '#f7d117'; g.lineWidth = 7; for (var i = 0; i < 4; i++) { var u = (t / 1900 + i / 4) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(408, 560, 40 + u * 620, -1.5, .1); g.stroke(); } g.globalAlpha = 1; } });
    var boat2 = HD.add({ art: carp, x: 200, y: 405, z: 15, sx: .55 }); HD.add({ art: bergTip, x: 800, y: 480, z: 14, sx: .95 });
    ctx.say('radioon'); await HD.tap(set, 'Turn the radio on'); on = true; HD.sound('ring'); HD.wobble(set);
    var bub = HD.bubble({ x: 200, y: 440, sy: .3 }, function () { at(-22, 38, .5, function () { berg(true); }); TX('!', 72, 34, { size: 96, c: C.red }); }, 0, { key: 'titanic-bub', sc: .62 }); ctx.say('patrol'); await HD.wait(900); HD.remove(bub);
    await HD.trace([[200, 400], [400, 420], [600, 580], [800, 650], [1000, 590], [1180, 450], [1360, 430]], { near: 85, z: 13, ink: '#8fd0fa', width: 9, label: 'Steer safely around the ice', onMove: function (u, p) { boat2.x = p[0]; boat2.y = p[1]; } });
    ctx.good(1360, 380); k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); await ctx.say('because'); await ctx.next();
  }

  var drink = function () { P(poly([-56, -58], [56, -58], [42, 64], [-42, 64]), { f: '#e4f5fd', w: 7 }); P(poly([-50, -20], [50, -20], [40, 58], [-40, 58]), { f: C.orange, s: C.orange, w: 4 }); turn(12, -8, -10, function () { P(poly([-32, -34], [16, -34], [16, 12], [-32, 12]), { f: '#ffffff', s: C.sea, w: 6 }); }); P(ln([22, 34], [44, -84], [74, -92]), { s: C.red, w: 9 }); };
  HD.place({
    slug: 'titanic',
    L: {
      q: 'What’s that, floating in the dark sea?', guess: 'It’s a giant ice cube, for a giant’s drink!',
      dock: 'This is Titanic, in 1912. She is enormous, and brand new!', load: 'Help load the ship. Where does each thing go?', room: 'Not in there! Look for the room that matches.', post: 'Titanic carried the post.', dog: 'There were even kennels for the dogs.', pool: 'Yes, there was a swimming pool on the ship!', whistle: 'Now pull the whistle rope, and hold it!', off: 'Off she goes! Her first journey, from England to America.',
      warn: 'Out at sea, other ships send Titanic a warning: ice!', under: 'This iceberg looks quite small. Slide down, under the water!', big: 'Most of an iceberg is hidden under the sea.',
      toy: 'Let’s test a toy ship. In the dark, we only see the ice when it’s close.', which: 'Slow or fast? You choose!', turn: 'Ice! Turn the wheel!', slow: 'Slow and steady. It turned in time.', fast: 'Bump! It was too fast to turn in time.', other: 'Now try the other one.', room2: 'So a fast ship needs much more room to turn.',
      night: 'That night, the real Titanic was going fast. Hold your finger there, and look into the dark.', real: 'The lookout shouted, but it was too late to turn away.', hit: 'The ice damaged the side of the ship, and water came in.',
      radio: 'The radio room can send taps to other ships. Help to call for help!', dots: 'Three short taps.', dash: 'Now three long ones. Press and hold!', dots2: 'Three more short ones.', help: 'In tapping code, that means: please help us!', carp: 'A ship called Carpathia is on her way.',
      boats: 'Let’s use counters. Tap each boat. Is there room for everyone?', full: 'No! There weren’t enough places. And some of the real boats left half empty.', sad: 'Titanic sank. Many people died, and their families were very sad.', dawn: 'Early next morning, Carpathia came. Guide her to the lifeboats.', saved: 'About seven hundred people were rescued.',
      safer: 'How could ships be safer? Add boats, until everyone has a place!', place: 'A place for every single person.', radioon: 'Keep a radio on, all day and all night. Switch it on!', patrol: 'Ice ahead! Steer safely around it.', because: 'Because of what happened to Titanic, people made ships safer.',
      clue: 'How do we know about Titanic? Which could be real clues from 1912?', c1: 'A toy pig that plays music. It was saved in a lifeboat.', c2: 'A film taken from a helicopter.', c2no: 'It can’t be! There were no helicopters to help ships in 1912.', c3: 'A newspaper. Some of the first news got the story wrong!', c4: 'A whistle. A rescued man gave it to a passenger called Lillian.',
      answer: 'So it isn’t for a drink, Theo. It’s an iceberg, and most of it hides under the water.', end: 'We remember Titanic, and we remember why ships must be safe.'
    },
    ask: { thing: A('titanic-ask', [-240, -200, 240, 200], function () { P(poly([-215, -175], [215, -175], [215, 175], [-215, 175]), { f: '#2a3763', s: C.brown, w: 15 }); at(0, 62, 1.05, function () { berg(true); }); P(poly([-206, 62], [206, 62], [206, 166], [-206, 166]), { f: '#1f447c', s: C.sea, w: 6 }); [[-120, 100], [40, 120], [130, 92]].forEach(function (q) { P(cr([[q[0] - 34, q[1]], [q[0], q[1] - 9], [q[0] + 34, q[1]]]), { s: C.sea, w: 6 }); }); }), sc: 1.3, y: 440, q: 'q', guess: 'guess', guessPic: drink },
    steps: [dock, ice, speed, radio, boats, safer],
    clues: { say: 'clue', cards: [
      { label: 'A musical toy pig', say: 'c1', real: true, pic: function () { [-52, -24, 34, 60].forEach(function (x) { P(ln([x, 40], [x, 82]), { s: C.pink, w: 17 }); }); P(cr([[84, 0], [104, -14], [96, -30], [110, -40]]), { s: C.pink, w: 8 }); P(ell(4, 14, 84, 52), { f: C.pink, w: 8 }); P(poly([-84, -48], [-72, -86], [-48, -56]), { f: C.pink, w: 6 }); P(ell(-74, -16, 44, 40), { f: C.pink, w: 8 }); P(ell(-104, -6, 18, 15), { f: '#f7b8d2', w: 6 }); dot(-109, -6, 3.5); dot(-99, -6, 3.5); dot(-72, -28, 5.5); TX('♪', 104, -80, { size: 66, c: C.blue }); } },
      { label: 'A film from a helicopter', say: 'c2', real: false, why: 'c2no', pic: function () { P(ln([-10, -52], [-10, -82]), { w: 9 }); P(ln([-130, -84], [110, -84]), { s: C.dkgrey, w: 11 }); P(poly([40, -22], [132, -34], [134, -14], [44, 16]), { f: C.red, w: 7 }); P(ell(134, -24, 23), { s: C.dkgrey, w: 6 }); P(cr([[-96, 14], [-78, -40], [-10, -54], [50, -28], [56, 20], [-10, 44], [-96, 14]]), { f: C.red, w: 8 }); P(cr([[-86, 6], [-70, -32], [-24, -42], [-24, 8], [-86, 6]]), { f: C.sky, w: 6 }); P(ln([-74, 74], [48, 74]), { w: 9 }); P(ln([-44, 42], [-50, 72]), { w: 6 }); P(ln([22, 42], [26, 72]), { w: 6 }); at(98, 82, .5, function () { HD.draw.camera(1); }); } },
      { label: 'An old newspaper', say: 'c3', real: true, pic: function () { P(poly([-108, -128], [108, -132], [112, 128], [-112, 126]), { f: '#efe6cf', s: C.brown, w: 7 }); TX('NEWS', 0, -78, { size: 62 }); P(ln([-90, -64], [90, -66]), { w: 5 }); at(-2, 0, .17, function () { titanic(); }); for (var i = 0; i < 4; i++) { P(ln([-88, 42 + i * 21], [-12, 42 + i * 21]), { s: C.dkgrey, w: 6 }); P(ln([12, 42 + i * 21], [88, 42 + i * 21]), { s: C.dkgrey, w: 6 }); } } },
      { label: 'An old whistle', say: 'c4', real: true, pic: function () { P(cr([[70, -26], [120, -70], [90, -118], [10, -112], [-60, -122], [-116, -84]]), { s: C.brown, w: 9 }); P(poly([-110, -34], [6, -34], [6, 12], [-110, 12]), { f: C.tin, w: 8 }); P(ell(40, 14, 56), { f: C.tin, w: 8 }); P(ell(40, 14, 25), { s: C.dkgrey, w: 5 }); P(poly([-40, -36], [-16, -36], [-22, -14]), { f: C.ink, w: 4 }); } }
    ] },
    stick: { say: 'answer', end: 'end', quiet: true }
  });
})();
