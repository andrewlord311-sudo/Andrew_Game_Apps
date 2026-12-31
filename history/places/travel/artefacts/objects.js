/* Travel: a steam engine, a bus ticket and a fireman's shovel. Facts: research/facts/travel.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function engine() {
    var boiler = S.drum(0, [.25, .2, 0], .36, .85, .03), smokebox = S.drum(0, [1.18, .2, 0], .39, .12, .03), door = S.drum(0, [1.32, .2, 0], .27, .04, .03);
    var chimney = S.join(S.drum(1, [1.05, .66, 0], .11, .14, .02), S.drum(1, [1.05, .82, 0], .15, .045, .02)), dome = S.join(S.drum(1, [.35, .55, 0], .15, .08, .05), S.ball([.35, .62, 0], .14));
    var cab = S.cut(S.join(S.box([-.95, .26, 0], [.36, .5, .46], .04), S.box([-.98, .8, 0], [.46, .055, .52], .04)), S.box([-.93, .52, 0], [.2, .17, .7], .03), S.box([-1.3, .1, 0], [.2, .55, .34], .02));
    var base = S.box([0, -.22, 0], [1.42, .07, .46], .02), buffers = S.join(S.box([1.44, -.22, 0], [.05, .1, .46], .02), S.drum(0, [1.56, -.22, .3], .08, .08, .02), S.drum(0, [1.56, -.22, -.3], .08, .08, .02));
    var wheel = function (x, z, r, y) { var f = [S.torus(2, [x, y, z], r - .04, .05), S.drum(2, [x, y, z], .085, .06, .02)]; for (var i = 0; i < 8; i++) { var a = i / 8 * TAU; f.push(S.rod([x, y, z], [x + Math.cos(a) * (r - .05), y + Math.sin(a) * (r - .05), z], .022)); } return S.join.apply(0, f); };
    var wheels = [], rods = []; [1, -1].forEach(function (s) { [-.75, -.05, .65].forEach(function (x) { wheels.push(wheel(x, s * .47, .34, -.5)); }); wheels.push(wheel(1.2, s * .47, .2, -.64)); rods.push(S.rod([-.75, -.6, s * .57], [.65, -.6, s * .57], .045), S.rod([-.05, -.6, s * .58], [.95, -.45, s * .58], .035), S.drum(0, [1.05, -.42, s * .48], .13, .2, .03)); });
    return HD.model({ cell: .0185, size: 3.4, parts: [
      { sdf: S.join(boiler, chimney, dome, cab), box: [-1.48, -.28, -.55, 1.22, .9, .55], mat: 'paint', colour: '#1f4a34', look: { rough: .22 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { [-.35, .12, .6].forEach(function (x) { P.line([[X(x, b), Y(.58)], [X(x, b), Y(-.18)]], '#d9b055', 12, 165); }); P.line([[X(-1.24, b), Y(.3)], [X(-.66, b), Y(.3)], [X(-.66, b), Y(-.12)], [X(-1.24, b), Y(-.12)], [X(-1.24, b), Y(.3)]], '#d9b055', 8, 160); I.text(P.col, '1952', X(-.95, b), Y(.09), 58, { font: 'bold', colour: '#f0d890' }); }); } },
      { sdf: S.join(smokebox, door, base, S.drum(0, [1.37, .2, 0], .045, .04, .01)), box: [-1.46, -.32, -.48, 1.44, .62, .48], mat: 'paint', colour: '#1b1a1c', look: { rough: .3 } },
      { sdf: S.join(buffers, S.join.apply(0, wheels)), box: [-1.12, -.88, -.58, 1.66, -.1, .58], mat: 'paint', colour: '#9e2219', cell: .014 },
      { sdf: S.join.apply(0, rods), box: [-.84, -.68, -.64, 1.28, -.26, .64], mat: 'steel', colour: '#b8b6b0', cell: .014 }
    ], spots: [
      [[1.05, .86, .1], [0, .3, 1], 'What came out of the chimney?', 'Smoke and steam, in big puffs.'],
      [[-.05, -.5, .62], [0, 0, 1], 'What makes these wheels go round?', 'Steam pushes rods backwards and forwards, and the rods turn the wheels.'],
      [[-.95, .42, .47], [0, .1, 1], 'Who worked in here?', 'The driver, and a fireman who shovelled coal into the fire.'],
      [[1.36, .2, .2], [1, 0, .4], 'What did the engine need to make steam?', 'A coal fire to boil lots of water.']
    ] });
  }
  function ticket() {
    return HD.sheet({ w: 1, h: 1.9, paper: '#e8c7a4', curl: .12, ragged: .008, seed: 33,
      front: function (g, w, h) {
        var ink = '#3a1c1c'; I.text(g, 'LONDON', w / 2, h * .08, 130, { font: 'bold', colour: ink }); I.text(g, 'TRANSPORT', w / 2, h * .15, 120, { font: 'bold', colour: ink });
        g.fillStyle = ink; g.fillRect(w * .08, h * .2, w * .84, 8);
        I.text(g, 'ROUTE', w / 2, h * .27, 80, {}); I.text(g, '200', w / 2, h * .4, 260, { font: 'bold', colour: ink });
        g.fillRect(w * .08, h * .52, w * .84, 8);
        I.text(g, 'FARE', w / 2, h * .59, 80, {}); I.text(g, '2d', w / 2, h * .71, 230, { font: 'bold', colour: ink });
        I.text(g, 'No. 04817', w / 2, h * .85, 84, { family: '"Courier New", monospace' }); I.text(g, 'Please keep your ticket', w / 2, h * .93, 62, { font: 'italic' });
        g.fillStyle = '#e8e4d8'; g.beginPath(); g.arc(w * .86, h * .62, 40, 0, TAU); g.fill(); g.strokeStyle = '#7a5a40'; g.lineWidth = 6; g.stroke();
      },
      back: function (g, w, h) { I.scrawl(g, w * .14, h * .3, w * .72, 44, 6, 14); I.text(g, 'LOOK OUT FOR', w / 2, h * .14, 80, { font: 'bold' }); },
      spots: [
        [1, .5, .4, 'What does the big number tell you?', 'Which bus it was: route 200.'],
        [1, .5, .71, 'What does 2d mean?', 'Two old pennies. That was the price of the ride.'],
        [1, .86, .62, 'Why is there a hole?', 'The conductor punched it with a machine, to show it had been used.'],
        [1, .5, .08, 'Who sold you the ticket?', 'The conductor, who walked up and down the bus.']
      ] });
  }
  function shovel() {
    var blade = function (x, y, z) { var half = .5 - .06 * M.smooth(.2, 1.3, x); var lift = .34 * Math.pow(Math.abs(z) / half, 3) + .2 * M.smooth(.7, .15, x); return Math.max(Math.abs(y - lift) - .032, x - 1.35, .15 - x, Math.abs(z) - half) * .6; };
    var shaft = S.rod([-1.15, .42, 0], [.3, .16, 0], .08), socket = S.rod([-.05, .22, 0], [.42, .17, 0], .11, .07);
    var grip = S.join(S.rod([-1.12, .42, 0], [-1.42, .47, .26], .065), S.rod([-1.12, .42, 0], [-1.42, .47, -.26], .065), S.rod([-1.43, .47, -.3], [-1.43, .47, .3], .075));
    var coal = [], r = M.rnd(9); for (var i = 0; i < 9; i++) coal.push(S.ball([.55 + r() * .6, .14 + r() * .12, (r() - .5) * .55], .11 + r() * .09));
    var lumps = S.join.apply(0, coal);
    return HD.model({ cell: .0165, size: 3.2, parts: [
      { sdf: S.join(blade, socket), box: [-.18, .06, -.56, 1.4, .68, .56], mat: 'iron', colour: '#514d4b', axis: 0, look: { rough: .42 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 150; i++) P.blob(X(P.r() * 1.3) + (b ? 1024 : 0), Y((P.r() - .5)), 8 + P.r() * 40, 8 + P.r() * 30, P.r() < .5 ? '120,70,36' : P.r() < .7 ? '190,188,184' : '16,14,14', .25 + P.r() * .4); }); } },
      { sdf: S.join(shaft, grip), box: [-1.52, .3, -.38, .38, .58, .38], mat: 'wood', colour: '#9a6a38' },
      { sdf: function (x, y, z) { return lumps(x, y, z) + M.noise(x * 8, y * 8, z * 8) * .06; }, box: [.38, -.05, -.5, 1.35, .48, .5], mat: 'stone', colour: '#19171a', look: { rough: .28, speck: .2 }, cell: .013 }
    ], spots: [
      [[.8, .34, .05], [0, 1, .2], 'What are these black lumps?', 'Coal. It burned to make the fire very hot.'],
      [[1.22, .06, .42], [.3, .4, 1], 'Why is the blade so wide?', 'To scoop up a lot of coal at once.'],
      [[-1.43, .5, .3], [0, .5, 1], 'What is this end for?', 'For your hand, to hold the shovel firmly.'],
      [[-.45, .29, .08], [0, .4, 1], 'Who used a shovel like this?', 'The fireman on a steam engine. It was hard, hot work.']
    ] });
  }
  HD.door({ slug: 'travel', title: 'Old things for travelling', door: 'All aboard!', note: 'The engine is a small model of the steam-engine kind; the ticket is modelled on a 1950s London bus ticket; the shovel is of the fireman’s kind.',
    objects: [{ id: 'engine', name: 'A model steam engine', yaw: -.6, pitch: .18, make: engine }, { id: 'ticket', name: 'A bus ticket', yaw: -.2, pitch: .08, make: ticket }, { id: 'shovel', name: 'A coal shovel', yaw: -.35, pitch: .5, make: shovel }] });
})();
