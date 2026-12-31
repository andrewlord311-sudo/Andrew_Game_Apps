/* The Gunpowder Plot, 1605, and Bonfire Night. Facts: channel/projects/history-world/research/facts/gunpowder.md
   What the child does: meets the King and a family treated unfairly, listens to the secret plan, reads the warning letter by candlelight and decides who should see it,
   searches the dark cellar with a lantern, runs with the news so bonfires are lit, sorts a clue from a rhyme, then makes a safe firework picture.
   Fair to both sides: the King's rules were unfair to Catholic families, and a small group's plan to hurt people was very wrong. */
(function () {
  var A = function (k, b, f, o) { return HD.art('gunpowder-' + k, b, f, o); }, S = HD.SKIN;
  // ---- drawing
  function barrel(x, y, s) { at(x, y, s || 1, function () { P(cr([[-40, -106], [-54, -54], [-40, 0], [40, 0], [54, -54], [40, -106], [-40, -106]]), { f: C.brown, s: C.timber, w: 7 }); [-16, 14].forEach(function (d) { P(ln([d, -98], [d * 1.2, -4]), { s: C.timber, w: 4 }); }); P(ln([-46, -84], [46, -84]), { s: C.iron, w: 10 }); P(ln([-46, -24], [46, -24]), { s: C.iron, w: 10 }); P(ell(0, -106, 40, 10), { f: '#c08a4a', s: C.timber, w: 6 }); }); }
  function lantern(s, lit) { at(0, 0, s || 1, function () { P(cr([[-22, -132], [-20, -164], [0, -176], [20, -164], [22, -132]]), { s: C.ink, w: 8 }); P(poly([-44, 0], [-44, -96], [44, -96], [44, 0]), { f: C.iron, w: 7 }); P(poly([-50, -96], [-20, -134], [20, -134], [50, -96]), { f: C.iron, w: 7 }); P(poly([-24, -14], [-24, -82], [24, -82], [24, -14]), { f: lit === false ? '#d9c48c' : '#ffe27a', s: C.ink, w: 6 }); P(ln([0, -16], [0, -42]), { s: C.cream, w: 12 }); if (lit !== false) P(tear(0, -44, 9, 28), { f: C.orange, s: C.red, w: 4 }); P(ln([-50, 0], [50, 0]), { w: 11 }); }); }
  function letter(w, h, lines) { P(poly([-w / 2, -h / 2], [w / 2, -h / 2 - 6], [w / 2 - 6, h / 2], [-w / 2 + 6, h / 2 + 4]), { f: '#f1e2bb', s: C.brown, w: 8 }); P(ln([-w / 2 + 6, -h / 6], [w / 2 - 6, -h / 6]), { s: '#d9c48c', w: 4 }); P(ln([-w / 2 + 6, h / 6], [w / 2 - 6, h / 6]), { s: '#d9c48c', w: 4 }); if (lines) for (var i = 0; i < lines; i++) script(-w * .38, w * .38 - (i === lines - 1 ? w * .3 : 0), -h * .34 + i * h * .68 / (lines - 1), h * .045); }
  function script(l, r, y, a) { var p = [], n = Math.round((r - l) / (a * 1.1)); for (var i = 0; i <= n; i++) p.push([l + (r - l) * i / n, y + (i % 2 ? -a : a * .6) * (i % 7 === 3 ? 1.9 : i % 5 === 0 ? .4 : 1)]); P(cr(p), { s: '#3a2a1c', w: Math.max(4, a * .42) }); }
  function parliament() { // the old palace: a long hall by the river, with no clock tower
    P(poly([-330, 0], [-330, -170], [330, -170], [330, 0]), { f: '#d8cdb4', s: '#6e6047', w: 9 }); P(poly([-350, -166], [-300, -270], [300, -270], [350, -166]), { f: C.slate, s: C.ink, w: 9 });
    [-255, -155, 155, 255].forEach(function (x) { P(cr([[x - 24, -40], [x - 24, -110], [x, -142], [x + 24, -110], [x + 24, -40], [x - 24, -40]]), { f: '#cfe6ee', s: '#6e6047', w: 7 }); P(ln([x, -44], [x, -132]), { s: '#6e6047', w: 4 }); });
    P(poly([-105, 0], [-105, -200], [0, -330], [105, -200], [105, 0]), { f: '#e6dcc4', s: '#6e6047', w: 9 }); P(cr([[-52, -112], [-46, -178], [0, -226], [46, -178], [52, -112], [-52, -112]]), { f: '#cfe6ee', s: '#6e6047', w: 7 }); [-18, 18].forEach(function (x) { P(ln([x, -116], [x, -200]), { s: '#6e6047', w: 4 }); }); P(cr([[-36, 0], [-36, -56], [0, -88], [36, -56], [36, 0]]), { f: C.brown, s: C.timber, w: 7 });
    [-105, 105].forEach(function (x) { P(poly([x - 20, 0], [x - 20, -226], [x, -282], [x + 20, -226], [x + 20, 0]), { f: '#d8cdb4', s: '#6e6047', w: 7 }); });
  }
  var PARL = A('parliament', [-370, -350, 370, 16], parliament);
  var KING = { id: 'gp-king', wear: 'coat', c: C.purple, c2: C.gold, cloak: C.red, legs: C.white, ruff: C.white, hat: 'crown', hair: '#8a5a2b', beard: '#8a5a2b' };
  var GUY = { id: 'gp-guy', wear: 'coat', c: '#4b4560', c2: C.white, cloak: '#2f2b3d', legs: C.brown, shoes: C.timber, hat: 'tall', hatc: '#3a3444', hair: '#7a3a1a', beard: '#7a3a1a' };
  var LORD = { id: 'gp-lord', wear: 'coat', c: C.dkgreen, legs: C.dkgrey, ruff: C.white, hair: C.ink, beard: C.ink, do: 'short' };
  var MAN = { id: 'gp-kman', wear: 'coat', c: C.red, legs: C.white, ruff: C.white, hat: 'soft', hatc: C.ink, hair: C.brown, tache: C.brown, holdKey: 'pole', hold: function () { P(ln([0, 140], [0, -240]), { s: C.timber, w: 10 }); P(tear(0, -228, 12, 60), { f: C.tin, w: 5 }); P(cr([[4, -232], [38, -250], [42, -196], [4, -204]]), { f: C.tin, w: 5 }); } };

  // ---- 1. Who is who, and a secret plan
  async function london(ctx) {
    var k = ctx.scene({ key: 'london', sky: '#c3dff0', ground: '#cdb98c', groundLine: C.brown, y: 650, maya: [690, 868, .68, 45], theo: [900, 868, .68, 45], far: function () { [[60, 150], [1390, 170], [1550, 150]].forEach(function (h) { HD.draw.wood(h[0], 654, 130, h[1] + 40); }); } });
    var parl = HD.add({ art: PARL, x: 800, y: 660, z: 6, sx: 1.08 }), sc = .74, king = HD.person(KING, { x: 280, y: 760, sc: sc }), dad = HD.person({ id: 'gp-dad', wear: 'coat', c: C.blue, c2: C.white, legs: C.brown, hair: C.brown }, { x: 1230, y: 760, sc: sc, mouth: 'flat' }); HD.person({ id: 'gp-mum', wear: 'gown', c: '#a8562f', c2: C.cream, hat: 'bonnet' }, { x: 1355, y: 760, sc: sc, mouth: 'flat' }); HD.person({ id: 'gp-kid', kid: true, wear: 'dress', c: C.dkgreen, hat: 'bonnet', hair: C.brown }, { x: 1118, y: 760, sc: sc * .82, mouth: 'flat' });
    parl.ringR = 150; king.ringR = 130; dad.ringR = 130; ctx.say('london');
    await ctx.look([
      { a: king, label: 'King James', say: 'james', act: function () { HD.sound('fanfare'); king.pose({ rh: [100, -350] }); return HD.jump(king, 16); } },
      { a: parl, label: 'Parliament', say: 'parl', act: function (a) { HD.sound('bell'); return HD.wobble(a); } },
      { a: dad, label: 'A Catholic family', say: 'family', stand: 890, act: function () { dad.bubble(function () { P(poly([-52, -20], [0, -66], [52, -20], [52, 60], [-52, 60]), { f: C.cream, w: 7 }); P(ln([0, -68], [0, -90]), { s: C.brown, w: 7 }); P(ln([-9, -81], [9, -81]), { s: C.brown, w: 7 }); P(cr([[-24, 60], [-24, 6], [0, -16], [24, 6], [24, 60]]), { f: C.brown, s: C.timber, w: 6 }); P(cr([[-11, 28], [-11, 12], [0, 5], [11, 12], [11, 28]]), { s: C.iron, w: 6 }); P(poly([-17, 26], [17, 26], [17, 50], [-17, 50]), { f: C.gold, w: 5 }); }, 6000, { key: 'gp-fam', think: true }); return HD.wobble(dad); } }
    ], { kids: k, min: 3 });
    // the plan, whispered by candlelight
    k = ctx.scene({ key: 'whisper', sky: '#4a3a34', ground: '#5d4836', groundLine: C.timber, y: 700, maya: [180, 850, .74, 45], theo: [320, 850, .74, 45], far: function () { for (var i = 0; i < 12; i++) P(ln([-650 + i * 270, -480], [-650 + i * 270, 700]), { s: '#3a2c26', w: 11 }); P(poly([1330, 170], [1500, 170], [1500, 360], [1330, 360]), { f: C.night, s: C.timber, w: 12 }); P(ln([1415, 170], [1415, 360]), { s: C.timber, w: 8 }); } });
    k.maya.pose({ mouth: 'oh', rh: [54, -250] }); k.theo.pose({ mouth: 'oh' });
    HD.add({ z: 19, paint: function (g, t) { var r = 330 + (HD.calm ? 0 : Math.sin(t / 130) * 8), q = g.createRadialGradient(900, 560, 20, 900, 560, r); q.addColorStop(0, 'rgba(255,220,120,.5)'); q.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = q; g.fillRect(540, 200, 720, 720); } });
    var men = [[{ id: 'gp-p1', wear: 'coat', c: '#5b6470', legs: C.dkgrey, hat: 'tall', hatc: C.brown, hair: C.brown, beard: C.brown }, 700], [{ id: 'gp-cat', wear: 'coat', c: '#7c3040', ruff: C.white, legs: C.dkgrey, hair: C.ink, beard: C.ink }, 840], [GUY, 985], [{ id: 'gp-p4', wear: 'coat', c: C.dkgreen, legs: C.brown, hat: 'soft', hatc: C.dkgrey, hair: '#c9762c', tache: '#c9762c' }, 1120]].map(function (m, i) { return HD.person(m[0], { x: m[1], y: i % 3 ? 760 : 776, sc: .82, z: 20, mouth: 'flat' }); });
    HD.add({ x: 900, y: 810, z: 24, art: A('table', [-260, -210, 260, 20], function () { [-190, 190].forEach(function (x) { P(ln([x, -100], [x, 6]), { s: C.timber, w: 22 }); }); P(poly([-240, -92], [-215, -128], [215, -128], [240, -92]), { f: C.brown, s: C.timber, w: 9 }); P(ln([0, -122], [0, -156]), { s: C.cream, w: 16 }); P(tear(0, -160, 10, 32), { f: C.orange, s: C.yellow, w: 4 }); }) });
    ctx.say('secret'); var b = null, plan = function () { at(-16, 40, .25, parliament); at(56, 66, .5, function () { barrel(0, 0, 1); barrel(-92, 0, 1); }); };
    await HD.hold({ x: 640, y: 380, w: 540, h: 400, ms: 1500, ring: false, label: 'Press and hold, to listen', onHold: function (u, on) { if (on && !b) { b = men[1].bubble(plan, 0, { key: 'gp-plan', w: 260, h: 200, sc: 1.15 }); HD.sound('paper'); } if (b) b.alpha = .25 + u * .75; men.forEach(function (m, i) { m.pose({ look: on ? (i < 2 ? 1 : -1) : 0, mouth: on && Math.floor(HD.now() / 220 + i) % 3 === 0 ? 'oh' : 'flat' }); }); } });
    await ctx.say('plan'); await ctx.say('most'); await HD.next();
  }

  // ---- 2. The letter with no name
  async function warning(ctx) {
    var k = ctx.scene({ key: 'letter', sky: '#54423c', ground: '#6b513b', groundLine: C.timber, y: 690, maya: [585, 866, .66, 45], theo: [1010, 866, .66, 45], far: function () { for (var i = 0; i < 12; i++) P(ln([-650 + i * 270, -480], [-650 + i * 270, 690]), { s: '#443430', w: 11 }); } });
    var lord = HD.person(LORD, { x: 150, y: 790, sc: .82, z: 20 }), page = A('page', [-330, -240, 330, 240], function () { letter(600, 420); }), L = HD.add({ x: 800, y: 350, z: 20, art: page }), rows = [0, 1, 2].map(function (i) { return HD.add({ x: 800, y: 350, z: 21, alpha: .06, art: A('row' + i, [-300, -230, 300, 230], function () { script(-245, 245, -138 + i * 104, 20); script(-245, i === 2 ? -40 : 225, -92 + i * 104, 17); if (i === 2) TX('?', 160, 150, { size: 100, c: C.red }); }) }); });
    var cd = HD.add({ x: 540, y: 215, z: 45, art: A('candle', [-40, -80, 40, 120], function () { P(poly([-15, 90], [-15, 8], [15, 8], [15, 90]), { f: C.cream, w: 6 }); P(tear(0, 4, 13, 42), { f: C.orange, s: C.yellow, w: 5 }); P(ln([-32, 94], [32, 94]), { s: C.bronze, w: 13 }); }) }), dark = { v: .6 };
    HD.add({ z: 40, paint: function (g, t) { if (dark.v < .01) return; var q = g.createRadialGradient(cd.x, cd.y - 20, 40, cd.x, cd.y - 20, 330 + (HD.calm ? 0 : Math.sin(t / 130) * 8)); q.addColorStop(0, 'rgba(255,214,110,.16)'); q.addColorStop(.35, 'rgba(60,40,30,.12)'); q.addColorStop(1, 'rgba(20,12,24,' + dark.v + ')'); g.fillStyle = q; g.fillRect(-1300, -1300, 4200, 4200); } });
    ctx.say('dark');
    await HD.trace([[545, 215], [1050, 215], [1050, 318], [550, 318], [550, 424], [1040, 424]], { label: 'Move the candle along the letter', ink: false, z: 41, onMove: function (u, p) { cd.x = p[0]; cd.y = p[1] + 14; rows.forEach(function (r, i) { r.alpha = Math.max(r.alpha, Math.min(1, u * 3.3 - i * 1.1 + .06)); }); if (Math.random() < .12) HD.sound('paper'); } });
    rows.forEach(function (r) { r.alpha = 1; }); HD.move(dark, { v: 0 }, 600); HD.move(cd, { x: 330, y: 640 }, 500); k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' }); await ctx.say('warn');
    // who should see it?
    HD.remove(rows); HD.remove(cd); L.art = A('small', [-120, -90, 120, 90], function () { letter(210, 150, 4); }); HD.pop(L); HD.move(L, { x: 780, y: 560 }, 300);
    var chest = HD.add({ x: 400, y: 780, z: 18, art: A('chest', [-150, -190, 150, 16], function () { P(poly([-128, 0], [-128, -92], [128, -92], [128, 0]), { f: C.brown, s: C.timber, w: 9 }); P(cr([[-132, -92], [-124, -150], [0, -170], [124, -150], [132, -92], [-132, -92]]), { f: '#a06a34', s: C.timber, w: 9 }); [-80, 80].forEach(function (x) { P(ln([x, -156], [x, -4]), { s: C.iron, w: 12 }); }); P(poly([-20, -104], [20, -104], [20, -62], [-20, -62]), { f: C.gold, s: '#9c7a10', w: 6 }); dot(0, -80, 6); }) });
    var man = HD.person(MAN, { x: 1290, y: 790, sc: .82, z: 20 }); man.pose({ lh: [-110, -240] }); HD.pop(chest); ctx.say('who');
    await HD.drag({ items: [L], labels: ['The secret letter'], targets: [chest, man], targetLabels: ['Hide it in the chest', 'Show it to the King’s men'], showTargets: true, near: 110, accept: function (it, t) { return t === man; }, at: function () { return [1190, 600]; }, onMiss: function () { ctx.say('hide'); HD.sound('clunk'); HD.wobble(chest); k.theo.pose({ mouth: 'oh' }); }, onDrop: function (it) { it.z = 30; HD.move(it, { sx: .6, sy: .6 }, 200); man.pose({ mouth: 'wow' }); lord.pose({ mouth: 'smile' }); return HD.jump(man, 24); } });
    ctx.good(1290, 560); await ctx.say('show'); await HD.next();
  }

  // ---- 3. The cellar. The light goes where the finger goes.
  async function cellar(ctx) {
    var k = ctx.scene({ key: 'cellar', sky: '#8d8272', ground: '#6b5d4c', groundLine: '#3d342a', y: 700, maya: [110, 872, .62, 75], theo: [240, 872, .62, 75], far: function () {
      for (var y = 0; y < 15; y++) for (var x = 0; x < 20; x++) P(poly([-700 + x * 152 + (y % 2) * 70, -470 + y * 80], [-560 + x * 152 + (y % 2) * 70, -470 + y * 80], [-560 + x * 152 + (y % 2) * 70, -400 + y * 80], [-700 + x * 152 + (y % 2) * 70, -400 + y * 80]), { s: '#776c5c', w: 5 });
      [100, 800, 1500].forEach(function (x) { P(poly([x - 46, 704], [x - 40, 330], [x + 40, 330], [x + 46, 704]), { f: '#a59a86', s: '#4c4337', w: 9 }); }); [450, 1150].forEach(function (x) { P(cr([[x - 312, 340], [x - 250, 190], [x, 110], [x + 250, 190], [x + 312, 340]]), { s: '#4c4337', w: 34 }); P(cr([[x - 312, 340], [x - 250, 190], [x, 110], [x + 250, 190], [x + 312, 340]]), { s: '#a59a86', w: 20 }); }); } });
    HD.add({ x: 400, y: 740, z: 10, art: A('coal', [-160, -150, 160, 16], function () { P(cr([[-140, 6], [-90, -66], [0, -118], [90, -70], [140, 6], [-140, 6]]), { f: '#3a3a40', w: 9 }); [[-70, -22], [-14, -62], [40, -26], [-24, -16], [78, -18], [26, -80]].forEach(function (p) { P(bumpy(p[0], p[1], 21, 16, .12, 5), { f: '#55555e', w: 5 }); }); }) });
    var guy = HD.person(GUY, { x: 800, y: 770, sc: .86, z: 12, mouth: 'flat' }), logs = [];
    [-108, 0, 108].forEach(function (d) { HD.add({ x: 1190 + d, y: 762, z: 13, art: A('barrel', [-66, -126, 66, 10], function () { barrel(0, 0, 1); }) }); });
    [[-90, 745], [90, 745], [-60, 700], [100, 702], [-20, 655], [40, 615]].forEach(function (p, i) { logs.push(HD.add({ x: 1190 + p[0], y: p[1], z: 14 + i, rot: (i % 2 ? .06 : -.07), ringR: 62, art: A('log' + i % 2, [-130, -36, 130, 36], function () { P(poly([-108, -24], [104, -24], [104, 24], [-108, 24]), { f: C.brown, s: C.timber, w: 8 }); P(ell(106, 0, 17, 25), { f: '#e0b878', s: C.timber, w: 6 }); P(ell(106, 0, 7, 11), { s: C.timber, w: 3 }); P(ln([-84, -6], [-20, -9]), { s: C.timber, w: 4 }); P(ln([10, 9], [70, 6]), { s: C.timber, w: 4 }); }) })); });
    var lamp = HD.add({ x: 230, y: 500, z: 70, sx: .85, art: A('lamp', [-70, -190, 70, 16], function () { lantern(1); }) }), light = { r: 235, d: .93 };
    HD.add({ z: 60, paint: function (g, t) { if (light.d < .02) return; var r = light.r + (HD.calm ? 0 : Math.sin(t / 140) * 6), x = lamp.x, y = lamp.y - 40, q = g.createRadialGradient(x, y, r * .25, x, y, r * 1.35); q.addColorStop(0, 'rgba(255,205,90,.14)'); q.addColorStop(.5, 'rgba(30,20,30,.2)'); q.addColorStop(1, 'rgba(14,10,24,' + light.d + ')'); g.fillStyle = q; g.fillRect(-1400, -1400, 4400, 4400); } });
    ctx.say('cellar');
    var finds = [{ x: 400, y: 690, say: 'coal' }, { x: 800, y: 590, say: 'man', act: function () { guy.pose({ mouth: 'oh', lh: [-110, -300], rh: [110, -300] }); return HD.jump(guy, 22); } }, { x: 1190, y: 660, say: 'wood' }];
    await new Promise(function (ok) {
      var left = finds.slice(), busy = false, near = 0, goal = null, pad = HD.add({ x: 0, y: 90, w: 1600, h: 790, z: 1 });
      function unit(e) { var o = HD.toClient(0, 0), p = HD.toClient(1000, 0), s = (p[0] - o[0]) / 1000; return [(e.clientX - o[0]) / s, (e.clientY - o[1]) / s]; }
      var h = HD.hot(pad, 'Move the lantern', { ring: false, down: function (e, hh) {
        function mv(ev) { var p = unit(ev); goal = [Math.max(70, Math.min(1530, p[0])), Math.max(200, Math.min(850, p[1] + 50))]; HD.poke(); } mv(e);
        function up() { hh.b.removeEventListener('pointermove', mv); hh.b.removeEventListener('pointerup', up); hh.b.removeEventListener('pointercancel', up); } hh.b.addEventListener('pointermove', mv); hh.b.addEventListener('pointerup', up); hh.b.addEventListener('pointercancel', up); } });
      h.b.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && left[0]) { e.preventDefault(); HD.poke(); goal = [left[0].x, left[0].y + 40]; } });
      HD.hint(function () { return busy || !left.length ? null : { path: [[lamp.x, lamp.y - 60], [left[0].x, left[0].y]] }; });
      HD.every(function (dt) {
        if (goal) { var f = Math.min(1, dt / 70); lamp.x += (goal[0] - lamp.x) * f; lamp.y += (goal[1] - lamp.y) * f; lamp.rot = Math.max(-.3, Math.min(.3, (goal[0] - lamp.x) / 500)); }
        if (busy) return false;
        var hit = left.filter(function (z) { return Math.hypot(z.x - lamp.x, z.y - lamp.y + 50) < 135; })[0]; near = hit ? near + dt : 0;
        if (near > 260) { near = 0; busy = true; left = left.filter(function (z) { return z !== hit; }); ctx.good(hit.x, hit.y); HD.sound('ding'); var last = !left.length; goal = [hit.x - 165, hit.y + 70]; if (last) { HD.hint(null); HD.unhot(h); }
          Promise.all([hit.act && hit.act(), ctx.say(hit.say)]).then(function () { busy = false; if (last) ok(); }); return last; }
        return false; });
    });
    HD.move(lamp, { x: 1010, y: 640, rot: 0 }, 400); HD.move(light, { r: 420 }, 500); ctx.say('logs');
    var up = logs.slice().reverse(); while (up.length) { var g = await HD.tap(up, up.map(function () { return 'Lift this log'; })); up = up.filter(function (z) { return z !== g; }); HD.sound('clunk'); g.z = 40; HD.move(g, { x: g.x + (g.x < 1190 ? -160 : 190), y: 850, rot: (g.x < 1190 ? -1 : 1) * 1.2, alpha: 0 }, 480, 'in'); HD.puff('dust', g.x, g.y, { n: 3 }); }
    HD.sound('drum'); HD.move(light, { d: .1, r: 900 }, 700); HD.move(lamp, { x: 610, y: 815 }, 700); var bs = []; for (var i = 0; i < 33; i++) bs.push(HD.add({ x: 215 + (i % 11) * 117, y: 700 - Math.floor(i / 11) * 82, z: 6 - Math.floor(i / 11), sx: .74, alpha: 0, art: A('barrel', [-66, -126, 66, 10], function () { barrel(0, 0, 1); }) }));
    bs.forEach(function (b, i) { HD.wait(300 + i * 34).then(function () { b.alpha = 1; if (i % 4 === 0) HD.sound('snap'); }); }); k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' }); await HD.wait(500); await ctx.say('barrels');
    var g1 = HD.person(MAN, { x: 1660, y: 800, sc: .86, z: 30 }); await g1.walk(960, 1100); g1.face(-1); guy.pose({ lh: null, rh: null, mouth: 'flat' }); k.maya.cheer(); k.theo.cheer(); await ctx.say('fawkes'); await HD.next();
  }

  // ---- 4. Run with the news
  async function news(ctx) {
    var k = ctx.scene({ key: 'news', sky: '#6a6aa0', ground: '#8a7a5c', groundLine: C.timber, y: 640, more: function () { for (var i = 0; i < 16; i++) P(ell(-600 + i * 180, 730 + (i % 3) * 50, 25, 8), { s: '#6d5f45', w: 4 }); } });
    [90, 285, 480, 675, 870, 1065, 1260, 1455].forEach(function (x, i) { HD.add({ x: x, y: 650, z: 6, sx: 1.18, art: A('home' + i % 3, [-110, -320, 110, 14], function () { HD.draw.wood(0, 0, 122, 180 + (i % 3) * 14, { lit: true, wall: ['#d8c49a', '#cbb68a', '#e0cda4'][i % 3], roof: ['#8e4a2c', '#7a4a34', '#6a4a3a'][i % 3] }); }) }); });
    var piles = [330, 640, 950, 1260].map(function (x, i) { return { x: x, lit: false, a: HD.add({ x: x, y: 706, z: 12, art: A('pile', [-90, -100, 90, 14], function () { [[-66, 0, 24, -86], [66, 0, -24, -86], [-30, 4, 10, -92], [34, 4, -6, -92]].forEach(function (l) { P(ln([l[0], l[1]], [l[2], l[3]]), { s: C.timber, w: 17 }); P(ln([l[0], l[1]], [l[2], l[3]]), { s: C.brown, w: 9 }); }); }) }), who: HD.person([{ id: 'gp-n1', wear: 'gown', c: C.blue, c2: C.cream, hat: 'bonnet' }, { id: 'gp-n2', wear: 'coat', c: C.bronze, legs: C.brown, hat: 'tall', hatc: C.dkgrey, hair: C.brown, skin: S[3] }, { id: 'gp-n3', wear: 'gown', c: C.dkgreen, c2: C.gold, hat: 'bonnet', skin: S[1] }, { id: 'gp-n4', wear: 'coat', c: '#7c3040', legs: C.dkgrey, hat: 'soft', hatc: C.ink, hair: C.brown, beard: C.brown }][i], { x: x + 122, y: 722, sc: .56, z: 11 }) }; });
    var m = HD.maya({ x: 150, y: 850, sc: .56, z: 45 }), t = HD.theo({ x: 70, y: 856, sc: .56, z: 44 }), c = 0; ctx.say('safe'); m.hold(function () { letter(44, 32); }, 'note'); m.pose({ mouth: 'grin', rh: [70, -260] }); t.pose({ mouth: 'grin' });
    await HD.trace([[170, 800], [400, 770], [640, 815], [900, 770], [1150, 815], [1400, 790]], { label: 'Run with the news', ink: false, z: 14, onMove: function (u, p) {
      m.x = p[0]; m.y = p[1] + 48; t.x += (m.x - 95 - t.x) * .5; t.y = m.y + 5; m.step = t.step = ++c % 4; if (c % 2) HD.sound('step');
      piles.forEach(function (q) { if (!q.lit && p[0] > q.x) { q.lit = true; HD.sound('whoosh'); HD.fire(q.x, 704, .3, 13); var f = HD.fire(q.x, 706, .2, 13); HD.move(f, { base: .95 }, 700, 'out'); HD.puff('spark', q.x, 620, { n: 12, up: 300, push: 160, life: 1300 }); q.who.cheer(); } }); } });
    m.step = t.step = 0; var stop = HD.loop('crackle', 800); HD.sound('bell'); m.cheer(); t.cheer(); await ctx.say('bonfires'); await ctx.say('law'); stop(); await HD.next();
  }

  // ---- 5. A clue, or a way to remember?
  async function tellings(ctx) {
    var k = ctx.scene({ key: 'two', sky: C.wall, ground: C.floor, groundLine: C.brown, y: 690, maya: [330, 850, .8, 45], theo: [1240, 850, .8, 45] });
    var L = HD.add({ x: 500, y: 370, z: 20, ringR: 170, art: A('lett', [-190, -150, 190, 150], function () { letter(330, 240, 5); TX('?', 116, 96, { size: 62, c: C.red }); }) });
    var R = HD.add({ x: 1080, y: 370, z: 20, ringR: 170, art: A('rhyme', [-210, -190, 210, 170], function () { at(-92, 150, .74, function () { HD.figure({ kid: true, do: 'bob', hair: C.ink, skin: S[3], wear: 'coat', c: C.red, legs: C.blue }, { mouth: 'wow' }); }); at(88, 150, .74, function () { HD.figure({ kid: true, do: 'curly', hair: C.brown, skin: S[0], wear: 'coat', c: C.yellow, legs: C.dkgrey }, { mouth: 'grin' }); }); [[-10, -110], [24, -140], [150, -130]].forEach(function (n) { dot(n[0], n[1], 12, C.purple); P(ln([n[0] + 10, n[1]], [n[0] + 10, n[1] - 42], [n[0] + 28, n[1] - 32]), { s: C.purple, w: 7 }); }); }) });
    [L, R].forEach(HD.pop); ctx.say('two');
    var both = [L, R], left = both.slice();
    while (left.length) {
      var p = await HD.tap(left, left.map(function (a) { return a === L ? 'The secret letter' : 'Children saying a rhyme'; })); left = left.filter(function (z) { return z !== p; });
      if (p === L) { HD.sound('paper'); HD.wobble(L); } else { HD.sound('ding'); HD.jump(R, 26); } (p === L ? k.maya : k.theo).pose({ mouth: 'wow' }); await ctx.say(p === L ? 'tletter' : 'trhyme');
    }
    ctx.say('which');
    for (;;) {
      var w = await HD.tap(both, ['The secret letter', 'The rhyme']);
      if (w === L) break; ctx.say('notyet'); HD.wobble(R); k.theo.pose({ mouth: 'oh' }); await HD.move(R, { alpha: .35 }, 400); await HD.wait(500); await HD.move(R, { alpha: 1 }, 400);
    }
    ctx.good(500, 370); HD.move(L, { sx: 1.25, sy: 1.25 }, 350, 'bounce'); k.maya.cheer(); k.theo.cheer(); await ctx.say('yes'); await HD.next();
  }

  // ---- 6. Bonfire Night now
  async function fireworks(ctx) {
    var k = ctx.scene({ key: 'tonight', sky: '#27305c', ground: '#3f6a45', groundLine: '#24422c', y: 690, maya: [640, 850, .72, 45], theo: [770, 850, .72, 45], far: function () { for (var i = 0; i < 9; i++) { var x = -620 + i * 340; P(poly([x - 90, 694], [x - 90, 600], [x, 540], [x + 90, 600], [x + 90, 694]), { f: '#1d2446', s: '#151a36', w: 7 }); P(poly([x - 18, 650], [x - 18, 618], [x + 14, 618], [x + 14, 650]), { f: C.yellow, s: '#151a36', w: 5 }); } } });
    HD.fire(200, 760, .85, 13);
    HD.person({ id: 'gp-gr', wear: 'coat', c: C.orange, legs: C.navy, hat: 'head', hatc: C.red, skin: S[2] }, { x: 390, y: 780, sc: .74, z: 20 });
    var hot = HD.add({ x: 190, y: 640, w: 240, h: 180, z: 1 }), safe = HD.add({ x: 1080, y: 640, w: 330, h: 230, z: 1 });
    HD.add({ x: 960, y: 830, z: 30, art: A('rope', [-60, -170, 520, 16], function () { [0, 230, 460].forEach(function (x) { P(ln([x, 0], [x, -120]), { s: C.timber, w: 18 }); P(ln([x, 0], [x, -120]), { s: C.white, w: 9 }); }); P(cr([[0, -108], [115, -78], [230, -108], [345, -78], [460, -108]]), { s: C.red, w: 11 }); }) });
    HD.person({ id: 'gp-f1', wear: 'coat', c: C.purple, legs: C.ink, do: 'bun', hair: C.ink, skin: S[4] }, { x: 1320, y: 770, sc: .74, z: 16 }); [k.maya, k.theo].forEach(function (p) { p.wear({ thin: false, wear: 'coat', scarf: p === k.maya ? C.red : C.yellow, legs: C.dkgrey }); });
    ctx.say('tonight');
    await HD.drag({ items: [k.maya, k.theo], labels: ['Maya', 'Theo'], targets: [hot, safe], targetLabels: ['Next to the bonfire', 'Behind the rope'], near: 60, accept: function (it, t) { return t === safe; }, at: function (it) { return [it === k.maya ? 1070 : 1190, 790]; },
      onMiss: function (it, t) { ctx.say('close'); HD.puff('spark', 210, 640, { n: 14, up: 260, push: 260 }); HD.sound('crackle'); it.pose({ mouth: 'oh' }); }, onDrop: function (it) { it.z = 18; it.pose({ mouth: 'grin' }); } });
    ctx.say('sky');
    var COL = [C.red, C.yellow, C.green, C.sky, C.pink, C.orange, C.purple], n = 0, AT = [[420, 300], [980, 250], [700, 420], [1240, 380], [250, 430], [560, 200], [1100, 480]], pad = HD.add({ x: 60, y: 95, w: 1420, h: 500, z: 1 });
    function burst(x, y) {
      var c = COL[n % 7], d = COL[(n + 3) % 7], kind = n % 3, u = 0, id = n; HD.sound('whoosh'); var r = HD.add({ x: 390, y: 700, z: 5, paint: function (g) { g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); } });
      HD.move(r, { x: x, y: y }, 420, 'out').then(function () { HD.remove(r); HD.sound('pop'); HD.sound('crackle'); HD.puff('spark', x, y, { n: 10, push: 300, up: 120, fall: 220, life: 900 });
        HD.add({ x: x, y: y, z: 4, paint: function (g, t) { u = Math.min(1, u + .06); var R = 135 * (1 - Math.pow(1 - u, 3)); g.lineCap = 'round'; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283 + id, tw = HD.calm ? 1 : .72 + .28 * Math.sin(t / 240 + i * 2); g.globalAlpha = tw; g.strokeStyle = g.fillStyle = i % 2 ? c : d; g.lineWidth = 7; var X = Math.cos(a) * R, Y = Math.sin(a) * R; if (kind === 0) { g.beginPath(); g.moveTo(X * .3, Y * .3); g.lineTo(X, Y); g.stroke(); } else if (kind === 1) { [.4, .7, 1].forEach(function (q) { g.beginPath(); g.arc(X * q, Y * q, 7, 0, 7); g.fill(); }); } else { g.beginPath(); g.moveTo(X * .2, Y * .2); g.quadraticCurveTo(X * .9, Y * .9, X, Y + 46); g.stroke(); } } g.globalAlpha = 1; } }); }); n++;
    }
    await new Promise(function (ok) {
      var h = HD.hot(pad, 'Set off a firework', { ring: false, tap: function (a, e) { var o = HD.toClient(0, 0), p = HD.toClient(1000, 0), s = (p[0] - o[0]) / 1000, x = (e.clientX - o[0]) / s, y = (e.clientY - o[1]) / s; if (!e.clientX && !e.clientY) { x = AT[n % 7][0]; y = AT[n % 7][1]; } burst(Math.max(150, Math.min(1430, x)), Math.max(200, Math.min(520, y))); if (n === 7) { HD.hint(null); HD.wait(900).then(ok); } } });
      HD.hint(function () { return n < 7 ? { tap: AT[n % 7] } : null; });
    });
    k.maya.cheer(); k.theo.cheer(); await ctx.say('happy'); await HD.next();
  }

  HD.place({
    slug: 'gunpowder',
    L: {
      q: 'This iron lantern is more than four hundred years old! Who carried it?', guess: 'I know! It’s a lighthouse, for very small mice!',
      london: 'London, 1605. Let’s see who is here.', james: 'This is King James.', parl: 'This is Parliament. People meet here to make the laws.', family: 'This family are Catholics. They are Christians too, but the King’s rules are not fair to them.',
      secret: 'Shh! A small group of angry men have a secret plan. Press and hold, to listen.', plan: 'Their leader, Robert Catesby, wants to blow up Parliament, with the King inside! That was very wrong.',
      most: 'Most Catholics had nothing to do with it.', dark: 'Then a Catholic lord got a secret letter. Move the candle, to read it.', warn: 'It’s a warning! There is danger at Parliament. But nobody has signed their name.', who: 'What should he do with it? Drag the letter.', hide: 'If he hides it, nobody will know about the danger!', show: 'Yes! He showed it to the King’s men. So they went to look.',
      cellar: 'It’s the middle of the night, in a cellar under Parliament. Move the lantern!', coal: 'A heap of coal.', man: 'A man, in a cloak and boots! He says his name is John Johnson.', wood: 'That’s a lot of firewood.', logs: 'What’s underneath? Lift the logs off!', barrels: 'Barrels of gunpowder! Thirty-six of them!', fawkes: 'The man was really Guy Fawkes. They stopped him just in time, and nothing blew up.',
      safe: 'The King is safe! Run and tell everybody.', bonfires: 'People lit bonfires that very day, the fifth of November, because the King was safe.', law: 'The men who made the plan were caught and punished. Parliament said: remember this day, every year!',
      two: 'Here are two things about the plot. Tap them both.', tletter: 'The secret letter. It was written before the men were caught.', trhyme: '“Remember, remember, the fifth of November!” People made up this rhyme later.', which: 'Which one could the King’s men have read, in 1605?', notyet: 'Nobody had made it up yet! But it helps us remember.', yes: 'Yes, the letter! It’s a real clue from the time.',
      tonight: 'Now it’s Bonfire Night, today! Put Maya and Theo in a safe place to watch.', close: 'Too close! Fire is very hot. Grown-ups light it, and we stand well back.', sky: 'That’s safe, well back from the fire. Now tap the sky, and make a firework picture!', happy: 'Beautiful! Now you know why we have Bonfire Night.',
      clue: 'How do we know about the plot? Which could be real clues?', c1: 'An old iron lantern, with a place for a candle.', c2: 'A torch with batteries.', c2no: 'Nobody had batteries in 1605! They used candles.', c3: 'The secret letter. It has been kept safe ever since.', c4: 'A paper that Guy Fawkes signed with his own name.',
      answer: 'It isn’t for mice, Theo! People say it’s the lantern Guy Fawkes carried, the night he was caught.', end: 'Remember, remember! Brilliant work, detective.'
    },
    ask: { thing: A('old-lantern', [-130, -400, 130, 40], function () { lantern(2.15, false); }), y: 620, q: 'q', guess: 'guess', guessPic: function () { P(poly([-30, 50], [-20, -34], [20, -34], [30, 50]), { f: C.white, w: 6 }); P(ln([-25, 14], [25, 14]), { s: C.red, w: 15 }); P(poly([-20, -34], [-20, -58], [20, -58], [20, -34]), { f: C.yellow, w: 6 }); P(ln([26, -46], [70, -60]), { s: C.gold, w: 7 }); P(ln([-26, -46], [-70, -60]), { s: C.gold, w: 7 }); P(ell(66, 38, 17, 12), { f: C.grey, w: 5 }); P(ell(55, 26, 6), { f: C.pink, w: 4 }); P(cr([[82, 40], [94, 30], [98, 44]]), { s: C.pink, w: 5 }); } },
    steps: [london, warning, cellar, news, tellings, fireworks],
    clues: { say: 'clue', cards: [
      { label: 'An old iron lantern', say: 'c1', real: true, pic: function () { at(0, 118, 1.35, function () { lantern(1, false); }); } },
      { label: 'A torch with batteries', say: 'c2', real: false, why: 'c2no', pic: function () { turn(-20, 0, 0, function () { P(poly([-110, -26], [20, -26], [20, 26], [-110, 26]), { f: C.blue, w: 8 }); P(poly([20, -26], [58, -50], [58, 50], [20, 26]), { f: C.dkgrey, w: 8 }); P(poly([62, -44], [150, -84], [150, 84], [62, 44]), { f: C.yellow, s: C.gold, w: 5 }); dot(-40, -6, 12, C.red); }); } },
      { label: 'The secret letter', say: 'c3', real: true, pic: function () { letter(290, 220, 5); } },
      { label: 'A signed paper', say: 'c4', real: true, pic: function () { letter(230, 260, 5); P(cr([[-20, 96], [0, 70], [10, 104], [30, 78], [46, 100], [84, 88]]), { s: C.blue, w: 7 }); at(122, 40, 1, function () { P(cr([[-14, 62], [6, 0], [34, -76]]), { s: C.ink, w: 6 }); P(cr([[4, 6], [-10, -40], [34, -104], [40, -50], [4, 6]]), { f: C.white, w: 6 }); }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
