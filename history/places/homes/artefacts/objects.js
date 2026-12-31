/* Homes in the 1950s: a mangle, a washboard and a coal scuttle. Facts: research/facts/homes.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, PI = Math.PI, TAU = PI * 2;
  function mangle() {
    var rollers = S.join(S.drum(0, [0, .22, 0], .24, .9, .03), S.drum(0, [0, -.27, 0], .24, .9, .03));
    var side = function (x) { return S.join(S.box([x, -.2, 0], [.09, .86, .14], .04), S.rod([x, -.95, -.02], [x, -1.3, .42], .08), S.rod([x, -.95, .02], [x, -1.3, -.42], .08), S.drum(0, [x, .22, 0], .16, .12, .03), S.drum(0, [x, -.27, 0], .16, .12, .03)); };
    var frame = S.join(side(-1.02), side(1.02), S.box([0, .74, 0], [1.1, .08, .12], .03), S.box([0, -.86, 0], [1.05, .05, .1], .02), S.rod([0, .74, 0], [0, 1.0, 0], .05), S.torus(1, [0, 1.02, 0], .19, .04));
    var spokes = [S.torus(0, [1.28, -.27, 0], .5, .055), S.drum(0, [1.2, -.27, 0], .1, .14, .03), S.rod([1.28, .23, 0], [1.56, .23, 0], .065)];
    for (var i = 0; i < 4; i++) { var a = i / 4 * TAU + PI / 2; spokes.push(S.rod([1.28, -.27, 0], [1.28, -.27 + Math.sin(a) * .5, Math.cos(a) * .5], .038)); }
    var shirt = function (x, y, z) { var wave = .05 * Math.sin(x * 11) * M.smooth(0, .5, -y); var front = .25 * M.smooth(-.02, -.4, y - .0) ; var zz = z - front - wave; return Math.max(Math.abs(x) - .52, Math.abs(y + .36) - .38, Math.abs(zz) - .025) * .8; };
    return HD.model({ cell: .017, size: 3.4, parts: [
      { sdf: rollers, box: [-.95, -.55, -.28, .95, .5, .28], mat: 'wood', colour: '#c79a62', look: { wood: .22 } },
      { sdf: frame, box: [-1.2, -1.4, -.55, 1.2, 1.1, .55], mat: 'iron', colour: '#2f4a44', look: { metal: .5 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 140; i++) P.blob(X((P.r() - .5) * 2.4, b), Y((P.r() - .55) * 2.6), 6 + P.r() * 34, 8 + P.r() * 40, P.r() < .6 ? '120,66,34' : '20,26,24', .3 + P.r() * .45); }); } },
      { sdf: S.join.apply(0, spokes), box: [1.08, -.84, -.6, 1.64, .34, .6], mat: 'iron', colour: '#35302e', cell: .012 },
      { sdf: shirt, box: [-.56, -.78, -.08, .56, .06, .36], mat: 'cloth', colour: '#7fa3c8', cell: .012, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var x = -.5; x < .5; x += .11) P.line([[X(x, b), Y(.1)], [X(x, b), Y(-.8)]], 'rgba(240,244,250,.6)', 9); }); } }
    ], spots: [
      [[.6, .22, .24], [0, .2, 1], 'What are these two rollers for?', 'Wet clothes were fed between them to squeeze the water out.'],
      [[1.3, .23, .5], [.3, 0, 1], 'What do you think this wheel does?', 'Turning it makes the rollers go round.'],
      [[0, 1.06, .2], [0, .4, 1], 'What is this small wheel on top?', 'It squeezes the rollers closer together, for thinner or thicker things.'],
      [[0, -.55, .36], [0, 0, 1], 'Why must little fingers stay away?', 'The rollers could trap and hurt them. Only grown-ups used it.']
    ] });
  }
  function washboard() {
    var frame = S.join(S.box([-.72, -.1, 0], [.1, 1.2, .09], .03), S.box([.72, -.1, 0], [.1, 1.2, .09], .03), S.box([0, .92, 0], [.82, .18, .09], .03), S.box([0, -.72, 0], [.82, .09, .09], .03));
    var zinc = function (x, y, z) { return Math.max(Math.abs(x) - .64, Math.abs(y - .05) - .7, Math.abs(z - .035 * Math.sin(y * 38)) - .022) * .75; };
    var soap = S.box([.2, .92, .15], [.23, .11, .08], .06);
    return HD.model({ cell: .0145, size: 2.8, parts: [
      { sdf: frame, box: [-.85, -1.34, -.12, .85, 1.13, .12], mat: 'wood', colour: '#a9743f' },
      { sdf: zinc, box: [-.66, -.68, -.08, .66, .77, .08], mat: 'steel', colour: '#a9adb0', cell: .0095, look: { rough: .36, mottle: .24 } },
      { sdf: soap, box: [-.05, .79, .06, .45, 1.05, .25], mat: 'wax', colour: '#d7b24c', cell: .01 }
    ], spots: [
      [[0, .04, .06], [0, 0, 1], 'Why is the metal all bumpy?', 'Rubbing clothes on the ridges helped to get the dirt out.'],
      [[.2, .92, .24], [0, .2, 1], 'What is this yellow block?', 'A bar of soap for washing the clothes.'],
      [[-.72, -.3, .1], [-.2, 0, 1], 'What is the frame made of?', 'Wood, holding the metal firmly.'],
      [[.72, -1.2, .1], [.2, -.1, 1], 'What are the two long legs for?', 'They stood in the tub or sink, so the board leaned steady.']
    ] });
  }
  function scuttle() {
    var made = HD.pot({ profile: [[0, -.9], [.46, -.9], [.5, -.86], [.42, -.74], [.56, -.5], [.74, .0], [.84, .42], [.9, .48], [.88, .52], [.8, .46], [.7, .02], [.52, -.46], [0, -.56]], wobble: .006, mat: 'brass', base: '#b07c3a', seed: 25,
      shape: function (th, v, p) { p.y += .34 * Math.max(0, -Math.cos(th)) * M.smooth(-.1, .5, p.y) - .08 * Math.max(0, Math.cos(th)) * M.smooth(-.1, .5, p.y); },
      paint: function (P) {
        for (var i = 0; i < 260; i++) P.blob(P.r() * P.W, P.r() * P.H, 10 + P.r() * 70, 10 + P.r() * 50, P.r() < .6 ? '58,34,14' : '255,226,160', .12 + P.r() * .25);
        P.ring(.36, '#7a5020', 10, 180); P.ring(-.72, '#7a5020', 10, 180);
        P.wrap(function () { for (var k = 0; k < 6; k++) { var a = k / 6 * TAU; P.blob(P.x(0) + Math.cos(a) * 62 * P.squash(0), P.y(0) + Math.sin(a) * 62, 32 * P.squash(0), 32, '122,78,28', .8); } P.blob(P.x(0), P.y(0), 30 * P.squash(0), 30, '255,220,150', .9); });
      }, wear: .7,
      spots: [
        [0, 0, 'What is this shiny bucket for?', 'It is a scuttle, for keeping coal next to the fire.'],
        [1.6, -.5, 'What is it made of?', 'Metal. This one is brass, which shines when you polish it.'],
        [.4, -.8, 'Why did many homes need coal?', 'They burned it in the fireplace to keep warm.'],
        [-.7, .2, 'What did all that coal smoke do in big cities?', 'It mixed with fog and made thick, dirty smog. New rules helped clean the air.']
      ] });
    var coal = [], r = M.rnd(5); for (var i = 0; i < 22; i++) { var a = r() * TAU, d = Math.sqrt(r()) * .55; coal.push(S.ball([Math.cos(a) * d, .08 + r() * .3 + (1 - d) * .12, Math.sin(a) * d], .13 + r() * .1)); }
    var lumps = S.join.apply(0, coal), arch = S.path([[-.86, .6, 0], [-.7, 1.05, 0], [-.3, 1.32, 0], [.2, 1.3, 0], [.62, 1.0, 0], [.84, .46, 0]], .045);
    var extra = HD.model({ cell: .018, spots: [], parts: [
      { sdf: function (x, y, z) { return lumps(x, y, z) + M.noise(x * 7, y * 7, z * 7) * .07; }, box: [-.85, -.2, -.85, .85, .75, .85], mat: 'stone', colour: '#1b191b', look: { rough: .3, speck: .3, noiseBump: .5 } },
      { sdf: arch, box: [-.95, .38, -.08, .92, 1.42, .08], mat: 'brass', colour: '#9a6c30', cell: .012 }
    ] });
    made.parts = made.parts.concat(extra.parts); return made;
  }
  HD.door({ slug: 'homes', title: 'Old things from a 1950s home', door: 'Washday!', note: 'These are drawn models of things found in many homes, though not every home. Fires, hot water and mangles are for grown-ups only.',
    objects: [{ id: 'mangle', name: 'A mangle', yaw: -.55, pitch: .18, make: mangle }, { id: 'washboard', name: 'A washboard', yaw: -.35, pitch: .12, make: washboard }, { id: 'scuttle', name: 'A coal scuttle', yaw: -.45, pitch: .35, make: scuttle }] });
})();
