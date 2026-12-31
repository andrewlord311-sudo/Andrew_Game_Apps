/* The castle door: a reused Roman tile, a Norman penny and a great key. Facts: research/facts/castle.md and artefacts.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, H = HD.carve, PI = Math.PI, TAU = PI * 2;
  function tile() {
    var paw = [S.ball([.28, -.1, .2], .17, [1.15, 1, .7])];
    [[.02, .12], [.19, .24], [.4, .23], [.56, .09]].forEach(function (p) { paw.push(S.ball([p[0], p[1], .2], .085, [1, 1.25, .8])); });
    var base = S.box([0, 0, 0], [1.25, .85, .17], .07);
    var sdf = S.cut(function (x, y, z) { return base(x + M.noise(y * 3, z * 4, 1) * .03, y + M.noise(x * 3, z * 4, 2) * .03, z) + M.noise(x * 7, y * 7, z * 7) * .014; }, S.join.apply(0, paw), S.ball([1.28, .86, .1], .3), S.ball([-1.3, -.7, .2], .2));
    return HD.model({ cell: .017, parts: [{ sdf: sdf, box: [-1.3, -.9, -.2, 1.3, .9, .2], mat: 'clay', colour: '#b5532f', paint: function (P, X, Y) {
      [0, 1].forEach(function (b) { for (var i = 0; i < 70; i++) P.blob(X((P.r() - .5) * 2.4, b), Y((P.r() - .5) * 1.7), 20 + P.r() * 80, 15 + P.r() * 50, P.r() < .5 ? '120,44,26' : '214,128,82', .25); });
      // old pale mortar stuck round the edges
      for (var i = 0; i < 260; i++) { var t = P.r() * TAU, x = Math.cos(t) * 1.3, y = Math.sin(t) * .95; if (M.noise(Math.cos(t) * 2, Math.sin(t) * 2, 4) > -.05) P.blob(X(Math.max(-1.2, Math.min(1.2, x))), Y(Math.max(-.82, Math.min(.82, y))), 10 + P.r() * 34, 8 + P.r() * 28, '214,202,176', .5 + P.r() * .4); }
      [[.28, -.1, 80], [.02, .12, 40], [.19, .24, 40], [.4, .23, 40], [.56, .09, 40]].forEach(function (p) { P.blob(X(p[0]), Y(p[1]), p[2], p[2], '74,28,16', .5); });
    } }], spots: [
      [[.28, -.1, .18], [0, 0, 1], 'What made this shape?', 'A dog! It walked on the clay while it was still wet, in Roman times.'],
      [[-1.05, .55, .18], [-.2, .2, 1], 'What is this pale stuff?', 'Old mortar. It is like glue that holds bricks and stones in a wall.'],
      [[-.6, -.2, .18], [0, 0, 1], 'Why is this brick so flat and thin?', 'The Romans made flat tiles like this. Much later, castle builders used them again.'],
      [[1.05, .6, .1], [.6, .6, .5], 'Why is a corner missing?', 'It was knocked off. This tile has been moved and built with more than once.']
    ] });
  }
  function penny() {
    return HD.struck({ tone: 'silver', round: 1, thick: .07, depth: .06, seed: 12,
      faces: [
        function (R) { H.beads(R, 452, 64); H.ring(R, 500, 500, 310, 10); H.head(R, { crown: true, beard: true, size: .74, y: 30, seed: 9 }); H.legend(R, '+PILLELM REX', 383, PI * .8, PI * 2.2, 80); },
        function (R) { H.beads(R, 452, 64); H.ring(R, 500, 500, 300, 10); R.shape([220, 460, 780, 540], { h: .55, r: 16 }, function (g) { g.fillRect(230, 472, 540, 56); }); R.shape([460, 220, 540, 780], { h: .55, r: 16 }, function (g) { g.fillRect(472, 230, 56, 540); }); [[390, 390], [610, 390], [390, 610], [610, 610]].forEach(function (p) { H.ring(R, p[0], p[1], 44, 12); });
          [['P', 390, 390], ['A', 610, 390], ['X', 610, 610], ['S', 390, 610]].forEach(function (l) { R.shape([l[1] - 45, l[2] - 45, l[1] + 45, l[2] + 45], { h: .6, r: 7 }, function (g) { g.translate(l[1], l[2]); g.lineWidth = 10; M.letter(g, l[0], 48, true); }); }); H.legend(R, '+PIMUND ON PINC', 383, PI * .75, PI * 2.25, 66); }
      ],
      spots: [
        [1, 500, 450, 'Who is this?', 'King William. He came from Normandy, in France, and took over England.'],
        [1, 500, 270, 'What is on his head?', 'A crown. It told everyone who used the coin that he was king.'],
        [-1, 500, 500, 'What shape is on the back?', 'A cross. People could cut a penny along it to make a halfpenny.'],
        [-1, 500, 130, 'What do the letters on the back tell us?', 'Who made the coin, and in which town. So a cheat could be caught.']
      ] });
  }
  function key() {
    var y = 0, sdf = S.melt(.05, S.torus(2, [-1.05, 0, 0], .42, .11), S.rod([-.64, 0, 0], [1.3, 0, 0], .11), S.drum(0, [-.5, 0, 0], .19, .08, .04), S.drum(0, [-.28, 0, 0], .16, .04, .02),
      S.slab(2, [[.7, -.05], [1.3, -.05], [1.3, -.72], [1.14, -.72], [1.14, -.5], [1.0, -.5], [1.0, -.72], [.86, -.72], [.86, -.3], [.7, -.3]], 0, .065, .025));
    var rough = function (x, y, z) { return sdf(x, y, z) + M.noise(x * 9, y * 9, z * 9) * .012; };
    return HD.model({ cell: .0155, parts: [{ sdf: rough, box: [-1.6, -.8, -.25, 1.45, .6, .25], mat: 'iron', colour: '#5b5450', size: 3.4, paint: function (P, X, Y) {
      [0, 1].forEach(function (b) { for (var i = 0; i < 170; i++) P.blob(X((P.r() - .45) * 2.9, b), Y((P.r() - .6) * 1.4), 8 + P.r() * 55, 8 + P.r() * 40, P.r() < .65 ? '138,68,30' : '40,32,30', .3 + P.r() * .4); for (i = 0; i < 30; i++) P.blob(X(-1.05 + (P.r() - .5) * .3, b), Y((P.r() - .5) * .9), 14, 20, '176,170,164', .5); });
    } }], spots: [
      [[1.0, -.35, .08], [0, 0, 1], 'Why does this end have gaps?', 'The gaps match the inside of one lock. Only the right key can turn.'],
      [[-1.47, 0, .1], [-.2, 0, 1], 'What is the big ring for?', 'For your hand to turn it, and to hang it on a jailer’s belt.'],
      [[.2, 0, .12], [0, .3, 1], 'Why is it orange and brown?', 'That is rust. Iron slowly goes rusty when it gets damp.'],
      [[-.28, .16, .06], [0, 1, .5], 'What might this key lock?', 'A heavy door. For hundreds of years, people were locked up in this castle.']
    ] });
  }
  HD.door({ slug: 'castle', title: 'Old things from the castle', door: 'The giant castle keep', note: 'The tile is Roman, reused by Norman builders. The penny follows the PAXS silver pennies of about William the Conqueror’s time (some think they were his son’s). PAXS means peace, and the P at the start of both names is an old letter for W.',
    objects: [{ id: 'tile', name: 'A very old tile', yaw: -.4, pitch: .25, make: tile }, { id: 'penny', name: 'A silver penny', say: 'A silver penny. Turn it over. What can you find?', yaw: -.2, pitch: .1, make: penny }, { id: 'key', name: 'A great big key', yaw: -.35, pitch: .2, make: key }] });
})();
