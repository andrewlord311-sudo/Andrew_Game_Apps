/* Remembrance: the end of the First World War, poppies and the two minutes' silence. Facts: channel/projects/history-world/research/facts/remembrance.md
   Quiet and slow. What the child does: brings a letter home, turns the clock to eleven, grows poppies from bare earth, makes a busy street still
   and is still too, makes a wreath and lays it, and finds the different ways people remember. No fighting, no guns, no cheering. */
(function () {
  var A = HD.art, SOFT = '#cfd9df';
  function flower(s) { at(0, 0, s || 1, function () { [[-17, -12], [17, -12], [-15, 13], [15, 13]].forEach(function (q) { P(bumpy(q[0], q[1], 25, 22, .07, 4), { f: C.red, s: '#a3231a', w: 5 }); }); P(ell(0, 0, 11), { f: '#26262b', w: 4 }); }); }
  var poppy = A('remembrance-poppy', [-54, -190, 54, 10], function () { P(cr([[0, 0], [-7, -60], [3, -138]]), { s: C.dkgreen, w: 8 }); P(cr([[-2, -24], [-26, -46], [-36, -76]]), { s: C.green, w: 8 }); P(cr([[-3, -34], [22, -52], [30, -78]]), { s: C.green, w: 8 }); at(3, -144, .92, flower); });
  var head = A('remembrance-head', [-60, -56, 60, 56], function () { flower(1.15); });
  // A gentler "well done" than the usual one, for every step from here to the end.
  function hushed(ctx) { ctx.good = function (x, y) { HD.puff('star', x === undefined ? 800 : x, y === undefined ? 400 : y, { n: 4, spread: 70, push: 60, up: 50, fall: 0, life: 1500, size: .8, z: 90 }); }; }
  function bow(p) { return p.pose({ shut: true, mouth: 'flat', lh: p.look.kid ? null : [-22, -165], rh: p.look.kid ? null : [22, -165] }); }
  function breeze() { return HD.calm ? 0 : 1; }
  var MUM = { id: 'rmum', wear: 'dress', c: '#5b6f8c', hair: C.brown, do: 'bun', apron: '#f4efe2' }, GRAN = { id: 'rgran', wear: 'dress', c: '#6e5a72', hair: '#b9b4ac', do: 'bun', scarf: '#e3dccb' };
  var MAN = { id: 'rman', wear: 'coat', c: '#4c4f57', legs: C.ink, hair: '#7b6a58', beard: '#8d7d6c' }, LADY = { id: 'rlady', wear: 'dress', c: '#6b4a4a', hair: C.ink, do: 'bun', skin: HD.SKIN[2] }, YOUNG = { id: 'ryoung', wear: 'suit', c: '#6b5a44', legs: C.dkgrey, hair: C.ink, skin: HD.SKIN[3] };

  // ---- 1. A letter comes home
  async function letter(ctx) {
    hushed(ctx); var k = ctx.scene({ key: 'home', sky: SOFT, ground: '#a9b98a', groundLine: '#7d8f5e', y: 600, maya: [190, 850, .64], theo: [330, 850, .64], far: function () { P(cr([[-700, 600], [-300, 500], [150, 440], [560, 520], [900, 470], [1300, 540], [2300, 480], [2300, 620], [-700, 620]]), { f: '#b9c6b4', s: '#93a48c', w: 6 }); }, more: function () { P(cr([[60, 700], [420, 670], [760, 730], [1180, 720], [1180, 770], [760, 786], [420, 722], [60, 752], [60, 700]]), { f: '#d9c9a0', s: '#b3a274', w: 6 }); } });
    HD.add({ x: 1290, y: 700, z: 6, sx: 1.9, art: A('remembrance-house', [-110, -330, 110, 14], function () { HD.draw.brick(0, 0, 150, 180, { wall: '#b98a72', door: '#4d6b57' }); }) }); HD.add({ art: HD.pics.tree, x: 1500, y: 720, z: 5, sx: 1.15 });
    var mum = HD.person(MUM, { x: 1090, y: 790, sc: .74, z: 20, mouth: 'flat' }), gran = HD.person(GRAN, { x: 1420, y: 800, sc: .7, z: 20, mouth: 'flat' }), kid = HD.person({ id: 'rkid', kid: true, wear: 'shorts', c: '#d8cbb0', c2: '#5d6168', hair: C.brown }, { x: 990, y: 812, sc: .62, z: 21, mouth: 'flat' }); [mum, gran, kid].forEach(function (p) { p.face(-1); });
    [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'flat' }); });
    var env = HD.add({ x: 130, y: 300, z: 60, sx: .8, ringR: 95, art: A('remembrance-env', [-100, -70, 100, 70], function () { P(poly([-84, -52], [84, -52], [84, 52], [-84, 52]), { f: '#f7efdc', s: C.brown, w: 8 }); P(ln([-82, -50], [0, 14], [82, -50]), { s: C.brown, w: 6 }); }) });
    await ctx.say('war'); await ctx.say('where'); ctx.say('letter');
    await HD.trace([[130, 300], [330, 210], [560, 260], [760, 380], [930, 450], [1060, 520]], { ink: false, near: 90, label: 'Bring the letter home', onMove: function (u, p) { env.x = p[0]; env.y = p[1]; env.rot = Math.sin(u * 14) * .08; } });
    HD.sound('paper'); [mum, gran, kid].forEach(function (p) { p.pose({ mouth: 'smile' }); }); mum.pose({ lh: [-40, -330], rh: [60, -330] }); ctx.say('open'); await HD.tap(env, 'Open the letter'); HD.sound('paper'); HD.remove(env);
    var page = HD.add({ x: 720, y: 360, z: 70, art: A('remembrance-page', [-230, -190, 230, 190], function () { P(poly([-205, -165], [205, -168], [208, 164], [-204, 166]), { f: '#fbf5e6', s: C.brown, w: 8, flat: true }); [-110, -66, -22].forEach(function (y, i) { P(cr([[-165, y], [-100, y - 8], [-40, y + 4], [30, y - 6], [i === 2 ? 60 : 160, y]]), { s: C.navy, w: 7 }); }); P(cr([[0, 122], [-52, 70], [-40, 32], [0, 52], [40, 32], [52, 70], [0, 122]]), { f: C.red, s: '#a3231a', w: 7 }); }) }); HD.pop(page, 700);
    await ctx.say('read'); await HD.wait(900); await HD.move(page, { alpha: 0 }, 900); HD.remove(page); [mum, gran, kid].forEach(function (p) { p.pose({ mouth: 'flat', lh: null, rh: null }); }); mum.pose({ lh: [-104, -190] }); await ctx.say('sad'); await ctx.next();
  }

  // ---- 2. Eleven o'clock
  async function eleven(ctx) {
    var k = ctx.scene({ key: 'clock', sky: '#e3ecf0', ground: '#c6bfae', groundLine: '#938c7c', y: 690, maya: [150, 850, .66], theo: [290, 850, .66], far: function () { [[-120, 260], [130, 300], [390, 250], [1180, 290], [1440, 250], [1700, 300]].forEach(function (h, i) { P(poly([h[0] - 115, 690], [h[0] - 115, 690 - h[1]], [h[0], 600 - h[1]], [h[0] + 115, 690 - h[1]], [h[0] + 115, 690]), { f: i % 2 ? '#c9b7a3' : '#bfb3ab', s: '#8d8276', w: 7 }); [-52, 52].forEach(function (x) { P(poly([h[0] + x - 20, 730 - h[1]], [h[0] + x + 20, 730 - h[1]], [h[0] + x + 20, 780 - h[1]], [h[0] + x - 20, 780 - h[1]]), { f: '#e7edf0', s: '#8d8276', w: 5 }); }); }); } });
    var gloom = HD.add({ z: 3, paint: function (g) { g.fillStyle = 'rgba(70,82,98,.55)'; g.fillRect(-900, -900, 3400, 2600); } });
    HD.add({ x: 800, y: 760, z: 8, art: A('remembrance-tower', [-270, -740, 270, 14], function () { P(poly([-190, 0], [-176, -700], [176, -700], [190, 0]), { f: C.stone, s: '#7d776b', w: 10 }); P(poly([-224, -680], [0, -736], [224, -680]), { f: '#8b929b', s: '#5d6168', w: 9 }); P(cr([[-44, 0], [-44, -86], [0, -128], [44, -86], [44, 0]]), { f: '#6b5138', s: C.timber, w: 8 }); [[-120, -60], [110, -140], [-100, -170], [120, -30]].forEach(function (q) { P(ln([q[0] - 24, q[1]], [q[0] + 24, q[1]]), { s: '#9e978a', w: 5 }); });
      at(0, -420, 1, function () { P(ell(0, 0, 212), { f: '#fbf7ea', s: '#5a4a35', w: 15, flat: true }); for (var i = 1; i < 13; i++) { var a = i / 12 * 6.283; TX(i, Math.sin(a) * 158, -Math.cos(a) * 158 + 17, { size: i === 11 ? 58 : 46, c: i === 11 ? C.red : C.ink }); } }); }) });
    var u = 0; HD.add({ x: 800, y: 340, z: 12, paint: function (g) { g.lineCap = 'round'; g.strokeStyle = '#2b2b2b'; var h = (10 + u) / 12 * 6.283, m = u * 6.283; g.lineWidth = 19; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(h) * 88, -Math.cos(h) * 88); g.stroke(); g.lineWidth = 12; g.strokeStyle = '#a3231a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(m) * 128, -Math.cos(m) * 128); g.stroke(); g.fillStyle = '#2b2b2b'; g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fill(); } });
    var folk = [HD.person(MAN, { x: 480, y: 800, sc: .7, z: 20, mouth: 'flat' }), HD.person(LADY, { x: 1120, y: 800, sc: .7, z: 20, mouth: 'flat' }), HD.person(YOUNG, { x: 1260, y: 812, sc: .7, z: 21, mouth: 'flat' })];
    await ctx.say('clock'); ctx.say('turn'); var pts = [], tick = 0; for (var i = 0; i <= 16; i++) { var a = i / 16 * 6.283; pts.push([800 + Math.sin(a) * 122, 340 - Math.cos(a) * 122]); }
    await HD.trace(pts, { near: 75, ink: false, z: 14, label: 'Move the clock hand round to eleven', onMove: function (v) { u = v; gloom.alpha = 1 - v; if (Math.floor(v * 24) > tick) { tick = Math.floor(v * 24); HD.sound('tick'); } } });
    u = 1; gloom.alpha = 0; HD.sound('bell'); await HD.wait(1300); HD.sound('bell'); await HD.wait(900); await ctx.say('stop');
    folk[0].pose({ mouth: 'smile', rh: [104, -200] }); folk[1].pose({ mouth: 'smile', rh: [92, -200] }); folk[2].pose({ shut: true, mouth: 'smile', lh: [-92, -200] }); await ctx.say('feel'); await ctx.next();
  }

  // ---- 3. Poppies grow wherever the child touches the bare earth
  async function field(ctx) {
    var k = ctx.scene({ key: 'field', sky: '#dbe6ea', ground: '#8d6b4e', groundLine: '#6b4c34', y: 430, maya: [130, 486, .55, 6], theo: [240, 486, .55, 6], far: function () { P(cr([[-700, 430], [-200, 380], [300, 412], [800, 372], [1300, 408], [2300, 366], [2300, 450], [-700, 450]]), { f: '#b6bfa4', s: '#8d997c', w: 6 }); }, more: function () { for (var i = 0; i < 34; i++) { var x = -600 + (i * 389) % 2800, y = 480 + (i * 71) % 420; P(cr([[x - 70, y], [x - 34, y - 13], [x, y + 3], [x + 36, y - 11], [x + 72, y]]), { s: '#6b4c34', w: 8 }); } } });
    [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'flat' }); }); await ctx.say('field'); ctx.say('touch');
    var ps = [], NEED = 34, ROWS = [570, 690, 815];
    function grow(x, y) {
      if (y < 520 || y > 868 || x < 60 || x > 1540 || ps.length > 70 || ps.some(function (q) { return Math.hypot(q.x - x, (q.y - y) * 1.5) < 82; })) return;
      var sc = .62 + (y - 500) / 370 * .55, n = ps.length, a = HD.add({ art: poppy, x: x + (n * 37 % 23) - 11, y: y, z: 10 + y / 10, sx: sc * .1, sy: sc * .05, idle: function (me, t) { me.rot = breeze() * Math.sin(t / 1100 + n) * .045; } }); ps.push(a); HD.move(a, { sx: sc, sy: sc }, 1100, 'out'); if (n % 5 === 0) HD.puff('dust', x, y, { n: 2, up: 40, size: .7 });
    }
    await new Promise(function (ok) {
      var over = false, last = null, pad = HD.scribble({ x: 0, y: 440, w: 1600, h: 440, label: 'Touch the bare earth', onMove: function (p, s) { var line = s[s.length - 1]; if (line !== last) { last = line; grow(line[0][0], line[0][1]); } var b = line[line.length - 2] || p, d = Math.hypot(p[0] - b[0], p[1] - b[1]), m = Math.ceil(d / 40); for (var i = 1; i <= m; i++) grow(b[0] + (p[0] - b[0]) * i / m, b[1] + (p[1] - b[1]) * i / m); done(); }, onStroke: function (all, s) { grow(s[0][0], s[0][1]); done(); }, onKey: function () { for (var i = 0; i < 9; i++) { var n = ps.length; grow(130 + (n * 211) % 1340, ROWS[n % 3]); if (n === ps.length) grow(90 + Math.random() * 1420, 530 + Math.random() * 320); } done(); } });
      HD.remove(pad.ink);
      HD.hint(function () { var best = 0, few = 1e9; ROWS.forEach(function (y, i) { var c = ps.filter(function (q) { return Math.abs(q.y - y) < 60; }).length; if (c < few) { few = c; best = i; } }); var y = ROWS[best]; return { path: [[150, y], [560, y + 24], [980, y - 18], [1420, y + 10]] }; });
      function done() { if (over || ps.length < NEED) return; over = true; pad.stop(); HD.hint(null); ok(); }
    });
    // the rest of the field fills in by itself, softly
    for (var i = 0; i < 60; i++) grow(80 + (i * 263) % 1440, 535 + (i * 97) % 325); [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'smile' }); }); await HD.wait(900); await ctx.say('grow'); await ctx.say('flower'); await ctx.next();
  }

  // ---- 4. The two minutes' silence. The child stops the street, then is still too.
  async function silence(ctx) {
    var k = ctx.scene({ key: 'street', sky: '#d7e0e4', ground: '#b9b2a4', groundLine: '#8b8476', y: 620, maya: [130, 858, .62, 42], theo: [250, 864, .62, 42], more: function () { P(ln([-700, 668], [2300, 672]), { s: '#8b8476', w: 7 }); for (var i = 0; i < 12; i++) P(cr([[-560 + i * 240, 790], [-530 + i * 240, 782], [-500 + i * 240, 790]]), { s: '#948d7f', w: 5 }); } });
    [180, 480, 780, 1080, 1380].forEach(function (x, i) { HD.add({ x: x, y: 626, z: 3, sx: 1.45, art: A('remembrance-shop' + i, [-110, -310, 110, 14], function () { HD.draw.brick(0, 0, 180, 185, { wall: ['#b98a72', '#a89a8a', '#b07f6a', '#a3968c', '#b98a72'][i], door: ['#4d6b57', '#4a5a78', '#6b4a4a', '#4d6b57', '#4a5a78'][i], floors: 2 }); }) }); });
    var cart = HD.add({ x: 1330, y: 735, z: 22, sx: 1.02, ringR: 140, art: A('remembrance-cart', [-200, -200, 200, 14], function () {
      [52, 72, 116, 136].forEach(function (x) { P(ln([x, -56], [x + 2, -4]), { s: C.timber, w: 17 }); P(ln([x, -56], [x + 2, -6]), { s: C.brown, w: 10 }); }); P(cr([[42, -84], [28, -66], [32, -36]]), { s: C.timber, w: 11 });
      P(cr([[42, -56], [40, -92], [74, -100], [112, -100], [126, -142], [146, -154], [168, -138], [188, -112], [178, -100], [156, -112], [150, -78], [140, -54], [42, -56]]), { f: C.brown, w: 7 }); P(poly([134, -148], [136, -170], [150, -152]), { f: C.brown, w: 5 }); P(cr([[132, -150], [116, -126], [108, -100]]), { s: C.timber, w: 12 }); dot(156, -134, 4.5); P(ln([162, -142], [158, -114]), { s: C.ink, w: 4 });
      P(poly([-172, -54], [-172, -112], [-14, -112], [-14, -54]), { f: '#7c8b68', w: 7 }); P(ln([-168, -84], [-18, -84]), { s: C.timber, w: 5 }); P(ln([-14, -66], [112, -76]), { s: C.timber, w: 9 }); [-136, -50].forEach(function (x) { HD.wheel(x, -34, 33, C.straw); });
    }) }), a = HD.person(LADY, { x: 480, y: 740, sc: .68, z: 20 }), b = HD.person(MAN, { x: 620, y: 740, sc: .68, z: 20, face: -1 });
    var boy = HD.person({ id: 'rhoop', kid: true, wear: 'shorts', c: '#7a8aa0', c2: '#5d6168', hair: '#6a3a1a', skin: HD.SKIN[1] }, { x: 800, y: 842, sc: .62, z: 30 }), hoop = HD.add({ x: 895, y: 796, z: 31, art: A('remembrance-hoop', [-60, -60, 60, 60], function () { P(ell(0, 0, 46), { s: C.timber, w: 12 }); P(ell(0, 0, 46), { s: C.bronze, w: 5 }); }) });
    var seller = HD.person({ id: 'rsell', wear: 'coat', c: '#5c6650', legs: C.ink, hair: C.brown, hat: 'flat', hatc: '#4c4f57', hold: function () { P(ln([0, 6], [0, -20]), { s: C.timber, w: 10 }); P(cr([[-26, 40], [-20, 6], [0, -6], [20, 6], [26, 40], [-26, 40]]), { f: C.gold, w: 6 }); dot(0, 44, 6); }, holdKey: 'bell' }, { x: 1045, y: 850, sc: .68, z: 32 }); seller.pose({ rh: [98, -270] });
    var live = { cart: true, talk: true, boy: true, bell: true }, stops = [HD.loop('step', 420), HD.loop('bell', 1900)], b1 = a.bubble(function () { P(cr([[-60, -14], [-30, -30], [0, -14], [30, -30], [60, -14]]), { w: 7 }); P(cr([[-60, 24], [-30, 8], [0, 24], [30, 8], [60, 24]]), { w: 7 }); }, 0, { key: 'remembrance-chat', sc: .55 });
    HD.every(function (dt, t) { if (live.cart) { cart.x = 1330 + Math.sin(t / 900) * 20; cart.rot = Math.sin(t / 130) * .012; } if (live.talk) { a.pose({ mouth: Math.floor(t / 260) % 2 ? 'grin' : 'smile' }); b.pose({ mouth: Math.floor(t / 310) % 2 ? 'smile' : 'oh' }); } if (live.boy) { var s = Math.sin(t / 700); boy.x = 800 + s * 46; hoop.x = 895 + s * 46; hoop.rot = s * 2.4; boy.step = Math.floor(t / 150) % 4; } if (live.bell) seller.pose({ rh: [98, Math.floor(t / 300) % 2 ? -270 : -244] }); return !(live.cart || live.talk || live.boy || live.bell); });
    ctx.say('king').then(function () { if (left.length === 4) ctx.say('quiet'); });
    var left = [cart, a, boy, seller], names = ['The horse and cart', 'The people talking', 'The boy with a hoop', 'The man with a bell'], all = left.slice(); a.tapBox = [-90, -400, 300, 10];
    while (left.length) {
      var p = await HD.tap(left, left.map(function (q) { return names[all.indexOf(q)]; })); left = left.filter(function (q) { return q !== p; });
      if (p === cart) { live.cart = false; stops[0](); cart.rot = 0; } if (p === a) { live.talk = false; HD.remove(b1); bow(a); bow(b); } if (p === boy) { live.boy = false; boy.step = 0; bow(boy); } if (p === seller) { live.bell = false; stops[1](); seller.pose({ rh: [84, -150], shut: true, mouth: 'flat' }); } await HD.wait(500);
    }
    bow(k.maya); bow(k.theo); var veil = HD.add({ z: 50, alpha: 0, paint: function (g) { g.fillStyle = 'rgba(247,241,226,.72)'; g.fillRect(-900, -900, 3400, 2700); } }); HD.move(veil, { alpha: 1 }, 1600); await HD.wait(900);
    var glow = 0, big = HD.add({ x: 800, y: 440, z: 62, sx: 2.6, ringR: 190, art: A('remembrance-big', [-60, -56, 60, 56], function () { flower(1.15); }, { frames: 1, res: 2.6 }) }); big.alpha = 0; HD.move(big, { alpha: 1 }, 1200);
    HD.add({ x: 800, y: 440, z: 61, paint: function (g) { if (glow <= 0) return; g.strokeStyle = '#e8b84a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 195, -1.571, -1.571 + 6.283 * glow); g.stroke(); } });
    ctx.say('hush'); await HD.hold({ actor: big, ms: 9000, ring: false, label: 'Rest your finger on the poppy, and be still', onHold: function (u) { glow = u; } });
    await HD.wait(500); HD.sound('bell'); await HD.wait(900); await ctx.say('still'); await ctx.next();
  }

  // ---- 5. Make a wreath, and lay it
  var RING = []; for (var i = 0; i < 6; i++) RING.push([Math.sin(i / 6 * 6.283) * 150, -Math.cos(i / 6 * 6.283) * 150]);
  function leaves() { for (var i = 0; i < 26; i++) { var a = i / 26 * 6.283, r = i % 2 ? 128 : 168; turn(a * 57.3 + 60, Math.cos(a) * r, Math.sin(a) * r, function () { P(ell(Math.cos(a) * r, Math.sin(a) * r, 34, 14), { f: i % 3 ? C.dkgreen : C.green, s: '#1f5a28', w: 5 }); }); } }
  var wreathArt = A('remembrance-wreath', [-225, -225, 225, 225], function () { leaves(); RING.forEach(function (q) { at(q[0], q[1], .98, function () { flower(1); }); }); });
  async function wreath(ctx) {
    var k = ctx.scene({ key: 'table', sky: '#ece4d2', ground: '#b08a62', groundLine: '#7a5a3a', y: 640, maya: [170, 830, .74, 12], theo: [1330, 830, .74, 12], far: function () { P(poly([1180, 130], [1450, 130], [1450, 380], [1180, 380]), { f: '#dbe6ea', s: '#a08560', w: 11 }); P(ln([1315, 130], [1315, 380]), { s: '#a08560', w: 8 }); }, more: function () { P(poly([330, 700], [1170, 700], [1210, 868], [290, 868]), { f: '#d8bd92', s: '#7a5a3a', w: 9 }); } });
    HD.add({ x: 750, y: 390, z: 14, sx: 1.2, art: A('remembrance-leaves', [-225, -225, 225, 225], leaves) });
    var spots = RING.map(function (q) { return HD.add({ x: 750 + q[0] * 1.2, y: 390 + q[1] * 1.2, w: 96, h: 96, z: 1, ringR: 52 }); }), heads = RING.map(function (q, i) { return HD.add({ x: 430 + i * 128, y: 782, z: 30, art: head, ringR: 60 }); });
    ctx.say('wreath'); await HD.drag({ items: heads, labels: heads.map(function () { return 'A poppy'; }), targets: spots, targetLabels: spots.map(function () { return 'A space on the wreath'; }), once: true, showTargets: false, near: 160, onDrop: function (h) { ctx.good(h.x, h.y); } });
    await ctx.say('made'); await HD.wait(400);
    // The Cenotaph
    k = ctx.scene({ key: 'cenotaph', sky: '#dfe5e6', ground: '#b9b6ad', groundLine: '#8b887e', y: 650, maya: [330, 850, .66, 40], theo: [1150, 850, .66, 40], far: function () { [[60, 330], [330, 380], [1270, 370], [1540, 320], [1810, 370], [-210, 370]].forEach(function (b) { P(poly([b[0] - 128, 650], [b[0] - 128, 650 - b[1]], [b[0] + 128, 650 - b[1]], [b[0] + 128, 650]), { f: '#cbc6ba', s: '#a8a295', w: 6 }); for (var r = 0; r < 3; r++) for (var c = -1; c < 2; c++) P(poly([b[0] + c * 74 - 18, 700 - b[1] + r * 92], [b[0] + c * 74 + 18, 700 - b[1] + r * 92], [b[0] + c * 74 + 18, 748 - b[1] + r * 92], [b[0] + c * 74 - 18, 748 - b[1] + r * 92]), { f: '#dde5e8', s: '#a8a295', w: 4 }); }); } });
    HD.add({ x: 740, y: 790, z: 10, art: A('remembrance-cenotaph', [-270, -720, 270, 16], function () { var o = { f: '#efece2', s: '#8f8a7c', w: 8 }; P(poly([-240, 0], [-240, -42], [240, -42], [240, 0]), o); P(poly([-200, -42], [-200, -84], [200, -84], [200, -42]), o); P(poly([-158, -84], [-150, -230], [150, -230], [158, -84]), o); P(poly([-128, -230], [-116, -540], [116, -540], [128, -230]), o); P(poly([-98, -540], [-94, -610], [94, -610], [98, -540]), o); P(poly([-74, -610], [-70, -676], [70, -676], [74, -610]), o); P(poly([-84, -676], [-84, -698], [84, -698], [84, -676]), o); [-104, 104].forEach(function (x) { P(ln([x, -250], [x * .9, -520]), { s: '#cfcabb', w: 5 }); }); P(ell(0, -468, 34), { s: '#a8a295', w: 11 }); }) });
    [[1010, 800, 'bowa', { wear: 'coat', c: '#4c4f57', legs: C.ink, hair: '#b9b4ac' }], [470, 800, 'bowb', { wear: 'suit', c: C.navy, legs: C.navy, hair: C.ink, skin: HD.SKIN[3], do: 'curly' }], [1330, 810, 'bowc', { wear: 'coat', c: '#5a7a68', legs: C.dkgrey, hair: '#7a3a1a', do: 'long' }], [180, 810, 'bowd', { wear: 'dress', c: '#7a5a74', hatc: '#d6c3cf', hat: 'head', skin: HD.SKIN[2] }]].forEach(function (q) { bow(HD.person(Object.assign({ id: 'r' + q[2] }, q[3], { badge: function () { at(q[3].wear === 'dress' ? 20 : 25, -236, .34, flower); } }), { x: q[0], y: q[1], sc: .66, z: 18 })); });
    [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'flat' }); }); var w = HD.add({ x: 740, y: 815, z: 45, sx: .42, ringR: 105, art: wreathArt }), step = HD.add({ x: 660, y: 540, w: 160, h: 130, z: 1 }); w.y = 806;
    ctx.say('cenotaph'); await HD.drag({ items: [w], labels: ['The wreath'], targets: [step], targetLabels: ['Lay it on the Cenotaph'], near: 130, at: function () { return [740, 632]; }, onDrop: function () { w.z = 11; bow(k.maya); bow(k.theo); return HD.wait(1200); } });
    HD.sound('bell'); await ctx.say('nonames'); await ctx.next();
  }

  // ---- 6. Different ways to remember
  async function ways(ctx) {
    var k = ctx.scene({ key: 'green', sky: '#d5e4ea', ground: '#a5bd84', groundLine: '#7b955b', y: 620, maya: [130, 850, .66], theo: [1350, 850, .66], far: function () { P(poly([1080, 620], [1080, 430], [1420, 430], [1420, 620]), { f: '#c9b7a3', s: '#8d8276', w: 7 }); P(poly([1060, 436], [1120, 350], [1380, 350], [1440, 436]), { f: '#8b929b', s: '#5d6168', w: 7 }); [1130, 1210, 1290, 1370].forEach(function (x) { P(poly([x - 24, 470], [x + 24, 470], [x + 24, 540], [x - 24, 540]), { f: '#e7f0f3', s: '#ffffff', w: 6 }); }); P(cr([[-700, 620], [-200, 560], [300, 600], [700, 566], [1060, 612]]), { s: '#8fa877', w: 7 }); } });
    HD.add({ art: HD.pics.tree, x: 180, y: 650, z: 4, sx: 1.4 });
    var stone = HD.add({ x: 740, y: 770, z: 10, ringR: 170, tapBox: [-130, -480, 130, 10], art: A('remembrance-stone', [-190, -560, 190, 16], function () { var o = { f: '#dcd8cc', s: '#8f8a7c', w: 8 }; P(poly([-170, 0], [-170, -34], [170, -34], [170, 0]), o); P(poly([-134, -34], [-134, -66], [134, -66], [134, -34]), o); P(poly([-100, -66], [-94, -300], [94, -300], [100, -66]), o); P(poly([-26, -300], [-20, -420], [-74, -420], [-74, -462], [-20, -462], [-20, -536], [20, -536], [20, -462], [74, -462], [74, -420], [20, -420], [26, -300]), o); TX('1914', -42, -248, { size: 38, c: '#5d6168' }); TX('1918', 46, -248, { size: 38, c: '#5d6168' }); for (var r = 0; r < 4; r++) for (var c = -1; c < 2; c += 2) P(cr([[c * 44 - 32, -212 + r * 34], [c * 44 - 10, -218 + r * 34], [c * 44 + 10, -209 + r * 34], [c * 44 + 32, -214 + r * 34]]), { s: '#77736a', w: 6 }); }) });
    var wo = HD.person({ id: 'rwear', wear: 'coat', c: '#4a6a8c', legs: C.ink, hair: C.ink, do: 'bob', skin: HD.SKIN[2], badge: function () { at(-24, -222, .62, flower); } }, { x: 400, y: 800, sc: .82, z: 20 }), reader = HD.person({ id: 'rread', wear: 'tunic', c: '#8a5a74', legs: C.dkgrey, hair: '#6a3a1a', do: 'plait' }, { x: 1080, y: 800, sc: .82, z: 20 });
    reader.pose({ lh: [-44, -196], rh: [44, -196] }); var book = HD.add({ x: 1080, y: 640, z: 21, sx: .62, art: A('remembrance-book', [-110, -80, 110, 90], function () { HD.draw.book(92, 118); at(-46, 18, .5, flower); }) });
    ctx.say('ways');
    await ctx.look([
      { a: stone, label: 'The stone with names', say: 'names', act: function () { return HD.move(HD.add({ x: 740, y: 742, z: 11, sx: .3, alpha: 0, art: wreathArt }), { alpha: 1 }, 1200); } },
      { a: wo, label: 'The person wearing a poppy', say: 'wear', act: function (a) { a.pose({ rh: [-6, -205], shut: true }); return HD.wait(900); } },
      { a: reader, label: 'The person reading a poem', say: 'poem', act: function () { HD.sound('paper'); return HD.move(book, { sx: .84, sy: .84, y: 628 }, 700); } }
    ], { min: 3 });
    [k.maya, k.theo].forEach(function (p) { p.pose({ mouth: 'smile' }); }); await ctx.say('every'); await ctx.next();
  }

  var button = function () { P(ell(0, 38, 74, 24), { f: C.grey, w: 7 }); P(cr([[-50, 34], [-48, -4], [0, -24], [48, -4], [50, 34], [0, 48], [-50, 34]]), { f: C.red, s: '#a3231a', w: 7 }); P(cr([[-28, 2], [-14, -10], [4, -12]]), { s: C.white, w: 7 }); [[-84, -26], [0, -62], [84, -26]].forEach(function (q) { P(ln([q[0] * .8, q[1] * .86], q), { s: C.gold, w: 8 }); }); };
  HD.place({
    slug: 'remembrance',
    L: {
      q: 'What is this red thing? I’ve seen people wear them on their coats.', guess: 'It’s a big red button! What happens if I press it?',
      war: 'Long ago, there was a very big war. Many people were far away from home.', where: 'They came from Britain, India, Africa, the Caribbean and many more places.', letter: 'Here is a letter, coming home. Follow the dots to bring it.', open: 'Tap the letter to open it.', read: 'It says: I am thinking of you.', sad: 'Very many people were hurt, or died. Their families were very sad.',
      clock: 'At last, in 1918, there was an agreement to stop fighting.', turn: 'Move the red hand all the way round, to eleven o’clock.', stop: 'At eleven o’clock, on the eleventh of November, the fighting stopped.', feel: 'People were glad that it was over. They were sad, too.',
      field: 'The war had left the fields bare, and all churned up.', touch: 'Touch the earth gently, and see what grows.', grow: 'Poppies! They grow well in earth that has been turned over.', flower: 'So the red poppy became a flower for remembering.',
      king: 'One year later, King George asked everyone to stop, and be silent for two minutes.', quiet: 'Tap each noisy thing, to make it still.', hush: 'Now let’s be still, too. Rest your finger on the poppy, and think of someone you love.', still: 'Ours was only short. They were silent for two whole minutes.',
      wreath: 'This is a wreath, a ring to remember with. Put the poppies on it.', made: 'Now let’s take it somewhere special.', cenotaph: 'This is the Cenotaph, in London. Lay the wreath gently at the front.', nonames: 'There are no names on it. It helps us remember everyone who died.',
      ways: 'People remember in different ways. Have a look.', names: 'Some places have a stone with names on. There may be one near you.', wear: 'Some people wear a poppy. Moina Michael, in America, wore one in 1918.', poem: 'Some people read a poem. John McCrae wrote one about the poppies.', every: 'And every year, on the eleventh of November, people stop at eleven o’clock, to remember.',
      clue: 'How do we know? Which of these could be from about a hundred years ago?', c1: 'The Cenotaph, made of stone. It is still in London today.', c2: 'A poem about poppies, from the time of the war.', c3: 'A letter that a soldier typed on a computer.', c3no: 'Not from then. There were no computers. Soldiers often wrote in pencil.', c4: 'A stone with names, and the dates of the war.',
      answer: 'So it isn’t a button, Theo. It’s a poppy, and people wear it to remember.', end: 'Thank you for remembering so gently.'
    },
    ask: { thing: A('remembrance-ask', [-190, -190, 190, 190], function () { flower(3.3); }, { res: 1.2 }), sc: 1.05, y: 420, q: 'q', guess: 'guess', guessPic: button },
    steps: [letter, eleven, field, silence, wreath, ways],
    clues: { say: 'clue', cards: [
      { label: 'The Cenotaph', say: 'c1', real: true, pic: function () { var o = { f: '#efece2', s: '#8f8a7c', w: 6 }; P(poly([-92, 128], [-92, 108], [92, 108], [92, 128]), o); P(poly([-68, 108], [-64, 50], [64, 50], [68, 108]), o); P(poly([-52, 50], [-46, -76], [46, -76], [52, 50]), o); P(poly([-36, -76], [-34, -104], [34, -104], [36, -76]), o); P(poly([-26, -104], [-24, -130], [24, -130], [26, -104]), o); at(0, 104, .2, function () { leaves(); RING.forEach(function (q) { at(q[0], q[1], 1.2, flower); }); }); } },
      { label: 'A poem about poppies', say: 'c2', real: true, pic: function () { P(poly([-104, -126], [104, -130], [108, 126], [-108, 124]), { f: '#f7efdc', s: C.brown, w: 7 }); for (var i = 0; i < 6; i++) P(cr([[-76, -92 + i * 27 + (i > 2 ? 12 : 0)], [-30, -98 + i * 27 + (i > 2 ? 12 : 0)], [20, -90 + i * 27 + (i > 2 ? 12 : 0)], [i % 2 ? 48 : 72, -94 + i * 27 + (i > 2 ? 12 : 0)]]), { s: C.navy, w: 6 }); at(60, 84, .62, flower); } },
      { label: 'A letter on a computer', say: 'c3', real: false, why: 'c3no', pic: function () { P(poly([-100, -104], [100, -104], [100, 24], [-100, 24]), { f: C.dkgrey, w: 9 }); P(poly([-82, -88], [82, -88], [82, 8], [-82, 8]), { f: '#ffffff', w: 4, flat: true }); [-64, -42, -20].forEach(function (y, i) { P(ln([-60, y], [60 - i * 26, y]), { w: 6 }); }); P(poly([-100, 34], [100, 34], [142, 98], [-142, 98]), { f: C.tin, w: 9 }); [54, 76].forEach(function (y) { P(ln([-88, y], [88, y]), { w: 6 }); }); } },
      { label: 'A stone with names', say: 'c4', real: true, pic: function () { P(cr([[-96, 126], [-96, -60], [-50, -118], [0, -128], [50, -118], [96, -60], [96, 126], [-96, 126]]), { f: '#dcd8cc', s: '#8f8a7c', w: 8 }); TX('1914', -42, -46, { size: 38, c: '#5d6168' }); TX('1918', 44, -46, { size: 38, c: '#5d6168' }); for (var r = 0; r < 4; r++) [-42, 42].forEach(function (x) { P(cr([[x - 30, -12 + r * 32], [x - 8, -18 + r * 32], [x + 12, -9 + r * 32], [x + 30, -14 + r * 32]]), { s: '#77736a', w: 6 }); }); } }
    ] },
    stick: { say: 'answer', end: 'end', quiet: true }
  });
})();
