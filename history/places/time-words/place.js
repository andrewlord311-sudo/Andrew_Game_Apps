/* What came first? A den game with no ride. Ideas from channel/projects/history-world/research/CURRICULUM.md section 4.
   What the child does: finds that socks before boots matters, puts a day in order and sees the sun cross it, finds that the baby photograph is the
   oldest one, asks a family who can remember (living memory fades out), lights a hundred candles (a century takes a while!), then walks back
   through time with one cake for every hundred years. The point: feel before, after, living memory, a century and long ago, not just say them. */
(function () {
  var A = function (k, box, fn, o) { return HD.art('tw-' + k, box, fn, o); };
  var NOW = new Date().getFullYear();
  var GARDEN = { sky: '#a9dcf7', ground: '#8fd07a', y: 640 };
  var ROOM = { sky: '#f6dfb8', y: 690, ground: C.floor, groundLine: C.brown, more: function () { P(ell(800, 830, 640, 70), { f: '#9cc7c9', s: '#4d8a8d', w: 7 }); } };

  // One woman, all her life: the same brown skin, the same curls.
  var HER = { skin: HD.SKIN[2], do: 'curly' }, GIRL = Object.assign({ id: 'tw-girl', kid: true, wear: 'dress', c: '#8f9aa6', hair: '#3a2a20' }, HER), WOMAN = Object.assign({ id: 'tw-woman', wear: 'dress', c: C.orange, hair: '#3a2a20' }, HER), GRAN = Object.assign({ id: 'tw-gran', wear: 'dress', c: C.blue, c2: C.white, hair: C.grey, glasses: true }, HER), GREAT = Object.assign({ id: 'tw-great', wear: 'dress', c: C.purple, c2: C.pink, hair: '#f4f4f4', glasses: true, scarf: C.pink }, HER), MUM = { id: 'tw-mum', skin: HD.SKIN[2], do: 'long', hair: '#4a2c1a', wear: 'tunic', c: C.dkgreen, legs: C.navy };
  function baby(grey) {
    P(cr([[-52, -4], [-66, -60], [-30, -98], [30, -98], [66, -60], [52, -4], [-52, -4]]), { f: grey ? '#d7dade' : C.yellow, w: 6 }); [-1, 1].forEach(function (k) { P(ln([k * 46, -70], [k * 76, -100]), { s: C.ink, w: 23 }); P(ln([k * 46, -70], [k * 76, -100]), { s: grey ? '#d7dade' : C.yellow, w: 14 }); P(ell(k * 80, -106, 9), { f: HD.SKIN[2], w: 4 }); });
    P(ell(0, -138, 52), { f: HD.SKIN[2], w: 7 }); P(cr([[-14, -186], [-4, -212], [16, -204], [8, -188], [-2, -196]]), { s: '#3a2a20', w: 8 }); dot(-18, -140, 6); dot(18, -140, 6); P(cr([[-16, -120], [0, -106], [16, -120]]), { w: 5 }); [-1, 1].forEach(function (k) { P(ell(k * 33, -122, 5), { f: C.pink, w: 0, flat: true }); });
  }
  var babyArt = A('baby', [-100, -225, 100, 10], function () { baby(false); });
  function label(t, x, y, o) { o = o || {}; return HD.add({ x: x, y: y, z: o.z || 62, art: A('lab-' + t + (o.size || 44) + (o.c || ''), [-260, -90, 260, 40], function () { TX(t, 0, 0, { size: o.size || 44, c: o.c || C.ink, edge: '#ffffff' }); }, { frames: 1 }) }); }
  function card(key, w, h, bg, fn) { return A(key, [-w / 2 - 12, -h / 2 - 12, w / 2 + 12, h / 2 + 12], function () { P(poly([-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]), { f: '#ffffff', w: 7, flat: true }); P(poly([-w / 2 + 12, -h / 2 + 12], [w / 2 - 12, -h / 2 + 12], [w / 2 - 12, h / 2 - 12], [-w / 2 + 12, h / 2 - 12]), { f: bg, w: 3 }); fn(); }); }

  // ---- 1. Before and after: some things only work one way round
  var MUD = function () { [[-26, -150, 15], [20, -178, 12], [4, -122, 17], [30, -132, 10], [-14, -196, 9], [-34, -262, 12], [30, -292, 10], [6, -236, 9]].forEach(function (m) { P(bumpy(m[0], m[1], m[2], m[2] * .9, .2, 5), { f: '#7a4a24', s: '#5a3417', w: 4 }); }); };
  function sockShape(big) { var k = big ? 1.42 : 1; at(0, 0, k, function () { P(cr([[-22, -112], [-24, -40], [-28, -14], [-14, 2], [42, 2], [56, -16], [40, -32], [20, -42], [22, -112], [-22, -112]]), { f: C.yellow, w: 7 / k }); [-92, -66].forEach(function (y) { P(ln([-20, y], [19, y]), { s: C.red, w: 11 }); }); P(ln([30, -4], [44, -26]), { s: C.red, w: 8 }); }); }
  function bootShape() { P(cr([[-32, -122], [-32, -40], [-36, -8], [-26, 6], [58, 6], [70, -14], [52, -40], [28, -52], [30, -122], [-32, -122]]), { f: C.red, s: '#8a1f15', w: 8 }); P(ln([-34, 6], [64, 6]), { s: C.ink, w: 11 }); P(ln([-30, -106], [28, -106]), { s: C.white, w: 8 }); }
  var one = { sock: sockShape, boot: bootShape };
  function pairArt(kind) { return A('pair-' + kind, [-150, -150, 160, 26], function () { at(-68, 0, 1, one[kind]); at(68, 0, 1, one[kind]); }); }
  var footArt = { sock: A('f-sock', [-50, -125, 80, 20], sockShape), boot: A('f-boot', [-60, -140, 90, 24], bootShape), over: A('f-over', [-70, -175, 100, 24], function () { bootShape(); sockShape(true); }) };
  async function boots(ctx) {
    var k = ctx.scene(Object.assign({ key: 'garden', maya: [330, 700, .72], far: function () { P(poly([950, 640], [950, 330], [1330, 330], [1330, 640]), { f: '#f0c987', s: C.brown, w: 9 }); P(poly([900, 340], [1140, 180], [1380, 340]), { f: C.red, s: '#8a1f15', w: 9 }); P(poly([1190, 640], [1190, 440], [1290, 440], [1290, 640]), { f: C.blue, w: 7 }); P(poly([1000, 420], [1110, 420], [1110, 510], [1000, 510]), { f: '#e4f3fa', s: C.white, w: 9 }); for (var i = 0; i < 12; i++) P(poly([-520 + i * 116, 640], [-520 + i * 116, 540], [-484 + i * 116, 510], [-448 + i * 116, 540], [-448 + i * 116, 640]), { f: C.white, s: C.grey, w: 6 }); } }, GARDEN));
    var theo = HD.theo({ x: 800, y: 830, sc: 1.75, z: 20 });
    var feet = [-1, 1].map(function (s) { return HD.add({ x: 0, y: 0, z: 21, alpha: 0, art: footArt.sock, idle: function (a) { var u = theo.sy; a.x = theo.x + s * 25 * u; a.y = theo.y - 6 * u; a.sx = s * u * .62 * (a.k || 1); a.sy = u * .62 * (a.k || 1); } }); });
    function dress(kind) { HD.sound('snap'); feet.forEach(function (f) { f.art = footArt[kind]; f.alpha = 1; f.k = .6; HD.move(f, { k: 1 }, 300, 'bounce'); }); }
    async function fly(p) { await HD.move(p, { x: theo.x, y: 800, sx: .5, sy: .5 }, 380); p.alpha = 0; }
    var S = HD.add({ x: 1240, y: 800, z: 30, art: pairArt('sock') }), B = HD.add({ x: 340, y: 850, z: 45, art: pairArt('boot') });
    ctx.say('sock');
    for (;;) {
      var pick = await HD.tap([B, S], ['Boots first', 'Socks first'], { right: S });
      await fly(pick);
      if (pick === S) { dress('sock'); break; }
      dress('boot'); await HD.wait(350); await fly(S); dress('over'); theo.pose({ mouth: 'oh', lh: [-96, -260], rh: [96, -260] }); HD.sound('nope'); HD.wobble(theo); await ctx.say('sockno'); await HD.wait(300);
      feet.forEach(function (f) { f.alpha = 0; }); theo.pose({ lh: null, rh: null, mouth: 'smile' }); [[S, 1240, 800], [B, 340, 850]].forEach(function (q) { q[0].x = q[1]; q[0].y = q[2]; q[0].sx = q[0].sy = 1; q[0].alpha = 1; HD.pop(q[0]); });
    }
    await HD.tap(B, 'Now the boots'); await fly(B); dress('boot'); theo.pose({ mouth: 'grin' }); await ctx.say('sockyes');
    await Promise.all([HD.move(theo, { x: 560, y: 760, sx: .95, sy: .95 }, 600), k.maya.walk(230, 500)]); theo.sx = .95;
    var pud = HD.add({ x: 960, y: 800, z: 8, art: A('puddle', [-250, -70, 250, 70], function () { P(bumpy(0, 0, 215, 46, .08, 6), { f: '#9a6a3c', s: '#6b4522', w: 9 }); P(cr([[-120, -10], [-60, -20], [0, -12]]), { s: '#c79a68', w: 8 }); }) }); HD.pop(pud);
    await HD.tap(pud, 'Jump in the puddle');
    HD.move(theo, { x: 960 }, 400, 'line'); await HD.jump(theo, 190); HD.sound('splash'); HD.shake(8); HD.puff('dust', 960, 770, { n: 18, spread: 200, push: 600, up: 420, fall: 1000, life: 1100 }); theo.wear({}); theo.wear({ badge: MUD }); /* twice: the kit's first change of clothes in a scene keeps the old picture */ theo.pose({ mouth: 'wow', lh: [-90, -300], rh: [90, -300] });
    await HD.wait(700); theo.pose({ lh: null, rh: null, mouth: 'grin' });
    var pic = function (key, muddy) { return card('snap-' + key, 250, 300, muddy ? '#f3d9b0' : '#cdeefc', function () { at(0, 126, .74, function () { HD.figure(Object.assign({}, HD.THEO, muddy ? { badge: MUD } : {}), { mouth: muddy ? 'grin' : 'smile' }); [-1, 1].forEach(function (s) { at(s * 25, -4, s * .5, bootShape); }); }); }); };
    var after = HD.add({ x: 560, y: 290, z: 50, rot: -.05, art: pic('after', true) }), before = HD.add({ x: 1230, y: 290, z: 50, rot: .05, art: pic('before', false) }); HD.pop(after); HD.pop(before);
    ctx.say('puddle');
    while (await HD.tap([after, before], ['The muddy picture', 'The clean picture'], { right: before }) !== before) { HD.wobble(after); await ctx.say('puddleno'); }
    ctx.good(1230, 250); await Promise.all([HD.move(before, { x: 560 }, 500), HD.move(after, { x: 1230 }, 500)]); label('BEFORE', 560, 500, { c: C.blue, size: 56 }); label('AFTER', 1230, 500, { c: C.red, size: 56 });
    await ctx.say('puddleyes'); await ctx.next();
  }

  // ---- 2. A day in order: the sky fills in, then the sun walks across it
  var SKY = [['#ffd59a', 'dawn'], ['#9fdcff', 'day'], ['#f7a58a', 'dusk'], ['#39477a', 'night']];
  function skyArt(i, full) { return A('sky-' + i + full, [-165, -190, 165, 190], function () {
    P(poly([-150, -175], [150, -175], [150, 175], [-150, 175]), { f: full ? SKY[i][0] : HD_pale(SKY[i][0]), s: full ? C.brown : C.grey, w: 9, flat: !full });
    if (i === 3) { P(ell(-70, -112, 38), { f: '#fdf3b4', s: C.gold, w: 6 }); [[20, -130], [96, -96], [58, -50], [-120, -50]].forEach(function (s) { P(ln([s[0] - 10, s[1]], [s[0] + 10, s[1]]), { s: '#ffe88a', w: 5 }); P(ln([s[0], s[1] - 10], [s[0], s[1] + 10]), { s: '#ffe88a', w: 5 }); }); return; }
    var x = [-84, 0, 90][i], y = [-66, -120, -66][i]; for (var q = 0; q < 8; q++) { var a = q / 8 * 6.283; P(ln([x + Math.cos(a) * 44, y + Math.sin(a) * 44], [x + Math.cos(a) * 58, y + Math.sin(a) * 58]), { s: C.orange, w: 6 }); } P(ell(x, y, 32), { f: i === 2 ? C.orange : C.yellow, s: C.orange, w: 6 });
  }, { frames: 1 }); }
  function HD_pale(h) { return h === '#39477a' ? '#c9cfe2' : '#fffaf0'; }
  function bed(asleep) { P(ln([-104, 74], [-104, -20]), { s: C.brown, w: 14 }); P(poly([-100, 24], [104, 24], [104, 62], [-100, 62]), { f: C.white, w: 6 }); P(ell(-66, 12, 32, 16), { f: C.white, w: 5 }); P(ln([104, 78], [104, 6]), { s: C.brown, w: 14 }); }
  var DAY = [
    ['Waking up', function () { bed(); at(-18, 104, .47, function () { HD.figure(HD.MAYA, { mouth: 'wow', lh: [-92, -330], rh: [92, -330] }); }); P(cr([[-60, 66], [-54, 26], [20, 18], [100, 26], [104, 66], [-60, 66]]), { f: C.pink, w: 6 }); }],
    ['At school', function () { P(poly([-6, -80], [106, -80], [106, -4], [-6, -4]), { f: '#2f5d4a', s: C.brown, w: 8 }); TX('abc', 50, -28, { size: 42, c: '#ffffff' }); at(-58, 90, .5, function () { HD.figure(HD.MAYA, { mouth: 'grin', rh: [92, -260] }); }); P(poly([-8, 34], [104, 34], [104, 48], [-8, 48]), { f: C.straw, s: C.brown, w: 5 }); P(ln([8, 48], [8, 84]), { s: C.brown, w: 8 }); P(ln([92, 48], [92, 84]), { s: C.brown, w: 8 }); P(poly([26, 34], [26, 18], [76, 18], [76, 34]), { f: C.red, w: 5 }); }],
    ['Eating dinner', function () { at(-40, 104, .5, function () { HD.figure(HD.MAYA, { mouth: 'grin', rh: [96, -190] }); }); P(poly([-110, 32], [110, 32], [110, 50], [-110, 50]), { f: C.brown, s: C.timber, w: 6 }); P(ln([-94, 50], [-94, 88]), { s: C.timber, w: 9 }); P(ln([94, 50], [94, 88]), { s: C.timber, w: 9 }); P(cr([[14, 8], [24, 28], [82, 28], [92, 8], [14, 8]]), { f: C.sky, w: 5 }); P(bumpy(53, 2, 32, 13, .14, 6), { f: C.orange, w: 5 }); [38, 66].forEach(function (x) { P(cr([[x, -18], [x + 9, -30], [x, -42], [x + 8, -54]]), { s: C.grey, w: 5 }); }); }],
    ['Fast asleep', function () { bed(); at(-62, 176, .47, function () { P(ell(0, -342, 58), { f: HD.SKIN[2], w: 9 }); P(cr([[-54, -355], [-40, -392], [0, -404], [40, -392], [54, -355]]), { s: '#4a2c1a', w: 21 }); [-20, 20].forEach(function (x) { P(cr([[x - 10, -344], [x, -336], [x + 10, -344]]), { w: 7 }); }); P(cr([[-12, -318], [0, -311], [12, -318]]), { w: 7 }); }); P(cr([[-90, 66], [-86, 38], [10, 24], [100, 28], [104, 66], [-90, 66]]), { f: C.purple, w: 6 }); TX('z', -4, -18, { size: 34, c: C.white, edge: C.blue }); TX('Z', 30, -40, { size: 48, c: C.white, edge: C.blue }); TX('Z', 72, -56, { size: 58, c: C.white, edge: C.blue }); }]
  ];
  async function day(ctx) {
    var k = ctx.scene(Object.assign({ key: 'dayroom', maya: [95, 830, .6], theo: [1505, 700, .6] }, ROOM, { more: null, y: 560 })), X = [275, 625, 975, 1325];
    var skies = X.map(function (x, i) { return HD.add({ x: x, y: 290, z: 6, i: i, art: skyArt(i, 0) }); }), order = [2, 0, 3, 1];
    var cards = order.map(function (d, i) { return HD.add({ x: 330 + i * 285, y: 715, z: 30, d: d, rot: (i % 2 ? 1 : -1) * .035, art: card('day-' + d, 256, 210, ['#ffe3b8', '#d3f0ff', '#ffd0bf', '#5a69a5'][d], DAY[d][1]) }); }); cards.forEach(function (c) { HD.pop(c); });
    ctx.say('day');
    await HD.drag({ items: cards, labels: order.map(function (d) { return DAY[d][0]; }), targets: skies, targetLabels: ['Early morning', 'Daytime', 'Evening', 'Night'], near: 60, accept: function (c, s) { return c.d === s.i; }, at: function (c, s) { return [s.x, 358]; },
      onMiss: function (c, s) { k.theo.pose({ mouth: 'oh' }); ctx.say(s.i > c.d ? 'dayearly' : 'daylate'); }, onDrop: function (c, s) { c.rot = 0; c.z = 12; HD.move(c, { sx: .98, sy: .98 }, 150); s.art = skyArt(s.i, 1); HD.puff('star', s.x, 200, { n: 6, spread: 160 }); k.theo.pose({ mouth: 'smile' }); } });
    // the sun sets out across the whole day, and the room changes with it
    var tint = HD.add({ z: 5, alpha: 0, paint: function (g) { g.fillStyle = '#26315e'; g.fillRect(-1500, -1500, 4600, 3900); } });
    ctx.say('dayyes'); var sun = HD.add({ x: 60, y: 560, z: 60, sx: .62, art: HD.pics.sun });
    for (var i = 0; i < 4; i++) { if (i === 3) { HD.move(tint, { alpha: .62 }, 700); sun.art = HD.pics.moon; sun.sx = sun.sy = .95; } await HD.move(sun, { x: X[i], y: [545, 520, 535, 540][i] }, 520, 'line'); HD.sound('ding'); HD.wobble(cards[order.indexOf(i)]); await HD.wait(260); }
    k.maya.pose({ shut: true }); k.theo.pose({ shut: true, mouth: 'oh' }); await ctx.next();
  }

  // ---- 3. Granny's photographs: the youngest face is in the oldest photograph
  async function album(ctx) {
    var k = ctx.scene(Object.assign({ key: 'album', theo: [1470, 700, .62] }, ROOM, { y: 600 })), gran = HD.person(GRAN, { x: 140, y: 840, sc: .85, z: 40 }), X = [420, 690, 960, 1230];
    HD.add({ x: 0, y: 0, z: 4, art: A('shelf', [250, 70, 1410, 440], function () { P(poly([270, 392], [1390, 392], [1390, 420], [270, 420]), { f: C.brown, s: C.timber, w: 8 }); [340, 1310].forEach(function (x) { P(poly([x - 14, 420], [x + 14, 420], [x, 436]), { f: C.brown, s: C.timber, w: 5 }); }); X.forEach(function (x) { for (var i = 0; i < 4; i++) { P(ln([x - 100 + i * 56, 150], [x - 76 + i * 56, 150]), { s: C.bronze, w: 6 }); [-104, 104].forEach(function (d) { P(ln([x + d, 166 + i * 58], [x + d, 192 + i * 58]), { s: C.bronze, w: 6 }); }); } }); }, { frames: 1 }) });
    var slots = X.map(function (x, i) { return HD.add({ x: x, y: 268, w: 0, h: 0, i: i, z: 3, art: A('slot', [-110, -125, 110, 125], function () {}, { frames: 1 }) }); });
    var pics = [['Granny as a baby', '#cfcdc4', function () { at(0, 92, .8, function () { baby(true); }); }], ['Granny as a girl', '#cfcdc4', function () { at(0, 88, .55, function () { HD.figure(GIRL, { mouth: 'grin' }); }); }], ['Granny as a grown-up', '#ffe0a8', function () { at(0, 88, .5, function () { HD.figure(WOMAN, { mouth: 'grin' }); }); }], ['Granny now', '#bfe9c4', function () { at(0, 88, .5, function () { HD.figure(GRAN, { mouth: 'grin' }); }); }]];
    var ph = [3, 1, 0, 2].map(function (d, i) { return HD.add({ x: 420 + i * 262, y: 700, z: 30, d: d, rot: [-.05, .04, -.03, .05][i], art: card('ph-' + d, 206, 236, pics[d][1], pics[d][2]) }); }); ph.forEach(function (p) { HD.pop(p); });
    gran.pose({ rh: [120, -260] }); ctx.say('album');
    await HD.drag({ items: ph, labels: ph.map(function (p) { return pics[p.d][0]; }), targets: slots, targetLabels: ['First', 'Second', 'Third', 'Last'], near: 60, accept: function (p, s) { return p.d === s.i; }, at: function (p, s) { return [s.x, 268]; }, onMiss: function (p, s) { ctx.say(s.i > p.d ? 'albumlate' : 'albumearly'); }, onDrop: function (p) { p.rot = 0; HD.puff('star', p.x, 260, { n: 5 }); } });
    gran.pose({ rh: null, mouth: 'grin' }); ph.sort(function (a, b) { return a.d - b.d; }); await ctx.say('oldest');
    for (;;) { var p = await HD.tap(ph, ph.map(function (q) { return pics[q.d][0]; }), { right: ph[0], ring: false }); if (p === ph[0]) break; HD.wobble(p); await ctx.say(p.d === 3 ? 'oldno' : 'oldmid'); }
    ph[0].z = 50; await HD.move(ph[0], { sx: 1.25, sy: 1.25 }, 300, 'bounce'); ctx.good(420, 250); label('THEN', 440, 520, { c: C.red, size: 52 }); label('NOW', 1230, 520, { c: C.dkgreen, size: 52 }); HD.jump(gran, 26); await ctx.say('oldyes'); await ctx.next();
  }

  // ---- 4. Who can remember? Living memory runs out.
  function moonPic() { P(poly([-128, -100], [128, -100], [128, 100], [-128, 100]), { f: '#1f2747', w: 6 }); P(cr([[-126, 60], [-40, 40], [50, 50], [126, 36], [126, 98], [-126, 98], [-126, 60]]), { f: '#cfd3d8', w: 5 }); P(ell(80, -54, 24), { f: C.sea, s: C.green, w: 7 }); at(-24, 84, .37, function () { HD.figure({ wear: 'space', c: '#f2f4f7', legs: '#f2f4f7', sleeve: '#f2f4f7', hair: C.brown }, { rh: [110, -330] }); }); }
  function crownPic() { P(poly([-118, -84], [118, -84], [118, 78], [-118, 78]), { f: C.brown, s: C.timber, w: 9 }); P(cr([[-96, -66], [0, -76], [60, -66], [62, 48], [0, 56], [-96, 48], [-96, -66]]), { f: '#cfd3d6', w: 7 }); at(-16, 50, .285, function () { HD.figure({ wear: 'gown', c: '#ffffff', c2: '#e2e2e2', skin: '#e6e6e6', hair: '#4d4d4d', do: 'bob' }, {}); }); P(poly([-28, -52], [-32, -68], [-22, -60], [-16, -72], [-9, -60], [0, -68], [-3, -52]), { f: '#8d8d8d', w: 4 }); dot(90, -30, 10, C.straw); dot(90, 6, 10, C.straw); P(ln([-20, -84], [-60, -112]), { w: 5 }); P(ln([10, -84], [50, -112]), { w: 5 }); }
  function firePic() { P(poly([-128, -100], [128, -100], [128, 100], [-128, 100]), { f: '#e9b58a', w: 6 }); [-70, 0, 70].forEach(function (x, i) { at(x, 92, .56, function () { HD.draw.wood(0, 0, 96, 160, { lit: true, wall: i % 2 ? '#e3cfa0' : C.plaster }); at(-20 + i * 16, -176, .62, flame); at(34, -150, .4, flame); }); }); }
  async function memory(ctx) {
    ctx.scene(Object.assign({ key: 'memory' }, ROOM, { y: 600 })); var theo = HD.theo({ x: 120, y: 850, sc: .72, z: 40 });
    var looks = [HD.MAYA, MUM, GRAN, GREAT], names = ['Maya', 'Mum', 'Granny', 'Great-Granny'], ppl = looks.map(function (l, i) { return HD.person(l, { x: 400 + i * 290, y: 845, sc: .76, z: 25 }); }); names.forEach(function (n, i) { label(n, 400 + i * 290, 888, { size: 34, z: 41 }); });
    var rounds = [['moon', moonPic, 'moon', [2, 3], 'moonyes'], ['crown', crownPic, 'crown', [3], 'crownyes'], ['fire', firePic, 'fire', [], 'fireno']], big;
    for (var r = 0; r < 3; r++) await (async function (R) {
      big = HD.add({ x: 800, y: 215, z: 15, art: A('mem-' + R[0], [-140, -122, 140, 128], R[1]) }); big.sx = big.sy = 1.05; HD.pop(big); ctx.say(R[2]);
      var left = ppl.slice(), bubbles = [], need = R[3].length ? R[3].slice() : [0, 1, 2, 3], first = true;
      while (need.length) {
        var p = await HD.tap(left, left.map(function (q) { return 'Ask ' + names[ppl.indexOf(q)]; }), { right: ppl[need[0]] }), i = ppl.indexOf(p); left.splice(left.indexOf(p), 1); need = need.filter(function (n) { return n !== i; });
        if (R[3].indexOf(i) >= 0) { p.pose({ mouth: 'grin', rh: [96, -390] }); HD.jump(p, 24); HD.sound('ding'); bubbles.push(p.bubble(function () { at(0, 0, .72, R[1]); }, 0, { think: true, key: 'mem-' + R[0], sc: .86 })); HD.puff('star', p.x, 380, { n: 6 }); if (need.length) await HD.wait(500); }
        else { p.pose({ mouth: 'oh', lh: [-104, -230], rh: [104, -230] }); HD.sound('nope'); bubbles.push(p.bubble(function () { TX('?', 0, 42, { size: 130, c: C.grey }); }, 0, { think: true, key: 'mem-q', sc: .72 })); if (first && R[0] !== 'fire') { first = false; await ctx.say('notborn'); } else await HD.wait(450); }
      }
      await ctx.say(R[4]); if (R[0] === 'crown') await ctx.say('living');
      if (R[0] !== 'fire') { await HD.wait(300); HD.remove(bubbles); HD.remove(big); ppl.forEach(function (q) { q.pose({ lh: null, rh: null, mouth: 'smile' }); }); }
    })(rounds[r]);
    theo.pose({ mouth: 'oh' }); await ctx.next();
  }

  // ---- 5. A hundred candles: how long a century takes to fill
  var TIER = function (i) { return 1000 - i * 140; }, CX = 780, TOP = function (i) { return 742 - i * 88; };
  async function cake(ctx) {
    var k = ctx.scene(Object.assign({ key: 'cake', maya: [1440, 700, .62, 12] }, ROOM, { y: 600, more: null })), n = 0, blown = 0;
    HD.add({ x: CX, y: 830, z: 10, art: A('cake', [-560, -460, 560, 40], function () { P(ell(0, 4, 545, 28), { f: '#e4f3fa', w: 7 }); for (var i = 0; i < 5; i++) { var w = TIER(i) / 2, b = -i * 88; P(poly([-w, b], [-w, b - 88], [w, b - 88], [w, b]), { f: [C.pink, '#fff3d6', C.sky, '#fff3d6', C.pink][i], w: 7 }); var p = []; for (var q = 0; q <= 16; q++) p.push([-w + q * w / 8, b - 76 + (q % 2) * 22]); P(cr(p), { s: C.white, w: 13 }); } }, { frames: 1 }) });
    var pos = []; for (var i = 0; i < 5; i++) for (var j = 0; j < 20; j++) pos.push([CX - TIER(i) / 2 + 26 + j * (TIER(i) - 52) / 19, TOP(i) + 8]);
    HD.add({ z: 11, paint: function (g, t) { for (var i = 0; i < n; i++) { var p = pos[i], out = i < blown; g.fillStyle = HD.RAINBOW[i % 5]; g.strokeStyle = C.ink; g.lineWidth = 2.5; g.fillRect(p[0] - 5, p[1] - 34, 10, 34); g.strokeRect(p[0] - 5, p[1] - 34, 10, 34); if (!out) { var f = HD.calm ? 0 : Math.sin(t / 90 + i * 2) * 2; g.fillStyle = '#f28c28'; g.beginPath(); g.ellipse(p[0] + f * .5, p[1] - 45, 7, 12 + f, 0, 0, 7); g.fill(); g.fillStyle = '#ffe45c'; g.beginPath(); g.ellipse(p[0] + f * .5, p[1] - 42, 3.5, 7, 0, 0, 7); g.fill(); } } } });
    HD.add({ x: CX, y: 200, z: 30, paint: function (g) { g.font = '400 ' + (110 + n * .5) + 'px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#fff'; g.strokeText(n, 0, 0); g.fillStyle = C.red; g.fillText(n, 0, 0); } });
    var who = HD.add({ x: 130, y: 850, z: 25, sx: .78, art: babyArt }), age = 0, looks = [[6, GIRL], [25, WOMAN], [60, GRAN], [88, GREAT]];
    function light(m) { if (m <= n) return; n = m; if (n % 2 || n < 7) HD.sound('pop'); var a = looks.filter(function (l) { return l[0] <= n; }).length; if (a > age) { age = a; HD.remove(who); HD.puff('star', 130, 650, { n: 8 }); who = HD.person(looks[a - 1][1], { x: 130, y: 850, sc: .78, z: 25 }); who.pose({ mouth: 'grin' }); } }
    var pad = { x: CX - 520, y: 330, w: 1040, h: 500, ring: false };
    ctx.say('cake'); await HD.hold(Object.assign({ ms: 2300, label: 'Press and hold to light the candles', onHold: function (u) { light(Math.floor(u * 6 + .001)); } }, pad)); light(6); k.maya.cheer(); await ctx.say('six');
    ctx.say('keep'); await HD.hold(Object.assign({ ms: 10500, label: 'Press and hold to light a hundred candles', onHold: function (u) { light(6 + Math.floor(u * 94 + .001)); } }, pad)); light(100); HD.cheer(); await ctx.say('century');
    ctx.say('blow'); await HD.rub(Object.assign({ need: 2600, axis: 'x', label: 'Blow out the candles', onMove: function (u) { var b = Math.floor(u * 100); if (b > blown) { for (var q = blown; q < b; q += 7) HD.puff('steam', pos[q][0], pos[q][1] - 50, { n: 1, up: 130, size: .5 }); HD.sound('whoosh'); blown = b; } } }, pad)); blown = 100; k.maya.cheer(); await ctx.next();
  }

  // ---- 6. Walk back in time: a cake for every hundred years
  var WAS = { fire: NOW - 1666, castle: NOW - 1076, romans: NOW - 60 };
  function houseFire() { at(0, 0, 1.15, function () { HD.draw.wood(0, 0, 130, 210, { lit: true }); [[-44, -214, .5], [44, -212, .55], [2, -250, .62], [-34, -128, .3], [36, -126, .28]].forEach(function (f) { at(f[0], f[1], f[2], flame); }); }); }
  function flame() { P(tear(0, 0, 60, 165), { f: C.red, s: C.red, w: 6 }); P(tear(0, 0, 40, 112), { f: C.orange, s: C.orange, w: 6 }); P(tear(0, 0, 20, 62), { f: C.yellow, s: C.yellow, w: 5 }); }
  function castlePic() { var s = C.stone; P(poly([-150, 0], [-150, -210], [150, -210], [150, 0]), { f: s, w: 8 }); [-165, 165].forEach(function (x) { P(poly([x - 34, 0], [x - 34, -262], [x + 34, -262], [x + 34, 0]), { f: s, w: 8 }); [-24, 0, 24].forEach(function (d) { P(poly([x + d - 8, -262], [x + d - 8, -280], [x + d + 8, -280], [x + d + 8, -262]), { f: s, w: 5 }); }); }); [-100, -50, 0, 50, 100].forEach(function (d) { P(poly([d - 14, -210], [d - 14, -232], [d + 14, -232], [d + 14, -210]), { f: s, w: 6 }); }); P(cr([[-32, 0], [-32, -66], [0, -96], [32, -66], [32, 0]]), { f: C.timber, w: 7 }); [-90, 90].forEach(function (x) { P(ln([x, -150], [x, -108]), { w: 13 }); }); }
  function romanPic() { P(poly([-170, 0], [-170, -26], [170, -26], [170, 0]), { f: C.stone, w: 7 }); [-130, -65, 0, 65, 130].forEach(function (x) { P(poly([x - 15, -26], [x - 15, -168], [x + 15, -168], [x + 15, -26]), { f: '#ffffff', w: 6 }); }); P(poly([-172, -168], [0, -250], [172, -168]), { f: '#f3e2c0', w: 8 }); at(0, 0, .55, function () { HD.figure({ wear: 'tunic', c: C.red, legs: HD.SKIN[1], hat: 'roman', skin: HD.SKIN[1], belt: C.gold }, {}); }); }
  function hillWorld(key) { return { key: key, sky: '#bfe6fb', y: 700, far: function () { P(cr([[-720, 700], [-300, 560], [150, 650], [620, 540], [1100, 640], [1600, 550], [2320, 700]]), { f: '#a9dba0', s: '#7cb873', w: 7 }); }, more: function () { P(poly([-720, 770], [2320, 770], [2320, 880], [-720, 880]), { f: '#e6cf9d', s: C.brown, w: 7 }); } }; }
  async function back(ctx) {
    var k = ctx.scene(Object.assign(hillWorld('path'), { maya: [1085, 862, .76], theo: [1235, 862, .76] })), off = 0, PER = 3.3, things = [], walk = 0; k.maya.face(-1);
    var put = function (art, yr, y, z, sc, par) { var a = HD.add({ art: art, x: -2000, y: y, z: z, sx: sc || 1 }); things.push({ a: a, yr: yr, par: par || 1 }); return a; };
    var cakeArt = A('minicake', [-90, -190, 90, 14], function () { P(poly([-70, 0], [-70, -54], [70, -54], [70, 0]), { f: C.pink, w: 7 }); P(poly([-50, -54], [-50, -98], [50, -98], [50, -54]), { f: '#fff3d6', w: 7 }); P(cr([[-68, -46], [-46, -32], [-22, -46], [0, -32], [24, -46], [46, -32], [68, -46]]), { s: C.white, w: 9 }); TX('100', 0, -62, { size: 34, c: C.red }); [-30, 0, 30].forEach(function (x, i) { P(ln([x, -100], [x, -134]), { s: HD.RAINBOW[i], w: 10 }); P(tear(x, -138, 7, 24), { f: C.yellow, s: C.orange, w: 4 }); }); });
    var cakes = []; for (var h = 1; h <= 20; h++) cakes.push(put(cakeArt, h * 100, 752, 18, h > 3 ? .85 : 1)); for (var q = 0; q < 26; q++) put(HD.pics.tree, 40 + q * 78, 700, 6, .55 + (q % 3) * .16, .55);
    put(A('fire', [-125, -430, 125, 14], houseFire), WAS.fire, 706, 12, 1.15); put(A('castle', [-215, -295, 215, 14], castlePic), WAS.castle, 706, 12, 1.4); put(A('roman', [-190, -265, 190, 14], romanPic), WAS.romans, 706, 12, 1.4);
    function lay() { things.forEach(function (f) { f.a.x = 800 - (f.yr - off) * PER * f.par; }); }
    lay(); var sign = HD.add({ x: 800, y: 190, z: 60, paint: function (g) { var s = off < 1 ? 'Now' : Math.round(off) + ' years ago'; g.font = '400 92px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#fff'; g.strokeText(s, 0, 0); g.fillStyle = C.red; g.fillText(s, 0, 0); } });
    async function to(yr, ms) { var from = off, on = true; HD.every(function (dt) { if (!on) return true; walk += dt; var s = Math.floor(walk / 120) % 4; k.maya.step = k.theo.step = s; }); var o = { v: from }; HD.every(function () { off = o.v; lay(); return !on; }); await HD.move(o, { v: yr }, ms, 'ease'); off = yr; lay(); on = false; k.maya.step = k.theo.step = 0; }
    k.theo.face(-1); ctx.say('back');
    for (var c = 0; c < 3; c++) { await HD.tap(cakes[c], 'Walk back a hundred years'); await to((c + 1) * 100, 800); HD.sound('ding'); HD.wobble(cakes[c]); HD.puff('star', cakes[c].x, 600, { n: 7 }); if (c === 0) await ctx.say('back1'); }
    await to(WAS.fire, 500); HD.sound('whoosh'); HD.puff('smoke', 800, 330, { n: 5, up: 170 }); k.theo.pose({ mouth: 'wow' }); await ctx.say('bfire');
    async function run(yr, ms, line) { var from = off; walk = 0; await HD.hold({ x: 200, y: 330, w: 1100, h: 540, ring: false, ms: ms, label: 'Hold to run back in time', onHold: function (u, down) { off = from + (yr - from) * u; lay(); if (down) { walk += 1; var s = Math.floor(walk / 6) % 4; if (s !== k.maya.step) { k.maya.step = k.theo.step = s; if (s % 2) HD.sound('step'); } } else k.maya.step = k.theo.step = 0; } }); k.maya.step = k.theo.step = 0; ctx.good(800, 300); await ctx.say(line); }
    ctx.say('run'); await run(WAS.castle, 3600, 'bcastle'); await run(WAS.romans, 6200, 'bromans'); k.maya.cheer(); k.theo.cheer(); await ctx.next();
  }

  // ---- 7. Which came first?
  async function first(ctx) {
    var k = ctx.scene(Object.assign(hillWorld('line'), { maya: [170, 860, .7], theo: [1310, 860, .7] })), X = [400, 800, 1200];
    HD.add({ x: 0, y: 0, z: 5, art: A('washline', [-720, 60, 2320, 200], function () { P(cr([[-720, 100], [100, 120], [800, 150], [1500, 120], [2320, 100]]), { s: C.brown, w: 8 }); }, { frames: 1 }) });
    var mk = function (key, fn, sc, x, o) { var a = HD.add({ x: x, y: 330, z: 20, o: o, art: card('peg-' + key, 320, 340, '#eaf6ff', function () { at(0, 142, sc, fn); [-90, 90].forEach(function (d) { P(poly([d - 11, -190], [d + 11, -190], [d + 9, -140], [d - 9, -140]), { f: C.straw, s: C.brown, w: 5 }); }); }) }); a.art.box = [-175, -200, 175, 185]; HD.pop(a); return a; };
    var ro = mk('rom', romanPic, .8, X[1], 0), ca = mk('cas', castlePic, .68, X[0], 1), fi = mk('fir', houseFire, .72, X[2], 2);
    ctx.say('first');
    for (;;) { var p = await HD.tap([ca, ro, fi], ['The castle', 'The Romans', 'The Great Fire of London'], { right: ro }); if (p === ro) break; HD.wobble(p); await ctx.say(p === ca ? 'firstcastle' : 'firstfire'); }
    ctx.good(800, 330); await Promise.all([HD.move(ro, { x: X[0] }, 700), HD.move(ca, { x: X[1] }, 700)]); label('LONG AGO', 400, 590, { c: C.red, size: 58 }); label('NOW', 1440, 590, { c: C.dkgreen, size: 58 }); HD.add({ z: 19, x: 0, y: 0, art: A('arrow', [560, 530, 1360, 620], function () { P(ln([590, 574], [1330, 574]), { s: C.blue, w: 11 }); P(ln([1296, 548], [1334, 574], [1296, 600]), { s: C.blue, w: 11 }); }) });
    await ctx.say('firstyes'); await ctx.next();
  }

  HD.place({
    slug: 'time-words',
    L: {
      sock: 'Theo wants to jump in puddles! What does he put on first?', sockno: 'Boots first, and then socks? That looks very silly! Try the other way.', sockyes: 'Socks before boots! And boots after socks. Now, off you jump!',
      puddle: 'Splat! Which picture is from before the puddle?', puddleno: 'Look at all that mud! That one is after.', puddleyes: 'Clean before the puddle. Muddy after it!',
      day: 'This is Maya’s day, all muddled up. Can you put it in order?', dayearly: 'It happens earlier than that. Before then!', daylate: 'Not yet! It happens later than that.', dayyes: 'Morning, daytime, evening, night. One whole day!',
      album: 'Every photograph here is Granny! Put them in order, starting with the baby.', albumlate: 'She was younger than that. Try nearer the start.', albumearly: 'She was older than that. Try further along.',
      oldest: 'Here’s a tricky one. Which photograph is the oldest?', oldno: 'Granny looks oldest there, but that is the newest photograph!', oldmid: 'That one is old. But is there one from even before it?', oldyes: 'Yes! Granny was a baby first, so the baby photograph is the oldest one.',
      moon: 'Who can remember the first people walking on the Moon? Ask them!', notborn: 'Not born yet! Ask somebody else.', moonyes: 'Granny remembers, and so does Great-Granny!',
      crown: 'Now something from even before that. Who remembers Queen Elizabeth the Second being crowned?', crownyes: 'Only Great-Granny! She was a girl then.', living: 'If somebody alive can still remember it, we say it is in living memory.',
      fire: 'And who can remember the Great Fire of London?', fireno: 'Nobody can! It was long before anyone alive was born. So we need clues instead.',
      cake: 'One candle for every birthday! Press and hold.', six: 'Six candles, for six years.', keep: 'Now keep holding, all the way to a hundred!', century: 'Phew! A hundred candles. A hundred years is called a century.', blow: 'Now blow them all out!',
      back: 'Let’s walk back in time! Every cake is a hundred years.', back1: 'One cake back, and nearly everybody alive today wasn’t born yet.', bfire: 'The Great Fire of London! That’s more than three cakes ago.', run: 'Now run! Press and hold.', bcastle: 'A castle being new! More than nine cakes ago. Keep going!', bromans: 'The Romans! More than nineteen cakes ago. That really is long ago.',
      first: 'The castle, the Romans and the Great Fire. Which came first?', firstcastle: 'The castle came before the fire. But something came before the castle!', firstfire: 'That came last! Which one was longest ago?', firstyes: 'First the Romans, then the castle, and after that, the Great Fire!',
      recall: 'What did we find out today? Tap each picture!', r1: 'First, next, last. Things happen in order.', r2: 'A hundred years is a century.', r3: 'Some things happened long before anybody alive was born.', end: 'Before, after, long ago. Now you know the time detective’s words!'
    },
    steps: [boots, day, album, memory, cake, back, first],
    stick: { end: 'end', recall: { say: 'recall', cards: [
      { label: 'A day in order', say: 'r1', pic: function () { [[-84, C.yellow], [0, C.orange], [84, '#2b3a78']].forEach(function (d, i) { P(poly([d[0] - 36, -44], [d[0] + 36, -44], [d[0] + 36, 44], [d[0] - 36, 44]), { f: i === 2 ? d[1] : C.sky, w: 6 }); if (i === 2) { P(ell(d[0], 0, 17), { f: '#fff6b8', w: 4 }); } else P(ell(d[0], i ? 20 : -8, 18), { f: d[1], w: 4 }); }); } },
      { label: 'The birthday cake', say: 'r2', pic: function () { P(poly([-90, 74], [-90, 0], [90, 0], [90, 74]), { f: C.pink, w: 8 }); P(cr([[-90, 6], [-60, 30], [-30, 8], [0, 32], [30, 8], [60, 30], [90, 6], [90, -8], [-90, -8]]) + 'Z', { f: '#ffffff', w: 5 }); [-66, -33, 0, 33, 66].forEach(function (x, i) { P(ln([x, -12], [x, -52]), { s: i % 2 ? C.blue : C.red, w: 11 }); P(ell(x, -70, 8, 14), { f: C.yellow, s: C.orange, w: 5 }); }); TX('100', 0, 66, { size: 40, c: C.red }); } },
      { label: 'The Romans', say: 'r3', pic: function () { at(0, 0, 1.05, function () { HD.stickerArt('roman-town').fn(); }); } }
    ] } }
  });
})();
