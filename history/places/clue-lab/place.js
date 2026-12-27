/* The clue lab. A den game with no ride. Ideas from channel/projects/history-world/research/CURRICULUM.md section 4. The trunk and everything in it is made up.
   What the child does: dusts and opens a mystery trunk, searches an old bear with a real magnifying glass, finds which question each clue answers (and
   which it can't), learns that the shiny coin is old and the dirty lump is new, then sees one story from both sides of a fence.
   The point: how do we know? Look closely, say what a clue can and can't tell us, and listen to more than one person. */
(function () {
  var A = function (k, box, fn, o) { return HD.art('cl-' + k, box, fn, o); };
  function attic(key, o) { return Object.assign({ key: key, sky: '#ecd3a8', y: 640, ground: '#b98552', groundLine: C.timber, far: function () {
    for (var i = 0; i < 9; i++) P(ln([-640 + i * 330, -480], [-640 + i * 330, 640]), { s: '#d3b482', w: 6 }); P(ln([-720, 40], [2320, 40]), { s: C.timber, w: 26 }); [[-60, 300], [1660, 1300]].forEach(function (b) { P(ln([b[0], 640], [b[1], 40]), { s: C.timber, w: 34 }); P(ln([b[0], 640], [b[1], 40]), { s: C.brown, w: 21 }); });
    P(ell(410, 190, 88), { f: C.sky, s: C.timber, w: 16 }); P(ln([410, 104], [410, 276]), { s: C.timber, w: 9 }); P(ln([324, 190], [496, 190]), { s: C.timber, w: 9 });
    [[90, 130, C.straw], [120, 96, '#c98f5d']].forEach(function (b, i) { var y = 640 - i * 130; P(poly([90 - i * 10, y], [90 - i * 10, y - 130 + i * 30], [280 - i * 40, y - 130 + i * 30], [280 - i * 40, y]), { f: b[2], s: C.timber, w: 8 }); P(ln([185 - i * 25, y], [185 - i * 25, y - 130 + i * 30]), { s: C.brown, w: 9 }); });
    P(ln([1450, 640], [1450, 420]), { s: C.timber, w: 13 }); P(poly([1376, 430], [1410, 320], [1490, 320], [1524, 430]), { f: C.pink, s: '#a8486e', w: 8 });
  }, more: function () { for (var i = 0; i < 5; i++) P(ln([-720, 700 + i * 62], [2320, 702 + i * 62]), { s: '#94663a', w: 4 }); } }, o); }
  function table(x, y, w) { return HD.add({ x: x, y: y, z: 10, art: A('table' + w, [-w / 2 - 20, -20, w / 2 + 20, 240], function () { [-1, 1].forEach(function (k) { P(ln([k * (w / 2 - 50), 30], [k * (w / 2 - 40), 215]), { s: C.timber, w: 30 }); }); P(poly([-w / 2, 0], [w / 2, 0], [w / 2, 40], [-w / 2, 40]), { f: C.brown, s: C.timber, w: 9 }); }, { frames: 1 }) }); }
  function tag(t, x, y, c) { return HD.add({ x: x, y: y, z: 62, art: A('tag-' + t, [-220, -80, 220, 34], function () { TX(t, 0, 0, { size: 56, c: c, edge: '#ffffff' }); }, { frames: 1 }) }); }

  // ---- the bear, big enough to search. Feet at (0,0).
  function bearFn() {
    var f = C.bronze, e = '#7a4a1c';
    [-1, 1].forEach(function (k) { P(ell(k * 92, -330 + 4, 40, 40), { f: f, s: e, w: 8 }); P(ell(k * 92, -326, 20, 20), { f: '#e8b878', s: e, w: 4 }); P(ell(k * 118, -160, 34, 66), { f: f, s: e, w: 8 }); });
    P(ell(0, -122, 104, 112), { f: f, s: e, w: 9 }); [-1, 1].forEach(function (k) { P(ell(k * 84, -40, 58, 44), { f: f, s: e, w: 8 }); P(ell(k * 88, -36, 32, 26), { f: '#e8b878', s: e, w: 5 }); });
    P(ell(0, -284, 108, 90), { f: f, s: e, w: 9 }); P(ell(0, -258, 48, 36), { f: '#f0cf9a', s: e, w: 6 }); dot(-40, -304, 11); dot(40, -304, 11); P(ell(0, -276, 15, 10), { f: C.ink, w: 3 }); P(cr([[-20, -250], [0, -238], [20, -250]]), { w: 6 }); P(ln([0, -268], [0, -242]), { w: 5 });
    // worn thin on the tummy: the threads show
    P(bumpy(0, -118, 54, 50, .08, 6), { f: '#f0dcb4', s: '#c99a58', w: 3 }); for (var i = 0; i < 6; i++) { P(ln([-40 + i * 16, -152], [-40 + i * 16, -86]), { s: '#cda66a', w: 2.4 }); P(ln([-44, -150 + i * 13], [44, -150 + i * 13]), { s: '#cda66a', w: 2.4 }); }
    // a patch sewn on his ear
    P(poly([80, -362], [124, -350], [116, -308], [76, -318]), { f: C.blue, s: '#1d4f94', w: 4 }); [[80, -362, 124, -350], [124, -350, 116, -308], [116, -308, 76, -318], [76, -318, 80, -362]].forEach(function (s) { for (var q = 0; q < 4; q++) { var p = mix([s[0], s[1]], [s[2], s[3]], (q + .5) / 4), dx = s[3] - s[1], dy = s[0] - s[2], L = Math.hypot(dx, dy); P(ln([p[0] - dx / L * 6, p[1] - dy / L * 6], [p[0] + dx / L * 6, p[1] + dy / L * 6]), { s: C.white, w: 3 }); } });
    // grains of sand on his foot
    for (var g = 0; g < 26; g++) dot(-90 + J(34), -34 + J(28), R(1.6, 3.4), g % 3 ? '#fff0a8' : '#8a6a1a');
  }
  var bear = A('bear', [-170, -400, 170, 14], bearFn, { frames: 1, res: 2 });
  var EAR = [98, -336], TUM = [0, -118], FOOT = [-90, -36];

  // ---- 1. The trunk
  async function trunk(ctx) {
    var k = ctx.scene(attic('trunk', { maya: [230, 850, .8], theo: [1370, 850, .8] })), X = 800, Y = 800;
    var body = HD.add({ x: X, y: Y, z: 12, sx: 1.25, art: A('trunk', [-290, -190, 290, 20], function () { P(poly([-260, 0], [-260, -170], [260, -170], [260, 0]), { f: '#9c5a34', s: C.timber, w: 10 }); [-180, 180].forEach(function (x) { P(poly([x - 18, 0], [x - 18, -170], [x + 18, -170], [x + 18, 0]), { f: C.straw, s: C.timber, w: 6 }); }); P(poly([-34, -170], [34, -170], [34, -112], [-34, -112]), { f: C.gold, s: '#8a6a10', w: 6 }); dot(0, -146, 8); P(ln([0, -146], [0, -126]), { w: 7 }); }) });
    var lid = HD.add({ x: X, y: Y - 208, z: 13, sx: 1.25, art: A('lid', [-300, -140, 300, 22], function () { P(cr([[-268, 8], [-262, -60], [-200, -112], [0, -124], [200, -112], [262, -60], [268, 8], [0, 12], [-268, 8]]), { f: '#b0683c', s: C.timber, w: 10 }); [-180, 180].forEach(function (x) { P(poly([x - 18, 8], [x - 18, -106], [x + 18, -106], [x + 18, 8]), { f: C.straw, s: C.timber, w: 6 }); }); }) });
    var dust = HD.add({ x: X, y: Y, z: 15, art: A('dust', [-350, -390, 350, 20], function () { [[-240, -300, 90, 50], [-90, -340, 110, 40], [90, -340, 110, 42], [240, -296, 88, 52], [-250, -150, 74, 100], [-80, -120, 110, 90], [110, -120, 110, 92], [260, -150, 70, 100]].forEach(function (d) { P(bumpy(d[0], d[1], d[2], d[3], .1, 6), { f: '#cfc4b0', s: '#b5a88f', w: 5 }); }); at(-300, -330, 1, function () { for (var i = 0; i < 5; i++) P(ln([0, 0], [Math.cos(i * .4) * 130, Math.sin(i * .4) * 130]), { s: C.white, w: 4 }); [40, 75, 108].forEach(function (r) { var p = []; for (var i = 0; i < 5; i++) p.push([Math.cos(i * .4) * r, Math.sin(i * .4) * r]); P(cr(p), { s: C.white, w: 4 }); }); }); }) });
    var spider = HD.add({ x: 920, y: 420, z: 16, art: A('spider', [-50, -40, 50, 40], function () { [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++) P(ln([0, 0], [s * 22, -20 + i * 12], [s * 36, -8 + i * 13]), { w: 4 }); }); P(ell(0, 0, 18, 15), { f: C.dkgrey, w: 5 }); dot(-6, -2, 4, C.white); dot(6, -2, 4, C.white); }) }), gone = false;
    ctx.say('trunk');
    await HD.rub({ x: X - 340, y: Y - 380, w: 680, h: 390, need: 3400, label: 'Rub the dust off', onMove: function (u, dx) { dust.alpha = 1 - u; if (Math.random() < .3) HD.puff('dust', X + (Math.random() - .5) * 560, Y - 120 - Math.random() * 220, { n: 1, up: 190, z: 50 }); if (Math.random() < .12) HD.sound('scribble'); if (u > .3 && !gone) { gone = true; k.theo.pose({ mouth: 'wow' }); HD.move(spider, { x: 1750, y: 560 }, 1500, 'line').then(function () { HD.remove(spider); }); } } });
    HD.remove(dust); ctx.good(X, 600); k.theo.pose({ mouth: 'smile' });
    var cs = [-1, 1].map(function (s) { return HD.add({ x: X + s * 225, y: Y - 200, z: 16, art: A('catch', [-46, -50, 46, 60], function () { P(poly([-24, -34], [24, -34], [24, 44], [-24, 44]), { f: C.gold, s: '#8a6a10', w: 7 }); P(ell(0, 14, 10), { f: C.white, s: '#8a6a10', w: 5 }); }) }); });
    ctx.say('catches'); while (cs.length) { var c = await HD.tap(cs, 'Open this catch'); cs.splice(cs.indexOf(c), 1); HD.sound('clunk'); c.idle = null; await HD.move(c, { rot: 1.5, y: c.y + 26 }, 260, 'bounce'); }
    HD.sound('whoosh'); k.maya.pose({ mouth: 'wow', lh: [-90, -300], rh: [90, -300] }); await HD.move(lid, { y: Y - 250, sy: -.5, z: 11 }, 600, 'out'); HD.sound('magic');
    var up = [[bear, 800, 590, .62, 0], [coinArt(false), 545, 440, .78, -.1], [lumpArt, 1065, 440, .82, .1]].map(function (o, i) { return HD.add({ x: X, y: 640, z: 11.5, sx: .2, art: o[0], to: o }); });
    await Promise.all(up.map(function (u, i) { return HD.wait(i * 160).then(function () { HD.puff('star', X, 540, { n: 6, spread: 200 }); return HD.move(u, { x: u.to[1], y: u.to[2], sx: u.to[3], sy: u.to[3], rot: u.to[4] }, 650, 'out'); }); }));
    up.forEach(function (u, i) { if (i) u.idle = function (a, t) { if (!HD.calm) a.y = u.to[2] + Math.sin(t / 420 + i) * 9; }; }); k.maya.pose({ lh: null, rh: null, mouth: 'grin' }); await ctx.say('inside'); await ctx.next();
  }

  // ---- 2. Search the bear with a magnifying glass that really magnifies
  async function search(ctx) {
    var k = ctx.scene(attic('search', { maya: [210, 850, .8], theo: [1390, 850, .8] })), BX = 760, BY = 720, SC = 1.4; table(BX, BY - 6, 760);
    HD.add({ x: BX, y: BY, z: 12, sx: SC, art: bear });
    var Z = 2.1, RAD = 118, lens = HD.add({ x: 1200, y: 330, z: 50, tapBox: [-125, -125, 125, 125], art: A('lens', [-150, -150, 270, 270], function () { P(ln([88, 88], [220, 220]), { s: C.timber, w: 44 }); P(ln([88, 88], [220, 220]), { s: C.brown, w: 30 }); P(ell(0, 0, 122), { s: C.timber, w: 24 }); P(ell(0, 0, 122), { s: C.gold, w: 12 }); P(cr([[-82, -30], [-60, -66], [-24, -86]]), { s: C.white, w: 11 }); }) });
    lens.paint = function (g) { g.save(); g.beginPath(); g.arc(0, 0, RAD, 0, 7); g.clip(); g.fillStyle = '#e6f5ff'; g.fillRect(-RAD, -RAD, RAD * 2, RAD * 2); var b = bear.box, s = SC * Z; g.drawImage(HD.sprite(bear, 0), (BX - lens.x) * Z + b[0] * s, (BY - lens.y) * Z + b[1] * s, (b[2] - b[0]) * s, (b[3] - b[1]) * s); g.restore(); };
    ctx.say('bear');
    var spots = [[EAR, 'ear', 'The ear'], [TUM, 'tummy', 'The tummy'], [FOOT, 'sand', 'The foot']].map(function (s) { return HD.add({ x: BX + s[0][0] * SC - 40, y: BY + s[0][1] * SC - 40, w: 80, h: 80, z: 1, cx: BX + s[0][0] * SC, cy: BY + s[0][1] * SC, say: s[1], label: s[2] }); });
    while (spots.length) {
      var hit = null; await HD.drag({ items: [lens], labels: ['The magnifying glass'], targets: spots, targetLabels: spots.map(function (s) { return s.label; }), near: 70, at: function (l, s) { return [s.cx, s.cy]; }, onDrop: function (l, s) { hit = s; } });
      spots = spots.filter(function (s) { return s !== hit; }); k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' }); await HD.wait(200); ctx.good(hit.cx, hit.cy - 120); await ctx.say(hit.say); HD.pop(HD.add({ art: HD.pics.tick, x: hit.cx + (hit.say === 'sand' ? -70 : 66), y: hit.cy - 40, z: 14 }), 250); k.maya.pose({ mouth: 'smile' }); k.theo.pose({ mouth: 'smile' });
    }
    HD.move(lens, { x: 1180, y: 330 }, 500); await ctx.next();
  }

  // ---- 3. Which clue answers which question? Some have no answer here.
  var qPics = {
    care: function () { P(cr([[0, 44], [-54, 0], [-46, -40], [-14, -44], [0, -20], [14, -44], [46, -40], [54, 0], [0, 44]]), { f: C.red, s: '#8a1f15', w: 7 }); },
    who: function () { P(ell(0, -22, 34), { f: '#d8d8d8', w: 7 }); P(cr([[-54, 60], [-44, 22], [0, 14], [44, 22], [54, 60], [-54, 60]]), { f: '#d8d8d8', w: 7 }); TX('?', 0, -2, { size: 58, c: C.red }); },
    dream: function () { P(cr([[-70, 30], [-80, -4], [-46, -20], [-28, -46], [12, -42], [36, -30], [70, -14], [74, 20], [56, 34], [-70, 30]]), { f: '#dfe9ff', s: C.blue, w: 7 }); TX('Zz', -2, 18, { size: 52, c: C.blue }); }
  };
  function photoFn() { HD.draw.photo(330, 290, function () { P(poly([-148, -8], [148, -8], [148, 108], [-148, 108]), { f: '#e4e0d4', s: C.grey, w: 4 }); P(poly([-148, -50], [148, -50], [148, -8], [-148, -8]), { f: '#a9adb0', s: C.dkgrey, w: 4 }); [-100, -20, 70].forEach(function (x) { P(cr([[x - 24, -30], [x - 10, -38], [x, -30], [x + 14, -38], [x + 26, -30]]), { s: C.white, w: 5 }); });
    at(-46, 102, .56, function () { HD.figure({ kid: true, wear: 'dress', c: '#8d9296', hair: '#4a4a4a', do: 'bob', skin: '#dcd8d0' }, { mouth: 'grin', rh: [92, -160] }); }); at(56, 98, .3, function () { bearFn(); }); P(poly([96, 100], [104, 66], [136, 66], [142, 100]), { f: '#8d9296', w: 5 }); P(cr([[106, 64], [120, 42], [134, 64]]), { w: 4 }); }); }
  async function answers(ctx) {
    var k = ctx.scene(attic('answers', { maya: [200, 850, .8], theo: [1440, 690, .66] })), BX = 660, BY = 720, SC = 1.4; table(BX, BY - 6, 700); HD.add({ x: BX, y: BY, z: 12, sx: SC, art: bear });
    var mk = function (s, id) { return HD.add({ x: BX + s[0] * SC, y: BY + s[1] * SC, z: 13, id: id, ringR: 74, art: A('spot', [-70, -70, 70, 70], function () {}, { frames: 1 }) }); }, ear = mk(EAR, 'ear'), tum = mk(TUM, 'tummy'), foot = mk(FOOT, 'foot');
    var box = HD.add({ x: 1180, y: 640, z: 14, id: 'box', ringR: 130, art: A('qbox', [-125, -230, 125, 14], function () { P(poly([-105, 0], [-105, -205], [105, -205], [105, 0]), { f: C.purple, s: '#4a2470', w: 10 }); TX('?', 0, -42, { size: 180, c: C.white }); }) }); HD.pop(box);
    async function question(id, right) {
      var b = k.maya.bubble(qPics[id], 0, { key: 'cl-' + id }); k.maya.pose({ rh: [96, -290] }); ctx.say('maya:' + id);
      for (;;) { var a = await HD.tap([ear, tum, foot, box], ['The mended ear', 'The worn tummy', 'The sandy foot', 'The bear can’t tell us'], { right: right[0] }); if (right.indexOf(a) >= 0) { ctx.good(a.x, a.y - (a === box ? 100 : 0)); HD.wobble(a); return b; } HD.sound('nope'); HD.wobble(a); await ctx.say(a === box ? 'thereis' : 'notthat'); }
    }
    var b = await question('care', [ear, tum]); k.theo.pose({ mouth: 'grin' }); await ctx.say('careyes'); HD.remove(b);
    b = await question('who', [box]); await ctx.say('cant'); HD.remove(b); k.maya.pose({ rh: null });
    var ph = HD.add({ x: 1180, y: 500, z: 30, sx: .15, art: A('photo', [-190, -165, 190, 165], photoFn) }); HD.sound('paper'); await HD.move(ph, { x: 1130, y: 300, sx: 1.05, sy: 1.05, rot: .04 }, 600, 'bounce'); ph.ringR = 190; await HD.tap(ph, 'Look at the photograph'); HD.jump(k.theo, 30); ctx.good(1130, 260); await ctx.say('photo');
    await HD.move(ph, { x: 1150, y: 235, sx: .8, sy: .8 }, 350); b = await question('dream', [box]); k.maya.pose({ rh: null }); await ctx.say('never'); await ctx.next();
  }

  // ---- 4. Shiny isn't always new
  function coinArt(back) { return A('coin' + back, [-135, -135, 135, 135], function () {
    P(ell(0, 0, 118), { f: C.gold, s: '#9c7a10', w: 11 }); P(ell(0, 0, 96), { s: '#b8921c', w: 5 });
    if (back) { TX('1890', 0, 50, { size: 76, c: '#6b500a' }); at(0, -34, .9, function () { P(poly([-40, 26], [-46, -20], [-20, 2], [0, -34], [20, 2], [46, -20], [40, 26]), { f: '#ffe88a', s: '#6b500a', w: 6 }); }); }
    else { P(cr([[-40, 78], [-30, 40], [-44, 6], [-34, -32], [0, -48], [30, -36], [36, -10], [48, 12], [34, 18], [34, 38], [8, 42], [18, 78], [-40, 78]]), { f: '#ffe88a', s: '#8a6a10', w: 6 }); dot(18, -8, 5, '#6b500a'); P(ell(-44, -14, 17), { f: '#ffe88a', s: '#8a6a10', w: 5 }); P(poly([-22, -46], [-22, -72], [-10, -58], [2, -76], [12, -58], [24, -68], [22, -42]), { f: '#ffe88a', s: '#8a6a10', w: 5 }); }
    P(cr([[-88, -34], [-74, -62], [-50, -82]]), { s: C.white, w: 10 });
  }); }
  var lumpArt = A('lump', [-130, -150, 130, 150], function () { P(bumpy(0, 0, 96, 122, .07, 7), { f: '#7a5230', s: '#4b2f18', w: 9 }); [[-40, -60, 26], [36, -20, 32], [-24, 50, 34], [46, 72, 20]].forEach(function (d) { P(bumpy(d[0], d[1], d[2], d[2] * .8, .15, 5), { f: '#8f6a42', s: '#5f4024', w: 5 }); }); });
  var twinkle = A('twinkle', [-60, -60, 60, 60], function () { P(ln([0, -46], [0, 46]), { s: C.white, w: 9 }); P(ln([-46, 0], [46, 0]), { s: C.white, w: 9 }); });
  async function shiny(ctx) {
    var k = ctx.scene(attic('shiny', { maya: [200, 850, .8], theo: [1400, 850, .8] })); table(800, 690, 860);
    var coin = HD.add({ x: 560, y: 545, z: 20, sx: 1.1, art: coinArt(false) }), phone = HD.add({ x: 1040, y: 545, z: 20, sx: 1.6, art: A('phone', [-52, -86, 52, 86], function () { HD.draw.phone(1); }) }), lump = HD.add({ x: 1040, y: 545, z: 21, sx: 1.18, art: lumpArt });
    phone.alpha = 0; var tw = HD.add({ x: 620, y: 470, z: 22, art: twinkle, idle: function (a, t) { var u = Math.max(0, Math.sin(t / 420)); a.sx = a.sy = .2 + u; a.alpha = u; } });
    ctx.say('shiny'); var g = await HD.tap([coin, lump], ['The shiny coin', 'The dirty lump']); HD.jump(g, 30); k.theo.pose({ mouth: 'grin' }); ctx.say('rub');
    phone.alpha = 1; await HD.rub({ x: 880, y: 370, w: 320, h: 350, need: 2700, label: 'Rub the mud off', onMove: function (u) { lump.alpha = 1 - u * .9; if (Math.random() < .3) { HD.puff('dust', 1040, 560, { n: 1, spread: 200, push: 300, up: 160, fall: 500 }); HD.sound('scribble'); } } });
    HD.remove(lump); HD.sound('ring'); phone.idle = null; HD.wobble(phone); k.theo.pose({ mouth: 'wow' }); k.maya.pose({ mouth: 'wow' }); await ctx.say('phone');
    ctx.say('turn'); await HD.tap(coin, 'Turn the coin over'); HD.remove(tw); HD.sound('ding'); await HD.move(coin, { sx: .03 }, 200, 'in'); coin.art = coinArt(true); await HD.move(coin, { sx: 1.35, sy: 1.35 }, 380, 'bounce'); ctx.good(560, 460); await ctx.say('coin');
    tag('OLDER', 560, 350, C.red); tag('NEWER', 1040, 350, C.dkgreen); k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); await ctx.say('rule'); await ctx.next();
  }

  // ---- 5. Two honest people, one story
  function sausages(x, y) { for (var i = 0; i < 4; i++) P(ell(x + i * 34, y + Math.sin(i * 1.4) * 9 + 4, 19, 12), { f: '#d4674a', s: '#8a3420', w: 5 }); }
  function dogArt(has, pup, step) { var c = pup ? '#f0dcb4' : '#a8703a', e = pup ? '#a8854a' : C.timber; return A('dog' + has + pup + step, [-160, -190, 260, 14], function () {
    P(cr([[-96, -96], [-128, -124], [-134, -160]]), { s: e, w: 21 }); P(cr([[-96, -96], [-128, -124], [-134, -160]]), { s: c, w: 11 });
    [[-70, step ? -26 : 8], [-44, step ? 14 : -8], [44, step ? -20 : 10], [68, step ? 22 : -6]].forEach(function (l) { P(ln([l[0], -56], [l[0] + l[1], -4]), { s: e, w: 25 }); P(ln([l[0], -56], [l[0] + l[1], -4]), { s: c, w: 14 }); });
    P(ell(-6, -84, 100, 40), { f: c, s: e, w: 8 }); P(ell(100, -126, 46, 42), { f: c, s: e, w: 8 }); P(ell(138, -112, 26, 18), { f: pup ? C.white : '#e0b27c', s: e, w: 6 }); P(ell(160, -118, 9, 7), { f: C.ink, w: 3 }); dot(108, -136, 6.5); P(cr([[76, -160], [52, -136], [58, -96], [80, -112], [84, -150]]), { f: e, s: e, w: 5 }); P(ln([58, -96], [94, -84]), { s: pup ? C.blue : C.red, w: 13 }); P(cr([[122, -96], [138, -92], [152, -100]]), { w: 5 });
    if (has) sausages(136, -92);
  }); }
  async function sides(ctx) {
    var k = ctx.scene({ key: 'garden', sky: '#a9dcf7', y: 620, ground: '#8fd07a', maya: [1370, 850, .74], theo: [150, 850, .74], far: function () { P(cr([[-720, 620], [-300, 500], [200, 580], [700, 480], [1200, 570], [1700, 480], [2320, 620]]), { f: '#a9dba0', s: '#7cb873', w: 7 }); } });
    HD.add({ x: 1480, y: 640, z: 3, sx: 1.4, art: HD.pics.tree }); k.maya.face(-1); k.theo.face(1);
    HD.add({ x: 420, y: 700, z: 9, art: A('picnic', [-150, -170, 150, 14], function () { [-1, 1].forEach(function (s) { P(ln([s * 60, -120], [s * 100, -4]), { s: C.timber, w: 17 }); }); P(poly([-130, -140], [130, -140], [130, -116], [-130, -116]), { f: '#ffffff', w: 7 }); for (var i = 0; i < 6; i++) P(poly([-128 + i * 44, -138], [-108 + i * 44, -138], [-108 + i * 44, -118], [-128 + i * 44, -118]), { f: C.red, s: C.red, w: 2 }); }) });
    var food = HD.add({ x: 380, y: 548, z: 10, art: A('food', [-30, -30, 140, 34], function () { sausages(0, 0); }) });
    var fence = HD.add({ x: 800, y: 790, z: 31, tapBox: [-50, -500, 50, 0], art: A('fence', [-60, -560, 60, 14], function () { P(poly([-42, 0], [-42, -500], [0, -545], [42, -500], [42, 0]), { f: C.brown, s: C.timber, w: 10 }); [-380, -130].forEach(function (y) { P(ln([-40, y], [40, y]), { s: C.timber, w: 9 }); }); P(ln([0, -530], [0, -6]), { s: C.timber, w: 6 }); }) });
    var pup = HD.add({ x: 1160, y: 775, z: 15, sx: -.6, sy: .6, art: dogArt(false, true, 0) }), dog = HD.add({ x: -300, y: 780, z: 16, sx: .95, art: dogArt(false, false, 0) });
    var cover = [-1, 1].map(function (s) { return HD.add({ x: 800, y: 0, z: 30, alpha: 1, art: A('cover' + s, s < 0 ? [-1500, -500, 0, 1400] : [0, -500, 1500, 1400], function () { P(poly([s * 1, -520], [s * 1520, -520], [s * 1520, 1420], [s * 1, 1420]), { f: '#5b6a9a', s: '#5b6a9a', w: 5 }); TX('?', s * 400, 520, { size: 300, c: '#8f9cc6' }); }, { frames: 1 }) }); });
    async function run(d, x, ms) { var on = true, c = 0, has = d.has; HD.every(function (dt) { if (!on) return true; c += dt; d.art = dogArt(!!d.has, false, Math.floor(c / 110) % 2); }); await HD.move(d, { x: x }, ms, 'line'); on = false; d.art = dogArt(!!d.has, false, 0); }
    async function steal() { dog.has = false; dog.x = -300; dog.y = 780; dog.alpha = 1; food.alpha = 1; food.x = 380; food.y = 548; await run(dog, 240, 900); HD.sound('snap'); food.alpha = 0; dog.has = true; dog.art = dogArt(true, false, 0); await HD.jump(dog, 50); await run(dog, 600, 500); HD.sound('whoosh'); }
    async function over(top) { HD.move(dog, { x: 950 }, 720, 'line'); await HD.jump(dog, top); HD.sound('step'); await HD.wait(250); }
    async function give() { dog.has = true; await run(dog, 940, 250); dog.has = false; dog.art = dogArt(false, false, 0); food.x = 1030; food.y = 768; food.z = 17; food.alpha = 1; HD.sound('pop'); await HD.jump(pup, 40); await HD.move(pup, { x: 1150 }, 250); for (var i = 0; i < 3; i++) { HD.sound('tick'); await HD.jump(pup, 12); food.sx = food.sy = 1 - (i + 1) * .3; } food.alpha = 0; food.sx = food.sy = 1; hearts(1110, 640); }
    function hearts(x, y) { HD.puff('star', x, y, { n: 9, spread: 100, up: 220 }); }
    ctx.say('sides'); await HD.tap(k.theo, 'Ask Theo'); await HD.move(cover[0], { alpha: 0 }, 350); await steal(); await over(420); k.theo.pose({ mouth: 'oh', rh: [100, -230] }); await ctx.say('theo:naughty'); await HD.move(cover[0], { alpha: 1 }, 300);
    ctx.say('askmaya'); await HD.tap(k.maya, 'Ask Maya'); dog.x = 660; dog.y = 780; dog.has = true; dog.art = dogArt(true, false, 1); food.alpha = 0; await HD.move(cover[1], { alpha: 0 }, 350); await over(420); await give(); k.maya.pose({ mouth: 'grin', rh: [100, -230] }); await ctx.say('maya:kind');
    k.theo.pose({ rh: null, mouth: 'flat' }); k.maya.pose({ rh: null, mouth: 'flat' }); await ctx.say('who2'); ctx.say('pull');
    await HD.trace([[800, 300], [800, 780]], { label: 'Pull the fence down', ink: false, onMove: function (u) { fence.sy = 1 - u * .82; cover[0].alpha = 1 - u; } }); HD.remove(cover); HD.sound('crash'); HD.puff('dust', 800, 770, { n: 10, spread: 160 }); HD.shake(6); await HD.wait(300);
    pup.x = 1160; await steal(); await over(170); await give(); k.theo.pose({ mouth: 'wow' }); await ctx.say('both'); HD.jump(k.theo, 30); HD.jump(k.maya, 30); k.theo.pose({ mouth: 'grin' }); k.maya.pose({ mouth: 'grin' }); await ctx.say('more'); await ctx.next();
  }

  HD.place({
    slug: 'clue-lab',
    L: {
      trunk: 'A mystery trunk! Nobody has opened it for years. Rub off the dust.', catches: 'Now click open the two catches.', inside: 'A bear, a coin, and a muddy lump! What can they tell us?',
      bear: 'This bear can’t talk, but he is full of clues. Look closely!', ear: 'A patch, with tiny stitches! Somebody mended his ear.', tummy: 'His tummy is worn thin. Perhaps somebody cuddled him a lot.', sand: 'Grains of sand! Perhaps he went to the seaside.',
      care: 'Did somebody look after this bear? Tap a clue that tells us.', careyes: 'Yes! Somebody mended him, and perhaps they cuddled him a lot too.', notthat: 'Hmm, that clue can’t answer this question. Try another!', thereis: 'There is a clue on the bear for this one. Look again!',
      who: 'Who did he belong to? If there’s no clue, tap the question mark.', cant: 'The bear can’t tell us that. We need another clue!', photo: 'An old photograph! A child by the sea, with a bear just like ours. The two clues match!',
      dream: 'What did they dream about at night?', never: 'We have no clue for that. Some things we may never know, and that’s all right.',
      shiny: 'One is shiny and one is dirty. Which do you think is older?', rub: 'Let’s find out! Rub off the mud.', phone: 'It’s a mobile phone! It’s dirty, but it isn’t old at all.', turn: 'Now turn over the shiny coin.', coin: 'It has a date! 1890. That’s more than a hundred years ago!', rule: 'Shiny doesn’t always mean new. Dirty doesn’t always mean old. Look for better clues!',
      sides: 'Something happened in the garden today. Ask Theo what he saw!', naughty: 'A naughty dog stole our sausages!', askmaya: 'Maya was on the other side of the fence. Ask her!', kind: 'A kind dog gave a hungry puppy his dinner!',
      who2: 'Was the dog naughty, or kind? Is somebody telling fibs?', pull: 'Pull down the fence, and watch it all!', both: 'It was the same dog! They both told the truth, but each saw only one part.', more: 'So detectives ask more than one person.',
      recall: 'What do good detectives do? Tap each picture!', r1: 'Look closely for clues.', r2: 'Look for a date.', r3: 'Ask more than one person.',
      end: 'Look closely, ask questions, and find more than one clue. You’re a history detective!'
    },
    steps: [trunk, search, answers, shiny, sides],
    stick: { end: 'end', recall: { say: 'recall', cards: [
      { label: 'The bear', say: 'r1', pic: function () { at(0, 112, .56, bearFn); } },
      { label: 'The old coin', say: 'r2', pic: function () { at(0, 0, .85, function () { coinArt(true).fn(); }); } },
      { label: 'The dog', say: 'r3', pic: function () { at(-28, 70, .72, function () { dogArt(false, false, 0).fn(); }); } }
    ] } }
  });
})();
