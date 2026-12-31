/* The Gunpowder Plot: a lantern, a barrel and the warning letter. Facts: research/facts/gunpowder.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function lantern() {
    var tube = S.cut(S.shell(S.drum(1, [0, -.1, 0], .55, .78, .02), .03), S.box([0, -.05, .55], [.27, .42, .25], .05), S.box([0, .68, 0], [1, .03, 1]), S.box([0, -.88, 0], [1, .04, 1]));
    var holes = []; for (var i = 0; i < 10; i++) { var a = i / 10 * TAU; holes.push(S.ball([Math.cos(a) * .3, .96, Math.sin(a) * .3], .07)); }
    var top = S.cut(S.join(S.drum(1, [0, .92, 0], .56, .24, .02, .12), S.ball([0, 1.19, 0], .1), S.torus(2, [0, 1.42, 0], .19, .035)), S.join.apply(0, holes));
    var base = S.join(S.drum(1, [0, -.92, 0], .61, .06, .02), S.drum(1, [0, -.83, 0], .57, .03, .01));
    var frame = S.join(S.path([[-.29, .39, .5], [.29, .39, .5], [.29, -.49, .5], [-.29, -.49, .5], [-.29, .39, .5]], .032), S.drum(1, [0, .64, 0], .575, .035, .01), S.path([[.55, .4, 0], [.82, .3, 0], [.82, -.35, 0], [.55, -.45, 0]], .045));
    var candle = S.drum(1, [0, -.6, 0], .16, .27, .03), flame = S.melt(.06, S.ball([0, -.2, 0], .075), S.rod([0, -.2, 0], [0, -.04, 0], .05, .006));
    var rust = function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 90; i++) P.blob(X((P.r() - .5) * 1.3, b), Y((P.r() - .45) * 2.3), 10 + P.r() * 50, 10 + P.r() * 60, P.r() < .55 ? '112,66,40' : '22,18,18', .25 + P.r() * .4); }); };
    return HD.model({ cell: .0135, size: 3, parts: [
      { sdf: S.join(tube, top, base, frame), box: [-.66, -1.02, -.66, .9, 1.65, .66], mat: 'iron', colour: '#4b4542', paint: rust },
      { sdf: candle, box: [-.2, -.9, -.2, .2, -.3, .2], mat: 'wax', colour: '#e8ddb8', cell: .01 },
      { sdf: flame, box: [-.12, -.32, -.12, .12, .05, .12], mat: 'wax', colour: '#ffc04a', cell: .008, wear: 0 }
    ], spots: [
      [[0, -.3, .2], [0, 0, 1], 'What went inside here?', 'A candle. It was the only light: there was no electricity.'],
      [[0, .98, .4], [0, .7, .7], 'Why are there holes at the top?', 'To let the smoke and heat out, so the candle keeps burning.'],
      [[.2, 1.45, .03], [0, .2, 1], 'What is this ring for?', 'For carrying it, or hanging it up on a hook.'],
      [[-.45, -.5, .33], [-.8, 0, .6], 'Who carried a lantern on a dark night in 1605?', 'Guy Fawkes did. He was caught with one, near the barrels.']
    ] });
  }
  function barrel() {
    return HD.pot({ profile: [[0, -1.0], [.56, -1.0], [.6, -1.03], [.66, -.98], [.76, -.6], [.82, -.2], [.83, 0], [.82, .2], [.76, .6], [.66, .98], [.6, 1.03], [.56, .96], [.3, .95], [0, .95]], wobble: .004, mat: 'wood', look: { wood: 0, mottle: .2 }, base: '#95602f', seed: 9,
      paint: function (P) {
        var i, x, W = P.W;
        for (i = 0; i < 20; i++) { x = i / 20 * W; P.fill([[x, 0], [x + W / 20, 0], [x + W / 20, P.H], [x, P.H]], 'rgba(' + (P.r() < .5 ? '60,34,14' : '196,146,88') + ',' + (.08 + P.r() * .2) + ')'); P.line([[x, 0], [x, P.H]], '#3f2410', 7, 70); }
        for (i = 0; i < 900; i++) { x = P.r() * W; var y = P.r() * P.H, pts = [[x, y]]; for (var k = 1; k < 4; k++) pts.push([x + (P.r() - .5) * 5, y + k * (8 + P.r() * 22)]); P.line(pts, 'rgba(58,32,12,' + (.2 + P.r() * .35) + ')', 1.5 + P.r() * 2, 116); }
        [[.72, .86], [.3, .43], [-.43, -.3], [-.86, -.72]].forEach(function (b) { P.band(b[0], b[1], '#4a3c30', 190, 170); P.ring(b[0], '#241a12', 6, 80); P.ring(b[1], '#241a12', 6, 80); for (i = 0; i < 160; i++) P.blob(P.r() * W, P.y(b[0] + P.r() * (b[1] - b[0])), 5 + P.r() * 22, 4 + P.r() * 10, P.r() < .6 ? '140,84,44' : '150,140,128', .5); });
        P.col.fillStyle = '#1d120a'; P.col.beginPath(); P.col.ellipse(P.x(0), P.y(.02), 34 * P.squash(.02), 34, 0, 0, TAU); P.col.fill(); P.dat.fillStyle = 'rgb(70,128,0)'; P.dat.beginPath(); P.dat.ellipse(P.x(0), P.y(.02), 34 * P.squash(.02), 34, 0, 0, TAU); P.dat.fill();
        // inside the top: the boards of the lid
        for (i = 0; i < 24; i++) P.line([[i / 24 * W, P.inside(.95)], [i / 24 * W, P.H]], 'rgba(50,28,12,.5)', 4, 90);
      }, wear: .7,
      spots: [
        [0, .02, 'What is this round hole?', 'A bung hole. A wooden plug went in it to stop things spilling out.'],
        [-.5, .36, 'What are these dark rings?', 'Hoops. They squeeze the pieces of wood tightly together.'],
        [.55, -.6, 'What was hidden in barrels like this?', 'Gunpowder, in a cellar under Parliament. The plan was stopped in time.'],
        [.6, .62, 'How many barrels were hidden?', 'Thirty-six! They were covered up with firewood and coal.']
      ] });
  }
  function note() {
    return HD.sheet({ w: 1.5, h: 2, paper: '#e3cfa2', folds: [['h', .34], ['h', .67]], seed: 6,
      front: function (g, w, h) {
        var ink = '#3a2616';
        I.text(g, 'My lord,', w * .2, h * .09, 66, { hand: true, colour: ink });
        ['I would advise you', 'to stay away from', 'this Parliament.'].forEach(function (t, i) { I.text(g, t, w / 2, h * (.17 + i * .065), 74, { hand: true, colour: ink, max: w * .84 }); });
        I.scrawl(g, w * .1, h * .4, w * .8, 30, 4, 3); I.scrawl(g, w * .1, h * .72, w * .8, 30, 3, 9);
        I.text(g, 'burn this letter', w * .55, h * .63, 62, { hand: true, colour: ink });
      },
      back: function (g, w, h) { I.text(g, 'To the right honourable', w / 2, h * .45, 56, { hand: true }); I.text(g, 'the lord Monteagle', w / 2, h * .53, 56, { hand: true }); g.fillStyle = '#8c2418'; g.beginPath(); g.arc(w / 2, h * .66, 62, 0, TAU); g.fill(); g.fillStyle = '#6a1810'; g.beginPath(); g.arc(w / 2, h * .66, 40, 0, TAU); g.fill(); },
      spots: [
        [1, .82, .22, 'What does the letter warn about?', 'It tells a lord to stay away from Parliament, because something bad was coming.'],
        [1, .55, .63, 'What does it ask him to do?', 'To burn it! But he showed it to the King’s men instead.'],
        [1, .8, .9, 'Whose name is at the bottom?', 'Nobody’s. We still do not know who wrote it.'],
        [-1, .5, .66, 'What is this red blob?', 'Wax. It was melted to stick a folded letter shut.']
      ] });
  }
  HD.door({ slug: 'gunpowder', title: 'Old things from the night of the plot', door: 'Remember, remember', note: 'The letter gives the sense of the Monteagle warning in a few modern words; the real one is longer and is kept at The National Archives.',
    objects: [{ id: 'lantern', name: 'A dark night’s lantern', yaw: -.3, pitch: .18, make: lantern }, { id: 'barrel', name: 'A wooden barrel', yaw: -.15, pitch: .2, make: barrel }, { id: 'letter', name: 'A secret letter', yaw: -.2, pitch: .05, make: note }] });
})();
