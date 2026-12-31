/* Over the sea and up to the Moon: a ship's compass, the Apollo capsule and a Moon rock. Facts: research/facts/explorers.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, H = HD.ink, TAU = Math.PI * 2, PI = Math.PI;
  function compass() {
    var bowl = S.cut(S.drum(2, [0, 0, -.12], 1.12, .32, .08), S.drum(2, [0, 0, .25], .93, .2, .03));
    var needle = S.join(S.slab(2, [[-.08, 0], [0, .72], [.08, 0]], .14, .02, .008), S.slab(2, [[-.08, 0], [0, -.72], [.08, 0]], .14, .02, .008));
    return HD.model({ cell: .017, size: 2.6, parts: [
      { sdf: bowl, box: [-1.14, -1.14, -.46, 1.14, 1.14, .22], mat: 'wood', colour: '#7a4a28' },
      { sdf: S.drum(2, [0, 0, .06], .93, .03, .01), box: [-.95, -.95, .02, .95, .95, .1], mat: 'paper', colour: '#e6d5a8', cell: .013, paint: function (P, X, Y, U) {
        var cx = X(0), cy = Y(0), g = P.col;
        [[.86, 8], [.78, 3], [.2, 3]].forEach(function (c) { g.strokeStyle = '#3a2a1c'; g.lineWidth = c[1]; g.beginPath(); g.arc(cx, cy, c[0] * U, 0, TAU); g.stroke(); });
        [[16, .5, '#8a7a58'], [8, .62, '#3a5a46'], [4, .74, '#1f2a44']].forEach(function (s) { for (var i = 0; i < s[0]; i++) { var a = i / s[0] * TAU - PI / 2, w = PI / s[0] * .7; P.fill([[cx + Math.cos(a) * s[1] * U, cy + Math.sin(a) * s[1] * U], [cx + Math.cos(a + w) * .2 * U, cy + Math.sin(a + w) * .2 * U], [cx, cy], [cx + Math.cos(a - w) * .2 * U, cy + Math.sin(a - w) * .2 * U]], s[2]); } });
        P.fill([[cx - 22, cy - .7 * U], [cx, cy - .88 * U], [cx + 22, cy - .7 * U]], '#9c2a1e');
        [['E', .665, 0], ['S', 0, .665], ['W', -.665, 0]].forEach(function (l) { H.text(g, l[0], cx + l[1] * U, cy + l[2] * U, 66, { font: 'bold' }); });
      } },
      { sdf: needle, box: [-.12, -.74, .1, .12, .74, .18], mat: 'iron', colour: '#3d3a3a', cell: .009 },
      { sdf: S.ball([0, 0, .16], .09), box: [-.1, -.1, .06, .1, .1, .26], mat: 'brass', colour: '#d0a85a', cell: .01 }
    ], spots: [
      [[0, .5, .17], [0, 0, 1], 'What is this thin pointer?', 'A needle that is a magnet. It swings round to point north.'],
      [[0, -.82, .1], [0, 0, 1], 'What are the points and letters?', 'Directions: north, east, south and west. They help you steer.'],
      [[1.02, 0, .2], [.3, 0, 1], 'What is the bowl made of?', 'Wood. It keeps the card and needle safe on a rocking ship.'],
      [[-.5, .5, .1], [0, 0, 1], 'Why did sailors need this?', 'Out at sea there is only water, with no roads or signs to follow.']
    ] });
  }
  function capsule() {
    return HD.pot({ profile: [[0, -.62], [.45, -.6], [.85, -.53], [1.12, -.4], [1.15, -.3], [1.08, -.24], [.86, .15], [.55, .7], [.38, .98], [.33, 1.03], [.3, 1.12], [.24, 1.14], [0, 1.14]], wobble: .001, mat: 'steel', base: '#8d8880', look: { metal: .6, rough: .42, mottle: .2 }, seed: 5,
      paint: function (P) {
        var i;
        P.wrap(function () { for (i = 0; i < 260; i++) { var x = P.r() * P.W, y = P.y(-.25 + P.r() * 1.2); P.blob(x, y, 6 + P.r() * 30, 20 + P.r() * 90, P.r() < .6 ? '52,36,26' : '206,196,180', .15 + P.r() * .35); } });
        P.fill([[0, 0], [P.W, 0], [P.W, P.y(-.33)], [0, P.y(-.33)]], '#4a2e1e', 128);
        for (i = 0; i < 700; i++) P.blob(P.r() * P.W, P.r() * P.y(-.33), 8 + P.r() * 30, 3 + P.r() * 12, P.r() < .5 ? '16,10,8' : '132,86,50', .7);
        [-.24, .12, .66].forEach(function (y) { P.ring(y, 'rgba(34,28,24,.8)', 5, 80); });
        for (i = 0; i < 24; i++) P.line([[i / 24 * P.W, P.y(-.24)], [i / 24 * P.W, P.y(.95)]], 'rgba(40,34,30,.45)', 3, 100);
        function win(th, y, r) { var x = P.x(th), cy = P.y(y), sx = P.squash(y); [[r * 1.45, '#3b3632', 150], [r * 1.18, '#b9b2a6', 190], [r, '#10151f', 100]].forEach(function (c) { P.col.fillStyle = c[1]; P.col.beginPath(); P.col.ellipse(x, cy, c[0] * sx, c[0], 0, 0, TAU); P.col.fill(); P.dat.fillStyle = 'rgb(' + c[2] + ',' + (c[1] === '#10151f' ? 250 : 128) + ',0)'; P.dat.beginPath(); P.dat.ellipse(x, cy, c[0] * sx, c[0], 0, 0, TAU); P.dat.fill(); }); P.blob(x - r * .3 * sx, cy + r * .3, r * .5 * sx, r * .5, '150,180,220', .7); }
        win(-.45, .28, 46); win(.45, .28, 46); win(0, .48, 26);
      }, wear: .5,
      spots: [
        [-.45, .28, 'What could you see through here?', 'The Earth and the Moon! The astronauts looked out of these windows.'],
        [1.2, -.45, 'Why is the bottom so burnt?', 'It got very, very hot as it rushed back through the air to Earth.'],
        [0, 1.08, 'What happened at the pointed end?', 'Parachutes came out near the top, to slow it down before the sea.'],
        [2.4, .15, 'How many people rode inside?', 'Three: Armstrong, Aldrin and Collins. It was a very tight squeeze.']
      ] });
  }
  function rock() {
    var holes = [], r = M.rnd(31); for (var i = 0; i < 26; i++) { var a = r() * TAU, b = Math.acos(2 * r() - 1); holes.push(S.ball([Math.sin(b) * Math.cos(a) * 1.08, Math.cos(b) * .8, Math.sin(b) * Math.sin(a) * .9], .05 + r() * r() * .14)); }
    var lump = S.ball([0, 0, 0], 1, [1.15, .82, .95]), cut = S.cut(function (x, y, z) { return lump(x, y, z) + M.noise(x * 1.7, y * 1.7, z * 1.7) * .22 + M.noise(x * 4.5, y * 4.5, z * 4.5) * .07 + M.noise(x * 13, y * 13, z * 13) * .018; }, S.join.apply(0, holes));
    var flat = function (x, y, z) { return Math.max(cut(x, y, z), x * .65 + y * .35 + z * .68 - .82); };
    return HD.model({ cell: .02, parts: [{ sdf: flat, box: [-1.5, -1.15, -1.25, 1.5, 1.15, 1.25], mat: 'stone', colour: '#6c6a67', size: 3.2, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 900; i++) { var w = P.r(); P.blob(X((P.r() - .5) * 2.6, b), Y((P.r() - .5) * 2), 3 + P.r() * (w < .08 ? 50 : 14), 3 + P.r() * 16, w < .55 ? '36,34,34' : w < .9 ? '150,148,144' : '210,210,214', .4 + P.r() * .4); } }); } }], spots: [
      [[.5, .3, .72], [.6, .3, .75], 'Where do you think this stone came from?', 'The Moon! The astronauts picked up rock and dust and brought it home.'],
      [[-.55, -.1, .78], [-.5, 0, .85], 'What made the little holes?', 'Bubbles in hot melted rock, or tiny bits of space rock hitting it very fast.'],
      [[0, .8, 0], [0, 1, .2], 'Why is it grey?', 'Much of the Moon is grey rock and grey dust, under a black sky.'],
      [[-.15, -.25, .9], [0, -.2, 1], 'Why do people still look at rocks like this?', 'They are clues. Scientists study them to learn how old the Moon is.']
    ] });
  }
  HD.door({ slug: 'explorers', title: 'Old things from two journeys', door: 'Over the sea, up to the Moon', note: 'The compass is of the kind sailors used; the capsule is a simple drawing of Apollo 11’s command module, Columbia; the Moon rock is a typical lump, not a particular sample.',
    objects: [{ id: 'compass', name: 'A sailor’s compass', yaw: -.3, pitch: .25, make: compass }, { id: 'capsule', name: 'A space capsule', yaw: 0, pitch: .12, make: capsule }, { id: 'rock', name: 'A special rock', yaw: -.2, pitch: .15, make: rock }] });
})();
