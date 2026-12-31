/* Toys of the 1950s and 60s: a clockwork car, a bouncing hopper and a teddy. Facts: research/facts/toys.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function car() {
    var low = S.box([0, -.12, 0], [1.3, .27, .58], .2), roof = S.ball([-.18, .08, 0], .55, [1.35, .95, .92]), nose = S.ball([.82, -.06, 0], .34, [1.4, .9, 1.4]);
    var arch = []; [[-.8, .58], [.8, .58], [-.8, -.58], [.8, -.58]].forEach(function (p) { arch.push(S.drum(2, [p[0], -.36, p[1]], .36, .22, .02)); });
    var body = S.cut(S.melt(.12, low, roof, nose), S.join.apply(0, arch));
    var tyres = [], hubs = []; [[-.8, .55], [.8, .55], [-.8, -.55], [.8, -.55]].forEach(function (p) { tyres.push(S.drum(2, [p[0], -.4, p[1]], .29, .11, .07)); hubs.push(S.drum(2, [p[0], -.4, p[1] + Math.sign(p[1]) * .11], .14, .035, .02)); });
    var key = S.join(S.rod([-.35, .5, 0], [-.35, .84, 0], .045), S.torus(2, [-.51, .96, 0], .14, .045), S.torus(2, [-.19, .96, 0], .14, .045));
    var bumpers = S.join(S.rod([1.36, -.24, -.45], [1.36, -.24, .45], .055), S.rod([-1.36, -.24, -.45], [-1.36, -.24, .45], .055), S.ball([1.27, -.03, .34], .09), S.ball([1.27, -.03, -.34], .09));
    return HD.model({ cell: .0165, size: 3.2, parts: [
      { sdf: body, box: [-1.32, -.42, -.62, 1.34, .62, .62], mat: 'paint', colour: '#c8261c', look: { rough: .16 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) {
        function pane(pts) { P.fill(pts.map(function (q) { return [X(q[0], b), Y(q[1])]; }), '#bcd6e4', 140, 220); P.line(pts.concat([pts[0]]).map(function (q) { return [X(q[0], b), Y(q[1])]; }), '#e8e4da', 9, 170); }
        pane([[-.66, .12], [-.56, .4], [-.24, .46], [-.24, .12]]); pane([[-.15, .12], [-.15, .46], [.2, .39], [.38, .12]]);
        P.line([[X(-.2, b), Y(.08)], [X(-.2, b), Y(-.34)]], 'rgba(60,8,6,.6)', 5, 90); P.line([[X(-1.2, b), Y(-.04)], [X(1.2, b), Y(-.04)]], '#f0c84a', 13, 150);
        for (var i = 0; i < 24; i++) P.blob(X((P.r() - .5) * 2.6, b), Y(-.3 + P.r() * .15), 8 + P.r() * 16, 5 + P.r() * 10, '150,140,134', .9);
      }); } },
      { sdf: S.join.apply(0, tyres), box: [-1.12, -.72, -.68, 1.12, -.08, .68], mat: 'paint', colour: '#1b1a1a', look: { rough: .6 } },
      { sdf: S.join(S.join.apply(0, hubs), bumpers, key), box: [-1.45, -.56, -.72, 1.45, 1.14, .72], mat: 'steel', colour: '#c6c4bc', cell: .012 }
    ], spots: [
      [[-.19, 1.08, .05], [0, .2, 1], 'What is this key for?', 'Turn it to wind up a spring. Let go, and the car drives.'],
      [[.8, -.4, .72], [0, 0, 1], 'What do the wheels do?', 'They roll, so the toy can zoom along the floor.'],
      [[.55, -.04, .6], [0, .1, 1], 'What is this toy made of?', 'Thin painted metal, called tin.'],
      [[-.95, -.12, .58], [-.2, 0, 1], 'Why has some paint rubbed off?', 'Because someone played with it lots and lots.']
    ] });
  }
  function hopper() {
    var ball = S.ball([0, -.15, 0], .9), horn = function (s) { return S.join(S.path([[s * .34, .6, .1], [s * .5, .95, .12], [s * .58, 1.18, .12]], .12), S.ball([s * .6, 1.24, .12], .17)); };
    return HD.model({ cell: .0185, size: 2.6, parts: [
      { sdf: S.melt(.1, ball, horn(1), horn(-1)), box: [-.95, -1.1, -.95, .95, 1.45, .95], mat: 'paint', colour: '#e8701c', look: { rough: .3, noiseBump: .08 }, paint: function (P, X, Y) {
        var ink = '#2a120a';
        [-.27, .27].forEach(function (x) { P.col.fillStyle = '#fbf3e4'; P.col.beginPath(); P.col.ellipse(X(x), Y(.08), 60, 76, 0, 0, TAU); P.col.fill(); P.col.fillStyle = ink; P.col.beginPath(); P.col.arc(X(x * .9), Y(.05), 32, 0, TAU); P.col.fill(); P.line([[X(x - .13), Y(.32)], [X(x), Y(.37)], [X(x + .13), Y(.32)]], ink, 16); });
        P.line([[X(-.45), Y(-.3)], [X(-.3), Y(-.45)], [X(0), Y(-.52)], [X(.3), Y(-.45)], [X(.45), Y(-.3)]], ink, 24, 100); P.blob(X(0), Y(-.17), 46, 36, '150,50,10', .9); P.blob(X(-.52), Y(-.22), 66, 50, '214,40,20', .6); P.blob(X(.52), Y(-.22), 66, 50, '214,40,20', .6);
        P.blob(X(0, true), Y(-.2), 40, 40, '90,40,10', 1);
      } }
    ], spots: [
      [[-.58, 1.24, .28], [-.2, .2, 1], 'What are these two handles for?', 'You hold on tight while you bounce.'],
      [[.3, .05, .86], [.3, 0, 1], 'What can you see on the front?', 'A funny face!'],
      [[0, -.95, .42], [0, -.5, .85], 'What is inside it?', 'Air. That is what makes it so bouncy.'],
      [[0, -.62, .77], [0, -.3, 1], 'When did children first have these?', 'At the end of the 1960s. Your grandparents’ time!']
    ] });
  }
  function teddy() {
    var head = S.ball([0, .55, 0], .48, [1.08, .96, .96]), muzzle = S.ball([0, .42, .42], .23, [1.1, .85, 1]), body = S.ball([0, -.33, 0], .55, [1, 1.12, .86]);
    var ears = S.join(S.cut(S.ball([-.41, .97, 0], .2, [1, 1, .65]), S.ball([-.41, .97, .15], .11)), S.cut(S.ball([.41, .97, 0], .2, [1, 1, .65]), S.ball([.41, .97, .15], .11)));
    var limbs = S.join(S.rod([-.4, -.05, .06], [-.82, -.42, .24], .2, .16), S.rod([.4, -.05, .06], [.82, -.42, .24], .2, .16), S.rod([-.28, -.72, .05], [-.52, -.98, .5], .24, .2), S.rod([.28, -.72, .05], [.52, -.98, .5], .24, .2));
    var fur = S.melt(.08, head, muzzle, body, ears, limbs);
    var bow = S.join(S.ball([-.17, .08, .45], .14, [1.35, .8, .55]), S.ball([.17, .08, .45], .14, [1.35, .8, .55]), S.ball([0, .08, .49], .075));
    return HD.model({ cell: .0165, size: 2.8, parts: [
      { sdf: function (x, y, z) { return fur(x, y, z) + M.noise(x * 26, y * 26, z * 26) * .014; }, box: [-1.05, -1.3, -.6, 1.05, 1.22, .78], mat: 'cloth', colour: '#b3803f', look: { noiseBump: .8, grain: 60, mottle: .24 }, paint: function (P, X, Y) {
        [0, 1].forEach(function (b) { for (var i = 0; i < 900; i++) { var x = (P.r() - .5) * 2, y = (P.r() - .5) * 2.4; P.line([[X(x, b), Y(y)], [X(x + (P.r() - .5) * .05, b), Y(y - .045)]], P.r() < .5 ? 'rgba(96,60,22,.5)' : 'rgba(228,184,116,.55)', 3); } });
        P.blob(X(0), Y(.4), 112, 90, '226,192,136', 1); P.blob(X(-.54), Y(-.98), 74, 70, '214,176,120', 1); P.blob(X(.54), Y(-.98), 74, 70, '214,176,120', 1);
        P.line([[X(0), Y(.45)], [X(0), Y(.34)], [X(-.08), Y(.29)]], '#3a2210', 8, 100); P.line([[X(0), Y(.34)], [X(.08), Y(.29)]], '#3a2210', 8, 100);
      } },
      { sdf: S.join(S.ball([-.18, .63, .45], .065), S.ball([.18, .63, .45], .065), S.ball([0, .48, .66], .075, [1.25, .85, .8])), box: [-.27, .39, .36, .27, .72, .74], mat: 'glaze', colour: '#1c120c', cell: .008, wear: 0 },
      { sdf: bow, box: [-.38, -.06, .34, .38, .22, .59], mat: 'cloth', colour: '#2e5ea8', cell: .009 }
    ], spots: [
      [[.41, .98, .1], [.2, .2, 1], 'How many ears can you find?', 'Two round ones, one each side.'],
      [[-.18, .63, .52], [-.1, 0, 1], 'What are its eyes made of?', 'Something hard and shiny, like glass or plastic.'],
      [[0, .08, .57], [0, 0, 1], 'What is around its neck?', 'A ribbon tied in a bow.'],
      [[0, -.45, .48], [0, 0, 1], 'Do children still love teddy bears?', 'Yes! Some toys have stayed the same for a very long time.']
    ] });
  }
  HD.door({ slug: 'toys', title: 'Old toys', door: 'Toys then and now', note: 'These are our own drawn toys in the style of the time, not copies of particular makes.',
    objects: [{ id: 'car', name: 'A wind-up car', yaw: -.55, pitch: .25, make: car }, { id: 'hopper', name: 'A bouncy hopper', yaw: -.25, pitch: .1, make: hopper }, { id: 'teddy', name: 'A teddy bear', yaw: -.25, pitch: .1, make: teddy }] });
})();
