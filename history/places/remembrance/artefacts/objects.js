/* Remembrance: a cloth poppy, a watch at eleven o'clock and a wreath. Facts: research/facts/remembrance.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function petal(cx, cy, cz, a, R, cup) { // a round, cupped petal pointing out from the middle at angle a
    var ux = Math.cos(a), uy = Math.sin(a);
    return S.near(function (x, y, z) { var dx = x - cx, dy = y - cy, along = dx * ux + dy * uy, side = -dx * uy + dy * ux; var edge = Math.hypot(along - R, side * .82) - R * (1 + .045 * Math.sin(side * 34) + .03 * Math.sin(along * 27)); var bend = (z - cz) - cup * (along * along + side * side); return Math.max(edge, Math.abs(bend) - .022) * .75; }, [cx + ux * R, cy + uy * R, cz + cup * R * R * 2], R * 1.7);
  }
  function poppy() {
    var petals = [petal(0, .35, .02, PI / 2, .46, .34), petal(0, .35, .02, -PI / 2, .44, .34), petal(0, .35, -.04, 0, .48, .26), petal(0, .35, -.04, PI, .48, .26)];
    var beads = []; for (var i = 0; i < 22; i++) { var a = i / 22 * TAU; beads.push(S.ball([Math.cos(a) * .19, .35 + Math.sin(a) * .19, .2], .035)); }
    var parts = petals.map(function (p, k) { return { sdf: p, box: [-1.02, -.65, -.12, 1.02, 1.36, .45], mat: 'cloth', colour: k < 2 ? '#c4231b' : '#a81a16', cell: .013, size: 3, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 26; i++) { var t = i / 26 * TAU; P.line([[X(0, b), Y(.35)], [X(Math.cos(t) * .85, b), Y(.35 + Math.sin(t) * .85)]], 'rgba(96,8,8,.4)', 4, 106); } P.blob(X(0, b), Y(.35), 110, 110, '50,6,10', .85); }); } }; });
    parts.push({ sdf: S.join(S.ball([0, .35, .13], .15, [1, 1, .72]), S.join.apply(0, beads)), box: [-.26, .1, .04, .26, .6, .3], mat: 'cloth', colour: '#18120f', cell: .008 });
    parts.push({ sdf: S.join(S.path([[0, .3, -.14], [.03, -.3, -.14], [-.05, -.9, -.1], [.04, -1.4, -.08]], .035), S.both(S.ball([.34, -.72, -.1], .34, [1.25, .48, .12]), function () { return -1; })), box: [-.15, -1.47, -.22, .8, .4, 0], mat: 'cloth', colour: '#2f5a2a', cell: .01 });
    return HD.model({ cell: .013, size: 3, parts: parts, spots: [
      [[.55, .4, .06], [0, 0, 1], 'What flower is this?', 'A poppy, made of cloth.'],
      [[0, .35, .27], [0, 0, 1], 'What is in the middle?', 'A dark centre, like a real poppy has.'],
      [[0, -.6, -.07], [0, 0, 1], 'Why do people wear a poppy?', 'To remember the people who were hurt or died in wars.'],
      [[-.5, .65, .1], [-.2, .2, 1], 'Where did real poppies grow?', 'In fields that had been churned up in the war, in Belgium and France.']
    ] });
  }
  function watch() {
    var body = S.cut(S.drum(2, [0, -.15, 0], 1.0, .2, .08), S.drum(2, [0, -.15, .22], .87, .08, .02)), crown = S.join(S.drum(1, [0, .95, 0], .1, .11, .02), S.drum(1, [0, 1.09, 0], .16, .09, .03), S.torus(2, [0, 1.33, 0], .19, .04));
    var hand = function (ang, len, w) { return S.rod([0, -.15, .2], [Math.sin(ang) * len, -.15 + Math.cos(ang) * len, .2], w, .008); };
    return HD.model({ cell: .0135, size: 3, parts: [
      { sdf: S.join(body, crown), box: [-1.03, -1.18, -.23, 1.03, 1.55, .23], mat: 'silver', colour: '#c6c3b8' },
      { sdf: S.drum(2, [0, -.15, .13], .88, .02, .008), box: [-.9, -1.05, .09, .9, .75, .17], mat: 'paper', colour: '#f2ecda', cell: .012, look: { rough: .25 }, paint: function (P, X, Y) {
        for (var i = 0; i < 60; i++) { var a = i / 60 * TAU, big = i % 5 === 0; P.line([[X(Math.sin(a) * .82), Y(-.15 + Math.cos(a) * .82)], [X(Math.sin(a) * (big ? .74 : .78)), Y(-.15 + Math.cos(a) * (big ? .74 : .78))]], '#231c16', big ? 9 : 4); }
        ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach(function (t, k) { var a = k / 12 * TAU; I.text(P.col, t, X(Math.sin(a) * .61), Y(-.15 + Math.cos(a) * .61), 50, { font: 'bold' }); });
      } },
      { sdf: S.join(hand(-TAU / 12, .46, .038), hand(0, .7, .028), S.ball([0, -.15, .2], .065)), box: [-.34, -.26, .14, .1, .6, .28], mat: 'iron', colour: '#1f1a18', cell: .006, wear: 0 }
    ], spots: [
      [[-.16, .13, .23], [0, 0, 1], 'What time does the watch say?', 'Eleven o’clock.'],
      [[0, .46, .23], [0, 0, 1], 'What happened at eleven o’clock on 11 November 1918?', 'The fighting stopped.'],
      [[.45, -.55, .16], [0, 0, 1], 'What do many people do at this time on 11 November?', 'They stop and stay silent for two minutes, to remember.'],
      [[0, 1.33, .06], [0, .2, 1], 'How long ago was 1918?', 'More than a hundred years ago.']
    ] });
  }
  function wreath() {
    var leaves = [], flowers = [], middles = [], r = M.rnd(8);
    for (var i = 0; i < 46; i++) { var a = i / 46 * TAU, out = .92 + (i % 2 ? .17 : -.17), cx = Math.cos(a) * out, cy = Math.sin(a) * out; leaves.push(leaf(cx, cy, -.02 + r() * .05, a + PI / 2 + (i % 2 ? -.6 : .6))); }
    function leaf(cx, cy, cz, t) { var c = Math.cos(t), s = Math.sin(t); return S.near(function (x, y, z) { var dx = x - cx, dy = y - cy; return (Math.hypot((dx * c + dy * s) / .2, (-dx * s + dy * c) / .095, (z - cz) / .045) - 1) * .045; }, [cx, cy, cz], .21); }
    for (i = 0; i < 17; i++) { a = i / 17 * TAU; var p = [Math.cos(a) * .92, Math.sin(a) * .92, .13]; flowers.push(S.near(S.cut(S.ball(p, .17, [1, 1, .5]), S.ball([p[0], p[1], .25], .1)), p, .18)); middles.push(S.ball([p[0], p[1], .16], .055)); }
    var bow = S.join(S.ball([-.19, -.98, .2], .17, [1.35, .75, .4]), S.ball([.19, -.98, .2], .17, [1.35, .75, .4]), S.ball([0, -.98, .23], .09), S.rod([-.05, -1.02, .2], [-.3, -1.45, .16], .07), S.rod([.05, -1.02, .2], [.3, -1.45, .16], .07));
    return HD.model({ cell: .0165, size: 3.2, parts: [
      { sdf: S.join(S.torus(2, [0, 0, -.04], .92, .09), S.join.apply(0, leaves)), box: [-1.3, -1.3, -.16, 1.3, 1.3, .12], mat: 'cloth', colour: '#2c5230', look: { noiseBump: .2, rough: .7 } },
      { sdf: S.join.apply(0, flowers), box: [-1.12, -1.12, .02, 1.12, 1.12, .24], mat: 'cloth', colour: '#bd201a', cell: .012 },
      { sdf: S.join.apply(0, middles), box: [-1.0, -1.0, .08, 1.0, 1.0, .24], mat: 'cloth', colour: '#17110e', cell: .01 },
      { sdf: bow, box: [-.46, -1.54, .08, .46, -.82, .32], mat: 'cloth', colour: '#3a2a6a', cell: .011 }
    ], spots: [
      [[0, .92, .2], [0, 0, 1], 'What shape is a wreath?', 'A ring of flowers or leaves, with no beginning and no end.'],
      [[-.92, 0, .2], [-.2, 0, 1], 'What are the red flowers?', 'Poppies, to help us remember.'],
      [[0, -.98, .32], [0, 0, 1], 'Where do people lay wreaths?', 'By war memorials, such as the Cenotaph in London.'],
      [[.66, -.66, .2], [.2, -.1, 1], 'Is there a memorial near you?', 'Many towns and villages have one, with names on it. You could look for yours.']
    ] });
  }
  HD.door({ slug: 'remembrance', title: 'Old things for remembering', door: 'When everyone stands still', note: 'These are drawn models. It is fine to keep this one calm and short, especially if your child knows someone who has died.',
    objects: [{ id: 'poppy', name: 'A cloth poppy', yaw: -.3, pitch: .12, make: poppy }, { id: 'watch', name: 'A pocket watch', yaw: -.25, pitch: .1, make: watch }, { id: 'wreath', name: 'A wreath', yaw: -.25, pitch: .15, make: wreath }] });
})();
