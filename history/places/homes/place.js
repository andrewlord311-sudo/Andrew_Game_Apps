/* Washday! Homes in the 1950s. Facts: channel/projects/history-world/research/facts/homes.md
   What the child does: fills the tub and scrubs on the washboard, cranks the mangle so water squeezes out, pegs out two shirts (one missed the
   mangle, and stays wet), works a twin tub, presses one button on a machine of today, helps a grown-up lay a coal fire, and finds what has changed
   between two kitchens. */
(function () {
  var A = function (k, box, fn, o) { return HD.art('homes-' + k, box, fn, o); };
  var MUM = { id: 'mum', wear: 'dress', c: C.blue, apron: '#f4efe2', hat: 'head', hatc: C.red, hair: '#5a3a20', skin: HD.SKIN[1] };
  var DAD = { id: 'dad', wear: 'tunic', c: C.dkgreen, legs: C.dkgrey, hair: C.ink, glasses: true, skin: HD.SKIN[3] };

  // a shirt hanging from its shoulders, which are at (0,0)
  function shirtShape(c, mud, wet) {
    var w = wet ? [[-55, 0], [-112, 40], [-92, 82], [-60, 64], [-72, 190], [-36, 204], [0, 192], [38, 208], [72, 188], [58, 66], [94, 84], [112, 38], [55, 0], [0, 18], [-55, 0]]
      : [[-55, 0], [-112, 40], [-90, 76], [-60, 60], [-62, 190], [62, 190], [60, 60], [90, 76], [112, 40], [55, 0], [0, 18], [-55, 0]];
    P(wet ? cr(w) : poly.apply(null, w), { f: c, w: 7 });
    for (var i = 0; i < 3; i++) dot(0, 52 + i * 38, 6, C.white);
    if (mud) [[-32, 90, 20], [30, 140, 24], [34, 62, 14], [-24, 160, 15]].forEach(function (m) { P(bumpy(m[0], m[1], m[2], m[2] * .8, .2, 5), { f: '#6e4a2a', s: '#6e4a2a', w: 4 }); });
    if (wet === 2) [[-92, 100], [-40, 222], [12, 230], [52, 224], [96, 102]].forEach(function (d) { P(tear(d[0], d[1] + 14, 8, 22), { f: C.sky, s: C.blue, w: 3 }); });
  }
  function shirt(key, c, mud, wet) { return A('shirt-' + key, [-130, -12, 130, 250], function () { shirtShape(c, mud, wet); }); }
  var whiteMud = shirt('mud', C.yellow, true, 0), soggy = shirt('soggy', C.yellow, false, 2), flat = shirt('flat', C.yellow, false, 0), soggyB = shirt('soggyb', C.pink, false, 2);

  var basket = A('basket', [-130, -120, 130, 10], function () { P(poly([-118, -96], [118, -96], [92, 0], [-92, 0]), { f: C.straw, s: C.brown, w: 8 }); for (var i = -3; i < 4; i++) P(ln([i * 30, -92], [i * 24, -6]), { s: C.brown, w: 5 }); P(ln([-108, -52], [108, -52]), { s: C.brown, w: 6 }); });
  function scullery(floor) { return { sky: '#e8efe2', y: floor, ground: '#c98a62', groundLine: C.timber, far: function () { for (var x = -700; x < 2300; x += 120) for (var y = floor - 280; y < floor - 20; y += 90) P(poly([x, y], [x + 112, y], [x + 112, y + 82], [x, y + 82]), { f: '#f6f8f4', s: '#c5d3c5', w: 4, flat: true }); }, more: function () { for (var x = -700; x < 2300; x += 140) P(ln([x, floor + 8], [x - 70, floor + 500]), { s: '#a86d4a', w: 4 }); for (var y = floor + 70; y < floor + 500; y += 80) P(ln([-720, y], [2320, y + 3]), { s: '#a86d4a', w: 4 }); } }; }

  // ---- 1. Fill the tub, then scrub on the washboard
  async function wash(ctx) {
    var k = ctx.scene(Object.assign({ key: 'wash', maya: [330, 840, .72], theo: [1360, 840, .72] }, scullery(720)));
    var mum = HD.person(MUM, { x: 1130, y: 800, sc: .78, z: 8 });
    var level = 0, pouring = false;
    var tap = HD.add({ x: 560, y: 300, z: 20, ringR: 80, art: A('tap', [-150, -60, 90, 80], function () { P(ln([-130, -10], [20, -10], [44, 4], [44, 40]), { s: C.iron, w: 32 }); P(ln([-130, -10], [20, -10], [44, 4], [44, 40]), { s: '#c9a24a', w: 18 }); P(ln([-30, -18], [-30, -44]), { s: C.iron, w: 14 }); P(ln([-62, -46], [2, -46]), { s: C.red, w: 18 }); }) });
    var tub = HD.add({ x: 700, y: 820, z: 14, paint: function (g, t) {
      g.fillStyle = '#e4ebf0'; g.beginPath(); g.ellipse(0, -205, 238, 40, 0, 0, 7); g.fill();
      if (pouring) { g.fillStyle = 'rgba(74,147,234,.85)'; g.fillRect(-106, -478 + (HD.calm ? 0 : Math.sin(t / 50) * 4), 20, 300); }
    }, art: A('tub', [-260, -250, 260, 14], function () { P(cr([[-238, -205], [-190, -18], [-140, 0], [140, 0], [190, -18], [238, -205]]), { f: C.tin, w: 10 }); P(ln([-212, -112], [212, -112]), { s: C.iron, w: 9 }); }) });
    var water = HD.add({ x: 700, y: 615, z: 15, sx: 1, sy: .05, alpha: 0, art: A('water', [-236, -44, 236, 44], function () { P(ell(0, 0, 226, 36), { f: C.sky, s: C.blue, w: 7 }); }) });
    HD.add({ x: 700, y: 615, z: 19, art: A('rim', [-260, -60, 260, 60], function () { P(cr([[-238, 0], [-150, 34], [0, 42], [150, 34], [238, 0]]), { w: 10 }); }) });
    ctx.say('wash');
    await HD.hold({ actor: tap, ms: 1900, label: 'Hold the tap to fill the tub', onHold: function (u, down) { if (down && !pouring) HD.sound('splash'); pouring = down && u < 1; level = u; water.alpha = Math.min(1, u * 3); water.sy = .3 + u * .7; if (down && Math.random() < .08) { HD.puff('steam', 700, 590, { n: 1, up: 120 }); HD.sound('splash'); } } });
    pouring = false; ctx.good(700, 580);
    var board = HD.add({ x: 700, y: 640, z: 16, art: A('board', [-120, -270, 120, 30], function () { P(poly([-102, 0], [-102, -250], [102, -250], [102, 0]), { f: C.brown, s: C.timber, w: 9 }); P(poly([-74, -26], [-74, -198], [74, -198], [74, -26]), { f: C.tin, w: 6 }); for (var i = 0; i < 7; i++) P(cr([[-68, -44 - i * 23], [0, -34 - i * 23], [68, -44 - i * 23]]), { s: C.iron, w: 7 }); }) });
    var sh = HD.add({ x: 700, y: 430, z: 17, art: whiteMud }), clean = HD.add({ x: 700, y: 430, z: 18, art: flat, alpha: 0 }); HD.pop(board); HD.pop(sh);
    ctx.say('soap');
    await HD.rub({ x: 560, y: 370, w: 280, h: 300, need: 3200, axis: 'y', label: 'Scrub up and down', onMove: function (u, dx, dy) { var y = Math.max(400, Math.min(470, sh.y + (dy || 40))); sh.y = clean.y = y; clean.alpha = u; if (Math.random() < .25) { HD.puff('steam', 700 + (Math.random() - .5) * 220, 600, { n: 1, up: 90, size: .7 }); HD.sound('scribble'); } } });
    HD.remove(sh); clean.alpha = 1; HD.sound('ding'); ctx.good(700, 500); mum.cheer(); k.maya.cheer(); await ctx.say('clean'); await HD.next();
  }

  // ---- 2. The mangle: turn the handle, the rollers squeeze the shirt, water runs into the tub
  async function mangle(ctx) {
    var k = ctx.scene(Object.assign({ key: 'mangle', maya: [230, 850, .72], theo: [1420, 850, .72] }, scullery(740)));
    HD.add({ x: 700, y: 820, z: 8, art: A('mframe', [-330, -520, 330, 14], function () { [-1, 1].forEach(function (s) { P(ln([s * 250, -470], [s * 250, -200], [s * 300, 0]), { s: C.iron, w: 32 }); P(ln([s * 250, -200], [s * 200, 0]), { s: C.iron, w: 22 }); }); P(ln([-250, -470], [250, -470]), { s: C.iron, w: 24 }); P(ell(0, -470, 34), { f: C.iron, w: 7 }); }) });
    HD.add({ x: 700, y: 840, z: 22, art: A('mtub', [-200, -120, 200, 14], function () { P(poly([-170, -90], [170, -90], [140, 0], [-140, 0]), { f: C.tin, w: 8 }); P(ell(0, -90, 170, 22), { f: C.sky, s: C.iron, w: 7 }); }) });
    var roll = 0;
    HD.add({ x: 700, y: 446, z: 20, art: A('rollers', [-260, -55, 260, 60], function () { [-26, 28].forEach(function (y) { P(poly([-240, y - 25], [240, y - 25], [240, y + 25], [-240, y + 25]), { f: '#d29b5f', s: C.timber, w: 7 }); }); }), paint: function (g) { } });
    HD.add({ x: 700, y: 446, z: 21, paint: function (g) { g.strokeStyle = '#8a5a2b'; g.lineWidth = 5; g.lineCap = 'round'; for (var i = 0; i < 6; i++) { var y = ((roll * 40 + i * 9) % 46) - 23; [[-26, 1], [28, -1]].forEach(function (r) { g.beginPath(); g.moveTo(-200 + i * 74, r[0] + y * r[1]); g.lineTo(-170 + i * 74, r[0] + y * r[1]); g.stroke(); }); } } });
    var wet = HD.add({ x: 700, y: 194, z: 12, art: soggy }), out = HD.add({ x: 700, y: 494, z: 12, sy: .01, art: flat, alpha: 0 });
    var wheel = HD.add({ x: 1090, y: 450, z: 24, ringR: 70, art: A('wheel', [-150, -150, 150, 150], function () { P(ell(0, 0, 118), { s: C.iron, w: 24 }); for (var i = 0; i < 6; i++) { var a = i * 1.047; P(ln([0, 0], [Math.cos(a) * 114, Math.sin(a) * 114]), { s: C.iron, w: 12 }); } P(ell(0, 0, 26), { f: C.tin, w: 7 }); P(ell(0, -118, 30), { f: C.red, w: 8 }); }) });
    HD.add({ x: 940, y: 450, z: 7, art: A('axle', [-10, -20, 160, 20], function () { P(ln([0, 0], [150, 0]), { s: C.iron, w: 22 }); }) });
    ctx.say('mangle');
    var pts = [], turns = 2, last = -1;
    for (var i = 0; i <= turns * 16; i++) { var a = -1.571 + i / 16 * 6.283; pts.push([wheel.x + Math.cos(a) * 118, wheel.y + Math.sin(a) * 118]); }
    var told = false;
    await HD.trace(pts, { label: 'Turn the mangle handle round and round', ink: false, onMove: function (u) {
      wheel.rot = u * turns * 6.283; roll = u * turns * 6.283;
      wet.sy = Math.max(.01, 1 - u); wet.y = 420 - 226 * (1 - u); if (u > .98) wet.alpha = 0; out.alpha = u > .02 ? 1 : 0; out.sy = Math.max(.01, u);
      var n = Math.floor(u * 26); if (n !== last) { last = n; HD.puff('drop', 700 + (Math.random() - .5) * 340, 490, { n: 3, up: 10, fall: 900, life: 600, z: 23, spread: 60 }); HD.sound(n % 2 ? 'clunk' : 'splash'); }
      if (!told && u > .3) { told = true; ctx.say('squeeze'); k.theo.pose({ mouth: 'wow' }); }
    } });
    ctx.good(700, 620); k.maya.cheer(); k.theo.cheer(); await ctx.say('squeezed'); await HD.next();
  }

  // ---- 3. Peg out. The shirt that missed the mangle is still dripping: that is why the mangle mattered.
  async function peg(ctx) {
    var k = ctx.scene({ key: 'yard', sky: '#cfd9e2', y: 700, ground: C.green, maya: [200, 840, .72], theo: [1400, 840, .72], far: function () { for (var i = -3; i < 9; i++) HD.draw.brick(100 + i * 290, 700, 250, 150, { floors: 1 }); P(poly([-700, 700], [-700, 560], [2300, 560], [2300, 700]), { f: '#d29b5f', s: C.timber, w: 8 }); } });
    HD.add({ z: 6, art: A('line', [220, 180, 1380, 800], function () { [270, 1330].forEach(function (x) { P(ln([x, 790], [x, 240]), { s: C.timber, w: 26 }); }); P(cr([[270, 252], [800, 290], [1330, 252]]), { w: 6 }); }) });
    var sun = HD.add({ art: HD.pics.sun, x: 1180, y: 150, z: 3, alpha: 0 }), cloud = HD.add({ art: HD.pics.cloud, x: 1190, y: 160, z: 4, sx: 1.6, ringR: 100 });
    HD.add({ art: basket, x: 800, y: 850, z: 20, sx: 1.1 });
    var good = HD.add({ x: 720, y: 590, z: 24, sx: .9, art: flat, ringR: 80 }), bad = HD.add({ x: 900, y: 600, z: 23, sx: .9, art: soggyB, ringR: 80 });
    var spot = function (x) { return HD.add({ x: x - 100, y: 260, w: 200, h: 220, z: 1 }); }, spots = [spot(560), spot(1040)];
    function peggy(x, y) { return HD.add({ x: x, y: y, z: 30, art: A('peg', [-12, -34, 12, 24], function () { P(poly([-9, -28], [9, -28], [7, 20], [-7, 20]), { f: C.straw, s: C.brown, w: 5 }); P(ln([-8, -6], [8, -6]), { s: C.iron, w: 4 }); }) }); }
    ctx.say('peg');
    await HD.drag({ items: [good, bad], labels: ['The mangled shirt', 'The soggy shirt'], targets: spots, targetLabels: ['On the line', 'On the line'], showTargets: true, once: true, near: 260,
      at: function (it, tg) { return [tg.x + 100, 274]; },
      onDrop: function (it, tg) { peggy(it.x - 40, 276); peggy(it.x + 40, 276); it.z = 10; HD.sound('clunk'); } });
    var drip = true; HD.every(function () { if (!drip) return true; if (Math.random() < .09) HD.puff('drop', bad.x + (Math.random() - .5) * 120, 450, { n: 1, up: 0, fall: 900, life: 650, push: 0 }); });
    ctx.say('sun'); await HD.tap(cloud, 'Push the cloud away'); HD.sound('whoosh'); sun.alpha = 1; HD.pop(sun); await HD.move(cloud, { x: 1700 }, 900, 'in');
    HD.scene.top = '#c5e8fb';
    good.idle = function (a, t) { a.rot = HD.calm ? 0 : Math.sin(t / 300) * .08; }; HD.sound('paper');
    await HD.wait(900); k.theo.pose({ mouth: 'oh' }); HD.wobble(bad); await ctx.say('dry'); drip = false; await HD.next();
  }

  // ---- 4. A twin tub, then a machine of today
  async function machines(ctx) {
    var k = ctx.scene(Object.assign({ key: 'twin', maya: [260, 850, .72], theo: [1340, 850, .72] }, scullery(740)));
    var spinning = false;
    HD.add({ x: 800, y: 820, z: 8, art: A('twin', [-370, -500, 420, 14], function () { P(poly([-320, 0], [-320, -330], [320, -330], [320, 0]), { f: '#f4efe2', w: 10 }); P(ln([0, -326], [0, -4]), { w: 6 }); [-160, 160].forEach(function (x) { P(ell(x, -330, 132, 40), { f: x < 0 ? C.sky : C.iron, w: 9 }); }); P(cr([[322, -250], [380, -240], [372, -80], [400, -20]]), { s: C.dkgrey, w: 24 }); P(ell(-260, -40, 20), { f: C.red, w: 6 }); P(ell(260, -40, 20), { f: C.blue, w: 6 }); TX('wash', -160, -150, { size: 50 }); TX('spin', 160, -150, { size: 50 }); }) });
    var cl = [['r', C.red, 560], ['b', C.blue, 650], ['g', C.green, 740]].map(function (c, i) { return HD.add({ x: c[2], y: 480 - (i % 2) * 40, z: 20 + i, sx: .62, ringR: 62, art: shirt('tt' + c[0], c[1], false, 2) }); });
    var bubbles = true; HD.every(function () { if (!bubbles) return true; if (Math.random() < .07) HD.puff('steam', 640, 490, { n: 1, up: 70, size: .6, spread: 180 }); });
    await ctx.say('twin');
    var drum = HD.add({ x: 960, y: 490, w: 100, h: 60, z: 1 });
    ctx.say('lift');
    await HD.drag({ items: cl, labels: ['Wet red shirt', 'Wet blue shirt', 'Wet green shirt'], targets: [drum], targetLabels: ['The spinner'], showTargets: true, near: 160,
      at: function (it) { return [930 + cl.indexOf(it) * 50, 440]; }, onDrop: function (it) { HD.sound('splash'); HD.puff('drop', it.x, 500, { n: 6, up: 120, fall: 600, life: 600 }); HD.move(it, { sx: .4, sy: .4 }, 200); } });
    bubbles = false;
    var lid = HD.add({ x: 960, y: 330, z: 40, ringR: 90, art: A('lid', [-150, -50, 150, 46], function () { P(ell(0, 0, 138, 40), { f: '#f4efe2', w: 9 }); P(ell(0, -8, 28, 13), { f: C.dkgrey, w: 6 }); }) });
    ctx.say('lid'); await HD.tap(lid, 'Shut the lid and spin');
    await HD.move(lid, { y: 490 }, 320, 'in'); HD.sound('clunk'); HD.remove(cl);
    for (var i = 0; i < 9; i++) { HD.sound('engine'); HD.shake(6); HD.puff('drop', 1195, 800, { n: 5, up: 60, fall: 700, life: 500, push: 160 }); await HD.wait(180); }
    await ctx.say('spun'); await HD.next();

    // today
    k = ctx.scene({ key: 'today', sky: '#dff1fb', y: 740, ground: '#c9c4bb', groundLine: C.dkgrey, maya: [260, 850, .72], theo: [1340, 850, .72] });
    var turn = 0;
    HD.add({ x: 800, y: 810, z: 8, art: A('washer', [-230, -520, 230, 14], function () { P(poly([-200, 0], [-200, -500], [200, -500], [200, 0]), { f: '#ffffff', w: 10 }); P(ln([-200, -400], [200, -400]), { w: 6 }); P(poly([-170, -475], [-30, -475], [-30, -425], [-170, -425]), { f: C.tin, w: 5 }); P(ell(0, -200, 150), { f: C.tin, w: 10 }); P(ell(0, -200, 110), { f: '#cfe6ee', w: 9 }); }) });
    var inside = HD.add({ x: 800, y: 610, z: 9, art: A('tumble', [-95, -95, 95, 95], function () { [[C.red, -35, -30], [C.blue, 40, -5], [C.yellow, -10, 40]].forEach(function (c) { P(bumpy(c[1], c[2], 42, 30, .2, 5), { f: c[0], w: 6 }); }); P(ln([-70, 40], [-40, 66]), { s: C.white, w: 7 }); }) });
    var btn = HD.add({ x: 895, y: 360, z: 20, ringR: 60, art: A('button', [-34, -34, 34, 34], function () { P(ell(0, 0, 28), { f: C.green, w: 7 }); P(ell(0, 0, 11), { s: C.white, w: 5 }); }) });
    ctx.say('now'); await HD.tap(btn, 'Press the start button');
    var on = true; inside.idle = function (a, t) { if (on) { a.rot = t / 220; } }; HD.every(function (dt) { if (!on) return true; turn += dt; if (turn > 500) { turn = 0; HD.sound('splash'); } });
    k.maya.cheer(); await k.maya.walk(440, 500); k.theo.cheer(); await k.theo.walk(1160, 500);
    await ctx.say('time'); HD.jump(k.maya, 70); HD.jump(k.theo, 90); await HD.next(); on = false;
  }

  // ---- 5. The coal fire: paper, then sticks, then coal. A grown-up lights it.
  async function fire(ctx) {
    var k = ctx.scene({ key: 'parlour', sky: '#c9cfe0', y: 700, ground: '#b77a52', groundLine: C.timber, maya: [270, 850, .72], theo: [1360, 850, .72], far: function () { for (var x = -600; x < 2300; x += 130) P(ln([x, -400], [x, 690]), { s: '#b9bfd6', w: 16 }); }, more: function () { P(ell(800, 840, 430, 55), { f: '#c4543a', s: '#6d2a1c', w: 7 }); } });
    HD.add({ x: 800, y: 710, z: 6, art: A('hearth', [-330, -520, 330, 60], function () { P(poly([-260, 0], [-260, -430], [260, -430], [260, 0]), { f: C.brick, s: '#6d2a1c', w: 10 }); P(poly([-300, -430], [-300, -478], [300, -478], [300, -430]), { f: C.brown, s: C.timber, w: 9 }); P(cr([[-170, 0], [-170, -240], [0, -320], [170, -240], [170, 0]]), { f: '#2a1a14', w: 9 }); P(poly([-300, 0], [300, 0], [320, 44], [-320, 44]), { f: C.stone, w: 8 }); P(ln([-130, -20], [130, -20]), { s: C.iron, w: 12 }); [-110, -55, 0, 55, 110].forEach(function (x) { P(ln([x, -20], [x, 0]), { s: C.iron, w: 8 }); }); }) });
    var dad = HD.person(DAD, { x: 1180, y: 790, sc: .8, z: 20 });
    k.maya.pose({ mouth: 'oh', lh: [30, -190], rh: [-30, -190] }); k.theo.pose({ mouth: 'oh', lh: [30, -190], rh: [-30, -190] });
    var things = [
      HD.add({ x: 470, y: 850, z: 30, sx: 1.3, ringR: 90, art: A('coal', [-90, -90, 90, 14], function () { [[-42, -22, 34], [34, -24, 38], [-4, -56, 33]].forEach(function (c) { P(bumpy(c[0], c[1], c[2], c[2] * .75, .15, 5), { f: '#3a3a40', w: 7 }); P(ln([c[0] - 10, c[1] - 8], [c[0] + 6, c[1] - 14]), { s: C.grey, w: 5 }); }); }) }),
      HD.add({ x: 700, y: 862, z: 30, sx: 1.3, ringR: 90, art: A('paper', [-80, -80, 80, 14], function () { P(bumpy(0, -34, 62, 36, .2, 7), { f: '#fffaf0', w: 6 }); [-48, -34, -20].forEach(function (y) { P(ln([-34, y], [30, y - 4]), { s: C.grey, w: 4 }); }); }) }),
      HD.add({ x: 930, y: 854, z: 30, sx: 1.3, ringR: 90, art: A('kindling', [-100, -70, 100, 14], function () { [0, 1, 2, 3].forEach(function (i) { P(ln([-84 + i * 8, -6 - i * 14], [78 - i * 6, -16 - i * 11]), { s: i % 2 ? C.brown : C.timber, w: 13 }); }); }) })
    ];
    var want = [things[1], things[2], things[0]], placed = 0, high = [680, 660, 645], names = { };
    var grate = HD.add({ x: 660, y: 520, w: 280, h: 190, z: 1 });
    await ctx.say('cold'); ctx.say('lay');
    await HD.drag({ items: [things[1], things[2], things[0]], labels: ['Crumpled newspaper', 'Sticks', 'Coal'], targets: [grate], targetLabels: ['The grate'], showTargets: true, near: 170,
      accept: function (it) { return it === want[placed]; }, onMiss: function () { HD.wobble(dad); ctx.say(placed ? (placed === 1 ? 'sticks' : 'coalno') : 'paper'); },
      at: function () { return [800, high[placed] + 20]; },
      onDrop: function (it) { it.z = 10 + placed; placed++; HD.sound('clunk'); HD.puff('dust', 800, 670, { n: 4 }); } });
    var match = HD.add({ x: 1078, y: 615, z: 40, art: A('match', [-50, -90, 50, 50], function () { P(ln([22, 36], [-14, -34]), { s: C.straw, w: 12 }); P(tear(-18, -36, 18, 48), { f: C.orange, s: C.yellow, w: 5 }); }) });
    dad.pose({ lh: [-130, -200] }); HD.pop(match); ctx.say('match'); await HD.tap(dad, 'Ask Dad to light the fire');
    await Promise.all([dad.walk(1050, 500), HD.move(match, { x: 948 }, 500, 'line')]); await HD.move(match, { x: 860, y: 660 }, 500); HD.remove(match); HD.sound('whoosh');
    var f = HD.fire(800, 686, .1, 16); await HD.move(f, { base: .9 }, 900, 'out'); HD.sound('crackle'); var stop = HD.loop('crackle', 700);
    HD.add({ z: 2, paint: function (g) { var r = g.createRadialGradient(800, 620, 40, 800, 620, 900); r.addColorStop(0, 'rgba(255,170,60,.6)'); r.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = r; g.fillRect(-700, -400, 3000, 1800); } });
    HD.pop(HD.add({ x: 800, y: 742, z: 19, art: A('guard', [-230, -270, 230, 14], function () { for (var i = 0; i < 13; i++) P(ln([-186 + i * 31, -216], [-186 + i * 31, -8]), { s: C.dkgrey, w: 4 }); [-150, -80].forEach(function (y) { P(ln([-200, y], [200, y]), { s: C.dkgrey, w: 4 }); }); P(poly([-205, 0], [-205, -225], [205, -225], [205, 0]), { s: C.gold, w: 11 }); }) }));
    dad.walk(1180, 500).then(function () { dad.face(-1).pose({ lh: null, mouth: 'grin' }); });
    k.maya.pose({ mouth: 'grin', lh: null, rh: [120, -200] }); k.theo.pose({ mouth: 'grin', lh: null, rh: [120, -200] }); await Promise.all([k.maya.walk(430, 500), k.theo.walk(1020 - 0, 700)]); k.maya.face(1); k.theo.face(-1);
    await ctx.say('warm'); await ctx.say('smog'); stop(); await HD.next();
  }

  // ---- 6. Two kitchens: what is new today, and what is the same?
  async function kitchens(ctx) {
    ctx.scene({ key: 'two', sky: '#f4e6c8', y: 720, ground: C.floor, groundLine: C.brown, far: function () { P(poly([810, -500], [2300, -500], [2300, 720], [810, 720]), { f: '#dff1fb', s: '#dff1fb', w: 2, flat: true }); P(ln([800, -500], [800, 1400]), { w: 16 }); TX('THEN', 410, 170, { size: 70, c: C.red }); TX('NOW', 1190, 170, { size: 70, c: C.dkgreen }); } });
    var put = function (art, x, y, z) { return HD.add({ art: art, x: x, y: y, z: z || 10 }); };
    var larder = put(A('larder', [-90, -420, 90, 14], function () { P(poly([-74, 0], [-74, -400], [74, -400], [74, 0]), { f: C.dkgreen, w: 8 }); P(ln([0, -396], [0, -4]), { w: 5 }); for (var i = 0; i < 4; i++) { P(ell(-37, -340 + i * 14, 6), { f: C.ink, w: 3 }); P(ell(37, -340 + i * 14, 6), { f: C.ink, w: 3 }); } dot(-12, -200, 8); dot(12, -200, 8); }), 125, 790);
    var tubm = put(A('tubmangle', [-130, -330, 130, 14], function () { [-70, 70].forEach(function (x) { P(ln([x, -300], [x, -100]), { s: C.iron, w: 15 }); }); [-270, -242].forEach(function (y) { P(poly([-78, y], [78, y], [78, y + 24], [-78, y + 24]), { f: '#d29b5f', s: C.timber, w: 5 }); }); P(ell(98, -250, 34), { s: C.iron, w: 9 }); P(ln([98, -284], [98, -216]), { s: C.iron, w: 5 }); P(ln([64, -250], [132, -250]), { s: C.iron, w: 5 }); P(poly([-44, -222], [44, -222], [52, -150], [-52, -150]), { f: C.yellow, w: 5 }); P(poly([-112, -112], [112, -112], [88, 0], [-88, 0]), { f: C.tin, w: 8 }); }), 505, 800);
    var coal = put(A('scuttle', [-100, -200, 100, 14], function () { P(ln([10, -120], [70, -184]), { s: C.iron, w: 9 }); [[-30, -104], [14, -112], [44, -96]].forEach(function (c) { P(bumpy(c[0], c[1], 26, 20, .15, 5), { f: '#3a3a40', w: 6 }); }); P(poly([-74, -94], [78, -94], [56, 0], [-56, 0]), { f: C.iron, w: 8 }); }), 715, 850, 12);
    var sinkArt = function () { P(ln([-90, -90], [-90, 0]), { s: C.iron, w: 14 }); P(ln([90, -90], [90, 0]), { s: C.iron, w: 14 }); P(poly([-112, -180], [112, -180], [104, -86], [-104, -86]), { f: '#ffffff', w: 8 }); P(ln([-40, -186], [-40, -236], [4, -236], [4, -214]), { s: C.iron, w: 11 }); };
    put(A('sink', [-130, -260, 130, 14], sinkArt), 680, 730, 6);
    var kettle = A('kettle', [-70, -110, 80, 8], function () { P(cr([[-40, -70], [0, -106], [40, -70]]), { s: C.ink, w: 9 }); P(cr([[-52, 0], [-50, -52], [0, -76], [50, -52], [52, 0], [-52, 0]]), { f: C.tin, w: 7 }); P(ln([44, -30], [74, -60]), { s: C.iron, w: 14 }); });
    var cooker = put(A('cooker', [-90, -200, 90, 14], function () { [-58, 58].forEach(function (x) { P(ln([x, -50], [x, 0]), { s: C.ink, w: 14 }); }); P(poly([-76, -180], [76, -180], [76, -46], [-76, -46]), { f: C.cream, w: 8 }); P(poly([-50, -140], [50, -140], [50, -70], [-50, -70]), { s: C.dkgrey, w: 6 }); [-40, 0, 40].forEach(function (x) { dot(x, -162, 7); }); }), 305, 790, 9);
    var kettle1 = put(kettle, 305, 610, 11);
    var fridge = put(A('fridge', [-100, -430, 100, 14], function () { P(poly([-82, 0], [-82, -410], [82, -410], [82, 0]), { f: '#ffffff', w: 9 }); P(ln([-82, -270], [82, -270]), { w: 6 }); P(ln([54, -370], [54, -300]), { s: C.iron, w: 11 }); P(ln([54, -240], [54, -150]), { s: C.iron, w: 11 }); P(poly([-54, -370], [-4, -370], [-4, -320], [-54, -320]), { f: C.yellow, w: 4 }); }), 920, 770);
    var washer = put(A('washer-s', [-100, -240, 100, 14], function () { P(poly([-88, 0], [-88, -220], [88, -220], [88, 0]), { f: '#ffffff', w: 9 }); P(ln([-88, -172], [88, -172]), { w: 5 }); P(ell(0, -86, 62), { f: C.tin, w: 8 }); P(ell(0, -86, 42), { f: C.sky, w: 6 }); dot(56, -196, 10, C.green); }), 1110, 790);
    var rad = put(A('radiator', [-110, -190, 110, 14], function () { for (var i = 0; i < 6; i++) P(poly([-96 + i * 33, -170], [-72 + i * 33, -170], [-72 + i * 33, -20], [-96 + i * 33, -20]), { f: '#ffffff', w: 6 }); P(ln([-96, -150], [93, -150]), { w: 6 }); P(ln([-96, -40], [93, -40]), { w: 6 }); P(ln([-80, -20], [-80, 0]), { s: C.iron, w: 10 }); P(ln([78, -20], [78, 0]), { s: C.iron, w: 10 }); }), 1290, 790);
    put(A('counter', [-150, -20, 150, 20], function () { P(poly([-140, -12], [140, -12], [140, 12], [-140, 12]), { f: C.brown, s: C.timber, w: 6 }); }), 1180, 440, 6);
    var kettle2 = put(A('kettle-now', [-70, -130, 80, 8], function () { P(cr([[-46, -30], [-78, -60], [-42, -96]]), { s: C.ink, w: 10 }); P(poly([-44, 0], [-36, -110], [36, -110], [44, 0]), { f: C.red, w: 7 }); P(ln([38, -96], [66, -110]), { s: C.red, w: 14 }); P(ln([-18, -116], [18, -116]), { s: C.ink, w: 12 }); }), 1180, 428, 11);
    var old = [larder, tubm, coal, kettle1], now = [fridge, washer, rad, kettle2], line = ['fridge', 'washer', 'radiator', 'kettle'], homes = old.map(function (o) { return [o.x, o.y, o.sx]; });
    ctx.say('two');
    await HD.drag({ items: old, labels: ['The larder', 'The tub and mangle', 'The coal scuttle', 'The old kettle'], targets: now, targetLabels: ['The fridge', 'The washing machine', 'The radiator', 'The new kettle'], near: 130, accept: function (o, n) { return old.indexOf(o) === now.indexOf(n); }, onMiss: function () { ctx.say('notjob'); },
      onDrop: function (o, n) { var i = old.indexOf(o); HD.sound(i === 3 ? 'bell' : 'ding'); if (i === 3) HD.puff('steam', 1246, 300, { n: 5 }); HD.wobble(n); HD.move(o, { x: homes[i][0], y: homes[i][1] }, 600); return ctx.say(line[i]); } });
    await HD.next();
  }

  function mangleSmall() { [-72, 72].forEach(function (x) { P(ln([x, -76], [x, 52], [x * 1.25, 92]), { s: C.iron, w: 17 }); }); P(ln([-72, -74], [72, -74]), { s: C.iron, w: 12 }); [-48, -8].forEach(function (y) { P(poly([-78, y], [74, y], [74, y + 36], [-78, y + 36]), { f: '#d29b5f', s: C.timber, w: 6 }); }); P(ell(98, -12, 32), { s: C.iron, w: 10 }); P(ln([98, -44], [98, 20]), { s: C.iron, w: 5 }); P(ln([66, -12], [130, -12]), { s: C.iron, w: 5 }); P(ell(98, -44, 10), { f: C.red, w: 5 }); }
  var pancakes = function () { [34, 14, -6].forEach(function (y) { P(ell(0, y, 68, 17), { f: C.bronze, s: C.timber, w: 6 }); }); P(bumpy(0, -16, 26, 9, .15, 5), { f: C.yellow, w: 4 }); };

  HD.place({
    slug: 'homes',
    L: {
      q: 'What is this thing with two rollers and a big wheel?', guess: 'I know! It’s a machine for making flat pancakes!',
      wash: 'It’s washday in the 1950s. Press and hold the tap to fill the tub.', soap: 'A muddy shirt! Scrub it up and down on the washboard.', clean: 'All clean! It was hard work, and mostly mums did it then.',
      mangle: 'Now it’s soaking wet. This is a mangle. Turn the wheel, and keep fingers away!', squeeze: 'Look! The rollers squeeze the water out.', squeezed: 'Out it comes, flat and much drier.',
      peg: 'Peg out both shirts. The pink one missed the mangle!', sun: 'Now tap the cloud, and let the sun come out.', dry: 'The yellow shirt is flapping. The pink one is still dripping!',
      twin: 'From the 1950s, twin tubs became popular. They had two tubs.', lift: 'One tub washes, one spins. Lift the wet shirts across!', lid: 'Now tap the lid to spin them.', spun: 'Whirr! Less hard work, but someone still had to lift.',
      now: 'Today, one machine washes and spins. Press the button!', time: 'And while it works, there’s time to play!',
      cold: 'Brr! In the 1950s, many homes had a coal fire to keep one room warm.', lay: 'Lay the fire. Paper first, then sticks, then coal.', paper: 'Paper goes first. It catches easily.', sticks: 'Next come the sticks, on top of the paper.', coalno: 'Now the coal goes on top.',
      match: 'Fire can burn, so only grown-ups light it. Tap Dad to ask him!', warm: 'Lovely and warm! The fireguard keeps us safe.', smog: 'Smoke from lots of coal fires, mixed with fog, made some people very poorly.',
      two: 'Drag each old thing to the new one that does its job.', notjob: 'Hmm, that does a different job. Try another!', fridge: 'A fridge keeps food cold. Many homes used a cool cupboard, a larder.', washer: 'A washing machine. No tub and mangle now!', radiator: 'A radiator. It warms the room with no coal to carry.', kettle: 'A kettle! We still boil water in one. Some things stay.',
      clue: 'How do we know about washday? Which of these are real clues?', c1: 'A toy mangle from the 1950s, kept in a museum.', c2: 'An old twin tub, with its two lids.', c3: 'Someone who was little then, and remembers washday.', c4: 'A squashy washing pod, from washday in 1955.', c4no: 'It can’t be! People washed with soap flakes and powder then.',
      answer: 'No pancakes, Theo! It’s a mangle. It squeezed water out of the washing.', end: 'You are a real history detective!'
    },
    ask: { thing: A('ask', [-150, -110, 150, 110], mangleSmall), y: 560, sc: 2, q: 'q', guess: 'guess', guessPic: pancakes },
    steps: [wash, mangle, peg, machines, fire, kitchens],
    clues: { say: 'clue', cards: [
      { label: 'A toy mangle', say: 'c1', real: true, pic: function () { at(-18, 4, 1.1, mangleSmall); } },
      { label: 'A twin tub', say: 'c2', real: true, pic: function () { P(poly([-120, 110], [-120, -50], [120, -50], [120, 110]), { f: '#f4efe2', w: 8 }); P(ln([0, -46], [0, 106]), { w: 5 }); [-60, 60].forEach(function (x) { P(ell(x, -56, 50, 16), { f: C.tin, w: 6 }); P(ell(x, -66, 16, 7), { f: C.dkgrey, w: 4 }); }); P(ell(-90, 80, 11), { f: C.red, w: 4 }); P(ell(90, 80, 11), { f: C.blue, w: 4 }); } },
      { label: 'Someone who remembers', say: 'c3', real: true, pic: function () { at(0, 290, .85, function () { HD.figure({ wear: 'tunic', c: C.blue, hair: C.tin, do: 'bald', beard: C.tin, glasses: true, skin: HD.SKIN[1] }, { mouth: 'grin' }); }); } },
      { label: 'A washing pod', say: 'c4', real: false, why: 'c4no', pic: function () { P(bumpy(0, 4, 118, 82, .05, 10), { f: '#dff1fb', w: 8 }); P(cr([[-92, 0], [-60, -52], [0, -60], [4, 0], [0, 60], [-60, 58]]) + 'Z', { f: C.blue, w: 5 }); P(cr([[92, 0], [60, -52], [10, -58], [12, 0], [10, 60], [60, 58]]) + 'Z', { f: C.green, w: 5 }); P(cr([[-66, -26], [-44, -40], [-22, -42]]), { s: '#ffffff', w: 9 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
