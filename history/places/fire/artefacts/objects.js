/* The Great Fire: a leather bucket, a hand squirt and a loaf from the baker's. Facts: research/facts/fire.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, PI = Math.PI, TAU = PI * 2;
  function bucket() {
    return HD.pot({ profile: [[0, -.95], [.55, -.95], [.6, -.99], [.64, -.93], [.7, -.3], [.8, .55], [.88, .86], [.94, .9], [.93, .98], [.86, .99], [.8, .9], [.72, .4], [.6, -.82], [0, -.82]], wobble: .022, mat: 'leather', base: '#4e2e1c', seed: 14,
      paint: function (P) {
        var i, W = P.W;
        for (i = 0; i < 400; i++) P.blob(P.r() * W, P.r() * P.y(1), 8 + P.r() * 60, 8 + P.r() * 40, P.r() < .6 ? '24,12,6' : '128,82,46', .15 + P.r() * .3);
        [[.8, .95], [-.93, -.82]].forEach(function (b) { P.band(b[0], b[1], '#3a2112', 172); for (i = 0; i < 90; i++) { var x = i / 90 * W; P.line([[x, P.y(b[0]) + 8], [x + 12, P.y(b[0]) + 20]], '#d3b98c', 5, 150); } });
        var seam = P.x(1.1); for (i = 0; i < 46; i++) { var y = -.85 + i * .037; P.line([[seam - 18, P.y(y)], [seam + 18, P.y(y + .018)]], '#c9ad80', 5, 156); }
        P.line([[seam, P.y(-.88)], [seam, P.y(.85)]], '#1d0f07', 8, 76);
        P.wrap(function () { P.word('1666', 0, .28, 110, '#e8d8a8', { depth: 140 }); });
        for (i = 0; i < 40; i++) P.line([[0, P.inside(-.82 + i * .04)], [W, P.inside(-.82 + i * .04)]], 'rgba(20,10,4,.35)', 3, 100);
      }, wear: .8,
      spots: [
        [-.85, .55, 'What is this bucket made of?', 'Leather. It is tough, and lighter to carry than wood.'],
        [1.1, -.2, 'What is this line of stitches?', 'Where the leather was sewn together, very tightly, to keep water in.'],
        [0, .28, 'What year was the Great Fire?', '1666. That is more than 350 years ago.'],
        [.35, .93, 'How did people use buckets at the fire?', 'They passed water along in a line, from person to person.', false, [.2, .6, .8]]
      ] });
  }
  function squirt() {
    var tube = S.drum(0, [-.2, 0, 0], .27, .9, .03), bands = S.join(S.drum(0, [-1.05, 0, 0], .32, .07, .02), S.drum(0, [.68, 0, 0], .32, .07, .02), S.drum(0, [-.2, 0, 0], .3, .045, .015));
    var nose = S.join(S.drum(0, [-1.36, 0, 0], .09, .26, .02, .19), S.drum(0, [-1.64, 0, 0], .11, .04, .015));
    var grips = S.join(S.rod([-.55, 0, 0], [-.55, -.62, 0], .06), S.rod([.3, 0, 0], [.3, -.62, 0], .06), S.ball([-.55, -.64, 0], .1), S.ball([.3, -.64, 0], .1));
    var push = S.join(S.rod([.7, 0, 0], [1.45, 0, 0], .085), S.drum(0, [1.52, 0, 0], .2, .1, .07), S.rod([1.52, -.36, 0], [1.52, .36, 0], .085));
    return HD.model({ cell: .015, size: 3.6, parts: [
      { sdf: S.join(tube, bands, nose, grips), box: [-1.72, -.78, -.36, .78, .36, .36], mat: 'brass', colour: '#b98c46', paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 120; i++) P.blob(X((P.r() - .5) * 3.3, b), Y((P.r() - .55) * 1.2), 10 + P.r() * 55, 8 + P.r() * 30, P.r() < .65 ? '82,62,30' : '70,110,86', .2 + P.r() * .35); }); } },
      { sdf: push, box: [.72, -.46, -.22, 1.66, .46, .22], mat: 'wood', colour: '#8c5c34' }
    ], spots: [
      [[-1.62, 0, .1], [-.5, 0, 1], 'What comes out of this thin end?', 'Water! You squirted it at the flames.'],
      [[1.5, .3, .08], [.2, 0, 1], 'What do you do with this handle?', 'Pull it to suck water in, and push it to shoot the water out.'],
      [[.3, -.63, .1], [0, -.2, 1], 'Why are there two more handles?', 'So two people could hold it steady.'],
      [[-.2, 0, .3], [0, .2, 1], 'Could this put out a huge fire?', 'No. It only held a little water. The Great Fire was far too big.']
    ] });
  }
  function loaf() {
    var dome = S.both(S.ball([0, -.12, 0], 1, [1.18, .72, .92]), function (x, y, z) { return -.45 - y; });
    var cuts = S.join(S.rod([-.62, .6, -.42], [-.1, .66, .5], .075), S.rod([-.12, .66, -.52], [.4, .66, .5], .075), S.rod([.38, .6, -.5], [.82, .5, .3], .07));
    var crust = S.cut(function (x, y, z) { return dome(x, y, z) + M.noise(x * 2.4, y * 2.4, z * 2.4) * .05 + M.noise(x * 8, y * 8, z * 8) * .012; }, cuts);
    return HD.model({ cell: .017, size: 2.9, parts: [{ sdf: crust, box: [-1.25, -.5, -1.0, 1.25, .66, 1.0], mat: 'clay', colour: '#c98d46', axis: 0, look: { noiseBump: .3, rough: .6, speck: .5 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { if (b) { P.fill([[1024, 0], [2048, 0], [2048, 1024], [1024, 1024]], '#8a5526'); } for (var i = 0; i < 260; i++) { var x = (P.r() - .5) * 2.4, z = (P.r() - .5) * 1.9; P.blob(X(x, false) + (b ? 1024 : 0), Y(z), 15 + P.r() * 70, 12 + P.r() * 50, P.r() < .55 ? '112,58,20' : '236,190,116', .2 + P.r() * .35); } }); [[[-.62, -.42], [-.1, .5]], [[-.12, -.52], [.4, .5]], [[.38, -.5], [.82, .3]]].forEach(function (c) { P.line([[X(c[0][0]), Y(c[0][1])], [X(c[1][0]), Y(c[1][1])]], '#dfb574', 46, 96); }); for (var i = 0; i < 500; i++) P.blob(X((P.r() - .5) * 2), Y((P.r() - .5) * 1.5), 3 + P.r() * 7, 3 + P.r() * 6, '250,240,214', .5); } }], spots: [
      [[-.35, .58, 0], [0, 1, .2], 'Why does it have cuts on top?', 'So the bread can rise and open up as it bakes.'],
      [[.95, .1, .5], [.6, .3, .7], 'Where did the Great Fire begin?', 'At a baker’s shop on Pudding Lane.'],
      [[0, -.3, .9], [0, -.1, 1], 'What does a baker’s oven need?', 'A hot fire. One spark in the wrong place can start a blaze.'],
      [[-1.1, -.15, .2], [-1, 0, .3], 'What should you do if you see a fire?', 'Get out, stay out, and tell a grown-up to call 999.']
    ] });
  }
  HD.door({ slug: 'fire', title: 'Old things from the Great Fire', door: 'The night London burned', note: 'The bucket, squirt and loaf are of kinds used in 1660s London. Never play with fire.',
    objects: [{ id: 'bucket', name: 'A leather bucket', yaw: -.15, pitch: .35, make: bucket }, { id: 'squirt', name: 'A water squirt', yaw: -.4, pitch: .2, make: squirt }, { id: 'loaf', name: 'A baker’s loaf', yaw: -.3, pitch: .5, make: loaf }] });
})();
