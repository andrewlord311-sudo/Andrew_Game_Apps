/* The Great Fire of London, 1666. Facts: channel/projects/history-world/research/facts/fire.md
   What the child does: finds out why the city was ready to burn, sees a spark become a fire, tries buckets (not enough), makes a gap to stop it,
   buries a cheese with Mr Pepys, and rebuilds in brick. The point: small causes, big effects, and why London was rebuilt differently. */
(function () {
  var HOUSE = [-95, -330, 95, 14];
  var house = HD.art('house', HOUSE, function () { HD.draw.wood(0, 0, 120, 200); });
  var house2 = HD.art('house2', HOUSE, function () { HD.draw.wood(0, 0, 112, 218, { wall: '#e3cfa0', roof: '#a8562f' }); });
  var houseHot = HD.art('house-hot', HOUSE, function () { HD.draw.wood(0, 0, 120, 200, { lit: true, wall: '#c98a55', roof: '#7c3b22' }); });
  var burnt = HD.art('burnt', HOUSE, function () { P(poly([-60, 0], [-54, -84], [-36, -40], [-14, -112], [6, -36], [30, -92], [44, -30], [60, 0]), { f: '#4b4642', w: 8 }); P(ln([-70, -4], [74, -30]), { s: C.ink, w: 13 }); });
  var rubble = HD.art('rubble', [-105, -70, 105, 16], function () { P(ln([-84, -4], [60, -26]), { s: C.timber, w: 15 }); P(ln([-50, -30], [84, -4]), { s: C.timber, w: 15 }); P(bumpy(-30, -10, 40, 16, .15, 6), { f: C.plaster, w: 6 }); P(bumpy(38, -9, 34, 14, .15, 6), { f: '#b5653a', w: 6 }); });
  var brickHouse = HD.art('brick-house', HOUSE, function () { HD.draw.brick(0, 0, 124, 206); });
  var bucket = HD.art('bucket', [-44, -66, 44, 40], function () { P(cr([[-24, -22], [0, -58], [24, -22]]), { s: C.timber, w: 6 }); P(poly([-26, -22], [26, -22], [19, 30], [-19, 30]), { f: C.brown, s: C.timber, w: 7 }); P(ell(0, -22, 26, 8), { f: C.sky, s: C.timber, w: 5 }); });
  var hook = HD.art('hook', [-30, -30, 330, 40], function () { P(ln([0, 0], [310, 0]), { s: C.timber, w: 14 }); P(cr([[4, 0], [-18, 4], [-20, 26], [2, 28]]), { s: C.iron, w: 11 }); });
  var CITY = { sky: '#a9dcf7', ground: '#c9b48c', groundLine: C.brown, y: 690 };
  var WORKERS = [{ id: 'w1', c: C.blue, hair: C.ink, legs: C.brown, hat: 'soft', hatc: C.brown }, { id: 'w2', wear: 'dress', c: C.dkgreen, apron: '#f4efe2', hat: 'bonnet', skin: HD.SKIN[1] }, { id: 'w3', c: C.bronze, hair: C.brown, legs: C.dkgrey, skin: HD.SKIN[3] }, { id: 'w4', c: C.slate, hair: '#7a3a1a', legs: C.brown, beard: '#7a3a1a' }];
  var PEPYS = { id: 'pepys', wear: 'coat', c: '#7c3040', c2: C.white, do: 'wig', hair: '#5a3a20', legs: C.dkgrey, scarf: C.white };

  // ---- 1. Why was London ready to burn?
  async function street(ctx) {
    var k = ctx.scene(Object.assign({ key: 'street', maya: [640, 820, .72], theo: [960, 820, .72], more: function () { for (var i = 0; i < 16; i++) P(ell(-600 + i * 190, 800 + (i % 3) * 40, 26, 9), { s: '#a38c62', w: 4 }); }, far: function () { P(poly([600, 690], [600, 470], [700, 470], [700, 330], [790, 330], [790, 470], [990, 470], [990, 690]), { f: '#cfd3d6', s: C.grey, w: 6 }); } }, CITY));
    HD.add({ art: house, x: 120, y: 700, z: 8, sx: 1.55 }); var left = HD.add({ art: house2, x: 375, y: 700, z: 9, sx: 1.5 });
    var shop = HD.add({ art: HD.art('bakery', [-130, -350, 170, 14], function () { HD.draw.wood(0, 0, 130, 210, { wall: '#f0dca8' }); P(ln([72, -96], [140, -96]), { s: C.iron, w: 6 }); P(ell(112, -66, 30, 19), { f: C.bronze, s: C.timber, w: 6 }); P(ln([98, -74], [104, -58]), { w: 4 }); P(ln([114, -76], [120, -58]), { w: 4 }); }), x: 1160, y: 700, z: 9, sx: 1.5 });
    HD.add({ art: house, x: 1440, y: 700, z: 8, sx: 1.55 });
    var sun = HD.add({ art: HD.pics.sun, x: 800, y: 130, z: 3, idle: function (a, t) { a.rot = HD.calm ? 0 : Math.sin(t / 1500) * .12; } });
    var wood = HD.add({ art: HD.art('hay', [-120, -120, 120, 14], function () { P(bumpy(0, -42, 92, 44, .1, 9), { f: C.straw, s: C.bronze, w: 7 }); for (var i = 0; i < 9; i++) P(ln([-70 + i * 17, -14 - (i % 3) * 18], [-54 + i * 17, -40 - (i % 3) * 16]), { s: C.bronze, w: 4 }); }), x: 800, y: 706, z: 12 });
    await ctx.say('street');
    await ctx.look([
      { a: left, label: 'The wooden houses', say: 'wood', act: function (a) { HD.sound('clunk'); return HD.wobble(a); } },
      { a: sun, label: 'The hot sun', say: 'dry', act: function (a) { HD.sound('sizzle'); return HD.move(a, { sx: 1.35, sy: 1.35 }, 500).then(function () { return HD.move(a, { sx: 1, sy: 1 }, 500); }); } },
      { a: wood, label: 'The dry straw', say: 'straw', act: function (a) { HD.puff('dust', a.x, a.y - 60, { n: 8, up: 180 }); return HD.wobble(a); } },
      { a: shop, label: 'The baker’s shop', say: 'baker', act: function (a) { HD.sound('bell'); for (var i = 0; i < 3; i++) HD.wait(i * 260).then(function () { HD.puff('smoke', a.x, 250, { n: 2, up: 140, size: .8 }); }); return HD.wait(700); } }
    ], { kids: k, min: 3 });
  }

  // ---- 2. The spark. The child guides it, so sees how small a start it was.
  async function spark(ctx) {
    HD.scene; ctx.scene({ key: 'oven', sky: '#6b4a34', ground: '#8a6a4a', groundLine: C.timber, y: 720, far: function () {
      for (var i = 0; i < 9; i++) P(ln([-700 + i * 300, -480], [-700 + i * 300, 720]), { s: '#573a27', w: 9 });
      P(poly([1050, 90], [1330, 90], [1330, 330], [1050, 330]), { f: C.night, s: C.timber, w: 13 }); P(ell(1240, 170, 34), { f: '#fdf3b4', s: C.gold, w: 4 }); P(ln([1190, 90], [1190, 330]), { s: C.timber, w: 9 });
      P(cr([[120, 720], [120, 380], [250, 220], [470, 220], [600, 380], [600, 720]]), { f: C.brick, s: '#6d2a1c', w: 11 }); P(cr([[220, 720], [220, 520], [360, 420], [500, 520], [500, 720]]), { f: '#2a1a14', s: '#6d2a1c', w: 9 }); } });
    HD.fire(360, 712, .62, 10); HD.fire(420, 714, .38, 11);
    var sticks = HD.add({ x: 1130, y: 742, z: 12, art: HD.art('sticks', [-150, -110, 150, 20], function () { for (var i = 0; i < 6; i++) P(ln([-120 + i * 12, -8 - i * 14], [110 - i * 8, -14 - i * 13]), { s: i % 2 ? C.brown : C.timber, w: 17 }); }) });
    var baker = HD.person({ id: 'baker', c: '#e9e2d0', legs: C.brown, apron: '#fff', hat: 'soft', hatc: '#fff', hair: C.brown, tache: C.brown }, { x: 760, y: 770, sc: .95, z: 14 }); baker.pose({ shut: true, mouth: 'oh' });
    baker.bubble(function () { TX('z', -40, 26, { size: 64, c: C.blue }); TX('Z', 6, 12, { size: 82, c: C.blue }); TX('Z', 58, -10, { size: 100, c: C.blue }); }, 0, { think: true, key: 'zzz' });
    await ctx.say('night'); ctx.say('spark');
    var dot1 = HD.add({ x: 450, y: 640, z: 60, paint: function (g, t) { g.fillStyle = '#ffd23e'; g.beginPath(); g.arc(0, 0, 13 + Math.sin(t / 60) * 3, 0, 7); g.fill(); g.strokeStyle = '#e8392c'; g.lineWidth = 5; g.stroke(); } });
    await HD.trace([[450, 640], [560, 470], [720, 330], [900, 380], [1010, 560], [1120, 690]], { label: 'Follow the spark', ink: '#ffb52e', width: 7, onMove: function (u, p) { dot1.x = p[0]; dot1.y = p[1]; if (Math.random() < .3) HD.puff('spark', p[0], p[1], { n: 1, spread: 10, up: 40, life: 500 }); } });
    HD.remove(dot1); HD.sound('crackle'); var f1 = HD.fire(1120, 730, .2, 13); await HD.move(f1, { base: 1.25 }, 900, 'out'); HD.sound('whoosh'); baker.pose({ shut: false, mouth: 'wow', lh: [-96, -400], rh: [96, -400] }); HD.shake(8);
    HD.fire(1230, 735, .8, 13); var stop = HD.loop('crackle', 500);
    await ctx.say('woosh'); stop(); await HD.next();
  }

  // ---- 3. Buckets. A real try that really is not enough.
  async function buckets(ctx) {
    var k = ctx.scene(Object.assign({ key: 'river', maya: [690, 872, .6, 45], theo: [900, 872, .6, 45], more: function () { P(cr([[-720, 830], [-200, 806], [150, 760], [330, 800], [390, 940], [420, 1420], [-720, 1420]]), { f: C.sea, s: C.blue, w: 9 }); [[-60, 900], [120, 860], [220, 960], [-240, 980]].forEach(function (w) { P(cr([[w[0] - 34, w[1]], [w[0] - 16, w[1] - 14], [w[0], w[1]], [w[0] + 16, w[1] - 14], [w[0] + 34, w[1]]]), { s: '#1d5fb8', w: 6 }); }); } }, CITY, { sky: '#e9b58a' }));
    var hs = [1300, 1500].map(function (x, i) { return HD.add({ art: i ? house2 : houseHot, x: x, y: 700, z: 8, sx: 1.45 }); }), blaze = HD.fire(1290, 420, 1.35, 20), low = HD.fire(1330, 700, .8, 21), stop = HD.loop('crackle', 600);
    HD.every(function () { if (Math.random() < .05) HD.puff('smoke', blaze.x + 20, 270, { n: 1, up: 170, wind: 90, size: 1.2, life: 2200, z: 6 }); });
    var line = WORKERS.map(function (w, i) { return HD.person(w, { x: 360 + i * 215, y: 740 - i * 3, sc: .68, z: 22 }); }); line.forEach(function (p) { p.pose({ rh: [104, -210] }); });
    await ctx.say('buckets');
    for (var n = 0; n < 3; n++) {
      var b = HD.add({ art: bucket, x: 235, y: 790, z: 48, sx: 1.15 }), stops = line.map(function (p) { return HD.add({ x: p.x + 40, y: 560, w: 60, h: 90, z: 1 }); });
      if (n === 0) { // first bucket: hand to hand
        for (var i = 0; i < line.length; i++) { await HD.tap(line[i], 'Pass the bucket to this person'); HD.move(b, { x: line[i].x + 62, y: 600 }, 260, 'out'); await HD.jump(line[i], 14); }
      } else { ctx.say(n === 1 ? 'more' : 'more2'); await HD.tap(b, 'Fill another bucket'); HD.sound('splash'); for (var j = 0; j < line.length; j++) { HD.sound('step'); await HD.move(b, { x: line[j].x + 62, y: 600 }, 170, 'line'); } }
      await HD.move(b, { x: 1190, y: 520, rot: 1.3 }, 260); HD.sound('splash'); HD.puff('drop', 1240, 480, { n: 16, push: 260, up: 160, fall: 700, life: 700, wind: 160 }); HD.puff('steam', 1290, 420, { n: 5, up: 200 }); HD.sound('sizzle'); HD.remove(b); HD.remove(stops);
      await HD.move(blaze, { base: 1.05 }, 350); await HD.move(blaze, { base: 1.45 + n * .22 }, 650);
    }
    line.concat(k.maya, k.theo).forEach(function (p) { p.pose({ mouth: 'oh' }); }); HD.sound('whoosh'); hs[1].art = houseHot; var f = HD.fire(1500, 420, .2, 20); await HD.move(f, { base: 1.3 }, 700);
    await ctx.say('toobig'); stop(); await HD.next();
  }

  // ---- 4. Make a gap. Turn by turn: you pull down one house, then the wind moves the fire one house on. Sparks jump one empty plot, never two.
  async function gap(ctx) {
    var N = 7, X = function (i) { return 170 + i * 210; }, done = false, first = true;
    while (!done) {
      var k = ctx.scene(Object.assign({ key: 'row', maya: [560, 868, .55, 45], theo: [760, 868, .55, 45] }, CITY, { sky: '#e9b58a', y: 660 }));
      var plots = []; for (var i = 0; i < N; i++) plots.push({ i: i, s: 'up', a: HD.add({ art: i % 2 ? house2 : house, x: X(i), y: 676, z: 8, sx: 1.32, ringR: 88 }), f: null });
      var stop = HD.loop('crackle', 700);
      HD.add({ z: 4, paint: function (g, t) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 9; g.lineCap = 'round'; for (var i = 0; i < 4; i++) { var x = (t * .32 + i * 520) % 2300 - 400, y = 90 + i * 46; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 80, y - 34, x + 150, y + 30, x + 230, y); g.stroke(); } } });
      function light(p) { p.s = 'fire'; p.a.art = houseHot; p.f = HD.fire(p.a.x, 470, .1, 20); HD.move(p.f, { base: 1.12 }, 600, 'out'); HD.sound('whoosh'); return HD.wait(650); }
      await light(plots[0]);
      var crew = HD.person(WORKERS[3], { x: 1500, y: 790, sc: .66, z: 44 }), pole = HD.add({ art: hook, x: 1280, y: 610, z: 43, rot: .42 });
      crew.pose({ lh: [-70, -200], rh: [40, -210] }); pole.idle = function () { pole.x = crew.x - 210; pole.y = crew.y - 190; };
      if (first) { await ctx.say('gap1'); await ctx.say('gap2'); } else await ctx.say('again');
      var front = 0, turns = 0, won = false, lost = false;
      while (!won && !lost) {
        var ups = plots.filter(function (p) { return p.s === 'up'; }), cut = plots.filter(function (p) { return p.s === 'gone'; });
        if (!ups.length) { lost = true; break; }
        // the best move, for the helping hand: finish a double gap well ahead of the fire
        var best = cut.length ? plots[cut[0].i + 1] && plots[cut[0].i + 1].s === 'up' ? plots[cut[0].i + 1] : plots[cut[0].i - 1] : plots[3];
        if (!best || best.s !== 'up') best = ups[ups.length - 1];
        var pick = await HD.tap(ups.map(function (p) { return p.a; }), ups.map(function (p) { return 'Pull down house ' + (p.i + 1); }), { right: best.a, ring: turns === 0 }), p = plots.filter(function (z) { return z.a === pick; })[0];
        await crew.walk(Math.min(1540, p.a.x + 210), 420); HD.sound('clunk'); await HD.wobble(p.a); HD.sound('crash'); HD.shake(12); HD.puff('dust', p.a.x, 600, { n: 14, spread: 150, up: 220, push: 320 }); p.s = 'gone'; p.a.art = rubble; await HD.wait(350); turns++;
        // the wind blows the fire along
        var nx = plots[front + 1], nn = plots[front + 2];
        if (!nx) { lost = true; break; }
        if (nx.s === 'up') { front++; await light(nx); }
        else if (nn && nn.s === 'up') { HD.puff('spark', X(front), 430, { n: 14, wind: 520, push: 90, up: 150, fall: 160, life: 900 }); await HD.wait(500); front += 2; await light(nn); if (!won) await ctx.say('jumped'); }
        else { won = true; }
        if (!won && front >= N - 2) lost = true;
        if (turns === 1 && !lost && first) await ctx.say('gap3');
      }
      first = false; stop();
      if (won) {
        done = true; HD.puff('spark', X(front), 430, { n: 12, wind: 260, push: 60, up: 120, fall: 260, life: 900 }); await HD.wait(700); k.maya.cheer(); k.theo.cheer(); HD.cheer(); await ctx.say('stopped');
        plots.forEach(function (p) { if (p.f) HD.move(p.f, { base: .02, alpha: 0 }, 1800).then(function () { p.a.art = burnt; HD.puff('smoke', p.a.x, 560, { n: 3 }); }); }); await ctx.say('wind'); await HD.next();
      } else { k.maya.pose({ mouth: 'oh' }); k.theo.pose({ mouth: 'oh' }); await ctx.say('lost'); }
    }
  }

  // ---- 5. Mr Pepys saves his cheese
  async function cheese(ctx) {
    var k = ctx.scene({ key: 'garden', sky: '#f3c49a', y: 600, maya: [240, 800, .72], theo: [1340, 800, .72], far: function () { P(poly([-700, 600], [-700, 470], [2300, 470], [2300, 600]), { f: '#b98a5a', s: C.timber, w: 8 }); for (var i = 0; i < 24; i++) P(ln([-680 + i * 125, 470], [-680 + i * 125, 600]), { s: C.timber, w: 6 }); [[180, 1], [420, .8], [1180, .9], [1420, 1.1]].forEach(function (f) { at(f[0], 474, f[1] * .9, function () { P(tear(0, 0, 60, 165), { f: C.red, s: C.red, w: 5 }); P(tear(0, 0, 38, 105), { f: C.orange, s: C.orange, w: 5 }); }); }); } });
    var pepys = HD.person(PEPYS, { x: 480, y: 770, sc: .92, z: 25 }), hole = HD.add({ x: 820, y: 790, z: 12, sx: .05, art: HD.art('hole', [-190, -70, 190, 70], function () { P(ell(0, 0, 165, 52), { f: '#4a2f1c', s: C.timber, w: 11 }); }) }), heap = HD.add({ x: 1080, y: 800, z: 13, sx: .05, art: HD.art('heap', [-130, -130, 130, 20], function () { P(cr([[-112, 0], [-60, -78], [0, -108], [62, -72], [112, 0]]), { f: C.soil, s: C.timber, w: 8 }); }) });
    await ctx.say('pepys'); ctx.say('dig');
    await HD.rub({ x: 620, y: 640, w: 420, h: 220, need: 2600, label: 'Dig the hole', onMove: function (u) { hole.sx = hole.sy = .05 + u * .95; heap.sx = heap.sy = .05 + u * .95; if (Math.random() < .25) { HD.puff('dust', 840, 770, { n: 1, up: 260, wind: 200, fall: 500 }); HD.sound('scribble'); } } });
    ctx.good(820, 740); ctx.say('hide');
    var wine = HD.add({ x: 1210, y: 640, z: 30, art: HD.art('wine', [-50, -130, 50, 40], function () { P(cr([[-12, -112], [-14, -66], [-36, -40], [-34, 28], [34, 28], [36, -40], [14, -66], [12, -112], [-12, -112]]), { f: C.dkgreen, w: 7 }); P(ln([-10, -116], [10, -116]), { s: C.brown, w: 14 }); }) }), ch = HD.add({ x: 660, y: 560, z: 30, art: HD.art('cheese', [-90, -70, 90, 60], function () { P(poly([-74, 40], [-74, -18], [30, -52], [76, -8], [76, 40]), { f: C.yellow, s: C.bronze, w: 8 }); P(ln([-74, -14], [76, -8]), { s: C.bronze, w: 6 }); }) });
    await HD.drag({ items: [ch, wine], labels: ['Mr Pepys’s cheese', 'His wine'], targets: [hole], targetLabels: ['Into the hole'], at: function (it) { return [it === ch ? 780 : 870, 780]; }, onDrop: function (it) { HD.sound('clunk'); it.z = 12.5; HD.move(it, { sx: .72, sy: .72 }, 200); } });
    ctx.say('cover'); await HD.rub({ x: 620, y: 640, w: 620, h: 220, need: 1500, label: 'Cover it with earth', onMove: function (u) { heap.x = 1080 - 260 * u; heap.z = 20; heap.sy = 1 - u * .45; } });
    HD.remove([ch, wine]); pepys.cheer(); k.theo.cheer(); await ctx.say('diary'); await HD.next();
  }

  // ---- 6. Build it better
  async function build(ctx) {
    var k = ctx.scene(Object.assign({ key: 'rebuild', maya: [610, 850, .62], theo: [1130, 850, .62] }, CITY, { y: 640 })), plots = [350, 800, 1250].map(function (x) { return HD.add({ art: burnt, x: x, y: 655, z: 8, sx: 1.45 }); });
    var pile = function (x, b) { return HD.add({ x: x, y: 810, z: 30, art: HD.art(b ? 'bricks' : 'planks', [-120, -110, 120, 24], function () { if (b) for (var r = 0; r < 3; r++) for (var c = 0; c < 3 - (r === 2 ? 1 : 0); c++) P(poly([-98 + c * 66 + r * 14, -r * 31], [-38 + c * 66 + r * 14, -r * 31], [-38 + c * 66 + r * 14, -28 - r * 31], [-98 + c * 66 + r * 14, -28 - r * 31]), { f: C.brick, s: '#6d2a1c', w: 6 }); else for (var i = 0; i < 4; i++) P(poly([-100 + i * 8, -i * 24], [92 - i * 8, -i * 24], [92 - i * 8, -20 - i * 24], [-100 + i * 8, -20 - i * 24]), { f: C.brown, s: C.timber, w: 6 }); }) }); };
    await ctx.say('homes'); await ctx.say('king');
    for (var n = 0; n < 3; n++) {
      var wood = pile(n === 1 ? 1370 : 230, false), bricks = pile(n === 1 ? 230 : 1370, true); HD.pop(wood); HD.pop(bricks); wood.homeless = true;
      await new Promise(function (ok) { var ended = false;
        HD.drag({ items: [bricks, wood], labels: ['Bricks', 'Wood'], targets: [plots[n]], targetLabels: ['Build here'], accept: function (it) { return it === bricks; }, onMiss: function () { ctx.say('notwood'); HD.puff('spark', plots[n].x, 520, { n: 12, up: 220 }); HD.sound('crackle'); },
          onDrop: function () { if (ended) return; ended = true; HD.remove([bricks, wood]); plots[n].art = brickHouse; HD.sound('clunk'); HD.pop(plots[n]); HD.puff('dust', plots[n].x, 640, { n: 8 }); HD.wait(700).then(ok); } }); });
    }
    var mon = HD.add({ x: 1025, y: 655, z: 7, sx: 1.25, art: HD.art('monument', [-80, -480, 80, 14], function () { P(poly([-46, 0], [-46, -70], [46, -70], [46, 0]), { f: C.stone, w: 7 }); P(poly([-22, -70], [-19, -360], [19, -360], [22, -70]), { f: C.stone, w: 7 }); [-8, 8].forEach(function (x) { P(ln([x, -80], [x, -350]), { s: C.grey, w: 4 }); }); P(ln([-38, -366], [38, -366]), { w: 14 }); P(poly([-13, -372], [-13, -398], [13, -398], [13, -372]), { f: C.stone, w: 6 }); P(tear(0, -398, 24, 62), { f: C.gold, s: '#9c7a10', w: 6 }); }) }); HD.pop(mon, 700); HD.cheer(1025, 300); k.maya.cheer(); k.theo.cheer();
    await ctx.say('monument'); await HD.next();
  }

  var candle = function () { P(poly([-19, 52], [-19, -14], [19, -14], [19, 52]), { f: C.pink, w: 6 }); P(tear(0, -18, 13, 38), { f: C.orange, s: C.orange, w: 4 }); P(ln([-62, 54], [62, 54]), { s: C.brown, w: 12 }); };
  HD.place({
    slug: 'fire',
    L: {
      q: 'Why did somebody build this giant stone tower in London?', guess: 'I know! It’s the biggest birthday candle in the world!',
      street: 'London, 1666. It has been hot for weeks. Have a look around!', wood: 'The houses are made of wood, and they are squashed up close together.', dry: 'It has hardly rained all summer. Everything is as dry as a biscuit.', straw: 'Dry straw! It would burn in no time.', baker: 'This is a baker’s shop in Pudding Lane. The baker is called Thomas Farriner.',
      night: 'It’s the middle of the night. Thomas Farriner’s bakery is quiet.', spark: 'Perhaps it began with one tiny spark. Where does it go?', woosh: 'Fire! Now the whole bakery is burning!',
      buckets: 'There is no fire brigade! People pass buckets of water from the river. Can you help?', more: 'More water! Quick!', more2: 'One more!', toobig: 'It’s no good. The buckets are too small, and the wind keeps blowing the fire along.',
      gap1: 'So people tried something surprising. They pulled houses down on purpose!', gap2: 'If there is a big gap, the fire has nothing to burn. Which house shall we pull down?', gap3: 'The wind blew the fire along to the next house! Make the gap wider.', jumped: 'Oh no! The sparks jumped over the little gap.', lost: 'The fire got past us. Let’s try again with a wider gap!', again: 'Get ahead of the fire, and pull down two houses side by side.',
      stopped: 'You did it! The gap was too wide for the fire to jump.', wind: 'Then the wind dropped. After about four days, the Great Fire was nearly out.',
      pepys: 'This is Samuel Pepys. The fire is coming closer, and he is worried about his cheese!', dig: 'Help him dig a hole. Rub the ground!', hide: 'In go the cheese and the wine.', cover: 'Now cover them up!', diary: 'He really did this! We know, because he wrote it in his diary.',
      homes: 'Most people got away, but many lost their homes.', king: 'More than thirteen thousand houses had burned. King Charles made a rule: new houses must be brick or stone. Can you build them?', notwood: 'Not wood! That’s what burned so fast.', monument: 'And they built the Monument, a tall tower with golden flames on top, so nobody would forget.',
      clue: 'How do we know all this really happened? Which of these could be real clues from 1666?', c1: 'Samuel Pepys’s diary. He wrote down what he saw.', c2: 'A photograph of the fire.', c2no: 'It can’t be! Nobody had invented cameras yet.', c3: 'A leather fire bucket, more than three hundred years old.', c4: 'A map from the time, showing all the streets that burned.',
      answer: 'So it isn’t a birthday candle, Theo! It’s the Monument, and it helps us remember the Great Fire.', end: 'Never play with fire. If there is a fire, get out and call 999!'
    },
    ask: { thing: HD.art('monument-pic', [-190, -290, 190, 290], function () { P(poly([-165, -265], [165, -265], [165, 265], [-165, 265]), { f: '#dff1fb', s: C.brown, w: 14 }); at(0, 236, 1.02, function () { P(poly([-50, 0], [-50, -66], [50, -66], [50, 0]), { f: C.stone, w: 7 }); P(poly([-24, -66], [-20, -350], [20, -350], [24, -66]), { f: C.stone, w: 7 }); P(ln([-40, -356], [40, -356]), { w: 14 }); P(poly([-13, -362], [-13, -388], [13, -388], [13, -362]), { f: C.stone, w: 6 }); P(tear(0, -388, 24, 60), { f: C.gold, s: '#9c7a10', w: 6 }); P(ln([-150, 0], [150, 0]), { s: C.dkgreen, w: 10 }); }); }), y: 420, q: 'q', guess: 'guess', guessPic: candle },
    steps: [street, spark, buckets, gap, cheese, build],
    clues: { say: 'clue', cards: [
      { label: 'A diary', say: 'c1', real: true, pic: function () { HD.draw.book(130, 170); P(cr([[70, 40], [120, -40], [150, -110]]), { s: C.tin, w: 12 }); } },
      { label: 'A photograph', say: 'c2', real: false, why: 'c2no', pic: function () { HD.draw.photo(250, 220, function () { at(-20, 50, .55, function () { HD.draw.wood(0, 0, 110, 170); P(tear(0, -150, 50, 130), { f: C.grey, w: 5 }); }); }); at(110, 80, .75, function () { HD.draw.camera(1); }); } },
      { label: 'A leather bucket', say: 'c3', real: true, pic: function () { at(0, 12, 2.1, function () { P(cr([[-24, -22], [0, -58], [24, -22]]), { s: C.timber, w: 5 }); P(poly([-26, -22], [26, -22], [19, 30], [-19, 30]), { f: C.brown, s: C.timber, w: 5 }); P(ln([-23, 0], [22, 0]), { s: C.timber, w: 3 }); }); } },
      { label: 'An old map', say: 'c4', real: true, pic: function () { P(poly([-140, -100], [140, -110], [134, 106], [-144, 100]), { f: '#f1e2bb', s: C.brown, w: 7 }); P(cr([[-136, 60], [-40, 40], [40, 66], [132, 44]]), { s: C.sea, w: 22 }); P(bumpy(6, -20, 74, 44, .12, 6), { f: '#ffffff', s: C.red, w: 6 }); [[-110, -70], [-104, -20], [106, -66], [110, -10], [-84, 6]].forEach(function (p) { P(poly([p[0], p[1]], [p[0] + 18, p[1]], [p[0] + 18, p[1] + 16], [p[0], p[1] + 16]), { f: C.brick, w: 4 }); }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
