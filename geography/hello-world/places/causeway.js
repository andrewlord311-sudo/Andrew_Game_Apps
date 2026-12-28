/* The Giant's Causeway: hot lava cooled and cracked into columns, most with six sides. */
(function () {
  var HD = window.HD, RR = 82, COL = ['#8a8794', '#7a7886', '#98949f', '#6f6c7b'];
  function hexPts(r) { var p = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p.push([Math.cos(a) * r, Math.sin(a) * r * .86]); } return p; }
  function hexFn(c, r) { return function () { var p = hexPts(r || RR - 5); P(poly.apply(null, p.map(function (q) { return [q[0], q[1] + 24]; })), { f: '#55525f', lift: 6 }); P(poly.apply(null, p), { f: c, lift: 2 }); P(poly.apply(null, hexPts((r || RR) * .62)), { f: 'rgba(255,255,255,.1)', flat: 1 }); }; }
  var hex = COL.map(function (c, i) { return HD.art('gc-hex' + i, [-96, -86, 96, 110], hexFn(c)); }), hole = HD.art('gc-hole', [-96, -86, 96, 86], function () { P(poly.apply(null, hexPts(RR - 8)), { f: '#e8663c', s: C.orange, w: 7, flat: 1 }); });
  var stamp = HD.art('st-causeway', [-100, -100, 100, 100], function () { P(blob([[-94, -20], [0, -32], [94, -20], [84, 70], [-84, 70]]), { f: C.sea, flat: 1 }); [[0, 0], [-52, 28], [52, 28], [0, 58], [-52, -30], [52, -30]].forEach(function (p, i) { at(p[0], p[1], .42, hexFn(COL[i % 4])); }); });
  var back = HD.bg('gc-back', function () { HD.ground(250, C.sea, 6, 4); P(blob([[-520, 250], [-300, 60], [-60, 90], [120, 190], [240, 262], [240, 330], [-520, 330]]), { f: '#6fa65a', lift: 8 }); P(blob([[-520, 300], [-300, 190], [-60, 210], [180, 290], [160, 330], [-520, 350]]), { f: '#5d5966', flat: 1 }); HD.ground(330, '#4a4754', 6, 10); });
  function spot(c, r) { return [230 + c * RR * 1.5, 400 + r * RR * 1.72 + (c % 2 ? RR * .86 : 0)]; }
  var gaps = ['2,1', '4,2', '5,0', '7,1', '3,0'];
  function floor(z) { var out = []; for (var c = -4; c < 14; c++) for (var r = -1; r < 4; r++) { var p = spot(c, r); if (p[1] < 380) continue; out.push({ k: c + ',' + r, x: p[0], y: p[1], i: ((c * 3 + r * 5) % 4 + 4) % 4 }); } return out; }
  async function fit(ctx) {
    var s = ctx.scene({ sky: '#bfe0ea', ground: '#4a4754', back: back, clouds: 4 }), tg = []; floor().forEach(function (h) { if (gaps.indexOf(h.k) >= 0) tg.push(HD.add({ art: hole, x: h.x, y: h.y, z: 6 + h.y / 1000 })); else HD.add({ art: hex[h.i], x: h.x, y: h.y, z: 6 + h.y / 1000 }); });
    HD.mel({ x: 130, y: 240, sc: .66 }); var its = [0, 1, 2, 3, 4].map(function (i) { return HD.add({ art: hex[i % 4], x: 520 + i * 200, y: 190 + (i % 2) * 46, z: 30, sx: 1.02 }); }); ctx.say('fit');
    await HD.drag({ items: its, targets: tg, once: true, near: 110, labels: its.map(function () { return 'A six-sided stone'; }), targetLabels: ['A gap between the stones'], at: function (it, t) { return [t.x, t.y]; }, onDrop: function (it, t, left) { HD.remove(t); it.sx = it.sy = 1; it.z = 6 + it.y / 1000; HD.move(it, { z: 6 + t.y / 1000 }, 10); HD.sound('sizzle'); HD.puff('steam', t.x, t.y - 20, { n: 5, up: 160 }); HD.note(4 - left, .3); if (left === 3) ctx.say('six'); if (left === 1) ctx.say('lava'); } });
    HD.good(800, 500); await ctx.say('barn:crack'); await ctx.next();
  }
  async function hop(ctx) {
    var s = ctx.scene({ sky: '#bfe0ea', ground: '#4a4754', back: back, clouds: 4 }), way = ['0,2', '1,1', '2,1', '4,2', '6,1', '8,2', '10,1'], st = {}; floor().forEach(function (h) { var a = HD.add({ art: hex[h.i], x: h.x, y: h.y, z: 6 + h.y / 1000 }); st[h.k] = a; });
    var pal = [C.red, C.orange, C.yellow, C.lime, C.teal, C.blue, C.purple], steps = way.map(function (k, i) { var a = st[k]; a.art = HD.art('gc-c' + i, [-96, -86, 96, 110], hexFn(pal[i])); a.tapBox = [-80, -70, 80, 70]; return a; }), bn = HD.barn({ x: 70, y: 560, sc: .8 }), giant = HD.add({ z: 5, x: 1500, y: 360, sx: .01, art: HD.person('gc-giant', { skin: HD.TONE[0], top: C.green, legs: C.brown, hair: '#c9562f', style: 'short', arms: 'up' }) }); bn.z = 40; ctx.say('hop');
    for (var i = 0; i < steps.length; i++) { var t = await HD.tap(steps.slice(i), steps.slice(i).map(function (q, j) { return 'Stone ' + (i + j + 1); }), { right: steps[i], ring: false }); if (t !== steps[i]) { HD.wobble(t); ctx.say('near'); i--; continue; } HD.note(i, .5); var x0 = bn.x, y0 = bn.y, u = 0; await new Promise(function (ok) { HD.every(function (dt) { u = Math.min(1, u + dt / 420); bn.x = HD.lerp(x0, t.x, u); bn.y = HD.lerp(y0, t.y + 16, u) - Math.sin(u * Math.PI) * 110; if (u >= 1) { ok(); return true; } }); }); HD.move(t, { y: t.y + 8 }, 80).then(function (a) { HD.move(a, { y: a.y - 8 }, 160); }); if (i === 1) ctx.say('tune'); }
    giant.sx = giant.sy = 1.9; giant.y = 700; HD.move(giant, { y: 420 }, 700, 'bounce'); HD.sound('drum'); HD.shake(8); bn.cheer(); await ctx.say('mel:story'); await ctx.next();
  }
  HD.place({
    id: 'causeway', name: 'the Giant’s Causeway', short: 'Causeway', where: [-6.51, 55.24], lean: [-1, -1.05], cont: 'eu', stamp: stamp, steps: [fit, hop], idea: 'idea', more: ['m1', 'm2', 'm3'],
    L: {
      fit: 'What a strange beach! Fit the stones into the gaps.', six: 'Count the sides. Six!', lava: 'Long ago, this was all hot, runny rock called lava.', crack: 'The lava cooled down, and it cracked into shapes with straight sides.',
      hop: 'Help Barnaby hop across. Tap the next coloured stone.', near: 'That one is too far. Tap the nearest coloured stone.', tune: 'The stones are playing a tune!', story: 'An old story says a giant made this path, to walk across the sea to Scotland!',
      q: 'How many sides do most of the stones have?', a1: 'Yes! Six sides. That shape is a hexagon.', a2: 'That one has three sides. Try again.', a3: 'That one is round. Try again.',
      idea: 'When hot rock cools down, it can crack into shapes with straight sides.', m1: 'The Giant’s Causeway is in Northern Ireland, which is part of the United Kingdom.', m2: 'There are about forty thousand stone columns here.', m3: 'Honeybees make hexagons too, inside their nests. Hexagons fit together with no gaps.'
    },
    quiz: { q: 'q', cards: [{ art: HD.q('hex', function () { at(0, -6, 1.1, hexFn(COL[2])); }), label: 'Six', say: 'a1', right: true, bg: '#bfe6f5' }, { art: HD.q('tri', function () { P(poly([0, -80], [84, 66], [-84, 66]), { f: C.coral }); }), label: 'Three', say: 'a2', bg: '#fbeed3' }, { art: HD.q('round', function () { P(ell(0, 0, 80), { f: C.yellow }); }), label: 'None, it is round', say: 'a3', bg: '#e9dcf7' }] }
  });
})();
