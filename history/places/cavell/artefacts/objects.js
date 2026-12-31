/* Edith Cavell: a wash jug, Jack's collar and a letter from prison. Facts: research/facts/cavell.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function jug() {
    var made = HD.pot({ profile: [[0, -1.0], [.42, -1.0], [.46, -.96], [.45, -.88], [.72, -.55], [.8, -.2], [.7, .2], [.46, .48], [.42, .66], [.52, .9], [.6, 1.0], [.54, 1.03], [.45, .9], [.36, .66], [.4, .46], [0, .44]], wobble: .004, mat: 'glaze', base: '#eeeadf', seed: 17,
      shape: function (th, v, p) { p.r *= 1 + .2 * Math.exp(-Math.pow((Math.atan2(Math.sin(th - PI / 2), Math.cos(th - PI / 2))) / .35, 2)) * M.smooth(.7, 1.02, p.y); },
      paint: function (P) {
        P.ring(.98, '#27508c', 22); P.ring(-.9, '#27508c', 18); P.ring(.4, '#27508c', 10); P.ring(.34, '#27508c', 5);
        for (var i = 0; i < 9; i++) { var th = -PI + i / 9 * TAU, x = P.x(th), y = P.y(-.25 + .04 * Math.sin(i * 3)), sx = P.squash(-.2); P.wrap(function () { for (var k = 0; k < 5; k++) { var a = k / 5 * TAU; P.blob(x + Math.cos(a) * 26 * sx, y + Math.sin(a) * 26, 24 * sx, 24, '44,80,150', .95); } P.blob(x, y, 13 * sx, 13, '214,170,60', 1); P.line([[x + 40 * sx, y], [x + 80 * sx, y - 34], [x + 112 * sx, y - 6]], '#3c6a50', 8); }); }
        for (i = 0; i < 50; i++) { var cx = P.r() * P.W, cy = P.r() * P.H, pts = [[cx, cy]]; for (var k = 0; k < 4; k++) pts.push([cx += (P.r() - .5) * 60, cy += 8 + P.r() * 26]); P.line(pts, 'rgba(120,104,80,.22)', 1.2); }
      }, wear: .2,
      spots: [
        [.6, .93, 'What is this lip for?', 'For pouring. The water comes out here in a neat stream.'],
        [0, -.25, 'What did a nurse use a jug like this for?', 'For carrying water, to wash hands and to wash patients.'],
        [-.8, .55, 'Why was washing so important?', 'Clean hands and clean wounds help stop people getting more ill.'],
        [2.9, -.5, 'Where did Edith work?', 'In Brussels, in Belgium, where she was in charge of a school for nurses.']
      ] });
    var handle = HD.model({ cell: .016, spots: [], parts: [{ sdf: S.path([[-.44, .76, 0], [-.78, .82, 0], [-1.02, .6, 0], [-1.05, .2, 0], [-.92, -.14, 0], [-.7, -.3, 0]], .085), box: [-1.16, -.42, -.12, -.34, .94, .12], mat: 'glaze', colour: '#e8e4d8' }] });
    made.parts = made.parts.concat(handle.parts); return made;
  }
  function collar() {
    var band = S.cut(S.drum(2, [-.25, 0, 0], .86, .1, .03), S.drum(2, [-.25, 0, 0], .76, .3, .02));
    var buckle = S.join(S.cut(S.box([-.25, .84, 0], [.18, .13, .13], .03), S.box([-.25, .84, 0], [.11, .07, .3], .01)), S.rod([-.25, .73, .11], [-.25, .97, .11], .022));
    var tag = S.join(S.drum(2, [-.25, -1.13, .02], .24, .035, .012), S.torus(0, [-.25, -.88, .02], .08, .022));
    var lead = S.path([[.55, -.38, 0], [.85, -.62, .04], [1.2, -.5, .08], [1.36, -.05, .06], [1.14, .34, .02], [.95, .56, -.02], [1.08, .86, -.04], [1.36, .92, -.04], [1.48, .72, -.04], [1.3, .55, -.03], [1.1, .6, -.02]], .06);
    var holes = []; for (var i = 0; i < 4; i++) { var a = 2.05 + i * .14; holes.push(S.drum(2, [-.25 + Math.cos(a) * .81, Math.sin(a) * .81, 0], .026, .3, .005)); }
    return HD.model({ cell: .0145, size: 3.2, parts: [
      { sdf: S.cut(band, S.join.apply(0, holes)), box: [-1.15, -.9, -.14, .65, .9, .14], mat: 'leather', colour: '#7a4424', paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 90; i++) { var a = P.r() * TAU; P.blob(X(-.25 + Math.cos(a) * .81, b), Y(Math.sin(a) * .81), 12 + P.r() * 30, 8 + P.r() * 20, P.r() < .5 ? '40,20,8' : '180,120,76', .3 + P.r() * .35); } for (i = 0; i < 44; i++) { a = i / 44 * TAU; [.835, .785].forEach(function (r) { P.line([[X(-.25 + Math.cos(a) * r, b), Y(Math.sin(a) * r)], [X(-.25 + Math.cos(a + .07) * r, b), Y(Math.sin(a + .07) * r)]], '#d9bd8e', 5, 148); }); } }); } },
      { sdf: lead, box: [.48, -.72, -.12, 1.58, 1.02, .16], mat: 'leather', colour: '#6a3a1e', cell: .011 },
      { sdf: buckle, box: [-.47, .68, -.18, -.03, 1.02, .18], mat: 'brass', colour: '#c9a055', cell: .008 },
      { sdf: tag, box: [-.52, -1.4, -.04, .02, -.76, .12], mat: 'brass', colour: '#d0a85a', cell: .007, paint: function (P, X, Y) { I.text(P.col, 'JACK', X(-.25), Y(-1.13), 54, { font: 'bold', colour: '#3a2806' }); I.text(P.dat, 'JACK', X(-.25), Y(-1.13), 54, { font: 'bold', colour: 'rgb(60,128,0)' }); } }
    ], spots: [
      [[-.25, -1.2, .07], [0, 0, 1], 'What name is on the little disc?', 'Jack! He was Edith’s dog.'],
      [[-.25, .86, .15], [0, .2, 1], 'What does the buckle do?', 'It fastens the collar, not too tight and not too loose.'],
      [[1.36, -.05, .12], [.4, 0, 1], 'What is this long strap?', 'A lead, for taking Jack on walks.'],
      [[-1.06, .15, .1], [-.3, 0, 1], 'How did a walk with a dog help keep a secret?', 'Someone walking a dog looks quite ordinary, so people did not stop to wonder.']
    ] });
  }
  function letter() {
    return HD.sheet({ w: 1.5, h: 1.9, paper: '#e9e0c4', folds: [['h', .5], ['v', .5]], seed: 31,
      front: function (g, w, h) {
        I.text(g, 'Brussels, 1915', w * .7, h * .09, 48, { hand: true });
        I.text(g, 'My dear friends,', w * .32, h * .18, 56, { hand: true });
        I.scrawl(g, w * .1, h * .25, w * .8, 30, 4, 6);
        ['Please look after Jack', 'and give him a stroke.'].forEach(function (t, k) { I.text(g, t, w / 2, h * (.54 + k * .07), 68, { hand: true, max: w * .84 }); });
        I.scrawl(g, w * .1, h * .7, w * .8, 30, 3, 12); I.text(g, 'Edith Cavell', w * .66, h * .9, 66, { hand: true });
      },
      back: function (g, w, h) { g.fillStyle = '#7c2a20'; g.beginPath(); g.arc(w / 2, h * .5, 54, 0, TAU); g.fill(); I.scrawl(g, w * .3, h * .3, w * .4, 34, 2, 2); },
      spots: [
        [1, .7, .09, 'Where was this written?', 'In Brussels, while Edith was held in prison.'],
        [1, .5, .57, 'Who was she thinking about?', 'Her dog, Jack. She wanted him to be cared for.'],
        [1, .66, .9, 'Who signed it?', 'Edith Cavell, a brave nurse from Norfolk.'],
        [1, .2, .36, 'Why was Edith in prison?', 'She helped soldiers escape, against the army’s rules. She also cared for hurt people from both sides.']
      ] });
  }
  HD.door({ slug: 'cavell', title: 'Old things from a brave nurse', door: 'A brave nurse in Brussels', note: 'These are drawn things of the time. The letter is a short made-up version that keeps her words about Jack.',
    objects: [{ id: 'jug', name: 'A wash jug', yaw: -.15, pitch: .2, make: jug }, { id: 'collar', name: 'A collar and lead', yaw: -.25, pitch: .12, make: collar }, { id: 'letter', name: 'A letter', yaw: -.15, pitch: .06, make: letter }] });
})();
