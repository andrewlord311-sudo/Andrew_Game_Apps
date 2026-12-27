/* Inkwells and milk: a school day in the 1950s and 60s. Facts: channel/projects/history-world/research/facts/school.md
   What the child does: rings the handbell and lines the class up, dips a pen (too much ink makes a blot), traces a letter, says the two times
   table by tapping along the row, thaws the frozen milk and hands it out, turns a skipping rope, and sorts what is still the same today. */
(function () {
  var A = function (k, box, fn, o) { return HD.art('school-' + k, box, fn, o); };
  var INK = '#28407a';
  var KIDS = [
    { id: 'sc1', kid: true, thin: true, skin: HD.SKIN[1], hair: C.ink, do: 'short', c: C.slate, wear: 'shorts', c2: C.dkgrey, legs: null },
    { id: 'sc2', kid: true, thin: true, skin: HD.SKIN[0], hair: '#d8a640', do: 'plait', c: C.red, wear: 'dress' },
    { id: 'sc3', kid: true, thin: true, skin: HD.SKIN[4], hair: C.ink, do: 'curly', c: C.blue }
  ];
  var TEACHER = { id: 'teach', wear: 'dress', c: C.dkgreen, c2: C.white, do: 'bun', hair: '#6a4a2a', glasses: true, skin: HD.SKIN[0] };

  function playground() { return { sky: '#cfe8fa', y: 640, ground: '#bdb8b0', groundLine: C.dkgrey, far: function () { P(poly([280, 640], [280, 270], [1320, 270], [1320, 640]), { f: C.brick, s: '#6d2a1c', w: 10 }); P(poly([250, 270], [800, 110], [1350, 270]), { f: C.slate, w: 10 }); [370, 540, 960, 1130].forEach(function (x) { P(poly([x, 340], [x + 100, 340], [x + 100, 510], [x, 510]), { f: '#e4f3fa', s: C.white, w: 9 }); P(ln([x + 50, 340], [x + 50, 510]), { s: C.white, w: 7 }); P(ln([x, 420], [x + 100, 420]), { s: C.white, w: 7 }); }); P(cr([[730, 640], [730, 470], [800, 400], [870, 470], [870, 640]]), { f: C.dkgreen, w: 9 }); TX('SCHOOL', 800, 340, { size: 52, c: C.cream }); } }; }
  function classroom(floor) { return { sky: '#e9e4c8', y: floor, ground: C.floor, groundLine: C.brown, far: function () { P(poly([-700, floor - 190], [2300, floor - 190], [2300, floor], [-700, floor]), { f: '#9fb89a', s: '#6f8a6a', w: 7 }); }, more: function () { for (var i = 0; i < 5; i++) P(ln([-720, floor + 45 + i * 60], [2300, floor + 47 + i * 60]), { s: '#a87640', w: 4 }); } }; }
  var windowArt = A('window', [-110, -250, 110, 14], function () { P(poly([-95, 0], [-95, -230], [95, -230], [95, 0]), { f: C.sky, s: C.brown, w: 11 }); P(ln([0, -230], [0, 0]), { s: C.brown, w: 7 }); [-80, -155].forEach(function (y) { P(ln([-95, y], [95, y]), { s: C.brown, w: 7 }); }); });
  // a desk with a lift lid and an inkwell in the corner; (0,0) is on the floor
  var desk = A('desk', [-110, -170, 110, 10], function () { [-80, 80].forEach(function (x) { P(ln([x, -96], [x * 1.1, 0]), { s: C.timber, w: 15 }); }); P(poly([-96, -130], [96, -130], [102, -88], [-102, -88]), { f: '#b5793f', s: C.timber, w: 7 }); P(poly([-86, -150], [86, -150], [96, -130], [-96, -130]), { f: '#d29b5f', s: C.timber, w: 6 }); P(ell(62, -141, 11, 6), { f: C.white, w: 4 }); dot(62, -141, 4, INK); });

  // ---- 1. The bell, the line, the rows of desks
  async function bell(ctx) {
    var k = ctx.scene(Object.assign({ key: 'yard', maya: [1180, 800, .7], theo: [1330, 840, .7] }, playground()));
    var teach = HD.person(TEACHER, { x: 230, y: 780, sc: .72, z: 20 });
    var kids = KIDS.map(function (l, i) { return HD.person(l, { x: [520, 760, 990][i], y: [850, 790, 855][i], sc: .7, z: 30 }); });
    var b = HD.add({ x: 360, y: 500, z: 45, ringR: 90, art: A('bell', [-80, -130, 80, 70], function () { P(ln([0, -48], [0, -108]), { s: C.timber, w: 34 }); P(ln([0, -48], [0, -108]), { s: C.brown, w: 22 }); P(cr([[-18, -52], [-36, -22], [-44, 22], [-66, 46], [66, 46], [44, 22], [36, -22], [18, -52], [-18, -52]]), { f: C.gold, s: '#8a6a10', w: 8 }); P(ell(0, 55, 12), { f: C.iron, w: 5 }); }) });
    teach.pose({ rh: [130, -250] });
    var rings = 0, side = 1;
    ctx.say('bell');
    await HD.rub({ x: 200, y: 340, w: 330, h: 300, need: 1600, axis: 'x', label: 'Shake the bell from side to side', onMove: function (u, dx) { b.rot = Math.max(-.6, Math.min(.6, (dx || 40 * (side *= -1)) / 60)); var n = Math.floor(u * 6); if (n > rings) { rings = n; HD.sound('bell'); HD.puff('star', b.x, b.y, { n: 3, spread: 140, push: 300, up: 100, life: 600 }); } } });
    b.rot = 0; k.maya.pose({ mouth: 'grin' }); HD.sound('bell');
    ctx.say('line');
    var left = kids.concat(), place = 0;
    while (left.length) {
      var p = await HD.tap(left, 'Send this child to the line'); left.splice(left.indexOf(p), 1);
      await p.walk(470 + place * 170, 600, 780); p.face(-1); place++; ctx.good(p.x, 560);
    }
    teach.cheer(); await ctx.say('lined'); await HD.next();

    k = ctx.scene(Object.assign({ key: 'rows', maya: [150, 870, .66], theo: [1330, 870, .66] }, classroom(470)));
    [180, 440, 1400].forEach(function (x) { HD.add({ art: windowArt, x: x, y: 300, z: 2 }); });
    HD.add({ x: 930, y: 420, z: 3, art: A('bboard', [-290, -300, 290, 20], function () { P(poly([-270, 0], [-270, -270], [270, -270], [270, 0]), { f: '#2f4a3a', s: C.brown, w: 14 }); TX('Good morning', 0, -150, { size: 58, c: '#ffffff' }); TX('ABC  123', 0, -60, { size: 58, c: '#ffffff' }); }) });
    var all = [];
    [[500, .52, 7, 190], [650, .72, 5, 240], [850, .94, 4, 310]].forEach(function (r, row) { for (var i = 0; i < r[2]; i++) { var x = 800 + (i - (r[2] - 1) / 2) * r[3], look = KIDS[(i + row) % 3]; all.push(HD.person(look, { x: x, y: r[0] - 10, sc: r[1] * .72, z: 8 + row * 4 })); HD.add({ art: desk, x: x, y: r[0] + 10, z: 10 + row * 4, sx: r[1] * 1.2 }); } });
    k.maya.z = k.theo.z = 30; k.theo.pose({ mouth: 'wow' }); await ctx.say('rows'); await HD.next();
  }

  // ---- 2. Dip the pen. Write with a full drip and it blots; wipe it on the edge first.
  async function ink(ctx) {
    var k = ctx.scene(Object.assign({ key: 'ink', maya: [150, 860, .72], theo: [1450, 860, .72] }, classroom(560)));
    HD.add({ z: 4, art: A('desktop', [200, 280, 1420, 900], function () { P(poly([330, 340], [1280, 340], [1370, 860], [240, 860]), { f: '#d29b5f', s: C.timber, w: 12 }); P(ln([300, 800], [1310, 800]), { s: C.timber, w: 6 }); }, { frames: 1 }) });
    HD.add({ x: 660, y: 590, z: 6, art: A('paper', [-260, -220, 260, 220], function () { P(poly([-240, -200], [240, -200], [240, 200], [-240, 200]), { f: '#fffaf0', w: 7, flat: true }); [-110, 30, 110].forEach(function (y) { P(ln([-220, y], [220, y]), { s: '#9cc4ea', w: 4 }); }); }) });
    var pot = HD.add({ x: 1110, y: 540, z: 8, art: A('inkwell', [-120, -100, 120, 90], function () { P(ell(0, 24, 112, 52), { f: C.timber, w: 7 }); P(cr([[-78, -14], [-74, 40], [-40, 60], [40, 60], [74, 40], [78, -14]]), { f: C.white, w: 8 }); P(ell(0, -18, 80, 34), { f: C.white, w: 8 }); P(ell(0, -18, 50, 20), { f: INK, w: 6 }); }) });
    var pen = HD.add({ x: 1180, y: 800, z: 40, ringR: 90, rot: .5, art: A('pen', [-20, -270, 90, 14], function () { P(poly([0, 0], [-4, -26], [6, -54], [24, -52], [20, -24]), { f: C.tin, s: C.iron, w: 6 }); P(ln([15, -52], [64, -250]), { s: C.timber, w: 30 }); P(ln([15, -52], [64, -250]), { s: C.red, w: 20 }); }) });
    var drop = function () { return HD.add({ x: pen.x, y: pen.y + 6, z: 41, art: A('drip', [-30, -44, 30, 20], function () { P(tear(0, 14, 20, 52), { f: INK, s: INK, w: 4 }); }) }); };
    var rim = HD.add({ x: 1065, y: 505, w: 90, h: 50, z: 9 }), sheet = HD.add({ x: 520, y: 480, w: 280, h: 220, z: 7 }), d, blots = 0;
    ctx.say('dip');
    for (;;) {
      await HD.drag({ items: [pen], labels: ['The pen'], targets: [pot], targetLabels: ['The inkwell'], showTargets: true, near: 200, at: function () { return [1100, 525]; } });
      pen.z = 7.5; HD.sound('splash'); await HD.wait(350); pen.z = 40; await HD.move(pen, { x: 1100, y: 420 }, 260); d = drop(); HD.pop(d);
      ctx.say('drip');
      var pick = await HD.tap([rim, sheet], ['Wipe it on the edge of the pot', 'Write straight away'], { right: rim });
      if (pick === rim) break;
      await Promise.all([HD.move(pen, { x: 700, y: 520 }, 450), HD.move(d, { x: 700, y: 526 }, 450)]); HD.sound('splash'); HD.remove(d);
      var blot = HD.add({ x: 660 + (blots % 3 - 1) * 90, y: 560 + blots * 12, z: 6.5, art: A('blot', [-120, -100, 120, 100], function () { P(bumpy(0, 0, 70, 56, .28, 8), { f: INK, s: INK, w: 6 }); [[-96, -40], [92, -58], [86, 56], [-70, 68], [24, -84]].forEach(function (p) { dot(p[0], p[1], 10, INK); }); }) }); HD.pop(blot); blots++;
      k.theo.pose({ mouth: 'oh' }); k.maya.pose({ mouth: 'oh' }); await ctx.say('blot'); await HD.move(pen, { x: 1180, y: 800 }, 420); k.theo.pose({ mouth: 'smile' }); k.maya.pose({ mouth: 'smile' });
    }
    await Promise.all([HD.move(pen, { x: 1070, y: 510, rot: .9 }, 250), HD.move(d, { x: 1070, y: 516 }, 250)]); HD.sound('tick'); await HD.move(d, { y: 560, alpha: 0, sx: .4, sy: .4 }, 350, 'in'); HD.remove(d);
    // a clean sheet, then write
    HD.add({ x: 660, y: 590, z: 6.8, art: A('paper2', [-260, -220, 260, 220], function () { P(poly([-240, -200], [240, -200], [240, 200], [-240, 200]), { f: '#fffaf0', w: 7, flat: true }); [-110, 30, 110].forEach(function (y) { P(ln([-220, y], [220, y]), { s: '#9cc4ea', w: 4 }); }); }) });
    var path = [[730, 520], [680, 480], [610, 490], [550, 540], [540, 620], [580, 690], [650, 700], [710, 660], [735, 590], [738, 490], [738, 590], [742, 670], [790, 695], [840, 665]];
    await HD.move(pen, { x: path[0][0], y: path[0][1], rot: .5 }, 500);
    ctx.say('write');
    var n = 0; await HD.trace(path, { label: 'Write the letter a', ink: INK, colour: '#9cb8d8', width: 20, keep: true, z: 10, onMove: function (u, p) { pen.x = p[0]; pen.y = p[1]; if (n++ % 3 === 0) HD.sound('scribble'); } });
    await HD.move(pen, { x: 1180, y: 800 }, 420); ctx.good(660, 560); k.maya.cheer(); k.theo.cheer(); await ctx.say('neat'); await HD.next();
  }

  // ---- 3. The two times table, said along the row
  async function tables(ctx) {
    var k = ctx.scene(Object.assign({ key: 'tables' }, classroom(660)));
    var board = function (n) { return A('tboard' + n, [-440, -440, 440, 20], function () { P(poly([-420, 0], [-420, -420], [420, -420], [420, 0]), { f: '#2f4a3a', s: C.brown, w: 16 }); for (var i = 0; i < n; i++) { dot(-340 + i * 90, -330, 26, C.white); dot(-340 + i * 90, -255, 26, C.yellow); } if (n) TX(n + ' × 2 = ' + n * 2, 0, -80, { size: 100, c: '#ffffff' }); else TX('2 times table', 0, -150, { size: 80, c: '#ffffff' }); }); };
    var bd = HD.add({ x: 800, y: 500, z: 3, art: board(0) });
    var X = [270, 535, 800, 1065, 1330];
    var row = [HD.person(KIDS[0], { x: X[0], y: 800, sc: .75, z: 20 }), HD.maya({ x: X[1], y: 800, sc: .75, z: 20 }), HD.person(KIDS[1], { x: X[2], y: 800, sc: .75, z: 20 }), HD.theo({ x: X[3], y: 800, sc: .75, z: 20 }), HD.person(KIDS[2], { x: X[4], y: 800, sc: .75, z: 20 })];
    X.forEach(function (x) { HD.add({ art: desk, x: x, y: 850, z: 22, sx: 1.15 }); });
    await ctx.say('times'); ctx.say('turns');
    for (var i = 0; i < 5;) {
      var p = await HD.tap(row.slice(i), 'Your turn to say it', { right: row[i] });
      if (p !== row[i]) { HD.wobble(p); ctx.say('order'); continue; }
      bd.art = board(i + 1); HD.sound('tick'); p.pose({ mouth: 'wow', rh: [70, -330] }); HD.jump(p, 30); await ctx.say('t' + (i + 1)); p.pose({ mouth: 'grin', rh: null }); i++;
    }
    row.forEach(function (p) { p.cheer(); }); HD.cheer(); await ctx.say('chant'); await HD.next();
  }

  // ---- 4. Milk monitor, in the freezing winter of 1962 to 1963
  function bottleShape(frozen) { P(cr([[-19, -100], [-18, -80], [-34, -58], [-34, -6], [-24, 0], [24, 0], [34, -6], [34, -58], [18, -80], [19, -100], [-19, -100]]), { f: '#ffffff', s: C.iron, w: 6 }); P(ln([-24, -34], [24, -34]), { s: C.sky, w: 9 }); if (frozen) { P(poly([-17, -98], [-16, -138], [-4, -152], [6, -142], [16, -146], [17, -98]), { f: C.sky, s: C.blue, w: 6 }); P(ell(3, -158, 19, 7), { f: C.tin, w: 4 }); P(ln([-22, -64], [4, -46], [-8, -20], [16, -12]), { s: C.blue, w: 5 }); } else { P(ell(0, -103, 22, 7), { f: C.tin, w: 5 }); P(ln([6, -104], [22, -152]), { s: C.red, w: 7 }); } }
  function crate(frozen) { return A('crate' + (frozen ? 'ice' : ''), [-170, -170, 170, 14], function () { [-96, -32, 32, 96].forEach(function (x) { at(x, -16, .95, function () { bottleShape(frozen); }); }); P(poly([-140, -66], [140, -66], [132, 0], [-132, 0]), { f: C.iron, w: 8 }); P(ln([-132, -36], [132, -36]), { s: C.tin, w: 8 }); }); }
  var bottle = A('bottle', [-44, -160, 44, 8], function () { bottleShape(false); });
  async function milk(ctx) {
    var k = ctx.scene(Object.assign({ key: 'milk', maya: [80, 870, .66], theo: [1480, 860, .66] }, classroom(660)));
    HD.add({ x: 300, y: 660, z: 3, art: A('doorway', [-210, -500, 210, 60], function () { P(poly([-170, 0], [-170, -470], [170, -470], [170, 0]), { f: '#b9d4ea', s: C.brown, w: 16 }); P(cr([[-160, -40], [-60, -90], [40, -50], [160, -80], [164, -6], [-164, -6], [-160, -40]]), { f: '#ffffff', s: C.sky, w: 6 }); for (var i = 0; i < 16; i++) dot(-140 + (i * 67) % 280, -440 + (i * 97) % 330, 8, '#ffffff'); P(poly([-200, 0], [200, 0], [210, 36], [-210, 36]), { f: '#ffffff', s: C.iron, w: 7 }); }) });
    HD.every(function () { if (Math.random() < .08) HD.puff('snow', 180 + Math.random() * 240, 240, { n: 1, up: -20, fall: 60, push: 40, life: 2600, z: 4 }); });
    HD.add({ x: 1140, y: 690, z: 5, art: A('radiator', [-210, -270, 210, 14], function () { for (var i = 0; i < 9; i++) P(poly([-188 + i * 43, -230], [-158 + i * 43, -230], [-158 + i * 43, -30], [-188 + i * 43, -30]), { f: C.tin, w: 7 }); P(ln([-188, -200], [186, -200]), { s: C.iron, w: 9 }); P(ln([-188, -60], [186, -60]), { s: C.iron, w: 9 }); [-170, 170].forEach(function (x) { P(ln([x, -30], [x, 0]), { s: C.iron, w: 14 }); }); }) });
    var box = HD.add({ x: 300, y: 700, z: 30, sx: 1.3, art: crate(true), ringR: 150 }), warm = HD.add({ x: 1040, y: 640, w: 200, h: 120, z: 1 });
    ctx.say('milk'); k.theo.pose({ mouth: 'oh' });
    await HD.drag({ items: [box], labels: ['The crate of frozen milk'], targets: [warm], targetLabels: ['By the warm radiator'], showTargets: true, near: 220, at: function () { return [1140, 700]; }, onDrop: function () { HD.sound('clunk'); } });
    ctx.say('thaw'); for (var i = 0; i < 6; i++) { HD.puff('steam', 1140, 520, { n: 3, up: 130, spread: 260 }); HD.puff('drop', 1140, 600, { n: 2, up: 0, fall: 500, life: 500 }); await HD.wait(380); }
    box.art = crate(false); HD.sound('ding'); ctx.good(1140, 540); k.theo.pose({ mouth: 'grin' });
    var kids = KIDS.map(function (l, n) { return HD.person(l, { x: 460 + n * 250, y: 850, sc: .68, z: 25 }); });
    var bottles = kids.map(function (p, n) { return HD.add({ art: bottle, x: 1060 + n * 80, y: 670, z: 35, ringR: 50 }); });
    box.art = A('crate-empty', [-170, -170, 170, 14], function () { P(poly([-140, -66], [140, -66], [132, 0], [-132, 0]), { f: C.iron, w: 8 }); P(ln([-132, -36], [132, -36]), { s: C.tin, w: 8 }); });
    ctx.say('monitor');
    await HD.drag({ items: bottles, labels: ['A bottle of milk'], targets: kids, targetLabels: ['This child'], showTargets: true, once: true, near: 180, at: function (it, p) { return [p.x + 58, p.y - 60]; },
      onDrop: function (it, p) { it.z = 26; p.pose({ rh: [60, -125], mouth: 'grin' }); HD.sound('pump'); HD.jump(p, 20); } });
    await ctx.say('slurp'); await HD.next();
  }

  // ---- 5. Playtime: turn the rope and Maya skips
  async function play(ctx) {
    var k = ctx.scene(Object.assign({ key: 'play', theo: [430, 800, .76] }, playground()));
    var friend = HD.person(KIDS[1], { x: 1170, y: 800, sc: .76, z: 20, face: -1 }), maya = HD.maya({ x: 800, y: 810, sc: .76, z: 25 });
    var ph = 0, turns = 0, TOTAL = 6;
    k.theo.pose({ rh: [110, -160] }); friend.pose({ rh: [110, -160] });
    var rope = HD.add({ z: 24, paint: function (g) { var y = 678, c = y + (615 + Math.cos(ph) * 210 - y) / .75; g.lineCap = 'round'; g.strokeStyle = '#5a3a1e'; g.lineWidth = 13; g.beginPath(); g.moveTo(514, y); g.bezierCurveTo(600, c, 1000, c, 1086, y); g.stroke(); } });
    ctx.say('play');
    await HD.rub({ x: 450, y: 330, w: 700, h: 500, need: 4200, axis: 'y', label: 'Turn the rope: rub up and down', onMove: function (u) {
      ph = u * TOTAL * 6.283; rope.z = Math.sin(ph) > 0 ? 24 : 27; var lift = Math.max(0, Math.cos(ph)); maya.y = 810 - lift * 90;
      var n = Math.floor((ph + 3.14) / 6.283); if (n > turns) { turns = n; HD.sound('whoosh'); HD.puff('dust', 800, 820, { n: 4, up: 40, push: 220 }); maya.pose({ mouth: 'grin', lh: [-90, -200], rh: [90, -200] }); }
    } });
    ph = 0; maya.y = 810; rope.z = 24; maya.cheer(); k.theo.cheer(); friend.cheer(); HD.cheer(); await ctx.say('skipped'); await HD.next();
  }

  // ---- 6. Same or different today?
  function inkpot() { P(cr([[-56, -20], [-54, 36], [-30, 52], [30, 52], [54, 36], [56, -20]]), { f: C.white, w: 7 }); P(ell(0, -22, 58, 24), { f: C.white, w: 7 }); P(ell(0, -22, 36, 14), { f: INK, w: 5 }); P(ln([8, -28], [62, -104]), { s: C.red, w: 15 }); }
  var SORT = [
    { id: 'sBook', label: 'Reading a book', same: true, pic: function () { HD.draw.book(78, 100); } },
    { id: 'sInk', label: 'An inkwell in the desk', same: false, pic: function () { at(0, 16, 1, inkpot); } },
    { id: 'sSing', label: 'Singing together', same: true, pic: function () { [[-42, 24], [28, 8]].forEach(function (n) { P(ell(n[0], n[1] + 22, 21, 16), { f: C.purple, w: 6 }); P(ln([n[0] + 19, n[1] + 20], [n[0] + 19, n[1] - 52], [n[0] + 44, n[1] - 36]), { w: 9 }); }); } },
    { id: 'sBoard', label: 'A blackboard and chalk', same: false, pic: function () { P(poly([-80, -56], [80, -56], [80, 50], [-80, 50]), { f: '#2f4a3a', s: C.brown, w: 11 }); TX('abc', 0, 14, { size: 56, c: '#ffffff' }); P(ln([30, 72], [68, 66]), { s: C.white, w: 14 }); } }
  ];
  async function same(ctx) {
    var k = ctx.scene(Object.assign({ key: 'same', maya: [110, 850, .6], theo: [1490, 850, .6] }, classroom(700)));
    var bin = function (x, key, a, b, c) { return HD.add({ x: x, y: 800, z: 10, art: A(key, [-270, -250, 270, 60], function () { P(poly([-240, -190], [240, -190], [215, 0], [-215, 0]), { f: c, w: 10 }); P(ln([-230, -130], [230, -130]), { w: 5 }); TX(a, 0, -74, { size: 48 }); TX(b, 0, -18, { size: 48 }); }) }); };
    var now = bin(510, 'binnow', 'still at', 'school today', C.green), then = bin(1090, 'binthen', 'mostly', 'long ago', C.straw);
    var items = SORT.map(function (o, i) { return HD.add({ x: 320 + i * 320, y: 280, z: 30, ringR: 110, art: A(o.id, [-115, -110, 115, 110], function () { HD.draw.paperCard(210, 200); o.pic(); }) }); });
    var count = { true: 0, false: 0 };
    ctx.say('sort');
    await HD.drag({ items: items, labels: SORT.map(function (o) { return o.label; }), targets: [now, then], targetLabels: ['Still at school today', 'Mostly long ago'], showTargets: true, near: 200,
      accept: function (it, tg) { return (tg === now) === SORT[items.indexOf(it)].same; },
      onMiss: function () { k.theo.pose({ mouth: 'oh' }); ctx.say('nomatch'); },
      at: function (it, tg) { var same = tg === now; return [tg.x - 100 + 200 * (count[same]++), 540]; },
      onDrop: function (it) { it.z = 9; HD.move(it, { sx: .8, sy: .8 }, 200); k.theo.pose({ mouth: 'grin' }); ctx.good(it.x, 500); return ctx.say(SORT[items.indexOf(it)].id); } });
    k.maya.pose({ mouth: 'flat' }); k.theo.pose({ mouth: 'flat' }); await ctx.say('strict'); k.maya.pose({ mouth: 'smile' }); k.theo.pose({ mouth: 'smile' }); await ctx.say('asking'); await HD.next();
  }

  var mouse = function () { P(ell(-12, 18, 46, 32), { f: C.tin, w: 6 }); P(ell(30, -6, 30, 26), { f: C.tin, w: 6 }); P(ell(20, -34, 17), { f: C.pink, w: 5 }); dot(40, -10, 5); dot(60, 2, 5, C.pink); P(cr([[-56, 24], [-82, 6], [-66, -20]]), { w: 5 }); P(poly([50, 16], [82, 16], [78, 46], [54, 46]), { f: C.white, w: 5 }); };

  HD.place({
    slug: 'school',
    L: {
      q: 'I found this in an old school desk. What is it?', guess: 'I know! It’s a tiny cup for a mouse!',
      bell: 'It’s a school morning in the 1950s. Shake the bell from side to side!', line: 'Ding! Tap each child to line up.', lined: 'What a neat line. In we go!', rows: 'Desks in rows! Many classes then had more than forty children.',
      dip: 'Older children used a pen with a nib. Dip it in the ink.', drip: 'What a big drip! Wipe it on the pot, or start writing?', blot: 'Splot! Too much ink makes a blot. Dip again.', write: 'Just enough ink. Now write the letter a. Take it slowly.', neat: 'Lovely! Children practised to make their writing neat.',
      times: 'Times tables! Children said them over and over, to learn them.', turns: 'Say the two times table. Tap along the row, one by one.', order: 'Not yet! Go along the row, from this end.', t1: 'One two is two.', t2: 'Two twos are four.', t3: 'Three twos are six.', t4: 'Four twos are eight.', t5: 'Five twos are ten!', chant: 'You know it by heart!',
      milk: 'One icy winter, the school milk froze! Drag it to the radiator.', thaw: 'Drip, drip. It’s thawing.', monitor: 'You are the milk monitor. Give a bottle to each child.', slurp: 'Slurp! Children got a little bottle of milk at school.',
      play: 'Playtime! Turn the rope for Maya. Rub up and down.', skipped: 'Skipping is still a playtime game today.',
      sort: 'What would you still find at school today? Drag each picture.', nomatch: 'Hmm. Think about your own classroom.', sBook: 'Yes, we still read.', sInk: 'No more inkwells. Now it’s mostly pencils and pens.', sSing: 'We still sing together.', sBoard: 'Now many classrooms have screens.',
      strict: 'Some teachers were very strict, and some children were hit. That’s not allowed now.', asking: 'Ask a grown-up what their school was like.',
      clue: 'How do we know about school then? Which of these are real clues?', c1: 'An old school photo, with the desks in rows.', c2: 'An old pen and inkwell, kept for us to look at.', c3: 'Someone who went to school then. Ask what they remember!', c4: 'A computer mouse, from a classroom in 1955.', c4no: 'It can’t be! Classrooms had no computers in 1955.',
      answer: 'It isn’t a mouse’s cup, Theo! It’s an inkwell. It held ink for writing.', end: 'You are a real history detective!'
    },
    ask: { thing: A('ask', [-80, -115, 80, 60], inkpot), y: 560, sc: 2.1, q: 'q', guess: 'guess', guessPic: mouse },
    steps: [bell, ink, tables, milk, play, same],
    clues: { say: 'clue', cards: [
      { label: 'A school photo', say: 'c1', real: true, pic: function () { HD.draw.photo(280, 230, function () { for (var r = 0; r < 2; r++) for (var i = 0; i < 3; i++) { var x = -76 + i * 76, y = -36 + r * 66; P(ell(x, y - 22, 15), { f: C.cream, w: 4 }); P(poly([x - 30, y], [x + 30, y], [x + 30, y + 18], [x - 30, y + 18]), { f: C.grey, w: 4 }); } }); } },
      { label: 'A pen and inkwell', say: 'c2', real: true, pic: function () { at(-6, 30, 1.35, inkpot); } },
      { label: 'Someone who remembers', say: 'c3', real: true, pic: function () { at(0, 290, .85, function () { HD.figure({ wear: 'tunic', c: C.pink, hair: C.tin, do: 'bob', glasses: true, skin: HD.SKIN[4] }, { mouth: 'grin' }); }); } },
      { label: 'A computer mouse', say: 'c4', real: false, why: 'c4no', pic: function () { P(cr([[0, -70], [10, -104], [-24, -116], [-60, -104]]), { s: C.dkgrey, w: 9 }); P(cr([[-62, 0], [-54, -56], [0, -76], [54, -56], [62, 0], [58, 66], [0, 96], [-58, 66]]) + 'Z', { f: C.tin, w: 9 }); P(ln([-60, -8], [60, -8]), { w: 6 }); P(ln([0, -74], [0, -8]), { w: 6 }); P(ell(0, -42, 10, 18), { f: C.blue, w: 5 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
