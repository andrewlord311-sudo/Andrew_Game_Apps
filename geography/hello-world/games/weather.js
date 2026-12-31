/* Weather: dress for the day, turn the year, match the seasons. The United Kingdom's weather, as school asks for. */
(function () {
  var HD = window.HD, SE = ['spring', 'summer', 'autumn', 'winter'], COL = { spring: '#f7b8cf', summer: '#ffd45c', autumn: '#f8dcae', winter: '#bfe3f2' };
  var icon = HD.art('ic-wx', [-100, -100, 100, 100], function () { P(ell(28, -34, 40), { f: C.yellow }); P(blob([[-84, 30], [-74, -8], [-36, -18], [-10, -46], [34, -36], [50, -4], [80, 6], [82, 34], [0, 42]]), { f: C.white }); [-46, -4, 38].forEach(function (x) { P(tear(x, 84, 11, 34), { f: C.sea, lift: 2 }); }); });
  var garden = HD.art('wx-garden', [-520, 0, 2120, 1060], function () { P(blob([[-520, 520], [100, 440], [500, 500], [1000, 430], [1500, 500], [2120, 450], [2120, 800], [-520, 800]]), { f: '#8cc48a', lift: 4 }); P(blob([[-520, 640], [300, 610], [900, 636], [1500, 606], [2120, 630], [2120, 1055], [-520, 1055]]), { f: '#74b35c', lift: 12 }); P(poly([60, 640], [60, 250], [84, 250], [84, 640]), { f: C.brown }); P(poly([960, 640], [960, 250], [984, 250], [984, 640]), { f: C.brown }); P(cr([[72, 268], [300, 300], [520, 308], [760, 300], [972, 268]]), { s: C.white, w: 7 }); });
  function peg(f) { return function () { f(); [-26, 26].forEach(function (x) { P(poly([x - 6, -112], [x + 6, -112], [x + 6, -78], [x - 6, -78]), { f: C.tan, lift: 3 }); }); }; }
  var THING = {
    sun: HD.art('wx-hat', [-110, -120, 110, 100], peg(function () { P(ell(0, 10, 92, 30), { f: C.straw }); P(blob([[-50, 6], [-44, -66], [0, -86], [44, -66], [50, 6], [0, 18]]), { f: C.straw }); P(blob([[-50, -14], [0, -4], [50, -14], [50, 8], [0, 18], [-50, 8]]), { f: C.red, flat: 1 }); })),
    rain: HD.art('wx-brolly', [-110, -120, 110, 110], peg(function () { P(ln([0, -40], [0, 74], [18, 88], [32, 74]), { s: C.brown, w: 9 }); P(blob([[-90, 10], [-70, -56], [0, -88], [70, -56], [90, 10], [46, -4], [0, 10], [-46, -4]]), { f: C.teal }); P(cr([[-44, -2], [-30, -50], [0, -86], [30, -50], [44, -2]]), { s: C.white, w: 5 }); })),
    coat: HD.art('wx-coat', [-110, -120, 110, 110], peg(function () { P(blob([[-40, -84], [40, -84], [92, -10], [66, 12], [44, -14], [50, 88], [-50, 88], [-44, -14], [-66, 12], [-92, -10]]), { f: C.red }); [-40, -4, 34].forEach(function (y) { P(ell(0, y, 8), { f: C.yellow, lift: 3 }); }); P(blob([[-44, -92], [44, -92], [38, -70], [-38, -70]]), { f: C.yellow }); })),
    wind: HD.art('wx-kite', [-110, -120, 110, 120], peg(function () { P(poly([0, -88], [60, -16], [0, 78], [-60, -16]), { f: C.purple }); P(poly([0, -88], [60, -16], [0, -16]), { f: C.yellow, flat: 1 }); P(poly([0, 78], [-60, -16], [0, -16]), { f: C.coral, flat: 1 }); P(cr([[0, 78], [18, 94], [-6, 106], [16, 116]]), { s: C.ink, w: 4 }); }))
  };
  var flake = HD.art('wx-flake', [-14, -14, 14, 14], function () { P(ell(0, 0, 8), { f: C.white, lift: 2 }); }), rdrop = HD.art('wx-rdrop', [-12, -30, 12, 8], function () { P(tear(0, 4, 7, 28), { f: C.sea, lift: 1 }); }), gust = HD.art('wx-gust', [-120, -40, 120, 40], function () { P(cr([[-100, 10], [-20, 2], [50, 8], [84, -10], [66, -28], [48, -14]]), { s: 'rgba(255,255,255,.85)', w: 9 }); });
  async function dress(ctx) {
    var s = ctx.scene({ sky: '#bfe6f5', ground: '#74b35c', back: garden }), bn = HD.barn({ x: 1250, y: 830, sc: 1.6 }), sky = [], sun = HD.add({ art: HD.art('wx-sun', [-110, -110, 110, 110], function () { for (var i = 0; i < 12; i++) turn(i * 30, 0, 0, function () { P(poly([-9, -72], [0, -104], [9, -72]), { f: C.orange, lift: 2 }); }); P(ell(0, 0, 68), { f: C.yellow }); }), x: 1390, y: 170, z: 4, alpha: 0 });
    function weather(k) {
      HD.remove(sky); sky = []; sun.alpha = k === 'sun' ? 1 : 0; HD.scene.top = { rain: '#9fb3c8', sun: '#bfe9fb', coat: '#d3dff0', wind: '#c4dcea' }[k]; bn.wear = null;
      var n = k === 'sun' ? 0 : k === 'wind' ? 6 : 44; for (var i = 0; i < n; i++) (function (i) { var a = HD.add({ art: k === 'rain' ? rdrop : k === 'coat' ? flake : gust, x: (i * 397) % 1900 - 150, y: (i * 251) % 860, z: 50, sx: k === 'wind' ? .9 : .7 + (i % 4) * .2 }); a.idle = function () { if (HD.calm) return; if (k === 'wind') { a.x += 9; if (a.x > 1800) a.x = -250; } else { a.y += k === 'rain' ? 15 : 3.2; if (k === 'coat') a.x += Math.sin(a.y / 60 + i); if (a.y > 900) a.y = -30; } }; sky.push(a); })(i);
      HD.sound(k === 'rain' ? 'splash' : k === 'wind' ? 'whoosh' : 'magic');
    }
    var line = ['sun', 'wind', 'rain', 'coat'].map(function (k, i) { var a = HD.add({ art: THING[k], x: 190 + i * 222, y: 372, z: 20, id: k, tapBox: [-100, -110, 100, 110] }); a.idle = function (q, t) { q.rot = Math.sin(t / 600 + i * 2) * .04; }; return a; }), NAME = { sun: 'A sun hat', wind: 'A kite', rain: 'An umbrella', coat: 'A warm coat' }, days = ['rain', 'sun', 'coat', 'wind'];
    for (var d = 0; d < 4; d++) {
      var k = days[d], left = line.slice(), right = line.filter(function (a) { return a.id === k; })[0], miss = false; weather(k); ctx.say(k);
      while (true) { var a = await HD.tap(left, left.map(function (b) { return NAME[b.id]; }), { right: right, hint: d === 0 || miss }); if (a === right) break; miss = true; HD.wobble(a); ctx.say('no-' + a.id); left = left.filter(function (b) { return b !== a; }); }
      var c = HD.add({ art: THING[k], x: a.x, y: a.y, z: 70 }); a.alpha = .001; await HD.move(c, { x: 1250, y: k === 'wind' ? 330 : 640 }, 520); 
      if (k === 'wind') { var str = HD.add({ z: 65, paint: function (g) { g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(1190, 690); g.quadraticCurveTo(1180, 520, c.x, c.y + 78); g.stroke(); } }); c.idle = function (q, t) { q.x = 1180 + Math.sin(t / 700) * 60; q.y = 230 + Math.sin(t / 430) * 30; q.rot = Math.sin(t / 700) * .15; }; } else { HD.remove(c); bn.wear = k; }
      bn.pose = 'cheer'; HD.good(1250, 520); await ctx.say('yes-' + k); bn.pose = 'idle'; a.alpha = 1;
    }
    HD.cheer(); await ctx.next();
  }
  function tree(k, big) { return HD.art('wx-tree-' + k, [-230, -440, 230, 30], function () {
    P(blob([[-34, 10], [-22, -120], [-26, -210], [26, -210], [22, -120], [38, 10]]), { f: C.brown }); [[-20, -180, -120, -300], [16, -190, 110, -310], [0, -200, 6, -350], [-14, -150, -140, -210], [14, -160, 140, -226]].forEach(function (b) { P(cr([[b[0], b[1]], [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2 - 10], [b[2], b[3]]]), { s: C.brown, w: 15 }); });
    var L = [[-110, -290], [0, -350], [108, -296], [-60, -230], [66, -236], [0, -280]];
    if (k === 'winter') { [[-120, -300], [110, -312], [6, -354], [-140, -212], [140, -230]].forEach(function (p) { P(ell(p[0], p[1], 24, 9), { f: C.white, lift: 3 }); }); return; }
    L.forEach(function (p, i) { P(bumpy(p[0], p[1], 84, 66, .08, 9), { f: { spring: i % 2 ? '#bfe08a' : '#a9d676', summer: i % 2 ? '#4f9f4c' : '#5fb257', autumn: i % 3 ? '#ee9a45' : '#d8603a' }[k], lift: 5 }); });
    if (k === 'spring') for (var i = 0; i < 26; i++) P(ell(R(-170, 170), R(-390, -200), 11), { f: i % 2 ? C.pink : C.white, lift: 2 }); if (k === 'autumn') for (i = 0; i < 14; i++) P(ell(R(-200, 200), R(0, 20), 13, 7), { f: i % 2 ? C.orange : C.red, lift: 2 }); if (k === 'summer') for (i = 0; i < 9; i++) P(ell(R(-150, 150), R(-370, -210), 12), { f: C.red, lift: 3 });
  }); }
  var T = {}; SE.forEach(function (k) { T[k] = tree(k); });
  var wheel = HD.art('wx-wheel', [-260, -260, 260, 260], function () { P(ell(0, 0, 232), { f: C.white, lift: 14 }); SE.forEach(function (k, i) { var a = (i * 90 - 90) * Math.PI / 180, b = a + Math.PI / 2, r = 212; P('M0,0L' + r * Math.cos(a) + ',' + r * Math.sin(a) + 'A' + r + ',' + r + ' 0 0 1 ' + r * Math.cos(b) + ',' + r * Math.sin(b) + 'Z', { f: COL[k], flat: 1 }); at(118 * Math.cos(a + .785), 118 * Math.sin(a + .785) + 48, .22, T[k].fn); }); });
  var needle = HD.art('wx-needle', [-40, -230, 40, 40], function () { P(poly([-12, 0], [0, -206], [12, 0]), { f: C.ink }); P(ell(0, 0, 26), { f: C.ink }); });
  async function year(ctx) {
    ctx.scene({ sky: '#cfeefa', ground: '#cfeefa', mel: { x: 140, y: 830, sc: .9 } }); HD.add({ art: HD.art('wx-lawn', [-520, 0, 2120, 1060], function () { P(blob([[-520, 700], [200, 668], [900, 700], [1500, 670], [2120, 690], [2120, 1055], [-520, 1055]]), { f: '#8cc152', lift: 12 }); }), z: 3 }); var snow = HD.add({ art: HD.art('wx-snowlawn', [-520, 0, 2120, 1060], function () { P(blob([[-520, 700], [200, 668], [900, 700], [1500, 670], [2120, 690], [2120, 1055], [-520, 1055]]), { f: C.white, lift: 12 }); }), z: 4, alpha: 0 });
    var trees = {}; SE.forEach(function (k, i) { trees[k] = HD.add({ art: T[k], x: 560, y: 780, z: 10, sx: 1.5, alpha: i ? 0 : 1 }); }); HD.add({ art: wheel, x: 1200, y: 400, z: 8 }); var nd = HD.add({ art: needle, x: 1200, y: 400, z: 30, rot: Math.PI / 4 }); ctx.say('turn');
    for (var i = 0; i < 4; i++) {
      var pts = []; for (var j = 0; j <= 8; j++) { var a = (i * 90 - 45 + j * 11.25) * Math.PI / 180; pts.push([1200 + 170 * Math.cos(a), 400 + 170 * Math.sin(a)]); } var A = SE[i], B = SE[(i + 1) % 4], base = Math.PI / 4 + i * Math.PI / 2;
      await HD.trace(pts, { near: 130, ink: false, colour: C.ink, label: 'Turn the year to ' + B, onMove: function (u) { nd.rot = base + u * Math.PI / 2; trees[A].alpha = 1 - u; trees[B].alpha = u; if (B === 'winter') snow.alpha = u; if (A === 'winter') snow.alpha = 1 - u; } });
      HD.note(i * 2, .3); HD.puff(B === 'autumn' ? 'leaf' : 'star', 560, 420, { n: 10, spread: 260, fall: 200, life: 1500 }); await ctx.say(B);
    }
    HD.cheer(); await ctx.say('mel:round'); await ctx.next();
  }
  var IT = {
    spring: HD.art('wx-nest', [-100, -100, 100, 90], function () { [-34, 0, 34].forEach(function (x) { P(ell(x, -14, 24, 28), { f: C.yellow }); dot(x - 7, -20, 3.5); dot(x + 7, -20, 3.5); P(poly([x - 6, -12], [x + 6, -12], [x, -2]), { f: C.orange, flat: 1 }); }); P(blob([[-78, 4], [0, 16], [78, 4], [56, 58], [0, 68], [-56, 58]]), { f: C.brown }); for (var i = 0; i < 9; i++) P(ln([R(-60, 40), R(14, 50)], [R(-30, 66), R(14, 50)]), { s: C.tan, w: 4 }); }),
    summer: HD.art('wx-ice', [-100, -100, 100, 100], function () { P(poly([-38, -4], [38, -4], [0, 90]), { f: C.tan }); P(bumpy(0, -34, 50, 46, .06, 9), { f: C.pink }); P(ell(10, -76, 13), { f: C.red, lift: 3 }); }),
    autumn: HD.art('wx-conker', [-100, -100, 100, 90], function () { P(blob([[-80, 20], [-40, -60], [10, -20], [60, -70], [84, 10], [20, 30], [0, 76], [-20, 30]]), { f: C.orange }); P(ell(-8, 16, 34, 32), { f: '#7a3b22' }); P(ell(-8, 4, 16, 10), { f: C.straw, flat: 1 }); }),
    winter: HD.art('wx-snowman', [-100, -110, 100, 100], function () { P(ell(0, 44, 54, 48), { f: C.white }); P(ell(0, -30, 36, 34), { f: C.white }); dot(-12, -38, 5); dot(12, -38, 5); P(poly([0, -30], [32, -22], [0, -20]), { f: C.orange, flat: 1 }); P(cr([[-28, -6], [0, 4], [28, -6]]), { s: C.red, w: 13 }); P(poly([-26, -60], [26, -60], [20, -92], [-20, -92]), { f: C.ink, lift: 3 }); })
  };
  async function match(ctx) {
    ctx.scene({ sky: '#cfeefa', ground: '#e8f3d8', mel: { x: 110, y: 850, sc: .74 }, barn: { x: 1500, y: 700, sc: .74, flip: 1 } });
    var Z = SE.map(function (k, i) { return HD.add({ art: HD.art('wx-card-' + k, [-180, -230, 180, 240], function () { P(blob([[-150, -196], [0, -204], [150, -196], [156, 0], [150, 200], [0, 206], [-150, 200], [-156, 0]]), { f: C.white, lift: 12 }); P(blob([[-132, -178], [0, -186], [132, -178], [136, -30], [132, 90], [0, 94], [-132, 90], [-136, -30]]), { f: COL[k], flat: 1 }); at(0, 82, .56, T[k].fn); TX(k[0].toUpperCase() + k.slice(1), 0, 158, { size: 44, still: 1 }); }), x: 260 + i * 360, y: 290, z: 5, id: k }); });
    var I = ['autumn', 'winter', 'spring', 'summer'].map(function (k, i) { return HD.add({ art: IT[k], x: 350 + i * 300, y: 700, z: 20, id: k, ringR: 96 }); }), N = { autumn: 'Conkers and leaves', winter: 'A snowman', spring: 'Baby birds', summer: 'An ice cream' }; ctx.say('match');
    await HD.drag({ items: I, targets: Z, near: 40, once: true, accept: function (a, b) { return a.id === b.id; }, labels: I.map(function (a) { return N[a.id]; }), targetLabels: SE, at: function (it, t) { return [t.x + 88, t.y + 34]; }, onDrop: function (it, t, n) { it.sx = it.sy = .8; HD.note(4 - n, .3); HD.good(t.x, t.y - 60); ctx.say('in-' + it.id); }, onMiss: function () { ctx.say('miss'); } });
    HD.cheer(); await ctx.say('barn:south'); await ctx.next();
  }
  HD.game({ id: 'weather', name: 'Weather', icon: icon, steps: [dress, year, match], L: {
    rain: 'It is raining! What does Barnaby need?', sun: 'Now it is hot and sunny. What does he need?', coat: 'Brrr, snow! What does he need now?', wind: 'It is very windy. What could he play with?',
    'yes-rain': 'An umbrella! It keeps the rain off.', 'yes-sun': 'A sun hat! It keeps the sun off his head.', 'yes-coat': 'A warm coat! It keeps the heat in.', 'yes-wind': 'A kite! The wind holds it up.',
    'no-rain': 'An umbrella is for rain. Try again.', 'no-sun': 'A sun hat is for hot sun. Try again.', 'no-coat': 'A thick coat is for the cold. Try again.', 'no-wind': 'A kite is for a windy day. Try again.',
    turn: 'It is spring. Turn the wheel, and see the year go by.', summer: 'Summer! The days are long and warm, and the tree is full of leaves.', autumn: 'Autumn! It gets cooler, and the leaves fall.', winter: 'Winter! The days are short and cold. This tree has no leaves.', spring: 'Spring again! It gets warmer, and new leaves grow.', round: 'Four seasons, round and round, every year!',
    match: 'Drag each one to its season.', miss: 'Not that season. Look at the tree.', 'in-spring': 'Lots of baby birds hatch in spring.', 'in-summer': 'Ice cream on a hot summer day!', 'in-autumn': 'Conkers fall in autumn.', 'in-winter': 'It is sometimes cold enough for snow in winter.', south: 'When it is summer in the United Kingdom, it is winter in Australia!'
  } });
})();
