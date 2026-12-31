/* The clue lab: the detective's own tools — a magnifying glass, a trowel and a broken plate. */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, PI = Math.PI, TAU = PI * 2;
  function glass() {
    var rim = S.torus(2, [-.35, .4, 0], .7, .085), neck = S.join(S.rod([.16, -.1, 0], [.36, -.3, 0], .085), S.drum(2, [.21, -.16, 0], .12, .09, .03));
    var handle = S.join(S.rod([.34, -.28, 0], [1.12, -1.06, 0], .12, .15), S.ball([1.14, -1.08, 0], .16));
    var shine = S.join(S.path([[-.82, .5, .03], [-.76, .68, .03], [-.6, .82, .03]], .03), S.ball([-.5, .87, .03], .032));
    return HD.model({ cell: .0145, size: 3, parts: [
      { sdf: S.join(rim, neck), box: [-1.15, -.42, -.12, .48, 1.2, .12], mat: 'brass', colour: '#c49c50' },
      { sdf: handle, box: [.22, -1.28, -.18, 1.34, -.16, .18], mat: 'wood', colour: '#6a3818', look: { rough: .22 } },
      { sdf: shine, box: [-.88, .46, -.02, -.44, .92, .08], mat: 'glaze', colour: '#f4fbff', cell: .008, wear: 0 }
    ], spots: [
      [[-.35, .4, 0], [0, 0, 1], 'What does the round glass do?', 'It makes little things look bigger.'],
      [[-.35, 1.1, .08], [0, .2, 1], 'What holds the glass in?', 'A ring of metal.'],
      [[.75, -.69, .13], [0, 0, 1], 'Where do you hold it?', 'By the wooden handle, so you don’t leave fingerprints on the glass.'],
      [[-1.04, .4, .08], [-.3, 0, 1], 'What could a history detective look at with it?', 'Tiny clues: writing, stamps, scratches and stitches.']
    ] });
  }
  function trowel() {
    var blade = S.slab(1, [[-.05, 0], [.3, -.42], [1.45, 0], [.3, .42]], -.1, .03, .012);
    var neck = S.path([[.15, -.08, 0], [-.05, .02, 0], [-.18, .2, 0], [-.42, .22, 0]], .065);
    var handle = S.join(S.rod([-.42, .22, 0], [-1.25, .22, 0], .13, .15), S.ball([-1.27, .22, 0], .15, [.8, 1, 1]));
    var earth = [], r = M.rnd(3); for (var i = 0; i < 16; i++) earth.push(S.ball([.35 + r() * .75, -.06, (r() - .5) * .4], .035 + r() * .06));
    var soil = S.join.apply(0, earth);
    return HD.model({ cell: .0135, size: 3.2, parts: [
      { sdf: S.join(blade, neck), box: [-.52, -.22, -.46, 1.5, .34, .46], mat: 'steel', colour: '#8e8a86', axis: 0, look: { rough: .38, mottle: .25 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 110; i++) P.blob(X(P.r() * 1.45) + (b ? 1024 : 0), Y((P.r() - .5) * .8), 7 + P.r() * 34, 6 + P.r() * 24, P.r() < .55 ? '120,84,50' : '210,208,204', .25 + P.r() * .4); }); } },
      { sdf: handle, box: [-1.42, .05, -.18, -.38, .4, .18], mat: 'wood', colour: '#a0683a' },
      { sdf: function (x, y, z) { return soil(x, y, z) + M.noise(x * 22, y * 22, z * 22) * .03; }, box: [.22, -.18, -.34, 1.24, .1, .34], mat: 'stone', colour: '#5a3a22', cell: .009 }
    ], spots: [
      [[.95, -.06, .14], [0, 1, .3], 'What is this flat pointed part for?', 'Gently scraping away soil, a little at a time.'],
      [[-.85, .34, .09], [0, .5, 1], 'Who uses a tool like this?', 'An archaeologist: someone who digs carefully to find old things.'],
      [[.5, -.02, .05], [0, 1, .15], 'Why dig so carefully?', 'So old things do not get broken.'],
      [[-.1, .1, .07], [0, .4, 1], 'Which is deeper in the ground: older or newer things?', 'Usually the older things are lower down.']
    ] });
  }
  function shard() {
    var poly = [[-1.0, -.45], [-.55, .12], [-.72, .55], [-.1, .78], [.28, .5], [.9, .66], [1.05, .05], [.6, -.28], [.68, -.72], [.02, -.6], [-.45, -.82]];
    var flat = S.slab(2, poly, 0, .075, .02);
    var sdf = function (x, y, z) { return flat(x, y, z - .28 * (x * x * .55 + y * y * .5) + .12) * .85 + M.noise(x * 11, y * 11, z * 11) * .009; };
    return HD.model({ cell: .0145, size: 2.4, parts: [{ sdf: sdf, box: [-1.08, -.9, -.2, 1.12, .84, .45], mat: 'glaze', colour: '#ece6d4', paint: function (P, X, Y) {
      P.fill([[1024, 0], [2048, 0], [2048, 1024], [1024, 1024]], '#d8cbb0');
      var b = '#2b56a0'; [.82, .68].forEach(function (r, k) { var pts = []; for (var i = 0; i <= 50; i++) { var a = i / 50 * TAU; pts.push([X(Math.cos(a) * r), Y(Math.sin(a) * r)]); } P.line(pts, b, k ? 9 : 24); });
      [[-.08, .06], [.32, -.14]].forEach(function (c) { for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; P.blob(X(c[0]) + Math.cos(a) * 62, Y(c[1]) + Math.sin(a) * 62, 52, 52, '40,82,156', .95); } P.blob(X(c[0]), Y(c[1]), 30, 30, '30,56,120', 1); });
      P.line([[X(-.5), Y(-.3)], [X(-.3), Y(-.05)], [X(-.08), Y(.06)], [X(.1), Y(.36)], [X(.42), Y(.3)]], b, 11);
      for (var i = 0; i < 22; i++) { var x = X((P.r() - .5) * 1.8), y = Y((P.r() - .5) * 1.4), pts = [[x, y]]; for (var k = 0; k < 4; k++) pts.push([x += (P.r() - .5) * 90, y += (P.r() - .3) * 50]); P.line(pts, 'rgba(116,96,66,.4)', 2, 108); }
    } }], spots: [
      [[-.08, .06, -.12], [0, 0, 1], 'What can you see painted on it?', 'Blue flowers.'],
      [[-.72, .55, .1], [-.5, .5, .7], 'Why is the edge so jagged?', 'It is broken. This is one piece of something bigger.'],
      [[.66, -.3, .06], [.2, -.1, 1], 'What do you think it came from?', 'Perhaps a plate or a dish. Look at the curve and the round border.'],
      [[.6, .42, .05], [.2, .2, 1], 'How can a broken piece be a clue?', 'It shows what people used, ate from and threw away.']
    ] });
  }
  HD.door({ slug: 'clue-lab', title: 'A history detective’s things', door: 'The clue lab', note: 'Tools and a find for practising detective skills.',
    objects: [{ id: 'glass', name: 'A magnifying glass', yaw: -.25, pitch: .1, make: glass }, { id: 'trowel', name: 'A trowel', yaw: -.35, pitch: .6, make: trowel }, { id: 'shard', name: 'A broken piece', yaw: -.25, pitch: .15, make: shard }] });
})();
