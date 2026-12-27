/* Detective on your street: local history, wherever you live. Facts: channel/projects/history-world/research/facts/my-street.md
   No ride: the year is now. The street here is made up. What the child does: finds clues with a magnifier, matches post box letters
   to kings and queens, drags time along a street, and makes a list for a real walk with a grown-up. It never asks where the child lives. */
(function () {
  var rect = function (l, t, r, b) { return poly([l, t], [r, t], [r, b], [l, b]); };
  var postbox = function (letters) {
    P(rect(-62, -215, 62, -20), { f: C.red, s: '#8a1f15', w: 9 }); P(rect(-70, -22, 70, 0), { f: C.ink, w: 6 }); P(cr([[-72, -215], [-50, -250], [0, -262], [50, -250], [72, -215], [-72, -215]]), { f: C.red, s: '#8a1f15', w: 9 });
    P(rect(-40, -198, 40, -180), { f: C.ink, w: 5 });
    if (letters) { P(poly([-22, -128], [-30, -160], [-13, -147], [0, -168], [13, -147], [30, -160], [22, -128]), { f: C.gold, s: '#9c7a10', w: 5 }); P(rect(-58, -116, 58, -56), { f: '#ffffff', s: '#8a1f15', w: 4, flat: true }); TX(letters, 0, -70, { size: letters.length > 5 ? 34 : letters.length > 3 ? 42 : 52, c: C.ink, still: true }); }
  };
  var boxArt = function (l) { return HD.art('street-box-' + (l || 'none'), [-90, -280, 90, 14], function () { postbox(l); }); };

  // pieces of the made-up street
  var chimney = function (x, y, n) { P(rect(x - n * 17, y - 50, x + n * 17, y), { f: C.brick, s: '#6d2a1c', w: 7 }); for (var i = 0; i < n; i++) P(poly([x - n * 17 + 6 + i * 34, y - 50], [x - n * 17 + 10 + i * 34, y - 88], [x - n * 17 + 26 + i * 34, y - 88], [x - n * 17 + 30 + i * 34, y - 50]), { f: C.copper, s: '#6d2a1c', w: 5 }); };
  var win = function (x, y, w, h) { P(rect(x, y, x + w, y + h), { f: '#cfe6ee', s: C.white, w: 9 }); P(ln([x + w / 2, y], [x + w / 2, y + h]), { s: C.white, w: 6 }); };
  var house = function (w, h, wall, roofName) { P(rect(-w / 2, -h, w / 2, 0), { f: wall, s: '#6d2a1c', w: 8 }); P(poly([-w / 2 - 14, -h], [-w * .34, -h - 80], [w * .34, -h - 80], [w / 2 + 14, -h]), { f: roofName || C.slate, w: 8 }); };
  var door = function (x, c) { P(rect(x - 30, -115, x + 30, 0), { f: c, w: 7 }); dot(x + 16, -55, 6, C.gold); };
  var dated = HD.art('street-dated', [-150, -500, 150, 14], function () { chimney(-70, -325, 1); house(250, 300, C.brick); P(poly([-70, -300], [0, -392], [70, -300]), { f: C.brick, s: '#6d2a1c', w: 8 }); P(rect(-48, -340, 48, -300), { f: C.cream, w: 6 }); TX('1890', 0, -309, { size: 36, still: true }); win(-95, -255, 70, 75); win(25, -255, 70, 75); win(-95, -110, 75, 75); door(55, C.blue); });
  var potted = HD.art('street-potted', [-150, -500, 150, 14], function () { chimney(0, -375, 4); house(250, 300, '#d99a6c'); win(-95, -260, 70, 75); P(rect(25, -260, 95, -185), { f: '#b5543a', s: C.cream, w: 9 }); for (var i = 1; i < 4; i++) { P(ln([29, -260 + i * 19], [91, -260 + i * 19]), { s: C.cream, w: 4 }); P(ln([45 + (i % 2) * 28, -260 + i * 19], [45 + (i % 2) * 28, -241 + i * 19]), { s: C.cream, w: 4 }); } win(-95, -110, 75, 75); door(55, C.dkgreen); });
  var shopArt = function (now) { return HD.art('street-shop' + (now ? '-now' : ''), [-170, -420, 170, 14], function () { house(290, 310, C.cream); P(rect(-115, -295, 115, -240), { f: '#e6d3b0', s: C.cream, w: 3 }); TX('BAKER', 0, -252, { size: 50, c: now ? '#b59a72' : C.brown, still: true }); P(rect(-135, -215, 135, -170), { f: now ? C.dkgreen : C.brown, w: 7 }); TX(now ? 'CAFE' : 'BREAD', 0, -181, { size: 38, c: C.white, still: true }); win(-120, -145, 140, 100); if (now) { dot(-85, -75, 14, C.white); dot(-20, -75, 14, C.white); } else { P(bumpy(-85, -66, 28, 16, .1, 4), { f: C.bronze, w: 4 }); P(bumpy(-20, -66, 28, 16, .1, 4), { f: C.bronze, w: 4 }); } door(80, C.red); }); };
  var memorial = HD.art('street-memorial', [-130, -370, 130, 14], function () { P(rect(-95, -30, 95, 0), { f: C.stone, w: 7 }); P(rect(-62, -180, 62, -30), { f: C.stone, w: 8 }); for (var i = 0; i < 6; i++) P(ln([-42, -158 + i * 22], [20 + (i * 17) % 24, -158 + i * 22]), { s: C.dkgrey, w: 6 }); P(poly([-18, -180], [-18, -275], [-58, -275], [-58, -310], [-18, -310], [-18, -350], [18, -350], [18, -310], [58, -310], [58, -275], [18, -275], [18, -180]), { f: C.stone, w: 8 }); P(ell(48, -36, 30), { s: C.dkgreen, w: 14 }); [[48, -66], [20, -38], [76, -38], [48, -8]].forEach(function (p) { dot(p[0], p[1], 11, C.red); dot(p[0], p[1], 4, C.ink); }); });
  var church = HD.art('street-church', [-150, -520, 150, 14], function () { P(rect(-60, -200, 130, 0), { f: C.stone, w: 8 }); P(poly([-70, -200], [35, -280], [140, -200]), { f: C.slate, w: 8 }); P(rect(-135, -330, -45, 0), { f: C.stone, w: 8 }); P(poly([-145, -330], [-90, -510], [-35, -330]), { f: C.slate, w: 8 }); P(ell(-90, -260, 27), { f: C.white, w: 7 }); P(ln([-90, -260], [-90, -278]), { w: 5 }); P(ln([-90, -260], [-76, -256]), { w: 5 }); [0, 72].forEach(function (x) { P(cr([[x - 18, -50], [x - 18, -120], [x, -142], [x + 18, -120], [x + 18, -50]]), { f: '#cfe6ee', w: 6 }); }); });

  var robot = function () { P(rect(-55, -62, 55, 50), { f: C.tin, w: 7 }); P(ln([0, -62], [0, -84]), { w: 6 }); dot(0, -88, 9, C.red); dot(-24, -30, 12, C.blue); dot(24, -30, 12, C.blue); P(rect(-34, 4, 34, 26), { f: C.ink, w: 5 }); P(rect(-20, 14, 20, 46), { f: C.white, w: 5 }); };

  // ---- 1. In the den: no magic door today.
  async function den(ctx) {
    var k = ctx.scene({ den: 1, maya: [330, 830, 1], theo: [1270, 830, 1] });
    var box = HD.add({ art: boxArt('VR'), x: 800, y: 790, z: 20, sx: 1.6 }); HD.pop(box); k.maya.pose({ rh: [120, -230], mouth: 'wow' });
    await ctx.say('maya:q'); k.maya.pose({ rh: null, mouth: 'smile' }); k.theo.pose({ mouth: 'grin', lh: [-85, -330], rh: [85, -330] }); HD.jump(k.theo, 40);
    var think = k.theo.bubble(robot, 0, { think: true, side: 'left', key: 'my-street-guess' }); await ctx.say('theo:guess'); k.theo.pose({ lh: null, rh: null });
    ctx.say('nodoor'); await HD.tap(box, 'The post box'); HD.remove(think); HD.sound('clunk'); await HD.wobble(box); ctx.good(800, 400); await ctx.say('clue0'); await HD.next();
  }

  // ---- 2. Walk the street with the magnifying glass.
  async function walk(ctx) {
    var k = ctx.scene({ key: 'walk', sky: '#bfe4fb', ground: '#b9b4ac', groundLine: C.dkgrey, y: 690, maya: [620, 868, .55, 45], theo: [820, 868, .55, 45] });
    HD.add({ art: dated, x: 220, y: 700, z: 8 }); HD.add({ art: potted, x: 530, y: 700, z: 9 }); HD.add({ art: shopArt(false), x: 900, y: 700, z: 8 }); HD.add({ art: memorial, x: 1330, y: 700, z: 10, sx: 1.1 });
    var finds = [['date', 'The date on the stone', 160, 320, 120, 100], ['pots', 'The chimney pots', 460, 220, 140, 100], ['brick', 'The window filled with bricks', 550, 430, 100, 100], ['sign', 'The old painted letters', 790, 390, 220, 80], ['memorial', 'The stone with names', 1240, 420, 180, 240]];
    var zones = finds.map(function (f) { var z = HD.add({ x: f[2], y: f[3], w: f[4], h: f[5], z: 1 }); z.f = f; return z; });
    var mag = HD.add({ art: HD.pics.magnifier, x: 140, y: 790, z: 60, sx: 1.1 });
    await ctx.say('walk');
    while (zones.length) {
      var found = null;
      await HD.drag({ items: [mag], labels: ['The magnifying glass'], targets: zones, targetLabels: zones.map(function (z) { return z.f[1]; }), showTargets: true, near: 90, onDrop: function (it, z) { found = z; } });
      var f = found.f; zones = zones.filter(function (z) { return z !== found; }); ctx.good(mag.x, mag.y); k.maya.pose({ mouth: 'wow' }); k.theo.pose({ mouth: 'wow' });
      HD.pop(HD.add({ art: HD.pics.tick, x: f[2] + f[4], y: f[3], z: 30 })); HD.remove(found);
      await ctx.say(f[0]); HD.move(mag, { x: 140, y: 790 }, 250); await HD.wait(260); k.maya.pose({ mouth: 'smile' }); k.theo.pose({ mouth: 'smile' });
    }
    await ctx.say('think'); await HD.next();
  }

  // ---- 3. Whose letters are on the box?
  async function letters(ctx) {
    var k = ctx.scene({ key: 'royal', sky: '#f4e6c8', ground: '#d29b5f', groundLine: C.brown, y: 790, maya: [110, 868, .55], theo: [1440, 868, .55] });
    var who = [['VR', 'Victoria', { wear: 'gown', c: C.ink, do: 'bun', hair: '#8a8a8a', hat: 'crown' }], ['GR', 'George', { wear: 'suit', c: C.navy, beard: '#7a5a3a', hair: '#7a5a3a', hat: 'crown' }], ['E II R', 'Elizabeth', { wear: 'gown', c: C.sea, do: 'curly', hair: '#6a4a2a', hat: 'crown' }], ['C III R', 'Charles', { wear: 'suit', c: C.dkgrey, hair: '#d6d6d6', hat: 'crown' }]];
    var cards = who.map(function (w, i) { return HD.add({ x: 290 + i * 340, y: 300, z: 8, art: HD.art('street-king' + i, [-160, -220, 160, 220], function () { P(rect(-145, -210, 145, 210), { f: '#ffffff', s: C.gold, w: 12, flat: true }); at(0, 112, .66, function () { HD.figure(Object.assign({ skin: HD.SKIN[0] }, w[2]), { mouth: 'smile' }); }); TX(w[1], 0, 180, { size: 46, c: C.navy }); }, { frames: 1 }) }); });
    var boxes = [2, 0, 3, 1].map(function (n, i) { var a = HD.add({ art: boxArt(who[n][0]), x: 350 + i * 300, y: 855, z: 30, sx: 1.2 }); a.n0 = n; return a; });
    await ctx.say('post'); ctx.say('match');
    await HD.drag({ items: boxes, labels: boxes.map(function (b) { return 'The box with ' + who[b.n0][0]; }), targets: cards, targetLabels: who.map(function (w) { return w[1]; }), near: 60, accept: function (it, c) { return cards[it.n0] === c; },
      at: function (it, c) { return [c.x, 690]; }, onMiss: function (it) { k.theo.pose({ mouth: 'oh' }); ctx.say('look' + it.n0); },
      onDrop: function (it) { k.theo.pose({ mouth: 'grin' }); HD.move(it, { sx: .65, sy: .65 }, 200); ctx.good(it.x, 560); return ctx.say('is' + it.n0); } });
    k.maya.cheer(); await ctx.say('scot'); await ctx.say('when'); await HD.next();
  }

  // ---- 4. Drag time along the street.
  async function slider(ctx) {
    var k = ctx.scene({ key: 'years', sky: '#bfe4fb', ground: '#b9b4ac', groundLine: C.dkgrey, y: 600, maya: [90, 868, .55], theo: [1490, 690, .55], more: function () { P(rect(-720, 640, 2320, 730), { f: C.dkgrey, w: 6 }); } });
    var u = 0;
    HD.add({ art: potted, x: 270, y: 610, z: 8 }); var shop = HD.add({ art: shopArt(false), x: 620, y: 610, z: 8 }), ch = HD.add({ art: church, x: 1030, y: 610, z: 8 }), pb = HD.add({ art: boxArt('VR'), x: 1330, y: 625, z: 12, sx: .9 });
    HD.every(function () { if (u < .75 && Math.random() < .09 * (1 - u)) HD.puff('smoke', 270 + (Math.random() - .5) * 100, 135, { n: 1, up: 90, wind: 60, size: .7, z: 14 }); });
    var cart = HD.add({ art: HD.MILESTONES.filter(function (m) { return m.year === 1850; })[0].art, x: 800, y: 712, z: 20 });
    var car = function (c) { return HD.art('street-car' + c, [-105, -120, 105, 14], function () { P(cr([[-90, -18], [-88, -58], [-52, -66], [-34, -106], [30, -108], [56, -66], [88, -52], [92, -18], [-90, -18]]), { f: c, w: 7 }); P(rect(-28, -94, 26, -70), { f: '#e4f3fa', w: 5 }); HD.wheel(-52, -16, 21); HD.wheel(54, -16, 21); }); };
    var newCar = function (c) { return HD.art('street-newcar' + c, [-105, -130, 105, 14], function () { P(cr([[-90, -18], [-93, -62], [-74, -110], [-24, -120], [22, -112], [58, -72], [90, -56], [93, -18], [-90, -18]]), { f: c, w: 7 }); P(poly([-64, -100], [-10, -106], [-10, -72], [-72, -72]), { f: '#e4f3fa', w: 5 }); P(poly([4, -106], [18, -100], [46, -72], [4, -72]), { f: '#e4f3fa', w: 5 }); HD.wheel(-52, -16, 22); HD.wheel(54, -16, 22); }); };
    var cars = [[C.ink, 450, .5], [C.dkgreen, 1180, .5], [C.blue, 820, 1], [C.red, 260, 1]].map(function (c) { var a = HD.add({ art: car(c[0]), x: c[1], y: 718, z: 21, alpha: 0 }); a.from = c[2]; a.old = car(c[0]); a.now = newCar(c[2] === 1 ? c[0] : c[0] === C.ink ? '#d8dde3' : '#ffffff'); return a; });
    function show(v) { u = v; cart.alpha = v < .25 ? 1 : 0; cars.forEach(function (a) { a.art = v > .8 ? a.now : a.old; a.alpha = v >= a.from - .08 ? 1 : 0; }); shop.art = shopArt(v > .85); }
    HD.add({ z: 4, x: 750, y: 778, art: HD.art('street-bar', [-500, -30, 500, 30], function () { P(ln([-450, 0], [450, 0]), { s: C.ink, w: 14 }); [-450, 0, 450].forEach(function (x) { P(ell(x, 0, 18), { f: C.white, w: 7 }); }); }) });
    [['1900', 300], ['1950', 750], ['NOW', 1200]].forEach(function (l) { HD.add({ x: l[1], y: 872, z: 12, art: HD.art('street-lab' + l[0], [-90, -50, 90, 20], function () { TX(l[0], 0, 0, { size: 44, c: C.red, edge: '#ffffff' }); }) }); });
    var knob = HD.add({ x: 300, y: 778, z: 40, art: HD.art('street-knob', [-50, -50, 50, 50], function () { P(ell(0, 0, 40), { f: C.yellow, s: C.bronze, w: 9 }); P(ln([-12, -15], [15, 0], [-12, 15]), { w: 10 }); }) });
    await ctx.say('y1900'); ctx.say('slide');
    async function to(x, label) { var from = knob.x, spot = HD.add({ x: x - 45, y: 733, w: 90, h: 90, z: 1 }); await HD.drag({ items: [knob], labels: ['Move time on'], targets: [spot], targetLabels: [label], near: 60, at: function () { return [x, 778]; }, onMove: function (it) { it.y = 778; it.x = Math.max(300, Math.min(1200, it.x)); show((it.x - 300) / 900); }, onMiss: function () { show((from - 300) / 900); } }); show((x - 300) / 900); HD.remove(spot); ctx.good(800, 250); }
    await to(750, '1950'); await ctx.say('y1950'); await to(1200, 'Now'); await ctx.say('ynow');
    ctx.say('same'); await HD.tap([ch, pb], ['The church', 'The post box'], { ring: true }); ctx.good(800, 250); k.maya.cheer(); k.theo.pose({ mouth: 'grin' }); await ctx.say('stayed'); await HD.next();
  }

  // ---- 5. Make a list for a real walk.
  var icons = {
    date: function () { P(rect(-62, -30, 62, 30), { f: C.cream, w: 7 }); TX('1890', 0, 15, { size: 42, still: true }); },
    box: function () { at(0, 52, .4, function () { postbox('VR'); }); },
    pots: function () { at(0, 46, 1, function () { chimney(0, 0, 3); }); },
    name: function () { P(rect(-75, -30, 75, 30), { f: C.white, w: 7 }); TX('ROAD', 0, 15, { size: 42, still: true }); },
    stone: function () { P(rect(-40, -20, 40, 52), { f: C.stone, w: 7 }); P(ln([0, -20], [0, -58]), { s: C.ink, w: 14 }); P(ln([-20, -44], [20, -44]), { s: C.ink, w: 14 }); for (var i = 0; i < 3; i++) P(ln([-22, -2 + i * 18], [22, -2 + i * 18]), { s: C.dkgrey, w: 5 }); },
    ask: function () { at(0, 62, .34, function () { HD.figure({ c: C.purple, wear: 'dress', do: 'curly', hair: '#d6d6d6', glasses: true, skin: HD.SKIN[2] }, { mouth: 'grin' }); }); }
  };
  async function list(ctx) {
    var k = ctx.scene({ key: 'table', sky: C.wall, ground: C.floor, groundLine: C.brown, y: 800, maya: [715, 868, .62], theo: [1380, 868, .62] });
    HD.add({ x: 1040, y: 470, z: 6, art: HD.art('street-board', [-230, -360, 230, 340], function () { P(rect(-210, -320, 210, 330), { f: C.brown, s: C.timber, w: 10 }); P(rect(-180, -280, 180, 305), { f: '#fffaf0', w: 6, flat: true }); P(rect(-60, -350, 60, -305), { f: C.tin, w: 7 }); TX('MY LIST', 0, -220, { size: 48, c: C.blue }); }, { frames: 1 }) });
    var keys = ['date', 'box', 'pots', 'name', 'stone', 'ask'], names = ['A date on a wall', 'Letters on a post box', 'Chimney pots', 'A street name', 'A war memorial', 'Ask a grown-up'];
    var cards = keys.map(function (key, i) { var a = HD.add({ x: 210 + (i % 2) * 250, y: 230 + Math.floor(i / 2) * 215, z: 20, art: HD.art('street-pick-' + key, [-115, -100, 115, 100], function () { HD.draw.paperCard(215, 185, '#ffffff'); at(0, 0, 1.3, icons[key]); }) }); a.key = key; return a; });
    var zone = HD.add({ x: 850, y: 230, w: 380, h: 520, z: 1 }), got = 0;
    await ctx.say('list'); ctx.say('pick');
    await new Promise(function (ok) {
      HD.drag({ items: cards.slice(), labels: names, targets: [zone], targetLabels: ['My list'], near: 90, at: function () { return [1040, 340 + got * 170]; },
        onDrop: function (it) { got++; it.used = true; HD.move(it, { sx: .82, sy: .82 }, 200); HD.sound('paper'); ctx.say('pick_' + it.key); if (got === 3) { HD.remove(zone); cards.forEach(function (c) { if (!c.used) HD.remove(c); }); HD.hint(null); HD.wait(2600).then(ok); } } });
    });
    ctx.good(1040, 200); k.maya.cheer(); k.theo.cheer(); await ctx.say('safe'); await ctx.say('safe2'); await HD.next();
  }

  HD.place({
    slug: 'my-street',
    L: {
      q: 'What can this old post box tell us about our street?', guess: 'I know! The post box is a robot’s mouth!',
      nodoor: 'Our street is here right now, so we need no magic door. Tap the post box!', clue0: 'It has letters and a crown on it. Those are clues!',
      walk: 'Detectives look up! Drag the magnifying glass to a clue.', date: 'A date on a stone! It’s a good clue, but not proof.', pots: 'Lots of chimney pots. There may have been lots of fires to keep warm.', brick: 'A window filled with bricks! Why? We don’t know yet.', sign: 'Old painted letters. This shop may have sold something else.', memorial: 'Names of people who died in war. We read them quietly, and remember them.', think: 'Good detectives say what they think, and why. Or, I don’t know yet!',
      post: 'Letters on a post box tell who was king or queen when it was put there.', match: 'Drag each box to its king or queen. Look at the first letter!',
      is0: 'V for Victoria. She was queen a very long time ago.', is1: 'G for George. This one was George the Fifth.', is2: 'E for Elizabeth. She was queen for seventy years.', is3: 'C for Charles. He is the king now.',
      look0: 'Look for a name that starts with V.', look1: 'Look for a name that starts with G.', look2: 'Look for a name that starts with E.', look3: 'Look for a name that starts with C.',
      scot: 'In Scotland, many boxes from Elizabeth’s time show a crown instead.', when: 'But the box cannot tell you how old the houses are!',
      y1900: 'Here is a street in 1900. Many homes burned coal. See the smoke!', slide: 'Drag the yellow button to move time on.', y1950: 'Now it is 1950. There are more cars, and fewer horses.', ynow: 'And now! The baker’s is a cafe, but the old name is still there.', same: 'What has stayed the same? Tap it!', stayed: 'Yes! Some things change, and some things stay.',
      list: 'Now get ready for a real walk. Detectives make a list.', pick: 'Drag three things to look for onto your list.',
      pick_date: 'A date on a wall.', pick_box: 'Letters on a post box.', pick_pots: 'Chimney pots.', pick_name: 'A street name. Who was it named after?', pick_stone: 'A war memorial, with names.', pick_ask: 'Ask a grown-up what was here when they were young.',
      safe: 'Go with a grown-up, stay on the pavement, and look without touching.', safe2: 'No photos of people, and no peeping into homes.',
      clue: 'Which of these could help us find out about a street long ago?', c1: 'An old map, showing where the houses and fields were.', c2: 'An old family photograph.', c3: 'A grandparent telling what they remember.', c4: 'A picture of a car in our street in 1850.', c4no: 'No! There were no cars in 1850. People used horses.', _couldbe: 'Hmm, I think that one could really help us!',
      answer: 'So it isn’t a robot’s mouth, Theo! It’s a post box, and its letters are a clue.', end: 'Now go on a real walk with a grown-up. Happy hunting, detective!'
    },
    steps: [den, walk, letters, slider, list],
    clues: { say: 'clue', cards: [
      { label: 'An old map', say: 'c1', real: true, pic: function () { P(rect(-140, -105, 140, 105), { f: '#f1e2bb', s: C.brown, w: 7 }); P(ln([-130, 20], [130, -30]), { w: 8 }); P(ln([-20, -95], [30, 95]), { w: 8 }); [[-110, -60], [-72, -68], [-34, -76], [55, 30], [92, 22], [-100, 55]].forEach(function (p) { P(rect(p[0], p[1], p[0] + 26, p[1] + 22), { f: C.brick, w: 4 }); }); } },
      { label: 'An old photograph', say: 'c2', real: true, pic: function () { HD.draw.photo(260, 220, function () { at(-45, 62, .34, function () { HD.figure({ c: C.grey, wear: 'dress', do: 'bun', skin: '#dddddd', hair: '#555555' }, {}); }); at(40, 62, .34, function () { HD.figure({ c: C.dkgrey, hat: 'soft', skin: '#dddddd', legs: C.ink }, {}); }); }); } },
      { label: 'A car in 1850', say: 'c4', real: false, why: 'c4no', pic: function () { P(cr([[-70, -6], [-46, -58], [40, -58], [72, -6]]) + 'Z', { f: C.sky, w: 8 }); P(cr([[-128, 34], [-126, -2], [-70, -12], [74, -12], [124, 4], [128, 34]]) + 'Z', { f: C.red, w: 9 }); P(ln([-2, -56], [-2, 30]), { w: 6 }); [-70, 72].forEach(function (x) { P(ell(x, 38, 28), { f: C.dkgrey, w: 8 }); dot(x, 38, 9, '#ffffff'); }); TX('1850', 0, 138, { size: 40, c: C.red }); } },
      { label: 'A grandparent remembering', say: 'c3', real: true, pic: function () { at(0, 118, .62, function () { HD.figure({ c: C.dkgreen, hair: '#d6d6d6', glasses: true, tache: '#d6d6d6', legs: C.brown, skin: HD.SKIN[3] }, { mouth: 'grin' }); }); } }
    ] },
    stick: { say: 'answer', end: 'end', guessPic: robot }
  });
})();
