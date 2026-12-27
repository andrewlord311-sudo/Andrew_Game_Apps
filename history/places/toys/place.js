/* The toy cupboard, the 1960s. Facts: channel/projects/history-world/research/facts/toys.md
   What the child does: opens the cupboard and meets each toy by name, winds the tin robot's spring (more turns, further walk), twists and whips a
   spinning top, flicks marbles into a chalk ring, plays hopscotch in the street, then matches today's toys to old ones. */
(function () {
  var A = function (k, box, fn, o) { return HD.art('toys-' + k, box, fn, o); };
  var CHALK = '#ffffff';

  // ---- the toys, each drawn with its foot at (0,0)
  function robotBody(coil, step, newer) {
    var tin = newer ? '#eef1f5' : C.tin, body = newer ? C.pink : C.blue;
    [-1, 1].forEach(function (k) { var up = step === (k < 0 ? 1 : 2) ? 12 : 0; P(poly([k * 14, -48], [k * 48, -48], [k * 48, -8 - up], [k * 14, -8 - up]), { f: tin, s: C.dkgrey, w: 6 }); P(poly([k * 8, -18 - up], [k * 58, -18 - up], [k * 62, -up], [k * 8, -up]), { f: C.red, w: 6 }); });
    P(poly([-62, -148], [62, -148], [58, -46], [-58, -46]), { f: body, w: 7 });
    [-1, 1].forEach(function (k) { P(ln([k * 62, -128], [k * 86, -104], [k * 84, -70]), { s: C.ink, w: 22 }); P(ln([k * 62, -128], [k * 86, -104], [k * 84, -70]), { s: tin, w: 13 }); P(cr([[k * 74, -66], [k * 84, -52], [k * 96, -66]]), { s: C.red, w: 10 }); });
    P(poly([-48, -224], [48, -224], [48, -154], [-48, -154]), { f: tin, w: 7 });
    [-22, 22].forEach(function (x) { P(ell(x, -198, 13), { f: newer ? C.sky : C.yellow, w: 5 }); dot(x, -198, 4); });
    P(poly([-26, -178], [26, -178], [26, -164], [-26, -164]), { f: C.white, w: 4 }); [-13, 0, 13].forEach(function (x) { P(ln([x, -178], [x, -164]), { w: 3 }); });
    P(ln([0, -224], [0, -248]), { w: 6 }); P(ell(0, -254, 10), { f: C.red, w: 5 });
    if (newer) { [-28, 0, 28].forEach(function (x, i) { P(ell(x, -98, 12), { f: [C.green, C.yellow, C.sky][i], w: 5 }); }); }
    else { P(ell(0, -97, 41), { f: '#fffaf0', w: 7 }); var turns = 1.6 + coil * 1.1, R0 = 33 - coil * 6, pts = []; for (var i = 0; i <= turns * 12; i++) { var a = i / 12 * 6.283, r = 3 + (R0 - 3) * i / (turns * 12); pts.push([Math.cos(a) * r, -97 + Math.sin(a) * r]); } P(cr(pts), { s: C.iron, w: 4.5 }); }
  }
  function robot(coil, step) { return A('robot-' + coil + '-' + step, [-105, -270, 105, 8], function () { robotBody(coil, step); }); }
  var keyArt = A('key', [-48, -48, 48, 48], function () { P(ln([0, 0], [0, 30]), { s: C.iron, w: 10 }); [-1, 1].forEach(function (k) { P(ell(k * 21, 0, 19, 16), { f: C.gold, s: '#8a6a10', w: 7 }); dot(k * 21, 0, 5, '#8a6a10'); }); });
  var sideKey = function () { at(78, -100, 1, function () { P(ln([-18, 0], [8, 0]), { s: C.iron, w: 9 }); [-1, 1].forEach(function (k) { P(ell(22, k * 17, 13, 16), { f: C.gold, s: '#8a6a10', w: 6 }); }); }); };

  function topShape(spin) {
    P(ln([0, -150], [0, -206]), { s: C.timber, w: 18 }); P(ell(0, -210, 17, 12), { f: C.brown, w: 6 });
    var body = [[-20, -156], [-88, -126], [-92, -98], [-52, -56], [-10, -10], [0, 2], [10, -10], [52, -56], [92, -98], [88, -126], [20, -156], [-20, -156]];
    P(cr(body), { f: C.red, s: '#8a1f15', w: 8 });
    if (spin) { P(cr([[-84, -121], [0, -108], [84, -121]]), { s: C.orange, w: 14 }); P(cr([[-72, -82], [0, -70], [72, -82]]), { s: C.yellow, w: 15 }); P(cr([[-42, -47], [0, -40], [42, -47]]), { s: C.orange, w: 11 }); [-1, 1].forEach(function (k) { P(cr([[k * 112, -130], [k * 126, -98], [k * 108, -68]]), { s: C.grey, w: 6 }); P(cr([[k * 132, -118], [k * 144, -96], [k * 134, -76]]), { s: C.grey, w: 5 }); }); }
    else { [[-60, -104, C.yellow], [-18, -92, C.blue], [28, -94, C.yellow], [66, -106, C.blue], [-32, -58, C.green], [20, -54, C.green]].forEach(function (d) { P(ell(d[0], d[1], 14, 17), { f: d[2], w: 4 }); }); }
  }
  var topStill = A('top', [-155, -228, 155, 12], function () { topShape(false); }), topSpin = A('top-spin', [-155, -228, 155, 12], function () { topShape(true); }, { frames: 3 });
  function marble(c, c2) { return A('marble' + c, [-34, -34, 34, 34], function () { P(ell(0, 0, 27), { f: c, w: 6 }); P(cr([[-15, 9], [0, -2], [6, -17], [15, -12]]), { s: c2, w: 8 }); P(cr([[-15, -6], [-10, -15], [-2, -18]]), { s: C.white, w: 5 }); }); }
  var MARBLES = [marble(C.sky, C.blue), marble(C.green, C.yellow), marble(C.pink, C.red)];
  var jar = A('jar', [-80, -150, 80, 8], function () { P(cr([[-46, -128], [-70, -96], [-68, -20], [-48, 0], [48, 0], [68, -20], [70, -96], [46, -128], [-46, -128]]), { f: '#e4f3fa', s: C.iron, w: 7 }); [[-38, -26, C.red], [4, -24, C.green], [40, -30, C.blue], [-18, -62, C.yellow], [26, -66, C.purple]].forEach(function (m) { P(ell(m[0], m[1], 21), { f: m[2], w: 5 }); dot(m[0] - 7, m[1] - 8, 5, C.white); }); P(ln([-48, -136], [48, -136]), { s: C.iron, w: 14 }); });
  function brick(x, y, w, c) { P(poly([x, y], [x, y - 36], [x + w, y - 36], [x + w, y]), { f: c, w: 6 }); for (var i = 0; i < w / 34 - .5; i++) P(poly([x + 7 + i * 34, y - 36], [x + 7 + i * 34, y - 49], [x + 27 + i * 34, y - 49], [x + 27 + i * 34, y - 36]), { f: c, w: 5 }); }
  var bricks = A('bricks', [-90, -150, 90, 10], function () { brick(-68, 0, 68, C.red); brick(2, 0, 68, C.blue); brick(-34, -38, 68, C.yellow); brick(-34, -76, 68, C.red); });
  var newBricks = A('bricks-new', [-100, -170, 100, 10], function () { brick(-80, 0, 102, C.green); brick(24, 0, 68, C.pink); brick(-64, -38, 68, C.sky); P(poly([6, -38], [6, -74], [40, -100], [72, -74], [72, -38]), { f: C.orange, w: 6 }); P(ell(-30, -100, 24), { f: C.purple, w: 6 }); P(ell(40, -126, 17), { f: C.yellow, w: 6 }); });
  function ropeShape(h1, h2) { P(cr([[-56, -112], [-86, -30], [-30, -2], [30, -2], [86, -30], [56, -112]]), { s: C.brown, w: 8 }); [-1, 1].forEach(function (k) { P(ln([k * 56, -112], [k * 46, -156]), { s: C.ink, w: 26 }); P(ln([k * 56, -112], [k * 46, -156]), { s: h1, w: 16 }); P(ln([k * 54, -122], [k * 52, -130]), { s: h2, w: 18 }); }); }
  var rope = A('rope', [-100, -170, 100, 12], function () { ropeShape('#d29b5f', C.red); });
  var newRope = A('rope-new', [-100, -170, 100, 12], function () { ropeShape(C.pink, C.purple); });
  var newRobot = A('robot-new', [-105, -270, 105, 8], function () { robotBody(0, 0, true); });
  var teddy = A('teddy', [-90, -220, 90, 10], function () { var f = C.bronze; [-1, 1].forEach(function (k) { P(ell(k * 34, -22, 30, 22), { f: f, w: 6 }); P(ell(k * 54, -90, 17, 34), { f: f, w: 6 }); P(ell(k * 38, -188, 19), { f: f, w: 6 }); }); P(ell(0, -74, 46, 54), { f: f, w: 7 }); P(ell(0, -156, 46, 40), { f: f, w: 7 }); P(ell(0, -142, 22, 17), { f: C.cream, w: 5 }); dot(-17, -166, 6); dot(17, -166, 6); dot(0, -148, 7); P(cr([[-8, -138], [0, -132], [8, -138]]), { w: 4 }); P(poly([-24, -118], [0, -108], [24, -118], [24, -98], [0, -108], [-24, -98]), { f: C.red, w: 5 }); });

  function name(text, x, y, size) { return HD.add({ x: x, y: y, z: 60, art: A('name-' + text + (size || 0), [-190, -52, 190, 24], function () { var s = size || 40, w = text.length * s * .3 + 22; P(poly([-w, -s - 4], [w, -s - 4], [w, 14], [-w, 14]), { f: '#ffffff', w: 5, flat: true }); TX(text, 0, 0, { size: s }); }, { frames: 1 }) }); }

  // the front room, the 1960s
  function room(floor) { return { sky: '#f3dfb4', y: floor, ground: C.floor, groundLine: C.brown, far: function () { for (var i = -5; i < 18; i++) for (var r = 0; r < 5; r++) P(ell(i * 150 + (r % 2) * 75, 60 + r * 130, 15, 22), { f: r % 2 ? '#e8b96a' : '#cfd9a0', w: 0, flat: true }); P(ln([-700, floor - 26], [2300, floor - 26]), { s: C.brown, w: 10 }); }, more: function () { for (var i = 0; i < 5; i++) P(ln([-720, floor + 50 + i * 65], [2300, floor + 52 + i * 65]), { s: '#a87640', w: 4 }); } }; }
  // the street: brick terraced houses
  function street(y) { return { sky: '#bfe3f8', y: y, ground: '#c9c4bb', groundLine: C.dkgrey, far: function () { for (var i = -3; i < 9; i++) HD.draw.brick(130 + i * 270, y, 250, 210, { door: [C.blue, C.dkgreen, C.red][(i + 3) % 3] }); }, more: function () { for (var i = -4; i < 14; i++) P(ln([i * 200, y + 6], [i * 200 - 90, y + 560]), { s: '#b0aaa0', w: 4 }); } }; }

  // ---- 1. Open the cupboard and meet the toys
  async function cupboard(ctx) {
    var k = ctx.scene(Object.assign({ key: 'cupboard', maya: [180, 860, .7], theo: [1420, 860, .7] }, room(800)));
    HD.add({ x: 800, y: 830, z: 4, art: A('cupboard', [-500, -780, 500, 20], function () { P(poly([-470, 0], [-470, -690], [470, -690], [470, 0]), { f: C.brown, s: C.timber, w: 12 }); P(poly([-430, -40], [-430, -670], [430, -670], [430, -40]), { f: '#f4e6c8', s: C.timber, w: 8 }); [-390, -60].forEach(function (y) { P(poly([-436, y], [436, y], [436, y + 24], [-436, y + 24]), { f: '#d29b5f', s: C.timber, w: 6 }); }); P(poly([-490, -690], [-470, -712], [470, -712], [490, -690]), { f: C.brown, s: C.timber, w: 9 }); }) });
    function door(side) { return HD.add({ x: 800 + side * 430, y: 790, z: 20, tapBox: side < 0 ? [0, -630, 430, 0] : [-430, -630, 0, 0], ringR: 90, art: A('door' + side, [-450, -690, 450, 14], function () { var d = -side; P(poly([0, 0], [0, -630], [d * 428, -630], [d * 428, 0]), { f: '#b5793f', s: C.timber, w: 10 }); P(poly([d * 50, -50], [d * 50, -580], [d * 378, -580], [d * 378, -50]), { s: C.timber, w: 6 }); P(ell(d * 394, -320, 18), { f: C.gold, s: C.timber, w: 6 }); }) }); }
    var doors = [door(-1), door(1)];
    ctx.say('open');
    while (doors.length) { var d = await HD.tap(doors, 'Open this cupboard door'); doors.splice(doors.indexOf(d), 1); HD.sound('clunk'); await HD.move(d, { sx: .14 }, 420, 'out'); }
    var put = function (art, x, y, sc) { return HD.add({ art: art, x: x, y: y, z: 12, sx: sc || 1 }); };
    var r = put(robot(1, 0), 610, 440, 1.05); HD.add({ x: 610, y: 440, z: 13, sx: 1.05, art: A('sidekey', [20, -150, 130, -50], sideKey) });
    var tp = put(topStill, 990, 440, 1.15), mb = put(jar, 500, 770, 1.25), rp = put(rope, 800, 768, 1.25), bk = put(bricks, 1110, 770, 1.3);
    var named = function (t, x, y) { return function (a) { HD.sound('pop'); name(t, x, y); return HD.wobble(a); }; };
    await ctx.say('look');
    await ctx.look([
      { a: r, label: 'The tin robot', say: 'robot', act: named('tin robot', 610, 492) },
      { a: tp, label: 'The spinning top', say: 'top', act: named('spinning top', 990, 492) },
      { a: mb, label: 'The marbles', say: 'marbles', act: named('marbles', 500, 822) },
      { a: rp, label: 'The skipping rope', say: 'rope', act: named('skipping rope', 800, 822) },
      { a: bk, label: 'The building bricks', say: 'bricks', act: named('LEGO bricks', 1110, 822) }
    ], { min: 5 });
  }

  // ---- 2. The tin robot: wind the spring. One turn goes a little way, three turns go a long way.
  async function wind(ctx) {
    var k = ctx.scene(Object.assign({ key: 'wind', maya: [800, 640, .66, 8], theo: [1010, 640, .66, 8] }, room(610)));
    var S = 1.4, Y = 800, STEP = 225, coil = 0, ph = 0;
    var bot = HD.add({ art: robot(0, 0), x: 300, y: Y, z: 30, sx: S, ringR: 150 }), key = HD.add({ art: keyArt, x: 0, y: 0, z: 31, sx: 1.25, idle: function (a) { a.x = bot.x + 131; a.y = bot.y - 140; } });
    key.idle(key);
    var ted = HD.add({ art: teddy, x: 1465, y: 700, z: 20 }); var tag = name('tin robot', 300, 862); tag.idle = function () { tag.x = bot.x; };
    async function turnKey(n) {
      var cx = key.x, cy = key.y, pts = [], last = 0;
      for (var i = 0; i <= n * 16; i++) { var a = -1.571 + i / 16 * 6.283; pts.push([cx + Math.cos(a) * 112, cy + Math.sin(a) * 112]); }
      await HD.trace(pts, { label: 'Turn the key round and round', ink: false, onMove: function (u) { key.rot = u * n * 6.283; var c = Math.min(n, Math.floor(u * n * 2 + .3) / 2); if (Math.floor(u * n * 10) !== last) { last = Math.floor(u * n * 10); HD.sound('tick'); } coil = Math.round(c); bot.art = robot(coil, 0); } });
      coil = n; bot.art = robot(n, 0); HD.sound('snap');
    }
    async function go(n) {
      await HD.tap(bot, 'Let go of the robot');
      var x0 = bot.x, d = STEP * n, ms = 900 * n + 300, t = 0, step = 0;
      var moving = true; HD.every(function (dt) { if (!moving) return true; t += dt; var s = Math.floor(t / 180) % 2 + 1; if (s !== step) { step = s; HD.sound('tick'); } var left = Math.ceil(n * (1 - t / ms)); bot.art = robot(Math.max(0, left), s); bot.rot = s === 1 ? -.055 : .055; key.rot = -t / 130; });
      await HD.move(bot, { x: x0 + d }, ms, 'line'); moving = false; bot.rot = 0; bot.art = robot(0, 0); coil = 0;
    }
    ctx.say('wind'); await turnKey(1);
    ctx.say('letgo'); await go(1);
    k.theo.pose({ mouth: 'oh' }); await ctx.say('short'); ctx.say('more'); await turnKey(3);
    k.theo.pose({ mouth: 'smile' }); ctx.say('tight'); await go(3);
    HD.wobble(ted); HD.sound('ding'); k.maya.cheer(); k.theo.cheer(); HD.cheer(1340, 420);
    await ctx.say('far'); await HD.next();
  }

  // ---- 3. The spinning top: twist it, keep it up with the whip, watch it wobble
  async function spin(ctx) {
    var k = ctx.scene(Object.assign({ key: 'spin', maya: [300, 800, .76], theo: [1310, 800, .76] }, room(640)));
    var speed = 0, ph = 0;
    var top = HD.add({ art: topStill, x: 800, y: 790, z: 30, sx: 1.7, rot: 1.05, ringR: 170 }); name('spinning top', 800, 862);
    ctx.say('twist');
    await HD.rub({ x: 520, y: 430, w: 560, h: 380, need: 1700, axis: 'x', label: 'Twist the top: rub side to side', onMove: function (u) { top.rot = 1.05 * (1 - u); if (Math.random() < .15) HD.sound('scribble'); } });
    speed = 1; top.art = topSpin; HD.sound('whoosh');
    top.idle = function (a, t) { a.rot = Math.sin(t / 110) * (speed > .7 ? .015 : .3 * (1 - speed)); };
    var running = true; HD.every(function (dt) { if (!running) return true; speed = Math.max(.25, speed - dt / 7000); if (!HD.calm && Math.random() < speed * .12) HD.puff('star', top.x + (Math.random() - .5) * 320, 660, { n: 1, up: 30, life: 500, size: .7 }); });
    k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' }); await ctx.say('stripes');
    speed = .4; k.maya.pose({ mouth: 'oh' }); await ctx.say('wobble');
    var whip = HD.add({ x: 1100, y: 500, z: 40, ringR: 100, art: A('whip', [-150, -90, 110, 200], function () { P(ln([90, -70], [-20, 30]), { s: C.timber, w: 18 }); P(ln([90, -70], [-20, 30]), { s: C.brown, w: 9 }); P(cr([[-20, 30], [-90, 50], [-60, 110], [-130, 180]]), { s: C.ink, w: 7 }); }) });
    HD.pop(whip);
    for (var i = 0; i < 2; i++) {
      await HD.tap(whip, 'Whip the top to keep it spinning');
      await HD.move(whip, { x: 960, y: 640, rot: -.5 }, 170, 'in'); HD.sound('whoosh'); speed = 1; HD.puff('dust', 800, 780, { n: 8, push: 420, up: 60 }); await HD.move(whip, { x: 1100, y: 500, rot: 0 }, 300, 'out');
      if (!i) { await ctx.say('again'); speed = .4; }
    }
    HD.remove(whip); await ctx.say('stopping'); running = false; speed = .25; await HD.wait(500); top.idle = null; top.art = topStill; HD.sound('clunk'); await HD.move(top, { rot: 1.05 }, 600, 'bounce');
    k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); await ctx.say('fell'); await HD.next();
  }

  // ---- 4. Marbles: flick them along the pavement into the chalk ring. The harder the flick, the further it rolls.
  async function marbles(ctx) {
    var k = ctx.scene(Object.assign({ key: 'marbles', maya: [150, 660, .66], theo: [1450, 660, .66] }, street(440)));
    var R = [1030, 640], HOME = [430, 790], PUSH = 2.2;
    HD.add({ z: 3, x: R[0], y: R[1], art: A('ring', [-200, -130, 200, 130], function () { P(ell(0, 0, 180, 108), { s: CHALK, w: 14 }); P(ell(0, 0, 174, 103), { s: CHALK, w: 6 }); }) });
    ctx.say('flick');
    var inside = 0;
    while (inside < 3) {
      var m = HD.add({ art: MARBLES[inside], x: HOME[0], y: HOME[1], z: 30, sx: 1.5, ringR: 70 }); HD.pop(m);
      var roll = await new Promise(function (ok) {
        var h = HD.hot(m, 'Flick the marble into the ring', { down: function (e) {
          var sx = e.clientX, sy = e.clientY;
          function up(ev) { h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', off); var dx = (ev.clientX - sx) / HD.view.s, dy = (ev.clientY - sy) / HD.view.s; if (Math.hypot(dx, dy) < 25) return; HD.unhot(h); HD.hint(null); ok([dx, dy]); }
          function off() { h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', off); }
          h.b.addEventListener('pointerup', up); h.b.addEventListener('pointercancel', off);
        } });
        h.b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); HD.unhot(h); ok([(R[0] - HOME[0]) / PUSH, (R[1] - HOME[1]) / PUSH]); } });
        HD.hint(function () { return { drag: m, to: [HOME[0] + (R[0] - HOME[0]) / PUSH, HOME[1] + (R[1] - HOME[1]) / PUSH] }; });
      });
      var tx = Math.max(90, Math.min(1500, HOME[0] + roll[0] * PUSH)), ty = Math.max(500, Math.min(850, HOME[1] + roll[1] * PUSH));
      HD.sound('scribble'); await HD.move(m, { x: tx, y: ty, rot: (tx - HOME[0]) / 40 }, 1100, 'out');
      if (Math.pow((tx - R[0]) / 180, 2) + Math.pow((ty - R[1]) / 108, 2) <= 1) {
        inside++; HD.sound('ding'); ctx.good(tx, ty); k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); if (inside < 3) await ctx.say(inside === 1 ? 'in1' : 'in2');
      } else {
        HD.sound('nope'); k.theo.pose({ mouth: 'oh' }); var short = Math.hypot(tx - HOME[0], ty - HOME[1]) < Math.hypot(R[0] - HOME[0], R[1] - HOME[1]) - 90, past = Math.hypot(roll[0], roll[1]) * PUSH > Math.hypot(R[0] - HOME[0], R[1] - HOME[1]) + 90;
        await ctx.say(short ? 'soft' : past ? 'hard' : 'aim'); HD.remove(m);
      }
    }
    k.maya.cheer(); k.theo.cheer(); await ctx.say('allin'); await HD.next();
  }

  // ---- 5. Hopscotch in the street: throw the stone, then hop the numbers in order, missing the stone
  async function hop(ctx) {
    var k = ctx.scene(Object.assign({ key: 'hop', theo: [1270, 690, .72] }, street(420)));
    var W = 170, H = 100, spots = [[800, 860], [715, 760], [885, 760], [800, 660], [715, 560], [885, 560]];
    var sq = spots.map(function (p, i) { var x = p[0] - W / 2, y = p[1] - H; HD.add({ z: 3, x: p[0], y: p[1], art: A('sq' + i, [-95, -112, 95, 12], function () { P(poly([-85, 0], [85, 0], [85, -100], [-85, -100]), { f: '#8f8a83', s: CHALK, w: 9 }); TX(i + 1, -48, -48, { size: 58, c: CHALK }); }) }); return HD.add({ x: x, y: y, w: W, h: H, z: 2, i: i, ringR: 55 }); });
    var maya = HD.maya({ x: 440, y: 850, sc: .66, z: 40 });
    await ctx.say('street');
    ctx.say('throw');
    var stone = HD.add({ x: 560, y: 690, z: 30, art: A('stone', [-34, -28, 34, 24], function () { P(bumpy(0, 0, 26, 18, .1, 5), { f: C.iron, w: 6 }); }) });
    var at1 = await HD.tap(sq, sq.map(function (s, i) { return 'Throw the stone to square ' + (i + 1); }), { right: sq[0], ring: false }), s = at1.i;
    HD.sound('whoosh'); await HD.move(stone, { x: spots[s][0] + 42, y: spots[s][1] - 34, rot: 6 }, 420, 'out'); HD.sound('clunk');
    ctx.say('hop'); var left = [0, 1, 2, 3, 4, 5].filter(function (i) { return i !== s; });
    while (left.length) {
      var p = await HD.tap(sq, sq.map(function (z, i) { return 'Hop to square ' + (i + 1); }), { right: sq[left[0]], ring: false });
      if (p.i === left[0]) { left.shift(); HD.sound('step'); HD.move(maya, { x: spots[p.i][0] - 8, y: spots[p.i][1] - 14 }, 380, 'line'); await HD.wait(190); maya.pose({ lh: [-90, -250], rh: [90, -250], mouth: 'grin' }); await HD.wait(200); maya.pose({ lh: null, rh: null }); HD.sound('drum'); HD.puff('dust', maya.x, maya.y, { n: 3, up: 40 }); }
      else { HD.sound('nope'); maya.pose({ mouth: 'oh' }); ctx.say(p.i === s ? 'stone' : 'order'); HD.wobble(p.i === s ? stone : maya); }
    }
    maya.cheer(); k.theo.cheer(); HD.cheer(); await ctx.say('hopped'); await HD.next();
  }

  // ---- 6. Then and now: drag each new toy onto the old one that does the same job
  async function pairs(ctx) {
    var k = ctx.scene(Object.assign({ key: 'pairs', maya: [130, 850, .66], theo: [1470, 850, .66] }, room(760)));
    var X = [460, 800, 1140];
    HD.add({ z: 2, art: A('shelves', [150, 80, 1400, 800], function () { [350, 750].forEach(function (y) { P(poly([270, y], [1330, y], [1330, y + 26], [270, y + 26]), { f: C.brown, s: C.timber, w: 7 }); }); TX('NOW', 240, 130, { size: 54, c: C.dkgreen }); TX('THEN', 250, 530, { size: 54, c: C.red }); }, { frames: 1 }) });
    var old = [bricks, rope, robot(1, 0)].map(function (a, i) { return HD.add({ art: a, x: X[i], y: 748, z: 10, sx: i === 2 ? .95 : 1.15 }); });
    HD.add({ art: A('sidekey', [20, -150, 130, -50], sideKey), x: X[2], y: 748, z: 11, sx: .95 });
    var mine = [newRope, newRobot, newBricks].map(function (a, i) { return HD.add({ art: a, x: X[i], y: 346, z: 30, sx: i === 1 ? .9 : 1 }); });
    var want = [1, 2, 0], said = ['pRope', 'pRobot', 'pBricks'];
    ctx.say('pairs');
    await HD.drag({ items: mine, labels: ['Today’s skipping rope', 'Today’s robot with batteries', 'Today’s bricks'], targets: old, targetLabels: ['Old bricks', 'Old skipping rope', 'Tin robot'], showTargets: true, once: true, near: 200,
      accept: function (it, tg) { return old.indexOf(tg) === want[mine.indexOf(it)]; }, at: function (it, tg) { return [tg.x, 496]; },
      onMiss: function () { k.theo.pose({ mouth: 'oh' }); ctx.say('nomatch'); },
      onDrop: function (it) { k.theo.pose({ mouth: 'grin' }); ctx.good(it.x, 420); it.z = 12; HD.move(it, { sx: it.sx * .68, sy: it.sy * .68 }, 200); return ctx.say(said[mine.indexOf(it)]); } });
    k.maya.cheer(); k.theo.cheer(); await ctx.say('same'); await HD.next();
  }

  var saucer = function () { P(cr([[-36, -6], [-28, -42], [0, -54], [28, -42], [36, -6]]), { f: C.sky, w: 6 }); P(ell(0, 4, 76, 24), { f: C.tin, w: 6 }); [-44, 0, 44].forEach(function (x) { P(ell(x, 8, 8), { f: C.yellow, w: 4 }); }); P(ln([-30, 30], [-46, 56]), { s: C.orange, w: 7 }); P(ln([30, 30], [46, 56]), { s: C.orange, w: 7 }); };

  HD.place({
    slug: 'toys',
    L: {
      q: 'Look what I found in an old cupboard! What is this pointy thing?', guess: 'I know! It’s a teeny tiny flying saucer!',
      open: 'This is a toy cupboard from the 1960s. Open both doors!', look: 'What’s inside? Tap each toy.',
      robot: 'A tin robot! It is clockwork: a spring inside makes it go.', top: 'A spinning top! Spin it fast and it stands on its point.', marbles: 'Marbles! You flick them and they roll.', rope: 'A skipping rope! Swing it and jump.', bricks: 'LEGO bricks! They click together to build things.',
      wind: 'This robot has no batteries. Turn the key once, round the circle.', letgo: 'Now let go. Tap the robot!', short: 'It stopped! The spring has unwound, so the robot can’t go.', more: 'Give it three turns. Watch the spring get tight!', tight: 'The spring is wound up tight. Tap the robot!', far: 'More turns, longer walk! All the way to Teddy.',
      twist: 'Twist the spinning top! Rub from side to side.', stripes: 'It’s standing up! Look, the spots have turned into stripes.', wobble: 'Uh oh, it’s slowing down. Tap the whip to keep it going!', again: 'Round it goes again! Give it one more.', stopping: 'This time, let’s watch. Wobble, wobble...', fell: 'Down it goes! A top only stands up while it is spinning.',
      flick: 'Marbles in the street! Swipe a marble to roll it into the chalk ring.', soft: 'Not far enough. Give it a longer push!', hard: 'Too hard! It rolled right past. Try a gentler push.', aim: 'It went to one side. Point your finger at the ring.', in1: 'In the ring! Two more to go.', in2: 'Brilliant! One more.', allin: 'All three! Good flicking.',
      street: 'Many children played in the street. There were fewer cars then.', throw: 'Hopscotch! Tap a square to throw your stone.', hop: 'Now hop. Tap the numbers in order, but miss the stone!', stone: 'Not that one! The stone is on it, so you hop over.', order: 'Look for the next number. Count with me!', hopped: 'You hopped all the way! Children still play hopscotch today.',
      pairs: 'Drag each new toy to the old toy that is like it.', nomatch: 'Hmm, those two work in different ways. Try another one.', pRope: 'Skipping is just the same today!', pRobot: 'Many toys today use batteries. The old robot used a spring.', pBricks: 'Still bricks that click! Now there are many more shapes.', same: 'Some things change. Some stay the same.',
      clue: 'How do we know what toys children had? Which of these are real clues?', c1: 'A clockwork tin toy, kept safe in a museum.', c2: 'An old film of children playing hopscotch in the street.', c3: 'A grown-up who was little then. We can ask what they played!', c4: 'A video on a tablet, made by a child in 1960.', c4no: 'It can’t be! Nobody had tablets in 1960.',
      answer: 'So it isn’t a flying saucer, Theo! It’s a spinning top, a toy you set spinning.', end: 'You are a real history detective!'
    },
    ask: { thing: A('top-ask', [-155, -228, 155, 12], function () { topShape(false); }), y: 600, sc: 1.35, q: 'q', guess: 'guess', guessPic: saucer },
    steps: [cupboard, wind, spin, marbles, hop, pairs],
    clues: { say: 'clue', cards: [
      { label: 'A tin toy in a museum', say: 'c1', real: true, pic: function () { P(poly([-150, 92], [150, 92], [150, 116], [-150, 116]), { f: C.stone, w: 6 }); at(-10, 92, .78, function () { robotBody(1, 0); sideKey(); }); } },
      { label: 'An old film', say: 'c2', real: true, pic: function () { P(ell(-40, 0, 100), { f: C.tin, w: 8 }); [0, 1, 2, 3, 4].forEach(function (i) { var a = i * 1.2566; P(ell(-40 + Math.cos(a) * 56, Math.sin(a) * 56, 25), { f: C.dkgrey, w: 6 }); }); dot(-40, 0, 15); P(poly([46, 62], [146, 62], [146, 112], [46, 112]), { f: C.dkgrey, w: 6 }); [60, 86, 112].forEach(function (x) { P(poly([x, 74], [x + 18, 74], [x + 18, 100], [x, 100]), { f: C.cream, w: 3 }); }); P(ln([-10, 96], [46, 88]), { s: C.dkgrey, w: 16 }); } },
      { label: 'A grown-up who remembers', say: 'c3', real: true, pic: function () { at(0, 290, .85, function () { HD.figure({ wear: 'tunic', c: C.purple, hair: C.tin, do: 'bun', glasses: true, skin: HD.SKIN[3] }, { mouth: 'grin' }); }); } },
      { label: 'A tablet video', say: 'c4', real: false, why: 'c4no', pic: function () { P(poly([-130, -90], [130, -90], [130, 90], [-130, 90]), { f: C.dkgrey, w: 8 }); P(poly([-108, -70], [108, -70], [108, 70], [-108, 70]), { f: C.sky, w: 4 }); P(poly([-24, -34], [36, 0], [-24, 34]), { f: C.white, w: 6 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
