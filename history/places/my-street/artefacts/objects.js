/* My street: clues to look for outside — an old post box in a wall, a date stone and an old map. Facts: research/facts/my-street.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function wallbox() {
    var face = S.box([0, 0, 0], [.72, 1.08, .18], .06), hood = S.box([0, .64, .2], [.55, .06, .12], .04);
    var front = S.cut(S.join(face, hood, S.box([0, -.3, .17], [.55, .62, .04], .03)), S.box([0, .5, .2], [.42, .055, .12], .02));
    var bricks = S.box([0, 0, -.22], [1.15, 1.35, .14], .03);
    return HD.model({ cell: .0165, size: 3, parts: [
      { sdf: front, box: [-.75, -1.1, -.2, .75, 1.1, .34], mat: 'paint', colour: '#b51d16', look: { rough: .25 }, paint: function (P, X, Y) {
        I.text(P.col, 'POST OFFICE', X(0), Y(.84), 66, { font: 'bold', colour: '#f0d79a' });
        P.text('V R', X(0), Y(-.55), 170, '#e8bc5c', { depth: 200 }); P.text('LETTER BOX', X(0), Y(.3), 52, '#f0d79a', { depth: 180 });
        P.fill([[X(-.3), Y(.14)], [X(.3), Y(.14)], [X(.3), Y(-.24)], [X(-.3), Y(-.24)]], '#ece4d0', 150); I.text(P.col, 'Collections', X(0), Y(.05), 44, { font: 'bold' }); I.text(P.col, '9 and 4', X(0), Y(-.12), 46, {});
        P.line([[X(-.2), Y(-.34)], [X(-.12), Y(-.27)], [X(-.05), Y(-.36)], [X(0), Y(-.25)], [X(.05), Y(-.36)], [X(.12), Y(-.27)], [X(.2), Y(-.34)], [X(-.2), Y(-.34)]], '#e8bc5c', 14, 200);
      } },
      { sdf: bricks, box: [-1.17, -1.37, -.38, 1.17, 1.37, -.06], mat: 'clay', colour: '#9c5438', paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var row = 0; row < 11; row++) { var y = -1.35 + row * .25, off = row % 2 ? .25 : 0; for (var x = -1.15 - off; x < 1.2; x += .5) { P.fill([[X(x, b), Y(y)], [X(x + .48, b), Y(y)], [X(x + .48, b), Y(y + .22)], [X(x, b), Y(y + .22)]], ['#a2563a', '#93492f', '#b06844', '#8a452e'][P.r() * 4 | 0], 128); P.line([[X(x, b), Y(y)], [X(x + .5, b), Y(y)]], '#c9bba2', 11, 92); P.line([[X(x, b), Y(y)], [X(x, b), Y(y + .25)]], '#c9bba2', 11, 92); } } }); } }
    ], spots: [
      [[0, -.55, .24], [0, 0, 1], 'What do the letters V R mean?', 'Victoria Regina: Queen Victoria. This box was put in while she was queen.'],
      [[0, .5, .3], [0, 0, 1], 'What is this opening?', 'The slot where you post your letters.'],
      [[.2, -.08, .24], [0, 0, 1], 'What does the white card tell you?', 'What time the letters are collected.'],
      [[-.95, .6, -.07], [-.2, 0, 1], 'How can you find out the age of a box near you?', 'Go with a grown-up and look for its letters. Different letters mean different kings and queens.']
    ] });
  }
  function stone() {
    var slab = S.box([0, 0, 0], [1.15, .85, .2], .05), sunk = S.box([0, 0, .24], [.92, .62, .08], .05);
    var shape = S.cut(slab, sunk);
    var rough = function (x, y, z) { return shape(x, y, z) + M.noise(x * 6, y * 6, z * 6) * .016 + M.noise(x * 2, y * 2, z * 2) * .02; };
    return HD.model({ cell: .016, size: 2.8, parts: [{ sdf: rough, box: [-1.2, -.9, -.24, 1.2, .9, .24], mat: 'stone', colour: '#c4b291', paint: function (P, X, Y) {
      [0, 1].forEach(function (b) { for (var i = 0; i < 160; i++) P.blob(X((P.r() - .5) * 2.3, b), Y((P.r() - .5) * 1.7), 8 + P.r() * 50, 8 + P.r() * 36, P.r() < .55 ? '96,84,62' : P.r() < .7 ? '104,120,70' : '236,226,200', .15 + P.r() * .3); });
      P.text('1887', X(0), Y(-.06), 232, '#6e5c3c', { depth: 60 }); P.text('ROSE COTTAGES', X(0), Y(.36), 66, '#6e5c3c', { depth: 70 });
      [-.55, 0, .55].forEach(function (x, k) { for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; P.blob(X(x) + Math.cos(a) * 26, Y(-.44) + Math.sin(a) * 26, 22, 22, '110,92,60', .9); P.blob(X(x) + Math.cos(a) * 26, Y(-.44) + Math.sin(a) * 26, 22, 22, '90,128,0', 1, P.dat); } P.blob(X(x), Y(-.44), 14, 14, '230,214,170', 1); });
    } }], spots: [
      [[.2, -.05, .17], [0, 0, 1], 'What does this number tell us?', '1887: most likely the year the houses were built.'],
      [[-.3, .36, .17], [0, 0, 1], 'What do the words say?', 'Rose Cottages. It is the name of the houses.'],
      [[1.02, .72, .2], [.3, .3, 1], 'Where would you look for a stone like this?', 'High up on a house. Detectives look up!'],
      [[-.55, -.44, .17], [0, 0, 1], 'Who was queen in 1887?', 'Victoria. That year she had been queen for fifty years.']
    ] });
  }
  function map() {
    return HD.sheet({ w: 2, h: 1.6, paper: '#e8dcb4', folds: [['v', .34], ['v', .67], ['h', .5]], seed: 18,
      front: function (g, w, h) {
        var ink = '#3a2c1c'; g.strokeStyle = ink; g.lineWidth = 4; g.strokeRect(30, 30, w - 60, h - 60);
        function road(p, wide) { g.lineCap = 'round'; g.lineJoin = 'round'; [[wide + 10, ink], [wide, '#f2ead0']].forEach(function (s) { g.lineWidth = s[0]; g.strokeStyle = s[1]; g.beginPath(); p.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0] * w, q[1] * h); }); g.stroke(); }); }
        g.fillStyle = 'rgba(110,140,80,.35)'; g.fillRect(w * .57, h * .56, w * .37, h * .36);
        g.strokeStyle = '#4a7a9a'; g.lineWidth = 36; g.beginPath(); g.moveTo(w * .03, h * .82); g.bezierCurveTo(w * .25, h * .66, w * .35, h * .99, w * .54, h * .9); g.lineTo(w * .6, h * .97); g.stroke();
        road([[.04, .4], [.96, .46]], 46); road([[.36, .05], [.4, .5], [.5, .93]], 34); road([[.4, .22], [.8, .18], [.95, .1]], 22);
        g.fillStyle = '#8a4030'; for (var i = 0; i < 9; i++) g.fillRect(w * (.07 + i * .03), h * .3, w * .022, h * .065); for (i = 0; i < 6; i++) g.fillRect(w * (.08 + i * .042), h * .47, w * .03, h * .05);
        g.fillRect(w * .5, h * .24, w * .1, h * .1); g.fillStyle = ink; g.fillRect(w * .73, h * .27, w * .07, h * .045); g.fillRect(w * .752, h * .24, w * .025, h * .11);
        for (i = 0; i < 16; i++) { g.strokeStyle = '#3f6a34'; g.lineWidth = 4; g.beginPath(); g.arc(w * (.62 + (i % 4) * .085), h * (.62 + (i / 4 | 0) * .08), 15, 0, TAU); g.stroke(); }
        I.text(g, 'HIGH STREET', w * .66, h * .435, 34, { rot: .045, font: 'bold' }); I.text(g, 'Mill Lane', w * .415, h * .66, 34, { rot: 1.35, font: 'italic' }); I.text(g, 'School', w * .55, h * .21, 36, {}); I.text(g, 'Church', w * .766, h * .21, 36, {}); I.text(g, 'Fields', w * .76, h * .93, 40, { font: 'italic' }); I.text(g, 'River', w * .2, h * .9, 36, { font: 'italic', colour: '#2a5a7a' }); I.text(g, 'MAP OF OUR VILLAGE, 1890', w * .2, h * .12, 34, { font: 'bold', max: w * .3 });
      },
      back: function (g, w, h) { I.text(g, 'MAP OF OUR VILLAGE', w / 2, h * .42, 70, { font: 'bold' }); I.text(g, '1890', w / 2, h * .56, 90, {}); },
      spots: [
        [1, .77, .3, 'What might this building be?', 'A church. Its name on the map helps you find it.'],
        [1, .73, .76, 'What was here before any houses?', 'Fields and trees. Compare with a map of today.'],
        [1, .18, .82, 'What is this blue line?', 'A river. Rivers often stay when streets change.'],
        [1, .19, .33, 'What do all these little blocks show?', 'A row of houses, close together.']
      ] });
  }
  HD.door({ slug: 'my-street', title: 'Old clues in a street', door: 'My street', note: 'The box, stone and map are made up, to practise on. Outside, go with a grown-up, stay on the pavement and look without touching.',
    objects: [{ id: 'wallbox', name: 'A post box in a wall', yaw: -.3, pitch: .12, make: wallbox }, { id: 'stone', name: 'A date stone', yaw: -.3, pitch: .12, make: stone }, { id: 'map', name: 'An old map', yaw: -.15, pitch: .12, make: map }] });
})();
