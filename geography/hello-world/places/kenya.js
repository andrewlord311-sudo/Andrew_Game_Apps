/* Kenya: animals follow the rain; a city with lions next door. */
(function () {
  var HD = window.HD, X = '#eec878';
  var stamp = HD.art('st-kenya', [-100, -100, 100, 100], function () { P(ell(30, -26, 40), { f: C.coral, flat: 1 }); at(-10, 74, .72, HD.an.zebra.fn); });
  var plain = HD.art('ke-plain', [-520, 0, 2120, 1060], function () {
    P(ell(1280, 300, 92), { f: C.yellow, lift: 20 }); P(blob([[-520, 470], [60, 392], [330, 440], [640, 384], [900, 430], [1240, 392], [1500, 436], [2120, 400], [2120, 700], [-520, 700]]), { f: '#cf9d62' }); P(blob([[-520, 540], [200, 500], [700, 526], [1200, 496], [2120, 530], [2120, 1050], [-520, 1050]]), { f: X, lift: 14 });
    at(250, 536, .8, HD.an.acacia.fn); at(1430, 530, .62, HD.an.acacia.fn); at(860, 516, .4, HD.an.acacia.fn);
  });
  function patch(k, c, d) { return HD.art('ke-patch' + k, [-230, -90, 230, 90], function () { P(blob([[-210, 10], [-120, -44], [20, -54], [160, -40], [212, 6], [130, 50], [-20, 60], [-150, 48]]), { f: c, lift: 4 }); for (var i = 0; i < 34; i++) { var x = R(-180, 180), y = R(-34, 40) * (1 - Math.abs(x) / 260); P(ln([x - 9, y], [x - 13, y - R(14, 24)]), { s: d, w: 5 }); P(ln([x, y], [x + 2, y - R(20, 32)]), { s: d, w: 5 }); P(ln([x + 9, y], [x + 15, y - R(12, 22)]), { s: d, w: 5 }); } }); }
  var dry = patch('dry', '#dfae5c', '#b98238'), wet = patch('wet', '#8cc152', '#4c9443');
  var rain = HD.art('ke-cloud', [-190, -110, 190, 90], function () { P(blob([[-160, 40], [-150, -10], [-90, -26], [-50, -76], [40, -84], [84, -36], [146, -28], [164, 36], [0, 52]]), { f: '#7f93b8', lift: 16 }); P(blob([[-120, 26], [-60, -20], [10, -44], [70, -12], [110, 26], [0, 38]]), { f: '#9fb1d0', flat: 1 }); });
  async function herds(ctx) {
    var s = ctx.scene({ sky: '#f9dfb0', ground: X, back: plain, mel: { x: 96, y: 852, sc: .72 }, barn: { x: 1480, y: 700, sc: .72, flip: 1 } });
    var spots = [[640, 800], [1130, 640], [420, 620]].map(function (p) { var d = HD.add({ art: dry, x: p[0], y: p[1], z: 5 }); d.w2 = HD.add({ art: wet, x: p[0], y: p[1], z: 6, alpha: 0 }); return d; });
    var herd = [['wildebeest', -330, 0], ['zebra', -210, 22], ['wildebeest', -110, -14], ['wildebeest', 0, 18], ['zebra', 100, -8], ['wildebeest', -460, 16]].map(function (h, i) { var a = HD.add({ art: HD.an[h[0]], x: h[1] - 760, y: 800 + h[2], sx: .62, z: 20 + i }); a.off = [h[1], h[2]]; a.idle = function (b, t) { b.rot = b.go ? Math.sin(t / 90 + i * 2) * .05 : Math.sin(t / 700 + i) * .012; }; return a; });
    async function walk(x, y) { var i = 0; await Promise.all(herd.map(function (a) { var tx = x + a.off[0] * .62 + 90, ty = y + a.off[1] + 16; a.sx = Math.abs(a.sx) * (tx < a.x ? -1 : 1); a.go = true; a.z = 20 + ty / 100; return HD.wait(120 * i++).then(function () { return HD.move(a, { x: tx, y: ty }, 1500 + Math.abs(tx - a.x) * .9); }).then(function () { a.go = false; }); })); }
    ctx.say('rain');
    for (var i = 0; i < 3; i++) {
      var p = spots[i], cl = HD.add({ art: rain, x: i % 2 ? 420 : 1240, y: 190, z: 60 }); HD.pop(cl); if (i === 1) ctx.say('dryagain'); if (i === 2) ctx.say('last');
      await HD.drag({ items: [cl], targets: [p], near: 260, labels: ['The rain cloud'], targetLabels: ['The dry grass'], at: function (it, t) { return [t.x, t.y - 270]; } });
      var on = true; HD.every(function () { if (!on) return true; if (Math.random() < .5) HD.puff('drop', p.x + (Math.random() - .5) * 260, p.y - 210, { n: 1, spread: 10, push: 10, up: -260, fall: 500, life: 520 }); }); HD.sound('splash'); HD.move(p.w2, { alpha: 1 }, 1500); HD.wait(1500).then(function () { HD.move(cl, { alpha: 0 }, 600); }); await HD.wait(900); on = i === 9; if (i === 0) ctx.say('here'); 
      HD.sound('drum'); await walk(p.x, p.y); if (i < 2) { HD.move(p.w2, { alpha: 0 }, 1400); }
    }
    s.cheer(); HD.good(420, 520); await ctx.say('barn:loop'); await ctx.next();
  }
  var town = HD.art('ke-town', [-520, 0, 2120, 1060], function () {
    [[180, 330, 90], [290, 260, 80], [390, 380, 110], [520, 210, 84], [630, 320, 100], [745, 170, 92], [860, 290, 96], [975, 350, 110], [1100, 230, 84], [1205, 330, 110], [1330, 280, 80]].forEach(function (b, i) { var x = b[0], y = b[1], w = b[2]; if (i === 5) { P(ell(x + w / 2, y - 8, w * .62, 26), { f: '#c9b8a0' }); P(poly([x + 8, y], [x + w - 8, y], [x + w - 8, 560], [x + 8, 560]), { f: '#d9c7ab' }); } else P(poly([x, y], [x + w, y], [x + w, 560], [x, 560]), { f: ['#8fb3cf', '#d8a58a', '#b8c9cf', '#7fa3a8', '#e3c08e'][i % 5] }); for (var r = y + 26; r < 530; r += 34) for (var q = x + 18; q < x + w - 14; q += 24) P(poly([q, r], [q + 11, r], [q + 11, r + 16], [q, r + 16]), { f: i % 2 ? '#fff3c9' : '#e8f6fb', flat: 1 }); });
    P(blob([[-520, 540], [300, 512], [800, 530], [1300, 508], [2120, 540], [2120, 1050], [-520, 1050]]), { f: '#b9c45e', lift: 14 }); at(1450, 560, .7, HD.an.acacia.fn); at(130, 560, .6, HD.an.acacia.fn);
  });
  var bush = HD.art('ke-bush', [-190, -190, 190, 40], function () { P(bumpy(0, -60, 150, 84, .07, 11), { f: '#7f9f43', lift: 10 }); P(bumpy(-40, -80, 70, 44, .09, 8), { f: '#93b550', flat: 1 }); for (var i = -6; i < 7; i++) P(ln([i * 24, 20], [i * 25 + J(8), -R(26, 70)]), { s: '#6a8a38', w: 7 }); });
  async function city(ctx) {
    var s = ctx.scene({ sky: '#bfe6f5', ground: '#b9c45e', back: town, clouds: 3, mel: { x: 90, y: 700, sc: .66 }, barn: { x: 1510, y: 700, sc: .66, flip: 1 } }); ctx.say('city');
    var list = [['giraffe', 330, 700, .95], ['lion', 640, 800, .9], ['rhino', 1000, 700, .85], ['zebra', 1270, 810, .8]].map(function (d) { var a = HD.add({ art: HD.an[d[0]], x: d[1], y: d[2] + (d[0] === 'giraffe' ? 60 : 130), sx: d[3], z: 20 + d[2] / 100, alpha: d[0] === 'giraffe' ? 1 : 0 }), b = HD.add({ art: bush, x: d[1], y: d[2] + 20, z: 21 + d[2] / 100, tapBox: [-150, -150, 150, 20] }); b.beast = a; b.id = d[0]; b.up = d[2]; b.idle = function (q, t) { q.rot = Math.sin(t / 260 + d[1]) * .02; }; return b; });
    var left = list.slice(); while (left.length) { var b = await HD.tap(left, left.map(function () { return 'What is in the bushes?'; }), { hint: true }); left = left.filter(function (k) { return k !== b; }); HD.sound('whoosh'); HD.puff('leaf', b.x, b.y - 80, { n: 8, spread: 200 }); b.beast.alpha = 1; b.beast.z = b.z + 1; HD.move(b.beast, { y: b.up + 14 }, 500, 'bounce'); await ctx.say(b.id); }
    s.cheer(); await ctx.say('mel:next'); await ctx.next();
  }
  var ball = HD.art('q-ball', [-90, -90, 90, 90], function () { P(ell(0, 0, 78), { f: C.white }); P(blob([[0, -78], [40, -50], [0, 0], [-40, -50]]), { f: C.red, flat: 1 }); P(blob([[70, 20], [40, 66], [0, 0], [66, -14]]), { f: C.blue, flat: 1 }); P(blob([[-70, 20], [-40, 66], [0, 0], [-66, -14]]), { f: C.yellow, flat: 1 }); });
  var grass = HD.art('q-grass', [-110, -110, 110, 110], function () { P(blob([[-96, 60], [0, 40], [96, 60], [90, 96], [-90, 96]]), { f: '#8cc152' }); for (var i = -8; i < 9; i++) P(ln([i * 10, 70], [i * 12 + J(8), -R(0, 60)]), { s: i % 2 ? '#4c9443' : '#6fb04a', w: 9 }); [[-50, -80], [0, -92], [50, -78]].forEach(function (d) { P(tear(d[0], d[1] + 20, 8, 24), { f: C.sea, lift: 2 }); }); });
  var snowy = HD.art('q-snowman', [-90, -120, 90, 110], function () { P(ell(0, 50, 56, 50), { f: C.white }); P(ell(0, -32, 38, 36), { f: C.white }); dot(-12, -40, 5); dot(12, -40, 5); P(poly([0, -32], [34, -24], [0, -22]), { f: C.orange, flat: 1 }); P(cr([[-30, -8], [0, 4], [30, -8]]), { s: C.red, w: 14 }); });
  HD.place({
    id: 'kenya', name: 'Kenya', where: [36.5, -1.4], cont: 'af', stamp: stamp, steps: [herds, city], idea: 'idea', more: ['m1', 'm2', 'm3'],
    L: {
      rain: 'This grass is dry. Drag the rain cloud over it.', here: 'Rain makes the grass grow. Here come the animals!', dryagain: 'The grass is eaten. Drag the rain to the next dry patch.', last: 'One more. Where is it dry now?', loop: 'They follow the rain, round and round, all year long.',
      city: 'This is Nairobi, a big, busy city. Who is hiding in the bushes?', giraffe: 'A giraffe!', lion: 'A lion! He is having a rest.', rhino: 'A rhino, with two horns.', zebra: 'A zebra! Every zebra has its own pattern of stripes.', next: 'Wild animals live in a park right at the edge of the city.',
      q: 'Why do the zebras walk so far?', a1: 'Yes! They walk to find fresh green grass.', a2: 'Zebras do not go for a day at the beach! Try again.', a3: 'It is hot here on the plains. No snowmen! Try again.',
      idea: 'In Kenya, the animals follow the rain.', m1: 'Kenya is in the east of Africa. The middle line of the Earth, the Equator, goes right through it.', m2: 'Africa is a huge continent with more than fifty countries.', m3: 'More than a million wildebeest make this journey.'
    },
    quiz: { q: 'q', cards: [{ art: ball, label: 'To play at the beach', say: 'a2', bg: C.sand }, { art: grass, label: 'To find fresh grass', say: 'a1', right: true, bg: '#d9efb8' }, { art: snowy, label: 'To see the snow', say: 'a3', bg: C.iceblue }] }
  });
})();
