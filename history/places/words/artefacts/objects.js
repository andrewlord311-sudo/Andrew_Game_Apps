/* Spreading the word: a printer's ink ball, one metal letter, and an early computer mouse. Facts: research/facts/words.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, TAU = Math.PI * 2;
  function inkball() {
    var ball = S.cut(S.ball([0, -.45, 0], .78, [1, .72, 1]), S.box([0, .62, 0], [1.2, .5, 1.2]));
    var cup = S.drum(1, [0, .17, 0], .62, .2, .06, .34), grip = S.melt(.09, S.drum(1, [0, .55, 0], .15, .26, .06), S.ball([0, .95, 0], .27, [1, 1.15, 1]), S.drum(1, [0, .4, 0], .22, .05, .03));
    var nails = []; for (var i = 0; i < 16; i++) { var a = i / 16 * TAU; nails.push(S.ball([Math.cos(a) * .66, -.02, Math.sin(a) * .66], .05)); }
    return HD.model({ cell: .018, parts: [
      { sdf: function (x, y, z) { return ball(x, y, z) + M.noise(x * 5, y * 5, z * 5) * .012; }, box: [-.85, -1.1, -.85, .85, .2, .85], mat: 'leather', colour: '#6b4128', size: 2.4, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 220; i++) P.blob(X((P.r() - .5) * 1.7, b), Y(-1 + P.r() * .5), 30 + P.r() * 80, 20 + P.r() * 40, '14,11,12', .5 + P.r() * .5); P.fill([[X(-.9, b), Y(-.62)], [X(.9, b), Y(-.62)], [X(.9, b), Y(-1.2)], [X(-.9, b), Y(-1.2)]], 'rgba(16,13,14,.85)', 134, 190); }); } },
      { sdf: S.melt(.05, cup, grip), box: [-.66, -.05, -.66, .66, 1.28, .66], mat: 'wood', colour: '#9a6a3c' },
      { sdf: S.join.apply(0, nails), box: [-.74, -.1, -.74, .74, .08, .74], mat: 'iron', colour: '#4e4845', cell: .012 }
    ], spots: [
      [[0, -.95, .45], [0, -.6, .8], 'Why is the bottom black?', 'It is covered in ink! The printer dabbed it onto the metal letters.'],
      [[.05, 1.0, .27], [0, .3, 1], 'What is this knob for?', 'To hold. A printer had one ink ball in each hand.'],
      [[0, -.45, .77], [0, 0, 1], 'What is the soft part made of?', 'Leather, stuffed to make it squashy, so the ink goes on evenly.'],
      [[.25, -.01, .66], [.3, .3, 1], 'What are these little dots?', 'Tiny nails. They hold the leather onto the wooden handle.']
    ] });
  }
  function letter() {
    var body = S.cut(S.box([0, 0, 0], [.55, 1.05, .32], .03), S.drum(0, [0, -.45, -.34], .09, .7, .02), S.box([0, -1.08, 0], [.12, .09, .4]));
    // an R, the wrong way round, standing up from the top (seen from above)
    var y = 1.14, z = function (v) { return v * .62; }, P3 = function (u, v) { return [u, y, z(v)]; };
    var R = S.path([P3(.3, .36), P3(.3, -.36), P3(-.08, -.36), P3(-.25, -.27), P3(-.25, -.1), P3(-.08, 0), P3(.3, 0)], .075), leg = S.rod(P3(.02, 0), P3(-.3, .36), .075);
    var face = S.both(S.join(R, leg), S.box([0, 1.11, 0], [.6, .09, .4]));
    var turned = function (f) { var c = Math.cos(1.05), s = Math.sin(1.05); return function (x, y, z) { return f(x, y * c + z * s, -y * s + z * c); }; };
    return HD.model({ cell: .0145, parts: [{ sdf: turned(S.join(body, face)), box: [-.65, -1.2, -1.2, .65, 1.2, 1.2], mat: 'steel', colour: '#9a9a98', look: { metal: .75, rough: .42, mottle: .24, speck: .5 }, size: 3, paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 40; i++) P.blob(X((P.r() - .5), b), Y((P.r() - .5) * 2), 15 + P.r() * 50, 10 + P.r() * 30, '40,36,40', .25); }); P.blob(X(0), Y(.8), 130, 110, '18,14,16', .75); } }], spots: [
      [[0, .46, 1.02], [0, .5, .9], 'This letter looks wrong. Why?', 'It is backwards! When you press it on paper, it prints the right way round.'],
      [[0, .09, -.55], [0, .87, -.5], 'What is this groove for?', 'So the printer can feel which way up it goes, without looking.'],
      [[.55, .1, .1], [1, .2, .2], 'What is it made of?', 'Soft metal that melts easily, so lots of letters could be made in a mould.'],
      [[-.4, .5, .95], [-.3, .7, .6], 'Why is the top so dark?', 'Old ink. This end was dabbed with ink again and again.']
    ] });
  }
  function mouse() {
    var shell = S.both(S.box([0, 0, 0], [.72, 1.0, .5], .28), function (x, y, z) { return -z - .05; });
    var btn = function (x0) { return S.box([x0, .58, .5], [.29, .3, .06], .04); };
    var cable = S.path([[0, 1.0, .12], [0, 1.3, .1], [.18, 1.52, .05], [.55, 1.6, 0], [.8, 1.8, -.05]], .055);
    return HD.model({ cell: .017, parts: [
      { sdf: S.cut(shell, btn(-.31), btn(.31)), box: [-.75, -1.02, -.08, .75, 1.02, .55], mat: 'paint', colour: '#2e2d30', look: { rough: .42, speck: .4, noiseBump: .12 } },
      { sdf: S.join(btn(-.31), btn(.31)), box: [-.62, .26, .42, .62, .9, .58], mat: 'paint', colour: '#45434a' },
      { sdf: cable, box: [-.1, .95, -.12, .9, 1.88, .2], mat: 'paint', colour: '#232225', cell: .013 }
    ], spots: [
      [[.31, .6, .57], [0, 0, 1], 'What are these two bits?', 'Buttons. You press one to choose something on the screen.'],
      [[.5, 1.6, .05], [0, .3, 1], 'What is this long tail?', 'A wire to the computer. People named this thing a mouse, partly for its tail.'],
      [[0, -.25, .5], [0, 0, 1], 'Where does your hand go?', 'On top. When you slide it on the desk, an arrow moves on the screen.'],
      [[-.72, -.3, .15], [-1, 0, .3], 'Who used a computer like this one?', 'Tim Berners-Lee made the first web pages on a black computer in 1990.']
    ] });
  }
  HD.door({ slug: 'words', title: 'Old things for spreading words', door: 'Spreading the word', note: 'The ink ball and letter are of the kind used in early presses like Caxton’s. The mouse is a simple black two-button mouse in the style of the NeXT computer Tim Berners-Lee used.',
    objects: [{ id: 'inkball', name: 'A printer’s ink ball', yaw: -.35, pitch: .15, make: inkball }, { id: 'letter', name: 'One metal letter', yaw: -.5, pitch: .2, make: letter }, { id: 'mouse', name: 'A computer mouse', yaw: -.45, pitch: -.3, make: mouse }] });
})();
