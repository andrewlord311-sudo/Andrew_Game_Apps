/* That's not fair! Emily Davison (1913) and Rosa Parks (1955). Facts: channel/projects/history-world/research/facts/fairness.md
   What the child does: posts voting papers and sees some refused, colours a banner and fills a march, hides Emily in the cupboard,
   posts the refused papers again; then finds Rosa a seat, sits still with her, walks for 381 days, and lets her sit anywhere.
   The point: a rule can be wrong, and lots of people together can change it. Both halves end by doing the thing that was refused. */
(function () {
  var VIO = '#7a3fb0', GRN = C.dkgreen, S = HD.SKIN;
  function sash() { P(ln([-34, -276], [44, -146]), { s: C.ink, w: 34 }); P(ln([-41, -270], [36, -142]), { s: VIO, w: 9 }); P(ln([-33, -275], [44, -147]), { s: '#ffffff', w: 9 }); P(ln([-25, -280], [51, -152]), { s: GRN, w: 9 }); }
  function lady(id, c, o) { return Object.assign({ id: 'fair-' + id, wear: 'dress', c: c, do: 'bun', hair: C.brown, scarf: C.white }, o); }
  var EMILY = lady('emily', C.slate, { hair: '#9a5a2a', badge: sash });
  var OLDER = lady('older', '#a8506a', { hair: '#b9b4ae' }), YOUNG = lady('young', C.sea, { do: 'plait', hair: '#3a2a1c', skin: S[1] });
  var MAN1 = { id: 'fair-man1', wear: 'suit', c: C.brown, legs: C.dkgrey, hat: 'bowler', hatc: C.dkgrey, tache: C.brown }, MAN2 = { id: 'fair-man2', wear: 'suit', c: C.dkgreen, legs: C.brown, hat: 'flat', hatc: C.bronze, hair: C.ink };
  var CLERK = { id: 'fair-clerk', wear: 'suit', c: C.night, legs: C.ink, glasses: true, hair: C.grey };
  // 1955: knee-length coats and stockings
  function coat(id, c, skin, o) { return Object.assign({ id: 'fair-' + id, wear: 'coat', c: c, skin: S[skin], legs: S[skin], hair: '#2a1d18', do: 'bun', button: C.ink }, o); }
  function suit(id, c, skin, o) { return Object.assign({ id: 'fair-' + id, wear: 'suit', c: c, skin: S[skin], legs: C.dkgrey, hair: '#2a1d18', button: C.ink }, o); }
  function handbag() { P(cr([[-14, 12], [0, -8], [14, 12]]), { s: C.ink, w: 5 }); P(poly([-26, 12], [26, 12], [30, 48], [-30, 48]), { f: C.timber, w: 6 }); dot(0, 16, 4, C.gold); }
  var ROSA = coat('rosa', '#8a4a78', 3, { do: 'bob', hat: 'bowler', hatc: '#b56a9f', c2: '#ffffff', hold: handbag, cheeks: true });
  var paper = HD.art('fair-paper', [-56, -44, 56, 44], function () { P(poly([-44, -32], [44, -32], [44, 32], [-44, 32]), { f: '#ffffff', w: 6, flat: true }); P(ln([-20, -14], [16, 14]), { s: C.blue, w: 8 }); P(ln([16, -14], [-20, 14]), { s: C.blue, w: 8 }); });
  function calendar(x, y, words) { return HD.add({ x: x, y: y, z: 6, art: HD.art('fair-cal' + words, [-150, -100, 150, 90], function () { P(poly([-130, -70], [130, -70], [130, 70], [-130, 70]), { f: '#ffffff', w: 8, flat: true }); P(poly([-130, -70], [130, -70], [130, -40], [-130, -40]), { f: C.red, w: 6 }); TX(words, 0, 46, { size: 86, c: C.ink }); }) }); }

  // ---- 1 and 4. The voting room
  function room(ctx, key) {
    var k = ctx.scene({ key: 'poll', sky: '#dfe7cf', ground: '#b98a5a', groundLine: C.timber, y: 690, maya: [120, 855, .72], theo: [1490, 855, .72], far: function () {
      P(poly([-700, 540], [2300, 540], [2300, 690], [-700, 690]), { f: '#9c7a55', s: C.timber, w: 8 }); for (var i = 0; i < 20; i++) P(ln([-690 + i * 150, 545], [-690 + i * 150, 690]), { s: C.timber, w: 5 });
      P(poly([90, 130], [300, 130], [300, 430], [90, 430]), { f: C.sky, s: C.timber, w: 13 }); P(ln([195, 130], [195, 430]), { s: C.timber, w: 9 }); P(ln([90, 280], [300, 280]), { s: C.timber, w: 9 }); } });
    k.clerk = HD.person(CLERK, { x: 1370, y: 745, sc: .8, z: 14 }); k.clerk.face(-1);
    HD.add({ x: 1190, y: 790, z: 18, art: HD.art('fair-table', [-190, -220, 190, 20], function () { [-150, 150].forEach(function (x) { P(ln([x, -170], [x, 0]), { s: C.timber, w: 20 }); }); P(poly([-175, -195], [175, -195], [175, -160], [-175, -160]), { f: C.brown, s: C.timber, w: 9 }); }) });
    k.box = HD.add({ x: 1160, y: 598, z: 20, ringR: 110, art: HD.art('fair-box', [-105, -165, 105, 14], function () { P(poly([-88, 0], [-88, -130], [88, -130], [88, 0]), { f: C.ink, s: C.ink, w: 9 }); P(poly([-96, -128], [96, -128], [96, -152], [-96, -152]), { f: C.dkgrey, w: 8 }); P(ln([-42, -140], [42, -140]), { s: '#ffffff', w: 9 }); TX('VOTE', 0, -44, { size: 60, c: '#ffffff' }); }) });
    return k;
  }
  function voter(look, x) { var p = HD.person(look, { x: x, y: 760, sc: .8, z: 22 }); p.pose({ rh: [76, -215] }); p.slip = HD.add({ art: paper, x: x + 66, y: 588, z: 30, sx: 1.05, who: p, ringR: 74 }); return p; }
  function intoBox(it) { it.z = 19; HD.sound('paper'); it.who.pose({ rh: null, mouth: 'grin' }); HD.jump(it.who, 26); return HD.move(it, { y: 520, sx: .7, sy: .7 }, 420, 'in').then(function () { HD.sound('clunk'); HD.remove(it); }); }
  function refused(k, it) { k.clerk.pose({ rh: [150, -250], mouth: 'flat' }); HD.sound('clunk'); it.who.pose({ mouth: 'sad' }); return HD.wobble(it).then(function () { return HD.move(it, { x: it.home[0], y: it.home[1] }, 520); }).then(function () { k.clerk.pose({ rh: null }); }); }

  async function votes(ctx) {
    var k = room(ctx), ps = [voter(MAN1, 330), voter(OLDER, 520), voter(MAN2, 720), voter(YOUNG, 910)], turned = 0;
    ctx.say('vote');
    await HD.drag({ items: ps.map(function (p) { return p.slip; }), labels: ['A man’s voting paper', 'A woman’s voting paper', 'Another man’s voting paper', 'Another woman’s voting paper'], targets: [k.box], targetLabels: ['The voting box'], at: function () { return [1160, 420]; },
      onDrop: function (it) { if (it.who === ps[0] || it.who === ps[2]) return intoBox(it); var line = turned++ ? 'no2' : 'no1'; refused(k, it); return ctx.say(line); } });
    k.maya.pose({ mouth: 'oh', lh: [-90, -240], rh: [90, -240] }); k.theo.pose({ mouth: 'oh' }); await ctx.say('maya:fair'); await HD.next();
  }
  async function votesAgain(ctx) {
    var k = room(ctx), cal = calendar(650, 220, '1918'), a = voter(OLDER, 480), b = voter(YOUNG, 780); ctx.say('v1918');
    await HD.drag({ items: [a.slip, b.slip], labels: ['The older woman’s paper', 'The younger woman’s paper'], targets: [k.box], targetLabels: ['The voting box'], at: function () { return [1160, 420]; },
      onDrop: function (it) { if (it.who === a) return intoBox(it); refused(k, it); return ctx.say('young'); } });
    HD.remove(cal); cal = calendar(650, 220, '1928'); HD.sound('paper'); HD.pop(cal); b.pose({ mouth: 'smile' }); ctx.say('v1928');
    await HD.drag({ items: [b.slip], labels: ['The younger woman’s paper'], targets: [k.box], targetLabels: ['The voting box'], at: function () { return [1160, 420]; }, onDrop: intoBox });
    HD.cheer(); [a, b, k.maya, k.theo].forEach(function (p) { p.cheer(); }); await ctx.say('all'); await HD.next();
  }

  // ---- 2. The banner and the march
  async function march(ctx) {
    var k = ctx.scene({ key: 'march', world: 2700, sky: '#cfe8f7', ground: '#c4bba8', groundLine: C.grey, y: 660, maya: [650, 862, .72, 45], theo: [950, 862, .72, 45], far: function () {
      [-420, -60, 240, 540, 840, 1140, 1440].forEach(function (x, i) { HD.draw.brick(x, 664, 230, 400, { door: HD.RAINBOW[i % 5], wall: i % 2 ? '#b98a6a' : C.brick }); });
      for (var i = 0; i < 8; i++) { var x = 1960 + i * 82; P(poly([x, 664], [x, 400], [x + 82, 400], [x + 82, 664]), { f: C.straw, s: C.bronze, w: 7 }); P(poly([x + 22, 610], [x + 22, 470], [x + 41, 440], [x + 60, 470], [x + 60, 610]), { f: '#cfe6ee', s: C.bronze, w: 5 }); P(poly([x + 26, 400], [x + 41, 350], [x + 56, 400]), { f: C.straw, s: C.bronze, w: 5 }); }
      P(poly([2620, 664], [2620, 210], [2760, 210], [2760, 664]), { f: C.straw, s: C.bronze, w: 9 }); P(poly([2606, 210], [2690, 60], [2774, 210]), { f: C.slate, s: C.ink, w: 8 }); P(ell(2690, 290, 52), { f: '#ffffff', w: 8, flat: true }); P(ln([2690, 290], [2690, 256]), { w: 7 }); P(ln([2690, 290], [2714, 300]), { w: 7 });
    } });
    var B = { x: 440, y: 150, w: 720, h: 330 }, got = [[], [], []], segs = [], cols = [VIO, '#ffffff', GRN], N = 9;
    var ends = [HD.person(EMILY, { x: 420, y: 800, sc: .85, z: 34 }), HD.person(lady('end', C.brown, { badge: sash, skin: S[1], hair: C.ink }), { x: 1180, y: 800, sc: .85, z: 34 })]; ends[0].pose({ rh: [22, -340] }); ends[1].pose({ lh: [-22, -340] });
    var ban = HD.add({ x: 0, y: 0, z: 30, paint: function (g) {
      [440, 1160].forEach(function (x) { g.strokeStyle = C.timber; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 122); g.lineTo(x, 660); g.stroke(); });
      g.fillStyle = '#efe0bd'; g.fillRect(B.x, B.y, B.w, B.h);
      cols.forEach(function (c, r) { var y = B.y + r * 110; if (got[r].full) { g.fillStyle = c; g.fillRect(B.x, y, B.w, 110); return; } g.save(); g.beginPath(); g.rect(B.x, y, B.w, 110); g.clip(); g.strokeStyle = c; g.lineWidth = 74; g.lineJoin = g.lineCap = 'round'; segs.forEach(function (s) { g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); g.stroke(); }); g.restore(); });
      g.strokeStyle = C.ink; g.lineWidth = 9; g.strokeRect(B.x, B.y, B.w, B.h); } });
    ctx.say('banner');
    await new Promise(function (ok) {
      var over = false, last = null, stroke = null;
      function fill(r) { if (got[r].full) return; got[r].full = true; HD.sound('ding'); HD.puff('star', 800, B.y + r * 110 + 55, { n: 6, spread: 600, life: 700 }); if (!over && got.every(function (q) { return q.full; })) { over = true; HD.hint(null); HD.wait(200).then(function () { pad.stop(); ok(); }); } }
      function mark(x, y) { var r = Math.floor((y - B.y) / 110), c = Math.floor((x - B.x) / (B.w / N)); if (r < 0 || r > 2 || c < 0 || c >= N || got[r].full) return; got[r][c] = 1; if (got[r].filter(Boolean).length >= N - 1) fill(r); }
      var pad = HD.scribble({ x: B.x - 20, y: B.y - 20, w: B.w + 40, h: B.h + 40, label: 'Colour in the banner', onMove: function (p, all) { var s = all[all.length - 1]; if (s !== stroke) { stroke = s; last = s[0]; } segs.push([last[0], last[1], p[0], p[1]]); for (var i = 0; i <= 8; i++) mark(last[0] + (p[0] - last[0]) * i / 8, last[1] + (p[1] - last[1]) * i / 8); last = p; }, onKey: function () { for (var r = 0; r < 3; r++) if (!got[r].full) return fill(r); } });
      pad.ink.alpha = 0; HD.hint(function () { for (var r = 0; r < 3; r++) if (!got[r].full) { var y = B.y + r * 110 + 55; return { path: [[B.x + 25, y - 18], [B.x + B.w - 25, y + 18], [B.x + 25, y + 22]] }; } return null; });
    });
    var words = HD.add({ x: 800, y: 315, z: 31, art: HD.art('fair-words', [-350, -165, 350, 165], function () { TX('VOTES', 0, -78, { size: 92, c: '#ffffff' }); TX('FOR', 0, 28, { size: 80, c: C.ink }); TX('WOMEN', 0, 140, { size: 92, c: '#ffffff' }); }) }); HD.pop(words);
    ctx.say('join');
    var more = [lady('j1', '#c9822e', { hat: 'bonnet' }), lady('j2', '#5a8f7a', { hair: '#2a1d18', skin: S[3] }), lady('j3', '#a8506a', { hair: '#b9b4ae' }), Object.assign({}, MAN2)], xs = [90, 250, 1330, 1490];
    var ps = more.map(function (m, i) { return HD.person(m, { x: xs[i], y: 780, sc: .85, z: 26 }); }), left = ps.slice();
    while (left.length) { var p = await HD.tap(left, 'Ask this person to join the march'); left = left.filter(function (q) { return q !== p; }); if (p !== ps[3]) p.wear({ badge: sash }); HD.sound('drum'); p.pose({ mouth: 'grin', rh: [90, -390] }); HD.jump(p, 30); }
    var all = ps.concat(ends, k.maya, k.theo); ctx.say('march'); HD.wait(150).then(function () { HD.sound('drum'); });
    var beat = HD.loop('drum', 520); HD.move(HD.cam, { x: 1080 }, 4600, 'line'); HD.move(ban, { x: 1080 }, 4600, 'line'); HD.move(words, { x: 1880 }, 4600, 'line');
    await Promise.all(all.map(function (p) { return p.walk(p.x + 1080, 4600); })); beat(); all.forEach(function (p) { HD.jump(p, 30); }); HD.sound('fanfare'); await HD.wait(1500); await HD.next();
  }

  // ---- 3. Emily and the cupboard, and then a quiet goodbye
  var CUP = [-190, -520, 190, 20];
  function cupboard(open) { return HD.art('fair-cup' + open, CUP, function () { P(poly([-120, 0], [-120, -470], [120, -470], [120, 0]), { f: open ? '#3a2616' : C.brown, s: C.timber, w: 12 }); P(ln([-138, -478], [138, -478]), { s: C.timber, w: 20 });
    if (open) [-1, 1].forEach(function (k) { P(poly([120 * k, 0], [120 * k, -465], [178 * k, -440], [178 * k, 12]), { f: C.brown, s: C.timber, w: 9 }); }); else { P(ln([0, -465], [0, 0]), { s: C.timber, w: 8 }); [-62, 62].forEach(function (x) { P(poly([x - 38, -40], [x - 38, -210], [x + 38, -210], [x + 38, -40]), { s: C.timber, w: 6 }); P(poly([x - 38, -260], [x - 38, -430], [x + 38, -430], [x + 38, -260]), { s: C.timber, w: 6 }); }); dot(-16, -236, 9, C.gold); dot(16, -236, 9, C.gold); } }); }
  async function hide(ctx) {
    var k = ctx.scene({ key: 'crypt', sky: '#5b6a96', ground: '#7d6f62', groundLine: C.timber, y: 700, maya: [110, 862, .72, 45], theo: [270, 862, .72, 45], far: function () { for (var i = 0; i < 9; i++) P(cr([[-560 + i * 330, 700], [-560 + i * 330, 250], [-395 + i * 330, 110], [-230 + i * 330, 250], [-230 + i * 330, 700]]), { s: '#44517a', w: 15 }); } });
    k.theo.face(1);
    HD.add({ x: 640, y: 250, z: 5, art: HD.art('fair-window', [-130, -170, 130, 330], function () { P(poly([-105, -140], [105, -140], [105, 270], [-105, 270]), { f: C.night, s: C.timber, w: 12 }); P(ell(30, -40, 34), { f: '#fdf3b4', s: C.gold, w: 5 }); P(ln([0, -140], [0, 270]), { s: C.timber, w: 8 }); }) });
    var curtain = HD.add({ x: 640, y: 600, z: 24, art: HD.art('fair-curtain', [-150, -530, 150, 20], function () { P(ln([-140, -500], [140, -500]), { s: C.gold, w: 14 }); P(poly([-122, -496], [122, -496], [128, -4], [-128, -4]), { f: C.red, s: '#8a1f15', w: 8 }); for (var i = 0; i < 5; i++) P(ln([-84 + i * 42, -480], [-86 + i * 43, -14]), { s: '#8a1f15', w: 5 }); }) });
    var desk = HD.add({ x: 960, y: 800, z: 24, art: HD.art('fair-desk', [-150, -190, 150, 20], function () { P(poly([-118, 0], [-118, -145], [118, -145], [118, 0]), { f: C.brown, s: C.timber, w: 9 }); P(ln([-136, -152], [136, -152]), { s: C.timber, w: 20 }); [-60, 60].forEach(function (x) { P(poly([x - 42, -30], [x - 42, -112], [x + 42, -112], [x + 42, -30]), { s: C.timber, w: 6 }); }); }) });
    var cup = HD.add({ x: 1290, y: 800, z: 12, art: cupboard(1), ringR: 150 }), em = HD.person(Object.assign({}, EMILY, { id: 'fair-emily-plain', badge: null }), { x: 430, y: 800, sc: .85, z: 30 });
    await ctx.say('emily'); ctx.say('where'); var ghost = null;
    function unghost() { HD.remove(ghost); ghost = null; em.alpha = 1; }
    await HD.drag({ items: [em], labels: ['Emily Davison'], targets: [curtain, desk, cup], targetLabels: ['Behind the curtain', 'Behind the desk', 'In the cupboard'], near: 60, accept: function (it, tg) { return tg === cup; }, at: function () { return [1290, 790]; },
      onMiss: function (it, tg) { unghost(); em.alpha = 0; var g = ghost = HD.person(EMILY, { x: tg.x, y: 800, sc: .85, z: 22, mouth: 'oh' }); HD.wobble(tg); k.maya.pose({ mouth: 'grin' }); ctx.say('seen'); HD.wait(1700).then(function () { if (ghost === g) unghost(); }); },
      onDrop: function () { if (ghost) unghost(); em.z = 13; return HD.move(em, { sx: .78, sy: .78 }, 200); } });
    cup.art = cupboard(0); HD.remove(em); HD.sound('clunk'); ctx.say('shh');
    var guard = HD.person({ id: 'fair-guard', wear: 'suit', c: C.navy, legs: C.ink, hat: 'peak', hatc: C.navy, tache: C.grey, hold: function () { P(ln([0, 0], [0, 26]), { w: 5 }); P(ell(0, 52, 38, 38), { f: '#ffe58a', s: '#ffe58a', w: 3 }); P(poly([-18, 26], [18, 26], [22, 76], [-22, 76]), { f: C.gold, w: 6 }); } }, { x: 1750, y: 850, sc: .85, z: 50 }), was = 1750; guard.face(-1);
    await HD.hold({ actor: cup, ms: 2800, ring: true, label: 'Hold the cupboard door shut', onHold: function (u) { guard.x = 1750 - u * 2050; if (Math.abs(guard.x - was) > 45) { was = guard.x; guard.step = (guard.step + 1) % 4; HD.sound('step'); } } });
    HD.remove(guard); var list = HD.add({ x: 800, y: 420, z: 80, art: HD.art('fair-list', [-250, -230, 250, 230], function () { P(poly([-220, -200], [220, -200], [220, 200], [-220, 200]), { f: '#fffaf0', s: C.brown, w: 10, flat: true }); TX('1911', 0, -126, { size: 72, c: C.red }); at(-110, 285, .95, function () { HD.figure(EMILY, { mouth: 'grin' }); }); P(poly([-220, 60], [220, 60], [220, 200], [-220, 200]), { f: '#fffaf0', w: 0, flat: true }); P(ln([-216, 60], [-10, 60]), { s: C.brown, w: 6 }); P(poly([50, 60], [50, -50], [150, -50], [150, 60]), { f: C.straw, s: C.bronze, w: 7 }); P(poly([150, 60], [150, -90], [192, -90], [192, 60]), { f: C.straw, s: C.bronze, w: 7 }); P(ell(171, -62, 14), { f: '#ffffff', w: 4 }); P(ln([-40, 128], [-6, 164], [60, 92]), { s: C.green, w: 20 }); P(poly([-220, -200], [220, -200], [220, 200], [-220, 200]), { s: C.brown, w: 10 }); }) }); HD.pop(list); ctx.good(800, 300); k.maya.cheer(); k.theo.cheer();
    await ctx.say('counted'); await HD.next();
    // a quiet place
    k = ctx.scene({ key: 'field', sky: '#f3dcc0', ground: '#a9cf86', y: 600, maya: [330, 830, .78], theo: [1250, 830, .78], far: function () { P(cr([[-700, 610], [-200, 500], [300, 560], [800, 470], [1300, 550], [1800, 480], [2300, 610]]), { f: '#8fbf7a', s: C.dkgreen, w: 7 }); P(ell(1180, 330, 62), { f: '#ffd98a', s: C.orange, w: 6 }); } });
    k.maya.pose({ mouth: 'flat' }); k.theo.pose({ mouth: 'flat' });
    HD.add({ x: 800, y: 760, z: 14, art: HD.art('fair-bench', [-240, -260, 240, 20], function () { [-170, 170].forEach(function (x) { P(ln([x, -220], [x, 0]), { s: C.timber, w: 20 }); }); [-205, -160].forEach(function (y) { P(ln([-200, y], [200, y]), { s: C.brown, w: 25 }); }); P(poly([-205, -100], [205, -100], [215, -66], [-215, -66]), { f: C.brown, s: C.timber, w: 8 }); [[-22, VIO], [0, '#ffffff'], [22, GRN]].forEach(function (b) { P(cr([[-40 + b[0], -224], [-10 + b[0], -160], [20 + b[0], -92], [26 + b[0], -30]]), { s: b[1], w: 23 }); }); P(cr([[-76, -222], [-44, -158], [-15, -92], [-8, -28]]), { w: 5 }); P(cr([[-4, -224], [26, -160], [56, -92], [62, -30]]), { w: 5 }); }) });
    var fl = [VIO, '#ffffff', VIO].map(function (c, i) { return HD.add({ x: 540 + i * 260, y: 850, z: 42, ringR: 62, art: HD.art('fair-flower' + i % 2, [-50, -110, 50, 14], function () { P(cr([[0, 0], [-4, -36], [0, -66]]), { s: GRN, w: 8 }); P(cr([[-2, -20], [-26, -36], [-4, -34]]), { f: C.green, s: GRN, w: 5 }); for (var q = 0; q < 5; q++) P(ell(Math.cos(q * 1.257) * 17, -72 + Math.sin(q * 1.257) * 17, 12), { f: c, w: 5 }); dot(0, -72, 8, C.gold); }) }); });
    await ctx.say('died'); var rest = fl.slice();
    while (rest.length) { var f = await HD.tap(rest, 'Lay a flower on the bench'); rest = rest.filter(function (q) { return q !== f; }); f.z = 16; await HD.move(f, { x: [690, 740, 920][2 - rest.length], y: 684, rot: .5 - rest.length * .5 }, 500); }
    await HD.wait(500); await HD.next();
  }

  // ---- 5. The bus. The windows show people sitting (low) and standing (tall); the side of the bus hides their legs.
  var WX = function (i) { return 245 + i * 185; }, SIT = 690, STAND = 605;
  function bus(ctx, key, year) {
    var k = ctx.scene({ key: 'town', sky: '#bfe3f5', ground: '#a9a49b', groundLine: C.dkgrey, y: 770, maya: [500, 872, .72, 45], theo: [660, 872, .72, 45], far: function () { [-450, -80, 300, 1250, 1640, 2000].forEach(function (x, i) { P(poly([x - 170, 770], [x - 170, 60 + i % 3 * 50], [x + 170, 60 + i % 3 * 50], [x + 170, 770]), { f: ['#d9b48f', '#c98f7a', '#e3cfa0'][i % 3], s: C.brown, w: 8 }); }); } }); k.theo.face(1);
    HD.add({ x: 0, y: 0, z: 8, art: HD.art('fair-inside', [90, 200, 1510, 600], function () { P(poly([120, 230], [1470, 230], [1470, 590], [120, 590]), { f: '#e8f3f7', w: 0 }); for (var i = 0; i < 6; i++) P(cr([[WX(i) - 62, 600], [WX(i) - 66, 420], [WX(i) - 20, 400], [WX(i) + 14, 420], [WX(i) + 18, 600]]), { f: '#5f9a78', s: GRN, w: 7 }); }, { frames: 1 }) });
    HD.add({ x: 0, y: 0, z: 30, art: HD.art('fair-outside', [70, 120, 1530, 850], function () {
      P(cr([[120, 256], [128, 176], [220, 148], [800, 142], [1380, 148], [1470, 180], [1486, 256]]) + 'L120,256', { f: '#f7e7b0', w: 9 });
      P(poly([116, 556], [1486, 556], [1500, 640], [1496, 768], [112, 768]), { f: C.gold, w: 9 }); P(ln([118, 612], [1494, 612]), { s: GRN, w: 22 });
      for (var i = 0; i < 8; i++) { var x = WX(i) - 92; P(poly([x - 11, 250], [x + 11, 250], [x + 11, 560], [x - 11, 560]), { f: '#f7e7b0', w: 6 }); }
      [330, 1270].forEach(function (x) { HD.wheel(x, 768, 58, C.ink); P(ell(x, 768, 28), { f: C.tin, w: 6 }); }); P(ell(1492, 690, 17, 24), { f: '#fff6b8', w: 6 });
    }, { frames: 1 }) });
    k.sign = calendar(430, 200, year); k.sign.z = 32; k.sign.sx = k.sign.sy = .56;
    k.sit = function (look, i, o) { var p = HD.person(look, Object.assign({ x: WX(i), y: SIT, sc: .8, z: 12 }, o)); p.pose({ rh: [60, -190], lh: [-60, -190] }); return p; };
    k.seat = function (i) { return HD.add({ x: WX(i) - 80, y: 262, w: 160, h: 285, z: 9, i: i }); };
    k.driver = HD.person(suit('driver', C.slate, 0, { hat: 'peak', hatc: C.slate, hair: C.brown }), { x: WX(6), y: SIT, sc: .8, z: 13 }); return k;
  }
  var RIDERS = [suit('r1', C.brown, 4, { hat: 'flat', hatc: C.dkgrey }), coat('r2', C.red, 3, { do: 'bob' }), suit('r3', C.dkgreen, 3, { glasses: true })];
  var FRONT = [coat('w1', '#c98fb0', 0, { hair: C.straw, do: 'bob' }), suit('w2', C.navy, 1, { hair: C.brown }), suit('w3', '#a08a62', 0, { hair: '#b5572a', hat: 'bowler', hatc: C.brown })];
  async function rosaBus(ctx) {
    var k = bus(ctx, 'rosa', '1955'), back = RIDERS.map(function (r, i) { return k.sit(r, i); }); var w1 = k.sit(FRONT[0], 5), w2;
    var rosa = HD.person(ROSA, { x: 1090, y: 872, sc: .8, z: 46 }), mid = k.seat(3), front = k.seat(4);
    await ctx.say('rosa'); ctx.say('seat');
    await HD.drag({ items: [rosa], labels: ['Rosa Parks'], targets: [front, mid], targetLabels: ['A seat at the front', 'A seat in the middle'], near: 90, accept: function (it, t) { return t === mid; }, at: function () { return [WX(3), SIT]; },
      onMiss: function (it, t) { if (t === front) { k.driver.pose({ lh: [-130, -260], mouth: 'flat' }); k.maya.pose({ mouth: 'oh' }); ctx.say('front').then(function () { k.driver.pose({ lh: null }); }); } }, onDrop: function () { rosa.z = 12; rosa.pose({ lh: [-60, -190], rh: [50, -190] }); return HD.wait(250); } });
    rosa.tapBox = [-90, -410, 90, -140]; rosa.ringR = 104; w2 = k.sit(FRONT[1], 4); var man = HD.person(FRONT[2], { x: 1500, y: STAND, sc: .8, z: 13 }); HD.sound('bell'); await man.walk(892, 1300); man.face(-1).pose({ mouth: 'flat' });
    k.driver.y = STAND; HD.sound('step'); await k.driver.walk(1078, 700); k.driver.pose({ rh: [150, -250], mouth: 'oh' });
    [w1, w2].forEach(function (p) { p.pose({ mouth: 'flat' }); }); await ctx.say('rule'); k.maya.pose({ mouth: 'sad' }); k.theo.pose({ mouth: 'sad' });
    ctx.say('still'); var glow = HD.add({ x: rosa.x, y: 430, z: 11, alpha: 0, paint: function (g) { var q = g.createRadialGradient(0, 0, 20, 0, 0, 150); q.addColorStop(0, 'rgba(255,214,70,1)'); q.addColorStop(1, 'rgba(255,214,70,0)'); g.fillStyle = q; g.fillRect(-150, -150, 300, 300); } }), said = false;
    await HD.hold({ actor: rosa, ms: 2800, ring: true, label: 'Stay sitting with Rosa', onHold: function (u) { glow.alpha = u; if (u > .3 && !said) { said = true; rosa.pose({ mouth: 'flat' }); rosa.bubble('No.', 0, { c: C.red, side: 'left' }); HD.sound('drum'); } } });
    back.forEach(function (p) { p.pose({ mouth: 'grin' }); }); k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' }); await ctx.say('arrest'); await ctx.say('others'); await HD.next();
  }

  // ---- 6. Three hundred and eighty-one days, and then any seat at all
  var littleBus = HD.art('fair-bus', [-250, -260, 250, 20], function () {
    P(cr([[-225, -36], [-230, -190], [-190, -232], [0, -238], [190, -232], [226, -190], [232, -36]]) + 'Z', { f: C.gold, w: 8 }); P(ln([-222, -92], [226, -92]), { s: GRN, w: 13 }); for (var i = 0; i < 6; i++) P(poly([-204 + i * 70, -202], [-150 + i * 70, -202], [-150 + i * 70, -118], [-204 + i * 70, -118]), { f: '#e4f3fa', w: 6 }); HD.wheel(-140, -32, 34, C.ink); HD.wheel(140, -32, 34, C.ink); });
  var car = HD.art('fair-car', [-230, -230, 230, 20], function () {
    [[-52, 3], [6, 4], [64, 2]].forEach(function (h, i) { P(ell(h[0], -140, 25), { f: S[h[1]], w: 6 }); P(cr([[h[0] - 24, -146], [h[0], -170], [h[0] + 24, -146]]), { s: '#2a1d18', w: 12 }); dot(h[0] + 4, -142, 3.5); dot(h[0] + 16, -142, 3.5); P(cr([[h[0], -130], [h[0] + 9, -125], [h[0] + 18, -131]]), { w: 4 }); });
    P(cr([[-112, -112], [-84, -188], [0, -200], [84, -188], [120, -112]]), { s: C.blue, w: 17 }); P(cr([[-205, -40], [-208, -92], [-120, -114], [120, -114], [200, -88], [210, -40]]) + 'Z', { f: C.blue, w: 8 }); P(ln([-196, -52], [200, -52]), { s: C.tin, w: 8 }); HD.wheel(-118, -34, 36, C.ink); HD.wheel(122, -34, 36, C.ink); dot(200, -82, 11, '#fff6b8'); });
  async function walk(ctx) {
    var k = ctx.scene({ key: 'walk', sky: '#bfe3f5', ground: '#c9b48c', groundLine: C.brown, y: 640, maya: [150, 862, .72, 45], theo: [1450, 862, .72, 45], more: function () { P(poly([-720, 650], [2320, 650], [2320, 745], [-720, 745]), { f: '#8d8a86', s: C.dkgrey, w: 7 }); } });
    var LOOKS = [ROSA, RIDERS[0], RIDERS[1], RIDERS[2], coat('r4', C.purple, 4, { hat: 'cap', hatc: C.purple })], row = [];
    for (var i = 0; i < 6; i++) { row.push(HD.add({ x: i * 420 - 200, y: 644, z: 3, sx: 1.1, sy: 1.1, art: i % 2 ? HD.pics.tree : HD.art('fair-home' + i, [-190, -330, 190, 14], function () { P(poly([-140, 0], [-140, -170], [140, -170], [140, 0]), { f: ['#f0dca8', '', '#cfe0e8', '', '#e8b9a0'][i] || C.plaster, w: 7 }); P(poly([-170, -164], [0, -290], [170, -164]), { f: C.slate, w: 8 }); P(poly([-26, 0], [-26, -104], [26, -104], [26, 0]), { f: C.brown, w: 6 }); [-88, 88].forEach(function (x) { P(poly([x - 28, -70], [x - 28, -124], [x + 28, -124], [x + 28, -70]), { f: C.sky, w: 6 }); }); }) })); }
    var stop = HD.add({ x: 1250, y: 770, z: 15, art: HD.art('fair-stop', [-80, -430, 80, 14], function () { P(ln([0, 0], [0, -330]), { s: C.dkgrey, w: 14 }); P(poly([-66, -410], [66, -410], [66, -320], [-66, -320]), { f: GRN, w: 8 }); TX('BUS', 0, -346, { size: 52, c: '#ffffff' }); }) });
    var ps = LOOKS.map(function (l, i) { return HD.person(l, { x: 440 + i * 180, y: 800, sc: .74, z: 25 }); }), b = HD.add({ art: littleBus, x: -300, y: 742, z: 10, sx: 1.15 });
    ps.forEach(function (p) { p.ringR = 84; }); ctx.say('walk'); HD.move(b, { x: 760 }, 1500, 'out'); var left = ps.slice();
    while (left.length) { var p = await HD.tap(left, 'Walk instead of riding'); left = left.filter(function (q) { return q !== p; }); p.pose({ mouth: 'grin', rh: [90, -390] }); HD.jump(p, 22); }
    HD.sound('engine'); await HD.move(b, { x: 2100 }, 1100, 'in'); HD.remove(b); ps.forEach(function (p) { p.face(1).pose({ rh: null }); });
    var day = 1, dist = 0, board = HD.add({ x: 800, y: 190, z: 70, art: HD.art('fair-board', [-230, -90, 230, 90], function () { P(poly([-205, -68], [205, -68], [205, 68], [-205, 68]), { f: '#ffffff', w: 9, flat: true }); }) }), num = HD.add({ x: 800, y: 217, z: 71, paint: function (g) { g.font = '400 82px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.fillStyle = C.red; g.fillText('Day ' + day, 0, 0); } }); HD.pop(board);
    var lift = HD.add({ art: car, x: -900, y: 742, z: 11 }), empty = HD.add({ art: littleBus, x: 1950, y: 742, z: 10, sx: -1.15, sy: 1.15 }), grey = HD.add({ z: 2, alpha: 0, paint: function (g) { g.fillStyle = '#8ea0b4'; g.fillRect(-1500, -900, 4600, 1540); } });
    ctx.say('days');
    await HD.rub({ x: 100, y: 380, w: 1400, h: 470, axis: 'x', need: 6500, label: 'Keep them walking', onMove: function (u, dx) {
      var d = Math.min(120, Math.abs(dx)); dist += d; day = Math.round(1 + 380 * u); if (stop.on) { stop.x -= d; if (stop.x < -300) HD.remove(stop); } row.forEach(function (r) { r.x -= d * .7; if (r.x < -420) r.x += 2520; });
      ps.forEach(function (p, i) { p.step = Math.floor(dist / 75 + i) % 4; }); k.maya.step = k.theo.step = Math.floor(dist / 75) % 4; if (Math.random() < .3) HD.sound('step');
      empty.x = 1950 - 3400 * Math.max(0, Math.min(1, (u - .08) / .4)); lift.x = -500 + 2700 * Math.max(0, Math.min(1, (u - .5) / .45)); grey.alpha = Math.max(0, 1 - Math.abs(u - .45) * 6) * .8; if (u > .32 && u < .58) HD.puff('drop', 200 + Math.random() * 1300, 120, { n: 3, spread: 600, up: -500, fall: 700, life: 800, push: 20 }); } });
    ps.concat(k.maya, k.theo).forEach(function (p) { p.step = 0; }); day = 381; HD.cheer(); ps.forEach(function (p) { p.cheer(); }); await ctx.say('won');
    // the same bus, a new rule
    k = bus(ctx, 'after', '1956'); [RIDERS[0], FRONT[0]].forEach(function (r, i) { k.sit(r, i ? 2 : 0); }); var rosa = HD.person(ROSA, { x: 1090, y: 872, sc: .8, z: 46 }), seats = [4, 5, 3, 1].map(k.seat);
    ctx.say('any');
    await HD.drag({ items: [rosa], labels: ['Rosa Parks'], targets: seats, targetLabels: ['A seat at the front', 'The very front seat', 'A seat in the middle', 'A seat at the back'], near: 160, at: function (it, t) { return [WX(t.i), SIT]; }, onDrop: function () { rosa.z = 12; return HD.wait(250); } });
    HD.cheer(); rosa.pose({ mouth: 'grin', lh: [-60, -190] }); HD.sound('bell'); k.maya.cheer(); k.theo.cheer(); await HD.wait(1400); await HD.next();
  }

  // On the Big Timeline this pair sits at 1913. When the child has placed it, Rosa's bus joins it at 1955.
  var add = HD.add, cheer = HD.cheer, marks = [];
  HD.add = function (a) { var m = a.art && /^lab-(.+)0$/.exec(a.art.key || ''), pl = m && HD.PLACES.filter(function (p) { return p.when === m[1]; })[0]; if (pl) marks.push({ x: a.x, year: pl.year }); return add(a); };
  HD.cheer = function (x, y) {
    cheer(x, y); if (HD.stepNow !== HD.stepCount - 1) return;
    var later = marks.filter(function (m) { return m.year > 1955; })[0], before = marks.filter(function (m) { return m.year <= 1955; }).pop(); if (!later || !before) return; var gx = (later.x + before.x) / 2;
    HD.pop(add({ x: gx, y: 330, z: 18, sx: .29, art: littleBus })); HD.pop(add({ x: gx, y: 498, z: 19, art: HD.art('fair-1955', [-90, -60, 90, 26], function () { TX('1955', 0, 0, { size: 50, c: C.red, edge: '#ffffff' }); }) }));
  };

  HD.place({
    slug: 'fairness',
    L: {
      q: 'Purple, white and green! Who do you think wore this?', guess: 'I know! It’s a football scarf! Come on, you Purples!',
      vote: 'Long ago in Britain, it is voting day! People choose who makes the rules. Post the voting papers.', no1: 'Oh! Her paper is not allowed. Women could not vote for Parliament. Many poorer men could not, either.', no2: 'She is not allowed, either!', fair: 'That’s not fair!',
      banner: 'Lots of women said, “We want to vote too!” Colour in their banner. Rub all over it!', join: 'Some of them were called suffragettes. Who will join the march?', march: 'Off to Parliament, where the big rules are made!',
      emily: 'This is Emily Davison. One night in 1911, everybody in Britain was going to be counted.', where: 'Emily wanted to be counted inside Parliament! Where can she hide?', seen: 'We can still see her! Try another place.', shh: 'In the cupboard! Shh! Hold the door shut.', counted: 'She really did hide there! She wanted the list to say a woman was in Parliament.',
      died: 'Two years later, Emily went onto the track at a horse race. She was badly hurt, and she died.',
      v1918: 'Other women kept on asking. In 1918 the rule began to change. Try the papers again!', young: 'Only some women over thirty could vote. She is still too young.', v1928: 'So they still kept on asking. Now it is 1928!', all: 'At last! Women could vote at twenty-one, just the same as men.',
      rosa: 'A later time, a different country. America, 1955! This is Rosa Parks. Her job is sewing.', seat: 'Help Rosa find a seat on the bus.', front: 'A rule kept the front seats for white people. That was wrong. Try the middle.', rule: 'Drivers made Black people give up their seats to white people. That was wrong.', still: 'Three other people have already moved. Help Rosa stay. Press and hold!',
      arrest: 'Rosa said no. She was arrested. She was very brave.', others: 'She wasn’t the first person to say no, and she wasn’t alone.',
      walk: 'Black people in the city stopped using the buses. Ask everybody to walk instead!', days: 'They walked, and they shared cars, day after day. Keep them going!', won: 'Three hundred and eighty-one days! And the top judges said the bus rule was against the law.', any: 'Now, where would Rosa like to sit? She can choose!',
      clue: 'How do we know? Which of these could be real clues?', c1: 'The real bus that Rosa sat on. It is in a museum in America.', c2: 'A text message from Rosa.', c2no: 'It can’t be! There were no mobile phones in 1955.', c3: 'A book Rosa wrote about her life.', c4: 'A sash in purple, white and green.',
      answer: 'So it isn’t a football scarf, Theo! It’s a suffragette’s sash, from the march for votes.', end: 'And Rosa’s bus goes here, at 1955. When lots of people work together, unfair rules can change.'
    },
    ask: { thing: HD.art('fair-sash', [-200, -260, 200, 270], function () {
      [[1, 0], [-1, 1]].forEach(function (s) { P(cr([[-150 * s[0], -190], [-90 * s[0], -20], [40 * s[0], 120]]), { s: C.ink, w: 96 }); [[-28, VIO], [0, '#ffffff'], [28, GRN]].forEach(function (b) { P(cr([[-150 * s[0] + b[0], -190 - b[0] * .3 * s[0]], [-90 * s[0] + b[0], -20 - b[0] * .3 * s[0]], [40 * s[0] + b[0], 120 - b[0] * .3 * s[0]]]), { s: b[1], w: 27 }); }); });
      P(cr([[-150, -196], [-70, -236], [0, -242], [70, -236], [150, -196]]), { s: C.ink, w: 66 }); P(cr([[-150, -210], [-70, -250], [0, -256], [70, -250], [150, -210]]), { s: VIO, w: 18 }); P(cr([[-150, -192], [-70, -232], [0, -238], [70, -232], [150, -192]]), { s: '#ffffff', w: 18 }); P(cr([[-150, -174], [-70, -214], [0, -220], [70, -214], [150, -174]]), { s: GRN, w: 18 });
      [[-40, 230], [44, 236]].forEach(function (e) { P(ln([0, 120], e), { s: C.ink, w: 62 }); P(ln([-14, 122], [e[0] - 15, e[1]]), { s: VIO, w: 16 }); P(ln([0, 122], e), { s: '#ffffff', w: 16 }); P(ln([14, 122], [e[0] + 15, e[1]]), { s: GRN, w: 16 }); }); P(poly([-46, 88], [46, 80], [50, 140], [-44, 146]), { f: VIO, w: 9 }); }), y: 420, q: 'q', guess: 'guess',
      guessPic: function () { P(ell(-38, 14, 44), { f: '#ffffff', w: 7, flat: true }); P(poly([-38, -6], [-19, 8], [-26, 30], [-50, 30], [-57, 8]), { f: C.ink, w: 4 }); [[-38, -28, -38, -6], [4, 4, -19, 8], [-12, 50, -26, 30], [-64, 50, -50, 30], [-80, 4, -57, 8]].forEach(function (l) { P(ln([l[0], l[1]], [l[2], l[3]]), { w: 5 }); }); P(cr([[26, -56], [48, -30], [70, -56]]), { s: VIO, w: 20 }); P(ln([60, -36], [66, 50]), { s: VIO, w: 20 }); P(ln([61, -4], [65, -4]), { s: GRN, w: 20 }); P(ln([64, 28], [68, 28]), { s: GRN, w: 20 }); } },
    steps: [votes, march, hide, votesAgain, rosaBus, walk],
    clues: { say: 'clue', cards: [
      { label: 'A bus', say: 'c1', real: true, pic: function () { at(0, 92, .68, function () { littleBus.fn(); }); } },
      { label: 'A text message', say: 'c2', real: false, why: 'c2no', pic: function () { at(-60, 0, 1.5, function () { HD.draw.phone(1); }); P(poly([24, -80], [150, -80], [150, 0], [60, 0], [30, 30], [40, 0], [24, 0]), { f: C.green, w: 7 }); [54, 87, 120].forEach(function (x) { dot(x, -40, 9, '#ffffff'); }); } },
      { label: 'Rosa’s book', say: 'c3', real: true, pic: function () { P(poly([-92, -122], [92, -122], [92, 122], [-92, 122]), { f: C.blue, w: 9 }); P(ln([-70, -120], [-70, 120]), { s: C.night, w: 8 }); P(poly([-48, -92], [76, -92], [76, 48], [-48, 48]), { f: '#fff3cf', w: 6 }); at(14, 196, .62, function () { HD.figure(Object.assign({}, ROSA, { hold: null, hat: null, wear: 'suit' }), {}); }); P(poly([-60, 50], [84, 50], [84, 116], [-60, 116]), { f: C.blue, w: 0 }); TX('ROSA', 14, 102, { size: 46, c: '#ffffff' }); } },
      { label: 'A sash', say: 'c4', real: true, pic: function () { [[-24, VIO], [0, '#ffffff'], [24, GRN]].forEach(function (b, i) { if (!i) { P(cr([[-140, -80], [0, 40], [140, -80]]), { s: C.ink, w: 88 }); P(ln([0, 40], [30, 118]), { s: C.ink, w: 70 }); } P(cr([[-140, -80 + b[0]], [0, 40 + b[0]], [140, -80 + b[0]]]), { s: b[1], w: 25 }); }); [[-19, VIO], [0, '#ffffff'], [19, GRN]].forEach(function (b) { P(ln([b[0], 58], [30 + b[0], 114]), { s: b[1], w: 19 }); }); P(ell(0, 40, 34), { f: '#ffffff', w: 8 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
