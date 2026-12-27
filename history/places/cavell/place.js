/* The secret helpers: Edith Cavell, 1915. Facts: channel/projects/history-world/research/facts/cavell.md
   What the child does: nurses three hurt soldiers from both sides, disguises a soldier, walks him through the dark city from lamp to lamp,
   strokes Jack the dog as Edith asked, and carves a word on a stone for her. The point: kindness to everybody, and courage. It ends quietly: no cheering. */
(function () {
  var S = HD.SKIN, KHAKI = '#7d8350', FIELD = '#8f979e';
  var NURSE = { id: 'cav-edith', wear: 'dress', c: '#5b7a99', hair: '#7a5a40', do: 'short', hat: 'cap', hatc: '#ffffff', scarf: C.white, apron: '#f7f3e8' };
  var OUT = Object.assign({}, NURSE, { id: 'cav-out', apron: null, cloak: C.navy, c: '#46566e', hat: 'bowler', hatc: C.navy });
  function man(id, c, o) { return Object.assign({ id: 'cav-' + id, wear: 'suit', c: c, legs: c, hair: C.brown, button: C.gold }, o); }
  function guard(i) { return man('guard' + i, FIELD, { hat: 'peak', hatc: FIELD, hair: C.straw, hold: i ? null : lantern }); }
  function lantern() { P(ln([0, 0], [0, 20]), { w: 5 }); P(poly([-17, 20], [17, 20], [21, 66], [-21, 66]), { f: '#ffe58a', w: 7 }); }
  var bedBack = HD.art('cav-bedb', [-190, -230, 190, 20], function () { P(ln([-160, 0], [-160, -200]), { s: C.iron, w: 14 }); P(bumpy(-60, -120, 86, 44, .06, 5), { f: '#ffffff', w: 7 }); });
  var bedFront = HD.art('cav-bedf', [-190, -150, 190, 20], function () { P(ln([160, 0], [160, -130]), { s: C.iron, w: 14 }); P(poly([-164, -66], [164, -66], [164, -34], [-164, -34]), { f: C.tin, s: C.iron, w: 8 }); P(cr([[-150, -48], [-152, -98], [-60, -112], [40, -108], [140, -104], [160, -80], [158, -40], [0, -32], [-150, -48]]), { f: '#ffffff', s: C.grey, w: 7 }); P(ln([-146, -76], [152, -72]), { s: C.sky, w: 12 }); });
  function waist(p) { var whole = p.art, cut = {}; p.art = function (a, t) { var w = whole(a, t); return cut[w.key] || (cut[w.key] = HD.art(w.key + '-top', [-190, -500, 190, -138], w.fn)); }; return p; }
  function bed(x, y, sc, look) { HD.add({ art: bedBack, x: x, y: y, z: 8, sx: sc }); var p = waist(HD.person(look, { x: x - 40 * sc, y: y + 82 * sc, sc: sc, z: 9, mouth: 'sad' })); HD.add({ art: bedFront, x: x, y: y, z: 10, sx: sc }); return p; }
  function soft(x, y) { HD.sound('ding'); HD.puff('star', x, y, { n: 4, spread: 60, push: 90, up: 70, fall: 60, life: 1100, size: .8 }); }

  // Jack: grey back, fawn legs, bushy tail
  var legs = [[0, 0, 0, 0], [16, -16, -14, 14]];
  function jackArt(i, sit) { return HD.art('cav-jack' + i + (sit ? 's' : ''), [-160, -190, 150, 16], function () {
    var fawn = '#cfa268';
    if (sit) { P(cr([[-84, -20], [-128, -30], [-140, -70], [-116, -86], [-104, -50], [-70, -32]]) + 'Z', { f: C.grey, w: 7 }); P(cr([[-84, 0], [-92, -60], [-34, -128], [36, -120], [52, -50], [44, 0]]) + 'Z', { f: C.grey, w: 8 }); P(ell(-46, -24, 38, 25), { f: C.grey, w: 6 }); [16, 44].forEach(function (x) { P(ln([x, -60], [x + 4, -8]), { s: C.ink, w: 28 }); P(ln([x, -60], [x + 4, -8]), { s: fawn, w: 18 }); }); }
    else { [[-66, 0], [54, 1]].forEach(function (b) { [0, 1].forEach(function (n) { var x = b[0] + n * 24, d = legs[i][b[1] * 2 + n]; P(ln([x, -56], [x + d, -7]), { s: C.ink, w: 25 }); P(ln([x, -56], [x + d, -7]), { s: fawn, w: 16 }); }); }); P(cr([[-88, -92], [-132, -112], [-148, -78], [-126, -52], [-96, -66]]) + 'Z', { f: C.grey, w: 7 }); P(bumpy(-6, -80, 90, 36, .06, 11), { f: C.grey, w: 8 }); P(cr([[-60, -56], [0, -48], [50, -56]]), { s: fawn, w: 11 }); }
    P(poly([42, -146], [40, -184], [66, -160]), { f: C.dkgrey, w: 6 }); P(poly([84, -160], [104, -182], [106, -140]), { f: C.dkgrey, w: 6 }); P(bumpy(74, -126, 41, 37, .05, 9), { f: C.grey, w: 8 }); P(ell(98, -112, 27, 19), { f: fawn, w: 6 }); dot(120, -118, 8); dot(68, -134, 5.5); dot(94, -136, 5.5); P(cr([[88, -100], [102, -96], [114, -104]]), { w: 4 }); P(ln([40, -96], [78, -86]), { s: C.red, w: 11 });
  }); }
  var JACK = [jackArt(0), jackArt(1)], SITS = jackArt(0, true);

  var BAG = HD.art('cav-bag', [-210, -230, 210, 200], function () { P(cr([[-70, -60], [-56, -170], [56, -170], [70, -60]]), { s: C.ink, w: 30 }); P(cr([[-70, -60], [-56, -170], [56, -170], [70, -60]]), { s: C.brown, w: 17 }); P(cr([[-150, -50], [-120, -92], [120, -92], [150, -50], [176, 130], [160, 166], [-160, 166], [-176, 130]]) + 'Z', { f: '#6f4a2c', s: C.ink, w: 12 }); P(cr([[-150, -40], [0, -26], [150, -40]]), { s: C.gold, w: 14 }); P(poly([-24, -52], [24, -52], [24, -4], [-24, -4]), { f: C.gold, w: 8 }); P(poly([-104, 40], [104, 40], [104, 128], [-104, 128]), { f: C.brown, w: 8 }); P(ln([-104, 62], [104, 62]), { s: C.timber, w: 7 }); });

  // ---- 1. Everybody who is hurt
  async function ward(ctx) {
    var k = ctx.scene({ key: 'ward', sky: '#e3ecd8', ground: C.floor, groundLine: C.brown, y: 640, maya: [95, 835, .7, 45], theo: [1500, 835, .7, 45], far: function () { [200, 600, 1000, 1400].forEach(function (x) { P(poly([x - 72, 110], [x + 72, 110], [x + 72, 430], [x - 72, 430]), { f: C.sky, s: '#ffffff', w: 15 }); P(ln([x, 110], [x, 430]), { s: '#ffffff', w: 9 }); P(ln([x - 72, 230], [x + 72, 230]), { s: '#ffffff', w: 9 }); }); } });
    var a = bed(400, 730, .9, { id: 'cav-pa', c: KHAKI, hair: '#7a3a1a' }), b = bed(810, 730, .9, { id: 'cav-pb', c: FIELD, hair: C.straw, skin: S[1] }), c = bed(1220, 730, .9, { id: 'cav-pc', c: FIELD, hair: C.ink, do: 'curly' }), ed = HD.person(NURSE, { x: 640, y: 760, sc: .88, z: 14 });
    a.pose({ rh: [112, -262] }); var bg = HD.add({ x: 235, y: 850, z: 43, sx: .5, art: BAG }); await ctx.say('edith'); await ctx.say('war'); ctx.say('bag'); await HD.tap(bg, 'Open the nurse’s bag'); HD.sound('clunk'); HD.wobble(bg); ctx.say('wrap');
    var wrap = 0, arm = HD.add({ x: a.x + 101, y: a.y - 236, z: 13, paint: function (g) { g.lineCap = 'round'; for (var i = 0; i < Math.ceil(wrap * 5); i++) { [[C.ink, 17], ['#ffffff', 11]].forEach(function (s) { g.strokeStyle = s[0]; g.lineWidth = s[1]; g.beginPath(); g.moveTo(-34 + i * 11, -19); g.lineTo(-28 + i * 11, 17); g.stroke(); }); } } });
    var roll = HD.add({ x: a.x + 160, y: a.y - 240, z: 42, art: HD.art('cav-roll', [-50, -44, 60, 50], function () { P(ell(0, 0, 32), { f: '#ffffff', w: 7 }); P(ell(0, 0, 13), { w: 5 }); }) });
    await HD.rub({ x: a.x + 5, y: a.y - 332, w: 190, h: 190, need: 1500, ring: true, label: 'Wrap the bandage round his arm', onMove: function (u) { wrap = u; roll.x = a.x + 100 + Math.cos(u * 26) * 62; roll.y = a.y - 238 + Math.sin(u * 26) * 48; if (Math.random() < .2) HD.sound('paper'); } });
    HD.remove(roll); a.pose({ mouth: 'smile' }); soft(a.x, 480); ed.walk(1015, 900);
    var cup = HD.add({ x: 610, y: 815, z: 42, ringR: 74, art: HD.art('cav-cup', [-60, -60, 66, 56], function () { P(cr([[30, -20], [58, -10], [30, 18]]), { w: 9 }); P(poly([-32, -34], [32, -34], [26, 38], [-26, 38]), { f: '#ffffff', w: 7 }); P(ell(0, -34, 32, 9), { f: C.sky, w: 5 }); P(ln([-26, -4], [27, -4]), { s: C.blue, w: 6 }); }) }); HD.pop(cup);
    ctx.say('other'); await HD.drag({ items: [cup], labels: ['A cup of water'], targets: [b], targetLabels: ['The soldier in the middle bed'], at: function () { return [b.x + 64, b.y - 250]; }, onDrop: function () { cup.z = 12; b.pose({ rh: [64, -250], mouth: 'smile' }); soft(b.x, 480); return HD.wait(350); } });
    ctx.say('hand'); ed.walk(1015, 200); ed.pose({ rh: [104, -230] }); c.pose({ lh: [-104, -250], mouth: 'oh' });
    await HD.hold({ actor: c, ms: 2200, ring: true, label: 'Hold his hand', onHold: function (u) { if (u > .5) c.pose({ mouth: 'smile' }); } });
    soft(c.x, 480); [a, b, c].forEach(function (p) { p.pose({ mouth: 'smile' }); }); await ctx.say('all'); await HD.next();
  }

  // ---- 2. A coat and a cap
  async function disguise(ctx) {
    var k = ctx.scene({ key: 'cellar', sky: '#c9b79a', ground: '#8f7355', groundLine: C.timber, y: 680, maya: [130, 850, .74, 45], theo: [1430, 850, .74, 45], far: function () { P(poly([90, 160], [270, 160], [270, 380], [90, 380]), { f: C.night, s: C.timber, w: 12 }); P(ell(200, 230, 24), { f: '#fdf3b4', s: C.gold, w: 4 }); P(ln([180, 160], [180, 380]), { s: C.timber, w: 8 }); P(poly([1330, 680], [1330, 270], [1520, 270], [1520, 680]), { f: C.brown, s: C.timber, w: 11 }); dot(1360, 480, 11, C.gold); } });
    HD.person(NURSE, { x: 420, y: 800, sc: .95, z: 14 }); var base = man('sol', KHAKI, { hair: '#7a3a1a' }), sol = HD.person(base, { x: 720, y: 800, sc: .95, z: 20 }), on = {};
    HD.add({ x: 1080, y: 690, z: 12, art: HD.art('cav-shelf', [-210, -430, 210, 14], function () { [-185, 185].forEach(function (x) { P(ln([x, 0], [x, -400]), { s: C.timber, w: 15 }); }); [-20, -215].forEach(function (y) { P(ln([-195, y], [195, y]), { s: C.brown, w: 19 }); }); }) });
    var B = [-80, -80, 80, 80], coat = HD.art('cav-coat', B, function () { P(cr([[-24, -60], [-66, -34], [-60, 26], [-42, 26], [-36, -10], [-42, 66], [42, 66], [36, -10], [42, 26], [60, 26], [66, -34], [24, -60]]) + 'Z', { f: C.brown, w: 7 }); P(ln([0, -46], [0, 62]), { w: 5 }); [-14, 12, 38].forEach(function (y) { dot(9, y, 5, C.straw); }); }), cap = HD.art('cav-cap', B, function () { P(cr([[-50, 14], [-44, -18], [4, -30], [48, -8], [54, 14]]) + 'Z', { f: C.slate, w: 7 }); P(ln([6, 18], [70, 20]), { w: 11 }); }), army = HD.art('cav-army', B, function () { P(poly([-48, 14], [-56, -26], [56, -26], [48, 14]), { f: KHAKI, w: 7 }); P(cr([[-40, 18], [0, 32], [44, 18]]), { s: C.ink, w: 13 }); dot(0, -6, 9, C.gold); }), bugle = HD.art('cav-bugle', B, function () { P(ell(-4, 4, 32, 18), { s: C.ink, w: 17 }); P(ell(-4, 4, 32, 18), { s: C.gold, w: 9 }); P(ln([-62, -14], [20, -14]), { s: C.gold, w: 9 }); P(poly([18, -20], [66, -46], [66, 18], [18, -6]), { f: C.gold, w: 6 }); });
    var its = [[army, 990, 420], [coat, 1170, 405], [bugle, 990, 605], [cap, 1170, 610]].map(function (q, i) { return HD.add({ art: q[0], x: q[1], y: q[2], z: 30, i: i, ringR: 80, sx: 1.1 }); }), here = HD.add({ x: 620, y: 420, w: 200, h: 390, z: 1 });
    await ctx.say('danger'); ctx.say('dress');
    await new Promise(function (ok) { HD.drag({ items: its, labels: ['An army cap', 'An old brown coat', 'An army bugle', 'A flat cap'], targets: [here], targetLabels: ['The soldier'], accept: function (it) { return it.i % 2 === 1; }, at: function (it) { return [720, it.i === 1 ? 590 : 440]; },
      onMiss: function (it) { if (it.i === 0) sol.wear({ hat: 'peak', hatc: KHAKI }); else HD.sound('fanfare'); sol.pose({ mouth: 'oh' }); ctx.say('spot'); HD.wait(1300).then(function () { if (it.i === 0) sol.wear(on.cap ? { hat: 'flat', hatc: C.slate } : { hat: null }); sol.pose({ mouth: 'smile' }); }); },
      onDrop: function (it) { HD.remove(it); HD.sound('paper'); if (it.i === 1) { on.coat = 1; sol.wear({ wear: 'coat', c: C.brown, legs: C.dkgrey, button: C.straw }); } else { on.cap = 1; sol.wear({ hat: 'flat', hatc: C.slate }); } sol.pose({ mouth: 'grin' }); HD.jump(sol, 16); if (on.coat && on.cap) HD.wait(300).then(ok); } }); });
    HD.hint(null); its.forEach(function (i) { if (i.on) HD.remove(i); }); HD.remove(here); soft(720, 420); k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); await ctx.say('ready'); await HD.next();
  }

  // ---- 3. By night, from lamp to lamp
  var CIV = man('civ', C.brown, { wear: 'coat', legs: C.dkgrey, button: C.straw, hair: '#7a3a1a', hat: 'flat', hatc: C.slate });
  function party(x, y) {
    var ed = HD.person(OUT, { x: x, y: y, sc: .8, z: 30 }), jack = HD.add({ x: x + 175, y: y + 8, z: 32, sx: .82, step: 0, art: function (a) { return JACK[a.step % 2]; } }), sol = HD.person(CIV, { x: x - 150, y: y, sc: .8, z: 29 }), m = HD.maya({ x: x - 270, y: y + 25, sc: .66, z: 33 }), t = HD.theo({ x: x - 370, y: y + 25, sc: .66, z: 33 });
    ed.pose({ rh: [92, -190] }); HD.add({ z: 31, x: 0, y: 0, paint: function (g) { var dir = jack.sx > 0 ? 1 : -1; g.globalAlpha = Math.min(ed.alpha, jack.alpha); g.strokeStyle = C.red; g.lineWidth = 6; g.lineCap = 'round'; var ax = ed.x + 92 * ed.sx, ay = ed.y - 190 * ed.sy, bx = jack.x + 52 * jack.sx, by = jack.y - 94 * jack.sy; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + 34, bx, by); g.stroke(); } });
    var all = [ed, jack, sol, m, t], P0 = { ed: ed, jack: jack, sol: sol, m: m, t: t, all: all };
    P0.go = function (d, ms) { ms = ms || Math.abs(d) * 2.6; var on = true, c = 0; HD.every(function (dt) { if (!on) return true; c += dt; jack.step = Math.floor(c / 150); }); var js = Math.abs(jack.sx); jack.sx = d < 0 ? -js : js; return Promise.all([ed, sol, m, t].map(function (p) { return p.walk(p.x + d, ms); }).concat(HD.move(jack, { x: jack.x + d }, ms, 'line'))).then(function () { on = false; jack.step = 0; jack.sx = js; [ed, sol, m, t].forEach(function (p) { p.face(1); }); }); };
    P0.dim = function (v) { all.forEach(function (a) { HD.move(a, { alpha: v }, 350); }); }; return P0;
  }
  var lampPost = HD.art('cav-lamp', [-190, -640, 190, 14], function () { P(ell(0, -470, 150), { f: 'rgba(255,214,110,.20)', w: 0 }); P(ell(0, -470, 95), { f: 'rgba(255,214,110,.28)', w: 0 }); P(ln([0, 0], [0, -400]), { s: C.ink, w: 17 }); P(poly([-26, 0], [26, 0], [16, -40], [-16, -40]), { f: C.ink, w: 5 }); P(poly([-24, -404], [24, -404], [36, -490], [-36, -490]), { f: '#ffe58a', w: 8 }); P(poly([-44, -490], [0, -534], [44, -490]), { f: C.ink, w: 6 }); });
  async function street(ctx) {
    ctx.scene({ key: 'street', world: 2500, sky: '#39477a', ground: '#565a70', groundLine: C.ink, y: 640, far: function () {
      [[90, 60], [420, 100], [980, 50], [1500, 96], [1900, 40], [2280, 90], [-300, 80]].forEach(function (s) { dot(s[0], s[1], 5, '#ffffff'); }); P(ell(700, 84, 40), { f: '#fdf3b4', s: C.gold, w: 5 });
      for (var i = 0; i < 9; i++) { var x = -560 + i * 230, h = 380 + (i * 67) % 110; if (x > 1290) break; P(poly([x, 640], [x, 640 - h], [x + 40, 600 - h], [x + 40, 570 - h], [x + 180, 570 - h], [x + 180, 600 - h], [x + 222, 640 - h], [x + 222, 640]), { f: ['#6b6278', '#5d6a80', '#75655f'][i % 3], s: C.ink, w: 8 }); for (var r = 0; r < 2; r++) [60, 150].forEach(function (q, n) { P(poly([x + q - 22, 670 - h + r * 120], [x + q + 22, 670 - h + r * 120], [x + q + 22, 750 - h + r * 120], [x + q - 22, 750 - h + r * 120]), { f: (i + r + n) % 4 === 1 ? '#ffdf80' : '#2c3557', w: 6 }); }); P(poly([x + 84, 640], [x + 84, 540], [x + 134, 540], [x + 134, 640]), { f: '#3b2d2a', w: 6 }); }
      // the two ways: a quiet lane, and a bright busy square
      P(poly([1500, 640], [1500, 150], [2700, 150], [2700, 640]), { f: '#6b6278', s: C.ink, w: 9 });
      P(cr([[1560, 640], [1560, 400], [1660, 290], [1760, 400], [1760, 640]]), { f: '#1f2747', w: 11 }); [[1620, 390], [1700, 420], [1660, 350]].forEach(function (s) { dot(s[0], s[1], 5, '#ffffff'); }); P(poly([1590, 640], [1650, 470], [1680, 470], [1735, 640]), { f: '#565a70', w: 6 });
      P(cr([[1920, 640], [1920, 340], [2090, 220], [2260, 340], [2260, 640]]), { f: '#ffd76e', w: 11 }); P(poly([1930, 640], [2040, 500], [2140, 500], [2250, 640]), { f: '#d8b36a', w: 6 });
    }, more: function () { for (var i = 0; i < 60; i++) P(ell(-600 + i * 57, 690 + (i * 53) % 200, 24, 9), { s: '#6d7188', w: 4 }); } });
    var lamps = [840, 1400].map(function (x) { return HD.add({ art: lampPost, x: x, y: 690, z: 12, ringR: 90, tapBox: [-70, -560, 70, -370] }); }); HD.add({ art: lampPost, x: 270, y: 690, z: 12 });
    [2030, 2160].forEach(function (x, i) { HD.person(guard(i), { x: x, y: 650, sc: .62, z: 9 }).face(i ? -1 : 1); });
    var p = party(470, 830); ctx.say('walk');
    await HD.tap(lamps[0], 'Walk to the next lamp'); HD.move(HD.cam, { x: 260 }, 1150, 'line'); await p.go(440); HD.sound('step');
    // a patrol goes by: wait, quite still, in the dark
    ctx.say('shh'); var g1 = [0, 1].map(function (i) { var g = HD.person(guard(i), { x: 1980 + i * 140, y: 700, sc: .72, z: 20 }); g.face(-1); return g; }), was = 0; p.dim(.5);
    var hush = HD.add({ x: 560, y: 470, w: 620, h: 380, z: 1, ringR: 190 });
    await HD.hold({ actor: hush, ms: 2800, ring: true, label: 'Stand quite still', onHold: function (u) { g1.forEach(function (g, i) { g.x = 1980 + i * 140 - u * 2150; }); if (u - was > .035) { was = u; g1.forEach(function (g) { g.step = (g.step + 1) % 4; }); HD.sound('step'); } } });
    HD.remove(g1.concat(hush)); p.dim(1); await HD.wait(250);
    await HD.tap(lamps[1], 'Walk to the next lamp'); HD.move(HD.cam, { x: 800 }, 1300, 'line'); await p.go(470);
    ctx.say('which'); var lane = HD.add({ x: 1570, y: 330, w: 180, h: 300, z: 1, ringR: 120 }), square = HD.add({ x: 1950, y: 300, w: 280, h: 330, z: 1, ringR: 150 }), pick = null;
    while (pick !== lane) { pick = await HD.tap([lane, square], ['The dark, quiet lane', 'The bright square'], { right: lane }); if (pick === square) { ctx.say('busy'); await p.go(150, 500); p.m.pose({ mouth: 'oh' }); p.t.pose({ mouth: 'oh' }); await HD.wait(500); await p.go(-150, 500); } }
    await p.go(230, 700); await Promise.all(p.all.map(function (a, i) { return HD.move(a, { x: 1665, y: 660, sx: a.sx * .45, sy: a.sy * .45, alpha: 0 }, 700 + i * 130, 'in'); }));
    // the edge of the city, at dawn
    ctx.scene({ key: 'dawn', sky: '#f7cfa6', ground: '#8dbb6e', y: 600, far: function () { P(ell(1190, 560, 95), { f: '#ffd98a', s: C.orange, w: 6 }); P(cr([[-700, 600], [-100, 540], [500, 580], [1000, 530], [1600, 570], [2300, 540], [2300, 620], [-700, 620]]) + 'Z', { f: '#a9c98a', s: C.dkgreen, w: 6 }); P(poly([1380, 560], [1404, 400], [1456, 400], [1480, 560]), { f: '#f4e6c8', w: 7 }); P(poly([1396, 402], [1430, 366], [1464, 402]), { f: C.brick, w: 6 }); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { P(ln([1430, 400], [1430 + q[0] * 74, 400 + q[1] * 74]), { s: C.timber, w: 12 }); }); }, more: function () { P(cr([[-720, 900], [200, 800], [800, 790], [1200, 700], [1410, 604], [1460, 604], [1330, 740], [1000, 870], [300, 940], [-720, 1100]]) + 'Z', { f: C.straw, s: C.bronze, w: 7 }); } });
    p = party(560, 800); p.sol.x = 860; p.sol.ringR = 130; p.jack.x = 700; p.sol.face(1); ctx.say('bye');
    await HD.tap(p.sol, 'Send the soldier on his way'); p.sol.face(-1).pose({ rh: [96, -400], mouth: 'grin' }); [p.ed, p.m, p.t].forEach(function (a) { a.pose({ lh: a === p.ed ? [-90, -390] : [-78, -330] }); }); await HD.wait(800); p.sol.pose({ rh: null });
    p.sol.walk(1430, 2600, 610); HD.move(p.sol, { sy: .2 }, 2600, 'line'); var sx0 = Math.abs(p.sol.sx), n = 0; HD.every(function (dt) { n = Math.min(1, n + dt / 2600); p.sol.sx = sx0 + (.2 - sx0) * n; if (n >= 1) p.sol.alpha = 0; return n >= 1; });
    await ctx.say('away'); [p.ed, p.m, p.t].forEach(function (a) { a.pose({ lh: null }); }); await HD.next();
  }

  // ---- 4. Remembering
  async function remember(ctx) {
    var k = ctx.scene({ key: 'home', sky: '#c9cfd8', ground: '#a98a6c', groundLine: C.timber, y: 660, maya: [420, 840, .85], theo: [1330, 840, .85], far: function () { P(poly([620, 110], [980, 110], [980, 470], [620, 470]), { f: '#8fa6c4', s: '#ffffff', w: 17 }); P(ln([800, 110], [800, 470]), { s: '#ffffff', w: 10 }); P(ln([620, 280], [980, 280]), { s: '#ffffff', w: 10 }); P(ln([590, 488], [1010, 488]), { s: '#ffffff', w: 21 }); }, more: function () { P(ell(800, 800, 270, 52), { f: '#8a5a62', s: '#6d434b', w: 7 }); } });
    k.maya.pose({ mouth: 'sad' }); k.theo.pose({ mouth: 'sad' });
    HD.add({ x: 1130, y: 480, z: 5, art: HD.art('cav-hook', [-90, -230, 90, 190], function () { P(ln([-70, -200], [70, -200]), { s: C.timber, w: 17 }); P(ln([0, -200], [0, -170]), { s: C.gold, w: 9 }); P(cr([[-22, -166], [-66, 130], [0, 148], [66, 130], [22, -166]]) + 'Z', { f: C.navy, w: 8 }); P(cr([[-20, -160], [0, -140], [20, -160]]), { s: '#ffffff', w: 9 }); }) });
    var jack = HD.add({ x: 790, y: 800, z: 25, sx: 1.35, art: SITS, ringR: 150 }), wag = 0; jack.idle = function (a, t) { a.rot = wag && !HD.calm ? Math.sin(t / 90) * .02 * wag : 0; };
    await ctx.say('died'); ctx.say('jack');
    await HD.rub({ actor: jack, need: 1900, ring: true, label: 'Stroke Jack', onMove: function (u) { wag = u; if (u > .5) { k.maya.pose({ mouth: 'smile' }); k.theo.pose({ mouth: 'smile' }); } } }); await HD.wait(900);
    // a stone to remember her by
    k = ctx.scene({ key: 'stone', sky: '#cfe6ee', ground: '#a9cf86', y: 620, maya: [230, 840, .8], theo: [1310, 840, .8], far: function () { [[-120, 1.5], [170, 1.25], [1430, 1.4], [1720, 1.5]].forEach(function (t) { at(t[0], 626, t[1], function () { HD.pics.tree.fn(); }); }); } });
    var stone = HD.add({ x: 770, y: 790, z: 12, art: HD.art('cav-stone', [-310, -590, 310, 30], function () { P(cr([[-230, 0], [-230, -400], [-170, -530], [0, -570], [170, -530], [230, -400], [230, 0]]) + 'Z', { f: C.stone, s: C.dkgrey, w: 11 }); P(poly([-280, 14], [-270, -44], [270, -44], [280, 14]), { f: C.stone, s: C.dkgrey, w: 10 }); TX('EDITH', 0, -400, { size: 92, c: C.dkgrey }); TX('CAVELL', 0, -306, { size: 92, c: C.dkgrey }); P(ln([-120, -270], [120, -270]), { s: C.dkgrey, w: 6 }); }) });
    await ctx.say('hate'); ctx.say('carve');
    var W = [['KIND', 'kind', function () { P(cr([[0, 30], [-44, -8], [-26, -40], [0, -18], [26, -40], [44, -8], [0, 30]]), { f: C.pink, w: 6 }); }], ['BRAVE', 'brave', function () { P(cr([[-34, -36], [0, -44], [34, -36], [30, 8], [0, 36], [-30, 8]]) + 'Z', { f: C.gold, w: 6 }); }], ['CARING', 'caring', function () { P(cr([[-46, 4], [-20, 32], [20, 32], [46, 4]]), { s: C.ink, w: 22 }); P(cr([[-46, 4], [-20, 32], [20, 32], [46, 4]]), { s: S[2], w: 13 }); P(tear(0, 12, 17, 46), { f: C.green, s: C.dkgreen, w: 5 }); }]];
    var cards = W.map(function (w, i) { return HD.add({ x: 500 + i * 270, y: 670, z: 30, ringR: 118, w: 0, word: w, art: HD.art('cav-word' + i, [-125, -110, 125, 110], function () { HD.draw.paperCard(220, 190); at(0, -30, 1, w[2]); TX(w[0], 0, 74, { size: 50 }); }) }); }); cards.forEach(function (c) { HD.pop(c, 260); });
    var c = await HD.tap(cards, W.map(function (w) { return w[0]; })); HD.remove(cards); ctx.say(c.word[1]); var cut = 0;
    var ink = HD.add({ x: 770, y: 660, z: 13, paint: function (g) { g.save(); g.beginPath(); g.rect(-215, -110, 430 * cut, 150); g.clip(); g.font = '400 104px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(c.word[0], 3, 4); g.fillStyle = '#4a4e55'; g.fillText(c.word[0], 0, 0); g.restore(); } });
    var chisel = HD.add({ x: 555, y: 620, z: 40, rot: .5, art: HD.art('cav-chisel', [-30, -130, 30, 14], function () { P(poly([-10, -60], [10, -60], [13, 4], [-13, 4]), { f: C.tin, w: 6 }); P(poly([-15, -118], [15, -118], [13, -58], [-13, -58]), { f: C.brown, w: 6 }); }) });
    await HD.rub({ x: 540, y: 545, w: 460, h: 160, need: 2200, label: 'Carve the word', onMove: function (u) { cut = u; chisel.x = 555 + 430 * u; chisel.y = 620 + Math.sin(u * 40) * 16; if (Math.random() < .3) { HD.sound('tick'); HD.puff('dust', chisel.x, 640, { n: 1, up: 30, fall: 420, size: .4, life: 600 }); } } });
    cut = 1; HD.remove(chisel);
    for (var i = 0; i < 7; i++) { HD.pop(HD.add({ x: 450 + i * 108, y: 836 + (i % 2) * 18, z: 20, sx: .9, art: HD.art('cav-fl' + i % 3, [-40, -96, 40, 12], function () { P(ln([0, 0], [0, -52]), { s: C.dkgreen, w: 7 }); P(cr([[0, -14], [-22, -30], [-4, -30]]), { f: C.green, s: C.dkgreen, w: 5 }); for (var q = 0; q < 5; q++) P(ell(Math.cos(q * 1.257) * 14, -60 + Math.sin(q * 1.257) * 14, 10), { f: ['#ffffff', C.pink, C.yellow][i % 3], w: 5 }); dot(0, -60, 7, C.gold); }) }), 300); await HD.wait(130); }
    await HD.wait(500); await HD.next();
  }

  var picnic = function () { P(cr([[-52, -18], [0, -74], [52, -18]]), { s: C.timber, w: 9 }); P(poly([-66, -14], [66, -14], [54, 54], [-54, 54]), { f: C.straw, s: C.brown, w: 7 }); P(poly([-66, -16], [20, -16], [-22, 26]), { f: C.red, w: 5 }); P(poly([14, -14], [40, -46], [62, -14]), { f: '#ffffff', w: 6 }); P(ln([24, -18], [54, -20]), { s: C.green, w: 7 }); };
  HD.place({
    slug: 'cavell',
    L: {
      q: 'This old bag feels heavy! What could be inside it?', guess: 'It’s a picnic! I bet it’s full of sandwiches!',
      edith: 'This is Edith Cavell. She runs a school for nurses in Brussels, a city in Belgium.', war: 'A war has begun. The German army has taken over the city.', bag: 'This soldier’s arm hurts. Open Edith’s bag!', wrap: 'A bandage! Wrap his arm up gently.', other: 'This is a German soldier. He is hurt too. Can you give him some water?', hand: 'He is frightened, and a long way from home. Hold his hand.', all: 'Edith helped everybody who was hurt, whichever side they were on.',
      danger: 'British and French soldiers were in danger. Edith and her friends hid them.', dress: 'Now he must get away in secret. What can he wear, so nobody knows he’s a soldier?', spot: 'Oh! Now everybody can tell he’s a soldier.', ready: 'He looks just like anybody else! Now we wait for the night.',
      walk: 'Edith had a dog called Jack. Let’s take a quiet walk. Go to the next lamp.', shh: 'Shh! Guards! Press and hold, and stand quite still.', which: 'Which way now? Find the safest one.', busy: 'There are guards in there! Let’s try the quiet way.', bye: 'A guide is waiting, to take him on from here. Say goodbye to him!', away: 'Edith and her friends helped about two hundred soldiers to get away.',
      died: 'The army found out. Edith was put in prison, and then she was killed. It was very sad.', jack: 'She wrote a letter, asking her nurses to look after Jack. Can you stroke him?', hate: 'The night before she died, Edith said she must not hate anyone.', carve: 'People made memorials to her. Let’s make our own stone. Choose a word to carve.', kind: 'Kind.', brave: 'Brave.', caring: 'Caring.',
      clue: 'How do we know about Edith? Which of these could be real clues?', c1: 'A photograph of Edith with her two dogs.', c2: 'A sticking plaster with dinosaurs on it.', c2no: 'It can’t be! Nurses used long cotton bandages in 1915.', c3: 'Letters that Edith wrote in prison.', c4: 'Her memorial in London, with her own words on it.',
      answer: 'It wasn’t a picnic, Theo. It’s a nurse’s bag, for helping people who are hurt.', end: 'Edith Cavell was brave, and she was kind to everybody. We remember her.'
    },
    ask: { thing: BAG, y: 430, q: 'q', guess: 'guess', guessPic: picnic },
    steps: [ward, disguise, street, remember],
    clues: { say: 'clue', cards: [
      { label: 'A photograph', say: 'c1', real: true, pic: function () { HD.draw.photo(300, 250, function () { at(0, 86, .47, function () { HD.figure({ wear: 'dress', c: '#77736a', skin: '#d8d2c2', hair: '#55514a', hat: 'cap', hatc: '#f3efe2', apron: '#efeada' }, {}); }); at(74, 88, .5, function () { SITS.fn(); }); at(-74, 88, -.5, function () { SITS.fn(); }); }); } },
      { label: 'A dinosaur plaster', say: 'c2', real: false, why: 'c2no', pic: function () { turn(-18, 0, 0, function () { P(cr([[-136, 0], [-128, -42], [-90, -48], [90, -48], [128, -42], [136, 0], [128, 42], [90, 48], [-90, 48], [-128, 42]]) + 'Z', { f: C.pink, w: 9 }); P(poly([-44, -44], [44, -44], [44, 44], [-44, 44]), { f: '#ffffff', w: 5, flat: true }); [-90, 90].forEach(function (x) { P(bumpy(x, 6, 24, 15, .06, 5), { f: C.green, w: 5 }); P(ln([x + 14, -2], [x + 26, -22]), { s: C.dkgreen, w: 9 }); P(ln([x - 20, 8], [x - 34, 18]), { s: C.dkgreen, w: 7 }); [-10, 8].forEach(function (d) { P(ln([x + d, 16], [x + d, 28]), { s: C.dkgreen, w: 7 }); }); }); }); } },
      { label: 'Letters', say: 'c3', real: true, pic: function () { turn(-8, 0, 0, function () { P(poly([-110, -100], [70, -100], [70, 100], [-110, 100]), { f: '#fbf0d0', s: C.brown, w: 7, flat: true }); for (var i = 0; i < 6; i++) P(cr([[-88, -66 + i * 28], [-50, -74 + i * 28], [-10, -62 + i * 28], [46, -70 + i * 28]]), { s: C.night, w: 5 }); }); turn(10, 60, 40, function () { P(poly([10, 6], [150, 6], [150, 96], [10, 96]), { f: '#f1e2bb', s: C.brown, w: 7 }); P(ln([10, 6], [80, 56], [150, 6]), { s: C.brown, w: 6 }); }); } },
      { label: 'A memorial', say: 'c4', real: true, pic: function () { P(poly([-70, 120], [-60, -90], [60, -90], [70, 120]), { f: C.stone, w: 8 }); P(poly([-84, -90], [84, -90], [84, -116], [-84, -116]), { f: C.stone, w: 7 }); at(0, 112, .4, function () { HD.figure({ wear: 'dress', c: '#f2efe6', skin: '#f2efe6', hair: '#cfcabb', hat: 'cap', hatc: '#ffffff', cloak: '#dcd6c6', sleeve: '#f2efe6' }, {}); }); } }
    ] },
    stick: { say: 'answer', end: 'end', quiet: true }
  });
})();
