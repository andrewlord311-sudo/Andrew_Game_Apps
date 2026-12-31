/* The lamp and the hotel: Florence Nightingale and Mary Seacole, 1855. Facts: channel/projects/history-world/research/facts/nurses.md
   What the child does: scrubs and airs a hospital, finds what is really making the soldiers ill, reads Florence's chart, carries her lamp;
   knocks on doors with Mary, blows her ship along, builds her hotel, gives each soldier what he needs, and wipes the dust off her picture.
   The point: care is clean water, food and counting as well as kindness; and two brave people were not remembered equally until people chose to. */
(function () {
  var S = HD.SKIN;
  var FLO = { id: 'nur-flo', wear: 'dress', c: '#4c5568', hair: '#6a4326', do: 'bob', hat: 'cap', hatc: '#ffffff', scarf: C.white, apron: '#f7f3e8' };
  function satchel() { P(cr([[-22, 10], [0, -10], [22, 10]]), { s: C.timber, w: 7 }); P(poly([-36, 10], [36, 10], [40, 62], [-40, 62]), { f: C.brown, w: 7 }); P(poly([-36, 10], [36, 10], [26, 34], [-26, 34]), { f: C.bronze, w: 5 }); }
  var MARY = { id: 'nur-mary', wear: 'dress', c: C.yellow, c2: C.blue, hair: '#2a1d18', do: 'bun', skin: S[3], scarf: C.red, belt: C.blue, hold: satchel };
  var MEN = [{ hair: C.brown, skin: S[0] }, { hair: '#7a3a1a', skin: S[1], tache: '#7a3a1a' }, { hair: C.ink, skin: S[0], beard: '#3a2a1c' }, { hair: C.straw, skin: S[1] }];
  function patient(i) { return Object.assign({ id: 'nur-pat' + i, wear: 'tunic', c: '#f1ead8' }, MEN[i % 4]); }
  function soldier(i, o) { return Object.assign({ id: 'nur-sol' + i, wear: 'suit', c: C.red, c2: C.gold, legs: C.night, hat: 'peak', hatc: C.navy }, MEN[i % 4], o); }
  function lamp() {
    P(cr([[-38, -78], [0, -128], [38, -78]]), { s: C.dkgrey, w: 8 }); P(poly([-46, -80], [46, -80], [40, -58], [-40, -58]), { f: C.gold, w: 7 });
    P(cr([[-40, -58], [-60, -10], [-56, 40], [-40, 72], [40, 72], [56, 40], [60, -10], [40, -58]]) + 'Z', { f: '#ffeeb8', w: 7 }); P(poly([-9, 66], [-9, 26], [9, 26], [9, 66]), { f: '#ffffff', w: 4 }); P(tear(0, 24, 13, 42), { f: C.orange, s: C.orange, w: 4 });
    [-34, -12, 10, 32, 54].forEach(function (y, i) { P(cr([[[-52, -58, -59, -57, -49][i], y], [0, y + 10], [[52, 58, 59, 57, 49][i], y]]), { s: C.bronze, w: 4.5 }); }); P(poly([-44, 72], [44, 72], [50, 94], [-50, 94]), { f: C.gold, w: 7 });
  }
  var lampArt = HD.art('nur-lamp', [-80, -140, 80, 110], lamp);
  var bedBack = HD.art('nur-bedb', [-190, -230, 190, 20], function () { P(ln([-160, 0], [-160, -200]), { s: C.timber, w: 15 }); P(ln([-160, -190], [-90, -190]), { s: C.timber, w: 0 }); P(bumpy(-60, -120, 86, 44, .06, 5), { f: '#ffffff', w: 7 }); });
  var bedFront = HD.art('nur-bedf', [-190, -150, 190, 20], function () { P(ln([160, 0], [160, -120]), { s: C.timber, w: 15 }); P(poly([-164, -70], [164, -70], [164, -34], [-164, -34]), { f: C.brown, s: C.timber, w: 8 }); P(cr([[-150, -52], [-152, -98], [-60, -112], [40, -108], [140, -104], [160, -80], [158, -44], [0, -36], [-150, -52]]), { f: '#9fb7c9', s: C.slate, w: 7 }); P(ln([-120, -84], [140, -80]), { s: '#ffffff', w: 8 }); });
  function bed(x, y, sc, i, z) { HD.add({ art: bedBack, x: x, y: y, z: z || 8, sx: sc }); var p = waist(HD.person(patient(i), { x: x - 50 * sc, y: y + 82 * sc, sc: sc, z: (z || 8) + 1, mouth: 'sad' })); p.rot = -.1; HD.add({ art: bedFront, x: x, y: y, z: (z || 8) + 2, sx: sc }); return p; }
  // someone in bed or behind a counter: the picture stops at the waist
  function waist(p) { var whole = p.art, cut = {}; p.art = function (a, t) { var w = whole(a, t); return cut[w.key] || (cut[w.key] = HD.art(w.key + '-top', [-190, -500, 190, -138], w.fn)); }; return p; }
  function better(p) { p.rot = 0; p.pose({ mouth: 'smile' }); HD.jump(p, 14); }
  var smell = HD.art('nur-smell', [-40, -90, 40, 20], function () { P(cr([[-14, 10], [-26, -14], [-6, -36], [-18, -66]]), { s: '#8a9a3a', w: 9 }); P(cr([[16, 10], [4, -14], [24, -36], [12, -66]]), { s: '#8a9a3a', w: 9 }); });
  function smellAt(x, y, z) { return HD.add({ art: smell, x: x, y: y, z: z, idle: function (a, t) { a.y = y - (HD.calm ? 0 : (t / 14 + x) % 60); a.alpha = a.gone ? Math.max(0, a.alpha - .05) : .8; } }); }

  // ---- 1. A dirty hospital: scrub it, then let the air in
  async function ward(ctx) {
    var k = ctx.scene({ key: 'ward', sky: '#cfc6a8', ground: '#b08a62', groundLine: C.timber, y: 640, maya: [90, 800, .66, 45], theo: [1505, 800, .66, 45], far: function () { for (var i = 0; i < 16; i++) P(ln([-650 + i * 200, -480], [-650 + i * 200, 640]), { s: '#b9ae8c', w: 5 }); P(ln([-700, 190], [2300, 190]), { s: C.timber, w: 0 }); } });
    var shut = HD.art('nur-shut', [-130, -170, 130, 170], function () { P(poly([-105, -145], [105, -145], [105, 145], [-105, 145]), { f: C.brown, s: C.timber, w: 12 }); P(ln([0, -145], [0, 145]), { s: C.timber, w: 9 }); [-90, -40, 10, 60, 110].forEach(function (y) { P(ln([-90, y], [-14, y]), { s: C.timber, w: 6 }); P(ln([14, y], [90, y]), { s: C.timber, w: 6 }); }); });
    var open = HD.art('nur-open', [-240, -190, 240, 190], function () { P(poly([-105, -145], [105, -145], [105, 145], [-105, 145]), { f: C.sky, s: C.timber, w: 12 }); P(ell(40, -76, 32), { f: C.yellow, s: C.orange, w: 5 }); P(cr([[-100, 100], [-40, 70], [30, 96], [100, 66]]), { s: C.green, w: 22 }); [-1, 1].forEach(function (s) { P(poly([112 * s, -145], [200 * s, -170], [200 * s, 168], [112 * s, 145]), { f: C.brown, s: C.timber, w: 9 }); }); });
    var ps = [380, 800, 1220].map(function (x, i) { return bed(x, 720, .82, i); }), wins = [590, 1010].map(function (x) { return HD.add({ art: shut, x: x, y: 300, z: 5, ringR: 130 }); });
    var flo = HD.person(FLO, { x: 1010, y: 735, sc: .82, z: 7 }), nurse = HD.person(Object.assign({}, FLO, { id: 'nur-n2', c: C.brown, hair: C.ink, skin: S[1] }), { x: 590, y: 735, sc: .82, z: 7 });
    var dirt = [[240, 790], [420, 830], [610, 780], [800, 840], [980, 785], [1160, 830], [1340, 790]].map(function (d, i) { return HD.add({ x: d[0], y: d[1], z: 13, art: HD.art('nur-dirt' + i % 3, [-110, -44, 110, 44], function () { P(bumpy(0, 0, 78, 24, .2, 5 + i % 3), { f: '#5d4a30', s: '#4a3a24', w: 6 }); dot(-88, 14, 8, '#5d4a30'); dot(92, -10, 7, '#5d4a30'); }) }); }), fumes = [300, 700, 1140, 1330].map(function (x) { return smellAt(x, 640, 14); });
    await ctx.say('war'); ctx.say('flo');
    var cloth = HD.add({ x: 800, y: 720, z: 50, art: HD.art('nur-brush', [-70, -60, 70, 40], function () { P(poly([-52, -20], [52, -20], [46, 6], [-46, 6]), { f: C.brown, s: C.timber, w: 7 }); for (var i = 0; i < 9; i++) P(ln([-42 + i * 10.5, 8], [-44 + i * 11, 30]), { s: C.straw, w: 6 }); P(cr([[-26, -22], [0, -48], [26, -22]]), { s: C.timber, w: 8 }); }) });
    await HD.rub({ x: 180, y: 730, w: 1240, h: 130, need: 2600, label: 'Scrub the floor', onMove: function (u, dx, dy) {
      cloth.x = 800 + Math.sin(u * 20) * 560; cloth.y = 790 + Math.cos(u * 34) * 26; dirt.forEach(function (d, i) { d.alpha = Math.max(0, Math.min(1, (i + 1.2) - u * 8)); }); if (Math.random() < .35) { HD.puff('steam', cloth.x, cloth.y, { n: 1, up: 60, size: .45, life: 700 }); HD.sound('scribble'); } } });
    HD.remove(dirt.concat(cloth)); ctx.good(800, 760); ps.forEach(function (p) { p.rot = 0; p.pose({ mouth: 'flat' }); }); ctx.say('air'); var left = wins.slice();
    while (left.length) { var w = await HD.tap(left, 'Open the window'); left = left.filter(function (q) { return q !== w; }); w.art = open; HD.sound('whoosh'); HD.pop(w, 260); fumes.splice(0, 2).forEach(function (f) { f.gone = true; }); HD.puff('star', w.x, 420, { n: 5, up: 40, fall: 160 }); }
    ps.slice(0, 2).forEach(better); await ctx.say('better'); await HD.next();
  }

  // ---- 2. Under the floor: kind things help a little, but the drain is the cause
  async function drain(ctx) {
    var k = ctx.scene({ key: 'under', sky: '#e8dfc0', ground: C.soil, groundLine: C.timber, y: 470, maya: [110, 470, .52, 20], theo: [1490, 470, .52, 20], far: function () { [500, 800, 1100].forEach(function (x) { P(poly([x - 56, 150], [x + 56, 150], [x + 56, 290], [x - 56, 290]), { f: C.sky, s: C.timber, w: 9 }); P(ln([x, 150], [x, 290]), { s: C.timber, w: 6 }); }); }, more: function () {
      P(poly([-700, 470], [2300, 470], [2300, 508], [-700, 508]), { f: C.brown, s: C.timber, w: 8 }); P(cr([[60, 742], [70, 590], [160, 552], [800, 546], [1440, 552], [1530, 590], [1540, 742]]) + 'Z', { f: '#574433', s: C.timber, w: 9 }); [[220, 800], [700, 870], [1000, 790], [1330, 850]].forEach(function (s) { P(bumpy(s[0], s[1], 26, 14, .15, 5), { f: C.stone, w: 5 }); }); } });
    var ps = [350, 650, 950].map(function (x, i) { return bed(x, 470, .56, i); }), flo = HD.person(FLO, { x: 1220, y: 470, sc: .56, z: 9 });
    var clean = 0, pipe = HD.add({ x: 80, y: 655, w: 1440, h: 90, z: 6, paint: function (g, t) {
      function wave(c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.moveTo(0, 90); for (var x = 0; x <= 1440; x += 40) g.lineTo(x, 22 + (HD.calm ? 0 : Math.sin(x / 60 + t / 260) * 6)); g.lineTo(1440, 90); g.fill(); g.globalAlpha = 1; }
      wave('#5b6b24', 1); wave('#5fb4ee', clean); g.strokeStyle = C.ink; g.lineWidth = 9; g.strokeRect(-4, 88, 1448, 14); g.fillStyle = '#a8a294'; g.fillRect(-4, 88, 1448, 14); } });
    var lumps = [260, 480, 700, 920, 1140, 1340].map(function (x, i) { return HD.add({ x: x, y: 716, z: 7, art: HD.art('nur-lump' + i % 2, [-70, -60, 70, 30], function () { P(bumpy(0, -8, 48, 30, .2, 5 + i % 2), { f: '#4b4a22', s: C.ink, w: 6 }); }) }); }), fumes = [290, 560, 880, 1060].map(function (x) { return smellAt(x, 450, 16); });
    var tray = HD.art('nur-plate', [-90, -70, 90, 70], function () { P(ell(0, 0, 74, 54), { f: '#ffffff', w: 7, flat: true }); });
    var dish, things = [HD.art('nur-soup', [-60, -70, 60, 50], bowl), HD.art('nur-blanket', [-60, -50, 60, 50], blanket), HD.art('nur-spade', [-50, -70, 50, 60], function () { turn(24, 0, 0, function () { P(ln([0, -58], [0, 10]), { s: C.timber, w: 11 }); P(ln([-15, -58], [15, -58]), { s: C.timber, w: 10 }); P(cr([[-22, 6], [-20, 34], [0, 52], [20, 34], [22, 6]]) + 'Z', { f: C.tin, w: 6 }); }); })].map(function (a, i) { var x = [515, 815, 800][i], y = [415, 425, 822][i]; if (i === 2) dish = HD.add({ art: tray, x: x, y: y, z: 20 }); return HD.add({ art: a, x: x, y: y, z: 30, ringR: 74 }); });
    ctx.say('why');
    var beds = ps.map(function (p) { return HD.add({ x: p.x - 60, y: 330, w: 170, h: 130, z: 1, p: p }); });
    await new Promise(function (ok) { HD.drag({ items: things, labels: ['Hot soup', 'A warm blanket', 'A spade'], targets: beds.concat(pipe), targetLabels: ['The first bed', 'The second bed', 'The third bed', 'The drain under the floor'], accept: function (it, t) { return it === things[2] && t === pipe; },
      onMiss: function (it, t) { if (it === things[2]) { ctx.say('dig2'); return; } var p = t.p || ps[1]; p.pose({ mouth: 'smile' }); HD.wait(1500).then(function () { if (!clean) p.pose({ mouth: 'sad' }); }); HD.move(fumes[1], { sx: 1.5, sy: 1.5 }, 500).then(function () { HD.move(fumes[1], { sx: 1, sy: 1 }, 700); }); ctx.say('kind'); },
      at: function () { return [800, 690]; }, onDrop: function () { things.slice(0, 2).forEach(function (a) { HD.remove(a); }); HD.wait(150).then(ok); } }); });
    HD.remove(things.concat(dish)); var team = [180, 1420].map(function (x, i) { var p = HD.person({ id: 'nur-team' + i, c: i ? C.bronze : C.dkgreen, legs: C.brown, hat: 'flat', hatc: C.brown, skin: S[1 + i], hold: function () { P(ln([0, -50], [0, 90]), { s: C.timber, w: 12 }); P(cr([[-20, 84], [-18, 112], [0, 128], [18, 112], [20, 84]]) + 'Z', { f: C.tin, w: 6 }); } }, { x: x, y: 750, sc: .44, z: 8 }); return i ? p.face(-1) : p; }); ctx.say('team');
    await HD.rub({ x: 100, y: 590, w: 1400, h: 160, need: 3000, label: 'Clean out the drain', onMove: function (u) { clean = Math.max(.01, u); lumps.forEach(function (l, i) { if (l.on && u > (i + 1) / 7) { HD.remove(l); HD.sound('splash'); HD.puff('drop', l.x, 690, { n: 7, up: 260, fall: 600, life: 700 }); team[i % 2].step = (team[i % 2].step + 1) % 4; } }); fumes.forEach(function (f, i) { if (u > (i + 1) / 5) f.gone = true; }); } });
    clean = 1; HD.remove(lumps); team.forEach(function (p) { p.step = 0; p.pose({ mouth: 'grin' }); }); ps.forEach(better); k.maya.cheer(); k.theo.cheer(); ctx.good(800, 620); await ctx.say('fewer'); await HD.next();
  }
  function bowl() { P(cr([[-46, -4], [-36, 34], [36, 34], [46, -4]]) + 'Z', { f: C.brick, w: 7 }); P(ell(0, -4, 46, 12), { f: C.orange, w: 5 }); [-16, 14].forEach(function (x) { P(cr([[x, -22], [x - 8, -36], [x + 6, -46], [x, -58]]), { s: C.grey, w: 5 }); }); }
  function blanket() { P(poly([-46, -4], [46, -4], [46, 34], [-46, 34]), { f: C.purple, w: 7 }); P(cr([[-46, -4], [-40, -30], [40, -30], [46, -4]]) + 'Z', { f: C.purple, w: 7 }); P(ln([-44, 14], [44, 14]), { s: '#ffffff', w: 7 }); }
  function bandage() { P(ell(0, 0, 38, 34), { f: '#ffffff', w: 7 }); P(ell(0, 0, 18, 15), { w: 5 }); P(poly([4, 32], [52, 28], [54, 44], [6, 42]), { f: '#ffffff', w: 6 }); }

  // ---- 3. Florence's chart, slice by slice
  async function chart(ctx) {
    var k = ctx.scene({ key: 'chart', sky: '#dfe7cf', ground: C.floor, groundLine: C.brown, y: 740, maya: [1290, 850, .74], theo: [1470, 850, .74] }), flo = HD.person(FLO, { x: 200, y: 850, sc: .95 });
    flo.pose({ rh: [130, -300] }); k.maya.face(-1);
    var X = 780, Y = 435, BLUE = [170, 250, 310, 290, 190, 95], RED = [70, 105, 90, 75, 55, 45], u = [0, 0, 0, 0, 0, 0];
    HD.add({ x: X, y: Y, z: 5, art: HD.art('nur-paper', [-390, -370, 390, 370], function () { P(poly([-370, -345], [370, -345], [370, 345], [-370, 345]), { f: '#fffaf0', s: C.brown, w: 10, flat: true }); P(ell(0, 0, 318), { s: C.tin, w: 5 }); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; P(ln([0, 0], [Math.cos(a) * 318, Math.sin(a) * 318]), { s: C.tin, w: 5 }); } }) });
    HD.add({ x: X, y: Y, z: 6, paint: function (g) { u.forEach(function (v, i) { if (!v) return; [[BLUE[i], '#3f86e0'], [RED[i], '#e8493c']].forEach(function (r) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r[0] * v, i * Math.PI / 3, (i + 1) * Math.PI / 3); g.closePath(); g.fillStyle = r[1]; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke(); }); }); } });
    var slots = u.map(function (q, i) { var a = (i + .5) * Math.PI / 3; return HD.add({ x: X + Math.cos(a) * 190 - 62, y: Y + Math.sin(a) * 190 - 62, w: 124, h: 124, z: 1, i: i, ringR: 58 }); }), left = slots.slice();
    function card(c, fn, x) { return HD.pop(HD.add({ x: x, y: 688, z: 30, ringR: 108, sx: .84, art: HD.art('nur-card' + c, [-130, -130, 130, 130], function () { P(poly([-108, -108], [108, -108], [108, 108], [-108, 108]), { f: c, w: 9 }); P(ell(0, 0, 84), { f: '#ffffff', w: 6, flat: true }); fn(); }) })); }
    var hurt = await card('#e8493c', function () { P(ln([-52, 26], [46, -26]), { s: C.ink, w: 48 }); P(ln([-52, 26], [46, -26]), { s: S[0], w: 38 }); [-16, 4, 24].forEach(function (x) { P(ln([x - 14, -10 - x * .5 - 10], [x + 4, 24 - x * .5]), { s: '#ffffff', w: 13 }); }); }, 512), ill = await card('#3f86e0', function () { P(ell(0, 0, 56), { f: '#d9e6a8', w: 7 }); dot(-18, -10, 6); dot(18, -10, 6); P(cr([[-20, 24], [0, 12], [20, 24]]), { w: 6 }); P(ln([14, 18], [52, 34]), { s: C.ink, w: 14 }); P(ln([14, 18], [52, 34]), { s: '#ffffff', w: 7 }); dot(54, 35, 9, C.red); [[-28, 6], [-8, 34], [30, 6]].forEach(function (d) { dot(d[0], d[1], 5, C.pink); }); }, 1050);
    ctx.say('chart');
    while (left.length) { var s = await HD.tap(left, 'Colour this slice'); left = left.filter(function (q) { return q !== s; }); (function (i) { var o = { v: .01 }; HD.sound('whoosh'); HD.every(function (dt) { o.v = Math.min(1, o.v + dt / 450); u[i] = 1 - Math.pow(1 - o.v, 3); return o.v >= 1; }); })(s.i); }
    await HD.wait(450);
    ctx.say('ask'); var got = null;
    while (got !== ill) { got = await HD.tap([hurt, ill], ['Wounds, the red slices', 'Illness, the blue slices'], { right: ill }); if (got !== ill) { HD.wobble(got); u.forEach(function (q, i) { HD.wait(i * 110).then(function () { var n = 0; HD.every(function (dt) { n = Math.min(1, n + dt / 380); u[i] = 1 + Math.sin(n * Math.PI) * .06; return n >= 1; }); }); }); ctx.say('look'); } }
    HD.remove(hurt); HD.move(ill, { x: X, y: Y + 210 }, 300); ctx.good(X, 400); flo.cheer(); k.maya.cheer(); k.theo.cheer(); await ctx.say('yes'); await HD.next();
  }

  // ---- 4. The dark ward. Only the lamp shows what is there.
  async function night(ctx) {
    ctx.scene({ key: 'night', sky: '#8f93ad', ground: '#8a7464', groundLine: C.timber, y: 600, far: function () { [330, 1270].forEach(function (x) { P(poly([x - 80, 130], [x + 80, 130], [x + 80, 350], [x - 80, 350]), { f: C.night, s: C.timber, w: 11 }); [[-30, 180], [36, 230], [-10, 300]].forEach(function (s) { dot(x + s[0], s[1], 5, '#ffffff'); }); P(ln([x, 130], [x, 350]), { s: C.timber, w: 8 }); }); } });
    var ps = [260, 620, 980, 1340].map(function (x, i) { var p = bed(x, 660, .8, i); p.rot = 0; p.pose({ shut: true, mouth: 'flat' }); return p; }), P0 = [[210, 640], [430, 610], [700, 655], [980, 610], [1330, 640]];
    var flo = HD.person(FLO, { x: 130, y: 830, sc: .82, z: 30 }), kid = [HD.maya({ x: 20, y: 860, sc: .66, z: 32 }), HD.theo({ x: -80, y: 860, sc: .66, z: 31 })], L = HD.add({ art: lampArt, x: 210, y: 640, z: 38, sx: .62 });
    flo.pose({ rh: [98, -300] }); HD.add({ z: 35, paint: function (g, t) { var f = HD.calm ? 0 : Math.sin(t / 110) * 6, q = g.createRadialGradient(L.x, L.y, 70, L.x, L.y, 390 + f); q.addColorStop(0, 'rgba(255,205,90,.20)'); q.addColorStop(.45, 'rgba(60,48,60,.25)'); q.addColorStop(1, 'rgba(14,16,42,.90)'); g.fillStyle = q; g.fillRect(-1500, -1000, 4600, 3000); } });
    ctx.say('night'); var lastx = 210;
    await HD.trace(P0, { label: 'Carry the lamp along the ward', ink: false, colour: '#ffd98a', near: 110, onMove: function (u, p) {
      L.x = p[0]; L.y = p[1]; flo.x = p[0] - 80; flo.y = 832 + (p[1] - 640) * .3; kid[0].x = p[0] - 205; kid[1].x = p[0] - 300; if (Math.abs(p[0] - lastx) > 38) { lastx = p[0]; flo.step = (flo.step + 1) % 4; kid.forEach(function (c) { c.step = (c.step + 1) % 4; }); HD.sound('step'); }
      ps.forEach(function (b) { if (!b.met && Math.abs(b.x - p[0]) < 110) { b.met = true; b.pose({ shut: false, mouth: 'smile', rh: [100, -390] }); HD.sound('ding'); HD.wait(1600).then(function () { b.pose({ rh: null }); }); } }); } });
    flo.step = 0; kid.forEach(function (c) { c.step = 0; }); ps.forEach(function (b) { b.pose({ shut: false, mouth: 'smile' }); }); await ctx.say('lady'); await HD.next();
  }

  // ---- 5. Mary knocks on doors, and then goes anyway
  async function mary(ctx) {
    var k = ctx.scene({ key: 'doors', sky: '#d8d2c4', ground: '#b5ae9f', groundLine: C.grey, y: 700, maya: [110, 855, .72, 45], theo: [1490, 855, .72, 45], far: function () { P(poly([-700, 60], [2300, 60], [2300, 700], [-700, 700]), { f: '#cbbf9f', s: C.brown, w: 8 }); for (var i = 0; i < 9; i++) P(poly([-560 + i * 340, 110], [-460 + i * 340, 110], [-460 + i * 340, 235], [-560 + i * 340, 235]), { f: '#cfe6ee', s: C.white, w: 9 }); } });
    k.theo.face(-1); var DB = [-130, -400, 130, 14], shut = HD.art('nur-door', DB, function () { P(poly([-108, 0], [-108, -375], [108, -375], [108, 0]), { f: C.stone, w: 9 }); P(poly([-80, 0], [-80, -340], [80, -340], [80, 0]), { f: C.dkgreen, w: 8 }); [-300, -160].forEach(function (y) { [-40, 40].forEach(function (x) { P(poly([x - 26, y], [x + 26, y], [x + 26, y + 110], [x - 26, y + 110]), { w: 5 }); }); }); P(ell(0, -180, 15), { s: C.gold, w: 9 }); }), open = HD.art('nur-dooro', DB, function () { P(poly([-108, 0], [-108, -375], [108, -375], [108, 0]), { f: C.stone, w: 9 }); P(poly([-80, 0], [-80, -340], [80, -340], [80, 0]), { f: '#4a3a2c', w: 8 }); });
    var ds = [480, 860, 1240].map(function (x) { return HD.add({ art: shut, x: x, y: 704, z: 6, ringR: 120 }); }), m = HD.person(MARY, { x: 260, y: 810, sc: .85, z: 30 });
    await ctx.say('mary'); ctx.say('knock'); var left = ds.slice(), n = 0;
    while (left.length) {
      var d = await HD.tap(left, 'Knock on this door'); left = left.filter(function (q) { return q !== d; }); await m.walk(d.x - 130, 480); m.face(1).pose({ rh: [96, -270] }); HD.sound('drum'); await HD.wait(200); HD.sound('drum'); await HD.wait(220); d.art = open; HD.sound('clunk');
      var o = HD.person({ id: 'nur-off' + n, wear: 'suit', c: [C.night, C.dkgrey, C.brown][n], legs: C.ink, tache: [C.grey, null, C.brown][n], hair: [C.grey, C.ink, C.brown][n], skin: S[n % 2] }, { x: d.x, y: 704, sc: .78, z: 7, mouth: 'flat' }); o.pose({ rh: [110, -260] }); var b = o.bubble('No.', 0, { c: C.red }); n++;
      m.pose({ mouth: 'sad', rh: null }); await HD.wait(850); HD.remove([b, o]); d.art = shut; HD.sound('clunk'); }
    k.maya.pose({ mouth: 'sad' }); k.theo.pose({ mouth: 'sad' }); m.pose({ mouth: 'flat' }); await ctx.say('no'); await HD.next();
    // the sea
    ctx.scene({ key: 'sea', sky: '#a9dcf7', ground: C.sea, groundLine: C.blue, y: 590, far: function () { P(cr([[1230, 600], [1290, 500], [1400, 470], [1540, 420], [1800, 440], [2300, 400], [2300, 600]]) + 'Z', { f: '#a9b87a', s: C.dkgreen, w: 8 }); }, more: function () { for (var i = 0; i < 26; i++) { var x = -600 + i * 113, y = 660 + (i * 71) % 230; P(cr([[x - 34, y], [x - 16, y - 13], [x, y], [x + 16, y - 13], [x + 34, y]]), { s: '#1d5fb8', w: 6 }); } } });
    var ship = HD.add({ x: 420, y: 700, z: 20, idle: function (a, t) { a.rot = HD.calm ? 0 : Math.sin(t / 600) * .025; }, art: HD.art('nur-ship', [-300, -480, 300, 60], function () {
      [-110, 90].forEach(function (x) { P(ln([x, -90], [x, -440]), { s: C.timber, w: 15 }); [[-420, 60], [-290, 84]].forEach(function (s) { P(cr([[x - s[1], s[0]], [x + s[1], s[0]], [x + s[1] + 24, s[0] + 56], [x + s[1] - 6, s[0] + 112], [x - s[1], s[0] + 112], [x - s[1] + 18, s[0] + 56], [x - s[1], s[0]]]), { f: '#fffaf0', w: 7 }); }); });
      at(-5, 40, .62, function () { HD.figure(MARY, { mouth: 'grin', lh: [-100, -390] }); }); at(-200, 10, .62, function () { HD.figure(HD.MAYA, { mouth: 'grin' }); }); at(190, 10, .62, function () { HD.figure(HD.THEO, { mouth: 'grin', rh: [80, -330] }); });
      P(cr([[-280, -96], [-220, 20], [-150, 44], [170, 44], [230, 10], [290, -110]]) + 'Z', { f: C.brown, s: C.timber, w: 10 }); P(ln([-262, -52], [262, -58]), { s: C.gold, w: 11 }); [-150, -50, 50, 150].forEach(function (x) { P(ell(x, -10, 14), { f: C.sky, w: 6 }); }); }) });
    var wind = HD.add({ x: 200, y: 215, z: 30, ringR: 150, art: HD.art('nur-wind', [-150, -100, 170, 90], function () { P(cr([[-116, 44], [-128, -4], [-78, -34], [-46, -76], [14, -70], [58, -52], [106, -22], [116, 26], [90, 50], [-116, 44]]), { f: '#ffffff', s: C.sky, w: 8 }); dot(16, -12, 8); dot(60, -12, 8); P(ell(66, 18, 13), { f: '#d9eefa', w: 5 }); dot(4, 14, 9, C.pink); }) });
    ctx.say('own'); await HD.hold({ actor: wind, ms: 3000, ring: true, label: 'Blow the ship along', onHold: function (u, on) { ship.x = 420 + u * 640; if (on && Math.random() < .3) { HD.puff('steam', 330, 240, { n: 1, wind: 620, push: 60, up: -30, size: .6, life: 900 }); } if (on && Math.random() < .05) HD.sound('whoosh'); } });
    HD.sound('bell'); ctx.good(ship.x, 380); await HD.wait(900);
  }

  // ---- 6. The British Hotel
  async function hotel(ctx) {
    var k = ctx.scene({ key: 'camp', sky: '#cfe3ea', ground: '#a98a62', groundLine: C.brown, y: 640, maya: [90, 855, .66, 45], theo: [1510, 700, .66, 9], far: function () { P(cr([[-700, 640], [-200, 480], [200, 560], [700, 430], [1200, 540], [1700, 450], [2300, 640]]) + 'Z', { f: '#b9b58a', s: C.brown, w: 6 }); [1180, 1330].forEach(function (x) { P(poly([x - 70, 640], [x, 510], [x + 70, 640]), { f: '#ffffff', w: 7 }); P(ln([x, 512], [x, 640]), { w: 5 }); }); }, more: function () { [[300, 800], [900, 860], [1250, 760]].forEach(function (m) { P(ell(m[0], m[1], 90, 14), { f: '#8a6e4a', s: '#7a5f3e', w: 5 }); }); } });
    k.theo.face(-1);
    var parts = [HD.art('nur-walls', [-300, -290, 300, 20], function () { P(poly([-260, 0], [-260, -240], [260, -240], [260, 0]), { f: C.brown, s: C.timber, w: 10 }); for (var i = 1; i < 6; i++) P(ln([-255, -i * 40], [255, -i * 40]), { s: C.timber, w: 5 }); P(poly([-190, -70], [-190, -200], [60, -200], [60, -70]), { f: '#4a3322', s: C.timber, w: 9 }); P(poly([120, 0], [120, -190], [212, -190], [212, 0]), { f: C.blue, s: C.timber, w: 9 }); P(poly([-215, -64], [85, -64], [85, -36], [-215, -36]), { f: C.straw, s: C.timber, w: 8 }); [[-160, C.green], [-120, C.red], [-80, C.purple], [10, C.orange], [36, C.sky]].forEach(function (b) { P(poly([b[0] - 11, -70], [b[0] - 11, -112], [b[0] + 11, -112], [b[0] + 11, -70]), { f: b[1], w: 5 }); }); }), HD.art('nur-roof', [-350, -160, 350, 30], function () { P(poly([-320, 0], [-230, -120], [230, -120], [320, 0]), { f: C.tin, w: 10 }); for (var i = 0; i < 9; i++) P(ln([-250 + i * 62, -4], [-190 + i * 47, -116]), { s: C.dkgrey, w: 5 }); }), HD.art('nur-sign', [-270, -60, 270, 60], function () { P(poly([-245, -42], [245, -42], [245, 42], [-245, 42]), { f: '#fff3cf', s: C.timber, w: 9 }); TX('BRITISH HOTEL', 0, 20, { size: 58, c: C.red }); })], at0 = [[510, 700], [510, 470], [510, 412]];
    var mar = HD.person(MARY, { x: 1010, y: 760, sc: .82, z: 30 }), spots = [[390, 640], [510, 420], [510, 400]];
    ctx.say('build');
    for (var i = 0; i < 3; i++) {
      var ghost = HD.add({ art: parts[i], x: at0[i][0], y: at0[i][1], z: 8 + i, alpha: .32 }), nail = HD.add({ x: spots[i][0], y: spots[i][1], z: 40, ringR: 84, art: HD.art('nur-hammer', [-70, -70, 70, 70], function () { turn(-35, 0, 0, function () { P(ln([0, -20], [0, 58]), { s: C.brown, w: 14 }); P(poly([-34, -44], [34, -44], [34, -14], [-34, -14]), { f: C.iron, w: 6 }); }); }) });
      await HD.tap(nail, 'Bang in the nails'); for (var h = 0; h < 2; h++) { HD.move(nail, { rot: -.7 }, 90); await HD.wait(100); HD.move(nail, { rot: .3 }, 70); await HD.wait(90); HD.sound('clunk'); HD.puff('dust', nail.x, nail.y + 20, { n: 3 }); } HD.remove(nail); ghost.alpha = 1; HD.pop(ghost, 260); }
    ctx.good(510, 380); mar.cheer(); await mar.walk(760, 450); HD.remove(mar);
    mar = waist(HD.person(Object.assign({}, MARY, { hold: null }), { x: 450, y: 755, sc: .8, z: 8.5 })); mar.pose({ mouth: 'grin' });
    // she stands at the hatch: the counter hides her skirt
    HD.add({ x: 510, y: 700, z: 8.7, art: HD.art('nur-counter', [-230, -80, 100, 20], function () { P(poly([-215, -64], [85, -64], [85, -36], [-215, -36]), { f: C.straw, s: C.timber, w: 8 }); P(poly([-222, -30], [92, -30], [92, 0], [-222, 0]), { f: C.brown, s: C.brown, w: 4 }); P(ln([-222, 0], [92, 0]), { s: C.timber, w: 9 }); }) });
    var need = [['bowl', bowl], ['blanket', blanket], ['bandage', bandage]], line = [[930, 'flat'], [1120, 'sad'], [1310, 'sad']].map(function (q, i) { var s = HD.person(soldier(i, i === 2 ? { hold: function () { P(ln([-12, -16], [10, -34]), { s: C.red, w: 13 }); } } : {}), { x: 1720 + i * 60, y: 835, sc: .8, z: 25, mouth: q[1] }); s.go = q[0]; s.need = i; return s; });
    line[1].pose({ lh: [-20, -210], rh: [20, -200] }); line[2].pose({ rh: [104, -230] });
    await Promise.all(line.map(function (s) { return s.walk(s.go, 1000); })); line.forEach(function (s, i) { s.face(-1); s.b = s.bubble(need[i][1], 0, { think: true, key: 'nur-need' + i, sc: .8 }); }); if (!HD.calm) HD.wobble(line[1]);
    var items = [2, 0, 1].map(function (n, i) { var a = HD.add({ x: 290 + i * 175, y: 812, z: 42, ringR: 76, sx: 1.15, art: HD.art('nur-give' + n, [-62, -72, 62, 56], need[n][1]), need: n }); HD.pop(a); return a; });
    ctx.say('needs');
    await HD.drag({ items: items, labels: items.map(function (a) { return ['Hot soup', 'A warm blanket', 'A bandage'][a.need]; }), targets: line, targetLabels: ['A hungry soldier', 'A cold soldier', 'A soldier with a hurt arm'], near: 70, once: true, accept: function (it, s) { return it.need === s.need; }, at: function (it, s) { return [s.x, 690]; },
      onMiss: function (it, s) { if (s.b) HD.wobble(s.b); ctx.say('miss'); }, onDrop: function (it, s) { HD.remove(s.b); s.pose({ mouth: 'grin' }); HD.jump(s, 24); HD.sound('ding'); return HD.wait(300); } });
    k.maya.cheer(); k.theo.cheer(); await ctx.say('field'); await HD.next();
  }

  // ---- 7. Forgotten, and remembered
  function portrait(key, look, bg) { return HD.art(key, [-190, -230, 190, 230], function () { P(poly([-160, -200], [160, -200], [160, 200], [-160, 200]), { f: bg, w: 0 }); at(0, 470, 1.32, function () { HD.figure(Object.assign({}, look, { hold: null }), { mouth: 'smile' }); }); P(poly([-168, -208], [168, -208], [168, 208], [-168, 208]), { s: C.ink, w: 34 }); P(poly([-168, -208], [168, -208], [168, 208], [-168, 208]), { s: C.gold, w: 25 }); }); }
  async function remember(ctx) {
    var k = ctx.scene({ key: 'wall', sky: '#a9cfc4', ground: C.floor, groundLine: C.brown, y: 720, maya: [170, 850, .8], theo: [1430, 850, .8] });
    HD.add({ art: portrait('nur-pf', FLO, '#f2d9a8'), x: 480, y: 380, z: 6 }); var pm = HD.add({ art: portrait('nur-pm', MARY, '#bfe3f5'), x: 1120, y: 380, z: 6 }), clear = 0;
    var dust = HD.add({ x: 1120, y: 380, z: 7, art: HD.art('nur-dust', [-215, -255, 215, 255], function () { for (var i = 0; i < 24; i++) P(bumpy(-150 + (i % 4) * 100, -200 + Math.floor(i / 4) * 80, 74, 56, .12, 6), { f: '#a39a88', s: '#a39a88', w: 3 }); P(ln([-190, -120], [-110, -230]), { s: '#ffffff', w: 4 }); P(ln([-190, -170], [-150, -230]), { s: '#ffffff', w: 4 }); P(cr([[-190, -140], [-150, -160], [-126, -210]]), { s: '#ffffff', w: 4 }); }, { frames: 1 }) }); dust.alpha = .93;
    ctx.say('forgot');
    await HD.rub({ x: 940, y: 160, w: 360, h: 440, need: 2600, label: 'Rub the dust off Mary’s picture', onMove: function (u) { dust.alpha = .93 * (1 - u); if (Math.random() < .4) { HD.puff('dust', 1120 + (Math.random() - .5) * 300, 380 + (Math.random() - .5) * 360, { n: 1, up: 40, fall: 200 }); HD.sound('scribble'); } } });
    HD.remove(dust); HD.wobble(pm); ctx.good(1120, 380); k.maya.cheer(); k.theo.cheer();
    var st = HD.add({ x: 800, y: 790, z: 12, art: HD.art('nur-statue', [-150, -520, 150, 20], function () { at(0, -110, .92, function () { HD.figure({ wear: 'dress', c: '#8a7a5e', skin: '#a08d6c', hair: '#6d5f48', do: 'bun', scarf: '#8a7a5e', sleeve: '#8a7a5e', shoes: '#6d5f48', hold: function () { P(poly([-30, 6], [30, 6], [34, 54], [-34, 54]), { f: '#6d5f48', w: 6 }); } }, { mouth: 'smile' }); }); P(poly([-116, 0], [-104, -112], [104, -112], [116, 0]), { f: C.stone, w: 9 }); TX('2016', 0, -34, { size: 62, c: C.ink }); }) }); HD.pop(st, 600);
    await ctx.say('statue'); await HD.next();
  }

  var concertina = function () { [[-60, C.red], [44, C.red]].forEach(function (e) { P(poly([e[0], -36], [e[0] + 18, -36], [e[0] + 18, 48], [e[0], 48]), { f: e[1], w: 6 }); }); P(ln([-40, -32], [-28, 44], [-14, -32], [0, 44], [14, -32], [28, 44], [42, -32]), { s: C.bronze, w: 11 }); [[-48, -62], [10, -68], [58, -58]].forEach(function (n) { P(ell(n[0], n[1], 9, 7), { f: C.ink, w: 3 }); P(ln([n[0] + 8, n[1]], [n[0] + 8, n[1] - 20]), { w: 5 }); }); };
  HD.place({
    slug: 'nurses',
    L: {
      q: 'I found this funny folding thing. What do you think it’s for?', guess: 'It’s a paper concertina! Squeeze it, and it plays a tune!',
      war: 'Britain is fighting a war, far away. Some soldiers are hurt, and many more are ill.', flo: 'This is Florence Nightingale, with her nurses. The hospital is so dirty! Scrub the floor!', air: 'Phew, what a smell! Open the windows.', better: 'That’s a bit better. But lots of the soldiers are still very ill. Why?',
      why: 'The smell comes from under the floor! Drag what will help the most.', kind: 'That’s kind, and it helps a bit. But something dirty is still making him ill.', dig2: 'A spade! Where is the dirty mess?', team: 'It’s the dirty drain! A team came to clean it. Help them scrub!', fewer: 'Clean water and clean air! Now far fewer soldiers died.',
      chart: 'Florence drew a chart. Blue means ill. Red means hurt. Tap every slice!', ask: 'So what harmed more soldiers, wounds or illness?', look: 'Look again. Is there more red, or more blue?', yes: 'Illness! Her chart helped to show people that hospitals must be clean.',
      night: 'At night, Florence walked past all the beds with her folding lantern. Can you light the way?', lady: 'People called her the Lady with the Lamp.',
      mary: 'This is Mary Seacole, from Jamaica. She is a good nurse, and she wants to help the soldiers too.', knock: 'Help Mary knock on the doors and ask.', no: 'They all said no. Mary wondered if it was because her skin was brown. How unfair!', own: 'But Mary didn’t give up. She paid to go by herself! Blow her ship along.',
      build: 'She opened the British Hotel, close to the war. Help her build it!', needs: 'It was a shop, a kitchen and a place to get help. What does each soldier need?', miss: 'Look at his picture. What is he thinking of?', field: 'Mary even went out to the battlefield, to help people who were hurt.',
      forgot: 'For many years, lots of people forgot about Mary. Rub the dust off her picture!', statue: 'Now we remember her! In 2016 her statue went up at a London hospital. Florence began a nursing school there.',
      clue: 'How do we know? Which of these could be real clues from then?', c1: 'Florence’s folding lantern. It is in a museum.', c2: 'An electric torch.', c2no: 'It can’t be! They only had candles and lamps.', c3: 'Mary’s book, all about her adventures.', c4: 'Florence’s chart, coloured in blue and red.',
      answer: 'So it isn’t a concertina, Theo! It’s a folding lantern, with a candle inside.', end: 'Florence and Mary. Two brave nurses, and we remember them both.'
    },
    ask: { thing: HD.art('nur-lampbig', [-170, -290, 170, 240], function () { at(0, 10, 2.05, lamp); }), y: 420, q: 'q', guess: 'guess', guessPic: concertina },
    steps: [ward, drain, chart, night, mary, hotel, remember],
    clues: { say: 'clue', cards: [
      { label: 'A folding lantern', say: 'c1', real: true, pic: function () { at(0, 18, 1.12, lamp); } },
      { label: 'An electric torch', say: 'c2', real: false, why: 'c2no', pic: function () { P(poly([30, -40], [150, -100], [150, 100], [30, 40]), { f: '#fff3a0', s: C.gold, w: 5 }); P(poly([-130, -26], [-20, -26], [-20, 26], [-130, 26]), { f: C.red, w: 8 }); P(poly([-20, -28], [30, -50], [30, 50], [-20, 28]), { f: C.dkgrey, w: 8 }); P(poly([-90, -36], [-58, -36], [-58, -24], [-90, -24]), { f: C.yellow, w: 5 }); } },
      { label: 'Mary’s book', say: 'c3', real: true, pic: function () { P(poly([-96, -122], [96, -122], [96, 122], [-96, 122]), { f: C.brick, w: 9 }); P(ln([-74, -120], [-74, 120]), { s: '#6d2a1c', w: 8 }); P(ell(14, -18, 64, 74), { f: '#fff3cf', w: 6 }); at(14, 196, .66, function () { HD.figure(Object.assign({}, MARY, { hold: null }), {}); }); P(poly([-66, 54], [92, 54], [92, 118], [-66, 118]), { f: C.brick, w: 0 }); TX('MARY', 12, 104, { size: 48, c: '#fff3cf' }); } },
      { label: 'Florence’s chart', say: 'c4', real: true, pic: function () { P(poly([-150, -122], [150, -122], [150, 122], [-150, 122]), { f: '#fffaf0', s: C.brown, w: 7, flat: true }); [62, 90, 112, 104, 72, 44].forEach(function (r, i) { [[r, '#3f86e0'], [r * .34, '#e8493c']].forEach(function (q) { var p = [[0, 0]]; for (var n = 0; n <= 4; n++) { var a = (i + n / 4) * Math.PI / 3; p.push([Math.cos(a) * q[0], Math.sin(a) * q[0]]); } P(poly.apply(null, p), { f: q[1], w: 5 }); }); }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
