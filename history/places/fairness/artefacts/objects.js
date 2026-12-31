/* Fairness: a Votes for Women badge, a census form and a well-walked shoe. Facts: research/facts/fairness.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, H = HD.carve, PI = Math.PI, TAU = PI * 2;
  function badge() {
    return HD.struck({ tone: 'brass', round: 0, thick: .12, depth: .07, stain: .15, seed: 19,
      faces: [
        function (R) { R.shape([40, 40, 960, 960], { h: .6, r: 420 }, function (g) { H.oval(g, 500, 500, 420); }); H.ring(R, 500, 500, 448, 30, .7); },
        function (R) { H.ring(R, 500, 500, 440, 34, .6); R.shape([160, 470, 860, 540], { h: .6, r: 14 }, function (g) { H.line(g, 26, [[190, 505], [800, 505]]); }); H.ring(R, 190, 505, 30, 22, .7); R.shape([780, 440, 850, 520], { h: .7, r: 12 }, function (g) { H.line(g, 24, [[800, 505], [830, 470], [790, 452]]); }); }
      ],
      paint: function (g, n) {
        if (n) return;
        [[420, '#5a2a70'], [330, '#f3efe2'], [216, '#2e6b3c']].forEach(function (c) { g.fillStyle = c[1]; g.beginPath(); g.arc(500, 500, c[0], 0, TAU); g.fill(); });
        function around(text, rad, mid, span, under) { g.font = 'bold 72px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (var i = 0; i < text.length; i++) { var a = mid + (under ? -1 : 1) * ((i + .5) / text.length - .5) * span; g.save(); g.translate(500 + Math.cos(a) * rad, 500 + Math.sin(a) * rad); g.rotate(a + (under ? -PI / 2 : PI / 2)); g.fillStyle = '#f3efe2'; g.fillText(text[i], 0, 0); g.restore(); } }
        around('VOTES FOR', 374, -PI / 2, 2.1); around('WOMEN', 374, PI / 2, 1.3, true);
        g.fillStyle = '#f3efe2'; for (var i = 0; i < 5; i++) { var a = i / 5 * TAU - PI / 2; g.beginPath(); g.ellipse(500 + Math.cos(a) * 92, 500 + Math.sin(a) * 92, 74, 46, a, 0, TAU); g.fill(); } g.fillStyle = '#5a2a70'; g.beginPath(); g.arc(500, 500, 50, 0, TAU); g.fill();
        g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(390, 340, 190, 90, -.65, 0, TAU); g.fill();
      },
      look: { rough: .26 },
      spots: [
        [1, 500, 150, 'What do the words ask for?', 'Votes for women! Then, women were not allowed to help choose who ran the country.'],
        [1, 290, 640, 'Why are there three colours?', 'Purple, white and green were the colours of the suffragettes.'],
        [1, 760, 500, 'Who might have worn this?', 'Someone like Emily Davison, to show what they believed.'],
        [-1, 500, 505, 'What is on the back?', 'A pin, to fix it to a coat or a hat.']
      ] });
  }
  function form() {
    return HD.sheet({ w: 1.5, h: 1.9, paper: '#e6dab6', folds: [['h', .5]], seed: 22,
      front: function (g, w, h) {
        I.text(g, 'CENSUS OF ENGLAND, 1911', w / 2, h * .09, 52, { font: 'bold' });
        g.strokeStyle = 'rgba(70,50,30,.7)'; g.lineWidth = 3; for (var i = 0; i < 9; i++) { g.beginPath(); g.moveTo(w * .07, h * (.15 + i * .075)); g.lineTo(w * .93, h * (.15 + i * .075)); g.stroke(); } [.07, .5, .7, .93].forEach(function (x) { g.beginPath(); g.moveTo(w * x, h * .15); g.lineTo(w * x, h * .525); g.stroke(); });
        ['Name', 'Age', 'Work'].forEach(function (t, k) { I.text(g, t, w * [.285, .6, .815][k], h * .187, 38, { font: 'italic' }); });
        I.text(g, 'Emily Davison', w * .285, h * .262, 62, { hand: true }); I.text(g, '38', w * .6, h * .262, 58, { hand: true });
        I.text(g, 'Where found:', w * .25, h * .6, 44, { font: 'italic' });
        ['Found hiding in the crypt', 'of Westminster Hall'].forEach(function (t, k) { I.text(g, t, w / 2, h * (.67 + k * .075), 66, { hand: true, max: w * .84 }); });
      },
      back: function (g, w, h) { I.text(g, '1911', w / 2, h * .25, 90, { font: 'bold' }); I.text(g, 'Who was in the building tonight?', w / 2, h * .36, 40, { font: 'italic' }); I.scrawl(g, w * .12, h * .5, w * .76, 28, 6, 4); },
      spots: [
        [1, .5, .09, 'What is a census?', 'A count of all the people, and where they were on one night.'],
        [1, .3, .26, 'Whose name is written here?', 'Emily Wilding Davison, a suffragette.'],
        [1, .72, .71, 'Where was she hiding?', 'Inside the Houses of Parliament, in a cupboard, for the night.'],
        [-1, .5, .36, 'Why do you think she hid there?', 'So the form would say she was in Parliament, where women had no say.']
      ] });
  }
  function shoe() {
    var sole = S.slab(1, [[-1.25, -.4], [-.6, -.45], [0, -.3], [.6, -.45], [1.15, -.34], [1.36, 0], [1.15, .34], [.6, .45], [0, .3], [-.6, .45], [-1.25, .4], [-1.38, 0]], -.5, .07, .03);
    var heel = S.both(S.slab(1, [[-1.32, -.38], [-.55, -.4], [-.55, .4], [-1.32, .38], [-1.38, 0]], -.69, .14, .03), function (x, y, z) { return -y - .83 + (-x - .75) * .2; });
    var upper = S.melt(.22, S.ball([.72, -.2, 0], .42, [1.5, .72, .95]), S.ball([-.82, -.05, 0], .5, [1.05, .98, .78]), S.ball([0, -.22, 0], .4, [1.5, .72, .85]));
    var hollow = S.join(S.ball([-.72, .34, 0], .34, [1.45, 1.1, .82]), S.ball([-.3, .3, 0], .2, [1.6, 1, .9]));
    var top = S.cut(S.both(upper, function (x, y) { return -.45 - y; }), hollow);
    var strap = S.both(S.shell(S.drum(0, [-.2, -.3, 0], .46, .08, .02), .03), function (x, y) { return .02 - y; });
    var crease = function (x, y, z) { return top(x, y, z) + .016 * Math.sin((x - .25) * 26) * Math.exp(-Math.pow((x - .3) / .2, 2) - z * z * 3) + M.noise(x * 9, y * 9, z * 9) * .007; };
    return HD.model({ cell: .0155, size: 3.2, parts: [
      { sdf: crease, box: [-1.4, -.46, -.55, 1.4, .48, .55], mat: 'leather', colour: '#5a2e1a', look: { rough: .38 }, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 90; i++) P.blob(X((P.r() - .5) * 2.8, b), Y((P.r() - .5) * .9), 10 + P.r() * 45, 6 + P.r() * 26, P.r() < .5 ? '26,12,6' : '150,100,66', .25 + P.r() * .35); P.blob(X(1.2, b), Y(-.2), 120, 80, '164,122,90', .7); }); } },
      { sdf: S.join(sole, heel), box: [-1.42, -.88, -.5, 1.4, -.4, .5], mat: 'leather', colour: '#2c1a10', paint: function (P, X, Y) { [0, 1].forEach(function (b) { P.blob(X(-1.2, b), Y(-.78), 170, 90, '186,148,106', .9); for (var i = 0; i < 60; i++) P.blob(X((P.r() - .5) * 2.7, b), Y(-.5 - P.r() * .3), 8 + P.r() * 30, 4 + P.r() * 10, '148,128,104', .5); }); } },
      { sdf: S.join(strap, S.ball([-.2, -.02, .47], .055)), box: [-.32, -.05, -.52, -.08, .2, .55], mat: 'leather', colour: '#41220f', cell: .009 }
    ], spots: [
      [[-1.33, -.72, .15], [-.8, -.1, .6], 'Why is the heel worn down?', 'From lots and lots of walking.'],
      [[.3, .05, .34], [0, .5, 1], 'What are these creases?', 'They come where the shoe bends with every step.'],
      [[-.2, -.02, .52], [0, .1, 1], 'What holds the shoe on?', 'A strap with a little button.'],
      [[.95, -.1, .36], [.3, .5, .9], 'Why did people in Montgomery walk so much?', 'They stopped using the unfair buses, for more than a year, until the rule changed.']
    ] });
  }
  HD.door({ slug: 'fairness', title: 'Old things from the fight for fairness', door: 'That’s not fair!', note: 'The badge and shoe are of the kind of the time. The census form is a simplified drawing with the wording recorded on Emily Davison’s 1911 return.',
    objects: [{ id: 'badge', name: 'A badge', say: 'A badge. Turn it over. What can you find?', yaw: -.2, pitch: .1, make: badge }, { id: 'form', name: 'An old form', yaw: -.15, pitch: .06, make: form }, { id: 'shoe', name: 'A well-worn shoe', yaw: -.4, pitch: .28, make: shoe }] });
})();
