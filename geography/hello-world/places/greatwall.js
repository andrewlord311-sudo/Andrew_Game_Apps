/* The Great Wall of China: a message passed from tower to tower by fire. */
(function () {
  var HD = window.HD, T = [[190, 700], [500, 560], [800, 640], [1110, 470], [1410, 560]];
  function towerFn() { P(poly([-52, 6], [-46, -104], [46, -104], [52, 6]), { f: '#c9b08a' }); [-46, -16, 14].forEach(function (x) { P(poly([x, -100], [x, -124], [x + 20, -124], [x + 20, -100]), { f: '#c9b08a', lift: 2 }); }); P(blob([[-14, 6], [-14, -40], [0, -56], [14, -40], [14, 6]]), { f: C.dkbrown, flat: 1 }); [-34, 24].forEach(function (x) { P(poly([x, -78], [x + 12, -78], [x + 12, -62], [x, -62]), { f: C.dkbrown, flat: 1 }); }); }
  function wallFn(a, b) { return function () { var x0 = -b[0] / 2 + a, x1 = -x0, y0 = -b[1] / 2, y1 = b[1] / 2; P(poly([x0, y0 - 40], [x1, y1 - 40], [x1, y1 + 34], [x0, y0 + 34]), { f: '#d9c19a' }); var n = Math.round((x1 - x0) / 34); for (var i = 0; i < n; i++) { var u = (i + .2) / n, v = (i + .7) / n, X = HD.lerp(x0, x1, u), Z = HD.lerp(x0, x1, v), Y = HD.lerp(y0, y1, u) - 40, Y2 = HD.lerp(y0, y1, v) - 40; P(poly([X, Y + 4], [X, Y - 16], [Z, Y2 - 16], [Z, Y2 + 4]), { f: '#d9c19a', lift: 2 }); } P(ln([x0 + 6, y0 - 2], [x1 - 6, y1 - 2]), { s: '#b89a6c', w: 4 }); }; }
  var tower = HD.art('gw-tower', [-66, -136, 66, 20], towerFn), seg = T.slice(1).map(function (p, i) { var d = [p[0] - T[i][0], p[1] - T[i][1]]; return HD.art('gw-seg' + i, [-d[0] / 2, -Math.abs(d[1]) / 2 - 72, d[0] / 2, Math.abs(d[1]) / 2 + 50], wallFn(40, d)); }), hole = T.slice(1).map(function (p, i) { var d = [p[0] - T[i][0], p[1] - T[i][1]], a = -d[0] / 2 + 44; return HD.art('gw-hole' + i, [-d[0] / 2, -Math.abs(d[1]) / 2 - 72, d[0] / 2, Math.abs(d[1]) / 2 + 50], function () { P(poly([a, -d[1] / 2 - 38], [-a, d[1] / 2 - 38], [-a, d[1] / 2 + 30], [a, -d[1] / 2 + 30]), { f: 'rgba(255,253,247,.5)', s: '#fffdf7', w: 6, flat: 1 }); }); });
  function flameFn() { P(tear(0, 0, 34, 86), { f: C.red, lift: 5 }); P(tear(0, -3, 22, 58), { f: C.orange, flat: 1 }); P(tear(0, -5, 11, 32), { f: C.yellow, flat: 1 }); }
  var flame = HD.art('gw-flame', [-50, -100, 50, 14], flameFn, { frames: 2 });
  var stamp = HD.art('st-greatwall', [-100, -100, 100, 100], function () { P(blob([[-96, 60], [-50, -10], [0, 20], [50, -30], [96, 60], [60, 88], [-60, 88]]), { f: C.green, lift: 3 }); at(-46, 34, .72, wallFn(0, [120, 60])); at(48, 24, .72, wallFn(0, [120, -60])); at(0, 52, .84, towerFn); at(0, -46, .5, flameFn); });
  var back = HD.bg('gw-back', function () { HD.peaks([[60, 560, 340, 330], [700, 540, 380, 300], [1330, 540, 400, 380]], '#a9c8b4'); HD.ground(560, '#8fbf78', 60, 8); P(blob([[-520, 760], [100, 720], [500, 590], [800, 670], [1110, 500], [1420, 590], [2120, 640], [2120, 1055], [-520, 1055]]), { f: '#6faa5c', lift: 14 }); HD.ground(860, '#5b9a50', 14, 8); [[300, 800], [640, 780], [960, 730], [1260, 700], [1540, 760], [720, 840]].forEach(function (p, i) { P(poly([p[0] - 4, p[1]], [p[0] + 4, p[1]], [p[0] + 4, p[1] - 20], [p[0] - 4, p[1] - 20]), { f: C.brown, flat: 1 }); P(poly([p[0] - 30, p[1] - 14], [p[0], p[1] - 84], [p[0] + 30, p[1] - 14]), { f: C.dkgreen, lift: 5 }); }); });
  function wallScene(ctx, o) { var s = ctx.scene(Object.assign({ ground: '#5b9a50', back: back, mel: { x: 100, y: 868, sc: .66 }, barn: { x: 1370, y: 868, sc: .66, flip: 1 } }, o)); s.t = T.map(function (p, i) { return HD.add({ art: tower, x: p[0], y: p[1], z: 14, tapBox: [-70, -190, 70, 24], ringR: 92, i: i }); }); return s; }
  function mid(i) { return [(T[i][0] + T[i + 1][0]) / 2, (T[i][1] + T[i + 1][1]) / 2]; }
  async function mend(ctx) {
    var s = wallScene(ctx, { sky: '#cfe9f2', clouds: 3 }), gaps = [0, 1, 2]; HD.add({ art: seg[3], x: mid(3)[0], y: mid(3)[1], z: 10 });
    var tg = gaps.map(function (i) { return HD.add({ art: hole[i], x: mid(i)[0], y: mid(i)[1], z: 9, i: i }); }), its = [[420, 1], [800, 2], [1180, 0]].map(function (p) { return HD.add({ art: seg[p[1]], x: p[0], y: 300 - (p[0] === 800 ? 60 : 0), z: 30, i: p[1] }); }); ctx.say('gap');
    await HD.drag({ items: its, targets: tg, once: true, near: 90, labels: its.map(function () { return 'A piece of wall'; }), targetLabels: ['A gap in the wall'], accept: function (a, b) { return a.i === b.i; }, onMiss: function () { ctx.say('slope'); }, onDrop: function (it, t, left) { HD.remove(t); HD.sound('clunk'); it.z = 10; HD.note(3 - left, .3); } });
    HD.good(800, 420); s.cheer(); await ctx.say('barn:long'); await ctx.next();
  }
  async function fires(ctx) {
    var s = wallScene(ctx, { sky: '#e9b48c' }), left = s.t.slice(), n = 0; seg.forEach(function (a, i) { HD.add({ art: a, x: mid(i)[0], y: mid(i)[1], z: 10 }); }); HD.add({ x: 0, y: 0, z: 9, paint: function (g) { g.fillStyle = 'rgba(40,30,90,.22)'; g.fillRect(-520, 0, 2640, 1060); } }); ctx.say('fire');
    while (left.length) {
      var t = await HD.tap(left, left.map(function (q) { return 'Tower ' + (q.i + 1); }), { right: left[0], hint: true, ring: n < 1 }); if (t !== left[0]) { HD.wobble(t); ctx.say('next'); continue; }
      left.shift(); (function (t) { HD.pop(HD.add({ art: flame, x: t.x, y: t.y - 116, z: 15, sx: .95 })); var c = 0; HD.every(function (dt) { c += dt; if (c > 520) { c = 0; HD.puff('smoke', t.x, t.y - 190, { n: 1, up: 120, push: 30, life: 1800, size: .8 }); } }); })(t); HD.sound('crackle'); HD.note(n, .35); n++; if (n === 1) ctx.say('see'); if (n === 3) ctx.say('on');
    }
    HD.sound('fanfare'); s.cheer(); HD.good(1410, 330); await ctx.say('mel:fast'); await ctx.next();
  }
  HD.place({
    id: 'greatwall', name: 'the Great Wall of China', short: 'Great Wall', where: [116.57, 40.43], cont: 'as', stamp: stamp, steps: [mend, fires], idea: 'idea', more: ['m1', 'm2', 'm3'],
    L: {
      gap: 'The wall goes up and down the hills. Fill in the gaps!', slope: 'That piece has a different slope. Try another gap.', long: 'It goes on and on, over hills and mountains.',
      fire: 'Send a message! Light a fire on the first tower.', see: 'The next tower can see it. Light that one too!', next: 'Not yet. The message goes to the next tower along.', on: 'On it goes!', fast: 'The message went all along the wall, faster than a horse could run.',
      q: 'How did the towers send a message?', a1: 'Yes! With fire and smoke.', a2: 'There were no phones then. Try again.', a3: 'A penguin would be very slow! Try again.',
      idea: 'People can send a message a long way with fire and smoke.', m1: 'The wall was built bit by bit, over hundreds and hundreds of years.', m2: 'All the parts together are longer than halfway round the world.', m3: 'Some people say you can see the wall from the Moon. You cannot. It is much too thin.'
    },
    quiz: { q: 'q', cards: [{ art: HD.q('penguin', function () { at(0, 92, 1.05, HD.an.penguin.fn); }), label: 'A penguin', say: 'a3', bg: C.iceblue }, { art: HD.q('phone', function () { P(blob([[-46, -92], [46, -92], [50, 0], [46, 92], [-46, 92], [-50, 0]]), { f: C.ink }); P(poly([-36, -70], [36, -70], [36, 58], [-36, 58]), { f: C.sky, flat: 1 }); P(ell(0, 74, 9), { f: C.grey, flat: 1 }); }), label: 'A phone', say: 'a2', bg: '#e9dcf7' }, { art: HD.q('fire', function () { at(0, 74, 1.7, flameFn); P(ln([-60, 88], [60, 70]), { s: C.brown, w: 20 }); P(ln([-60, 70], [60, 88]), { s: C.dkbrown, w: 20 }); }), label: 'Fire and smoke', say: 'a1', right: true, bg: '#fbe3b4' }] }
  });
})();
