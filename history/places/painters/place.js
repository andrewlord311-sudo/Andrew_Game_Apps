/* Two painters as witnesses: Pieter Bruegel (1565) and L. S. Lowry (1930). Facts: channel/projects/history-world/research/facts/painters.md
   Every picture here is our own. The village is not a copy of a Bruegel, and the mill town is drawn in the house crayon style: Lowry is in copyright.
   What the child does: walks about inside a snowy village, rolls a hoop and walks on stilts, then becomes the painter and finds that what is left out is lost,
   colours a mill town with five crayons and lets the crowd out, compares the two, and paints today's street for detectives of the future. */
(function () {
  var A = function (k, box, fn, o) { return HD.art('pt-' + k, box, fn, o); };
  function land(top, y) { var a = top[0], b = top[top.length - 1]; return cr(top) + 'L' + b[0] + ',' + y + 'L' + a[0] + ',' + y + 'L' + a[0] + ',' + a[1]; } // hills with square bottom corners, to fit a frame
  // ---- the village, long ago
  function cottage(w, h) {
    P(poly([-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]), { f: C.plaster, s: C.timber, w: 8 }); P(ln([-w / 2, -h * .5], [w / 2, -h * .5]), { s: C.timber, w: 6 }); [-.18, .2].forEach(function (u) { P(ln([w * u, -h], [w * u, 0]), { s: C.timber, w: 6 }); });
    P(poly([-w * .44, 0], [-w * .44, -h * .7], [-w * .24, -h * .7], [-w * .24, 0]), { f: C.brown, s: C.timber, w: 6 }); P(poly([w * .26, -h * .58], [w * .42, -h * .58], [w * .42, -h * .84], [w * .26, -h * .84]), { f: '#ffd98a', s: C.timber, w: 5 });
    P(poly([w * .16, -h * 1.5], [w * .16, -h * 2.05], [w * .3, -h * 2.05], [w * .3, -h * 1.3]), { f: C.brick, s: '#6d2a1c', w: 6 });
    P(cr([[-w * .66, -h * .84], [-w * .4, -h * 1.45], [0, -h * 1.95], [w * .4, -h * 1.45], [w * .66, -h * .84], [w * .3, -h * .96], [0, -h * .92], [-w * .3, -h * .96], [-w * .66, -h * .84]]), { f: C.straw, s: C.bronze, w: 8 });
    P(cr([[-w * .5, -h * 1.26], [-w * .3, -h * 1.66], [0, -h * 1.99], [w * .3, -h * 1.66], [w * .5, -h * 1.26], [w * .3, -h * 1.4], [w * .12, -h * 1.5], [-w * .1, -h * 1.42], [-w * .3, -h * 1.5], [-w * .5, -h * 1.26]]), { f: '#ffffff', s: C.tin, w: 5, flat: true });
  }
  function bareTree(h) { P(ln([0, 0], [-4, -h * .5], [2, -h]), { s: C.timber, w: 15 }); [[-.42, -.8, -46], [-.5, -.86, 48], [-.68, -.98, -34], [-.72, -1.02, 34]].forEach(function (b) { P(ln([0, h * b[0]], [b[2], h * b[1]]), { s: C.timber, w: 8 }); P(ln([b[2] * .6, h * (b[0] + b[1]) / 2 - 6], [b[2] * 1.1, h * (b[0] + b[1]) / 2 - 10]), { s: C.timber, w: 5 }); }); }
  function snowy(key, o) { return Object.assign({ key: key, sky: '#cfdfdc', y: 560, ground: '#ffffff', groundLine: C.tin, far: function () {
    P(cr([[-720, 560], [-300, 380], [100, 470], [520, 350], [900, 460], [1300, 340], [1800, 440], [2320, 560]]), { f: '#e6eeee', s: C.tin, w: 7 }); [[-240, 1], [30, .9], [560, .7], [690, .6], [1010, .7], [1560, 1.1], [1830, 1]].forEach(function (t) { at(t[0], 566, t[1], function () { bareTree(230); }); }); at(790, 556, .42, function () { cottage(220, 120); }); at(910, 556, .36, function () { cottage(200, 130); });
  }, more: function () { for (var i = 0; i < 22; i++) P(cr([[-600 + i * 130, 640 + (i * 83) % 240], [-575 + i * 130, 632 + (i * 83) % 240], [-545 + i * 130, 640 + (i * 83) % 240]]), { s: '#d5e0e4', w: 6 }); if (o.extra) o.extra(); } }, o); }
  var K = function (id, c, hat, hatc, hair, x) { return Object.assign({ id: 'pt-' + id, kid: true, c: c, legs: '#7a5a3c', hat: hat, hatc: hatc, hair: hair, belt: C.timber }, x || {}); };
  var HOOPER = K('hoop', C.blue, 'cap', C.red, C.brown), FROG1 = K('frog1', C.bronze, 'cap', C.dkgreen, '#7a3a1a'), FROG2 = K('frog2', C.dkgreen, 'cap', C.brown, C.straw), TALL = K('stilt', C.red, 'cap', C.navy, C.brown), GIRL = K('girl', '#8d5a7a', 'bonnet', C.white, C.brown, { wear: 'dress', apron: '#f4efe2', legs: null, belt: null });
  var MAN = { id: 'pt-man', c: '#7c5a3a', legs: C.dkgrey, hat: 'cap', hatc: C.dkgrey, beard: C.brown, hair: C.brown, belt: C.timber }, WIFE = { id: 'pt-wife', wear: 'dress', c: '#7a3b3b', apron: '#f4efe2', hat: 'head', hatc: C.white, hair: C.brown };
  function hoopFn() { P(ell(0, 0, 50), { s: C.timber, w: 15 }); P(ell(0, 0, 50), { s: C.bronze, w: 8 }); P(ln([-8, -56], [8, -44]), { s: C.timber, w: 7 }); }
  var hoop = A('hoop', [-66, -66, 66, 66], hoopFn);
  var stick = function () { P(ln([0, 0], [46, 34]), { s: C.timber, w: 10 }); };
  function dogFn(c) { c = c || C.brown; [-42, -26, 28, 44].forEach(function (x) { P(ln([x, -40], [x + 3, -3]), { s: C.ink, w: 15 }); P(ln([x, -40], [x + 3, -3]), { s: c, w: 8 }); }); P(cr([[-54, -58], [-78, -84], [-74, -104]]), { s: C.ink, w: 13 }); P(cr([[-54, -58], [-78, -84], [-74, -104]]), { s: c, w: 7 }); P(ell(-2, -56, 56, 24), { f: c, w: 6 }); P(ell(62, -82, 26, 23), { f: c, w: 6 }); P(ell(84, -76, 15, 10), { f: c, w: 5 }); dot(96, -78, 5); dot(66, -88, 4); P(cr([[48, -100], [36, -86], [40, -66]]), { s: C.ink, w: 10 }); }
  var dog = A('dog', [-95, -120, 115, 10], function () { dogFn(); });

  function smallVillage() { // the framed picture: 460 x 320
    P(poly([-230, -160], [230, -160], [230, 160], [-230, 160]), { f: '#cfdfdc', w: 6 }); P(land([[-228, -14], [-120, -60], [0, -20], [120, -66], [228, -20]], 157), { f: '#ffffff', s: C.tin, w: 5, flat: true });
    at(-190, 6, .45, function () { bareTree(230); }); at(-105, 34, .66, function () { cottage(170, 96); }); at(140, 6, .44, function () { cottage(180, 100); }); at(212, 14, .4, function () { bareTree(220); });
    P(ell(70, 74, 110, 36), { f: '#bfe0ea', s: C.sea, w: 5 }); [[20, 76, GIRL, .22], [70, 92, FROG2, .22], [118, 74, MAN, .2]].forEach(function (p) { at(p[0], p[1], p[3], function () { HD.figure(p[2], { lh: [-90, -200], rh: [90, -200] }); }); });
    at(-168, 140, .27, function () { HD.figure(HOOPER, { rh: [80, -130] }); }); at(-122, 128, .27, hoopFn); at(-54, 146, .25, function () { HD.figure(FROG1, {}); }); at(-10, 146, .25, function () { HD.figure(TALL, { lh: [-80, -300], rh: [80, -300] }); }); at(180, 146, .5, function () { dogFn(); });
  }
  function frame(w, h, c) { P(poly([-w / 2 - 30, -h / 2 - 30], [w / 2 + 30, -h / 2 - 30], [w / 2 + 30, h / 2 + 30], [-w / 2 - 30, h / 2 + 30]), { f: c || C.gold, s: '#8a6a10', w: 9 }); }
  var framedVillage = A('framed-village', [-275, -205, 275, 205], function () { frame(460, 320); smallVillage(); }, { frames: 1, res: 1.3 });

  // ---- 1. Inside the picture
  async function village(ctx) {
    var k = ctx.scene(snowy('village', { maya: [620, 868, .58], theo: [760, 868, .58], extra: function () { P(ell(800, 690, 235, 66), { f: '#bfe0ea', s: C.sea, w: 8 }); [[690, 676], [860, 716], [930, 676]].forEach(function (s) { P(cr([[s[0], s[1]], [s[0] + 40, s[1] + 8], [s[0] + 76, s[1]]]), { s: '#ffffff', w: 6 }); }); } }));
    HD.every(function () { if (Math.random() < .12) HD.puff('snow', Math.random() * 1700 - 50, -20, { n: 1, up: -90, push: 40, life: 7000, z: 70 }); });
    var house = HD.add({ x: 1360, y: 600, z: 5, sx: 1.35, art: A('cottage', [-150, -260, 150, 14], function () { cottage(200, 112); }) }), h2 = HD.add({ x: 130, y: 590, z: 5, sx: 1.2, art: house.art });
    var boy = HD.person(HOOPER, { x: 190, y: 770, sc: .58, z: 16 }), ring = HD.add({ art: hoop, x: 262, y: 738, z: 17, sx: .62 }); boy.pose({ rh: [80, -120] }).hold(stick, 'stick');
    var f1 = HD.person(FROG1, { x: 450, y: 660, sc: .55, z: 9 }), f2 = HD.person(FROG2, { x: 550, y: 660, sc: .55, z: 9 }), fr = HD.add({ x: 400, y: 460, w: 200, h: 200, z: 1 });
    var ice = [[GIRL, 690, 690], [MAN, 800, 712], [WIFE, 910, 692]].map(function (p) { var a = HD.person(p[0], { x: p[1], y: p[2], sc: .5, z: 12 }); a.pose({ lh: [-104, -230], rh: [104, -230] }); return a; }), icy = HD.add({ x: 660, y: 520, w: 290, h: 200, z: 1 });
    var st = HD.person(TALL, { x: 1150, y: 690, sc: .55, z: 15 }), legs = [-1, 1].map(function (s) { return HD.add({ x: 0, y: 0, z: 14, art: A('stilt', [-16, -230, 34, 8], stiltFn), idle: function (a) { a.x = st.x + s * 20; a.y = 790; a.rot = HD.calm ? 0 : Math.sin(HD.now() / 500 + s) * .03; } }); }); st.pose({ lh: [-44, -170], rh: [44, -170] });
    await ctx.say('village');
    await ctx.look([
      { a: boy, label: 'The boy with a hoop', say: 'hoop', act: async function () { var on = true; HD.every(function () { ring.x = boy.x + 72 * (boy.sx < 0 ? -1 : 1); ring.rot = ring.x / 31; return !on; }); await boy.walk(350, 700); await boy.walk(190, 700); boy.face(1); await HD.wait(40); on = false; } },
      { a: icy, label: 'The people on the ice', say: 'ice', stand: 480, act: async function () { HD.sound('whoosh'); await Promise.all(ice.map(function (p, i) { return HD.move(p, { x: p.x + [90, -80, -70][i], rot: .12 }, 700).then(function () { return HD.move(p, { x: p.x - [90, -80, -70][i], rot: 0 }, 700); }); })); } },
      { a: st, label: 'The child on stilts', say: 'stilts', act: async function () { for (var i = 0; i < 4; i++) { HD.sound('step'); await HD.move(st, { x: st.x + (i < 2 ? 34 : -34), rot: i % 2 ? .1 : -.1 }, 260); } st.rot = 0; } },
      { a: fr, label: 'Leapfrog', say: 'frog', stand: 480, act: async function () { HD.move(f2, { sy: .36 }, 160); HD.move(f1, { x: 645 }, 480, 'line'); f1.pose({ lh: [-90, -300], rh: [90, -300] }); await HD.jump(f1, 150); HD.sound('step'); f1.pose({ lh: null, rh: null }); await HD.move(f2, { sy: .55 }, 160); await f1.walk(450, 500); f1.face(1); } },
      { a: house, label: 'The cold little house', say: 'cold', act: async function () { for (var i = 0; i < 3; i++) { HD.puff('smoke', 1422, 330, { n: 1, up: 120, size: .7, life: 1800 }); await HD.wait(260); } } }
    ], { kids: k, min: 4 });
    await ctx.say('bruegel'); await ctx.next();
  }
  function stiltFn() { P(ln([0, -222], [0, 0]), { s: C.timber, w: 15 }); P(ln([0, -222], [0, 0]), { s: C.bronze, w: 8 }); P(poly([-6, -100], [24, -100], [18, -78], [-6, -78]), { f: C.brown, s: C.timber, w: 5 }); }

  // ---- 2. Play the games: keep the hoop going, then left, right on stilts
  async function games(ctx) {
    var k = ctx.scene(snowy('games', { maya: [180, 740, .72], theo: [1380, 700, .72, 20] })), M = k.maya; HD.add({ x: 1130, y: 580, z: 5, sx: 1.2, art: A('cottage', [-150, -260, 150, 14], function () { cottage(200, 112); }) });
    var r = HD.add({ art: hoop, x: 270, y: 700, z: 41, sx: .9 }); M.pose({ rh: [86, -150], mouth: 'grin' }).hold(stick, 'stick'); ctx.say('roll');
    var bump = HD.add({ x: 690, y: 706, z: 8, art: A('mound', [-150, -80, 150, 20], function () { P(cr([[-140, 6], [-70, -40], [0, -58], [70, -40], [140, 6], [-140, 6]]), { f: '#ffffff', s: C.tin, w: 7, flat: true }); }) }), last = 0;
    await HD.trace([[270, 700], [440, 700], [560, 690], [690, 600], [820, 690], [960, 700], [1180, 700]], { label: 'Roll the hoop along', ink: false, near: 120, onMove: function (u, p) { r.x = p[0]; r.y = p[1]; r.rot = p[0] / 45; M.x = p[0] - 92; M.y = 740 + (p[1] - 700) * .9; M.step = Math.floor(p[0] / 45) % 4; if (p[0] - last > 60) { last = p[0]; HD.sound('step'); HD.puff('snow', p[0], p[1] + 40, { n: 3, up: 140, fall: 400, life: 600, size: 1.4 }); } } });
    M.step = 0; M.y = 740; HD.move(r, { rot: r.rot + 2, x: 1230 }, 400, 'out'); ctx.good(1180, 640); M.cheer(); await ctx.say('rolled'); HD.remove(r); M.hold(null, 'none'); M.pose({ rh: null }); M.walk(1230, 400);
    var T = k.theo, top = 150; HD.sound('pop'); T.z = 30; T.face(1); T.x = 300; T.y = 840 - 98; T.sx = T.sy = .72; T.pose({ lh: [-52, -150], rh: [52, -150] });
    var legs = [-1, 1].map(function (s) { return HD.add({ x: 300 + s * 58, y: 850, z: 29, sx: 1.25, side: s, tapBox: [-52, -92, 52, 14], ringR: 66, art: A('stilt', [-16, -230, 34, 8], stiltFn) }); });
    T.idle = function () { T.x = (legs[0].x + legs[1].x) / 2; }; ctx.say('stilt'); var turn = 1, n = 0, told = false;
    while (n < 7) {
      var L = await HD.tap(legs, ['Left stilt', 'Right stilt'], { right: legs[turn], ring: n < 2 }), i = legs.indexOf(L);
      if (i !== turn) { T.pose({ mouth: 'oh' }); HD.sound('nope'); HD.wobble(T); await HD.wobble(L); if (!told) { told = true; ctx.say('other'); } T.pose({ mouth: 'smile' }); continue; }
      n++; turn = 1 - turn; HD.sound('step'); HD.move(T, { rot: i ? -.07 : .07 }, 150); L.y = 815; await HD.move(L, { x: legs[1 - i].x + 116 }, 240); L.y = 850; HD.puff('snow', L.x, 846, { n: 4, up: 120, fall: 400, life: 500, size: 1.4 });
    }
    T.rot = 0; T.pose({ mouth: 'grin' }); HD.cheer(T.x, 400); M.cheer(); await ctx.say('stilted'); await ctx.next();
  }

  // ---- 3. The painter chooses. What is left out is lost.
  var THINGS = [
    ['The little house', function () { at(0, 82, .82, function () { cottage(190, 104); }); }], ['The people on the ice', function () { P(ell(0, 62, 100, 30), { f: '#bfe0ea', s: C.sea, w: 6 }); at(-40, 70, .4, function () { HD.figure(GIRL, { lh: [-100, -220], rh: [100, -220] }); }); at(42, 72, .37, function () { HD.figure(WIFE, { lh: [-104, -240], rh: [104, -240] }); }); }],
    ['A dog', function () { at(-6, 66, 1.15, function () { dogFn(); }); }], ['A hoop', function () { at(-34, 90, .5, function () { HD.figure(HOOPER, { rh: [80, -120] }); }); at(46, 56, .62, hoopFn); }],
    ['A hunter with one small fox', function () { at(0, 92, .46, function () { P(ln([-120, -330], [130, -250]), { s: C.timber, w: 13 }); HD.figure(MAN, { rh: [70, -272] }); P(cr([[122, -250], [140, -214], [134, -170], [116, -150]]), { s: C.ink, w: 40 }); P(cr([[122, -250], [140, -214], [134, -170], [116, -150]]), { s: C.orange, w: 28 }); P(cr([[118, -152], [112, -128]]), { s: C.white, w: 17 }); }); }]
  ];
  async function choose(ctx) {
    var k = ctx.scene(snowy('choose', { maya: [640, 862, .68], theo: [1360, 862, .68] })); HD.add({ x: 1050, y: 880, z: 6, art: A('easel', [-330, -800, 330, 20], function () { [-1, 1].forEach(function (s) { P(ln([s * 60, -780], [s * 250, 0]), { s: C.timber, w: 25 }); P(ln([s * 60, -780], [s * 250, 0]), { s: C.brown, w: 14 }); }); P(poly([-330, -262], [330, -262], [330, -238], [-330, -238]), { f: C.brown, s: C.timber, w: 6 }); }) });
    var canvas = HD.add({ x: 1050, y: 400, z: 8, art: A('canvas', [-330, -235, 330, 235], function () { P(poly([-315, -218], [315, -218], [315, 218], [-315, 218]), { f: '#ffffff', w: 9, flat: true }); P(poly([-300, -203], [300, -203], [300, 203], [-300, 203]), { f: '#cfdfdc', w: 4 }); P(land([[-298, 20], [-150, -30], [0, 14], [150, -36], [298, 6]], 201), { f: '#ffffff', s: C.tin, w: 6, flat: true }); }, { frames: 1 }) });
    var pos = [[180, 240], [450, 240], [180, 480], [450, 480], [315, 715]], its = THINGS.map(function (t, i) { return HD.add({ x: pos[i][0], y: pos[i][1], z: 30, i: i, art: A('thing' + i, [-125, -115, 125, 110], t[1]) }); }); its.forEach(function (t) { HD.pop(t); }); k.maya.hold(function () { P(ln([-10, 26], [18, -40]), { s: C.brown, w: 10 }); P(tear(18, -36, 10, 26), { f: C.red, s: C.red, w: 4 }); }, 'brush').pose({ rh: [84, -210] });
    ctx.say('choose'); var got = [];
    await new Promise(function (ok) { HD.drag({ items: its, labels: THINGS.map(function (t) { return t[0]; }), targets: [canvas], targetLabels: ['Paint it in the picture'], near: 40, at: function (it) { var x = Math.max(850, Math.min(1250, it.x)), y = Math.max(330, Math.min(500, it.y)), free = function (p) { return got.every(function (g) { return Math.hypot(g.px - p[0], g.py - p[1]) > 170; }); }, to = [[x, y], [865, 480], [1235, 480], [1050, 350], [865, 340], [1235, 340]].filter(free)[0] || [x, y]; it.px = to[0]; it.py = to[1]; return to; }, onDrop: function (it) { if (got.length >= 3) return; got.push(it); HD.sound('scribble'); it.z = 9 + it.y / 1000; HD.move(it, { sx: .82, sy: .82 }, 200); HD.puff('star', it.x, it.y, { n: 6, spread: 120 }); if (got.length === 3) HD.wait(500).then(ok); } }); });
    var left = its.filter(function (t) { return got.indexOf(t) < 0; }), pic = got.map(function (t) { var a = HD.add({ x: t.x, y: t.y, z: t.z, sx: .82, art: t.art }); return a; }), out = left.map(function (t) { return HD.add({ x: t.home[0], y: t.home[1], z: 30, art: t.art }); }); HD.remove(its);
    ctx.good(1050, 330); await ctx.say('lovely'); ctx.say('leftout'); k.theo.pose({ mouth: 'oh' });
    while (out.length) { var o = await HD.tap(out, 'This was left out'); out.splice(out.indexOf(o), 1); HD.sound('whoosh'); HD.puff('snow', o.x, o.y, { n: 16, spread: 200, up: 60, size: 2 }); await HD.move(o, { alpha: 0, y: o.y - 40 }, 700); }
    await ctx.say('chose'); await ctx.next();
  }

  // ---- 4. A mill town, coloured with five crayons. Our own town, our own people.
  var FIVE = [['Black', '#4a4a4a'], ['White', '#f6f3ea'], ['Red', '#d8402c'], ['Blue', '#3f6fae'], ['Yellow', '#dcb04a']], LINE = '#3a3a3a';
  var PARTS = {
    hill: { box: [-880, -330, 640, 100], fn: function (c) { P(cr([[-860, 76], [-850, -40], [-700, -150], [-400, -230], [-10, -300], [200, -230], [440, -90], [600, 10], [300, 16], [40, 26], [-60, 76], [-860, 76]]), { f: c, s: LINE, w: 7 }); } },
    homes: { box: [-370, -250, 340, 130], fn: function (c) { for (var i = 0; i < 4; i++) at(-270 + i * 170, -40 + i * 40, 1, function () { P(poly([-74, 70], [-74, -90], [74, -90], [74, 70]), { f: c, s: LINE, w: 7 }); P(poly([-86, -88], [-60, -142], [60, -142], [86, -88]), { f: '#8a8f96', s: LINE, w: 7 }); P(poly([28, -142], [28, -176], [52, -176], [52, -142]), { f: c, s: LINE, w: 6 }); [-40, 34].forEach(function (x) { P(poly([x - 16, -66], [x + 16, -66], [x + 16, -30], [x - 16, -30]), { f: '#fff6cf', s: LINE, w: 5 }); }); P(poly([-54, 70], [-54, 0], [-20, 0], [-20, 70]), { f: '#ffffff', s: LINE, w: 5 }); P(poly([14, 6], [48, 6], [48, 40], [14, 40]), { f: '#fff6cf', s: LINE, w: 5 }); }); } },
    mill: { box: [-290, -330, 290, 20], fn: function (c) { P(poly([-270, 10], [-270, -270], [270, -270], [270, 10]), { f: c, s: LINE, w: 9 }); P(poly([-270, -270], [-180, -316], [-180, -270], [-90, -316], [-90, -270], [0, -316], [0, -270], [90, -316], [90, -270], [180, -316], [180, -270], [270, -316], [270, -270]), { f: c, s: LINE, w: 7 }); for (var r = 0; r < 2; r++) for (var i = 0; i < 6; i++) P(poly([-242 + i * 86, -236 + r * 74], [-194 + i * 86, -236 + r * 74], [-194 + i * 86, -188 + r * 74], [-242 + i * 86, -188 + r * 74]), { f: '#fff6cf', s: LINE, w: 5 }); } },
    stacks: { box: [-190, -330, 190, 14], fn: function (c) { [[-130, 280], [90, 320]].forEach(function (s) { P(poly([s[0] - 34, 0], [s[0] - 22, -s[1] + 20], [s[0] + 22, -s[1] + 20], [s[0] + 34, 0]), { f: c, s: LINE, w: 8 }); P(ln([s[0] - 28, -s[1] + 16], [s[0] + 28, -s[1] + 16]), { s: LINE, w: 13 }); }); } },
    gate: { box: [-90, -140, 90, 12], fn: function (c) { P(poly([-76, 0], [-76, -124], [76, -124], [76, 0]), { f: c, s: LINE, w: 8 }); P(ln([0, -122], [0, -2]), { s: LINE, w: 7 }); [-1, 1].forEach(function (k) { P(ln([k * 66, -110], [k * 10, -14]), { s: LINE, w: 5 }); dot(k * 16, -60, 6, LINE); }); } }
  };
  function part(n, i) { var p = PARTS[n]; return A('part-' + n + i, p.box, function () { p.fn(i < 0 ? '#ffffff' : FIVE[i][1]); }); }
  var CROWD = [{ c: '#4f5358', legs: C.ink, hat: 'flat', hatc: '#77705f', tache: C.brown }, { wear: 'dress', c: '#3f5a86', hat: 'head', hatc: '#a33a2c', hair: C.brown }, { wear: 'coat', c: '#6b4a30', legs: C.ink, hat: 'flat', hair: C.brown, scarf: C.red }, { wear: 'dress', c: '#a33a2c', hat: 'head', hatc: '#e8e2d2', skin: HD.SKIN[1] }, { c: '#3f5a86', legs: C.dkgrey, hat: 'flat', hatc: '#4a4a4a', beard: '#8b8b8b', hair: '#8b8b8b' }, { wear: 'coat', c: '#4a4a4a', legs: C.ink, hat: 'bowler', tache: C.ink, glasses: true }, { wear: 'dress', c: '#8a6d2c', hat: 'head', hatc: '#3f5a86', hair: C.ink, skin: HD.SKIN[2] }];
  CROWD.forEach(function (c, i) { c.id = 'pt-crowd' + i; });
  async function mill(ctx) {
    var k = ctx.scene({ key: 'mill', sky: '#e3e6e3', y: 640, ground: '#efece2', groundLine: C.grey, maya: [95, 850, .62, 60], theo: [1505, 700, .62, 60], far: function () { P(cr([[-720, 640], [-300, 520], [200, 560], [700, 500], [1300, 540], [2320, 640]]), { f: '#d3d8d4', s: C.grey, w: 6 }); }, more: function () { P(ln([-720, 700], [2320, 704]), { s: '#c4bfb2', w: 7 }); } });
    var when = HD.add({ x: 800, y: 180, z: 80, paint: function (g) { g.font = '400 130px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = '#fff'; g.strokeText('1930', 0, 0); g.fillStyle = C.red; g.fillText('1930', 0, 0); } }); HD.pop(when);
    var defs = [['hill', 800, 640, 4, 'The hill'], ['homes', 410, 560, 6, 'The houses'], ['stacks', 1160, 380, 5, 'The chimneys'], ['mill', 1130, 640, 7, 'The mill'], ['gate', 1130, 650, 8, 'The mill gate']];
    var ps = defs.map(function (d) { return HD.add({ part: d[0], x: d[1], y: d[2], z: d[3], label: d[4], art: part(d[0], -1), ringR: { gate: 86, stacks: 120, mill: 150, homes: 170, hill: 60 }[d[0]] }); }); ps[0].tapBox = [-44, -300, 56, -150]; ps[3].tapBox = [-270, -300, 270, -130]; ps[2].tapBox = [-170, -320, 130, -40];
    await ctx.say('lowry'); HD.move(when, { alpha: 0 }, 400);
    var cs = FIVE.map(function (c, i) { return HD.add({ x: 480 + i * 160, y: 860, z: 50, i: i, rot: 0, tapBox: [-40, -140, 40, 6], ringR: 78, art: A('crayon' + i, [-44, -150, 44, 14], function () { P(poly([-28, 6], [-28, -96], [28, -96], [28, 6]), { f: c[1], s: LINE, w: 7 }); P(poly([-28, -96], [28, -96], [0, -142]), { f: c[1], s: LINE, w: 7 }); P(ln([-26, -74], [26, -74]), { s: i === 0 ? '#ffffff' : LINE, w: 6 }); }) }); }); cs.forEach(function (c) { HD.pop(c); });
    ctx.say('five');
    await new Promise(function (ok) {
      var pen = -1, used = 0, left = ps.slice().reverse(), over = false, hs = [];
      function pick(c) { pen = c.i; HD.sound('pop'); cs.forEach(function (d) { HD.move(d, { y: d === c ? 815 : 860, sx: d === c ? 1.2 : 1, sy: d === c ? 1.2 : 1 }, 160); }); }
      cs.forEach(function (c) { hs.push(HD.hot(c, FIVE[c.i][0] + ' crayon', { ring: false, tap: function () { pick(c); used = 0; } })); });
      ps.forEach(function (p) { hs.push(HD.hot(p, p.label, { ring: false, tap: function () { if (over) return; if (pen < 0) { cs.forEach(function (c) { HD.jump(c, 24); }); return; } p.art = part(p.part, pen); HD.sound('scribble'); HD.wobble(p); var c = HD.centre(p); HD.puff('star', c.x, c.y, { n: 6, spread: 160 }); used = 1; left = left.filter(function (q) { return q !== p; }); if (!left.length) { over = true; HD.hint(null); hs.forEach(HD.unhot); HD.wait(500).then(ok); } } })); });
      HD.hint(function () { return !left.length ? null : { tap: pen < 0 || used ? cs[[3, 2, 0, 4, 1][ps.length - left.length]] : left[0] }; });
    });
    cs.forEach(function (c, i) { HD.move(c, { y: 1080 }, 300 + i * 60, 'in').then(function () { HD.remove(c); }); }); ctx.good(800, 300); HD.every(function () { if (Math.random() < .07) { var s = Math.random() < .5 ? [1030, 105] : [1250, 70]; HD.puff('smoke', s[0], s[1], { n: 1, up: 40, wind: 90, size: 1, life: 2600, z: 6, spread: 10 }); } });
    ctx.say('gates'); await HD.tap(ps[4], 'Open the mill gate'); HD.sound('clunk'); HD.add({ x: 1130, y: 650, z: 7.5, art: A('dark', [-90, -140, 90, 12], function () { P(poly([-76, 0], [-76, -124], [76, -124], [76, 0]), { f: '#3a332d', s: LINE, w: 8 }); }) }); HD.move(ps[4], { sx: .12, x: 1052 }, 400);
    ctx.say('crowd'); var spots = [[260, 850], [1330, 830], [470, 800], [690, 860], [880, 800], [1080, 860], [610, 770]], walkers = CROWD.map(function (c, i) { return HD.wait(i * 330).then(async function () { var p = HD.person(c, { x: 1130, y: 660, sc: .34, z: 12 }); HD.move(p, { sy: .56 }, 900); await p.walk(1130 + (spots[i][0] > 1130 ? 60 : -60), 350, 700); p.z = 20 + (spots[i][1] - 760) / 10; await p.walk(spots[i][0], Math.max(700, Math.abs(spots[i][0] - 1130) * 1.5), spots[i][1]); p.pose({ mouth: 'smile' }); return p; }); });
    var d = HD.add({ art: dog, x: 1700, y: 850, z: 30, sx: -.62, sy: .62 }); HD.wait(1200).then(function () { HD.move(d, { x: 380 }, 2600, 'line'); });
    var folk = await Promise.all(walkers); folk.forEach(function (p) { p.sx = p.sx < 0 ? -.56 : .56; }); await ctx.say('smoky'); await ctx.next();
  }

  // ---- 5. The two pictures side by side: what is different, and what is the same?
  function smallTown() {
    P(poly([-230, -160], [230, -160], [230, 160], [-230, 160]), { f: '#e3e6e3', w: 6 }); P(land([[-228, 30], [-100, 20], [100, 34], [228, 26]], 157), { f: '#efece2', s: C.grey, w: 5 });
    at(-30, 26, .23, function () { PARTS.hill.fn(FIVE[1][1]); }); at(120, -34, .4, function () { PARTS.stacks.fn(FIVE[0][1]); }); at(112, 50, .4, function () { PARTS.mill.fn(FIVE[2][1]); }); at(112, 54, .4, function () { PARTS.gate.fn(FIVE[3][1]); }); at(-118, 4, .32, function () { PARTS.homes.fn(FIVE[2][1]); }); [[96, -166], [170, -178]].forEach(function (s) { P(bumpy(s[0] - 20, s[1] + 24, 28, 14, .15, 6), { f: C.grey, s: C.dkgrey, w: 4 }); });
    CROWD.forEach(function (c, i) { at(-190 + i * 58, 146 - (i % 2) * 28, .23, function () { HD.figure(c, {}); }); }); at(206, 150, .3, function () { dogFn(); });
  }
  async function compare(ctx) {
    var k = ctx.scene({ key: 'gallery', sky: '#e9d8ea', y: 650, ground: C.floor, groundLine: C.brown, maya: [90, 850, .6], theo: [1500, 700, .6], more: function () { for (var i = 0; i < 6; i++) P(ln([-720, 706 + i * 55], [2320, 708 + i * 55]), { s: '#a87640', w: 4 }); } });
    var tag = function (t, x, y, c) { HD.add({ x: x, y: y, z: 20, art: A('tag-' + t, [-150, -60, 150, 24], function () { TX(t, 0, 0, { size: 46, c: c, edge: '#ffffff' }); }, { frames: 1 }) }); };
    var v = HD.add({ x: 330, y: 300, z: 5, art: framedVillage, ringR: 200 }), t = HD.add({ x: 1270, y: 300, z: 5, ringR: 200, art: A('framed-town', [-275, -205, 275, 205], function () { frame(460, 320); smallTown(); }, { frames: 1, res: 1.3 }) }), both = HD.add({ x: 800, y: 300, z: 5, art: A('both', [-160, -170, 160, 170], function () { P(ell(0, 0, 140, 150), { f: '#fff6cf', s: C.purple, w: 9 }); P(poly([-104, -122], [26, -122], [26, -44], [-104, -44]), { f: C.straw, s: C.brown, w: 8 }); P(poly([-26, -92], [104, -92], [104, -14], [-26, -14]), { f: C.tin, s: C.brown, w: 8 }); }) }); tag('1565', 330, 556, C.red); tag('1930', 1270, 556, C.red);
    var defs = [['A tall chimney', t, function () { P(poly([-96, 88], [-96, 30], [-60, 6], [-60, 30], [-24, 6], [-24, 30], [96, 30], [96, 88]), { f: C.brick, w: 6 }); at(8, 88, .52, function () { PARTS.stacks.fn(FIVE[0][1]); }); P(bumpy(-34, -84, 38, 18, .15, 6), { f: C.grey, s: C.dkgrey, w: 4 }); P(bumpy(48, -92, 34, 15, .15, 6), { f: C.grey, s: C.dkgrey, w: 4 }); }], ['A straw roof', v, function () { at(0, 78, .72, function () { cottage(190, 104); }); }], ['A dog', both, function () { at(-6, 56, 1.05, function () { dogFn(); }); }], ['Busy people', both, function () { at(-52, 88, .4, function () { HD.figure(WIFE, {}); }); at(48, 88, .4, function () { HD.figure(CROWD[0], {}); }); }]];
    var cards = [1, 2, 0, 3].map(function (n, i) { var d = defs[n]; return HD.add({ x: 350 + i * 265, y: 740, z: 30, home2: d[1], card: n, art: A('cmp' + n, [-122, -118, 122, 118], function () { HD.draw.paperCard(220, 212); d[2](); }) }); }); cards.forEach(function (c) { HD.pop(c); });
    await ctx.say('same'); var nb = 0;
    await HD.drag({ items: cards, labels: cards.map(function (c) { return defs[c.card][0]; }), targets: [v, both, t], targetLabels: ['The village', 'In both pictures', 'The mill town'], near: 50, accept: function (c, g) { return c.home2 === g; }, onMiss: function (c, g) { k.theo.pose({ mouth: 'oh' }); ctx.say(c.card === 0 ? 'nomill' : c.card === 1 ? 'nostraw' : 'inboth'); },
      at: function (c, g) { return g === both ? [738 + (nb++) * 122, 372] : [g.x + (g === v ? 130 : -130), 440]; }, onDrop: function (c, g) { HD.move(c, { sx: .54, sy: .54 }, 200); k.theo.pose({ mouth: 'smile' }); HD.puff('star', g.x, g.y, { n: 7, spread: 160 }); } });
    k.maya.pose({ mouth: 'grin' }); await ctx.say('ordinary'); await ctx.next();
  }

  // ---- 6. Paint today, for the detectives of the future
  async function mine(ctx) {
    var k = ctx.scene({ key: 'today', sky: '#a9dcf7', y: 600, ground: '#a8adb3', groundLine: C.dkgrey, maya: [90, 850, .62], theo: [1510, 690, .62], far: function () { for (var i = -3; i < 8; i++) HD.draw.brick(160 + i * 262, 600, 236, 210, { wall: [C.brick, '#e8d3a2', '#c98f6a'][(i + 3) % 3], door: [C.blue, C.red, C.dkgreen][(i + 3) % 3] }); }, more: function () { P(poly([-720, 610], [2320, 610], [2320, 660], [-720, 660]), { f: '#d9d5cb', s: C.grey, w: 6 }); } });
    var T = [
      ['A car', 430, 760, 1.25, function () { P(cr([[-130, -26], [-126, -62], [-78, -72], [-48, -110], [40, -112], [78, -70], [124, -58], [132, -26], [-130, -26]]), { f: C.sea, w: 7 }); P(poly([-46, -74], [-30, -100], [32, -100], [56, -72]), { f: '#e4f3fa', w: 5 }); HD.wheel(-78, -20, 25); HD.wheel(76, -20, 25); }, [-150, -130, 150, 14]],
      ['A post box', 850, 650, 1, function () { P(poly([-34, 0], [-34, -136], [34, -136], [34, 0]), { f: C.red, w: 7 }); P(cr([[-42, -134], [-30, -162], [0, -172], [30, -162], [42, -134], [-42, -134]]), { f: C.red, w: 7 }); P(ln([-18, -112], [18, -112]), { w: 9 }); P(poly([-16, -86], [16, -86], [16, -56], [-16, -56]), { f: '#ffffff', w: 4 }); P(ln([-38, -4], [38, -4]), { w: 11 }); }, [-60, -185, 60, 14]],
      ['A wheelie bin', 1040, 650, 1, function () { P(poly([-38, -10], [-46, -112], [46, -112], [38, -10]), { f: C.dkgreen, w: 7 }); P(poly([-54, -112], [-46, -132], [50, -132], [56, -112]), { f: C.dkgreen, w: 7 }); HD.wheel(28, -10, 15); }, [-70, -145, 70, 14]],
      ['Somebody on their phone', 1230, 670, .56, function () { HD.figure({ wear: 'tunic', c: C.orange, legs: C.navy, skin: HD.SKIN[3], hair: C.ink, do: 'curly', shoes: C.white, hold: function () { at(4, -22, .42, function () { HD.draw.phone(1); }); } }, { rh: [70, -240], mouth: 'grin' }); }, [-130, -420, 130, 20]],
      ['A bicycle', 1090, 810, 1.1, function () { [-62, 62].forEach(function (x) { P(ell(x, -38, 36), { w: 8 }); dot(x, -38, 5); }); P(ln([-62, -38], [-18, -92], [44, -92], [6, -38], [-62, -38]), { s: C.purple, w: 9 }); P(ln([6, -38], [-22, -106]), { s: C.purple, w: 9 }); P(ln([62, -38], [42, -118], [66, -122]), { s: C.purple, w: 8 }); P(ln([-38, -108], [-8, -108]), { w: 12 }); }, [-115, -140, 115, 14]]
    ];
    var tray = T.map(function (d, i) { return HD.add({ x: 360 + i * 220, y: 205, z: 50, i: i, art: A('tray' + i, [-104, -104, 104, 104], function () { P(ell(0, 0, 90), { f: '#ffffff', w: 7, flat: true }); var b = d[5], s = 125 / Math.max(b[2] - b[0], b[3] - b[1]); at(-(b[0] + b[2]) / 2 * s, -(b[1] + b[3]) / 2 * s, s, d[4]); }) }); }); tray.forEach(function (a) { HD.pop(a); });
    ctx.say('mine'); while (tray.length) { var a = await HD.tap(tray, tray.map(function (q) { return T[q.i][0]; })), d = T[a.i]; tray.splice(tray.indexOf(a), 1); HD.remove(a); var o = HD.add({ x: d[1], y: d[2], z: 10 + d[2] / 100, sx: d[3], art: A('today' + a.i, d[5], d[4]) }); HD.pop(o); HD.puff('star', o.x, o.y - 60, { n: 6, spread: 120 }); }
    ctx.say('you'); var pen = HD.add({ art: HD.pics.crayon, x: 700, y: 800, z: 60, rot: .5, sx: .7 });
    await new Promise(function (ok) { var len = 0, shown = false; var pad = HD.scribble({ x: 130, y: 110, w: 1290, h: 740, label: 'Draw yourself', onMove: function (p, s) { pen.x = p[0]; pen.y = p[1]; var c = s[s.length - 1], b = c[c.length - 2]; len += Math.hypot(p[0] - b[0], p[1] - b[1]); }, onStroke: function () { more(); }, onKey: function () { len = 999; more(); } });
      HD.hint(function () { var p = []; for (var i = 0; i <= 14; i++) p.push([680 + Math.sin(i / 14 * 6.283) * 46, 560 - Math.cos(i / 14 * 6.283) * 46]); return { path: p.concat([[680, 640], [680, 730], [640, 810]]) }; });
      function more() { if (shown || len < 160) return; shown = true; HD.hint(null); ctx.next().then(function () { pad.stop(); HD.remove(pen); HD.add(pad.ink); pad.ink.z = 30; ok(); }); } });
    // hang it on the wall of the future
    HD.sound('magic'); HD.add({ x: 800, y: 450, z: 55, art: A('bigframe', [-1500, -900, 1500, 1200], function () { P(poly([-1480, -880], [1480, -880], [1480, -395], [-1480, -395]), { f: '#d9ccf0', s: '#d9ccf0', w: 0 }); P(poly([-1480, 385], [1480, 385], [1480, 1180], [-1480, 1180]), { f: '#d9ccf0', w: 0 }); [-1, 1].forEach(function (s) { P(poly([s * 740, -400], [s * 1480, -400], [s * 1480, 390], [s * 740, 390]), { f: '#d9ccf0', w: 0 }); }); [[-745, -400, 745, -345], [-745, 330, 745, 385], [-745, -400, -690, 385], [690, -400, 745, 385]].forEach(function (b) { P(poly([b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]), { f: C.gold, s: '#8a6a10', w: 8 }); }); }, { frames: 1 }) });
    [k.maya, k.theo].forEach(function (p) { p.z = 58; p.y = 890; }); k.maya.x = 170; k.theo.x = 1370; k.maya.hold(function () { at(6, -14, .8, function () { HD.drawMagnifier(1); }); }, 'mag').pose({ rh: [92, -240], mouth: 'wow' }); k.theo.pose({ mouth: 'grin' }); HD.cheer(); await ctx.say('future'); await ctx.next();
  }

  HD.place({
    slug: 'painters',
    L: {
      q: 'Look at this old picture. Why is it full of tiny people?', guess: 'It’s a puzzle game! It’s called Where’s My Wellies!',
      village: '1565. We’ve jumped into a snowy village! What is everybody doing?', hoop: 'He’s rolling a hoop! He keeps it going with a stick.', ice: 'They slid on the ice. Never do that! Ice can break.', stilts: 'Stilts! Two tall sticks, and a lot of wobbling.', frog: 'Leapfrog! Children still play that today.', cold: 'Many people long ago were cold and hungry in winter.', bruegel: 'A painter called Pieter Bruegel painted games and snowy days like these.',
      roll: 'Your turn! Roll the hoop over the snow.', rolled: 'Over the bump! No batteries needed.', stilt: 'Now walk on stilts. One leg, then the other!', other: 'Wobble! Try the other leg.', stilted: 'You did it! Good balancing!',
      choose: 'Now you are the painter! Choose three things to put in.', lovely: 'What a picture!', leftout: 'But these were left out. Tap them, and watch.', chose: 'Gone! A picture only shows us what the painter chose.',
      lowry: 'Now it is 1930. A painter called L. S. Lowry loved to paint busy mill towns.', five: 'He said he used only five colours! Colour our town with five crayons.', gates: 'Work is over. Open the mill gate!', crowd: 'Out they come! Flat caps, shawls and long coats, all going home.', smoky: 'A mill is a factory. Life near the mills could be smoky and hard.',
      same: 'Is it in one picture, or in both? Drag each card there.', nomill: 'No, the village had no mill. Look for tall, smoking chimneys!', nostraw: 'Which picture has roofs made of straw?', inboth: 'Look again. Can you spot that in the other picture too?', ordinary: 'Hundreds of years apart, and both painters showed us ordinary people’s days!',
      mine: 'Now paint a street today, for detectives of the future!', you: 'Don’t forget yourself! Draw yourself on the pavement.', future: 'One day, somebody may look at your picture and say: so that’s how they lived!',
      clue: 'How do we know about children long ago? Which could be real clues?', c1: 'A painting from 1560, full of children’s games.', c2: 'A film of children on the ice.', c2no: 'It can’t be! Nobody could make films yet.', c3: 'A child’s old leather shoe.', c4: 'An old wooden hoop.',
      answer: 'It isn’t a wellies game, Theo! It shows us how people lived.', end: 'You looked closely, and you painted a clue of your own. Well done, detective!'
    },
    ask: { thing: framedVillage, y: 380, sc: 1.25, q: 'q', guess: 'guess', guessPic: function () { P(cr([[-26, -56], [-24, 10], [-34, 40], [-26, 54], [52, 54], [60, 36], [44, 16], [18, 6], [20, -56], [-26, -56]]), { f: C.red, s: '#8a1f15', w: 8 }); P(ln([-24, -40], [18, -40]), { s: C.white, w: 8 }); TX('?', 58, -14, { size: 66, c: C.blue }); } },
    steps: [village, games, choose, mill, compare, mine],
    clues: { say: 'clue', cards: [
      { label: 'A painting', say: 'c1', real: true, pic: function () { at(0, 0, .62, function () { frame(400, 280); P(poly([-200, -140], [200, -140], [200, 140], [-200, 140]), { f: '#e2c98c', w: 6 }); [[-140, 20, HOOPER], [-40, 0, GIRL], [60, 24, FROG1], [146, 4, FROG2], [-90, 130, TALL], [20, 128, FROG2], [120, 130, GIRL]].forEach(function (p, i) { at(p[0], p[1], .34, function () { HD.figure(p[2], i % 2 ? { lh: [-90, -300], rh: [90, -300] } : {}); }); }); at(-100, 2, .42, hoopFn); }); } },
      { label: 'A film', say: 'c2', real: false, why: 'c2no', pic: function () { P(poly([-120, -60], [50, -60], [50, 70], [-120, 70]), { f: C.dkgrey, w: 8 }); P(poly([50, -20], [104, -56], [104, 66], [50, 30]), { f: C.dkgrey, w: 8 }); [-84, 12].forEach(function (x) { P(ell(x, -92, 38), { f: C.tin, w: 7 }); dot(x, -92, 9); }); P(poly([-96, -34], [22, -34], [22, 42], [-96, 42]), { f: C.sky, w: 5 }); at(-36, 40, .2, function () { HD.figure(GIRL, { lh: [-90, -240], rh: [90, -240] }); }); } },
      { label: 'A leather shoe', say: 'c3', real: true, pic: function () { P(cr([[-96, -62], [-104, 10], [-98, 52], [60, 54], [118, 48], [116, 18], [70, -2], [20, -20], [-14, -58], [-54, -48], [-96, -62]]), { f: C.brown, s: C.timber, w: 9 }); P(ln([-100, 58], [116, 56]), { s: C.timber, w: 13 }); P(cr([[-30, -34], [-4, -14], [28, -10]]), { s: C.timber, w: 7 }); P(ln([-70, -44], [10, -36]), { s: C.straw, w: 8 }); P(ell(56, 22, 12, 8), { s: C.timber, w: 4 }); } },
      { label: 'A wooden hoop', say: 'c4', real: true, pic: function () { at(-24, 0, 1.9, hoopFn); P(ln([70, 100], [130, -70]), { s: C.timber, w: 17 }); P(ln([70, 100], [130, -70]), { s: C.bronze, w: 9 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
