/* Roman Colchester and Boudica, AD 60. Facts: channel/projects/history-world/research/facts/roman-colchester.md
   What the child does: puts the temple together (columns first, or the roof falls), hears both sides, hides a family's gold, keeps a quiet moment for the burned town,
   builds a wall with a gate where the road is, races a chariot, then digs down through time and finds the burnt layer and the gold.
   The point: there were two sides, and what happened is still there, in layers, under the ground. */
(function () {
  var A = function (k, b, f, o) { return HD.art('roman-town-' + k, b, f, o); }, CLAY = '#e6c9a0', TILE = '#c9592f', S = HD.SKIN;
  // ---- drawing
  function rhouse(x, y, w, o) { // low house of timber and clay, thatched or tiled
    o = o || {}; var h = w * .5; P(poly([x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]), { f: o.wall || '#f3dfb8', s: C.timber, w: 7 }); P(ln([x - w / 2 + 4, y - 14], [x + w / 2 - 4, y - 14]), { s: '#b5533a', w: 18 });
    P(poly([x - w * .13, y], [x - w * .13, y - h * .68], [x + w * .13, y - h * .68], [x + w * .13, y]), { f: C.brown, s: C.timber, w: 6 }); [-.33, .33].forEach(function (k) { P(poly([x + k * w - 10, y - h * .72], [x + k * w + 10, y - h * .72], [x + k * w + 10, y - h * .45], [x + k * w - 10, y - h * .45]), { f: '#4a3a30', s: C.timber, w: 5 }); });
    P(poly([x - w * .62, y - h + 6], [x - w * .42, y - h - w * .34], [x + w * .42, y - h - w * .34], [x + w * .62, y - h + 6]), { f: o.thatch ? C.straw : TILE, s: o.thatch ? C.bronze : '#7a3018', w: 8 });
    if (!o.thatch) for (var i = -3; i < 4; i++) P(ln([x + i * w * .13, y - h - w * .3], [x + i * w * .16, y - h - 2]), { s: '#8e3a20', w: 4 });
  }
  function column(h) { P(poly([-19, -14], [-16, -h + 20], [16, -h + 20], [19, -14]), { f: '#ffffff', w: 7 }); [-6, 6].forEach(function (x) { P(ln([x, -22], [x, -h + 26]), { s: C.tin, w: 4 }); }); P(poly([-30, 0], [-30, -15], [30, -15], [30, 0]), { f: C.stone, w: 6 }); P(poly([-32, -h], [-32, -h + 19], [32, -h + 19], [32, -h]), { f: C.gold, w: 6 }); }
  function roof(o) { P(poly([-316, 0], [-316, -34], [316, -34], [316, 0]), { f: '#ffffff', w: 8 }); P(poly([-330, -36], [0, -152], [330, -36]), { f: TILE, w: 9 }); P(poly([-210, -46], [0, -122], [210, -46]), { f: '#ffffff', w: 6 }); P(ell(0, -72, 24, 22), { f: C.gold, s: '#9c7a10', w: 6 }); for (var i = 0; i < 9; i++) dot(-264 + i * 66, -17, 8, i % 2 ? C.blue : C.red); }
  function flames(x, y, s) { at(x, y, s, function () { P(tear(0, 0, 50, 150), { f: C.red, s: C.red, w: 5 }); P(tear(0, 0, 32, 100), { f: C.orange, s: C.orange, w: 5 }); P(tear(0, 0, 16, 55), { f: C.yellow, s: C.yellow, w: 4 }); }); }
  function gold(k) {
    if (k === 0) { P(ell(0, 14, 36, 32), { s: '#9c7a10', w: 21 }); P(ell(0, 14, 36, 32), { s: C.gold, w: 13 }); P(poly([-15, -20], [0, -40], [15, -20], [0, -8]), { f: C.green, s: C.dkgreen, w: 5 }); }
    if (k === 1) { P(cr([[-14, -36], [-46, -18], [-46, 22], [0, 40], [46, 22], [46, -18], [14, -36]]), { s: '#9c7a10', w: 27 }); P(cr([[-14, -36], [-46, -18], [-46, 22], [0, 40], [46, 22], [46, -18], [14, -36]]), { s: C.gold, w: 18 }); }
    if (k === 2) [-26, 26].forEach(function (x) { P(cr([[x, -10], [x - 13, -28], [x, -42], [x + 12, -28]]), { s: '#9c7a10', w: 7 }); P(tear(x, 36, 17, 44), { f: C.gold, s: '#9c7a10', w: 6 }); dot(x, 20, 7, C.white); });
  }
  function figs(burnt) { [[-34, 0], [0, 6], [34, 0], [-16, -18], [17, -18]].forEach(function (p, i) { P(i % 2 ? ell(p[0], p[1], 21, 13) : tear(p[0], p[1] + 16, 15, 38), { f: burnt ? '#2f2a28' : i % 2 ? '#a5622c' : '#7a4a8a', s: C.ink, w: 5 }); }); }
  function horse(x, y, k, c) {
    var L = k ? [[-46, -74], [-26, -20], [34, 74], [44, 18]] : [[-40, -20], [-34, -66], [38, 30], [36, 78]];
    L.forEach(function (l) { P(ln([x + l[0], y - 62], [x + l[1], y - 4]), { s: C.ink, w: 17 }); P(ln([x + l[0], y - 62], [x + l[1], y - 4]), { s: c, w: 10 }); });
    P(cr([[x - 56, y - 88], [x - 84, y - 84], [x - 98, y - 58]]), { s: C.ink, w: 11 }); P(ell(x, y - 78, 60, 27), { f: c, w: 6 });
    P(cr([[x + 30, y - 88], [x + 58, y - 138], [x + 76, y - 148], [x + 112, y - 122], [x + 106, y - 106], [x + 78, y - 110], [x + 54, y - 66], [x + 30, y - 88]]), { f: c, w: 6 }); P(ln([x + 66, y - 146], [x + 70, y - 162]), { w: 7 }); P(cr([[x + 60, y - 142], [x + 40, y - 112], [x + 28, y - 96]]), { s: C.ink, w: 11 }); dot(x + 82, y - 131, 4);
  }
  function chariotArt(id, tunic, c1, c2, skin) {
    return [0, 1].map(function (k) { return A('chariot-' + id + k, [-230, -240, 210, 16], function () {
      horse(82, -12, 1 - k, c2); horse(66, 0, k, c1);
      P(ln([-120, -36], [40, -62]), { s: C.timber, w: 9 }); P(ln([-150, -60], [-150, -130]), { s: C.ink, w: 26 }); P(ln([-150, -60], [-150, -130]), { s: skin, w: 14 });
      P(poly([-176, -84], [-168, -160], [-130, -160], [-122, -84]), { f: tunic, w: 6 }); P(ln([-134, -146], [-94, -112]), { s: C.ink, w: 18 }); P(ln([-134, -146], [-94, -112]), { s: skin, w: 10 }); P(cr([[-94, -112], [0, -106], [96, -112]]), { s: C.timber, w: 4 });
      P(ell(-149, -188, 25), { f: skin, w: 6 }); P(cr([[-176, -186], [-168, -212], [-148, -218], [-128, -212], [-122, -190]]), { f: C.bronze, w: 6 }); dot(-138, -186, 4); P(cr([[-142, -176], [-134, -174], [-128, -178]]), { w: 4 });
      P(cr([[-196, -44], [-190, -92], [-120, -98], [-106, -44], [-196, -44]]), { f: tunic, w: 7 }); HD.wheel(-152, -30, 31, C.straw); for (var i = 0; i < 3; i++) { var a = i * 1.05 + k * .5; P(ln([-152 + Math.cos(a) * 27, -30 + Math.sin(a) * 27], [-152 - Math.cos(a) * 27, -30 - Math.sin(a) * 27]), { s: C.timber, w: 5 }); }
    }, { frames: 1 }); });
  }
  function running(arts) { return function (a, t) { return arts[a.go ? Math.floor(t / 130) % 2 : 0]; }; }
  var house1 = A('house1', [-170, -220, 170, 14], function () { rhouse(0, 0, 230); }), house2 = A('house2', [-170, -220, 170, 14], function () { rhouse(0, 0, 230, { thatch: true, wall: '#ead0a2' }); });
  var hutArt = A('hut', [-170, -260, 170, 14], function () { P(poly([-110, 0], [-110, -78], [110, -78], [110, 0]), { f: '#c99b66', s: C.timber, w: 7 }); P(cr([[-24, 0], [-24, -48], [0, -64], [24, -48], [24, 0]]), { f: C.timber, w: 5 }); P(poly([-156, -66], [0, -240], [156, -66]), { f: C.straw, s: C.bronze, w: 9 }); for (var i = 0; i < 5; i++) P(ln([-8 + i * 4, -210], [-100 + i * 50, -80]), { s: C.bronze, w: 4 }); });
  var BOUDICA = { id: 'boudica', wear: 'dress', c: C.dkgreen, c2: C.orange, belt: C.gold, cloak: C.red, do: 'long', hair: '#c9762c', scarf: C.gold, skin: S[0], brow: true };
  var ROMAN = { id: 'rt-rom', c: '#f2e8d0', legs: S[1], belt: C.brown, cloak: '#a8322a', hair: '#c9c5bd', skin: S[1], shoes: C.brown, sleeve: '#f2e8d0' }, WIFE = { id: 'rt-wife', wear: 'dress', c: '#e59a4a', c2: C.red, belt: C.red, do: 'bun', hair: C.ink, skin: S[2], shoes: C.brown };

  // ---- 1. Put the temple together. The roof really does fall if there is nothing to hold it.
  async function temple(ctx) {
    var X = 800, Y = 700, k = ctx.scene({ key: 'temple', sky: '#a9dcf7', ground: '#d8c08c', groundLine: C.brown, y: 680, maya: [590, 862, .6], theo: [1010, 862, .6], far: function () { rhouse(110, 686, 215); rhouse(360, 686, 215, { thatch: true }); rhouse(1240, 686, 215, { thatch: true }); rhouse(1490, 686, 215); } });
    HD.add({ x: X, y: Y, z: 8, art: A('steps', [-360, -80, 360, 14], function () { P(poly([-345, 0], [-345, -24], [345, -24], [345, 0]), { f: C.stone, w: 8 }); P(poly([-322, -24], [-322, -46], [322, -46], [322, -24]), { f: C.stone, w: 7 }); P(poly([-300, -46], [-300, -66], [300, -66], [300, -46]), { f: C.stone, w: 7 }); }) });
    var ghost = A('ghost', [-40, -250, 40, 6], function () { for (var i = 0; i < 7; i++) [-22, 22].forEach(function (x) { P(ln([x, -8 - i * 34], [x, -26 - i * 34]), { s: C.brown, w: 6 }); }); }), col = A('column', [-44, -250, 44, 10], function () { column(238); }), roofArt = A('roof', [-345, -165, 345, 12], roof);
    var slots = [-255, -85, 85, 255].map(function (d) { return HD.add({ art: ghost, x: X + d, y: 634, z: 9 }); }), top = HD.add({ x: X - 320, y: 270, w: 640, h: 120, z: 1, top: true });
    var cols = [110, 205, 300, 395].map(function (x) { return HD.add({ art: col, x: x, y: 830, z: 30, ringR: 78 }); }), rf = HD.add({ art: roofArt, x: 1290, y: 800, z: 30, sx: .58 }), up = 0;
    ctx.say('temple');
    await HD.drag({ items: cols.concat(rf), labels: ['A column', 'A column', 'A column', 'A column', 'The roof'], targets: slots.concat(top), targetLabels: ['Stand a column here', 'Stand a column here', 'Stand a column here', 'Stand a column here', 'The top of the temple'], once: true,
      accept: function (it, tg) { return it === rf ? !!tg.top && up === 4 : !tg.top; }, at: function (it, tg) { return it === rf ? [X, 398] : [tg.x, 634]; },
      onMiss: function (it) { if (it !== rf) return; ctx.say('falls'); rf.alpha = 0; var f = HD.add({ art: roofArt, x: X, y: 398, z: 32, rot: .05 }); HD.move(f, { y: 640, rot: -.16 }, 420, 'in').then(function () { HD.sound('crash'); HD.shake(12); HD.puff('dust', X, 640, { n: 14, spread: 500, up: 200 }); return HD.wait(700); }).then(function () { HD.remove(f); rf.alpha = 1; if (rf.sx < .7 && !rf.held) HD.pop(rf); }); },
      onDrop: function (it, tg) { if (it === rf) { HD.sound('clunk'); HD.shake(8); it.z = 12; HD.puff('dust', X, 390, { n: 10, spread: 560 }); return HD.move(it, { sx: 1, sy: 1 }, 260, 'out'); } up++; tg.alpha = 0; it.z = 11; HD.sound('clunk'); HD.puff('dust', tg.x, 634, { n: 4 }); } });
    k.maya.cheer(); k.theo.cheer(); HD.cheer(X, 260); await ctx.say('claudius'); await ctx.say('nowall'); await HD.next();
  }

  // ---- 2. Two sides
  async function sides(ctx) {
    var k = ctx.scene({ key: 'sides', sky: '#b9e3f7', ground: '#a9c66a', groundLine: C.dkgreen, y: 660, maya: [660, 868, .66, 45], theo: [940, 868, .66, 45], more: function () { P(poly([1010, 664], [2320, 664], [2320, 1400], [930, 1400]), { f: '#d8c08c', s: C.brown, w: 6 }); for (var i = 0; i < 5; i++) P(cr([[-60 + i * 40, 780 + i * 4], [60 + i * 40, 770], [180 + i * 30, 784]]), { s: '#7f9f45', w: 5 }); } });
    HD.add({ art: hutArt, x: 150, y: 668, z: 5, sx: 1.25 }); HD.add({ art: house1, x: 1120, y: 668, z: 5, sx: 1.1 }); HD.add({ art: house1, x: 1430, y: 668, z: 5, sx: 1.25 });
    var sc = .7, farmer = HD.person({ id: 'rt-farmer', c: C.blue, legs: C.brown, belt: C.timber, beard: C.brown, hair: C.brown, cloak: '#7b6a3a', skin: S[0] }, { x: 170, y: 745, sc: sc }), girl = { kid: true, wear: 'dress', do: 'long', hair: '#c9762c', scarf: C.gold };
    HD.person(Object.assign({ id: 'rt-g1', c: C.purple }, girl), { x: 352, y: 740, sc: sc * .86, z: 18, mouth: 'flat' }); HD.person(Object.assign({ id: 'rt-g2', c: C.blue }, girl), { x: 596, y: 740, sc: sc * .72, z: 18, mouth: 'flat' }); var b = HD.person(BOUDICA, { x: 474, y: 742, sc: sc * 1.08, z: 20, mouth: 'flat' });
    var no = HD.person({ id: 'rt-no', wear: 'dress', c: C.bronze, belt: C.timber, do: 'plait', hair: '#7a3a1a', skin: S[0] }, { x: 800, y: 742, sc: sc }), rom = HD.person(ROMAN, { x: 1200, y: 745, sc: sc }); HD.person(WIFE, { x: 1326, y: 745, sc: sc }); HD.person({ id: 'rt-rk', kid: true, c: '#f2e8d0', legs: S[1], hair: C.ink, skin: S[2] }, { x: 1432, y: 745, sc: sc * .75 });
    [farmer, b, no, rom].forEach(function (p) { p.ringR = 118; });
    await ctx.say('sides');
    function think(p, key, fn) { return function () { p.bubble(fn, 5200, { key: 'rt-' + key, think: true }); return HD.wobble(p); }; }
    await ctx.look([
      { a: farmer, label: 'A British farmer', say: 'farmer', act: think(farmer, 'farm', function () { at(-36, 50, .46, function () { P(poly([-100, 0], [-100, -70], [100, -70], [100, 0]), { f: '#c99b66', w: 9 }); P(poly([-140, -60], [0, -200], [140, -60]), { f: C.straw, s: C.bronze, w: 11 }); }); P(ln([62, 56], [62, -56]), { s: C.timber, w: 8 }); P(poly([62, -56], [24, -56], [24, -10], [62, -10]), { f: C.red, w: 5 }); }) },
      { a: b, label: 'Queen Boudica', say: 'boudica', act: function () { b.pose({ rh: [96, -390], mouth: 'flat' }); HD.sound('drum'); return HD.wobble(b); } },
      { a: no, label: 'A British woman', say: 'notall', act: think(no, 'home', function () { P(tear(0, 46, 30, 84), { f: C.orange, s: C.red, w: 6 }); P(ln([-46, 50], [46, 38]), { s: C.timber, w: 13 }); P(ln([-46, 38], [46, 50]), { s: C.timber, w: 13 }); }) },
      { a: rom, label: 'A Roman family', say: 'roman', act: think(rom, 'army', function () { at(0, 84, .62, function () { P(ell(0, -110, 48), { f: S[1], w: 8 }); P(cr([[-56, -92], [-50, -140], [0, -166], [50, -140], [56, -92], [36, -124], [-36, -124], [-56, -92]]), { f: C.tin, w: 8 }); P(cr([[-44, -160], [-20, -200], [20, -206], [46, -176], [30, -158], [0, -166], [-44, -160]]), { f: C.red, w: 8 }); dot(-16, -108, 6); dot(16, -108, 6); P(cr([[-14, -86], [0, -76], [14, -86]]), { w: 6 }); }); }) }
    ], { kids: k, min: 4 });
  }

  // ---- 3. Hide the gold, then a quiet moment for the town
  async function hide(ctx) {
    var k = ctx.scene({ key: 'room', sky: '#f3dfb8', ground: '#c9a06a', groundLine: C.timber, y: 640, maya: [540, 850, .74], theo: [1070, 850, .74], far: function () {
      P(poly([-720, 500], [2320, 500], [2320, 650], [-720, 650]), { f: '#b5533a', s: '#7a3018', w: 6 }); for (var i = 0; i < 12; i++) P(ln([-650 + i * 270, 500], [-650 + i * 270, -460]), { s: '#e2c48e', w: 12 }); P(poly([1010, 170], [1190, 170], [1190, 360], [1010, 360]), { f: C.sky, s: C.timber, w: 12 }); P(ln([1100, 170], [1100, 360]), { s: C.timber, w: 9 }); } });
    var hole = HD.add({ x: 800, y: 740, z: 12, art: A('hole', [-190, -80, 190, 80], function () { P(poly([-160, -58], [160, -58], [180, 62], [-180, 62]), { f: '#4a2f1c', s: C.timber, w: 11 }); P(poly([-90, -30], [90, -30], [98, 40], [-98, 40]), { f: C.brown, s: C.timber, w: 7 }); }) });
    HD.add({ x: 1330, y: 720, z: 14, art: A('table', [-200, -220, 200, 16], function () { [-140, 140].forEach(function (x) { P(ln([x, -100], [x * 1.1, 0]), { s: C.timber, w: 20 }); }); P(poly([-185, -96], [-185, -122], [185, -122], [185, -96]), { f: C.brown, s: C.timber, w: 8 }); at(-108, -160, 1, function () { figs(); }); P(cr([[-170, -158], [-150, -124], [-66, -124], [-46, -158]]), { f: TILE, w: 6 }); }) });
    var mum = HD.person(WIFE, { x: 300, y: 760, sc: .9, z: 20, mouth: 'flat' }); mum.pose({ lh: [-60, -230], rh: [120, -260] });
    var js = [0, 1, 2].map(function (i) { return HD.add({ x: 1306 + i * 92, y: 550 - (i % 2) * 10, z: 40, sx: .84, art: A('gold' + i, [-66, -66, 66, 66], function () { gold(i); }) }); }); js[0].x = 1195; js[0].y = 760;
    js[0].idle = js[1].idle = js[2].idle = function (a) { if (!HD.calm && Math.random() < .008) HD.puff('star', a.x, a.y, { n: 1, up: 20, push: 30, life: 500 }); };
    ctx.say('coming');
    await HD.drag({ items: js, labels: ['A gold ring', 'A gold bracelet', 'Gold earrings'], targets: [hole], targetLabels: ['The hole under the floor'], at: function (it) { return [735 + js.indexOf(it) * 65, 738]; }, onDrop: function (it) { it.z = 13; it.idle = null; HD.sound('ding'); HD.move(it, { sx: .62, sy: .62 }, 200); } });
    ctx.say('cover'); var lid = HD.add({ x: 330, y: 740, z: 15, alpha: 0, art: A('floor', [-210, -90, 210, 90], function () { P(poly([-172, -66], [172, -66], [192, 70], [-192, 70]), { f: '#c9a06a', s: '#a37a48', w: 9 }); for (var i = 0; i < 9; i++) P(ell(-130 + (i % 5) * 62, -30 + Math.floor(i / 5) * 60, 9, 5), { s: '#a37a48', w: 4 }); }) });
    await HD.rub({ x: 600, y: 640, w: 400, h: 200, need: 1500, label: 'Cover the gold with earth', onMove: function (u) { lid.x = 800; lid.alpha = u; if (Math.random() < .25) { HD.puff('dust', 700 + Math.random() * 200, 740, { n: 1, up: 80 }); HD.sound('scribble'); } } });
    HD.remove(js); HD.sound('clunk'); await ctx.say('safe');
    // the town burns: seen from far away, and quietly
    k = ctx.scene({ key: 'burning', sky: '#4a3f63', ground: '#4d5a45', groundLine: '#2f3a2c', y: 690, maya: [690, 850, .74], theo: [900, 850, .74], far: function () { P(cr([[-720, 640], [-100, 560], [500, 520], [1100, 520], [1700, 570], [2320, 640], [2320, 720], [-720, 720], [-720, 640]]), { f: '#5d5a52', s: '#3a3a36', w: 7 }); [330, 470, 610, 990, 1130, 1270].forEach(function (x, i) { P(poly([x - 48, 548], [x - 48, 512], [x, 474], [x + 48, 512], [x + 48, 548]), { f: '#2f2a28', w: 6 }); }); P(poly([700, 540], [700, 430], [800, 380], [900, 430], [900, 540]), { f: '#2f2a28', w: 7 }); [735, 778, 822, 865].forEach(function (x) { P(ln([x, 536], [x, 440]), { s: '#6b625c', w: 12 }); }); } });
    k.maya.pose({ mouth: 'sad' }); k.theo.pose({ mouth: 'sad' });
    var fs = [[330, .5], [470, .7], [620, .55], [745, .9], [850, .95], [990, .6], [1130, .75], [1270, .5]].map(function (f) { return HD.fire(f[0], 540, f[1], 5); }), stars = [], stop = HD.loop('crackle', 900);
    fs.forEach(function (f) { f.was = f.base; }); HD.every(function () { if (fs[0].base > .1 && Math.random() < .04) HD.puff('smoke', 500 + Math.random() * 600, 420, { n: 1, up: 90, size: 1.4, life: 2600, z: 4 }); });
    for (var i = 0; i < 16; i++) stars.push(HD.add({ x: 130 + (i * 367) % 1340, y: 130 + (i * 83) % 230, z: 3, alpha: 0, sx: .5, art: A('star', [-24, -24, 24, 24], function () { P(ln([-13, 0], [13, 0]), { s: '#fdf3b4', w: 6 }); P(ln([0, -13], [0, 13]), { s: '#fdf3b4', w: 6 }); }) }));
    await ctx.say('burned'); ctx.say('still');
    await HD.hold({ x: 100, y: 100, w: 1400, h: 760, ms: 2600, ring: false, label: 'Press and hold, for a quiet moment', onHold: function (u) { fs.forEach(function (f) { f.base = f.was * (1 - u * .97); }); stars.forEach(function (s, i) { s.alpha = Math.max(0, Math.min(1, u * 2.2 - i * .07)); }); } });
    stop(); HD.remove(fs); await ctx.say('after'); await HD.next();
  }

  // ---- 4. A wall, and a gate where the road goes through
  async function wall(ctx) {
    var XS = [250, 525, 800, 1075, 1350], Y = 610, k = ctx.scene({ key: 'wall', sky: '#a9dcf7', ground: '#a9c66a', groundLine: C.dkgreen, y: 600, maya: [500, 862, .58], theo: [1090, 862, .58], far: function () { [60, 330, 600, 1000, 1270, 1540].forEach(function (x, i) { rhouse(x, 604, 215, { thatch: i % 3 === 1 }); }); }, more: function () { P(poly([725, 600], [875, 600], [1010, 1410], [560, 1410]), { f: '#d8c08c', s: C.brown, w: 7 }); } });
    function stones(l, r, t, b) { P(poly([l, b], [l, t], [r, t], [r, b]), { f: '#cdbb97', s: '#6e6047', w: 8 }); for (var y = 0; y < 5; y++) { var yy = b - 18 - y * 34; if (y === 1 || y === 3) { P(ln([l + 6, yy], [r - 6, yy]), { s: TILE, w: 13 }); } else for (var x = l + 24 + (y % 4) * 6; x < r - 20; x += 44) P(ell(x, yy, 17, 11), { f: C.stone, s: '#8f8468', w: 4 }); } }
    var wallArt = A('wall', [-146, -200, 146, 14], function () { stones(-138, 138, -180, 0); }), gateArt = A('gate', [-150, -290, 150, 14], function () { stones(-138, 138, -250, 0); P(poly([-146, -250], [-146, -276], [146, -276], [146, -250]), { f: TILE, s: '#7a3018', w: 7 }); P(cr([[-72, 0], [-72, -120], [-50, -168], [0, -188], [50, -168], [72, -120], [72, 0]]), { f: '#d8c08c', s: TILE, w: 17 }); });
    var spot = A('wspot', [-140, -190, 140, 10], function () { for (var i = 0; i < 7; i++) P(ln([-126 + i * 38, -4], [-108 + i * 38, -4]), { s: C.brown, w: 8 }); [-126, 126].forEach(function (x) { for (var i = 0; i < 4; i++) P(ln([x, -20 - i * 42], [x, -42 - i * 42]), { s: C.brown, w: 6 }); }); });
    var slots = XS.map(function (x, i) { return HD.add({ art: spot, x: x, y: Y, z: 8, road: i === 2 }); });
    var cart = HD.add({ x: -240, y: 780, z: 34, sx: .8, art: A('cart', [-230, -170, 230, 16], function () { P(ln([-40, -56], [80, -70]), { s: C.timber, w: 10 }); horse2(110); P(poly([-200, -54], [-200, -118], [-30, -118], [-30, -54]), { f: C.brown, s: C.timber, w: 7 }); [-170, -118, -66].forEach(function (x) { P(ell(x, -128, 25, 21), { f: C.straw, s: C.bronze, w: 5 }); }); HD.wheel(-116, -32, 34, C.straw); }) }), busy = false;
    function horse2(x) { [-36, -16, 28, 46].forEach(function (d) { P(ln([x + d, -60], [x + d, -4]), { s: C.ink, w: 18 }); P(ln([x + d, -60], [x + d, -4]), { s: '#b5794a', w: 11 }); }); P(ell(x, -78, 66, 36), { f: '#b5794a', w: 6 }); P(ell(x + 76, -92, 29, 25), { f: '#b5794a', w: 6 }); P(cr([[x + 62, -112], [x + 60, -138], [x + 76, -146]]), { s: C.cream, w: 9 }); P(cr([[x + 84, -114], [x + 96, -138], [x + 112, -138]]), { s: C.cream, w: 9 }); dot(x + 82, -96, 4); P(ell(x + 98, -84, 11, 13), { f: C.cream, w: 4 }); }
    ctx.say('again');
    while (slots.some(function (s) { return !s.full; })) {
      var w = HD.add({ art: wallArt, x: 290, y: 850, z: 30, sx: .62 }), g = HD.add({ art: gateArt, x: 1290, y: 850, z: 30, sx: .52 }); HD.pop(w); HD.pop(g);
      await new Promise(function (ok) { var ended = false; HD.drag({ items: [w, g], labels: ['A piece of wall', 'A gate'], targets: slots.filter(function (s) { return !s.full; }), targetLabels: slots.filter(function (s) { return !s.full; }).map(function (s) { return s.road ? 'Where the road goes' : 'Build here'; }), near: 90,
        accept: function (it, tg) { return tg.road ? it === g : it === w; }, at: function (it, tg) { return [tg.x, Y]; },
        onMiss: function (it, tg) { if (it === g) { ctx.say('noroad'); return; } if (busy) return; busy = true; ctx.say('blocked'); var t = HD.add({ art: wallArt, x: tg.x, y: Y, z: 9 }); HD.pop(t, 200); cart.x = -240; cart.y = 780; HD.move(cart, { x: 700, y: 700 }, 1100, 'line').then(function () { HD.sound('clunk'); HD.shake(7); return HD.wobble(cart); }).then(function () { return HD.wait(700); }).then(function () { HD.puff('dust', tg.x, 560, { n: 8, spread: 200 }); HD.remove(t); return HD.move(cart, { x: -240, y: 780 }, 700); }).then(function () { busy = false; }); },
        onDrop: function (it, tg) { if (ended) return; ended = true; tg.full = true; tg.alpha = 0; it.z = 9; HD.remove(it === w ? g : w); HD.sound('clunk'); HD.shake(5); HD.move(it, { sx: 1, sy: 1 }, 200).then(function () { HD.puff('dust', tg.x, 600, { n: 6, spread: 220 }); return HD.wait(150); }).then(ok); } }); });
    }
    cart.x = -240; cart.y = 790; await HD.move(cart, { x: 640, y: 730 }, 1300, 'line'); await HD.move(cart, { x: 800, y: 612, sx: .36, sy: .36 }, 900); HD.sound('bell'); await HD.move(cart, { alpha: 0 }, 250); k.maya.cheer(); k.theo.cheer();
    await ctx.say('wall'); await HD.next();
  }

  // ---- 5. Race day. Too fast into the bend and the chariot slides wide.
  async function race(ctx) {
    var CY = 640, RX = 190, RY = 130, L = 420, R2 = 1180, SL = R2 - L, BL = 511, ALL = 2 * (SL + BL);
    function pos(u, o) { var d = ((u % 1 + 1) % 1) * ALL, a, rx = RX + (o || 0), ry = RY + (o || 0) * .55; if (d < SL) return [L + d, CY + ry]; d -= SL; if (d < BL) { a = Math.PI / 2 - d / BL * Math.PI; return [R2 + Math.cos(a) * rx, CY + Math.sin(a) * ry]; } d -= BL; if (d < SL) return [R2 - d, CY - ry]; d -= SL; a = -Math.PI / 2 - d / BL * Math.PI; return [L + Math.cos(a) * rx, CY + Math.sin(a) * ry]; }
    var k = ctx.scene({ key: 'circus', sky: '#a9dcf7', ground: '#c6b27c', groundLine: C.brown, y: 440, maya: [330, 446, .62, 6], theo: [1270, 446, .62, 6], far: function () {
      for (var r = 0; r < 4; r++) { P(poly([-720, 440 - r * 62], [-720, 378 - r * 62], [2320, 378 - r * 62], [2320, 440 - r * 62]), { f: r % 2 ? '#d9cdb2' : C.stone, s: '#8f8468', w: 6 }); if (r) for (var i = 0; i < 38; i++) { var x = -680 + i * 80 + (r % 2) * 38 + J(9), y = 424 - r * 62; P(poly([x - 19, y], [x - 14, y - 32], [x + 14, y - 32], [x + 19, y]), { f: [C.red, '#f2e8d0', C.blue, C.bronze, C.dkgreen][(i * 3 + r) % 5], w: 4 }); P(ell(x, y - 47, 15), { f: S[(i + r * 2) % 4], w: 4 }); } }
    }, more: function () { P(cr([[420, 446], [1180, 446], [1370, 490], [1455, 640], [1370, 800], [1180, 846], [420, 846], [230, 800], [145, 640], [230, 490], [420, 446]]), { f: '#eadfae', s: '#a3854a', w: 9 }); P(poly([440, 676], [440, 632], [1160, 632], [1160, 676]), { f: C.stone, s: '#6e6047', w: 8 }); [440, 1160].forEach(function (x) { P(poly([x - 24, 684], [x - 11, 566], [x + 11, 566], [x + 24, 684]), { f: C.gold, s: '#9c7a10', w: 6 }); }); } });
    HD.add({ x: 960, y: 642, z: 12, art: A('statue', [-50, -130, 50, 10], function () { P(poly([-28, 0], [-28, -24], [28, -24], [28, 0]), { f: C.stone, w: 5 }); P(poly([-15, -26], [-20, -80], [20, -80], [15, -26]), { f: '#ffffff', w: 5 }); P(ell(0, -96, 14), { f: '#ffffff', w: 5 }); P(ln([16, -76], [38, -112]), { s: C.ink, w: 13 }); P(ln([16, -76], [38, -112]), { s: C.white, w: 6 }); }) });
    HD.add({ x: 660, y: 642, z: 12, art: A('stand', [-90, -90, 90, 8], function () { [-66, 66].forEach(function (x) { P(ln([x, 0], [x, -74]), { s: C.timber, w: 10 }); }); P(ln([-74, -74], [74, -74]), { s: C.timber, w: 10 }); }) }); var eggs = [0, 1].map(function (i) { return HD.add({ x: 632 + i * 56, y: 548, z: 13, ringR: 56, art: A('egg', [-30, -40, 30, 36], function () { P(ell(0, 0, 18, 25), { f: '#ffffff', w: 6 }); }) }); });
    var mine = chariotArt('mine', C.purple, '#b5794a', '#8a5a34', S[2]), others = [chariotArt('a', C.blue, '#efe9dc', '#cfc6b4', S[1]), chariotArt('b', C.dkgreen, '#5a4636', '#7a6048', S[0])];
    function car(arts, lane) { return HD.add({ art: running(arts), x: 0, y: 0, z: 20, u: 0, lane: lane, go: false, free: false, last: 0, idle: function (a, t) { if (a.free) return; var p = pos(a.u, a.lane), dx = p[0] - a.last; a.last = p[0]; var s = .6 + (p[1] - 500) / 280 * .2; if (Math.abs(dx) > .3) { a.dir = dx < 0 ? -1 : 1; a.moved = t; } a.go = t - (a.moved || -999) < 200; a.sx = s * (a.dir || 1); a.sy = s; a.x = p[0]; a.y = p[1] + 22; a.z = p[1] > CY ? 20 + p[1] / 100 : 8 + p[1] / 200; if (a.go && Math.random() < .12) HD.puff('dust', a.x - 80 * (a.dir || 1), a.y - 6, { n: 1, up: 40, push: 60, life: 600, z: a.z }); } }); }
    var foe = others.map(function (o, i) { var c = car(o, i ? 66 : 34); c.u = i ? .012 : -.02; return c; }), me = car(mine, 0); me.u = .035;
    var path = []; for (var i = 0; i <= 28; i++) path.push(pos(.09 + i / 28 * .56));
    ctx.say('circus');
    var u0 = 0; await HD.trace(path, { label: 'Drive round the track', ink: false, z: 5, near: 110, onMove: function (u) { me.u = .035 + u * .615; foe.forEach(function (f, i) { f.u = (i ? .012 : -.02) + u * (i ? .58 : .62); }); if (Math.random() < .12) HD.sound('step'); if (u - u0 > .2) { u0 = u; HD.sound('drum'); } } }); foe.forEach(function (f, i) { HD.move(f, { u: i ? .9 : .94 }, 1100, 'line'); }); await HD.move(me, { u: .98 }, 1100, 'line'); HD.sound('fanfare');
    ctx.say('lap'); await HD.tap(eggs[0], 'Turn the lap marker down'); HD.sound('clunk'); await HD.move(eggs[0], { y: 616, rot: 1.6 }, 350, 'bounce');
    // lap two: the bend
    var slow = false, stop = HD.loop('step', 170), bend = SL / ALL, reins = HD.add({ x: 420, y: 700, w: 760, h: 170, z: 1 }); me.u = 1 - .02; me.go = true; ctx.say('rein');
    HD.hold({ actor: reins, ms: 650, ring: false, label: 'Hold the reins to slow down' }).then(function () { slow = true; HD.sound('chuff'); HD.puff('dust', me.x, me.y, { n: 6 }); });
    foe.forEach(function (f, i) { HD.move(f, { u: 1 + bend * (i ? .84 : .72) }, 3400, 'line'); });
    me.u -= 1; var first = true;
    for (;;) {
      await HD.move(me, { u: bend * .55 }, first ? 2300 : 1900, 'line'); if (!slow) await HD.move(me, { u: bend * .98 }, first ? 1900 : 2600, 'line'); if (slow) break; first = false;
      me.free = true; ctx.say('skid'); HD.sound('whoosh'); HD.shake(6); HD.puff('dust', me.x + 60, me.y, { n: 16, spread: 120, up: 160, push: 300 }); await HD.move(me, { x: 1330, y: 838, rot: .22 }, 520, 'out'); await HD.wobble(me); await HD.wait(500); me.rot = 0; me.free = false; me.u = bend * 1.3; await HD.move(me, { u: 1 }, 1700, 'line'); me.u = 0;
    }
    await HD.move(me, { u: bend }, 1300, 'line'); foe.forEach(function (f, i) { f.lane = i ? 66 : 40; HD.move(f, { u: 1 + bend + (i ? .1 : .06) }, 1500, 'line'); }); await HD.move(me, { u: bend * 1.75 }, 1500); foe.forEach(function (f, i) { HD.move(f, { u: 1.86 - i * .06 }, 2100, 'line'); }); await HD.move(me, { u: 1.12 }, 2000, 'line'); stop(); me.go = false; HD.move(eggs[1], { y: 616, rot: 1.6 }, 350, 'bounce'); HD.sound('fanfare'); HD.cheer(800, 300); k.maya.cheer(); k.theo.cheer();
    await ctx.say('win'); await HD.next();
  }

  // ---- 6. Dig down through time
  async function dig(ctx) {
    var T = [330, 452, 562, 664], k = ctx.scene({ key: 'dig', sky: '#a9dcf7', ground: '#8f6a45', groundLine: C.dkgreen, y: 330, maya: [330, 334, .6], theo: [1270, 334, .6], more: function () {
      [['#8a6038', 330, 452], ['#b39a76', 452, 562], ['#3a302c', 562, 664], ['#c9a06a', 664, 800], ['#a8744a', 800, 1420]].forEach(function (l, i) { P(poly([-720, l[1] + J(5)], [-300, l[1] + 6], [100, l[1] - 5], [800, l[1]], [1500, l[1] + 7], [2320, l[1]], [2320, l[2] + 4], [-720, l[2] + 4]), { f: l[0], s: '#5a3a1e', w: 6 }); });
      for (var i = 0; i < 26; i++) { P(ell(-640 + i * 120, 592 + (i % 3) * 22, 14, 7), { f: TILE, s: '#7a3018', w: 4 }); P(ell(-600 + i * 118, 380 + (i % 4) * 16, 11, 8), { f: C.stone, w: 4 }); } P(ln([-720, 332], [2320, 332]), { s: C.green, w: 22 }); } });
    [['NOW', 402], ['1,000', 522], ['2,000', 628]].forEach(function (l) { HD.add({ x: 250, y: l[1], z: 6, art: A('lab' + l[0], [-150, -60, 150, 30], function () { TX(l[0], 0, 6, { size: 56, c: C.white }); }) }); });
    HD.add({ x: 800, y: 0, z: 4, art: A('pit', [-330, 320, 330, 812], function () { P(poly([-300, 330], [300, 330], [286, 798], [-286, 798]), { f: '#6b4a2e', s: '#3d2817', w: 10 }); }) });
    var finds = [
      A('toycar', [-80, -70, 80, 40], function () { P(cr([[-64, 14], [-60, -8], [-34, -14], [-20, -38], [26, -38], [42, -12], [62, -6], [64, 14], [-64, 14]]), { f: C.red, w: 6 }); P(poly([-14, -14], [-6, -31], [20, -31], [28, -14]), { f: '#e4f3fa', w: 4 }); HD.wheel(-34, 16, 14); HD.wheel(34, 16, 14); }),
      A('jug', [-80, -70, 80, 50], function () { P(cr([[-20, -48], [-16, -30], [-44, -6], [-34, 32], [34, 32], [44, -6], [16, -30], [20, -48], [-20, -48]]), { f: '#c98a55', s: C.timber, w: 6 }); P(cr([[18, -40], [50, -36], [40, -4]]), { s: C.timber, w: 8 }); P(ln([-6, -44], [8, -16], [-8, 4], [6, 30]), { s: C.timber, w: 5 }); }),
      A('burntfigs', [-80, -60, 80, 50], function () { P(cr([[-68, 0], [-44, 36], [44, 36], [68, 0]]), { f: '#8e3a20', w: 6 }); figs(true); })
    ];
    var covers = [0, 1, 2, 3].map(function (i) { var top = T[i], bot = [452, 562, 664, 796][i], c = ['#7a5230', '#a58a64', '#2b2422', '#b98e58'][i]; return HD.add({ x: 800, y: (top + bot) / 2, z: 20 - i, art: A('cover' + i, [-320, -90, 320, 90], function () { var h = (bot - top) / 2 + 5; P(poly([-296, -h], [296, -h], [292, h], [-292, h]), { f: c, s: '#3d2817', w: 7 }); for (var q = 0; q < 12; q++) P(ell(-250 + q * 46, (q % 3 - 1) * h * .5, 12, 8), { f: i === 2 ? (q % 2 ? TILE : '#5a504c') : C.stone, s: '#5a3a1e', w: 4 }); }) }); });
    var brush = HD.add({ x: 640, y: 390, z: 60, rot: .5, art: A('brush', [-50, -190, 50, 50], function () { P(ln([0, -170], [0, -50]), { s: C.ink, w: 26 }); P(ln([0, -170], [0, -50]), { s: C.red, w: 16 }); P(poly([-28, -50], [28, -50], [36, 36], [-36, 36]), { f: C.straw, s: C.bronze, w: 7 }); }) });
    ctx.say('years');
    for (var i = 0; i < 4; i++) {
      var cv = covers[i]; if (i === 3) ctx.say('under');
      HD.move(brush, { x: 640, y: cv.y }, 250);
      await HD.rub({ x: 505, y: cv.y - 62, w: 590, h: 124, need: i > 1 ? 1500 : 1150, label: 'Brush the earth away', onMove: function (u, dx, dy) { cv.alpha = 1 - u * u; brush.x = Math.max(540, Math.min(1060, brush.x + dx)); if (Math.random() < .3) { HD.puff('dust', brush.x, cv.y, { n: 1, up: 120, wind: 80 }); HD.sound('scribble'); } } });
      HD.remove(cv);
      if (i < 3) { var f = HD.add({ x: 800, y: cv.y + 4, z: 22, art: finds[i], sx: .95 }); HD.pop(f); ctx.good(800, cv.y); await ctx.say(['now', 'deeper', 'black'][i]); HD.move(f, { x: 940 }, 300); }
    }
    HD.remove(brush); var hoard = HD.add({ x: 800, y: 728, z: 24, art: A('hoard', [-130, -70, 130, 70], function () { at(-72, 0, .85, function () { gold(0); }); at(4, 0, .85, function () { gold(1); }); at(80, 4, .85, function () { gold(2); }); }) });
    HD.pop(hoard); ctx.good(800, 720); await HD.tap(hoard, 'The gold'); HD.sound('magic'); hoard.z = 70; HD.puff('star', 800, 600, { n: 18, spread: 200, push: 400, up: 260, fall: 260 }); await HD.move(hoard, { x: 800, y: 215, sx: 1.7, sy: 1.7 }, 800, 'bounce'); k.maya.cheer(); k.theo.cheer(); await ctx.say('found'); await HD.next();
  }

  HD.place({
    slug: 'roman-town',
    L: {
      q: 'Deep under the streets of Colchester, there is a thick black layer. What made it?', guess: 'I know! Somebody had a really, really big barbecue!',
      temple: 'Roman Colchester! Can you put their huge temple together?', falls: 'Crash! The roof needs all its columns to hold it up.', claudius: 'It was the biggest temple in Britain, built for the Emperor Claudius.', nowall: 'But look around. This town has no wall to keep it safe.',
      sides: 'Not everybody is happy. Tap the people, to hear both sides.', farmer: 'He is a Briton. The Romans took over land where Britons already lived.', boudica: 'This is Boudica, a British queen. Roman men badly hurt her and her daughters. She is very angry.', notall: 'Lots of Britons joined Boudica. But not everyone wanted to fight.', roman: 'He was a Roman soldier. Now he is old, and this town is his home.',
      coming: 'Boudica’s army is coming! Help this Roman family hide their gold under the floor.', cover: 'Now cover it up. Rub the earth over!', safe: 'There. Nobody will find it now.',
      burned: 'Boudica’s army burned the whole town. Many people died, and families too.', still: 'Let’s be quiet for a moment. Press, and hold.', after: 'Later, the Roman army beat Boudica’s army. Many Britons died too.',
      again: 'The Romans built their town again. This time, they want a wall!', blocked: 'Bump! The cart can’t get in. What does a road need?', noroad: 'There’s no road there. Put the gate where the road goes.', wall: 'Stone, with stripes of flat red tiles. One of the gates is still standing today!',
      circus: 'Later, they built a race track, longer than four football pitches! Drive your chariot round.', lap: 'One lap! Tip the marker over, so everyone can count.', rein: 'Here comes the bend! Hold the reins to slow down.', skid: 'Whoa, too fast! You slid wide. Slow down before the bend.', win: 'Hooray! More than eight thousand people could watch.',
      years: 'Nearly two thousand years go by. Now we can dig! Rub the earth away.', now: 'A toy car! The top layer is from our time.', deeper: 'The deeper we dig, the older it gets. This is from castle times.', black: 'The black layer! Ash, with burnt dates and figs, from when the town burned.', under: 'What’s hiding underneath?', found: 'The gold! It stayed hidden until 2014.',
      clue: 'How do we know all this? Which could be real clues?', c1: 'Burnt dates and figs, from under the town.', c2: 'A photograph of Boudica.', c2no: 'Nobody had cameras! We don’t know exactly what she looked like.', c3: 'Gold jewellery that somebody hid under a floor.', c4: 'A Roman’s book about Boudica. The Britons didn’t write down their side.',
      answer: 'It wasn’t a barbecue, Theo. It was a whole town burning, and the ground still remembers.', end: 'Brilliant digging, detective!'
    },
    ask: { thing: A('layers', [-250, -230, 250, 230], function () { P(poly([-225, -205], [225, -205], [225, 205], [-225, 205]), { f: '#c9a06a', s: C.brown, w: 14 }); P(poly([-218, -198], [218, -198], [218, -130], [-218, -130]), { f: '#dff1fb', s: C.sky, w: 3 }); P(ln([-216, -128], [216, -128]), { s: C.green, w: 20 }); P(poly([-218, -112], [218, -112], [218, -30], [-218, -30]), { f: '#8a6038', w: 5 }); P(poly([-218, -26], [-60, -18], [100, -30], [218, -22], [218, 72], [60, 82], [-90, 70], [-218, 80]), { f: '#2b2422', w: 7 }); for (var i = 0; i < 7; i++) { P(ell(-180 + i * 60, 14 + (i % 3) * 20, 13, 7), { f: TILE, w: 4 }); P(ell(-170 + i * 58, -78 + (i % 2) * 26, 13, 9), { f: C.stone, w: 4 }); P(ell(-176 + i * 60, 130 + (i % 2) * 34, 12, 8), { f: '#a8744a', w: 4 }); } P(ln([-40, -166], [-40, -132]), { s: C.timber, w: 6 }); P(poly([-90, -140], [-90, -176], [-64, -194], [-38, -176], [-38, -140]), { f: C.brick, w: 5 }); }), y: 430, sc: 1.15, q: 'q', guess: 'guess', guessPic: function () { P(cr([[-54, -14], [-40, 26], [40, 26], [54, -14], [-54, -14]]), { f: C.red, w: 7 }); P(ln([-26, 28], [-42, 64]), { w: 7 }); P(ln([26, 28], [42, 64]), { w: 7 }); [-28, 2, 32].forEach(function (x) { P(ln([x - 14, -24], [x + 8, -26]), { s: C.timber, w: 16 }); P(ln([x - 14, -24], [x + 8, -26]), { s: C.copper, w: 9 }); P(cr([[x - 4, -42], [x + 6, -54], [x - 4, -68]]), { s: C.grey, w: 5 }); }); } },
    steps: [temple, sides, hide, wall, race, dig],
    clues: { say: 'clue', cards: [
      { label: 'Burnt dates and figs', say: 'c1', real: true, pic: function () { at(0, 10, 1.7, function () { P(cr([[-68, 0], [-44, 36], [44, 36], [68, 0]]), { f: '#8e3a20', w: 5 }); figs(true); }); } },
      { label: 'A photograph of Boudica', say: 'c2', real: false, why: 'c2no', pic: function () { HD.draw.photo(250, 230, function () { at(-14, 76, .41, function () { HD.figure(Object.assign({}, BOUDICA, { c: C.grey, c2: null, belt: null, cloak: null, hair: C.dkgrey, skin: '#dddddd', scarf: C.white }), {}); }); }); at(108, 84, .75, function () { HD.draw.camera(1); }); } },
      { label: 'Gold jewellery', say: 'c3', real: true, pic: function () { at(-92, 0, 1.15, function () { gold(0); }); at(6, 0, 1.15, function () { gold(1); }); at(108, 4, 1.15, function () { gold(2); }); } },
      { label: 'A Roman’s book', say: 'c4', real: true, pic: function () { P(poly([-104, -84], [104, -84], [104, 84], [-104, 84]), { f: '#f1e2bb', s: C.brown, w: 6 }); [-84, 84].forEach(function (y) { P(ln([-124, y], [124, y]), { s: C.timber, w: 30 }); P(ln([-118, y], [118, y]), { s: C.straw, w: 18 }); }); for (var i = 0; i < 4; i++) P(cr([[-78, -40 + i * 26], [-30, -46 + i * 26], [20, -36 + i * 26], [76, -42 + i * 26]]), { s: C.dkgrey, w: 5 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
