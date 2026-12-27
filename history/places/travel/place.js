/* All aboard the steam train: getting about in the 1950s and 60s. Facts: channel/projects/history-world/research/facts/travel.md
   What the child does: finds the engine will not move without steam, shovels coal, pulls the whistle, drives to the seaside (and has to
   feed the fire again), sells bus tickets and rings twice, then fills today's street with cars. */
(function () {
  var rect = function (l, t, r, b) { return poly([l, t], [r, t], [r, b], [l, b]); };
  var coalLumps = function (x, y, w, n) { for (var i = 0; i < n; i++) P(bumpy(x - w / 2 + (i * 47) % w, y - (i % 3) * 16, 24, 19, .16, 5), { f: '#3b3b40', s: C.ink, w: 5 }); };
  var heap = HD.art('travel-heap', [-200, -200, 200, 20], function () { P(cr([[-180, 0], [-110, -110], [-20, -170], [80, -120], [180, 0], [-180, 0]]), { f: '#3b3b40', w: 8 }); coalLumps(0, -30, 260, 14); coalLumps(-10, -90, 130, 6); });
  var shovel = HD.art('travel-shovel', [-170, -90, 110, 60], function () { P(ln([-150, -40], [-20, 0]), { s: C.brown, w: 18 }); P(poly([-30, -26], [80, -18], [88, 36], [-24, 24]), { f: C.tin, s: C.iron, w: 8 }); coalLumps(34, 2, 70, 4); });
  var lever = HD.art('travel-lever', [-70, -200, 70, 30], function () { P(ln([0, 0], [0, -150]), { s: C.iron, w: 26 }); P(ell(0, -165, 30), { f: C.red, w: 7 }); P(ell(0, 0, 30), { f: C.tin, w: 7 }); });
  var base = HD.art('travel-base', [-90, -40, 90, 50], function () { P(rect(-75, -15, 75, 34), { f: C.iron, s: C.ink, w: 8 }); [-52, 52].forEach(function (x) { dot(x, 12, 7, C.tin); }); });
  var cord = HD.art('travel-cord', [-80, -150, 80, 90], function () { P(ln([0, -140], [0, 0]), { s: C.brown, w: 9 }); P(rect(-55, 0, 55, 40), { f: C.gold, s: '#9c7a10', w: 8 }); });

  // The engine seen from the side, facing right. No face, a tender of coal behind, an open cab so Maya and Theo show.
  var tender = HD.art('travel-tender', [-440, -250, -200, 10], function () { coalLumps(-320, -170, 170, 9); P(rect(-430, -165, -212, -50), { f: C.dkgreen, w: 9 }); P(ln([-405, -108], [-235, -108]), { s: C.gold, w: 6 }); });
  var engine = HD.art('travel-engine', [-220, -360, 340, 10], function () {
    P(rect(-200, -90, 300, -45), { f: C.ink, w: 7 });
    P(rect(-60, -205, 250, -90), { f: C.dkgreen, w: 9 }); P(rect(250, -208, 310, -87), { f: '#3b3b40', w: 9 });
    [0, 85, 170].forEach(function (x) { P(ln([x, -205], [x, -90]), { s: C.gold, w: 6 }); });
    P(rect(228, -285, 278, -208), { f: '#3b3b40', w: 8 }); P(rect(218, -300, 288, -282), { f: '#3b3b40', w: 7 }); P(cr([[60, -205], [70, -245], [105, -245], [115, -205]]), { f: C.gold, s: '#9c7a10', w: 7 });
    P(rect(-200, -172, -60, -90), { f: C.dkgreen, w: 9 }); P(ln([-194, -172], [-194, -305]), { s: C.dkgreen, w: 16 }); P(ln([-66, -172], [-66, -305]), { s: C.dkgreen, w: 16 }); P(rect(-212, -332, -48, -305), { f: C.ink, w: 7 });
  });
  var spoked = HD.art('travel-wheel', [-66, -66, 66, 66], function () { P(ell(0, 0, 56), { s: C.red, w: 15 }); for (var i = 0; i < 4; i++) { var a = i * .785; P(ln([-Math.cos(a) * 52, -Math.sin(a) * 52], [Math.cos(a) * 52, Math.sin(a) * 52]), { s: C.red, w: 9 }); } P(ell(0, 0, 13), { f: C.tin, w: 6 }); });
  function train(x, y, S) {
    var parts = [[tender, 24], [engine, 30]].map(function (p) { return HD.add({ art: p[0], x: x, y: y, z: p[1], sx: S }); });
    var wh = [[-385, -38, .7], [-260, -38, .7], [-135, -52, .95], [15, -52, .95], [150, -52, .95], [270, -36, .65]].map(function (p) { return HD.add({ art: spoked, x: x + p[0] * S, y: y + p[1] * S, z: 34, sx: p[2] * S }); });
    var rod = HD.add({ x: x, y: y - 52 * S, z: 36, sx: S, paint: function (g) { var r = wh[2].rot, ox = Math.cos(r) * 26, oy = Math.sin(r) * 26; g.lineCap = 'round'; g.strokeStyle = '#2b2b2b'; g.lineWidth = 22; g.beginPath(); g.moveTo(-135 + ox, oy); g.lineTo(150 + ox, oy); g.stroke(); g.strokeStyle = '#cfd6dd'; g.lineWidth = 12; g.stroke(); } });
    return { wheels: wh, parts: parts.concat(wh, rod) };
  }
  function gauge(x, y, sc) {                   // the needle points low (red) on the left and into the green on the right
    var g0 = HD.add({ x: x, y: y, z: 14, sx: sc, level: 0, paint: function (g) {
      function arc(a, b, c, w) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(0, 0, 76, a, b); g.stroke(); }
      g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(0, 0, 105, 0, 7); g.fill(); g.strokeStyle = '#8a6a10'; g.lineWidth = 14; g.stroke();
      arc(Math.PI * .85, Math.PI * 1.55, '#e8392c', 30); arc(Math.PI * 1.55, Math.PI * 2.15, '#43b04a', 30);
      var a = Math.PI * (.9 + g0.level * 1.05); g.strokeStyle = '#2b2b2b'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 84, Math.sin(a) * 84); g.stroke();
      g.fillStyle = '#2b2b2b'; g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fill(); g.font = '400 30px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.fillText('STEAM', 0, 64);
    } });
    return g0;
  }

  // ---- 1. In the cab: no steam, no go.
  async function cab(ctx) {
    var k = ctx.scene({ key: 'cab', sky: '#8fd0fa', ground: '#8a6a4a', groundLine: C.timber, y: 800, maya: [1200, 865, .75], theo: [1385, 865, .75], far: function () {
      P(rect(30, 60, 1570, 800), { f: '#54705a', s: C.ink, w: 14 }); [380, 1130].forEach(function (x) { P(ell(x, 205, 96), { f: C.sky, s: C.gold, w: 16 }); });
      P(cr([[520, 800], [520, 220], [640, 90], [960, 90], [1080, 220], [1080, 800]]), { f: '#3b3b40', w: 12 }); P(ln([560, 440], [1040, 440]), { s: C.copper, w: 18 });
    } });
    var glow = HD.add({ x: 800, y: 660, z: 9, art: HD.art('travel-firebox', [-190, -150, 190, 140], function () { P(cr([[-150, 110], [-160, -30], [-80, -120], [80, -120], [160, -30], [150, 110], [-150, 110]]), { f: '#1d1512', s: C.copper, w: 16 }); }) });
    var flames = HD.fire(800, 760, .25, 10), dial = gauge(800, 305, 1), stick = HD.add({ art: lever, x: 1010, y: 600, z: 20, rot: -.5 });
    HD.add({ art: base, x: 1010, y: 600, z: 21 });
    var pile = HD.add({ art: heap, x: 240, y: 800, z: 12, sx: 1.2 }), sh = HD.add({ art: shovel, x: 370, y: 640, z: 25, sx: 1.15 });
    await ctx.say('cab');
    await HD.tap(stick, 'Push the big lever'); HD.sound('clunk'); await HD.move(stick, { rot: .4 }, 300); HD.puff('steam', 1010, 520, { n: 2, up: 40, size: .5 }); k.theo.pose({ mouth: 'oh' }); await ctx.say('nosteam'); HD.move(stick, { rot: -.5 }, 300);
    ctx.say('shovel');
    for (var n = 0; n < 3; n++) {
      var mouth = HD.add({ x: 660, y: 570, w: 280, h: 200, z: 1 });
      await HD.drag({ items: [sh], labels: ['A shovel full of coal'], targets: [mouth], targetLabels: ['The fire'], showTargets: true, at: function () { return [790, 660]; },
        onDrop: function () { HD.sound('clunk'); sh.alpha = 0; HD.puff('spark', 800, 660, { n: 14, up: 200, spread: 160 }); HD.sound('crackle'); HD.move(flames, { base: .45 + n * .25 }, 500); HD.move(dial, { level: (n + 1) * .3 }, 900); return HD.wait(350); } });
      HD.remove(mouth); sh.x = 370; sh.y = 640; sh.alpha = 1; k.theo.pose({ mouth: 'grin' });
      if (n === 0) await ctx.say('heat1'); else if (n === 1) await ctx.say('heat2');
    }
    HD.remove(sh); HD.every(function () { if (Math.random() < .06) HD.puff('steam', 650 + Math.random() * 300, 190, { n: 1, up: 120, size: .7 }); });
    await ctx.say('green');
    var pull = HD.add({ art: cord, x: 610, y: 200, z: 30, ringR: 90 }); HD.pop(pull); ctx.say('whistle');
    await HD.rub({ actor: pull, axis: 'y', need: 500, label: 'Pull the whistle', ring: true, onMove: function (u, dx, dy) { pull.y = 200 + 40 * Math.abs(Math.sin(u * 9)); if (Math.random() < .2) { HD.sound('whistle'); HD.puff('steam', 610, 90, { n: 3, up: 120 }); } } });
    HD.sound('whistle'); HD.puff('steam', 610, 100, { n: 9, up: 150, spread: 120 }); pull.y = 200; k.maya.cheer(); k.theo.cheer(); await ctx.say('hot'); await HD.next();
  }

  // ---- 2. Drive to the seaside. Going uses steam, so the fire needs feeding again.
  async function drive(ctx) {
    ctx.scene({ key: 'line', sky: '#a9dcf7', y: 700, more: function () { P(ln([-720, 742], [2320, 742]), { s: C.iron, w: 14 }); for (var i = 0; i < 40; i++) P(ln([-700 + i * 76, 748], [-712 + i * 76, 782]), { s: C.timber, w: 16 }); P(ln([-720, 790], [2320, 790]), { s: C.iron, w: 14 }); } });
    var off = 0, going = false, level = 1, far = 2600;
    var things = [];
    function put(art, at, y, sc, z) { things.push({ a: HD.add({ art: art, x: at, y: y, z: z || 8, sx: sc || 1 }), at: at }); }
    var houses = HD.art('travel-town', [-200, -300, 200, 14], function () { HD.draw.brick(-85, 0, 130, 160); HD.draw.brick(85, 0, 130, 190, { wall: '#d99a6c' }); });
    var cow = HD.art('travel-cow', [-110, -130, 120, 14], function () { [-50, -20, 30, 58].forEach(function (x) { P(ln([x, -45], [x, 0]), { w: 12 }); }); P(cr([[-75, -45], [-78, -100], [50, -102], [66, -50], [-75, -45]]), { f: C.white, w: 7 }); P(bumpy(-25, -76, 26, 18, .15, 4), { f: C.ink, w: 0 }); P(ell(78, -102, 28, 24), { f: C.white, w: 7 }); dot(84, -108, 5); });
    var sea = HD.art('travel-sea', [-60, -340, 1100, 60], function () { P(rect(-40, -170, 1080, -60), { f: C.sea, s: C.blue, w: 8 }); for (var i = 0; i < 9; i++) P(cr([[i * 118, -120], [30 + i * 118, -138], [60 + i * 118, -120]]), { s: C.white, w: 7 }); P(rect(-40, -60, 1080, 30), { f: C.straw, s: C.bronze, w: 8 }); P(ln([520, -30], [520, -210]), { s: C.brown, w: 9 }); P(cr([[420, -190], [520, -270], [620, -190], [420, -190]]), { f: C.red, w: 8 }); P(poly([760, 0], [752, -60], [808, -60], [800, 0]), { f: C.blue, w: 7 }); P(poly([766, -60], [778, -92], [794, -60]), { f: C.straw, w: 6 }); });
    [200, 1350, 2250].forEach(function (x) { put(HD.pics.cloud, x, 140 + x % 90); });
    put(houses, 250, 680, 1); put(houses, 700, 680, .9); put(HD.pics.tree, 1150, 690); put(cow, 1450, 690); put(HD.pics.tree, 1700, 690, 1.2); put(cow, 2000, 690, .9); put(HD.pics.tree, 2350, 690);
    put(sea, far + 500, 700, 1, 9);
    var tr = train(830, 752, 1.3), m = HD.maya({ x: 610, y: 668, sc: .7, z: 26 }), t = HD.theo({ x: 710, y: 668, sc: .7, z: 27 });
    var dial = gauge(230, 250, 1); dial.level = 1;
    var reg = HD.add({ art: lever, x: 190, y: 850, z: 60, rot: -.5, ringR: 90 });
    HD.add({ art: base, x: 190, y: 850, z: 61 });
    var pile = HD.add({ art: heap, x: 1280, y: 868, z: 60, sx: .75 }); pile.alpha = 0;
    HD.every(function (dt) {
      reg.rot += ((going ? .4 : -.5) - reg.rot) * .2;
      if (!going) return; var d = dt * .5; off += d; things.forEach(function (o) { o.a.x = o.at - off; }); tr.wheels.forEach(function (w) { w.rot += d / (56 * w.sx); });
      if (Math.random() < .12) { HD.sound('chuff'); HD.puff('smoke', 1159, 362, { n: 2, up: 130, wind: -260, size: 1.1 }); }
    });
    function run(to, from) { return HD.hold({ actor: reg, ms: 4200, label: 'Hold the lever to go', ring: true, onHold: function (u, down) { going = down && u < 1; var want = from + (to - from) * u; if (off < want) { var d = want - off; off = want; things.forEach(function (o) { o.a.x = o.at - off; }); tr.wheels.forEach(function (w) { w.rot += d / (56 * w.sx); }); } dial.level = 1 - .8 * u; } }); }
    ctx.say('drive'); await run(far / 2, 0); going = false; t.pose({ mouth: 'oh' }); HD.puff('steam', 1159, 350, { n: 3, up: 60 });
    await ctx.say('low'); pile.alpha = 1; HD.pop(pile);
    for (var n = 0; n < 3; n++) { await HD.tap(pile, 'Shovel more coal'); HD.sound('clunk'); HD.puff('spark', 700, 520, { n: 8, up: 180 }); HD.puff('dust', 1300, 800, { n: 4 }); await HD.move(dial, { level: .2 + (n + 1) * .266 }, 300); }
    HD.remove(pile); t.pose({ mouth: 'grin' }); ctx.say('again'); await run(far, far / 2); going = false;
    HD.sound('whistle'); ctx.good(800, 300); m.cheer(); t.cheer(); await ctx.say('seaside'); await HD.next();
  }

  // ---- 3. The bus conductor: print tickets, then ring two dings.
  async function bus(ctx) {
    var roll = 0, moving = false;
    var k = ctx.scene({ key: 'bus-inside', sky: '#c4543a', ground: '#8a5a2b', groundLine: C.timber, y: 780, maya: [1250, 865, .66], theo: [1420, 865, .66], far: function () { P(rect(-720, 40, 2320, 90), { f: C.cream, w: 8 }); P(rect(-720, 500, 2320, 530), { f: C.cream, w: 8 }); } });
    k.maya.wear({ hat: 'peak', hatc: C.navy });
    HD.add({ z: 3, paint: function (g) { [330, 640, 950].forEach(function (x) { g.save(); g.beginPath(); g.rect(x, 150, 260, 300); g.fillStyle = '#bfe6fb'; g.fill(); g.clip(); for (var i = 0; i < 5; i++) { var hx = ((i * 260 - roll + x * .2) % 1300 + 1300) % 1300 + 150; g.fillStyle = i % 2 ? '#43b04a' : '#d9a066'; g.fillRect(hx, i % 2 ? 330 : 290, i % 2 ? 70 : 120, 200); } g.restore(); g.strokeStyle = '#5a3a1e'; g.lineWidth = 16; g.strokeRect(x, 150, 260, 300); }); } });
    HD.every(function (dt) { if (moving) roll += dt * .5; });
    var looks = [{ id: 'p1', c: C.blue, wear: 'coat', hat: 'bowler', skin: HD.SKIN[1] }, { id: 'p2', c: C.dkgreen, wear: 'dress', do: 'bun', hat: 'bonnet', hatc: C.pink, skin: HD.SKIN[3] }, { id: 'p3', c: C.bronze, hat: 'soft', hatc: C.brown, beard: C.grey, hair: C.grey, legs: C.dkgrey }];
    var seat = HD.art('travel-seat', [-130, -220, 130, 10], function () { P(cr([[-110, 0], [-112, -170], [0, -196], [112, -170], [110, 0]]), { f: C.dkgreen, w: 9 }); P(ln([-95, -150], [95, -150]), { s: C.gold, w: 7 }); });
    var folk = looks.map(function (l, i) { var x = 460 + i * 310, p = HD.person(l, { x: x, y: 760, sc: .78, z: 12 }); HD.add({ art: seat, x: x, y: 790, z: 16, sx: 1, sy: .66 }); p.pose({ rh: [96, -215] }); return p; });
    var coin = HD.art('travel-coin', [-46, -46, 46, 46], function () { P(poly.apply(null, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [Math.cos((i + .5) * Math.PI / 6) * 40, Math.sin((i + .5) * Math.PI / 6) * 40]; })), { f: C.gold, s: C.timber, w: 7 }); TX('3d', 0, 14, { size: 38, c: C.white, still: true }); });
    var coins = folk.map(function (p) { return HD.add({ art: coin, x: p.x + 80, y: 565, z: 22 }); });
    var mach = HD.add({ x: 170, y: 660, z: 20, art: HD.art('travel-machine', [-110, -260, 110, 90], function () { P(cr([[-60, -60], [-40, -240], [40, -240], [60, -60]]), { s: C.timber, w: 12 }); P(rect(-90, -70, 90, 70), { f: C.tin, s: C.iron, w: 9 }); P(rect(-60, -52, 60, -24), { f: C.ink, w: 5 }); P(ell(0, 30, 28), { f: C.red, w: 7 }); }) });
    var ticket = HD.art('travel-ticket', [-70, -90, 70, 90], function () { P(rect(-48, -75, 48, 75), { f: '#f7e7b0', s: C.brown, w: 7, flat: true }); TX('200', 0, -24, { size: 36, c: C.red }); TX('3d', 0, 36, { size: 52 }); });
    await ctx.say('bus');
    for (var n = 0; n < 3; n++) {
      await HD.tap(mach, 'Print a ticket'); HD.sound('tick'); HD.wobble(mach); var tk = HD.add({ art: ticket, x: 170, y: 520, z: 50 }); HD.pop(tk); if (n === 0) ctx.say('print');
      await HD.drag({ items: [tk], labels: ['The ticket'], targets: [folk[n]], targetLabels: ['This passenger'], showTargets: true, at: function () { return [folk[n].x + 80, 580]; },
        onDrop: function () { folk[n].pose({ mouth: 'grin' }); HD.sound('ding'); return HD.move(coins[n], { x: 170, y: 660, alpha: 0 }, 450); } });
      HD.move(tk, { sx: .6, sy: .6 }, 200);
      if (n === 0) await ctx.say('fare');
    }
    var bell = HD.add({ x: 1360, y: 270, z: 30, ringR: 90, art: HD.art('travel-bell', [-80, -110, 80, 70], function () { P(ln([0, -100], [0, -50]), { s: C.iron, w: 9 }); P(cr([[-58, 36], [-44, -30], [0, -56], [44, -30], [58, 36], [-58, 36]]), { f: C.gold, s: '#9c7a10', w: 8 }); P(ell(0, 48, 14), { f: C.iron, w: 5 }); }) }); HD.pop(bell);
    ctx.say('bell'); await HD.tap(bell, 'Ring the bell'); HD.sound('bell'); HD.wobble(bell); await ctx.say('one');
    await HD.tap(bell, 'Ring the bell again'); HD.sound('bell'); HD.wobble(bell); moving = true; HD.sound('engine'); k.maya.cheer(); k.theo.pose({ mouth: 'grin' }); await ctx.say('two'); await ctx.say('safe'); await HD.next();
  }

  // ---- 4. Then and now: drag time along and the street fills with cars.
  async function street(ctx) {
    ctx.scene({ key: 'cars', sky: '#a9dcf7', ground: '#b9b4ac', groundLine: C.dkgrey, y: 540, maya: [110, 868, .55], theo: [1390, 868, .55], more: function () { P(rect(-720, 590, 2320, 730), { f: C.dkgrey, w: 6 }); for (var i = 0; i < 20; i++) P(ln([-600 + i * 160, 604], [-520 + i * 160, 604]), { s: C.white, w: 7 }); [0, 1, 2, 3].forEach(function (j) { P(rect(640 + j * 62, 826, 696 + j * 62, 866), { s: C.white, w: 7 }); }); } });
    for (var i = 0; i < 10; i++) HD.add({ art: HD.art('travel-home' + i, [-90, -300, 90, 14], (function (i) { return function () { HD.draw.brick(0, 0, 108, 170, { wall: ['#c4543a', '#d99a6c', '#b9745a'][i % 3], door: [C.blue, C.dkgreen, C.red][i % 3] }); }; })(i)), x: 140 + i * 146, y: 545, z: 6 });
    var car = function (c) { return HD.art('travel-car' + c, [-84, -100, 84, 14], function () { P(cr([[-70, -16], [-70, -46], [-42, -52], [-28, -84], [24, -86], [44, -52], [70, -40], [72, -16], [-70, -16]]), { f: c, w: 7 }); P(rect(-22, -74, 20, -56), { f: '#e4f3fa', w: 5 }); HD.wheel(-42, -12, 17); HD.wheel(44, -12, 17); }); };
    var newCar = function (c) { return HD.art('travel-newcar' + c, [-84, -110, 84, 14], function () { P(cr([[-72, -16], [-74, -50], [-60, -90], [-20, -98], [16, -92], [46, -58], [72, -46], [74, -16], [-72, -16]]), { f: c, w: 7 }); P(poly([-52, -82], [-8, -86], [-8, -58], [-58, -58]), { f: '#e4f3fa', w: 5 }); P(poly([2, -86], [14, -82], [36, -58], [2, -58]), { f: '#e4f3fa', w: 5 }); HD.wheel(-42, -12, 18); HD.wheel(44, -12, 18); }); }, newc = ['#d8dde3', C.red, C.blue, '#ffffff', C.ink, '#d8dde3', C.red, C.blue];
    var order = [6, 2, 8, 0, 4, 9, 1, 5], cols = [C.ink, C.dkgreen, C.navy, C.iron, '#7c3040', C.ink, C.dkgreen, C.navy], shown = [];
    function fill(n) { while (shown.length < n) { var i = shown.length, a = HD.add({ art: car(cols[i]), x: 140 + order[i] * 146, y: 650, z: 10 }); HD.pop(a, 250); shown.push(a); } while (shown.length > n) HD.remove(shown.pop()); shown.forEach(function (a, i) { a.art = n > 5 ? newCar(newc[i]) : car(cols[i]); }); }
    fill(1);
    HD.add({ z: 4, x: 800, y: 710, art: HD.art('travel-bar', [-640, -80, 640, 90], function () { P(ln([-430, 60], [430, 60]), { s: C.ink, w: 14 }); [-430, 430].forEach(function (x) { P(ell(x, 60, 20), { f: C.white, w: 7 }); }); }) });
    var lab = function (t, x, c) { HD.add({ x: x, y: 872, z: 12, art: HD.art('travel-lab' + t, [-110, -50, 110, 20], function () { TX(t, 0, 0, { size: 44, c: c, edge: '#ffffff' }); }) }); };
    lab('1951', 370, C.red); lab('NOW', 1230, C.dkgreen);
    var knob = HD.add({ x: 370, y: 770, z: 40, art: HD.art('travel-knob', [-55, -55, 55, 55], function () { P(ell(0, 0, 46), { f: C.yellow, s: C.bronze, w: 9 }); P(ln([-14, -16], [16, 0], [-14, 16]), { w: 10 }); }) });
    var end = HD.add({ x: 1180, y: 720, w: 100, h: 100, z: 1 });
    await ctx.say('street51'); ctx.say('slide');
    await HD.drag({ items: [knob], labels: ['Move time on'], targets: [end], targetLabels: ['Today'], near: 60, at: function () { return [1230, 770]; },
      onMove: function (it) { it.y = 770; it.x = Math.max(370, Math.min(1230, it.x)); fill(1 + Math.round((it.x - 370) / 860 * 7)); }, onMiss: function () { fill(1); } });
    fill(8); ctx.good(800, 300); await ctx.say('now'); await ctx.say('thennow'); await HD.next();
  }

  var lunch = function () { P(rect(-70, -20, 70, 56), { f: C.red, w: 7 }); P(cr([[-30, -20], [-30, -46], [30, -46], [30, -20]]), { s: C.ink, w: 8 }); P(poly([-58, -20], [-28, -62], [4, -20]), { f: '#f7e7b0', s: C.bronze, w: 6 }); P(ell(44, -40, 22), { f: C.green, s: C.dkgreen, w: 6 }); };
  HD.place({
    slug: 'travel',
    L: {
      q: 'What is that big black heap behind the engine?', guess: 'I know! It’s the engine’s packed lunch!',
      cab: 'This is the cab of a steam engine. Push the big lever to make it go!', nosteam: 'Nothing! The train won’t move, because there is no steam yet.',
      shovel: 'You are the fireman now. Shovel the coal into the fire!', heat1: 'The coal burns. The fire heats a big tank of water, called the boiler.', heat2: 'The water boils and makes steam. Watch the needle go up!',
      green: 'The needle is in the green. That’s lots of steam!', whistle: 'Pull the whistle! Pull it up and down.', hot: 'Phew! Shovelling coal all day was hot, heavy work.',
      drive: 'Off to the seaside! Hold the lever down to make the train go.', low: 'Slower and slower. The steam is running out! Feed the fire again.', again: 'Plenty of steam. Hold the lever!', seaside: 'The seaside! The steam pushed rods, and the rods turned the wheels.',
      bus: 'Now you are a bus conductor. The driver drives, and you sell the tickets.', print: 'Your machine prints a ticket. Give it to the man.', fare: 'It costs three old pennies. People wrote that as three d.',
      bell: 'Everyone has a ticket. Ring the bell to tell the driver!', one: 'One ding! On London buses, one ding meant stop.', two: 'Two dings meant go. Off we go!', safe: 'Remember: never jump on or off a moving bus.',
      street51: 'Here is a street in 1951. Only one or two homes in every ten had a car.', slide: 'Drag the yellow button, all the way to today.', now: 'In England now, about three in every four homes have a car.', thennow: 'Lots more cars, and not so much room to play in the street.',
      clue: 'Which of these could be real clues from the days of steam?', c1: 'An old bus ticket, with the price on it.', c2: 'A fireman’s shovel, with a wide blade for coal.', c3: 'A real steam engine that has been looked after.', c4: 'A sat nav, to show the driver the way.', c4no: 'No! Drivers looked at paper maps then.',
      answer: 'Nearly right, Theo! The coal was the engine’s food. It burned it to make steam.', end: 'Some steam trains still run today. Ask a grown-up if they have seen one!'
    },
    ask: { thing: HD.art('travel-ask', [-330, -240, 330, 90], function () { coalLumps(0, -90, 380, 26); coalLumps(0, -140, 260, 12); P(rect(-250, -90, 250, 40), { f: C.dkgreen, w: 10 }); P(ln([-210, -25], [210, -25]), { s: C.gold, w: 7 }); HD.wheel(-160, 45, 38, C.red); HD.wheel(0, 45, 38, C.red); HD.wheel(160, 45, 38, C.red); }), y: 560, q: 'q', guess: 'guess', guessPic: lunch },
    steps: [cab, drive, bus, street],
    clues: { say: 'clue', cards: [
      { label: 'A bus ticket', say: 'c1', real: true, pic: function () { P(rect(-60, -105, 60, 105), { f: '#f7e7b0', s: C.brown, w: 8, flat: true }); TX('200', 0, -30, { size: 48, c: C.red }); TX('3d', 0, 55, { size: 70 }); } },
      { label: 'A fireman’s shovel', say: 'c2', real: true, pic: function () { P(ln([-130, -90], [10, 10]), { s: C.brown, w: 20 }); P(poly([0, -22], [120, 30], [80, 108], [-30, 40]), { f: C.tin, s: C.iron, w: 8 }); } },
      { label: 'A sat nav', say: 'c4', real: false, why: 'c4no', pic: function () { P(poly([-130, -84], [130, -84], [130, 84], [-130, 84]), { f: C.ink, w: 10 }); P(poly([-110, -66], [110, -66], [110, 66], [-110, 66]), { f: '#cfe8c0', w: 4, flat: true }); P(ln([-30, 64], [-30, 0], [50, 0], [50, -62]), { s: '#ffffff', w: 34 }); P(ln([-30, 60], [-30, 0], [50, 0], [50, -26]), { s: C.blue, w: 13 }); P(poly([26, -22], [50, -56], [74, -22]), { f: C.blue, s: C.blue, w: 4 }); P(ln([-40, 88], [-60, 116], [60, 116], [40, 88]), { w: 9 }); } },
      { label: 'A steam engine', say: 'c3', real: true, pic: function () { at(20, 90, .52, function () { P(rect(-200, -90, 220, -45), { f: C.ink, w: 9 }); P(rect(-60, -205, 210, -90), { f: C.dkgreen, w: 12 }); P(rect(140, -290, 190, -205), { f: C.ink, w: 9 }); P(rect(-200, -300, -60, -90), { f: C.dkgreen, w: 12 }); [-130, 20, 150].forEach(function (x) { HD.wheel(x, -45, 55, C.red); }); }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
