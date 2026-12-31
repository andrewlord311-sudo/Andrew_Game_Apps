/* Phones, telly and post: a dial telephone, a 1950s television and a red post box. Facts: research/facts/phones.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function phone() {
    var body = S.melt(.09, S.box([0, -.48, 0], [.92, .24, .62], .1), S.box([0, -.14, -.08], [.66, .3, .44], .14));
    var rests = S.join(S.box([-.5, .22, -.1], [.09, .15, .2], .05), S.box([.5, .22, -.1], [.09, .15, .2], .05));
    var handset = S.melt(.12, S.path([[-.72, .44, -.1], [-.46, .62, -.1], [0, .68, -.1], [.46, .62, -.1], [.72, .44, -.1]], .12), S.drum(1, [-.77, .37, -.1], .23, .11, .06), S.drum(1, [.77, .37, -.1], .23, .11, .06));
    var holes = []; for (var i = 0; i < 10; i++) { var a = -.5 + i * .52; holes.push(S.drum(2, [Math.cos(a) * .27, -.24 + Math.sin(a) * .27, .55], .058, .2, .01)); }
    var dial = S.cut(S.drum(2, [0, -.24, .47], .37, .09, .025), S.join.apply(0, holes));
    var cord = []; for (i = 0; i <= 110; i++) { var t = i / 110, th = t * TAU * 11; cord.push([-.92 - .32 * Math.sin(t * PI) + Math.cos(th) * .07, .3 - t * 1.0 + Math.sin(th) * .07, -.1 + Math.sin(th) * .03]); }
    return HD.model({ cell: .015, size: 3.2, parts: [
      { sdf: S.join(body, rests), box: [-.96, -.74, -.66, .96, .4, .66], mat: 'paint', colour: '#1d1c1f', look: { rough: .16 } },
      { sdf: handset, box: [-1.03, .2, -.36, 1.03, .84, .16], mat: 'paint', colour: '#232226', look: { rough: .16 } },
      { sdf: S.drum(2, [0, -.24, .41], .37, .02, .008), box: [-.39, -.63, .37, .39, .15, .45], mat: 'paper', colour: '#eee7d2', cell: .009, paint: function (P, X, Y) { for (var i = 0; i < 10; i++) { var a = -.5 + i * .52; I.text(P.col, String((10 - i) % 10), X(Math.cos(a) * .27), Y(-.24 + Math.sin(a) * .27), 40, { font: 'bold' }); } } },
      { sdf: dial, box: [-.39, -.63, .37, .39, .15, .58], mat: 'steel', colour: '#8f8d88', cell: .0095 },
      { sdf: S.drum(2, [0, -.24, .57], .12, .025, .01), box: [-.14, -.38, .53, .14, -.1, .61], mat: 'paper', colour: '#e8e0c8', cell: .007, paint: function (P, X, Y) { I.text(P.col, '2413', X(0), Y(-.24), 24, { font: 'bold' }); } },
      { sdf: S.path(cord, .026), box: [-1.38, -.78, -.22, -.82, .4, .02], mat: 'cloth', colour: '#2a2326', cell: .008 }
    ], spots: [
      [[.25, -.04, .57], [0, 0, 1], 'How did you choose a number?', 'Put a finger in a hole, turn the dial round, and let it spin back.'],
      [[0, .8, -.08], [0, .5, .9], 'What is this part on top?', 'The handset. One end goes by your ear and the other by your mouth.'],
      [[-1.2, -.2, -.08], [-.5, 0, 1], 'Why does it have a curly wire?', 'The phone had to be joined by a wire. You could not take it for a walk!'],
      [[.6, -.45, .63], [.2, .1, 1], 'Did every home have one?', 'No. Many families used a red phone box in the street.']
    ] });
  }
  function telly() {
    var cab = S.cut(S.box([0, .05, 0], [1.2, .82, .46], .1), S.box([-.24, .1, .5], [.8, .62, .09], .14));
    var legs = []; [[-.9, .26], [.9, .26], [-.9, -.26], [.9, -.26]].forEach(function (p) { legs.push(S.rod([p[0], -.74, p[1]], [p[0] * 1.1, -1.3, p[1] * 1.2], .085, .045)); });
    var knobs = S.join(S.drum(2, [.86, .36, .48], .13, .07, .03), S.drum(2, [.86, -.02, .48], .13, .07, .03));
    var cloth = S.box([.87, -.45, .45], [.2, .22, .035], .02);
    return HD.model({ cell: .017, size: 3.2, parts: [
      { sdf: S.join(cab, S.join.apply(0, legs)), box: [-1.25, -1.36, -.5, 1.25, .9, .5], mat: 'wood', colour: '#7a4522', look: { wood: .3, rough: .24 } },
      { sdf: S.box([-.24, .1, .39], [.78, .6, .04], .12), box: [-1.06, -.54, .32, .58, .74, .47], mat: 'glaze', colour: '#9a9d9c', cell: .012, wear: 0, paint: function (P, X, Y) {
        var g = P.col, x0 = X(-1.02), y0 = Y(.7), x1 = X(.54), y1 = Y(-.5), gr = g.createRadialGradient(X(-.24), Y(.1), 40, X(-.24), Y(.1), 420); gr.addColorStop(0, '#d6d9d6'); gr.addColorStop(1, '#53585a'); g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
        // the golden coach, in black and white
        g.fillStyle = '#2c2e30'; g.fillRect(x0, Y(-.28), x1 - x0, 6);
        g.beginPath(); g.ellipse(X(-.08), Y(.06), 92, 68, 0, 0, TAU); g.fill(); g.fillStyle = '#c9ccca'; g.beginPath(); g.ellipse(X(-.08), Y(.09), 40, 34, 0, 0, TAU); g.fill(); g.fillStyle = '#2c2e30'; g.fillRect(X(-.12), Y(.4), 26, 34);
        g.strokeStyle = '#2c2e30'; g.lineWidth = 9; [[-.3, .11], [.16, .14]].forEach(function (w) { g.beginPath(); g.arc(X(w[0]), Y(-.16), w[1] / 3.2 * 1024, 0, TAU); g.stroke(); });
        [-.82, -.58].forEach(function (hx) { g.beginPath(); g.ellipse(X(hx), Y(-.06), 40, 24, 0, 0, TAU); g.fill(); g.fillRect(X(hx + .08), Y(.14), 16, 50); g.beginPath(); g.ellipse(X(hx + .13), Y(.14), 24, 13, .4, 0, TAU); g.fill(); [-.08, -.02, .03, .08].forEach(function (d) { g.fillRect(X(hx + d), Y(-.1), 8, 56); }); });
        for (var i = 0; i < 40; i++) { g.fillStyle = 'rgba(30,32,34,.8)'; g.beginPath(); g.arc(X(-.98 + i * .039), Y(-.4 - .025 * (i % 3)), 14, 0, TAU); g.fill(); }
        for (i = 0; i < 150; i++) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x0, Y(.7) + i * 2.7 + 40, x1 - x0, 1.2); }
      }, look: { rough: .12, speck: 0, noiseBump: 0, mottle: .03 } },
      { sdf: knobs, box: [.7, -.18, .4, 1.02, .52, .58], mat: 'paint', colour: '#e3d3ac', cell: .009 },
      { sdf: cloth, box: [.64, -.7, .4, 1.1, -.2, .52], mat: 'cloth', colour: '#b9a67c', cell: .009, look: { noiseBump: .7, grain: 70 } }
    ], spots: [
      [[-.24, .1, .44], [0, 0, 1], 'What colours is the picture?', 'Only black, white and grey.'],
      [[-.08, .38, .44], [0, 0, 1], 'What big event did many people watch in 1953?', 'The Queen being crowned. Some crowded round a neighbour’s set.'],
      [[.86, .36, .57], [.2, 0, 1], 'How did you turn it up?', 'You got up and turned a knob.'],
      [[-.9, -1.05, .3], [-.3, 0, 1], 'Why does it have legs?', 'It was a piece of furniture that stood in the living room.']
    ] });
  }
  function box() {
    return HD.pot({ profile: [[0, -1.3], [.6, -1.3], [.62, -1.05], [.55, -1.0], [.54, .72], [.66, .76], [.68, .88], [.6, .94], [.44, 1.08], [.22, 1.17], [0, 1.2]], wobble: 0, mat: 'paint', base: '#b51c18', look: { rough: .25 }, seed: 40,
      paint: function (P) {
        P.band(-1.3, -1.02, '#181616', 150);
        var sx = P.squash(.5), x = P.x(0); [[134 * sx, .42, .56, '#140606', 60], [152 * sx, .57, .61, '#8e1310', 190]].forEach(function (s) { P.fill([[x - s[0], P.y(s[1])], [x + s[0], P.y(s[1])], [x + s[0], P.y(s[2])], [x - s[0], P.y(s[2])]], s[3], s[4]); });
        P.fill([[x - 90 * sx, P.y(-.14)], [x + 90 * sx, P.y(-.14)], [x + 90 * sx, P.y(.28)], [x - 90 * sx, P.y(.28)]], '#eee8d8', 158);
        P.word('COLLECTIONS', 0, .2, 30, '#181616'); P.word('MON to FRI  9.30', 0, .08, 24, '#181616'); P.word('SATURDAY  12', 0, -.03, 24, '#181616');
        P.word('POST OFFICE', 0, .69, 38, '#d9b25a', { depth: 150 }); P.word('E  I I  R', 0, -.48, 104, '#e0b45c', { depth: 190 });
        P.line([[x - 120 * sx, P.y(-1.0)], [x - 120 * sx, P.y(.34)], [x + 120 * sx, P.y(.34)], [x + 120 * sx, P.y(-1.0)]], '#8a100e', 7, 90);
      }, wear: .25,
      spots: [
        [0, .5, 'What goes in this slot?', 'Letters and cards, to be taken to someone far away.'],
        [0, -.48, 'What do these letters stand for?', 'Elizabeth the Second, the Queen who was crowned in 1953.'],
        [.2, .02, 'What does the white card tell you?', 'When the postman will come to empty the box.'],
        [-.55, .84, 'Are red post boxes still used today?', 'Yes! See if you can spot one near you, and look for its letters.']
      ] });
  }
  HD.door({ slug: 'phones', title: 'Old things for keeping in touch', door: 'Before mobile phones', note: 'The telephone, television and post box are simple drawings of 1950s kinds. The telephone number is made up.',
    objects: [{ id: 'phone', name: 'A telephone', yaw: -.3, pitch: .28, make: phone }, { id: 'telly', name: 'A television', yaw: -.35, pitch: .15, make: telly }, { id: 'postbox', name: 'A post box', yaw: -.15, pitch: .15, make: box }] });
})();
