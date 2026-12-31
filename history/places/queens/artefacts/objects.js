/* Two queens: an Elizabeth sixpence, a Victoria penny and a quill with its inkwell. Facts: research/facts/queens.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, H = HD.carve, PI = Math.PI, TAU = PI * 2;
  function ruff(sh) {
    sh({ h: .6, r: 22 }, function (g) { g.beginPath(); for (var i = 0; i <= 14; i++) { var t = i / 14, x = 360 + t * 290, y = 700 + Math.sin(t * PI) * -18; g.moveTo(x, y); g.ellipse(x, y + 40, 20, 62, (t - .5) * -.9, 0, TAU); } g.fill(); });
    for (var i = 0; i < 14; i++) (function (t) { sh({ h: .12, r: 5, mode: 'cut' }, function (g) { H.line(g, 8, [[372 + t * 290, 690], [360 + t * 320, 760], [352 + t * 340, 800]]); }); })(i / 14);
    sh({ h: .55, r: 30 }, function (g) { H.poly(g, [[380, 790], [630, 790], [700, 860], [320, 860]]); });
  }
  function sixpence() {
    return HD.struck({ tone: 'silver', round: .8, thick: .08, depth: .07, seed: 4,
      faces: [
        function (R) { H.beads(R, 455, 80); H.ring(R, 500, 500, 318, 10); H.head(R, { flip: true, hair: 'bun', crown: true, size: .72, y: -6, more: ruff }); H.legend(R, 'ELIZABETH D G ANG FR ET HIB REGINA', 386, PI * .62, PI * 2.38, 52); },
        function (R) { H.beads(R, 455, 80); H.ring(R, 500, 500, 318, 10); R.shape([150, 468, 850, 532], { h: .4, r: 14 }, function (g) { g.fillRect(170, 482, 660, 36); }); R.shape([468, 150, 532, 850], { h: .4, r: 14 }, function (g) { g.fillRect(482, 170, 36, 660); }); R.shape([320, 320, 680, 720], { h: .62, r: 22 }, function (g) { H.poly(g, [[340, 340], [660, 340], [656, 540], [500, 700], [344, 540]]); }); R.shape([320, 320, 680, 720], { h: .12, r: 8, mode: 'cut' }, function (g) { g.fillRect(494, 350, 12, 330); g.fillRect(352, 500, 296, 12); }); [[420, 420], [580, 580]].forEach(function (p) { [[-30, 0], [30, -26], [30, 30]].forEach(function (d) { H.dot(R, p[0] + d[0], p[1] + d[1], 24, .85); }); }); [[580, 420], [420, 580]].forEach(function (p) { for (var i = 0; i < 5; i++) H.dot(R, p[0] + Math.cos(i * 1.26) * 30, p[1] + Math.sin(i * 1.26) * 30, 15, .85); }); H.word(R, '1562', 500, 236, 72); H.legend(R, 'POSUI DEUM ADIUTOREM MEUM', 386, PI * .62, PI * 2.38, 52); }
      ],
      spots: [
        [1, 480, 500, 'Who is on this coin?', 'Queen Elizabeth the First. She became queen when she was 25.'],
        [1, 530, 720, 'What is round her neck?', 'A ruff: a big frilly collar. Rich people loved them.'],
        [1, 490, 300, 'What is on top of her head?', 'A crown, to show she is the queen.'],
        [-1, 500, 236, 'What are these numbers?', '1562. That is the year the coin was made, more than 450 years ago.']
      ] });
  }
  function penny() {
    return HD.struck({ tone: 'bronze', round: .08, thick: .12, depth: .08, seed: 23,
      faces: [
        function (R) { H.ring(R, 500, 500, 458, 16, .6); H.beads(R, 428, 110); H.head(R, { flip: true, hair: 'bun', size: .82, x: 6, y: 6, seed: 5, more: function (sh) { sh({ h: .55, r: 26 }, function (g) { H.poly(g, [[392, 744], [620, 752], [690, 842], [330, 850]]); }); } }); H.legend(R, 'VICTORIA D G BRITT REG F D', 372, PI * .72, PI * 2.28, 52); },
        function (R) { H.ring(R, 500, 500, 458, 16, .6); H.beads(R, 428, 110);
          // Britannia sitting with her shield and fork, a lighthouse and a ship
          R.shape([430, 330, 640, 720], { h: .66, r: 40 }, function (g) { H.poly(g, [[500, 400], [560, 410], [590, 520], [640, 700], [470, 704], [440, 560], [470, 500]]); });
          R.shape([470, 280, 590, 420], { h: .7, r: 26 }, function (g) { H.oval(g, 532, 368, 34, 40); }); R.shape([480, 270, 600, 360], { h: .8, r: 12 }, function (g) { H.poly(g, [[496, 346], [500, 308], [540, 290], [590, 312], [560, 330], [556, 352]]); });
          R.shape([520, 500, 700, 720], { h: .84, r: 40 }, function (g) { H.oval(g, 610, 610, 72, 96); }); R.shape([520, 500, 700, 720], { h: .1, r: 6, mode: 'add' }, function (g) { H.line(g, 14, [[610, 530], [610, 690]]); H.line(g, 14, [[552, 610], [668, 610]]); });
          R.shape([340, 250, 470, 730], { h: .78, r: 8 }, function (g) { H.line(g, 16, [[412, 300], [412, 720]]); H.line(g, 13, [[376, 320], [376, 360], [412, 372], [448, 360], [448, 320]]); H.line(g, 26, [[496, 440], [420, 500]]); });
          R.shape([190, 420, 300, 700], { h: .55, r: 14 }, function (g) { H.poly(g, [[236, 470], [268, 470], [284, 690], [218, 690]]); H.oval(g, 252, 462, 22, 16); });
          R.shape([670, 450, 830, 700], { h: .5, r: 10 }, function (g) { H.poly(g, [[690, 648], [806, 648], [784, 682], [710, 682]]); H.poly(g, [[746, 470], [746, 636], [694, 636]]); H.poly(g, [[758, 510], [758, 636], [800, 636]]); });
          R.shape([180, 696, 830, 740], { h: .4, r: 8 }, function (g) { H.line(g, 14, [[190, 718], [330, 706], [500, 722], [660, 706], [820, 718]]); });
          H.word(R, '1863', 500, 806, 66); H.legend(R, 'ONE PENNY', 370, PI * 1.18, PI * 1.82, 74); }
      ],
      spots: [
        [1, 480, 480, 'Which queen is this?', 'Queen Victoria, when she was young. She was queen for almost 64 years.'],
        [1, 640, 540, 'How has she done her hair?', 'In a bun. That is why some people call these coins bun pennies.'],
        [-1, 610, 610, 'Who is sitting on the back?', 'Britannia. She stands for Britain, with a shield and a long fork.'],
        [-1, 500, 806, 'When was this penny made?', 'In 1863. Trains were puffing about, but there were no cars yet.']
      ] });
  }
  function quill() {
    var pot = S.cut(S.melt(.12, S.drum(1, [-.5, -.78, 0], .58, .34, .14, .5), S.drum(1, [-.5, -.36, 0], .2, .12, .04), S.torus(1, [-.5, -.24, 0], .2, .05)), S.drum(1, [-.5, -.3, 0], .13, .5, .02));
    var tip = [-.46, -.5, 0], top = [.75, 1.45, -.05];
    var dx = top[0] - tip[0], dy = top[1] - tip[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    var pts = [], i; for (i = 0; i <= 12; i++) { var t = .32 + i / 12 * .68, w = Math.sin(Math.min(1, (t - .3) / .72) * PI) * .3 + .02; pts.push([tip[0] + dx * t - uy * w, tip[1] + dy * t + ux * w]); }
    for (i = 12; i >= 0; i--) { t = .36 + i / 12 * .64; w = Math.sin(Math.min(1, (t - .34) / .68) * PI) * .2 + .015; pts.push([tip[0] + dx * t + uy * w + (i % 4 === 1 ? -ux * .09 : 0), tip[1] + dy * t - ux * w + (i % 4 === 1 ? -uy * .09 : 0)]); }
    return HD.model({ cell: .0145, size: 3.4, parts: [
      { sdf: pot, box: [-1.12, -1.14, -.62, .12, -.16, .62], mat: 'glaze', colour: '#31436b' },
      { sdf: S.slab(2, pts, -.02, .016, .008), box: [-.4, -.1, -.06, 1.3, 1.6, .02], mat: 'bone', colour: '#e8e2d2', cell: .009, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var k = 0; k < 90; k++) { var t = .33 + P.r() * .66, s = P.r() < .5 ? 1 : -1, x = tip[0] + dx * t, y = tip[1] + dy * t; P.line([[X(x, b), Y(y)], [X(x + ux * .2 - uy * s * .26, b), Y(y + uy * .2 + ux * s * .26)]], 'rgba(120,108,92,.55)', 2.5, 108); } }); } },
      { sdf: S.rod(tip, top, .034, .008), box: [-.52, -.56, -.1, .8, 1.5, .05], mat: 'bone', colour: '#d8c79c', cell: .009 }
    ], spots: [
      [[.55, 1.0, .03], [0, 0, 1], 'What is this soft, light thing?', 'A feather! People cut the end to a point and wrote with it.'],
      [[-.18, -.05, .05], [0, 0, 1], 'What is this stiff middle part?', 'The quill. It is hollow, so it can hold a little drop of ink.'],
      [[-.5, -.72, .56], [0, 0, 1], 'What was kept in this pot?', 'Ink. You dipped the feather in it, wrote a few words, then dipped again.'],
      [[-.5, -.22, .2], [0, 1, .5], 'Who wrote with feather pens?', 'Both queens could. Victoria wrote in her diary that she was woken to be told she was queen.']
    ] });
  }
  HD.door({ slug: 'queens', title: 'Old things from two queens', door: 'Two queens', note: 'The coins follow an Elizabeth I sixpence of 1562 and a Victoria bun penny of 1863, drawn simply.',
    objects: [{ id: 'sixpence', name: 'A silver sixpence', say: 'A silver sixpence. Turn it over. What can you find?', yaw: -.2, pitch: .1, make: sixpence }, { id: 'penny', name: 'A big brown penny', say: 'A big penny. Turn it over. What can you find?', yaw: -.2, pitch: .1, make: penny }, { id: 'quill', name: 'A pen and ink', yaw: -.25, pitch: .15, make: quill }] });
})();
