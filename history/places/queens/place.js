/* Two queens: Elizabeth I (queen in 1558) and Victoria (queen in 1837). Facts: channel/projects/history-world/research/facts/queens.md
   What the child does: carries Elizabeth to be crowned, flies on through the centuries, wakes Victoria, gallops a letter by hand and then sends one by train and telephone,
   sorts out two muddled wardrobes, paints a portrait that says what the queen wants, and asks both queens to put their hands up.
   The point: the same job, a very different world. Red signs are Elizabeth's time, blue signs are Victoria's. */
(function () {
  var A = function (k, b, f, o) { return HD.art('queens-' + k, b, f, o); }, PALE = '#fbe3d2', RED = '#d9622b', BLACK = '#34323e';
  function curls(x, y, r) { for (var q = 0; q < 9; q++) { var a = Math.PI * (.98 + q * .13); P(ell(x + Math.cos(a) * r, y + Math.sin(a) * r, 14), { f: RED, s: '#a8441a', w: 4 }); } }
  function crown(x, y, s) { at(x, y, s, function () { P(poly([-36, 0], [-42, -46], [-20, -22], [0, -56], [20, -22], [42, -46], [36, 0]), { f: C.gold, s: '#9c7a10', w: 6 }); dot(0, -14, 6, C.red); dot(-20, -10, 5, C.blue); dot(20, -10, 5, C.blue); }); }
  function ruff(x, y, s) { at(x, y, s, function () { P(bumpy(0, 0, 80, 32, .1, 17), { f: '#ffffff', w: 5 }); for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283; P(ln([Math.cos(a) * 34, Math.sin(a) * 12], [Math.cos(a) * 70, Math.sin(a) * 27]), { s: C.tin, w: 4 }); } }); }
  function pearls(x, y, w, h) { for (var i = 0; i <= 12; i++) { var u = i / 12, px = x - w / 2 + w * u, py = y + Math.sin(u * Math.PI) * h; dot(px, py, 7.5, C.dkgrey); dot(px, py, 5.6, '#ffffff'); } }
  function grandSleeves() { [-1, 1].forEach(function (k) { P(ell(48 * k, -236, 26, 36), { f: '#ffffff', w: 6 }); [[42, -252], [58, -234], [42, -218]].forEach(function (p) { dot(p[0] * k, p[1], 5, C.gold); }); }); P(ln([-28, -262], [0, -190], [28, -262]), { s: C.gold, w: 7 }); }
  // Her clothes, a piece at a time, so the child can dress her
  function eliza(id, w) { return { id: 'queens-e-' + id, wear: w.gown ? 'gown' : 'dress', c: w.gown ? (w.gold ? C.gold : BLACK) : '#f7f1e2', c2: w.gown ? '#ffffff' : null, skin: PALE, hair: RED, do: w.loose ? 'long' : 'curly', hat: w.crown ? 'crown' : null, sleeve: w.gown ? (w.gold ? C.gold : BLACK) : '#f7f1e2', badge: function () { if (w.gown) grandSleeves(); if (w.pearls) { pearls(0, -262, 48, 44); pearls(0, -262, 62, 84); } if (w.ruff) ruff(0, -284, 1); } }; }
  function vic(id, w) { return { id: 'queens-v-' + id, wear: 'dress', c: w.black ? BLACK : '#f7f1e2', skin: '#f6d3b8', hair: w.young ? '#6b4226' : '#a9a9ac', do: w.young ? 'long' : 'short', hat: w.veil ? 'veil' : null, sleeve: w.black ? BLACK : '#f7f1e2', scarf: w.black ? '#ffffff' : null }; }
  // Heads and shoulders for pictures: about 280 x 340 about the middle
  function eBust(o) {
    o = o || {}; P(cr([[-136, 168], [-126, 92], [-66, 58], [66, 58], [126, 92], [136, 168], [-136, 168]]), { f: BLACK, w: 6 });
    [-1, 1].forEach(function (k) { P(ell(98 * k, 124, 34, 42), { f: '#ffffff', w: 5 }); dot(90 * k, 106, 6, C.gold); dot(106 * k, 126, 6, C.gold); dot(90 * k, 146, 6, C.gold); }); P(poly([-34, 80], [34, 80], [22, 166], [-22, 166]), { f: '#ffffff', w: 5 });
    if (o.pearls) { pearls(0, 74, 100, 46); pearls(0, 74, 130, 84); }
    if (o.plain) P(bumpy(0, 58, 52, 16, .12, 11), { f: '#ffffff', w: 5 }); else ruff(0, 44, 1.28);
    P(bumpy(0, -48, 62, 64, .07, 11), { f: RED, s: '#a8441a', w: 6 }); P(ell(0, -28, 43, 56), { f: PALE, w: 6 });
    dot(-17, -34, 6); dot(17, -34, 6); [-1, 1].forEach(function (k) { P(cr([[k * 8, -50], [k * 18, -56], [k * 28, -50]]), { s: '#a8441a', w: 4 }); }); P(cr([[0, -30], [7, -12], [-2, -10]]), { w: 4 }); P(cr([[-13, 7], [0, 13], [13, 7]]), { s: C.red, w: 7 });
    if (o.pearls) [[-46, -80], [-24, -100], [24, -100], [46, -80]].forEach(function (p) { dot(p[0], p[1], 9, C.dkgrey); dot(p[0], p[1], 7, '#fff'); });
    if (o.crown) crown(0, -96, 1);
  }
  function vBust(o) {
    o = o || {}; var G = o.grey; P(cr([[-128, 168], [-112, 84], [-52, 52], [52, 52], [112, 84], [128, 168], [-128, 168]]), { f: G ? '#55555c' : BLACK, w: 6 });
    P(cr([[-74, 92], [-82, -30], [-44, -96], [0, -110], [44, -96], [82, -30], [74, 92]]), { f: '#ffffff', w: 6 }); P(ell(0, 64, 40, 14), { f: '#ffffff', w: 5 });
    P(ell(0, -18, 54, 58), { f: G ? '#e6e3da' : '#f6d3b8', w: 6 }); P(cr([[-50, -26], [-32, -64], [0, -76], [32, -64], [50, -26]]), { s: '#a9a9ac', w: 20 }); P(ln([0, -80], [0, -62]), { s: C.dkgrey, w: 4 });
    dot(-19, -20, 6); dot(19, -20, 6); P(cr([[0, -14], [8, 2], [-2, 4]]), { w: 4 }); P(cr([[-16, 20], [0, 23], [16, 20]]), { w: 6 }); if (o.crown) crown(0, -94, .72);
  }
  function frame(c, fn) { P(poly([-172, -212], [172, -212], [172, 212], [-172, 212]), { f: C.gold, s: '#7a5a10', w: 9 }); P(poly([-144, -182], [144, -182], [144, 176], [-144, 176]), { f: c, s: '#7a5a10', w: 6 }); fn(); }
  function sign(t, x, y, later) { return HD.add({ x: x || 800, y: y || 150, z: 9, art: A('sign-' + t, [-130, -62, 130, 62], function () { P(poly([-112, -44], [112, -44], [112, 44], [-112, 44]), { f: '#ffffff', s: later ? C.blue : C.red, w: 11, flat: true }); TX(t, 0, 25, { size: 74, c: later ? C.blue : C.red }); }) }); }
  // a horse or a mule, facing right, feet at (0,0)
  function beast(c, mule, st) {
    [[-66, 20], [-42, -16], [44, 20], [66, -18]].forEach(function (l, i) { var sw = st === undefined ? 0 : (st ? 1 : -1) * l[1] * 1.7; P(ln([l[0], -90], [l[0] + sw * .4, -46], [l[0] + sw, -4]), { w: 21 }); P(ln([l[0], -90], [l[0] + sw * .4, -46], [l[0] + sw, -8]), { s: c, w: 11 }); });
    P(cr([[-86, -122], [-104, -92], [-108, -48]]), { s: C.timber, w: 14 });
    P(cr([[-86, -118], [-62, -152], [0, -144], [50, -152], [84, -214], [110, -232], [134, -214], [176, -184], [168, -160], [128, -170], [106, -130], [88, -84], [40, -72], [-50, -72], [-86, -88], [-86, -118]]), { f: c, w: 7 });
    if (mule) { P(tear(94, -222, 10, 54), { f: c, w: 5 }); P(tear(114, -226, 10, 54), { f: c, w: 5 }); } else { P(tear(104, -224, 9, 28), { f: c, w: 5 }); P(cr([[92, -222], [70, -190], [50, -154]]), { s: C.timber, w: 15 }); }
    dot(130, -200, 6); dot(166, -174, 4);
  }
  // The big stone church: no twin towers, they were built much later
  function abbey() {
    P(poly([-190, 0], [-190, -250], [190, -250], [190, 0]), { f: C.stone, w: 8 }); P(poly([-206, -250], [0, -400], [206, -250]), { f: '#b9b1a0', w: 8 }); P(ell(0, -296, 34), { f: '#7fb4de', w: 6 }); [0, 1, 2, 3].forEach(function (i) { var a = i * .785; P(ln([-Math.cos(a) * 32, -296 - Math.sin(a) * 32], [Math.cos(a) * 32, -296 + Math.sin(a) * 32]), { w: 4 }); });
    [-126, 126].forEach(function (x) { P(cr([[x - 28, -70], [x - 28, -160], [x, -206], [x + 28, -160], [x + 28, -70], [x - 28, -70]]), { f: '#7fb4de', w: 6 }); P(ln([x, -196], [x, -70]), { w: 4 }); });
    P(cr([[-50, 0], [-50, -110], [0, -180], [50, -110], [50, 0]]), { f: C.timber, w: 7 }); [-196, 196].forEach(function (x) { P(poly([x - 20, 0], [x - 17, -290], [x, -336], [x + 17, -290], [x + 20, 0]), { f: C.stone, w: 7 }); }); P(ln([0, -400], [0, -446]), { w: 7 }); P(ln([-14, -430], [14, -430]), { w: 7 });
  }
  var crownArt = A('crown', [-60, -80, 60, 24], function () { crown(0, 6, 1.1); }), letter = function () { P(poly([-34, -22], [34, -22], [34, 22], [-34, 22]), { f: '#fff6dc', w: 5, flat: true }); P(ln([-32, -20], [0, 6], [32, -20]), { w: 4 }); dot(0, 6, 8, C.red); };
  var PEOPLE = [{ id: 'queens-t1', c: C.brown, legs: C.dkgrey, hat: 'soft', hatc: C.dkgreen, beard: C.brown }, { id: 'queens-t2', wear: 'dress', c: C.dkgreen, apron: '#f4efe2', hat: 'bonnet', skin: HD.SKIN[1] }, { id: 'queens-t3', c: C.slate, legs: C.brown, hair: C.ink, skin: HD.SKIN[4], hat: 'soft', hatc: C.red }, { id: 'queens-t4', wear: 'dress', c: '#9a4b3c', apron: '#f4efe2', hat: 'bonnet' }];

  // ---- 1. Elizabeth, 1558: carry her to the Abbey, and crown her
  async function crowned(ctx) {
    ctx.scene({ key: 'street', sky: '#cfe6f5', ground: '#cbb892', groundLine: C.brown, y: 640, maya: [770, 690, .6, 16], theo: [890, 690, .6, 16], far: function () { for (var i = 0; i < 11; i++) if (i < 8 || i > 9) at(-560 + i * 208, 644, 1.25, function () { HD.draw.wood(0, 0, 112, 170 + (i % 3) * 22, { wall: i % 2 ? C.plaster : '#e3cfa0', roof: i % 2 ? '#a8562f' : '#8f6b3a' }); }); at(1330, 648, 1.05, abbey); } });
    sign('1558', 800, 150);
    var crowd = PEOPLE.map(function (p, i) { return HD.person(p, { x: [510, 640, 1010, 1130][i], y: 690, sc: .6, z: 15 }); }), cheered = {};
    var L = [0, 1].map(function (st) { return A('litter' + st, [-400, -330, 420, 14], function () {
      at(-262, 0, .92, function () { beast('#9b7b5e', true, st); });
      at(0, -66, .58, function () { HD.figure(eliza('ride', { gown: 1, gold: 1, loose: 1, crown: 0 }), { rh: [104, -330], mouth: 'smile' }); });
      P(poly([-118, -56], [-118, -136], [118, -136], [118, -56]), { f: '#f3ead2', s: '#9c7a10', w: 8 }); for (var i = 0; i < 5; i++) P(ln([-92 + i * 46, -128], [-92 + i * 46, -64]), { s: C.gold, w: 8 });
      at(250, 0, .92, function () { beast('#8a6b50', true, 1 - st); }); P(ln([-330, -104], [322, -104]), { s: C.timber, w: 12 });
    }); });
    var moved = -999, lit = HD.add({ x: 330, y: 806, z: 30, sx: .8, art: function (a, t) { return L[t - moved < 260 ? Math.floor(t / 150) % 2 : 0]; } });
    ctx.say('eliza'); await HD.wait(900); var said = false;
    await HD.trace([[330, 700], [600, 690], [900, 700], [1230, 690]], { label: 'Lead the mules to the Abbey', ink: false, onMove: function (u, p) {
      if (p[0] - lit.x > 1) moved = HD.now(); lit.x = p[0]; if (Math.random() < .14) HD.sound('step'); if (!said && u > .02) { said = true; ctx.say('mules'); }
      crowd.forEach(function (c, i) { if (!cheered[i] && p[0] > c.x - 60) { cheered[i] = 1; c.cheer(); HD.sound('pop'); HD.puff('conf', c.x, c.y - 260, { n: 5, up: 180, fall: 500 }); } }); } });
    HD.sound('bell'); await HD.wait(900);
    // inside
    var k = ctx.scene({ key: 'abbey-in', sky: '#d9d2c2', ground: '#a63f3a', groundLine: '#6d2a1c', y: 690, maya: [330, 850, .72], theo: [1270, 850, .72], far: function () {
      for (var i = 0; i < 7; i++) { var x = -520 + i * 440; P(cr([[x - 90, 560], [x - 90, 260], [x, 90], [x + 90, 260], [x + 90, 560], [x - 90, 560]]), { f: ['#7fb4de', '#e0a83c', '#7fb4de'][i % 3], s: '#8b8371', w: 12 }); P(ln([x, 100], [x, 556]), { s: '#8b8371', w: 8 }); P(ln([x - 88, 330], [x + 88, 330]), { s: '#8b8371', w: 8 }); P(poly([x + 190, 690], [x + 196, 40], [x + 244, 40], [x + 250, 690]), { f: C.stone, s: '#8b8371', w: 8 }); }
      P(poly([660, 700], [660, 250], [800, 130], [940, 250], [940, 700]), { f: C.brown, s: C.timber, w: 10 }); P(poly([690, 640], [690, 280], [910, 280], [910, 640]), { f: C.red, s: C.timber, w: 7 }); } });
    var q = HD.person(eliza('gold', { gown: 1, gold: 1, loose: 1 }), { x: 800, y: 780, sc: .98, z: 20 });
    HD.add({ x: 500, y: 720, z: 14, art: A('cushion', [-120, -130, 120, 90], function () { P(ln([-50, -20], [-60, 80]), { s: C.timber, w: 13 }); P(ln([50, -20], [60, 80]), { s: C.timber, w: 13 }); P(cr([[-96, -58], [-104, -24], [0, -10], [104, -24], [96, -58], [0, -66], [-96, -58]]), { f: C.purple, w: 7 }); }) });
    var cr0 = HD.add({ art: crownArt, x: 500, y: 658, z: 30, sx: 1.05 }), head = HD.add({ x: 720, y: 330, w: 160, h: 160, z: 1 });
    sign('1559', 230, 150); ctx.say('abbey'); await HD.drag({ items: [cr0], labels: ['The crown'], targets: [head], targetLabels: ['On her head'], at: function () { return [800, 412]; } });
    HD.remove(cr0); q.wear(eliza('gold2', { gown: 1, gold: 1, loose: 1, crown: 1 })); HD.sound('fanfare'); HD.cheer(800, 260); q.cheer(); k.maya.cheer(); k.theo.cheer(); await ctx.say('long'); await HD.next();
  }

  // ---- 2. Hold on, and fly the years between. Then wake Victoria.
  async function fly(ctx, from, to) {
    HD.clear(); HD.noNext(); HD.scene = { top: '#a5dafb', bottom: '#69c06e' };
    HD.add({ z: 0, art: A('fly-sky', [-700, -1150, 2300, 2150], function () { P(poly([-720, -1170], [2320, -1170], [2320, 780], [-720, 780]), { f: C.sky, w: 0 }); P(poly([-720, 740], [2320, 746], [2320, 2170], [-720, 2170]), { f: C.green, s: C.dkgreen, w: 8 }); }, { frames: 1 }) });
    var yr = from, D = 620, go = [], u0 = 0, X = function (y) { return 1250 + (y - from) / 100 * D; };
    for (var c = 0; c < 6; c++) go.push({ a: HD.add({ art: HD.pics.cloud, y: 160 + (c * 97) % 220, z: 2, sx: .8 + (c % 3) * .2 }), at: c * 400, s: .3 });
    for (var y = Math.ceil(from / 100) * 100; y < to; y += 100) (function (y) { go.push({ a: HD.add({ y: 850, z: 30, art: A('yr' + y, [-110, -260, 110, 12], function () { P(ln([0, 0], [0, -130]), { s: C.timber, w: 20 }); P(poly([-96, -236], [96, -236], [96, -124], [-96, -124]), { f: '#ffffff', s: C.timber, w: 8, flat: true }); TX(y, 0, -156, { size: 70, c: C.dkgrey }); }, { frames: 1 }) }), at: X(y), s: 1, year: y }); })(y);
    HD.MILESTONES.forEach(function (m) { if (m.year > from && m.year < to) go.push({ a: HD.add({ art: m.art, y: m.y || 765, z: 10, sx: 1.1 }), at: X(m.year) + 200, s: 1 }); });
    var pen = HD.add({ x: 1010, y: 545, z: 50, rot: -1.62, art: HD.pics.crayon, sx: 2.5 }), m = HD.maya({ x: 800, y: 545, sc: .8, z: 52 }), t = HD.theo({ x: 640, y: 560, sc: .8, z: 51 }); pen.x = 1040; [m, t].forEach(function (a) { a.face(1).pose({ mouth: 'grin', lh: [-60, -150], rh: [86, -250] }); });
    HD.add({ x: 800, y: 205, z: 80, paint: function (g) { g.font = '400 128px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; var s = String(Math.round(yr)), later = yr > (from + to) / 2; g.lineWidth = 26; g.strokeStyle = '#fff'; g.strokeText(s, 0, 0); g.fillStyle = later ? C.blue : C.red; g.fillText(s, 0, 0); } });
    function put() { var off = (yr - from) / 100 * D; go.forEach(function (k) { k.a.x = k.s < 1 ? ((k.at - off * k.s) % 2600 + 2600) % 2600 - 500 : k.at - off; k.a.alpha = Math.abs(k.a.x - 800) < 1700 ? 1 : 0; if (k.year && !k.rung && yr >= k.year) { k.rung = 1; HD.sound('ding'); } }); } put();
    ctx.say('fly');
    await HD.hold({ x: 580, y: 280, w: 360, h: 300, ms: 4600, label: 'Hold on to fly through time', onHold: function (u, down) { yr = from + (to - from) * u; put(); var b = HD.calm ? 0 : Math.sin(HD.now() / 240) * 11; pen.y = 545 + b; m.y = 545 + b; t.y = 560 + b; if (down && Math.random() < .4) HD.puff('star', 500, 540 + b, { n: 1, spread: 30, push: 60, up: 20, wind: -260, life: 600, z: 49 }); if (down && !m.fast) { m.fast = 1; HD.sound('whoosh'); } } });
    ctx.good(800, 190); await HD.wait(900);
  }
  async function wake(ctx) {
    await fly(ctx, 1558, 1837);
    var k = ctx.scene({ key: 'bedroom', sky: '#b9cfe0', ground: '#b98a5a', groundLine: C.brown, y: 690, maya: [170, 850, .72], theo: [720, 850, .72], far: function () {
      for (var i = 0; i < 20; i++) P(ln([-680 + i * 160, -480], [-680 + i * 160, 690]), { s: '#a3bcd0', w: 7 });
      P(poly([300, 170], [640, 170], [640, 560], [300, 560]), { f: '#ffe9a0', s: '#ffffff', w: 16 }); P(ell(470, 330, 52), { f: C.yellow, s: C.orange, w: 7 }); P(ln([470, 170], [470, 560]), { s: '#ffffff', w: 12 }); P(ln([300, 365], [640, 365]), { s: '#ffffff', w: 12 }); P(ln([210, 140], [730, 140]), { s: C.gold, w: 18 });
      P(poly([765, 640], [765, 690], [885, 690], [885, 640]), { f: C.brown, w: 1 }); } });
    sign('1837', 960, 150, true);
    HD.add({ x: 830, y: 400, z: 8, art: A('clock', [-80, -80, 80, 80], function () { P(ell(0, 0, 62), { f: '#ffffff', s: C.gold, w: 12, flat: true }); P(ln([0, 0], [0, 32]), { w: 9 }); P(ln([0, 0], [0, -44]), { w: 6 }); for (var i = 0; i < 12; i++) dot(Math.cos(i * .5236) * 50, Math.sin(i * .5236) * 50, 3.5); }) });
    function bed(who) { return A('bed' + (who ? 1 : 0), [-300, -330, 300, 20], function () {
      P(poly([190, 0], [190, -290], [226, -316], [262, -290], [262, 0]), { f: C.brown, s: C.timber, w: 8 }); P(poly([-270, 0], [-270, -170], [-228, -170], [-228, 0]), { f: C.brown, s: C.timber, w: 8 }); P(poly([-230, -50], [-230, -124], [192, -124], [192, -50]), { f: '#ffffff', w: 7 }); P(cr([[66, -124], [70, -176], [130, -190], [184, -176], [188, -124], [66, -124]]), { f: '#ffffff', w: 6 });
      if (who) { P(bumpy(112, -178, 52, 40, .07, 8), { f: '#6b4226', s: '#4a2c1a', w: 5 }); P(ell(100, -166, 38, 33), { f: '#f6d3b8', w: 6 }); P(cr([[78, -166], [85, -160], [92, -166]]), { w: 5 }); P(cr([[106, -166], [113, -160], [120, -166]]), { w: 5 }); P(cr([[92, -148], [100, -144], [108, -148]]), { w: 5 }); }
      P(cr([[-240, -60], [-236, -150], [-90, who ? -176 : -138], [40, who ? -160 : -128], [62, -120], [58, -40], [-240, -40], [-240, -60]]), { f: C.pink, s: '#a34a72', w: 7 }); }); }
    var b = HD.add({ x: 1210, y: 800, z: 20, art: bed(true) }), zz = HD.add({ x: 1230, y: 560, z: 21, art: A('zz', [-90, -90, 90, 40], function () { TX('z', -40, 20, { size: 50, c: C.white }); TX('Z', 0, 0, { size: 66, c: C.white }); TX('Z', 48, -24, { size: 80, c: C.white }); }), idle: function (a, t) { a.y = 570 + Math.sin(t / 400) * 9; } });
    var dark = HD.add({ x: 0, y: 0, z: 14.5, alpha: 1, paint: function (g) { g.globalAlpha = .62 * dark.alpha; g.fillStyle = '#1d2350'; g.fillRect(-900, -1200, 3400, 3400); } }); dark.z = 24;
    var cu = [-1, 1].map(function (s) { return HD.add({ x: 470 + s * 235, y: 146, z: 25, sx: -s, sy: 1, art: A('curtain', [-10, -10, 250, 470], function () { P(cr([[0, 0], [234, 0], [238, 200], [232, 446], [180, 436], [120, 450], [60, 436], [2, 448], [0, 0]]), { f: '#8a3f6b', s: '#5a2445', w: 8 }); [60, 120, 180].forEach(function (x) { P(cr([[x, 12], [x + 5, 220], [x, 430]]), { s: '#5a2445', w: 6 }); }); }) }); });
    await ctx.say('later'); ctx.say('curtains');
    await HD.rub({ x: 250, y: 160, w: 440, h: 420, need: 1500, axis: 'x', label: 'Open the curtains', onMove: function (u) { cu[0].sx = 1 - .76 * u; cu[1].sx = -1 + .76 * u; dark.alpha = 1 - u; if (Math.random() < .12) HD.sound('paper'); } });
    ctx.good(470, 340); var mum = HD.person({ id: 'queens-mamma', wear: 'dress', c: C.purple, hair: C.brown, do: 'bun', hat: 'bonnet', skin: '#f6d3b8' }, { x: 960, y: 790, sc: .78, z: 19 }); mum.sx = .01; HD.move(mum, { sx: .78 }, 250); ctx.say('wake');
    b.tapBox = [20, -240, 210, -70]; await HD.tap(b, 'Wake Victoria up'); HD.remove(zz); b.tapBox = null; b.art = bed(false); HD.sound('magic');
    var v = HD.person(vic('young', { young: 1 }), { x: 1200, y: 830, sc: .78, z: 30, mouth: 'wow' }); await HD.jump(v, 60);
    v.pose({ lh: [-60, -250], rh: [60, -250] }); v.bubble(function () { crown(0, 40, 1.4); }, 0, { key: 'queens-crown', w: 180, h: 140 }); HD.sound('fanfare'); await ctx.say('eighteen'); v.pose({ lh: null, rh: null, mouth: 'smile' }); k.maya.cheer(); k.theo.cheer(); await ctx.say('too'); await HD.next();
  }

  // ---- 3. Send the news: gallop it yourself, then let steam do the work
  async function news(ctx) {
    var k = ctx.scene({ key: 'news', sky: '#bfe3f7', ground: '#8fc36a', y: 330, maya: [620, 600, .46, 12], theo: [790, 600, .46, 12], far: function () { P(cr([[-720, 340], [-300, 250], [200, 310], [700, 240], [1200, 300], [1700, 236], [2320, 320], [2320, 360], [-720, 360]]), { f: '#79b25c', s: C.dkgreen, w: 6 }); }, more: function () {
      P(poly([-720, 392], [2320, 392], [2320, 436], [-720, 436]), { f: '#d3b98a', s: C.brown, w: 7 });
      P(poly([-720, 782], [2320, 782], [2320, 850], [-720, 850]), { f: '#b9ae9c', s: C.dkgrey, w: 6 }); for (var i = 0; i < 46; i++) P(ln([-700 + i * 66, 838], [-690 + i * 66, 800]), { s: C.timber, w: 11 }); P(ln([-720, 804], [2320, 804]), { s: C.iron, w: 8 }); P(ln([-720, 830], [2320, 830]), { s: C.iron, w: 8 });
      at(1440, 400, .85, function () { P(poly([-90, 0], [-90, -210], [-50, -210], [-50, -180], [-20, -180], [-20, -210], [20, -210], [20, -180], [50, -180], [50, -210], [90, -210], [90, 0]), { f: C.stone, w: 8 }); P(cr([[-38, 0], [-38, -80], [0, -124], [38, -80], [38, 0]]), { f: C.timber, w: 6 }); });
      at(1450, 786, .82, function () { HD.draw.brick(0, 0, 170, 170, { door: C.dkgreen }); }); } });
    sign('1558', 320, 150); var yr = sign('1842', 330, 545, true); yr.sx = .8;
    var e = HD.person(eliza('news', { gown: 1, ruff: 1, pearls: 1, crown: 1 }), { x: 130, y: 430, sc: .6, z: 11 }), v = HD.person(vic('news', { young: 1, black: 0 }), { x: 130, y: 770, sc: .56, z: 11 }); v.wear({ c: C.blue, sleeve: C.blue, c2: '#fff', do: 'bun', hat: 'crown' });
    var sun = HD.add({ art: HD.pics.sun, x: 560, y: 160, z: 2, sx: .5 }), moon = HD.add({ art: HD.pics.moon, x: 1250, y: 160, z: 2, sx: .8, alpha: 0 }), dusk = HD.add({ z: 1, alpha: 0, paint: function (g) { g.globalAlpha = dusk.alpha; g.fillStyle = '#39477a'; g.fillRect(-900, -1200, 3400, 1530); } });
    var H = [0, 1].map(function (st) { return A('rider' + st, [-150, -330, 200, 20], function () { beast('#8a5a2b', false, st); at(-4, -78, .6, function () { HD.figure({ c: C.red, legs: C.brown, hat: 'soft', hatc: C.dkgreen, hair: C.ink, skin: HD.SKIN[1] }, { rh: [110, -210], lh: [70, -170], step: 0 }); }); P(cr([[-46, -142], [0, -122], [40, -142]]), { s: C.timber, w: 14 }); at(74, -206, .8, letter); }); });
    var mv = -999, horse = HD.add({ x: 330, y: 428, z: 20, sx: .74, art: function (a, t) { return H[t - mv < 240 ? Math.floor(t / 120) % 2 : 0]; } });
    ctx.say('horse');
    await HD.rub({ x: 240, y: 200, w: 1120, h: 250, need: 7200, axis: 'x', label: 'Rub to gallop', onMove: function (u) { mv = HD.now(); horse.x = 330 + 950 * u; sun.x = 560 + 700 * u; sun.y = 160 + 170 * u * u; dusk.alpha = Math.max(0, u - .55) * 1.7; moon.alpha = Math.max(0, u - .7) * 3.3; if (Math.random() < .1) { HD.sound('step'); HD.puff('dust', horse.x - 80, 420, { n: 1, up: 50 }); } } });
    e.pose({ rh: [90, -390] }); HD.puff('drop', horse.x + 60, 230, { n: 4, up: 90, fall: 300 }); await ctx.say('phew');
    HD.move(dusk, { alpha: 0 }, 500); HD.move(moon, { alpha: 0 }, 500);
    var tr = HD.add({ x: 470, y: 806, z: 22, sx: .82, tapBox: [-60, -230, 210, 10], art: A('train', [-330, -260, 230, 20], function () {
      P(poly([-310, -50], [-310, -168], [-130, -168], [-130, -50]), { f: '#7c3040', w: 8 }); [-292, -236, -180].forEach(function (x) { P(poly([x, -150], [x + 38, -150], [x + 38, -100], [x, -100]), { f: '#fbe7a6', w: 5 }); }); P(ln([-318, -172], [-122, -172]), { w: 12 }); P(ln([-130, -56], [-96, -56]), { w: 9 });
      at(-66, -58, .42, function () { HD.figure({ c: C.dkgrey, legs: C.ink, hat: 'flat', hatc: C.ink, tache: C.ink, hair: C.ink }, { rh: [96, -210] }); });
      P(poly([-100, -46], [-100, -96], [-34, -96], [-34, -46]), { f: C.dkgreen, w: 7 }); P(poly([-34, -60], [-34, -136], [148, -136], [148, -60]), { f: C.dkgreen, w: 8 }); [10, 60].forEach(function (x) { P(ln([x, -134], [x, -62]), { s: C.gold, w: 8 }); }); P(poly([106, -136], [102, -222], [96, -238], [150, -238], [144, -222], [138, -136]), { f: C.ink, w: 7 }); P(cr([[14, -138], [20, -172], [44, -172], [50, -138]]), { f: C.gold, s: '#9c7a10', w: 6 }); P(ln([148, -62], [186, -62]), { w: 12 }); P(ln([186, -78], [186, -44]), { s: C.red, w: 12 });
      HD.wheel(-270, -22, 24, C.red); HD.wheel(-170, -22, 24, C.red); HD.wheel(-66, -22, 24, C.red); HD.wheel(14, -44, 44, C.red); HD.wheel(112, -26, 28, C.red); P(ln([14, -44], [112, -26]), { s: C.tin, w: 8 }); }) }); HD.pop(tr);
    ctx.say('train'); await HD.tap(tr, 'Blow the train’s whistle'); HD.sound('whistle'); HD.puff('steam', tr.x + 100, 600, { n: 6, up: 160 }); await HD.wait(350);
    var on = true, last = 0; HD.every(function () { if (!on) return true; if (HD.now() - last > 170) { last = HD.now(); HD.sound('chuff'); HD.puff('smoke', tr.x + 100, 600, { n: 1, up: 120, wind: -160 }); } }); await HD.move(tr, { x: 1210 }, 2000, 'in'); on = false; k.maya.cheer(); k.theo.cheer(); await ctx.say('faster');
    v.wear(Object.assign(vic('news2', { black: 1, veil: 1 }), { do: 'short', c2: null }));
    HD.remove(yr); sign('1878', 330, 545, true).sx = .8; var ph = HD.add({ x: 290, y: 760, z: 30, art: A('phone', [-70, -130, 80, 20], function () { P(poly([-44, 0], [-44, -84], [44, -84], [44, 0]), { f: C.brown, s: C.timber, w: 8 }); P(poly([-18, -46], [18, -46], [12, -18], [-12, -18]), { f: C.ink, w: 5 }); P(ln([-34, -104], [34, -104]), { w: 20 }); P(ln([-34, -104], [-34, -90]), { w: 24 }); P(ln([34, -104], [34, -90]), { w: 24 }); P(ln([-46, -58], [-60, -58]), { s: C.gold, w: 9 }); }) }); HD.pop(ph);
    ctx.say('phone'); await HD.tap(ph, 'Use the telephone'); HD.sound('ring'); var far = HD.person({ id: 'queens-far', wear: 'suit', c: C.dkgrey, hat: 'top', hatc: C.ink, tache: C.brown, skin: HD.SKIN[1] }, { x: 1050, y: 630, sc: .5, z: 13 }); for (var i = 0; i < 12; i++) HD.puff('star', 330 + i * 60, 690 - i * 14, { n: 1, spread: 4, push: 10, up: 20, life: 700 }); far.bubble('Hello!', 0, { sc: .85, side: 'left' }); v.bubble('Hello!', 0, { sc: .85 }); HD.jump(far); await ctx.say('hello'); await HD.next();
  }

  // ---- 4. Two muddled wardrobes
  async function dress(ctx) {
    var k = ctx.scene({ key: 'dress', sky: '#f3dcc0', ground: '#b98a5a', groundLine: C.brown, y: 690, maya: [560, 866, .6], theo: [1040, 866, .6], far: function () { P(poly([-720, -500], [800, -500], [800, 690], [-720, 690]), { f: '#c99c6b', s: C.timber, w: 8 }); for (var i = 0; i < 13; i++) P(ln([-640 + i * 118, -480], [-640 + i * 118, 690]), { s: '#a97d4e', w: 6 }); P(poly([800, -500], [2320, -500], [2320, 690], [800, 690]), { f: '#a9c4b4', s: C.timber, w: 8 }); for (var r = 0; r < 5; r++) for (var j = 0; j < 9; j++) dot(860 + j * 110 + (r % 2) * 55, 120 + r * 120, 9, '#8aab98'); } });
    sign('1558', 330, 150); sign('1861', 1270, 150, true).x = 1270;
    var ew = {}, vw = {}, n = 0, e = HD.person(eliza('d0', ew), { x: 330, y: 800, sc: 1.02, z: 20 }), v = HD.person(vic('d0', vw), { x: 1270, y: 800, sc: .92, z: 20 }); v.sx = 1.02;
    HD.add({ x: 800, y: 420, z: 5, art: A('rail', [-290, -200, 290, 350], function () { P(ln([-262, -170], [262, -170]), { s: C.timber, w: 17 }); P(ln([-250, -170], [-256, 330]), { s: C.timber, w: 15 }); P(ln([250, -170], [256, 330]), { s: C.timber, w: 15 }); P(ln([-262, 176], [262, 176]), { s: C.timber, w: 13 }); }) });
    var hang = function () { P(cr([[0, -96], [10, -112], [-4, -118]]), { w: 6 }); };
    var it = {
      gown: HD.add({ x: 660, y: 360, z: 30, art: A('gown', [-110, -124, 110, 130], function () { hang(); P(cr([[-24, -92], [-20, -26], [-92, 100], [0, 112], [92, 100], [20, -26], [24, -92], [0, -84], [-24, -92]]), { f: BLACK, w: 7 }); P(poly([-8, -20], [8, -20], [36, 104], [-36, 104]), { f: '#ffffff', w: 5 }); [-1, 1].forEach(function (s) { P(ell(48 * s, -62, 28, 32), { f: '#ffffff', w: 6 }); dot(44 * s, -74, 6, C.gold); dot(54 * s, -54, 6, C.gold); }); P(ln([-20, -84], [0, -30], [20, -84]), { s: C.gold, w: 7 }); }) }),
      black: HD.add({ x: 930, y: 360, z: 30, art: A('black', [-90, -124, 90, 130], function () { hang(); P(cr([[-28, -92], [-24, -20], [-62, 104], [0, 110], [62, 104], [24, -20], [28, -92], [0, -86], [-28, -92]]), { f: BLACK, w: 7 }); [-1, 1].forEach(function (s) { P(ln([26 * s, -78], [56 * s, 0]), { w: 30 }); P(ln([26 * s, -78], [56 * s, 0]), { s: BLACK, w: 20 }); }); P(ln([-22, -88], [22, -88]), { s: '#ffffff', w: 9 }); }) }),
      ruff: HD.add({ x: 640, y: 560, z: 30, ringR: 82, art: A('ruff', [-95, -48, 95, 48], function () { ruff(0, 0, 1); }) }),
      veil: HD.add({ x: 805, y: 545, z: 30, ringR: 72, art: A('veil', [-75, -75, 75, 75], function () { P(ln([0, 40], [0, 66]), { s: C.timber, w: 10 }); P(ln([-26, 68], [26, 68]), { s: C.timber, w: 10 }); P(ell(0, 6, 25, 32), { f: C.straw, s: C.bronze, w: 6 }); P(cr([[-58, 54], [-54, -8], [-30, -44], [0, -50], [30, -44], [54, -8], [58, 54], [30, 46], [27, -8], [0, -26], [-27, -8], [-30, 46]]) + 'Z', { f: '#ffffff', w: 6 }); P(poly([-22, -44], [-26, -72], [-10, -58], [0, -76], [10, -58], [26, -72], [22, -44]), { f: C.gold, w: 5 }); }) }),
      pearls: HD.add({ x: 965, y: 530, z: 30, ringR: 78, art: A('pearls', [-75, -45, 75, 75], function () { pearls(0, -28, 110, 80); }) })
    }, key = Object.keys(it), name = { gown: 'A grand gown', black: 'A plain black dress', ruff: 'A giant ruff', veil: 'A white veil', pearls: 'Pearls' };
    var te = HD.add({ x: 200, y: 380, w: 260, h: 420, z: 1 }), tv = HD.add({ x: 1150, y: 420, w: 240, h: 380, z: 1 });
    function vicPearls() { pearls(0, -262, 60, 60); }
    ctx.say('dress'); var isE = { gown: 1, ruff: 1, pearls: 1 }, of = function (x) { return key.filter(function (q) { return it[q] === x; })[0]; }, tell = Promise.resolve();
    await HD.drag({ items: key.map(function (q) { return it[q]; }), labels: key.map(function (q) { return name[q]; }), targets: [te, tv], targetLabels: ['Elizabeth', 'Victoria'], near: 110, accept: function (x, t) { return of(x) === 'pearls' || !!isE[of(x)] === (t === te); },
      onDrop: function (x, t) { var q = of(x), her = t === te ? e : v; HD.remove(x); (t === te ? ew : vw)[q] = 1; her.wear(t === te ? eliza('d' + (++n), ew) : vic('d' + (++n), vw)); HD.puff('star', her.x, 560, { n: 6 }); her.pose({ mouth: 'grin' }); HD.jump(her, 22); if (q === 'black') tell = ctx.say('black'); else if (q === 'ruff') tell = ctx.say('ruff'); else if (q === 'pearls') tell = ctx.say('bothpearls'); if (vw.pearls && t === tv) her.wear({ badge: vicPearls }); },
      onMiss: function (x, t) { var q = of(x), her = t === te ? e : v, was = her.look, mine = t === te ? ew : vw, w = Object.assign({}, mine); ctx.say(t === te ? 'plain' : 'noruff'); // for a moment she really wears it
        if (t === te) { if (q === 'veil') her.wear({ hat: 'veil', do: 'short' }); else her.wear({ wear: 'dress', c: BLACK, c2: null, sleeve: BLACK }); } else her.wear({ badge: function () { if (q === 'gown') grandSleeves(); if (q === 'pearls') pearls(0, -262, 60, 60); if (q === 'ruff') ruff(0, -284, 1.1); } });
        her.pose({ mouth: 'oh' }); HD.wobble(her); HD.wait(1500).then(function () { her.wear(t === te ? eliza('d' + (++n), ew) : Object.assign(vic('d' + (++n), vw), { badge: vw.pearls ? vicPearls : null })); her.wear(t === te ? { hat: null } : {}); her.pose({ mouth: 'smile' }); }); } });
    await tell; HD.sound('fanfare'); e.pose({ lh: [-120, -215], rh: [120, -215] }); v.pose({ mouth: 'smile' }); k.maya.cheer(); k.theo.cheer(); await ctx.say('both'); await HD.next();
  }

  // ---- 5. A painting says what the queen wants. A camera just looks.
  async function portrait(ctx) {
    var k = ctx.scene({ key: 'paint', sky: '#c99c6b', ground: '#a8744a', groundLine: C.timber, y: 700, maya: [480, 868, .6, 45], theo: [1130, 868, .6, 45], far: function () { for (var i = 0; i < 22; i++) P(ln([-680 + i * 140, -480], [-680 + i * 140, 700]), { s: '#a97d4e', w: 7 }); P(poly([80, 180], [250, 180], [250, 400], [80, 400]), { f: '#cfe6ee', s: C.timber, w: 11 }); for (var j = 0; j < 3; j++) { P(ln([80 + j * 57, 180], [137 + j * 57, 400]), { s: C.timber, w: 4 }); P(ln([137 + j * 57, 180], [80 + j * 57, 400]), { s: C.timber, w: 4 }); } } });
    var date = sign('1588', 420, 150), e = HD.person(eliza('sit', { gown: 1 }), { x: 230, y: 800, sc: .9, z: 20 }), painter = HD.person({ id: 'queens-painter', c: C.dkgreen, legs: C.brown, hat: 'soft', hatc: C.ink, hair: C.brown, beard: C.brown, apron: '#e9e2d0', holdKey: 'brush', hold: function () { P(ln([-6, 10], [40, -50]), { s: C.timber, w: 9 }); P(ln([36, -44], [50, -62]), { s: C.red, w: 14 }); } }, { x: 1290, y: 800, sc: .86, z: 20, face: -1 }); painter.pose({ rh: [120, -240] });
    var S = { pearls: 0, globe: 0, ships: 0 }, tag = 0;
    var ease = HD.add({ x: 830, y: 420, z: 15, art: A('easel', [-260, -330, 260, 400], function () { P(ln([-90, 200], [-190, 380]), { s: C.timber, w: 20 }); P(ln([90, 200], [190, 380]), { s: C.timber, w: 20 }); P(ln([0, 200], [0, 350]), { s: C.timber, w: 16 }); P(ln([0, -300], [0, -240]), { s: C.timber, w: 18 }); P(poly([-215, -250], [215, -250], [215, 250], [-215, 250]), { f: '#fbf6e8', s: C.timber, w: 11, flat: true }); P(ln([-230, 262], [230, 262]), { s: C.timber, w: 20 }); }) });
    function pic() { return A('pic' + S.pearls + S.globe + S.ships, [-212, -248, 212, 248], function () {
      P(poly([-206, -242], [206, -242], [206, 242], [-206, 242]), { f: '#6e4a5e', w: 0 });
      if (S.ships) { P(poly([-196, -232], [-60, -232], [-60, -80], [-196, -80]), { f: '#8fc3e8', s: C.gold, w: 9 }); P(poly([-192, -122], [-64, -122], [-64, -84], [-192, -84]), { f: C.sea, w: 0 }); [[-156, .3], [-98, .24]].forEach(function (s) { at(s[0], -106, s[1], function () { P(cr([[-90, -50], [-70, 10], [70, 10], [90, -50], [-90, -50]]), { f: C.brown, w: 14 }); P(ln([0, -50], [0, -230]), { w: 14 }); P(poly([-60, -220], [60, -220], [70, -90], [-70, -90]), { f: '#ffffff', w: 14 }); P(ln([0, -220], [0, -92]), { s: C.red, w: 20 }); P(ln([-64, -156], [64, -156]), { s: C.red, w: 20 }); }); }); }
      at(14, 34, 1.18, function () { eBust({ pearls: S.pearls, plain: !S.pearls }); });
      if (S.globe) { P(ell(140, 160, 54), { f: C.sea, w: 7 }); P(cr([[108, 140], [126, 122], [146, 138], [132, 160], [112, 160], [108, 140]]), { f: C.green, s: C.dkgreen, w: 5 }); P(cr([[150, 172], [170, 156], [182, 176], [164, 192], [150, 172]]), { f: C.green, s: C.dkgreen, w: 5 }); P(ln([104, 116], [84, 108]), { s: '#ffffff', w: 26 }); P(ell(122, 116, 17, 11), { f: PALE, w: 5 }); P(ln([140, 214], [140, 238]), { s: C.gold, w: 14 }); }
    }); }
    var pt = HD.add({ x: 830, y: 420, z: 16, alpha: 0, art: pic() });
    ctx.say('paint'); var painted = false;
    await HD.rub({ x: 620, y: 175, w: 420, h: 490, need: 3600, label: 'Paint the picture', onMove: function (u, dx) { pt.alpha = u; if (Math.random() < .2) { HD.sound('scribble'); painter.pose({ rh: painted ? [120, -240] : [112, -290] }); painted = !painted; } } });
    pt.alpha = 1; ctx.good(830, 380); await HD.wait(500); e.pose({ mouth: 'flat', lh: [-60, -230], rh: [60, -230] }); ctx.say('grand');
    var things = { pearls: [510, 330, function () { pearls(0, -28, 90, 70); }], ships: [510, 545, function () { at(0, 34, .33, function () { P(cr([[-110, -60], [-80, 10], [80, 10], [110, -60], [-110, -60]]), { f: C.brown, w: 16 }); P(ln([0, -60], [0, -250]), { w: 16 }); P(poly([-70, -240], [70, -240], [84, -90], [-84, -90]), { f: '#ffffff', w: 16 }); P(ln([0, -238], [0, -94]), { s: C.red, w: 24 }); P(ln([-74, -166], [74, -166]), { s: C.red, w: 24 }); }); }], globe: [1150, 330, function () { P(ell(0, 0, 40), { f: C.sea, w: 6 }); P(cr([[-26, -10], [-8, -26], [10, -10], [-6, 10], [-26, -10]]), { f: C.green, s: C.dkgreen, w: 4 }); P(ln([0, 40], [0, 54]), { s: C.gold, w: 12 }); }] };
    var left = Object.keys(things).map(function (n) { var t = things[n], a = HD.add({ n1: n, x: t[0], y: t[1], z: 30, art: A('th-' + n, [-76, -76, 76, 76], function () { P(ell(0, 0, 64), { f: '#ffffff', w: 7, flat: true }); t[2](); }) }); HD.pop(a); return a; });
    while (left.length) { var a = await HD.tap(left, left.map(function (l) { return 'Paint in the ' + l.n1; })); left = left.filter(function (l) { return l !== a; }); var i0 = a.n1; HD.move(a, { x: 830, y: 420, sx: .3, sy: .3 }, 350, 'in').then(function () {}); await HD.wait(360); HD.remove(a); S[i0] = 1; pt.art = pic(); HD.pop(pt, 300); HD.sound('magic'); HD.puff('star', 830, 420, { n: 10, spread: 260 }); e.pose({ mouth: 'grin' }); await ctx.say(i0); }
    e.pose({ lh: null, rh: null }); HD.sound('fanfare'); await ctx.say('wanted');
    // and then came cameras
    HD.remove([e, painter, date, ease, pt]); sign('1897', 420, 150, true); HD.sound('whoosh'); HD.puff('dust', 800, 560, { n: 14, spread: 700 });
    HD.add({ x: 1180, y: 400, z: 10, sx: .92, art: A('hung', [-190, -230, 190, 230], function () { frame('#6e4a5e', function () { at(0, 8, .98, function () { eBust({ pearls: 1 }); }); }); }) });
    k.theo.x = 1180; k.maya.x = 540; var v = HD.person(vic('photo', { black: 1, veil: 1 }), { x: 330, y: 800, sc: .8, z: 20 }); v.sx = .92; v.pose({ mouth: 'flat' });
    var cam = HD.add({ x: 760, y: 800, z: 20, tapBox: [-120, -390, 100, -200], art: A('camera', [-140, -400, 130, 20], function () { [[-80, 0], [0, 6], [80, 0]].forEach(function (p) { P(ln([0, -200], p), { s: C.timber, w: 14 }); }); P(poly([-30, -352], [70, -352], [70, -210], [-30, -210]), { f: C.brown, s: C.timber, w: 9 }); P(poly([-30, -336], [-74, -318], [-74, -244], [-30, -226]), { f: C.dkgrey, w: 7 }); P(poly([-74, -306], [-108, -306], [-108, -256], [-74, -256]), { f: C.gold, s: '#7a5a10', w: 7 }); P(cr([[60, -366], [110, -330], [104, -190]]), { s: C.ink, w: 22 }); }) }); HD.pop(cam);
    ctx.say('camera'); await HD.tap(cam, 'Take a photograph'); HD.sound('clunk'); var fl = HD.add({ z: 88, paint: function (g) { g.fillStyle = '#ffffff'; g.fillRect(-900, -1200, 3400, 3400); } }); await HD.move(fl, { alpha: 0 }, 700); HD.remove(fl);
    var ph = HD.add({ x: 760, y: 500, z: 40, sx: .3, art: A('photo', [-190, -240, 190, 240], function () { HD.draw.photo(350, 450, function () { at(0, 4, .98, function () { vBust({ grey: 1 }); }); }); }) }); HD.remove(cam); HD.sound('paper'); await HD.move(ph, { sx: .92, sy: .92, y: 400 }, 500, 'bounce'); await ctx.say('photo'); await HD.next();
  }

  // ---- 6. Hands up! What was the same, and what was different?
  async function same(ctx) {
    ctx.scene({ key: 'same', sky: '#cfe6f5', y: 660, maya: [680, 866, .62], theo: [920, 866, .62], far: function () { for (var i = 0; i < 5; i++) at(-560 + i * 200, 664, 1.05, function () { HD.draw.wood(0, 0, 112, 176); }); for (var j = 0; j < 6; j++) at(1130 + j * 190, 664, 1.05, function () { HD.draw.brick(0, 0, 120, 190); }); } });
    sign('1558', 300, 150); sign('1861', 1300, 150, true);
    var e = HD.person(eliza('last', { gown: 1, ruff: 1, pearls: 1, crown: 1 }), { x: 300, y: 800, sc: 1, z: 20 }), v = HD.person(vic('last', { black: 1, veil: 1 }), { x: 1300, y: 800, sc: .88, z: 20 }); v.sx = .98;
    function up(a, yes) { if (yes) { a.pose({ rh: [100, -430], mouth: 'grin' }); HD.jump(a, 26); } else { a.pose({ mouth: 'oh' }); } } function rest() { [e, v].forEach(function (a) { a.pose({ rh: null, mouth: 'smile' }); }); }
    function card(n, x, y, fn) { var a = HD.add({ x: x, y: y, z: 25, ringR: 100, art: A('c-' + n, [-100, -90, 100, 90], function () { HD.draw.paperCard(170, 150); fn(); }) }); HD.pop(a); return a; }
    var PIC = { train: function () { at(8, 50, .42, function () { P(poly([-60, -46], [-60, -120], [120, -120], [120, -46]), { f: C.dkgreen, w: 12 }); P(poly([-150, -40], [-150, -170], [-60, -170], [-60, -40]), { f: C.dkgreen, w: 12 }); P(poly([78, -120], [74, -190], [112, -190], [106, -120]), { f: C.ink, w: 10 }); HD.wheel(-104, -24, 34, C.red); HD.wheel(-10, -24, 34, C.red); HD.wheel(80, -20, 28, C.red); }); },
      ruff: function () { ruff(0, 0, .95); },
      babies: function () { [-44, 0, 44].forEach(function (x, i) { P(ell(x, 40, 22, 26), { f: [C.pink, C.sky, C.yellow][i], w: 5 }); P(ell(x, -4 - (i % 2) * 10, 21), { f: '#f6d3b8', w: 5 }); dot(x - 7, -4 - (i % 2) * 10, 3.5); dot(x + 7, -4 - (i % 2) * 10, 3.5); }); },
      crown: function () { crown(0, 34, 1.15); } };
    // the child decides first, then the queens show the answer
    for (var q of [['h1', 'train', v, 's3', 'whistle'], ['h2', 'ruff', e, 's5', 'ding'], ['h3', 'babies', v, 's4', 'pop']]) {
      var a = card(q[1], 800, 330, PIC[q[1]]), got = null; ctx.say(q[0]);
      while (got !== q[2]) { got = await HD.tap([e, v], ['Elizabeth', 'Victoria'], { right: q[2] }); if (got !== q[2]) { HD.sound('nope'); got.pose({ mouth: 'oh' }); HD.wobble(got); ctx.say('notq'); } }
      rest(); up(got, 1); HD.sound(q[4]); ctx.good(got.x, 420); if (q[1] === 'babies') brood(); await ctx.say(q[3]); rest(); HD.remove(a);
    }
    card('crown', 800, 330, PIC.crown); await ctx.say('h4'); up(e, 1); up(v, 1); HD.sound('fanfare'); await ctx.say('s1'); await HD.next();
    function brood() { for (var i = 0; i < 9; i++) (function (i) { var kid = HD.person({ id: 'queens-k' + i, kid: true, wear: 'dress', c: [C.pink, C.sky, C.yellow, C.green, C.purple][i % 5], hair: '#6b4226', do: i % 2 ? 'long' : 'short', skin: '#f6d3b8' }, { x: 1066 + i * 54, y: 740 - (i % 2) * 34, sc: .01, z: 18 - (i % 2) }); HD.wait(i * 90).then(function () { HD.sound('pop'); HD.move(kid, { sx: .42 + (i % 3) * .05, sy: .42 + (i % 3) * .05 }, 260, 'bounce'); }); })(i); }
  }

  var both = function () { P(poly([-420, -110], [420, -110], [420, 122], [-420, 122]), { f: '#ffffff', w: 9, flat: true }); P(ln([-150, 14], [150, 14]), { s: C.blue, w: 11 }); P(ln([118, -12], [154, 14], [118, 40]), { s: C.blue, w: 11 }); at(-330, 4, .5, function () { eBust({ pearls: 1, crown: 1 }); }); at(330, 4, .5, function () { vBust({ crown: 1 }); }); TX('1558', -205, -40, { size: 60, c: C.red }); TX('1837', 200, -40, { size: 60, c: C.blue }); };
  HD.place({
    slug: 'queens',
    L: {
      q: 'Two ladies in gold frames. Who can they be?', guess: 'Easy! It’s the same lady in fancy dress!',
      eliza: '1558. This is Elizabeth. She is twenty-five, and now she is queen!', mules: 'Two mules carry her through London. Tomorrow, she will be crowned!', abbey: 'This is Westminster Abbey. Put the crown on her head!', long: 'Long live Queen Elizabeth! She was queen for more than forty years.',
      fly: 'Now we’ll fly on to another queen. Press and hold on tight!', later: 'More than two hundred years later! It’s 1837, and six o’clock in the morning.', curtains: 'Open the curtains!', wake: 'Wake up, Victoria! Two men are here, with very big news.', eighteen: 'You are the new queen! And Victoria was only eighteen.', too: 'She was crowned in Westminster Abbey too, just like Elizabeth.',
      horse: 'Elizabeth has a letter to send. Rub the road to make the horse gallop!', phew: 'Phew! That was slow, hard work.', train: 'In Victoria’s time there were steam trains. Tap to blow the whistle!', faster: 'Whoosh! So much faster!', phone: 'When she was older, Victoria even tried a telephone. Tap it!', hello: 'Hello! No waiting at all.',
      dress: 'All mixed up! Drag each thing to the queen who wore it.', bothpearls: 'Pearls! Both queens wore those.', noruff: 'Not in Victoria’s time! That is Elizabeth’s.', plain: 'Too plain for Elizabeth! She liked to look grand.', ruff: 'That’s a ruff, a big stiff collar.', black: 'Victoria’s husband, Albert, died. She was so sad that she always wore black after that.', both: 'Two queens, and two very different looks!',
      paint: 'Elizabeth is having her picture painted. Rub to paint it!', grand: 'Hmm. She wants to look grander than that! Tap things to put in.', pearls: 'Pearls! They say: I am good and pure, like the Moon.', ships: 'Ships! They say: we beat the big Spanish fleet.', globe: 'A globe! It says: I am powerful.', wanted: 'So the painting shows what the queen wanted us to see.', camera: 'In Victoria’s time there were cameras too. Tap to take her photograph!', photo: 'Click! Photographs are clues too. But people could pose, and change them.',
      h1: 'Who had steam trains? Tap Elizabeth, or Victoria!', h2: 'Who wore this giant ruff?', h3: 'And who had nine children?', h4: 'And who became queen when she was young?', notq: 'Not her! Try the other queen.', s1: 'Both! They were both queen, and they both started young.', s3: 'Only Victoria! There were no trains in Elizabeth’s time.', s4: 'Victoria had nine children. Elizabeth had none.', s5: 'Only Elizabeth!',
      clue: 'Which of these could be real clues about our two queens?', c1: 'A painting of Elizabeth, with pearls and ships.', c2: 'A photograph of Elizabeth.', c2no: 'It can’t be! In her time, nobody had invented cameras.', c3: 'A photograph of Victoria.', c4: 'Victoria’s journal. She wrote about the day she became queen.',
      answer: 'They’re two real queens, Theo! They lived nearly three hundred years apart.', end: 'Elizabeth became queen in 1558, and Victoria in 1837. Well done!'
    },
    ask: { thing: A('ask', [-400, -240, 400, 240], function () { at(-196, 0, 1, function () { frame('#6e4a5e', function () { at(0, 6, .98, function () { eBust({ pearls: 1, crown: 1 }); }); }); }); at(196, 0, 1, function () { frame('#8fa9a0', function () { at(0, 6, .98, function () { vBust({ crown: 1 }); }); }); }); }), y: 400, q: 'q', guess: 'guess', guessPic: function () { P(cr([[-70, -10], [-66, -40], [-20, -34], [0, -22], [20, -34], [66, -40], [70, -10], [40, 22], [0, 2], [-40, 22], [-70, -10]]), { f: C.purple, w: 6 }); P(ell(-34, -10, 14, 10), { f: '#ffffff', w: 5, flat: true }); P(ell(34, -10, 14, 10), { f: '#ffffff', w: 5, flat: true }); P(ln([68, -10], [84, 56]), { s: C.gold, w: 9 }); [[-50, 48, C.red], [-14, 56, C.green], [24, 46, C.blue], [-60, -58, C.orange], [50, -60, C.pink]].forEach(function (d) { dot(d[0], d[1], 7, d[2]); }); } },
    steps: [crowned, wake, news, dress, portrait, same],
    clues: { say: 'clue', cards: [
      { label: 'A painting of Elizabeth', say: 'c1', real: true, pic: function () { at(0, 0, .64, function () { frame('#6e4a5e', function () { at(0, 6, .98, function () { eBust({ pearls: 1 }); }); }); }); } },
      { label: 'A photograph of Elizabeth', say: 'c2', real: false, why: 'c2no', pic: function () { at(-46, 0, .62, function () { HD.draw.photo(330, 430, function () { at(0, 2, .9, function () { eBust({ pearls: 1 }); }); }); }); at(108, 60, .75, function () { HD.draw.camera(1); }); } },
      { label: 'A photograph of Victoria', say: 'c3', real: true, pic: function () { at(0, 0, .64, function () { HD.draw.photo(330, 430, function () { at(0, 2, .9, function () { vBust({ grey: 1 }); }); }); }); } },
      { label: 'Victoria’s journal', say: 'c4', real: true, pic: function () { HD.draw.book(126, 170); P(cr([[70, 40], [100, -40], [146, -120], [120, -40], [70, 40]]), { f: '#ffffff', w: 6 }); crown(-62, -40, .6); } }
    ] },
    // The Big Timeline only holds the earlier date, so the later one appears here as the last line is read.
    stick: { say: 'answer', get end() { HD.pop(HD.add({ x: 800, y: 690, z: 45, art: A('both', [-440, -130, 440, 140], both) })); return 'end'; } }
  });
})();
