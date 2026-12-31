/* Flight: a wooden propeller, a stopwatch and the telegram home. Facts: research/facts/flight.md and artefacts.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function propeller() {
    var wood = function (x, y, z) {
      var u = Math.min(Math.abs(x) / 1.55, 1), a = (x < 0 ? -1 : 1) * (1.0 - .72 * u), c = Math.cos(a), s = Math.sin(a), Y = y * c - z * s, Z = y * s + z * c, chord = .1 + .2 * Math.sin(Math.min(1, u * 1.04) * PI * .82), thick = .15 * (1 - u) + .022;
      return Math.max((Math.hypot(Y / chord, Z / thick) - 1) * thick, Math.abs(x) - 1.55) * .8;
    };
    var hub = S.drum(2, [0, 0, 0], .28, .16, .04), holes = []; for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; holes.push(S.drum(2, [Math.cos(a) * .17, Math.sin(a) * .17, 0], .04, .4, .01)); }
    var all = S.cut(S.melt(.08, wood, hub), S.join.apply(0, holes), S.drum(2, [0, 0, 0], .07, .4, .01));
    var bolts = []; for (i = 0; i < 6; i++) { a = i / 6 * TAU; bolts.push(S.drum(2, [Math.cos(a) * .17, Math.sin(a) * .17, .16], .055, .025, .01)); }
    return HD.model({ cell: .0135, size: 3.4, parts: [
      { sdf: all, box: [-1.6, -.36, -.3, 1.6, .36, .3], mat: 'wood', colour: '#b5803f', look: { wood: .28, rough: .32 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var k = 0; k < 9; k++) P.line([[X(-1.56, b), Y(-.3 + k * .075)], [X(1.56, b), Y(-.3 + k * .075 + (P.r() - .5) * .05)]], 'rgba(84,48,20,.4)', 4, 112); [-1, 1].forEach(function (s) { P.fill([[X(s * 1.38, b), Y(.45)], [X(s * 1.56, b), Y(.45)], [X(s * 1.56, b), Y(-.45)], [X(s * 1.38, b), Y(-.45)]], '#e2d9bc', 138); }); }); } },
      { sdf: S.join.apply(0, bolts), box: [-.24, -.24, .12, .24, .24, .2], mat: 'iron', colour: '#57514d', cell: .007 }
    ], spots: [
      [[.9, .02, .12], [0, 0, 1], 'What does this long blade do when it spins?', 'It pushes the air back, and that pushes the machine forward.'],
      [[0, 0, .2], [0, 0, 1], 'What goes on in the middle?', 'It was fixed here and turned by a chain from the engine.'],
      [[-1.46, -.02, .08], [0, 0, 1], 'What is it made of?', 'Wood, carefully carved into a curved shape.'],
      [[-.7, 0, .17], [0, .2, 1], 'How many of these did the Wright brothers’ machine have?', 'Two, spinning opposite ways, behind the wings.']
    ] });
  }
  function watch() {
    var body = S.cut(S.drum(2, [0, -.15, 0], 1.0, .24, .09), S.drum(2, [0, -.15, .26], .86, .09, .02)), crown = S.join(S.drum(1, [0, .95, 0], .1, .11, .02), S.drum(1, [0, 1.09, 0], .16, .09, .03), S.torus(2, [0, 1.33, 0], .19, .04), S.rod([.52, .66, 0], [.66, .82, 0], .075));
    var hand = S.join(S.rod([0, -.15, .24], [.42, .34, .24], .024, .008), S.rod([0, -.15, .24], [-.13, -.3, .24], .03), S.ball([0, -.15, .24], .07));
    return HD.model({ cell: .014, size: 3, parts: [
      { sdf: S.join(body, crown), box: [-1.03, -1.18, -.26, 1.03, 1.55, .26], mat: 'steel', colour: '#b9b6ac' },
      { sdf: S.drum(2, [0, -.15, .17], .87, .02, .008), box: [-.89, -1.04, .13, .89, .74, .21], mat: 'paper', colour: '#f2eee0', cell: .012, look: { rough: .25 }, paint: function (P, X, Y, U) {
        for (var i = 0; i < 60; i++) { var a = i / 60 * TAU, big = i % 5 === 0; P.line([[X(Math.sin(a) * .82), Y(-.15 + Math.cos(a) * .82)], [X(Math.sin(a) * (big ? .7 : .76)), Y(-.15 + Math.cos(a) * (big ? .7 : .76))]], '#231c16', big ? 9 : 4); }
        for (i = 5; i <= 60; i += 5) { a = i / 60 * TAU; I.text(P.col, String(i), X(Math.sin(a) * .58), Y(-.15 + Math.cos(a) * .58), 54, { font: 'bold' }); }
        P.col.strokeStyle = '#231c16'; P.col.lineWidth = 4; P.col.beginPath(); P.col.arc(X(0), Y(-.47), .17 * U, 0, TAU); P.col.stroke(); I.text(P.col, 'SECONDS', X(0), Y(.13), 34, {});
      } },
      { sdf: hand, box: [-.16, -.36, .18, .46, .38, .32], mat: 'iron', colour: '#7a1c14', cell: .006, wear: 0 }
    ], spots: [
      [[.3, .19, .27], [0, 0, 1], 'What does this pointer count?', 'Seconds. You can count along with it: one, two, three.'],
      [[0, 1.12, .16], [0, .3, 1], 'What happens if you press the top?', 'The stopwatch starts. Press again and it stops.'],
      [[-.4, -.7, .22], [0, 0, 1], 'How long was the very first flight?', 'Only twelve seconds! Try counting them.'],
      [[.66, .83, .08], [.5, .5, .7], 'Why did the brothers time their flights?', 'So they could tell if each try went further and longer.']
    ] });
  }
  function telegram() {
    return HD.sheet({ w: 2, h: 1.5, paper: '#e8d9a6', folds: [['v', .5]], curl: .07, seed: 12,
      front: function (g, w, h) {
        g.strokeStyle = '#5a4630'; g.lineWidth = 6; g.strokeRect(36, 30, w - 72, h - 60);
        I.text(g, 'TELEGRAM', w / 2, h * .13, 84, { font: 'bold' });
        g.fillStyle = '#5a4630'; g.fillRect(70, h * .2, w - 140, 4);
        ['KITTY HAWK   DEC 17', 'SUCCESS FOUR FLIGHTS', 'THURSDAY MORNING', 'LONGEST 57 SECONDS', 'HOME CHRISTMAS', 'ORVILLE WRIGHT'].forEach(function (t, i) { I.text(g, t, w / 2, h * (.29 + i * .11), i === 0 ? 46 : 62, { family: '"Courier New", Courier, monospace', font: 'bold', colour: '#221a14', max: w * .86 }); });
      },
      back: function (g, w, h) { I.text(g, 'To Bishop M. Wright', w / 2, h * .42, 64, { hand: true }); I.text(g, 'Dayton, Ohio', w / 2, h * .54, 64, { hand: true }); },
      spots: [
        [1, .5, .13, 'What is a telegram?', 'A very quick message. It was sent along a wire as taps, then typed out.'],
        [1, .82, .4, 'What good news does it tell?', 'That their flying machine flew! Four times in one morning.'],
        [1, .18, .73, 'Why are there so few words?', 'People paid for each word, so they kept messages short.'],
        [-1, .5, .48, 'Who was it sent to?', 'Their father, at home in America.']
      ] });
  }
  HD.door({ slug: 'flight', title: 'Old things from the first flights', door: 'Up, up and away', note: 'The telegram gives a shortened form of the message Orville Wright sent on 17 December 1903.',
    objects: [{ id: 'propeller', name: 'A wooden propeller', yaw: -.3, pitch: .2, make: propeller }, { id: 'watch', name: 'A stopwatch', yaw: -.25, pitch: .1, make: watch }, { id: 'telegram', name: 'A message home', yaw: -.15, pitch: .08, make: telegram }] });
})();
