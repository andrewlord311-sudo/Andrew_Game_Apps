/* Two journeys: Columbus over the sea (1492) and Neil Armstrong to the Moon (1969). Facts: channel/projects/history-world/research/facts/explorers.md
   What the child does: rubs up a wind and waits when it drops, follows the stars, meets the people whose home the island already was, rubs away the name Columbus gave it to find the real one,
   counts down a rocket, lands the Eagle with little puffs, walks on the Moon, and races seventy days against four.
   The point: both set off into the unknown, but one place was already somebody's home. The third step is quiet: no confetti, no jokes. Red signs are 1492, blue signs are 1969. */
(function () {
  var A = function (k, b, f, o) { return HD.art('explorers-' + k, b, f, o); }, SAIL = '#fbf3de', MOON = '#b4b7be';
  function sign(t, x, y, later) { return HD.add({ x: x || 800, y: y || 150, z: 9, art: A('sign-' + t, [-130, -62, 130, 62], function () { P(poly([-112, -44], [112, -44], [112, 44], [-112, 44]), { f: '#ffffff', s: later ? C.blue : C.red, w: 11, flat: true }); TX(t, 0, 25, { size: 74, c: later ? C.blue : C.red }); }) }); }
  // A wooden sailing ship, facing right. The waterline is y = 0. puff: are the sails full of wind?
  function ship(puff, crew) {
    var b = puff ? 46 : 6;
    [[-190, -330, 70], [0, -440, 100], [180, -320, 66]].forEach(function (m) {
      P(ln([m[0], -70], [m[0], m[1]]), { s: C.timber, w: 15 }); var t = m[1] + 34, h = (-150 - t), w = m[2];
      P(cr([[m[0] - w, t], [m[0], t - 5], [m[0] + w, t], [m[0] + w + b, t + h * .5], [m[0] + w * (puff ? 1 : .8), t + h], [m[0], t + h + (puff ? -8 : 10)], [m[0] - w * (puff ? 1 : .8), t + h], [m[0] - w + b, t + h * .5], [m[0] - w, t]]), { f: SAIL, w: 8 }); P(ln([m[0] - w - 10, t], [m[0] + w + 10, t]), { s: C.timber, w: 12 });
      P(poly([m[0], m[1] + 4], [m[0] + 48, m[1] - 12], [m[0], m[1] - 26]), { f: C.red, w: 5 }); });
    P(ln([-290, -150], [-190, -326]), { s: C.timber, w: 4 }); P(ln([290, -110], [180, -316]), { s: C.timber, w: 4 }); P(ln([-90, -100], [0, -430]), { s: C.timber, w: 4 }); P(ln([90, -100], [0, -430]), { s: C.timber, w: 4 });
    if (crew) crew();
    P(cr([[-310, -166], [-296, -40], [-240, 40], [0, 56], [230, 40], [300, -40], [330, -124], [230, -88], [120, -72], [-130, -72], [-200, -84], [-206, -160], [-310, -166]]), { f: C.brown, s: C.timber, w: 10 });
    P(cr([[-290, -90], [-190, -50], [0, -34], [200, -44], [308, -80]]), { s: C.timber, w: 7 }); P(cr([[-276, -40], [-180, -6], [0, 8], [200, -4], [290, -36]]), { s: C.timber, w: 7 }); [-260, -228].forEach(function (x) { P(poly([x - 9, -134], [x + 9, -134], [x + 9, -112], [x - 9, -112]), { f: '#fbe7a6', s: C.timber, w: 5 }); });
  }
  function onDeck() { [[-262, -128, { c: C.navy, wear: 'coat', legs: C.brown, hat: 'soft', hatc: C.dkgrey, hair: '#8f8f8f', c2: C.white }], [-104, -50, { c: '#e9e2d0', legs: C.brown, hat: 'cap', hatc: C.red, hair: C.ink, skin: HD.SKIN[1] }], [74, -52, HD.MAYA], [128, -52, HD.THEO], [232, -60, { c: C.slate, legs: C.brown, hat: 'cap', hatc: C.dkgreen, hair: C.brown, beard: C.brown }]].forEach(function (p) { at(p[0], p[1], .4, function () { HD.figure(p[2], { mouth: 'smile' }); }); }); }
  var BIG = [A('big0', [-360, -500, 420, 70], function () { ship(false, onDeck); }), A('big1', [-360, -500, 420, 70], function () { ship(true, onDeck); })], SMALL = A('small', [-360, -500, 420, 70], function () { ship(true); });
  function waves(n, y0, gap) { var sp = { v: 0 }; for (var i = 0; i < n; i++) (function (i) { HD.add({ x: -300 + (i * 337) % 2300, y: y0 + (i % 4) * gap, z: 26, sx: .8 + (i % 3) * .2, art: A('wave', [-80, -30, 80, 30], function () { P(cr([[-64, 8], [-34, -12], [0, 8], [34, -12], [64, 8]]), { s: '#1d5fb8', w: 9 }); }), idle: function (a, t) { a.x += sp.v * (.7 + (i % 4) * .2); if (a.x > 2100) a.x -= 2500; } }); })(i); return sp; }
  function palm(x, y, s) { at(x, y, s, function () { P(cr([[0, 0], [14, -90], [-6, -190], [18, -270]]), { s: C.timber, w: 30 }); P(cr([[0, 0], [14, -90], [-6, -190], [18, -270]]), { s: C.brown, w: 18 }); [[-120, -250], [-90, -330], [0, -370], [110, -340], [150, -262], [90, -210], [-60, -200]].forEach(function (p) { P(cr([[18, -272], [(18 + p[0]) / 2, (-272 + p[1]) / 2 - 34], p]), { s: C.dkgreen, w: 32 }); P(cr([[18, -272], [(18 + p[0]) / 2, (-272 + p[1]) / 2 - 34], p]), { s: C.green, w: 20 }); }); }); }
  function hut() { P(poly([-104, 0], [-112, -118], [112, -118], [104, 0]), { f: C.straw, s: C.timber, w: 8 }); for (var i = 0; i < 7; i++) P(ln([-90 + i * 30, -4], [-94 + i * 31, -112]), { s: C.brown, w: 7 }); P(cr([[-30, 0], [-32, -80], [0, -100], [32, -80], [30, 0]]), { f: C.timber, w: 6 }); P(poly([-150, -108], [-10, -270], [10, -270], [150, -108]), { f: C.bronze, s: C.timber, w: 9 }); [[-90, -120, -30, -220], [-40, -118, -8, -240], [40, -118, 8, -240], [90, -120, 30, -220]].forEach(function (l) { P(ln([l[0], l[1]], [l[2], l[3]]), { s: C.timber, w: 5 }); }); }
  function boot(s, c, line) { at(0, 0, s, function () { P(cr([[-44, -20], [-50, -80], [-34, -122], [0, -134], [34, -122], [50, -80], [42, -20], [38, 40], [42, 96], [0, 124], [-42, 96], [-38, 40], [-44, -20]]), { f: c, s: line, w: 9 }); for (var i = 0; i < 8; i++) P(ln([-32, -98 + i * 26], [32, -98 + i * 26]), { s: line, w: 11 }); }); }
  var COT = '#f3ead6', TAINO = [{ id: 'explorers-n1', wear: 'dress', c: COT, sleeve: HD.SKIN[2], skin: HD.SKIN[2], hair: C.ink, do: 'long', c2: C.red }, { id: 'explorers-n2', wear: 'tunic', c: COT, sleeve: HD.SKIN[3], legs: HD.SKIN[3], shoes: HD.SKIN[3], skin: HD.SKIN[3], hair: C.ink, do: 'bob', belt: C.red }, { id: 'explorers-n3', kid: true, wear: 'tunic', c: COT, sleeve: HD.SKIN[2], legs: HD.SKIN[2], shoes: HD.SKIN[2], skin: HD.SKIN[2], hair: C.ink, do: 'bob', belt: C.bronze }];

  // ---- 1. Wind, waiting and stars
  async function sail(ctx) {
    ctx.scene({ key: 'sea', sky: '#a9dcf7', ground: C.sea, groundLine: C.blue, y: 610 }); sign('1492', 260, 170);
    var wv = waves(16, 690, 52), far = [[1330, 610, .2], [1140, 622, .23]].map(function (f, i) { return HD.add({ art: SMALL, x: f[0], y: f[1], z: 5, sx: -f[2], idle: function (a, t) { a.rot = Math.sin(t / 700 + i) * .03; } }); });
    var full = false, s = HD.add({ x: 800, y: 720, z: 20, sx: -.95, art: function () { return BIG[full ? 1 : 0]; }, idle: function (a, t) { a.y = 720 + (HD.calm ? 0 : Math.sin(t / 520) * 8); a.rot = HD.calm ? 0 : Math.sin(t / 640) * .022; } });
    // one little sun for every week
    HD.add({ x: 900, y: 128, z: 8, art: A('tally', [-470, -50, 470, 50], function () { P(poly([-440, -36], [440, -36], [440, 36], [-440, 36]), { f: '#ffffff', w: 7, flat: true }); }) });
    var suns = []; for (var i = 0; i < 10; i++) suns.push(HD.add({ art: HD.pics.sun, x: 900 - 384 + i * 85, y: 128, z: 9, sx: .27, alpha: .22 })); function week(n) { suns.forEach(function (q, i) { if (i < n && q.alpha < 1) { q.alpha = 1; HD.pop(q, 250); } }); }
    function blow(a, b) { return HD.rub({ x: 480, y: 270, w: 640, h: 330, need: 3000, axis: 'x', label: 'Blow the sails', onMove: function (u) { full = true; wv.v = 9; week(Math.floor(a + (b - a) * u)); if (Math.random() < .3) HD.puff('steam', 1130, 430, { n: 1, up: 10, wind: -520, size: .5, life: 600 }); if (Math.random() < .08) HD.sound('whoosh'); } }); }
    ctx.say('sail'); await blow(0, 4); await HD.wait(500);
    full = false; wv.v = 0; HD.sound('clunk'); await ctx.say('nowind'); await blow(4, 7); await HD.wait(300); wv.v = 4;
    // night: the stars show the way
    var night = HD.add({ z: 3, alpha: 0, paint: function (g) { g.globalAlpha = .86 * night.alpha; g.fillStyle = '#1f2a5c'; g.fillRect(-900, -1200, 3400, 1812); } }), dim = HD.add({ z: 34, alpha: 0, paint: function (g) { g.globalAlpha = .3 * dim.alpha; g.fillStyle = '#1f2a5c'; g.fillRect(-900, 612, 3400, 1800); } });
    HD.move(night, { alpha: 1 }, 700); HD.move(dim, { alpha: 1 }, 700); HD.move(s, { sx: -.5, sy: .5, x: 1270 }, 900); HD.remove(far);
    var pts = [[1290, 420], [1080, 330], [860, 390], [640, 300], [420, 370], [250, 330]], stars = pts.concat([[980, 230], [730, 480], [520, 240], [1420, 300], [1180, 500], [160, 460], [330, 520]]).map(function (p, i) { return HD.add({ x: p[0], y: p[1], z: 4, sx: i < 6 ? 1.5 : .7, art: A('star', [-34, -34, 34, 34], function () { P(poly([0, -26], [7, -8], [26, -7], [11, 5], [16, 24], [0, 12], [-16, 24], [-11, 5], [-26, -7], [-7, -8]), { f: C.yellow, s: C.gold, w: 4 }); }) }); });
    await HD.wait(600); ctx.say('stars'); var bump = 0;
    await HD.trace(pts, { label: 'Follow the stars', ink: '#fff2a0', width: 7, onMove: function (u) { s.x = 1270 - 620 * u; week(7 + Math.floor(u * 3)); if (Math.floor(u * 5) > bump) { bump = Math.floor(u * 5); HD.sound('ding'); HD.puff('star', pts[bump][0], pts[bump][1], { n: 5, up: 60 }); } } });
    var isle = HD.add({ x: -60, y: 625, z: 6, art: A('isle', [-280, -260, 280, 40], function () { P(cr([[-250, 20], [-140, -34], [0, -56], [150, -30], [250, 20], [-250, 20]]), { f: '#f5e4b0', s: C.bronze, w: 7 }); P(bumpy(-20, -62, 130, 44, .12, 9), { f: C.green, s: C.dkgreen, w: 7 }); palm(-70, -70, .5); palm(70, -56, .44); }) });
    HD.move(night, { alpha: 0 }, 1000); HD.move(dim, { alpha: 0 }, 1000); HD.remove(stars); wv.v = 2; week(10); await HD.move(isle, { x: 270 }, 1100, 'out'); wv.v = 0; HD.sound('bell'); await ctx.say('weeks'); await HD.next();
  }

  // ---- 2. Turn round: this is somebody's home
  function beach(ctx, key, sky, empty) {
    return ctx.scene({ key: key, sky: sky, ground: '#f5e4b0', groundLine: C.bronze, y: 600, maya: empty ? [200, 850, .72] : [760, 860, .66], theo: empty ? [1330, 850, .72] : [900, 860, .66], far: function () {
      P(poly([-720, 430], [2320, 430], [2320, 620], [-720, 620]), { f: empty ? '#4a7fae' : '#3fc0c9', s: empty ? '#3a6a96' : '#1f97a6', w: 7 }); [[120, 480], [420, 520], [760, 470], [1040, 540], [1300, 490]].forEach(function (w) { P(cr([[w[0] - 40, w[1]], [w[0] - 18, w[1] - 12], [w[0], w[1]], [w[0] + 18, w[1] - 12], [w[0] + 40, w[1]]]), { s: '#ffffff', w: 6 }); });
    }, more: function () { palm(empty ? 1290 : 1070, 690, 1.05); palm(empty ? 1530 : 1330, 700, .95); for (var i = 0; i < 12; i++) P(ell(-500 + i * 230, 800 + (i % 3) * 40, 14, 6), { s: '#d9bf7c', w: 5 }); } });
  }
  function hammock(who) { return A('hammock' + (who ? 1 : 0), [-150, -110, 150, 90], function () { P(ln([-140, -60], [-96, -20]), { s: C.brown, w: 7 }); P(ln([140, -60], [96, -20]), { s: C.brown, w: 7 }); if (who) at(-14, 66, .34, function () { turn(-74, 0, -150, function () { HD.figure(TAINO[2], { shut: true }); }); }); P(cr([[-100, -24], [-54, 40], [0, 58], [54, 40], [100, -24], [40, 12], [0, 22], [-40, 12], [-100, -24]]), { f: '#ffffff', s: C.brown, w: 7 }); [-50, 0, 50].forEach(function (x) { P(ln([x, 18], [x * .9, 44]), { s: C.red, w: 6 }); }); }); }
  async function village(ctx) {
    var k = beach(ctx, 'village', '#a9dcf7', false); sign('1492', 800, 150);
    HD.add({ art: A('hut', [-170, -290, 170, 14], hut), x: 480, y: 690, z: 8, sx: .92 }); var home = HD.add({ art: A('hut', [-170, -290, 170, 14], hut), x: 210, y: 720, z: 9, sx: 1.1 });
    var ham = HD.add({ art: hammock(true), x: 1205, y: 570, z: 10, sx: .95, idle: function (a, t) { a.rot = HD.calm ? 0 : Math.sin(t / 900) * .05; } });
    var can = HD.add({ x: 1330, y: 800, z: 14, art: A('canoe', [-190, -90, 190, 40], function () { P(cr([[-170, -56], [-120, 10], [0, 24], [120, 10], [170, -56], [90, -30], [0, -24], [-90, -30], [-170, -56]]), { f: C.brown, s: C.timber, w: 9 }); P(cr([[-120, -16], [0, -2], [120, -16]]), { s: C.timber, w: 5 }); P(ln([-70, -4], [60, -76]), { s: C.timber, w: 9 }); P(ell(74, -78, 24, 12), { f: C.bronze, s: C.timber, w: 5 }); }) });
    var fam = [HD.person(TAINO[0], { x: 640, y: 730, sc: .66, z: 12 }), HD.person(TAINO[1], { x: 775, y: 725, sc: .66, z: 12 }), HD.person(TAINO[2], { x: 700, y: 748, sc: .46, z: 13 })];
    var ships = HD.add({ x: 900, y: 446, z: 3, sx: -.24, alpha: 0, art: SMALL, idle: function (a, t) { a.rot = HD.calm ? 0 : Math.sin(t / 700) * .03; } });
    await ctx.say('village');
    await ctx.look([
      { a: fam[0], label: 'The Taíno family', stand: 940, say: 'taino', act: function () { fam.forEach(function (f, i) { HD.wait(i * 150).then(function () { f.cheer(); }); }); return HD.wait(600); } },
      { a: home, label: 'A round house', say: 'hut', act: function (a) { HD.sound('clunk'); return HD.wobble(a); } },
      { a: ham, label: 'A hammock', say: 'hammock', act: function (a) { HD.sound('whoosh'); return HD.move(a, { sx: 1.08, sy: 1.08 }, 300).then(function () { return HD.move(a, { sx: .95, sy: .95 }, 300); }); } },
      { a: can, label: 'A canoe', say: 'canoe', act: function (a) { HD.sound('splash'); return HD.wobble(a); } }
    ], { kids: k, min: 4 });
    HD.move(ships, { alpha: 1, x: 860 }, 900); k.maya.pose({ mouth: 'oh' }); k.theo.pose({ mouth: 'oh' }); fam.forEach(function (f) { f.pose({ mouth: 'oh' }); }); HD.sound('bell'); await ctx.say('ships'); await HD.next();
  }

  // ---- 3. The hard part. Quiet and plain. The child puts something right: the island's own name.
  async function name(ctx) {
    var k = beach(ctx, 'quiet', '#e8c3a2', true); [k.maya, k.theo].forEach(function (a) { a.pose({ mouth: 'sad' }); });
    HD.add({ art: A('hut', [-170, -290, 170, 14], hut), x: 420, y: 680, z: 8, sx: .9 }); HD.add({ art: hammock(false), x: 1424, y: 560, z: 10, sx: .95 });
    var sh = HD.add({ x: 960, y: 446, z: 3, sx: .27, art: SMALL, idle: function (a) { if (a.x < 1180) a.x += .12 * HD.speed; } });
    HD.wait(300).then(function () { HD.sound('whoosh'); });
    var first = HD.add({ x: 800, y: 830, z: 12, art: A('first', [-420, -90, 420, 60], function () { TX('Guanahani', 0, 0, { size: 128, c: '#8a5a2b' }); }) }), over = HD.add({ x: 800, y: 790, z: 13, art: A('over', [-430, -100, 430, 100], function () { P(bumpy(0, -6, 392, 78, .04, 9), { f: '#ecd391', s: '#d9bf7c', w: 6 }); TX('San Salvador', 0, 24, { size: 94, c: C.dkgrey }); }) });
    await ctx.say('cruel'); await ctx.say('more'); ctx.say('name');
    await HD.rub({ x: 400, y: 690, w: 800, h: 180, need: 3000, label: 'Rub the sand', onMove: function (u) { over.alpha = 1 - u; if (Math.random() < .25) { HD.puff('dust', 500 + Math.random() * 600, 780, { n: 1, up: 60 }); HD.sound('paper'); } } });
    HD.remove(over); HD.move(first, { sx: 1.06, sy: 1.06 }, 500); [k.maya, k.theo].forEach(function (a) { a.pose({ mouth: 'smile' }); }); await ctx.say('real');
    HD.move(sh, { alpha: 0 }, 900); var now = TAINO.map(function (t, i) { return HD.person(Object.assign({}, t, { id: t.id + 'b', c: [C.dkgreen, C.blue, C.yellow][i], sleeve: [C.dkgreen, C.blue, C.yellow][i], c2: null, legs: C.navy, shoes: C.ink, wear: 'tunic', belt: null }), { x: [700, 830, 765][i], y: 700, sc: i === 2 ? .46 : .62, z: 11 }); }); now.forEach(function (n) { n.alpha = 0; HD.move(n, { alpha: 1 }, 700); }); await ctx.say('today'); await HD.next();
  }

  // ---- 4. Fly nearly five hundred years on, and count down
  async function fly(ctx, from, to) {
    HD.clear(); HD.noNext(); HD.scene = { top: '#a5dafb', bottom: '#69c06e' };
    HD.add({ z: 0, art: A('fly-sky', [-700, -1150, 2300, 2150], function () { P(poly([-720, -1170], [2320, -1170], [2320, 780], [-720, 780]), { f: C.sky, w: 0 }); P(poly([-720, 740], [2320, 746], [2320, 2170], [-720, 2170]), { f: C.green, s: C.dkgreen, w: 8 }); }, { frames: 1 }) });
    var yr = from, D = 620, go = [], X = function (y) { return 1250 + (y - from) / 100 * D; };
    for (var c = 0; c < 6; c++) go.push({ a: HD.add({ art: HD.pics.cloud, y: 160 + (c * 97) % 220, z: 2, sx: .8 + (c % 3) * .2 }), at: c * 400, s: .3 });
    for (var y = Math.ceil(from / 100) * 100; y < to; y += 100) (function (y) { go.push({ a: HD.add({ y: 850, z: 30, art: A('yr' + y, [-110, -260, 110, 12], function () { P(ln([0, 0], [0, -130]), { s: C.timber, w: 20 }); P(poly([-96, -236], [96, -236], [96, -124], [-96, -124]), { f: '#ffffff', s: C.timber, w: 8, flat: true }); TX(y, 0, -156, { size: 70, c: C.dkgrey }); }, { frames: 1 }) }), at: X(y), s: 1, year: y }); })(y);
    HD.MILESTONES.forEach(function (m) { if (m.year > from && m.year < to) go.push({ a: HD.add({ art: m.art, y: m.y || 765, z: 10, sx: 1.1 }), at: X(m.year) + 200, s: 1 }); });
    var pen = HD.add({ x: 1040, y: 545, z: 50, rot: -1.62, art: HD.pics.crayon, sx: 2.5 }), m = HD.maya({ x: 800, y: 545, sc: .8, z: 52 }), t = HD.theo({ x: 640, y: 560, sc: .8, z: 51 }); [m, t].forEach(function (a) { a.face(1).pose({ mouth: 'grin', lh: [-60, -150], rh: [86, -250] }); });
    HD.add({ x: 800, y: 205, z: 80, paint: function (g) { g.font = '400 128px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; var s = String(Math.round(yr)), later = yr > (from + to) / 2; g.lineWidth = 26; g.strokeStyle = '#fff'; g.strokeText(s, 0, 0); g.fillStyle = later ? C.blue : C.red; g.fillText(s, 0, 0); } });
    function put() { var off = (yr - from) / 100 * D; go.forEach(function (k) { k.a.x = k.s < 1 ? ((k.at - off * k.s) % 2600 + 2600) % 2600 - 500 : k.at - off; k.a.alpha = Math.abs(k.a.x - 800) < 1700 ? 1 : 0; if (k.year && !k.rung && yr >= k.year) { k.rung = 1; HD.sound('ding'); } }); } put();
    ctx.say('fly');
    await HD.hold({ x: 580, y: 280, w: 360, h: 300, ms: 5200, label: 'Hold on to fly through time', onHold: function (u, down) { yr = from + (to - from) * u; put(); var b = HD.calm ? 0 : Math.sin(HD.now() / 240) * 11; pen.y = 545 + b; m.y = 545 + b; t.y = 560 + b; if (down && Math.random() < .4) HD.puff('star', 500, 540 + b, { n: 1, spread: 30, push: 60, up: 20, wind: -260, life: 600, z: 49 }); if (down && !m.fast) { m.fast = 1; HD.sound('whoosh'); } } });
    ctx.good(800, 190); await HD.wait(900);
  }
  function rocket() { // very tall, white with black patches
    P(poly([-42, 0], [-42, -210], [42, -210], [42, 0]), { f: '#f7f8fa', w: 7 }); P(poly([-42, -210], [-34, -232], [34, -232], [42, -210]), { f: '#f7f8fa', w: 6 }); P(poly([-34, -232], [-34, -350], [34, -350], [34, -232]), { f: '#f7f8fa', w: 7 }); P(poly([-34, -350], [-20, -392], [20, -392], [34, -350]), { f: '#f7f8fa', w: 6 }); P(poly([-20, -392], [-20, -430], [0, -462], [20, -430], [20, -392]), { f: C.tin, w: 6 }); P(ln([0, -462], [0, -506]), { w: 7 });
    [[-40, -60, 0, 0], [2, -112, 40, -60], [-40, -206, -4, -160], [-32, -290, 0, -246], [2, -344, 32, -300]].forEach(function (b) { P(poly([b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]), { f: C.ink, w: 3 }); }); P(poly([-42, -10], [-70, 14], [-42, 14]), { f: '#f7f8fa', w: 6 }); P(poly([42, -10], [70, 14], [42, 14]), { f: '#f7f8fa', w: 6 }); [-24, 0, 24].forEach(function (x) { P(poly([x - 9, 2], [x + 9, 2], [x + 13, 20], [x - 13, 20]), { f: C.dkgrey, w: 5 }); });
  }
  function number(n) { return A('num' + n, [-110, -170, 110, 40], function () { TX(n, 0, 0, { size: 200, c: C.red, edge: '#ffffff' }); }); }
  async function launch(ctx) {
    await fly(ctx, 1492, 1969);
    var k = ctx.scene({ key: 'launch', sky: '#a9dcf7', ground: '#a9cf86', y: 700, maya: [330, 850, .72], theo: [560, 850, .72], more: function () { P(poly([800, 716], [1300, 716], [1340, 780], [760, 780]), { f: C.stone, s: C.dkgrey, w: 8 }); }, far: function () { P(poly([-720, 660], [2320, 660], [2320, 720], [-720, 720]), { f: '#5fb4d6', s: '#3a8fb4', w: 6 }); } });
    sign('1969', 420, 150, true); HD.add({ x: 1215, y: 726, z: 8, art: A('tower', [-90, -580, 90, 12], function () { [-40, 40].forEach(function (x) { P(ln([x, 0], [x, -540]), { s: C.red, w: 13 }); }); for (var i = 0; i < 9; i++) { P(ln([-40, -i * 60], [40, -60 - i * 60]), { s: C.red, w: 7 }); P(ln([-40, -60 - i * 60], [40, -60 - i * 60]), { s: C.red, w: 9 }); } }) });
    var r = HD.add({ x: 1050, y: 706, z: 12, sx: 1.12, tapBox: [-80, -420, 80, 0], art: A('rocket', [-90, -520, 90, 34], rocket) }), num;
    ctx.say('launch'); for (var n = 3; n > 0; n--) { await HD.tap(r, 'Count down: ' + n); HD.sound('ding'); if (num) HD.remove(num); num = HD.add({ x: 700, y: 440, z: 60, sx: 1.2, art: number(n) }); HD.pop(num, 260); HD.puff('steam', 1050, 730, { n: 3, push: 420, up: 40 }); await HD.wait(260); }
    HD.remove(num); HD.sound('roar'); HD.shake(20); ctx.say('off'); var on = true, f = HD.add({ z: 11, x: 1050, y: 730, sx: 1, art: HD.pics.fire, idle: function (a, t) { a.y = r.y + 14; a.rot = Math.PI; a.sy = 1.5 + Math.sin(t / 50) * .2; } }), last = 0;
    HD.every(function () { if (!on) return true; if (HD.now() - last > 60) { last = HD.now(); HD.puff('smoke', 1050, Math.min(730, r.y + 200), { n: 2, push: 760, up: 20, size: 1.7, life: 1700, z: 10 }); } }); [k.maya, k.theo].forEach(function (a) { a.pose({ mouth: 'wow', lh: [-80, -330], rh: [80, -330] }); });
    await HD.move(r, { y: 560 }, 1100, 'in'); HD.shake(16); await HD.move(r, { y: -400 }, 1700, 'in'); on = false; HD.remove(f); HD.pop(HD.add({ art: HD.pics.moon, x: 1050, y: 190, z: 3, sx: 1.2 })); await HD.wait(500); await ctx.say('four'); await HD.next();
  }

  // ---- 5. Land the Eagle with little puffs, then walk
  function eagle() {
    [-1, 1].forEach(function (s) { P(ln([60 * s, -120], [138 * s, -12]), { s: C.ink, w: 17 }); P(ln([60 * s, -120], [138 * s, -12]), { s: C.gold, w: 9 }); P(ln([88 * s, -58], [40 * s, -70]), { s: C.gold, w: 8 }); P(ell(142 * s, -6, 28, 10), { f: C.gold, s: '#7a5a10', w: 7 }); });
    P(poly([-24, -66], [24, -66], [36, -28], [-36, -28]), { f: C.dkgrey, w: 7 }); P(poly([-100, -72], [-100, -144], [-74, -158], [74, -158], [100, -144], [100, -72]), { f: C.gold, s: '#7a5a10', w: 8 }); [[-70, -140, -40, -90], [-30, -90, 4, -144], [30, -140, 64, -92]].forEach(function (l) { P(ln([l[0], l[1]], [l[2], l[3]]), { s: '#b98a14', w: 6 }); });
    P(poly([-74, -160], [-88, -210], [-52, -266], [52, -266], [88, -210], [74, -160]), { f: '#dfe3e8', w: 8 }); P(poly([-54, -236], [-20, -236], [-30, -204]), { f: C.night, w: 6 }); P(poly([54, -236], [20, -236], [30, -204]), { f: C.night, w: 6 }); P(poly([-22, -192], [22, -192], [22, -160], [-22, -160]), { f: C.dkgrey, w: 6 }); P(ln([0, -266], [0, -292]), { w: 6 }); P(ell(0, -298, 18, 9), { f: C.tin, w: 5 });
    P(ln([-12, -72], [-12, -8]), { s: C.tin, w: 6 }); P(ln([12, -72], [12, -8]), { s: C.tin, w: 6 }); [-58, -40, -22].forEach(function (y) { P(ln([-12, y], [12, y]), { s: C.tin, w: 5 }); });
  }
  function pack() { P(poly([-58, -296], [58, -296], [62, -150], [-62, -150]), { f: '#d9dde3', w: 7 }); }
  async function moon(ctx) {
    HD.clear(); HD.noNext(); HD.backdrop('explorers-moon', { sky: '#23243a', ground: MOON, groundLine: C.dkgrey, y: 690, far: function () { for (var i = 0; i < 60; i++) dot(R(-680, 2280), R(-480, 640), R(2, 5), '#ffffff'); P(ell(300, 250, 66), { f: C.sea, s: '#cfe6ff', w: 6 }); P(cr([[258, 226], [290, 200], [320, 214], [300, 250], [270, 256], [258, 226]]), { f: C.green, w: 0 }); P(cr([[300, 280], [336, 262], [346, 284], [316, 304], [300, 280]]), { f: C.green, w: 0 }); P(cr([[250, 262], [290, 268], [330, 244]]), { s: '#ffffff', w: 8 }); }, more: function () { [[120, 750, 74], [640, 850, 60], [1290, 800, 90], [1500, 740, 50], [-200, 820, 90], [1800, 840, 90]].forEach(function (c) { P(ell(c[0], c[1], c[2], c[2] * .26), { f: '#9a9da6', s: C.dkgrey, w: 6 }); }); } });
    sign('1969', 560, 150, true);
    var kids = [HD.person(Object.assign({}, HD.MAYA, { id: 'explorers-maya', wear: 'space', thin: false, sleeve: '#f2f4f7', legs: '#f2f4f7' }), { x: 150, y: 860, sc: .66, z: 40 }), HD.person(Object.assign({}, HD.THEO, { id: 'explorers-theo', who: null, wear: 'space', thin: false, sleeve: '#f2f4f7', legs: '#f2f4f7' }), { x: 1370, y: 860, sc: .66, z: 40, face: -1 })];
    var TOP = 370, GROUND = 770, v = 0, down = false, live = false, soft = false, L = HD.add({ x: 1010, y: TOP, z: 20, art: A('eagle', [-190, -320, 190, 16], eagle), sx: 1 }), flame = HD.add({ x: 1010, y: 0, z: 19, sx: .7, alpha: 0, rot: Math.PI, art: HD.pics.fire, idle: function (a, t) { a.y = L.y - 34; a.alpha = down && live ? 1 : 0; a.sy = .62 + Math.sin(t / 45) * .1; } });
    // The landing circle is green when the speed is safe, red when it is too fast.
    var spot = HD.add({ x: 1010, y: GROUND, z: 5, paint: function (g, t) { var ok = v < 96; g.lineWidth = 12; g.strokeStyle = ok ? '#43b04a' : '#e8392c'; g.globalAlpha = live ? .95 : 0; g.setLineDash([30, 18]); g.beginPath(); g.ellipse(0, 0, 200, 44, 0, 0, 7); g.stroke(); g.setLineDash([]); } });
    ctx.say('land'); await HD.wait(2000);
    await new Promise(function (ok) {
      var pad = HD.hot(HD.add({ x: 60, y: 100, w: 1480, h: 740, z: 1 }), 'Hold to puff the engine', { ring: false, down: function (e, h) { down = true; HD.sound('sizzle'); function up() { down = false; ['pointerup', 'pointercancel'].forEach(function (n) { h.b.removeEventListener(n, up); }); } ['pointerup', 'pointercancel'].forEach(function (n) { h.b.addEventListener(n, up); }); } });
      pad.b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); HD.poke(); down = true; } }); pad.b.addEventListener('keyup', function () { down = false; });
      function hint() { HD.hint(function () { return live && !down && v > 52 ? { hold: [L.x, L.y - 60] } : null; }); } hint(); live = true;
      HD.every(function (dt) {
        if (!live) return soft; var s = dt / 1000; v = down ? Math.max(18, v - 125 * s) : v + 30 * s; L.y += v * s; if (down && Math.random() < .12) HD.sound('pump'); if (down && L.y > 610 && Math.random() < .5) HD.puff('dust', L.x, GROUND, { n: 1, push: 700, up: 40, spread: 160, life: 700, z: 21 });
        if (L.y < GROUND) return; L.y = GROUND; live = false;
        if (v < 96) { soft = true; HD.unhot(pad); HD.hint(null); ok(); return true; }
        HD.sound('clunk'); HD.shake(14); HD.puff('dust', L.x, GROUND, { n: 14, push: 700, up: 160, spread: 220 }); kids.forEach(function (a) { a.pose({ mouth: 'oh' }); }); v = 0; down = false; HD.wobble(L); ctx.say('bump'); HD.wait(500).then(function () { return HD.move(L, { y: TOP }, 1300); }).then(function () { kids.forEach(function (a) { a.pose({ mouth: 'smile' }); }); v = 0; live = true; hint(); });
      });
    });
    HD.sound('clunk'); HD.puff('dust', L.x, GROUND, { n: 8, push: 500, up: 60, spread: 220 }); HD.remove([flame, spot]); ctx.good(1010, 400); kids.forEach(function (a) { a.cheer(); }); await ctx.say('soft');
    // the first steps
    var neil = HD.person({ id: 'explorers-neil', wear: 'space', c: '#f2f4f7', legs: '#f2f4f7', sleeve: '#f2f4f7', hair: '#b98a4a', shoes: '#c4c9d1', back: pack }, { x: 1010, y: 764, sc: .72, z: 24 }), buzz; neil.sx = neil.sy = .05; await HD.move(neil, { sx: .72, sy: .72 }, 450, 'out');
    function hop(a, x, h) { var x0 = a.x, u = 0, y = 800, y0 = a.y; return new Promise(function (ok) { HD.every(function (dt) { u = Math.min(1, u + dt / 1000); a.x = x0 + (x - x0) * u; a.y = y0 + (y - y0) * u - Math.sin(u * Math.PI) * h; if (u >= 1) { ok(); return true; } }); }); }
    ctx.say('step'); var print = A('print', [-70, -40, 70, 40], function () { turn(90, 0, 0, function () { boot(.4, '#8d9099', C.dkgrey); }); }), ghost = A('ghost', [-70, -60, 70, 60], function () { turn(90, 0, 0, function () { boot(.44, '#eef0f4', C.dkgrey); }); });
    neil.face(-1); var xs = [850, 700, 550];
    for (var i = 0; i < xs.length; i++) { var g = HD.add({ x: xs[i], y: 806, z: 22, art: ghost, ringR: 72 }); await HD.tap(g, 'Step here'); HD.remove(g); HD.sound('whoosh'); await hop(neil, xs[i], 120); HD.sound('step'); HD.puff('dust', xs[i], 800, { n: 6, up: 60, push: 260 }); HD.add({ x: xs[i], y: 806, z: 6, art: print }); if (i === 0) ctx.say('first'); }
    var flagAt = HD.add({ x: 300, y: 800, z: 21, art: A('flag', [-30, -330, 190, 14], function () { P(ln([0, 0], [0, -310]), { s: C.tin, w: 11 }); P(ln([0, -306], [160, -306]), { s: C.tin, w: 9 }); P(poly([4, -300], [158, -300], [154, -206], [4, -206]), { f: '#ffffff', w: 6, flat: true }); [0, 1, 2, 3].forEach(function (i) { P(ln([8, -290 + i * 25], [152, -290 + i * 25]), { s: C.red, w: 11 }); }); P(poly([6, -298], [66, -298], [66, -250], [6, -250]), { f: C.navy, w: 0 }); [[20, -284], [40, -284], [56, -284], [30, -266], [50, -266]].forEach(function (p) { dot(p[0], p[1], 3.6, '#ffffff'); }); [100, 128].forEach(function (x) { P(cr([[x, -298], [x + 6, -260], [x - 2, -208]]), { s: C.grey, w: 4 }); }); }) }); HD.pop(flagAt);
    buzz = HD.person({ id: 'explorers-buzz', wear: 'space', c: '#f2f4f7', legs: '#f2f4f7', sleeve: '#f2f4f7', hair: '#d9b36a', shoes: '#c4c9d1', back: pack }, { x: 1010, y: 764, sc: .05, z: 23, face: -1 }); HD.move(buzz, { sx: -.72, sy: .72 }, 400).then(function () { return hop(buzz, 800, 100); });
    ctx.say('flag'); var fl = 0; await HD.rub({ x: 300, y: 480, w: 180, h: 130, need: 700, axis: 'x', ring: true, label: 'Try to blow the flag', onMove: function () { if (fl++ % 9 === 0) HD.sound('paper'); } }); await HD.wait(200);
    var tv = HD.add({ x: 780, y: 385, z: 50, sx: .95, art: A('tv', [-190, -190, 190, 170], function () { P(ln([-10, -120], [-70, -180]), { w: 8 }); P(ln([10, -120], [70, -180]), { w: 8 }); P(poly([-160, -126], [160, -126], [160, 116], [-160, 116]), { f: C.brown, s: C.timber, w: 10 }); P(cr([[-136, -100], [80, -104], [90, 0], [82, 92], [-136, 90], [-144, 0], [-136, -100]]), { f: '#8d9099', w: 8 }); P(ln([-132, 50], [80, 50]), { s: '#e9eaee', w: 26 }); at(-26, 62, .32, function () { HD.figure({ wear: 'space', legs: '#f2f4f7', sleeve: '#f2f4f7', skin: '#d4d4d4', hair: '#777777' }, {}); }); dot(124, -70, 13, C.gold); dot(124, -28, 13, C.gold); [20, 44, 68].forEach(function (y) { P(ln([108, y], [142, y]), { s: C.timber, w: 6 }); }); P(ln([-110, 122], [-120, 150]), { s: C.timber, w: 12 }); P(ln([110, 122], [120, 150]), { s: C.timber, w: 12 }); }) }); HD.pop(tv); HD.sound('ding');
    await ctx.say('tv'); await ctx.say('nobody'); await HD.next();
  }

  // ---- 6. Seventy days against four
  async function race(ctx) {
    var k = ctx.scene({ key: 'race', sky: '#23243a', ground: C.sea, groundLine: C.blue, y: 480, far: function () { for (var i = 0; i < 50; i++) dot(R(-680, 2280), R(-480, 440), R(2, 5), '#ffffff'); P(ell(1410, 280, 104), { f: C.sea, s: '#cfe6ff', w: 7 }); P(cr([[1350, 230], [1400, 200], [1450, 224], [1430, 270], [1370, 290], [1350, 230]]), { f: C.green, w: 0 }); P(cr([[1400, 330], [1450, 310], [1470, 330], [1430, 360], [1400, 330]]), { f: C.green, w: 0 }); P(ell(190, 290, 82), { f: '#d7d9de', s: C.dkgrey, w: 7 }); P(ell(166, 266, 16, 13), { s: C.grey, w: 6 }); P(ell(216, 312, 12, 10), { s: C.grey, w: 6 }); }, more: function () {
      [[500, 560], [760, 820], [1000, 570], [640, 700], [1100, 800]].forEach(function (w) { P(cr([[w[0] - 40, w[1]], [w[0] - 18, w[1] - 14], [w[0], w[1]], [w[0] + 18, w[1] - 14], [w[0] + 40, w[1]]]), { s: '#1d5fb8', w: 7 }); });
      P(cr([[1340, 700], [1370, 640], [1500, 610], [2320, 590], [2320, 900], [1420, 860], [1330, 780], [1340, 700]]), { f: '#cdb878', s: C.brown, w: 8 }); at(1470, 690, .62, function () { HD.draw.wood(0, 0, 120, 150, { wall: '#ffffff', jetty: 0 }); }); P(cr([[-720, 640], [120, 630], [270, 690], [290, 750], [180, 810], [-720, 830], [-720, 640]]), { f: '#f5e4b0', s: C.bronze, w: 8 }); at(110, 690, .55, hut); palm(210, 730, .5); } });
    var day = 0, box = HD.add({ x: 800, y: 480, z: 40, paint: function (g) { var s = Math.floor(day) === 1 ? '1 day' : Math.floor(day) + ' days'; g.font = '400 92px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 24; g.strokeStyle = '#fff'; g.strokeText(s, 0, 30); g.fillStyle = C.red; g.fillText(s, 0, 30); } });
    var pod = HD.add({ x: 1290, y: 285, z: 20, rot: -1.571, sx: 1, art: A('pod', [-70, -190, 70, 80], function () { P(poly([-26, 20], [26, 20], [44, 66], [-44, 66]), { f: C.dkgrey, w: 7 }); P(poly([-44, 24], [-44, -76], [44, -76], [44, 24]), { f: '#e6e9ee', w: 8 }); P(ln([-40, -40], [40, -40]), { s: C.tin, w: 7 }); P(poly([-44, -80], [44, -80], [12, -150], [-12, -150]), { f: C.tin, w: 8 }); P(ell(0, -108, 10), { f: C.night, w: 5 }); P(ln([0, -150], [0, -176]), { w: 7 }); }) }), sh = HD.add({ x: 1190, y: 745, z: 21, sx: -.42, art: A('two', [-360, -500, 420, 70], function () { ship(true, onDeck); }), idle: function (a, t) { a.rot = HD.calm ? 0 : Math.sin(t / 600) * .03; } });
    function at4(d) { pod.x = 1290 - 780 * Math.min(1, d / 4); sh.x = 1190 - 800 * d / 70; }
    var pt = HD.add({ x: 1115, y: 215, w: 240, h: 140, z: 1 });
    ctx.say('race'); await HD.tap([pt, sh], ['Start the spaceship', 'Start the ship'], { ring: true }); HD.sound('whistle'); HD.sound('whoosh'); pod.idle = function () { if (day > 0 && day < 4 && Math.random() < .5) HD.puff('spark', pod.x + 10, 285, { n: 1, wind: 240, up: 10, life: 400, z: 19 }); };
    var o = { d: 0 }; HD.every(function () { if (day < 4) { day = Math.max(day, o.d); at4(day); } return day >= 4; }); await HD.move(o, { d: 4 }, 3200, 'line'); day = 4; at4(4); ctx.good(300, 285); HD.sound('cheer'); await ctx.say('quick'); ctx.say('help');
    await HD.rub({ x: 380, y: 530, w: 940, h: 300, need: 6500, axis: 'x', label: 'Blow the ship along', onMove: function (u) { day = 4 + 66 * u; at4(day); if (Math.random() < .08) HD.sound('splash'); if (Math.random() < .25) HD.puff('steam', sh.x + 150, 620, { n: 1, wind: -320, up: 8, size: .5, life: 600 }); } });
    day = 70; HD.sound('splash'); await ctx.say('slow'); await ctx.say('same'); await HD.next();
  }

  var both = function () { P(poly([-440, -110], [440, -110], [440, 122], [-440, 122]), { f: '#ffffff', w: 9, flat: true }); P(ln([-150, 14], [150, 14]), { s: C.blue, w: 11 }); P(ln([118, -12], [154, 14], [118, 40]), { s: C.blue, w: 11 }); at(-325, 66, .29, function () { ship(true); }); at(340, 104, .5, function () { HD.figure({ wear: 'space', legs: '#f2f4f7', sleeve: '#f2f4f7', hair: '#b98a4a', back: pack }, { rh: [90, -390] }); }); TX('1492', -190, -40, { size: 60, c: C.red }); TX('1969', 190, -40, { size: 60, c: C.blue }); };
  HD.place({
    slug: 'explorers',
    L: {
      q: 'Look at this footprint in the grey dust. Who made it?', guess: 'A giant! A great big giant in wellies!',
      sail: '1492. Christopher Columbus sets sail from Spain. Rub up a wind!', nowind: 'No wind! And no engine, so they had to wait. Blow again!', stars: 'At night, the stars helped sailors find the way. Follow them!', weeks: 'Land! It took about ten weeks, with a long stop on the way.',
      village: 'But look, people already live here! It’s their home. Have a look around.', taino: 'These are Taíno people. Their families have lived here for a very long time.', hut: 'A round house, made of poles and thatch.', hammock: 'A comfy cotton bed that swings. The word hammock comes from the Taíno people!', canoe: 'A canoe, made from one big tree. Canoe was their word too!', ships: 'And here comes Columbus. He thinks he has sailed to Asia!',
      cruel: 'Columbus was cruel to the people here. He took some of them away from their homes. That was very wrong.', more: 'More ships came. Many people were enslaved. Many died, from cruelty and sickness.', name: 'He even gave their island a new name. Rub the sand to find its real one.', real: 'Guanahani! That is what the people who lived here called it.', today: 'Taíno families still live today, on other islands and far away.',
      fly: 'Now we’ll fly on to a very different journey. Press and hold on tight!', launch: '1969. Three astronauts are going to the Moon! Tap to count down.', off: 'Blast off!', four: 'It took them about four days to get there.',
      land: 'Help the Eagle land! Press and hold to puff the engine and slow it down.', bump: 'Bump! Too fast. Up you go, and puff a bit sooner.', soft: 'As soft as a feather! The Eagle has landed.', step: 'Out comes Neil Armstrong. Tap to help him step!', first: 'He was the first person ever to walk on the Moon.', flag: 'Try to blow the flag. It won’t flap! There’s no air on the Moon.', tv: 'Back on Earth, millions of people watched it on television.', nobody: 'And nobody lived on the Moon, so nobody lost their home.',
      race: 'Which journey was quicker? Tap one, and they’ll both set off!', quick: 'Four days, and they’re at the Moon! The ship has hardly started.', help: 'Blow the ship along!', slow: 'Seventy days! There at last.', same: 'Very different trips, but both crews went into the unknown.',
      clue: 'Which of these could be real clues about our two journeys?', c1: 'A photograph of a boot print on the Moon.', c2: 'A photograph of Columbus on his ship.', c2no: 'It can’t be! In 1492, nobody had invented cameras.', c3: 'A very old copy of Columbus’s diary.', c4: 'Real rocks, brought back from the Moon.',
      answer: 'So it wasn’t a giant, Theo! It was an astronaut, walking on the Moon.', end: 'Columbus sailed in 1492. Armstrong walked on the Moon in 1969. Well done!'
    },
    ask: { thing: A('ask', [-250, -230, 250, 230], function () { P(poly([-225, -205], [225, -205], [225, 205], [-225, 205]), { f: '#b4b7be', s: C.brown, w: 14 }); for (var i = 0; i < 40; i++) dot(R(-200, 200), R(-180, 180), R(2, 5), '#8d9099'); turn(16, 0, 0, function () { boot(1.32, '#8d9099', '#4b4e58'); }); }), y: 400, q: 'q', guess: 'guess', guessPic: function () { at(0, 66, 1, function () { [-34, 34].forEach(function (x) { P(cr([[x - 20, -120], [x - 20, -34], [x - 26, 0], [x + 44, 0], [x + 38, -28], [x + 16, -42], [x + 18, -120], [x - 20, -120]]), { f: C.green, s: C.dkgreen, w: 7 }); P(ln([x - 20, -104], [x + 18, -104]), { s: C.dkgreen, w: 7 }); }); }); } },
    steps: [sail, village, name, launch, moon, race],
    clues: { say: 'clue', cards: [
      { label: 'A photograph of a boot print', say: 'c1', real: true, pic: function () { HD.draw.photo(270, 250, function () { at(0, -8, .66, function () { boot(1, '#8d9099', '#4b4e58'); }); }); } },
      { label: 'A photograph of Columbus’s ship', say: 'c2', real: false, why: 'c2no', pic: function () { at(-26, 0, 1, function () { HD.draw.photo(260, 240, function () { at(0, 66, .36, function () { ship(true); }); }); }); at(120, 84, .7, function () { HD.draw.camera(1); }); } },
      { label: 'An old copy of a diary', say: 'c3', real: true, pic: function () { HD.draw.book(130, 180); at(66, 40, .13, function () { ship(true); }); } },
      { label: 'Moon rocks', say: 'c4', real: true, pic: function () { P(poly([-126, 92], [-110, 116], [110, 116], [126, 92]), { f: C.tin, w: 7 }); [[-62, 48, 52, 44], [58, 42, 60, 50], [-4, -22, 56, 48]].forEach(function (r) { P(bumpy(r[0], r[1], r[2], r[3], .1, 5), { f: C.grey, s: C.dkgrey, w: 7 }); P(ell(r[0] - 12, r[1] - 8, 9, 7), { s: C.dkgrey, w: 4 }); P(ell(r[0] + 18, r[1] + 12, 6, 5), { s: C.dkgrey, w: 4 }); }); } }
    ] },
    stick: { say: 'answer', get end() { HD.pop(HD.add({ x: 800, y: 690, z: 45, art: A('both', [-460, -130, 460, 140], both) })); return 'end'; } }
  });
})();
