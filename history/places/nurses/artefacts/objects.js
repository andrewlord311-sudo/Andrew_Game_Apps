/* Two nurses: Florence's lantern, a medicine bottle for Mary's bag, and Athena the owl. Facts: research/facts/nurses.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, PI = Math.PI, TAU = PI * 2;
  function lantern() {
    var body = function (x, y, z) { var r = .52 + .075 * Math.abs(Math.sin((y + .62) * PI / .19)), a = Math.hypot(x, z) - r, b = Math.abs(y + .05) - .62; return Math.max(a, b) * .8; };
    var metal = S.join(S.drum(1, [0, -.78, 0], .62, .12, .04), S.drum(1, [0, -.93, 0], .5, .05, .02), S.drum(1, [0, .68, 0], .62, .1, .03), S.cut(S.drum(1, [0, .86, 0], .4, .09, .03, .22), S.drum(1, [0, .95, 0], .16, .1, .02)), S.path([[-.55, .72, 0], [-.5, 1.12, 0], [-.25, 1.34, 0], [0, 1.4, 0], [.25, 1.34, 0], [.5, 1.12, 0], [.55, .72, 0]], .035));
    return HD.model({ cell: .0135, size: 2.8, parts: [
      { sdf: body, box: [-.62, -.68, -.62, .62, .58, .62], mat: 'paper', colour: '#f0dca6', look: { rough: .8 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { P.blob(X(0, b), Y(-.1), 190, 260, '255,196,92', .85); for (var i = 0; i < 90; i++) P.blob(X((P.r() - .5) * 1.3, b), Y((P.r() - .5) * 1.3), 15 + P.r() * 60, 6 + P.r() * 18, '150,108,58', .12 + P.r() * .2); for (var k = 0; k < 8; k++) P.line([[X(-.66, b), Y(-.62 + k * .19)], [X(.66, b), Y(-.62 + k * .19)]], 'rgba(130,96,56,.5)', 5, 90); }); } },
      { sdf: metal, box: [-.66, -1.0, -.66, .66, 1.46, .66], mat: 'brass', colour: '#b3884a' }
    ], spots: [
      [[.2, -.05, .56], [.3, 0, 1], 'Why can light come through the side?', 'It is thin, folded material. A candle glowed inside.'],
      [[-.27, 1.34, .05], [0, 0, 1], 'How would you carry it?', 'By the wire handle, at night, walking between the beds.'],
      [[-.3, -.78, .55], [-.3, -.1, 1], 'What happens when you fold it down?', 'It packs almost flat, so it is easy to take with you.'],
      [[.35, .68, .52], [.3, .3, 1], 'Which nurse was called the Lady with the Lamp?', 'Florence Nightingale. She checked on the soldiers in the night.']
    ] });
  }
  function bottle() {
    return HD.pot({ profile: [[0, -1.0], [.52, -1.0], [.57, -.95], [.58, .3], [.54, .46], [.24, .66], [.2, .74], [.2, .98], [.26, 1.02], [.26, 1.1], [.17, 1.12], [.16, 1.28], [.13, 1.31], [0, 1.31]], wobble: .006, mat: 'glaze', look: { rough: .12, speck: .15 }, base: '#234a3a', seed: 8,
      paint: function (P) {
        var i; for (i = 0; i < 120; i++) P.blob(P.r() * P.W, P.r() * P.H, 6 + P.r() * 30, 30 + P.r() * 140, P.r() < .5 ? '8,24,18' : '92,160,120', .2 + P.r() * .2);
        var x0 = P.x(-1.25), x1 = P.x(1.25); P.fill([[x0, P.y(-.62)], [x1, P.y(-.62)], [x1, P.y(.16)], [x0, P.y(.16)]], '#e8dcb6', 150);
        P.line([[x0 + 14, P.y(-.57)], [x1 - 14, P.y(-.57)], [x1 - 14, P.y(.11)], [x0 + 14, P.y(.11)], [x0 + 14, P.y(-.57)]], '#7a2a1c', 7);
        P.word('MEDICINE', 0, -.08, 56, '#2a1a10'); P.word('for coughs and fevers', 0, -.3, 30, '#4a3020', { font: 'italic' }); P.word('Mrs Seacole', 0, -.48, 34, '#7a2a1c', { font: 'italic bold' });
        P.band(1.11, 1.35, '#a87a48', 128, 100); for (i = 0; i < 260; i++) P.blob(P.r() * P.W, P.y(1.13 + P.r() * .18), 3 + P.r() * 8, 3 + P.r() * 6, P.r() < .5 ? '90,56,30' : '214,170,116', .8);
      }, wear: .35,
      spots: [
        [.55, -.35, 'What might be in this bottle?', 'Medicine. Mary Seacole made her own remedies, as her mother taught her.'],
        [0, 1.2, 'What is this in the top?', 'A cork. It is pushed in tightly to stop the medicine spilling.', false, [0, .2, 1]],
        [-.6, .2, 'Why does it have a label?', 'So the nurse gives the right medicine. A wrong one could be harmful.'],
        [2.6, -.3, 'Where did Mary take her medicines?', 'All the way to the war in the Crimea. She paid for her own journey.']
      ] });
  }
  function owl() {
    var body = S.melt(.16, S.ball([0, -.15, 0], .58, [1, 1.22, .92]), S.ball([0, .58, .04], .5, [1.1, .94, .95]), S.ball([0, -.66, -.3], .2, [1.1, 1.5, .7]));
    var wings = S.join(S.ball([-.5, -.2, -.02], .4, [.42, 1.2, .8]), S.ball([.5, -.2, -.02], .4, [.42, 1.2, .8]));
    var feathered = S.cut(function (x, y, z) { return S.melt(.05, body, wings)(x, y, z) + M.noise(x * 14, y * 9, z * 14) * .012; }, S.ball([-.21, .66, .62], .2), S.ball([.21, .66, .62], .2));
    var eyes = S.join(S.ball([-.2, .66, .4], .14, [1, 1, .75]), S.ball([.2, .66, .4], .14, [1, 1, .75])), pupils = S.join(S.ball([-.2, .66, .515], .072, [1, 1, .55]), S.ball([.2, .66, .515], .072, [1, 1, .55]));
    var beak = S.rod([0, .54, .5], [0, .41, .6], .065, .012);
    var toes = []; [-.2, .2].forEach(function (x) { [-.08, 0, .08].forEach(function (d) { toes.push(S.path([[x, -.86, .05], [x + d, -.96, .28], [x + d, -1.07, .32]], .038)); }); });
    var perch = S.drum(0, [0, -1.12, .14], .16, .85, .03);
    return HD.model({ cell: .0145, size: 2.6, parts: [
      { sdf: feathered, box: [-.85, -1.0, -.7, .85, 1.1, .65], mat: 'cloth', colour: '#7a5c40', look: { rough: .9 }, paint: function (P, X, Y) {
        [0, 1].forEach(function (b) { for (var i = 0; i < 700; i++) { var x = (P.r() - .5) * 1.5, y = -.9 + P.r() * 1.95; P.blob(X(x, b), Y(y), 5 + P.r() * 10, 10 + P.r() * 24, P.r() < .5 ? '48,32,20' : '222,204,172', .5 + P.r() * .4); } });
        P.blob(X(0), Y(-.3), 150, 210, '232,216,184', .9); for (var i = 0; i < 130; i++) P.blob(X((P.r() - .5) * .6), Y(-.75 + P.r() * .8), 7, 20, '104,72,46', .8);
        [-.2, .2].forEach(function (x) { P.blob(X(x), Y(.66), 112, 112, '240,230,204', 1); }); P.line([[X(-.42), Y(.92)], [X(-.05), Y(.8)], [X(0), Y(.66)], [X(.05), Y(.8)], [X(.42), Y(.92)]], '#efe3c8', 24);
      } },
      { sdf: eyes, box: [-.36, .5, .28, .36, .82, .52], mat: 'glaze', colour: '#f0b41e', cell: .008, wear: 0 },
      { sdf: pupils, box: [-.3, .56, .46, .3, .76, .57], mat: 'glaze', colour: '#14100c', cell: .006, wear: 0 },
      { sdf: S.join(beak, S.join.apply(0, toes)), box: [-.36, -1.12, -.05, .36, .62, .66], mat: 'bone', colour: '#b99a58', cell: .009 },
      { sdf: perch, box: [-.9, -1.3, -.05, .9, -.94, .34], mat: 'wood', colour: '#7a4c2a' }
    ], spots: [
      [[.2, .66, .55], [.2, 0, 1], 'Who is this little owl?', 'She is Athena. Florence rescued her and kept her as a pet.'],
      [[0, -.35, .56], [0, 0, 1], 'How small was she?', 'So small that Florence could carry her in her pocket.'],
      [[-.55, -.25, .2], [-1, 0, .5], 'What are these soft coverings?', 'Feathers. They keep an owl warm and let it fly very quietly.'],
      [[.45, -1.12, .28], [.2, .2, 1], 'Did Athena go to the war?', 'No. She died just before Florence set off, and Florence was very sad.']
    ] });
  }
  HD.door({ slug: 'nurses', title: 'Old things from two nurses', door: 'Two nurses, one war', note: 'The lantern is of the folding Turkish kind in the Florence Nightingale Museum. The bottle and its label are made up to show the sort of thing Mary Seacole carried.',
    objects: [{ id: 'lantern', name: 'A night lantern', yaw: -.2, pitch: .15, make: lantern }, { id: 'bottle', name: 'A medicine bottle', yaw: -.1, pitch: .12, make: bottle }, { id: 'owl', name: 'A little owl', yaw: -.3, pitch: .1, make: owl }] });
})();
