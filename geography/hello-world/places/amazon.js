/* The Amazon: who lives at which height; rain drums. */
(function () {
  var HD = window.HD;
  var stamp = HD.art('st-amazon', [-100, -100, 100, 100], function () { P(blob([[-80, 60], [-40, 10], [30, 40], [80, 20], [70, 80], [-60, 84]]), { f: C.green, lift: 3 }); at(-14, 34, .78, HD.an.toucan.fn); });
  function leafy(x, y, w, h, c) { P(bumpy(x, y, w, h, .07, 13), { f: c, lift: 10 }); }
  var wood = HD.art('am-wood', [-520, 0, 2120, 1060], function () {
    P(blob([[-520, 200], [200, 150], [800, 190], [1300, 140], [2120, 190], [2120, 800], [-520, 800]]), { f: '#57a878', flat: 1 }); for (var i = 0; i < 9; i++) P(poly([i * 210 - 60, 240], [i * 210 - 30, 240], [i * 210 - 20, 720], [i * 210 - 72, 720]), { f: '#3f8a66', lift: 4 });
    P(blob([[-520, 640], [300, 610], [900, 640], [1500, 612], [2120, 640], [2120, 1050], [-520, 1050]]), { f: '#8b6a45', lift: 12 }); P(blob([[-520, 744], [300, 726], [900, 752], [1500, 730], [2120, 748], [2120, 1055], [-520, 1055]]), { f: '#5e97a8', lift: 6 }); [[300, 800], [760, 830], [1200, 796], [1480, 850]].forEach(function (p) { P(cr([[p[0] - 60, p[1]], [p[0], p[1] - 10], [p[0] + 60, p[1]]]), { s: '#8fc0cc', w: 6 }); });
    P(blob([[640, 700], [676, 560], [690, 200], [780, 200], [792, 560], [840, 706], [740, 672]]), { f: '#7a4f34', lift: 14 }); P(cr([[720, 420], [900, 404], [1130, 424], [1290, 402]]), { s: '#7a4f34', w: 26 }); P(cr([[740, 470], [560, 440], [350, 452]]), { s: '#7a4f34', w: 22 });
    leafy(740, 130, 430, 120, '#2f7f56'); leafy(420, 176, 210, 76, '#3d9563'); leafy(1090, 170, 230, 80, '#3d9563'); leafy(740, 96, 260, 70, '#5bb258'); [[160, 640], [1500, 640], [1330, 652]].forEach(function (p) { for (var k = -3; k < 4; k++) P(blob([[p[0], p[1] + 10], [p[0] + k * 26 - 8, p[1] - 60], [p[0] + k * 40, p[1] - 80 + Math.abs(k) * 16], [p[0] + k * 26 + 10, p[1] - 40]]), { f: k % 2 ? '#3d9563' : '#2f7f56', lift: 3 }); });
  });
  async function homes(ctx) {
    var s = ctx.scene({ sky: '#cdeccb', ground: '#5e97a8', back: wood, mel: { x: 84, y: 690, sc: .6 }, barn: { x: 1530, y: 690, sc: .6, flip: 1 } }); ctx.say('who');
    var T = [['toucan', 740, 175, 260, 130], ['sloth', 1120, 470, 330, 150], ['jaguar', 1090, 660, 430, 110], ['dolphin', 760, 820, 700, 110]].map(function (d) { return HD.add({ x: d[1] - d[3] / 2, y: d[2] - d[4] / 2, w: d[3], h: d[4], z: 4, id: d[0], cx: d[1], cy: d[2] }); });
    var order = ['jaguar', 'toucan', 'dolphin', 'sloth'], put = { toucan: [740, 236, .95], sloth: [1120, 424, 1], jaguar: [1090, 712, 1], dolphin: [760, 826, 1] };
    for (var i = 0; i < 4; i++) {
      var id = order[i], a = HD.add({ art: HD.an[id], x: 330, y: id === 'sloth' ? 250 : id === 'jaguar' || id === 'toucan' ? 400 : 330, z: 50, sx: .1 }), disc = HD.add({ x: 330, y: 330, z: 49, paint: function (g) { g.fillStyle = '#fffdf7'; g.globalAlpha = .9; g.beginPath(); g.arc(0, 0, 170, 0, 7); g.fill(); } }); a.id = id; a.sx = a.sy = 1; HD.pop(a); ctx.say(id);
      await HD.drag({ items: [a], targets: T, near: 60, accept: function (it, t) { return it.id === t.id; }, labels: ['The ' + id], targetLabels: ['Up in the treetop', 'Hanging from a branch', 'On the ground', 'In the river'], at: function (it) { return put[it.id]; }, onDrop: function (it) { HD.remove(disc); it.z = 12; if (it.id === 'dolphin') { HD.sound('splash'); HD.puff('drop', 760, 790, { n: 10, spread: 160, push: 200, up: 260, fall: 700 }); it.idle = function (b, t) { b.y = 826 + Math.sin(t / 500) * 8; b.rot = Math.sin(t / 600) * .04; }; } if (it.id === 'sloth') it.idle = function (b, t) { b.rot = Math.sin(t / 900) * .06; }; }, onMiss: function (it, t) { ctx.say('no-' + it.id); } }); await ctx.say('yes-' + id);
    }
    s.cheer(); await ctx.say('mel:layers'); await ctx.next();
  }
  var leafArt = [0, 1, 2, 3, 4].map(function (i) { var w = 150 - i * 15; return HD.art('am-leaf' + i, [-190, -150, 190, 190], function () { var c = ['#1f7a55', '#2f8f5a', '#46a65a', '#6bbb52', '#93cb4c'][i]; P(cr([[0, 60], [10, 120], [4, 180]]), { s: '#2f6b45', w: 14 }); P(blob([[0, 100], [-w * .7, 70], [-w, -10], [-w * .6, -80], [0, -112], [w * .6, -80], [w, -10], [w * .7, 70]]), { f: c, lift: 14 }); P(ln([0, 90], [0, -90]), { s: 'rgba(255,255,255,.55)', w: 6 }); [-50, -14, 22, 56].forEach(function (y) { P(cr([[0, y + 14], [w * .4, y], [w * .66, y - 22]]), { s: 'rgba(255,255,255,.4)', w: 4 }); P(cr([[0, y + 14], [-w * .4, y], [-w * .66, y - 22]]), { s: 'rgba(255,255,255,.4)', w: 4 }); }); }); });
  var gloom = HD.art('am-gloom', [-520, 0, 2120, 1060], function () { P(blob([[-520, -20], [2120, -20], [2120, 130], [1500, 190], [1100, 150], [700, 200], [300, 150], [-520, 190]]), { f: '#2f7f56', lift: 14 }); for (var i = 0; i < 8; i++) P(poly([i * 240 - 90, 160], [i * 240 - 50, 160], [i * 240 - 40, 860], [i * 240 - 104, 860]), { f: '#3b8a69', lift: 6 }); P(blob([[-520, 800], [400, 770], [1200, 800], [2120, 776], [2120, 1055], [-520, 1055]]), { f: '#6d5638', lift: 10 }); });
  async function drums(ctx) {
    var s = ctx.scene({ sky: '#7cc79a', ground: '#7cc79a', back: gloom, mel: { x: 90, y: 850, sc: .7 }, barn: { x: 1330, y: 868, sc: .7, flip: 1 } }); ctx.say('drum');
    var L = [0, 1, 2, 3, 4].map(function (i) { var a = HD.add({ art: leafArt[i], x: 270 + i * 265, y: i % 2 ? 440 : 560, z: 20 + i, tapBox: [-140, -115, 140, 105] }); a.i = i; return a; }), want = -1, off = null, n = 0;
    function hit(a) { HD.note(a.i, .4); HD.sound('tick'); a.rot = 0; HD.wobble(a); HD.puff('drop', a.x, a.y - 60, { n: 5, spread: 120, push: 200, up: 180, fall: 700, life: 700 }); HD.puff('note', a.x, a.y - 90, { n: 1, up: 170, life: 1100 }); }
    var tune = [0, 2, 4, 2, 0, 1, 2]; for (var k = 0; k < tune.length; k++) {
      var goal = L[tune[k]], dropAt = HD.add({ art: HD.art('am-big', [-30, -60, 30, 24], function () { P(tear(0, 14, 20, 60), { f: C.sea }); }), x: goal.x, y: 60, z: 60 }); await HD.move(dropAt, { y: goal.y - 110 }, 520, 'in'); 
      dropAt.idle = function (b, t) { b.sx = b.sy = 1 + Math.sin(t / 160) * .12; }; while (await HD.tap(L, L.map(function (q, i) { return 'Leaf ' + (i + 1); }), { ring: false, right: goal, hint: true }).then(function (a) { hit(a); return a !== goal; })) {} HD.remove(dropAt); if (k === 2) ctx.say('big');
    }
    s.cheer(); HD.good(800, 300); ctx.say('barn:free'); var on = true, hs = L.map(function (a) { return HD.hot(a, 'Play the leaf', { ring: false, tap: function () { hit(a); } }); }); await HD.next();
  }
  var rainPic = HD.art('q-rain', [-110, -110, 110, 110], function () { P(blob([[-80, 0], [-70, -40], [-30, -46], [0, -84], [50, -70], [64, -36], [88, -14], [70, 6]]), { f: '#7f93b8' }); [[-50, 40], [-10, 60], [30, 40], [60, 70], [-30, 90]].forEach(function (p) { P(tear(p[0], p[1], 9, 28), { f: C.sea, lift: 2 }); }); }), paintPic = HD.art('q-paint', [-110, -110, 110, 110], function () { P(poly([-60, -40], [60, -40], [50, 84], [-50, 84]), { f: C.grey }); P(ell(0, -40, 60, 18), { f: C.green, lift: 3 }); P(blob([[-60, -38], [-44, -34], [-40, 20], [-52, 24]]), { f: C.green, flat: 1 }); P(ln([10, -44], [60, -100]), { s: C.brown, w: 14 }); }), sandPic = HD.art('q-cactus', [-110, -110, 110, 110], function () { P(blob([[-100, 70], [0, 50], [100, 70], [96, 100], [-96, 100]]), { f: C.sand }); P(cr([[0, 80], [0, 0], [0, -70]]), { s: C.dkgreen, w: 44 }); P(cr([[0, 20], [-50, 14], [-52, -30]]), { s: C.dkgreen, w: 26 }); P(cr([[0, 0], [50, -4], [52, -44]]), { s: C.dkgreen, w: 26 }); });
  HD.place({
    id: 'amazon', name: 'the Amazon rainforest', short: 'Amazon', where: [-59, -2.5], cont: 'sa', stamp: stamp, steps: [homes, drums], idea: 'idea', more: ['m1', 'm2', 'm3'],
    L: {
      who: 'Who lives where?', jaguar: 'The jaguar walks on the forest floor. Take him there.', toucan: 'The toucan loves to be high in the treetops.', dolphin: 'This pink dolphin swims in the river.', sloth: 'The sloth hangs from a branch.',
      'no-jaguar': 'He wants to walk on the ground.', 'no-toucan': 'She wants to be higher. Right at the top!', 'no-dolphin': 'She needs water.', 'no-sloth': 'He needs a branch to hang from.',
      'yes-jaguar': 'Down here it is dark and shady.', 'yes-toucan': 'Up here it is bright and sunny.', 'yes-dolphin': 'Splash! A real river dolphin.', 'yes-sloth': 'Sloths move very, very slowly.', layers: 'Every part of the forest is somebody’s home.',
      drum: 'It is raining! Tap the leaf under the raindrop.', big: 'Big leaves sound low. Little leaves sound high.', free: 'Rain music! Play your own tune.',
      q: 'What makes the forest so green?', a1: 'Yes! It is warm, and it rains and rains.', a2: 'That is a lot of painting! Try again.', a3: 'A cactus likes dry places. The forest is wet. Try again.',
      idea: 'The rainforest is full of homes, from the river to the treetops.', m1: 'The Amazon is the biggest rainforest in the world.', m2: 'Most of it is in Brazil, but it reaches into other countries too.', m3: 'People live in the forest too. They have lived there for thousands of years.'
    },
    quiz: { q: 'q', cards: [{ art: paintPic, label: 'Green paint', say: 'a2', bg: C.lilac }, { art: sandPic, label: 'Dry sand', say: 'a3', bg: '#fbe3b2' }, { art: rainPic, label: 'Lots of rain', say: 'a1', right: true, bg: '#cfe9d6' }] }
  });
})();
