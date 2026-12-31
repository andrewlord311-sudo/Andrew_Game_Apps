/* School in the 1950s: a milk bottle, a desk with an inkwell and a fountain pen. Facts: research/facts/school.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function milk() {
    return HD.pot({ profile: [[0, -1.05], [.42, -1.05], [.47, -.99], [.48, .2], [.45, .4], [.33, .62], [.31, .86], [.36, .9], [.36, .98], [.3, 1.0], [0, 1.03]], wobble: 0, mat: 'glaze', base: '#eceae0', look: { rough: .1, speck: .1, mottle: .05 }, seed: 12,
      paint: function (P) {
        P.band(.62, 1.05, '#aebfc4', 128, 200); P.band(.885, 1.05, '#c8ccd2', 160, 230); for (var i = 0; i < 90; i++) P.line([[i / 90 * P.W, P.y(.89)], [i / 90 * P.W, P.y(1.0)]], 'rgba(120,128,140,.6)', 4, 110);
        P.word('SCHOOL', 0, -.14, 62, '#2458a0'); P.word('MILK', 0, -.34, 78, '#2458a0'); P.word('one third of a pint', 0, -.56, 30, '#2458a0', { font: 'italic' });
        P.ring(.02, '#2458a0', 8); P.ring(-.7, '#2458a0', 8);
        P.wrap(function () { P.line([[P.x(-1.2), P.y(-.9)], [P.x(-1.2), P.y(.3)]], 'rgba(255,255,255,.8)', 26); });
      }, wear: .06,
      spots: [
        [0, -.14, 'What was in this bottle?', 'Milk. Many children had a little bottle at school each day.'],
        [.5, .96, 'What covers the top?', 'A thin foil lid. You could push a straw through it.'],
        [-.7, -.5, 'How much milk was inside?', 'A third of a pint: about one small cupful.'],
        [2.8, .1, 'What happened to the milk in a very cold winter?', 'It froze! In the winter of 1962 to 1963 it was icy.']
      ] });
  }
  function desk() {
    var lid = S.box([0, .42, .05], [1.1, .07, .72], .03), ledge = S.box([0, .5, -.66], [1.1, .075, .17], .02);
    var top = S.cut(S.join(lid, ledge), S.drum(1, [.72, .56, -.66], .12, .12, .01), S.rod([-.6, .6, -.62], [.25, .6, -.62], .045));
    var body = S.cut(S.box([0, .12, -.04], [1.05, .25, .68], .03), S.box([0, .2, 0], [.96, .2, .6], .02));
    var legs = []; [[-.95, .55], [.95, .55], [-.95, -.65], [.95, -.65]].forEach(function (p) { legs.push(S.box([p[0], -.55, p[1]], [.075, .5, .075], .02)); });
    var bars = S.join(S.box([-.95, -.82, -.05], [.045, .045, .6], .01), S.box([.95, -.82, -.05], [.045, .045, .6], .01), S.box([0, -.82, -.65], [.95, .045, .045], .01));
    var well = S.cut(S.drum(1, [.72, .55, -.66], .12, .055, .02), S.drum(1, [.72, .62, -.66], .07, .05, .01));
    return HD.model({ cell: .0165, size: 2.8, parts: [
      { sdf: S.join(top, body, S.join.apply(0, legs), bars), box: [-1.13, -1.07, -.86, 1.13, .6, .8], mat: 'wood', colour: '#9a6432', axis: 0, look: { rough: .38 }, paint: function (P, X, Y) {
        [[-.55, .25], [-.2, -.1], [.45, .3]].forEach(function (b) { for (var i = 0; i < 9; i++) P.blob(X(b[0] + P.r() * .2), Y(b[1] + P.r() * .2), 6 + P.r() * 20, 5 + P.r() * 15, '24,34,90', .7); });
        P.text('J.B.', X(-.62), Y(.42), 74, '#4a2c12', { depth: 80 }); P.line([[X(.1), Y(.5)], [X(.18), Y(.34)], [X(.27), Y(.5)], [X(.08), Y(.39)], [X(.29), Y(.39)], [X(.1), Y(.5)]], '#4a2c12', 7, 80);
      } },
      { sdf: well, box: [.57, .48, -.81, .87, .62, -.51], mat: 'glaze', colour: '#ecebe4', cell: .008, wear: 0 },
      { sdf: S.drum(1, [.72, .555, -.66], .072, .02, .005), box: [.63, .52, -.75, .81, .59, -.57], mat: 'glaze', colour: '#101a48', cell: .008, wear: 0 }
    ], spots: [
      [[.72, .6, -.57], [0, 1, .2], 'What is this little white pot?', 'An inkwell. It was filled with ink for writing.'],
      [[-.1, .5, .1], [0, 1, .15], 'How did those blue blots get here?', 'Ink drips and splashes! Writing with ink could be messy.'],
      [[-.15, .57, -.62], [0, 1, .2], 'What is this long groove for?', 'To stop your pen rolling off the desk.'],
      [[0, .2, .65], [0, 0, 1], 'Where did you keep your books?', 'Inside the desk. The lid lifted up.']
    ] });
  }
  function pen() {
    var barrel = S.join(S.drum(0, [-.45, 0, 0], .17, .72, .07), S.drum(0, [.3, 0, 0], .185, .06, .02), S.drum(0, [.55, 0, 0], .15, .22, .05, .11));
    var nib = S.slab(2, [[.72, -.1], [1.0, -.09], [1.32, 0], [1.0, .09], [.72, .1]], 0, .022, .01), slit = S.box([1.15, 0, 0], [.17, .007, .1], .002), eye = S.drum(2, [.96, 0, 0], .025, .1, .004);
    var lever = S.box([-.5, .165, .04], [.34, .022, .03], .012);
    var cap = S.cut(S.drum(0, [-.3, -.55, .1], .21, .55, .09), S.drum(0, [.25, -.55, .1], .17, .25, .02));
    var clip = S.join(S.path([[-.75, -.36, .12], [-.66, -.3, .14], [-.05, -.32, .14]], .032), S.ball([-.05, -.33, .14], .05), S.drum(0, [.12, -.55, .1], .22, .04, .015));
    return HD.model({ cell: .0125, size: 3, parts: [
      { sdf: S.join(barrel, cap), box: [-1.2, -.8, -.22, .8, .22, .34], mat: 'paint', colour: '#1c2f5c', look: { rough: .12 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 140; i++) P.blob(X((P.r() - .6) * 2, b), Y(-.3 + (P.r() - .5) * 1.0), 10 + P.r() * 40, 2 + P.r() * 7, P.r() < .5 ? '96,128,190' : '8,12,30', .4 + P.r() * .4); }); } },
      { sdf: S.cut(nib, slit, eye), box: [.68, -.13, -.05, 1.36, .13, .05], mat: 'brass', colour: '#d9ae50', cell: .007 },
      { sdf: S.join(lever, clip, S.drum(0, [.3, 0, 0], .19, .025, .008), S.drum(0, [-1.14, 0, 0], .13, .03, .012)), box: [-1.2, -.62, -.12, .36, .22, .34], mat: 'brass', colour: '#d0a850', cell: .009 }
    ], spots: [
      [[1.05, .02, .04], [0, 0, 1], 'What is this shiny point?', 'The nib. Ink ran down it on to your paper.'],
      [[-.5, .19, .07], [0, .5, 1], 'What do you think this lever does?', 'It sucked ink up into the pen, to fill it.'],
      [[-.35, -.33, .18], [0, 0, 1], 'What is this clip for?', 'So the pen would stay safely in a pocket.'],
      [[-.55, -.6, .31], [0, -.1, 1], 'Why put the cap back on?', 'So the nib does not dry out, and ink does not mark your clothes.']
    ] });
  }
  HD.door({ slug: 'school', title: 'Old things from school', door: 'School long ago', note: 'These are drawn models of 1950s school things. Schools were not all the same.',
    objects: [{ id: 'milk', name: 'A school milk bottle', yaw: -.1, pitch: .12, make: milk }, { id: 'desk', name: 'A school desk', yaw: -.4, pitch: .55, make: desk }, { id: 'pen', name: 'A fountain pen', yaw: -.2, pitch: .15, make: pen }] });
})();
