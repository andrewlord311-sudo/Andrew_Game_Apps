/* The day the street watched telly: telephones, letters and television in the 1950s. Facts: channel/projects/history-world/research/facts/phones.md
   What the child does: queues at the phone box, finds out it wants pennies, dials by turning, writes and posts a letter, pedals a telegram,
   turns the aerial until the Coronation comes clear, lets the neighbours in, and colours the picture as it was in London. */
(function () {
  var rect = function (l, t, r, b) { return poly([l, t], [r, t], [r, b], [l, b]); };
  var box = HD.art('phones-kiosk', [-140, -500, 140, 14], function () {
    P(rect(-112, -400, 112, 0), { f: C.red, s: '#8a1f15', w: 10 }); P(cr([[-120, -400], [-90, -450], [0, -478], [90, -450], [120, -400], [-120, -400]]), { f: C.red, s: '#8a1f15', w: 10 });
    P(rect(-78, -396, 78, -364), { f: C.white, w: 5 }); TX('TELEPHONE', 0, -370, { size: 26, still: true });
    for (var r = 0; r < 6; r++) for (var c = 0; c < 3; c++) P(rect(-76 + c * 53, -345 + r * 50, -30 + c * 53, -303 + r * 50), { f: '#e4f3fa', s: '#8a1f15', w: 5 });
    P(poly([-16, -430], [-24, -452], [-8, -442], [0, -460], [8, -442], [24, -452], [16, -430]), { f: C.gold, s: '#9c7a10', w: 4 });
  });
  var handset = function () { P(cr([[-22, -130], [-46, -60], [-46, 60], [-22, 130]]), { s: C.ink, w: 40 }); P(ell(-16, -140, 44, 34), { f: C.ink, w: 7 }); P(ell(-16, 140, 44, 34), { f: C.ink, w: 7 }); };
  var penny = HD.art('phones-penny', [-52, -52, 52, 52], function () { P(ell(0, 0, 45), { f: C.copper, s: C.timber, w: 8 }); TX('1d', 0, 17, { size: 48, c: C.white, still: true }); });
  var pillar = HD.art('phones-pillar', [-90, -310, 90, 14], function () { P(rect(-62, -240, 62, -20), { f: C.red, s: '#8a1f15', w: 9 }); P(rect(-70, -22, 70, 0), { f: C.ink, w: 6 }); P(cr([[-72, -240], [-50, -278], [0, -290], [50, -278], [72, -240], [-72, -240]]), { f: C.red, s: '#8a1f15', w: 9 }); P(rect(-40, -214, 40, -196), { f: C.ink, w: 5 }); P(rect(-30, -165, 30, -110), { f: C.white, w: 5 }); });

  // The golden coach and eight grey horses, once in black and white and once in colour.
  function procession(col) {
    var c = function (a, b) { return col ? a : b; };
    P(rect(-400, -240, 400, 190), { f: c('#b9c6cf', '#bdbdbd'), w: 0 }); P(rect(-400, 100, 400, 190), { f: c('#8d8f96', '#8a8a8a'), w: 0 });
    for (var i = 0; i < 11; i++) { var x = -370 + i * 74; P(ell(x, -110, 22), { f: c(HD.SKIN[i % 4], '#dddddd'), w: 4 }); P(rect(x - 24, -88, x + 24, -30), { f: c([C.blue, C.dkgreen, C.brown, C.purple][i % 4], ['#666666', '#999999', '#777777'][i % 3]), w: 4 }); P(ln([x + 14, -80], [x + 30, -175]), { w: 4 }); P(rect(x + 30, -178, x + 66, -150), { f: c(i % 2 ? C.red : C.blue, i % 2 ? '#555555' : '#f4f4f4'), w: 4 }); }
    var horse = function (x, y, coat) { [-30, -14, 18, 32].forEach(function (d, i) { P(ln([x + d, y - 30], [x + d + (i % 2 ? 12 : -10), y + 28]), { w: 11 }); P(ln([x + d, y - 30], [x + d + (i % 2 ? 12 : -10), y + 24]), { s: coat, w: 5 }); }); P(cr([[x - 44, y - 30], [x - 36, y - 60], [x, y - 54], [x + 28, y - 62], [x + 42, y - 34], [x, y - 22], [x - 44, y - 30]]), { f: coat, w: 7 }); P(cr([[x + 18, y - 56], [x + 34, y - 108], [x + 48, y - 122], [x + 54, y - 106], [x + 78, y - 86], [x + 68, y - 74], [x + 50, y - 84], [x + 40, y - 48]]), { f: coat, w: 7 }); dot(x + 55, y - 96, 4); P(cr([[x + 36, y - 108], [x + 20, y - 80], [x + 14, y - 58]]), { s: '#777777', w: 10 }); P(cr([[x - 42, y - 50], [x - 62, y - 34], [x - 58, y - 4]]), { s: '#777777', w: 10 }); P(ln([x + 48, y - 122], [x + 42, y - 142]), { s: c(C.red, '#666666'), w: 9 }); };
    P(ln([-160, -10], [360, -5]), { s: c(C.red, '#555555'), w: 6 });
    for (var n = 0; n < 4; n++) { horse(-55 + n * 122, 70, c('#c4c4c4', '#bbbbbb')); }
    for (var m = 0; m < 4; m++) { horse(-85 + m * 122, 125, c('#eeeeee', '#e8e8e8')); }
    var gold = c(C.gold, '#aaaaaa'), edge = c('#9c7a10', '#555555');
    P(cr([[-340, 40], [-370, -50], [-320, -110], [-190, -110], [-140, -50], [-170, 40], [-340, 40]]), { f: gold, s: edge, w: 8 });
    P(rect(-305, -90, -205, -10), { f: c('#d8eefa', '#e8e8e8'), s: edge, w: 6 });
    P(ell(-255, -46, 20), { f: c(HD.SKIN[0], '#e4e4e4'), w: 4 }); P(rect(-283, -26, -227, -12), { f: '#ffffff', w: 4 }); P(poly([-272, -64], [-276, -84], [-264, -73], [-255, -88], [-246, -73], [-234, -84], [-238, -64]), { f: gold, s: edge, w: 4 });
    P(cr([[-300, -114], [-255, -150], [-210, -114]]), { f: gold, s: edge, w: 7 });
    [[-330, 72, 46], [-180, 72, 46]].forEach(function (w) { P(ell(w[0], w[1], w[2]), { s: edge, w: 12 }); P(ln([w[0] - 40, w[1]], [w[0] + 40, w[1]]), { s: edge, w: 6 }); P(ln([w[0], w[1] - 40], [w[0], w[1] + 40]), { s: edge, w: 6 }); });
    for (var r = 0; r < 34; r++) { var rx = -380 + (r * 149) % 750, ry = -230 + (r * 83) % 380; P(ln([rx, ry], [rx - 9, ry + 26]), { s: c(C.sky, '#eeeeee'), w: 4 }); }
  }
  var PIC = [-400, -240, 400, 190];
  var bw = HD.art('phones-coach-bw', PIC, function () { procession(false); }, { frames: 1 });
  var colour = HD.art('phones-coach-col', PIC, function () { procession(true); }, { frames: 1 });

  // ---- 1. The queue at the phone box.
  async function queue(ctx) {
    var k = ctx.scene({ key: 'kerb', sky: '#c6dbe8', ground: '#b9b4ac', groundLine: C.dkgrey, y: 760, maya: [330, 830, .72], theo: [510, 830, .72], far: function () { for (var i = 0; i < 9; i++) HD.draw.brick(-200 + i * 250, 760, 200, 260, { wall: i % 2 ? '#c99a7a' : '#b9745a' }); } });
    var man = HD.person({ id: 'phman', c: C.iron, wear: 'coat', hat: 'bowler', skin: HD.SKIN[1] }, { x: 1150, y: 790, sc: .72, z: 8 });
    var kiosk = HD.add({ art: box, x: 1150, y: 790, z: 20 });
    var lady = HD.person({ id: 'phlady', c: C.dkgreen, wear: 'dress', hat: 'bonnet', hatc: C.bronze, do: 'bun', skin: HD.SKIN[3] }, { x: 830, y: 820, sc: .72, z: 30, face: 1 });
    await ctx.say('queue'); ctx.say('wait');
    await HD.tap(lady, 'Let this lady make her call'); man.z = 30; await man.walk(1400, 700); man.face(-1); await lady.walk(1150, 800); lady.z = 8; man.walk(1760, 900);
    for (var i = 0; i < 3; i++) { HD.sound('tick'); await HD.wobble(kiosk); }
    lady.z = 30; await lady.walk(1420, 600); lady.walk(1780, 900);
    ctx.say('turn'); await HD.tap(kiosk, 'Open the red door'); HD.sound('clunk'); await HD.wobble(kiosk); await Promise.all([k.maya.walk(980, 600), k.theo.walk(1080, 700)]);
  }

  // ---- 2. In the box: pennies first, then turn the dial.
  async function call(ctx) {
    var k = ctx.scene({ key: 'inkiosk', sky: '#c4543a', ground: '#8a1f15', groundLine: '#5a140e', y: 850, maya: [1270, 870, .68], theo: [1440, 870, .68], far: function () { for (var r = 0; r < 3; r++) [-40, 1240, 1480].forEach(function (x) { P(rect(x, 40 + r * 190, x + 200, 200 + r * 190), { f: '#cfe6ee', s: '#8a1f15', w: 12 }); }); P(rect(250, 130, 1190, 850), { f: '#3b3b40', w: 10 }); } });
    var CX = 620, CY = 500, RH = 170, rad = function (d) { return d * Math.PI / 180; }, start = function (d) { return -30 - (d - 1) * 30; };
    HD.add({ z: 6, x: CX, y: CY, art: HD.art('phones-face', [-240, -240, 240, 240], function () { P(ell(0, 0, 232), { f: C.cream, w: 10 }); for (var d = 1; d <= 10; d++) TX(d % 10, Math.cos(rad(start(d))) * RH, Math.sin(rad(start(d))) * RH + 17, { size: 48, still: true }); }, { frames: 1 }) });
    var dial = HD.add({ x: CX, y: CY, z: 8, paint: function (g) { g.beginPath(); g.arc(0, 0, 222, 0, 7); for (var d = 1; d <= 10; d++) { var a = rad(start(d)), x = Math.cos(a) * RH, y = Math.sin(a) * RH; g.moveTo(x + 39, y); g.arc(x, y, 39, 0, 7); } g.moveTo(80, 0); g.arc(0, 0, 80, 0, 7); g.fillStyle = 'rgba(43,43,43,.93)'; g.fill('evenodd'); g.strokeStyle = '#b9c3cc'; g.lineWidth = 6; for (d = 1; d <= 10; d++) { a = rad(start(d)); g.beginPath(); g.arc(Math.cos(a) * RH, Math.sin(a) * RH, 40, 0, 7); g.stroke(); } } });
    HD.add({ z: 9, x: CX, y: CY, art: HD.art('phones-stop', [-90, -90, 260, 170], function () { P(ell(0, 0, 66), { f: C.cream, w: 8 }); P(ln([rad30(150), 96], [rad30(236), 134]), { s: C.tin, w: 24 }); }) });
    function rad30(r) { return r * .866; }
    var hand = HD.add({ x: 150, y: 480, z: 20, art: HD.art('phones-handset', [-110, -190, 60, 190], handset) });
    var slot = HD.add({ x: 1060, y: 300, z: 12, art: HD.art('phones-slot', [-100, -130, 100, 120], function () { P(rect(-90, -120, 90, 110), { f: C.iron, w: 9 }); P(rect(-14, -80, 14, 20), { f: C.ink, w: 6 }); TX('PENNIES', 0, 76, { size: 34, c: C.white }); }) });
    await ctx.say('inside'); await HD.tap(hand, 'Pick up the telephone'); HD.sound('clunk'); await HD.move(hand, { rot: -.3, y: 440 }, 300); k.theo.pose({ mouth: 'oh' }); await ctx.say('pay');
    var coins = [800, 935, 1070].map(function (x) { var a = HD.add({ art: penny, x: x, y: 780, z: 40 }); HD.pop(a); return a; });
    await HD.drag({ items: coins, labels: ['A penny', 'Another penny', 'The last penny'], targets: [slot], targetLabels: ['The slot for pennies'], showTargets: true, at: function () { return [1060, 270]; }, onDrop: function (it) { HD.sound('ding'); return HD.move(it, { sy: .05, alpha: 0, y: 330 }, 300); } });
    k.theo.pose({ mouth: 'grin' });
    async function dialIt(d, label) {
      var a0 = start(d), travel = 30 - a0, pts = []; for (var i = 0; i <= 24; i++) { var a = rad(a0 + travel * i / 24); pts.push([CX + Math.cos(a) * RH, CY + Math.sin(a) * RH]); }
      var spot = HD.add({ x: pts[0][0], y: pts[0][1], z: 45, paint: function (g, t) { g.strokeStyle = '#f7b500'; g.lineWidth = 11; g.beginPath(); g.arc(0, 0, 46 + Math.sin(t / 200) * 4, 0, 7); g.stroke(); } }), was = 0;
      await HD.trace(pts, { label: label, ink: false, near: 100, onMove: function (u, p) { dial.rot = rad(travel * u); spot.x = p[0]; spot.y = p[1]; if (u - was > .1) { was = u; HD.sound('tick'); } } });
      HD.remove(spot); var ms = travel * 8; for (var n = 0; n < Math.round(travel / 30); n++) HD.wait(n * 240).then(function () { HD.sound('tick'); });
      await HD.move(dial, { rot: 0 }, ms, 'line');
    }
    var card = HD.add({ x: 1060, y: 610, z: 14, art: HD.art('phones-number', [-120, -80, 120, 80], function () { P(rect(-105, -65, 105, 65), { f: C.white, w: 7, flat: true }); TX('GRAN', 0, -18, { size: 40, c: C.blue }); TX('3   6', 0, 46, { size: 64, c: C.red }); }) }); HD.pop(card);
    ctx.say('dial'); await dialIt(3, 'Turn the dial from the three'); await ctx.say('spin'); ctx.say('six'); await dialIt(6, 'Turn the dial from the six'); await ctx.say('far');
    HD.sound('ring'); await HD.wait(900); HD.sound('ring'); await HD.wait(600);
    HD.add({ x: 1040, y: 420, z: 60, art: HD.art('phones-gran', [-190, -190, 190, 210], function () { P(ell(0, 0, 175), { f: C.white, w: 10, flat: true }); at(0, 400, 1.15, function () { HD.figure({ c: C.purple, wear: 'dress', do: 'curly', hair: '#d6d6d6', glasses: true, skin: HD.SKIN[2] }, { mouth: 'grin' }); }); }) });
    HD.remove(card); k.maya.cheer(); k.theo.cheer(); await ctx.say('gran'); await HD.next();
  }

  // ---- 3. News by letter, and news in a hurry.
  async function news(ctx) {
    var k = ctx.scene({ key: 'post', sky: '#bfe1f5', ground: '#b9b4ac', groundLine: C.dkgrey, y: 740, maya: [130, 858, .75], theo: [290, 858, .75] });
    var post = HD.add({ art: pillar, x: 1150, y: 750, z: 14 });
    var sheet = HD.add({ x: 650, y: 590, z: 20, art: HD.art('phones-paper', [-190, -130, 190, 130], function () { P(rect(-170, -115, 170, 115), { f: '#fffaf0', s: C.brown, w: 8, flat: true }); }) });
    var words = HD.add({ x: 650, y: 590, z: 21, u: 0, paint: function (g) { g.strokeStyle = '#2f7de1'; g.lineWidth = 8; g.lineCap = 'round'; var n = Math.floor(words.u * 36); for (var i = 0; i < n; i++) { var x = -135 + (i % 9) * 30, y = -65 + Math.floor(i / 9) * 44; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 22, x + 14, y); g.quadraticCurveTo(x + 18, y + 8, x + 22, y - 4); g.stroke(); } } });
    await ctx.say('news'); ctx.say('write');
    await HD.rub({ x: 480, y: 470, w: 340, h: 240, need: 1400, label: 'Write the letter', ring: true, onMove: function (u) { words.u = u; if (Math.random() < .3) HD.sound('scribble'); } });
    HD.remove([sheet, words]); var env = HD.add({ x: 650, y: 590, z: 30, art: HD.art('phones-env', [-100, -70, 100, 70], function () { P(rect(-85, -55, 85, 55), { f: '#fffaf0', s: C.brown, w: 7, flat: true }); P(ln([-85, -55], [0, 12], [85, -55]), { s: C.brown, w: 6 }); P(rect(50, -44, 72, -20), { f: C.red, w: 4 }); }) }); HD.pop(env);
    ctx.say('post'); await HD.drag({ items: [env], labels: ['The letter'], targets: [post], targetLabels: ['The red pillar box'], showTargets: true, at: function () { return [1150, 545]; }, onDrop: function () { HD.sound('paper'); return HD.move(env, { sy: .05, alpha: 0 }, 300); } });
    var man = HD.person({ id: 'postman', c: C.navy, wear: 'coat', hat: 'peak', hatc: C.navy, skin: HD.SKIN[2], hold: function () { P(bumpy(6, 34, 46, 42, .08, 5), { f: C.straw, s: C.bronze, w: 7 }); } }, { x: 1680, y: 790, sc: .75, z: 25 });
    await man.walk(1300, 700); HD.sound('paper'); await ctx.say('slow'); man.walk(1750, 800);
    var doorA = HD.add({ x: 1380, y: 740, z: 8, art: HD.art('phones-door', [-120, -380, 120, 10], function () { P(rect(-100, -370, 100, 0), { f: C.plaster, w: 9 }); P(rect(-62, -300, 62, 0), { f: C.dkgreen, w: 8 }); dot(40, -140, 10, C.gold); }) });
    HD.remove(post);
    var boy = HD.person({ id: 'tboy', c: C.navy, wear: 'coat', hat: 'peak', hatc: C.navy, legs: C.navy }, { x: 500, y: 735, sc: .55, z: 22 });
    var bike = HD.add({ x: 500, y: 790, z: 24, spin: 0, paint: function (g) { g.lineCap = 'round'; [-85, 85].forEach(function (x) { g.strokeStyle = '#2b2b2b'; g.lineWidth = 11; g.beginPath(); g.arc(x, -48, 48, 0, 7); g.stroke(); g.lineWidth = 4; for (var i = 0; i < 3; i++) { var a = bike.spin + i * 1.047; g.beginPath(); g.moveTo(x - Math.cos(a) * 46, -48 - Math.sin(a) * 46); g.lineTo(x + Math.cos(a) * 46, -48 + Math.sin(a) * 46); g.stroke(); } }); g.strokeStyle = '#e8392c'; g.lineWidth = 12; g.beginPath(); g.moveTo(-85, -48); g.lineTo(-20, -120); g.lineTo(55, -118); g.lineTo(0, -48); g.lineTo(-85, -48); g.moveTo(-20, -120); g.lineTo(0, -48); g.moveTo(55, -118); g.lineTo(85, -48); g.moveTo(55, -118); g.lineTo(48, -150); g.lineTo(78, -152); g.stroke(); } });
    HD.pop(boy); ctx.say('fast');
    var ride = HD.add({ x: 340, y: 580, w: 320, h: 240, z: 1 });
    await HD.rub({ actor: ride, need: 3400, axis: 'x', label: 'Pedal the bike', ring: true, onMove: function (u, dx) { bike.x = boy.x = 500 + u * 700; ride.x = 340 + u * 700; bike.spin += Math.abs(dx || 30) / 40; boy.step = Math.floor(u * 24) % 4; if (Math.random() < .08) HD.sound('bell'); } });
    boy.step = 0; HD.sound('bell'); var tg = HD.add({ x: 1330, y: 420, z: 40, art: HD.art('phones-telegram', [-140, -90, 140, 90], function () { P(rect(-125, -75, 125, 75), { f: '#f7e7b0', s: C.brown, w: 8, flat: true }); TX('TELEGRAM', 0, -22, { size: 34, c: C.red }); P(ln([-90, 14], [90, 14]), { w: 6 }); P(ln([-90, 44], [40, 44]), { w: 6 }); }) }); HD.pop(tg); k.maya.pose({ mouth: 'wow' }); await ctx.say('boy'); await HD.next();
  }

  // ---- 4. Coronation day: find the picture, then fill the room.
  async function telly(ctx) {
    var k = ctx.scene({ key: 'lounge', sky: '#e8d3ae', ground: '#a8744a', groundLine: C.timber, y: 720, maya: [500, 862, .6], theo: [900, 862, .6], far: function () { for (var i = 0; i < 22; i++) P(ln([-600 + i * 130, -480], [-600 + i * 130, 720]), { s: '#d7bd92', w: 20 }); } });
    var SX = 700, SY = 455, clear = { v: 0 };
    HD.add({ x: SX, y: 740, z: 8, art: HD.art('phones-set', [-330, -520, 330, 14], function () { [-210, 210].forEach(function (x) { P(ln([x, -80], [x * 1.12, 0]), { s: C.timber, w: 22 }); }); P(rect(-290, -480, 290, -75), { f: C.brown, s: C.timber, w: 13 }); P(rect(-240, -445, 160, -145), { f: C.ink, w: 8 }); [-390, -300, -210].forEach(function (y) { P(ell(226, y, 30), { f: C.cream, s: C.timber, w: 7 }); P(ln([226, y], [226, y - 24]), { w: 6 }); }); }) });
    var view = HD.add({ x: SX - 40, y: SY - 10, z: 10, paint: function (g, t) {
      g.beginPath(); if (g.roundRect) g.roundRect(-190, -140, 380, 280, 44); else g.rect(-190, -140, 380, 280); g.save(); g.clip(); g.fillStyle = '#9a9a9a'; g.fillRect(-190, -140, 380, 280);
      var c = HD.sprite(bw, 0); g.globalAlpha = clear.v; g.drawImage(c, -240, -144, 480, 258); g.globalAlpha = 1 - clear.v * .97;
      var s = Math.floor(t / 90); for (var i = 0; i < 260; i++) { var n = (i * 97 + s * 131) % 1009; g.fillStyle = (i + s) % 2 ? '#eeeeee' : '#444444'; g.fillRect(-190 + (n * 37) % 376, -140 + (n * 53 + i * 7) % 276, 26, 9); } g.restore();
    } });
    var at0 = [SX - 150, 135], spots = [[SX - 40, 100], [SX + 150, 135]], right = [SX + 150, 135];
    HD.add({ z: 9, paint: function (g) { g.strokeStyle = '#5d6168'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(tip.x, tip.y); g.lineTo(SX, 262); g.lineTo(SX - 110, 160); g.stroke(); } });
    var tip = HD.add({ x: at0[0], y: at0[1], z: 40, ringR: 60, art: HD.art('phones-tip', [-45, -45, 45, 45], function () { P(ell(0, 0, 32), { f: C.tin, s: C.iron, w: 9 }); }) });
    function tune(x, y) { clear.v = Math.max(0, 1 - Math.hypot(x - right[0], y - right[1]) / 320) * .9; }
    var zones = spots.map(function (p) { return HD.add({ x: p[0] - 45, y: p[1] - 45, w: 90, h: 90, z: 1 }); });
    tune(at0[0], at0[1]); await ctx.say('june'); await ctx.say('daddy'); ctx.say('aerial');
    await HD.drag({ items: [tip], labels: ['The aerial'], targets: zones, targetLabels: ['Turn it up', 'Turn it to the window'], showTargets: true, near: 70, accept: function (it, z) { return z === zones[1]; }, at: function () { return right; },
      onMove: function (it) { tune(it.x, it.y); }, onMiss: function () { HD.sound('sizzle'); tune(at0[0], at0[1]); ctx.say('fuzzy'); } });
    await HD.move(clear, { v: 1 }, 700); ctx.good(SX - 40, SY); await ctx.say('clear');
    var door = HD.add({ x: 1360, y: 735, z: 8, ringR: 110, art: HD.art('phones-front', [-120, -420, 120, 10], function () { P(rect(-100, -410, 100, 0), { f: C.blue, s: C.navy, w: 11 }); P(rect(-62, -360, 62, -250), { f: '#e4f3fa', w: 6 }); dot(-66, -180, 12, C.gold); }) });
    var looks = [{ id: 'n1', c: C.red, wear: 'dress', do: 'bob', skin: HD.SKIN[1] }, { id: 'n2', c: C.slate, hat: 'soft', hatc: C.brown, tache: C.brown, legs: C.dkgrey, skin: HD.SKIN[3] }, { id: 'n3', c: C.bronze, wear: 'dress', do: 'bun', hair: '#d6d6d6', glasses: true }], seats = [160, 320, 1110];
    ctx.say('knock');
    for (var i = 0; i < 3; i++) { await HD.tap(door, 'Open the door to a neighbour'); HD.sound('clunk'); var p = HD.person(looks[i], { x: 1360, y: 790, sc: .76, z: 20 + i }); await p.walk(seats[i], 650); p.face(seats[i] < SX ? 1 : -1).pose({ mouth: 'grin' }); }
    HD.remove(door); await ctx.say('squeeze'); await HD.next();
  }

  // ---- 5. The same day in colour.
  async function colours(ctx) {
    var k = ctx.scene({ key: 'london', sky: '#9fb1bd', ground: '#77797f', groundLine: C.dkgrey, y: 700, maya: [150, 860, .65], theo: [1380, 860, .65] });
    HD.add({ x: 780, y: 410, z: 8, art: bw, sx: 1.3 }); var top = HD.add({ x: 780, y: 410, z: 9, art: colour, sx: 1.3, alpha: 0 });
    await ctx.say('bw'); ctx.say('colourit');
    await HD.rub({ x: 260, y: 140, w: 1040, h: 500, need: 4200, label: 'Colour in the picture', ring: false, onMove: function (u) { top.alpha = u; if (Math.random() < .25) { HD.sound('scribble'); HD.puff('star', 300 + Math.random() * 960, 200 + Math.random() * 400, { n: 2 }); } } });
    ctx.good(800, 300); k.maya.cheer(); k.theo.cheer(); await ctx.say('colour'); await ctx.say('two'); await ctx.say('count'); await HD.next();
  }

  var clock = function () { P(ell(0, -2, 68), { f: C.yellow, s: C.bronze, w: 8, flat: true }); P(ell(0, -2, 55), { f: C.white, w: 5, flat: true }); TX('12', 0, -30, { size: 24 }); TX('3', 38, 7, { size: 24 }); TX('6', 0, 46, { size: 24 }); TX('9', -38, 7, { size: 24 }); P(cr([[0, -2], [-12, -14], [-2, -22], [-24, -30]]), { s: C.red, w: 7 }); P(cr([[0, -2], [16, 4], [14, 18], [30, 20]]), { s: C.red, w: 7 }); dot(0, -2, 8); };
  var oldPhone = function () { P(cr([[-150, 90], [-118, -40], [-60, -80], [60, -80], [118, -40], [150, 90], [-150, 90]]), { f: C.ink, w: 9 }); P(ell(0, 12, 74), { f: C.cream, w: 8 }); for (var i = 0; i < 9; i++) { var a = i * .55 + 1.2; P(ell(Math.cos(a) * 49, 12 + Math.sin(a) * 49, 12), { f: C.ink, w: 4 }); } P(cr([[-150, -90], [-90, -140], [0, -150], [90, -140], [150, -90]]), { s: C.ink, w: 36 }); P(ell(-150, -84, 42, 28), { f: C.ink, w: 7 }); P(ell(150, -84, 42, 28), { f: C.ink, w: 7 }); };
  HD.place({
    slug: 'phones',
    L: {
      q: 'What is this heavy thing with little holes going round?', guess: 'I know! It’s a clock that has gone all wrong!',
      queue: 'It is the 1950s. Many homes had no telephone, so people used a phone box.', wait: 'Wait your turn. Tap the lady to let her go first.', turn: 'Our turn! Open the red door.',
      inside: 'Here is the telephone. Pick it up to call Gran.', pay: 'In a phone box, you paid first. Put in three pennies.',
      dial: 'Let’s ring Gran! Put your finger in the three. Turn it round.', spin: 'Let go, and the dial spins back.', six: 'Now the six!', far: 'Six goes further round, so it takes longer to come back.', gran: 'Hello, hello! It’s Gran. How lovely to hear you!',
      news: 'Not everyone could ring. How else could you send your news?', write: 'Write a letter. Scribble all over the paper!', post: 'Now post it in the red pillar box.', slow: 'The postman will take it. A letter has to travel, so Gran must wait.',
      fast: 'A telegram was faster than a letter. Rub the bike to pedal!', boy: 'A messenger brought it to the door. It held important news, happy or sad.',
      june: 'It is the second of June, 1953. Today the new Queen gets her crown.', daddy: 'Her daddy, the King, had died, so Elizabeth became Queen.', aerial: 'The telly is all fuzzy! Turn the aerial until the picture comes clear.', fuzzy: 'Still fuzzy. Try another way.',
      clear: 'There she is! A golden coach, pulled by eight grey horses.', knock: 'Knock, knock! Lots of homes had no telly. Let the neighbours in.', squeeze: 'Everyone squeezes in to watch one small screen.',
      bw: 'On the telly, it was all black and white. But what was it like in London?', colourit: 'Rub the picture to colour it in!', colour: 'A golden coach, a white dress, bright flags and lots of rain!', two: 'One day, seen two ways: at home on the telly, or out in the wet street.', count: 'About twenty seven million people in this country watched it on television.',
      clue: 'Which of these could be real clues from the 1950s?', c1: 'A telephone with a dial.', c2: 'A film of the golden coach.', c3: 'A telegram on a piece of paper.', c4: 'A photo you took on a phone.', c4no: 'No! Phones had no cameras then. They were joined to a wire.',
      answer: 'So it isn’t a muddled clock, Theo! It’s a telephone, and you turned the dial to call.', end: 'Now phones fit in a pocket. Ask a grown-up what their first phone was like!'
    },
    ask: { thing: HD.art('phones-ask', [-210, -190, 210, 110], oldPhone), y: 540, q: 'q', guess: 'guess', guessPic: clock },
    steps: [queue, call, news, telly, colours],
    clues: { say: 'clue', cards: [
      { label: 'A dial telephone', say: 'c1', real: true, pic: function () { at(0, 16, .72, oldPhone); } },
      { label: 'A film of the coach', say: 'c2', real: true, pic: function () { P(ell(0, 0, 100), { f: C.iron, w: 10 }); for (var i = 0; i < 5; i++) P(ell(Math.cos(i * 1.257) * 56, Math.sin(i * 1.257) * 56, 27), { f: C.white, w: 6, flat: true }); P(cr([[80, 62], [120, 100], [156, 92]]), { s: C.ink, w: 22 }); } },
      { label: 'A photo on a phone', say: 'c4', real: false, why: 'c4no', pic: function () { at(0, 0, 1.6, function () { HD.draw.phone(1); }); } },
      { label: 'A telegram', say: 'c3', real: true, pic: function () { P(rect(-140, -90, 140, 90), { f: '#f7e7b0', s: C.brown, w: 8, flat: true }); TX('TELEGRAM', 0, -34, { size: 40, c: C.red }); P(ln([-100, 8], [100, 8]), { w: 6 }); P(ln([-100, 44], [50, 44]), { w: 6 }); } }
    ] },
    stick: { say: 'answer', end: 'end' }
  });
})();
