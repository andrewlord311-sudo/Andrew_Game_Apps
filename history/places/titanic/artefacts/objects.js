/* Titanic: a toy pig that played music, a scout's whistle and a postcard. Facts: research/facts/titanic.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function pig() {
    var body = S.ball([0, 0, 0], .62, [1.35, 1, 1]), head = S.ball([.82, .26, 0], .43), snout = S.drum(0, [1.24, .2, 0], .19, .1, .05);
    var ears = S.join(S.rod([.76, .6, .25], [.92, .98, .36], .14, .02), S.rod([.76, .6, -.25], [.92, .98, -.36], .14, .02));
    var legs = []; [[-.5, .3], [-.5, -.3], [.48, .3], [.48, -.3]].forEach(function (p) { legs.push(S.rod([p[0], -.3, p[1]], [p[0], -.86, p[1]], .17, .13)); });
    var tail = []; for (var i = 0; i <= 30; i++) { var t = i / 30, a = t * TAU * 1.8; tail.push([-.82 - t * .42, .15 + Math.sin(a) * .13, Math.cos(a) * .13]); }
    var all = S.melt(.11, body, head, snout, S.join.apply(0, legs)), skin = S.cut(function (x, y, z) { return S.melt(.05, all, ears)(x, y, z) + M.noise(x * 16, y * 16, z * 16) * .01; }, S.ball([1.36, .22, .08], .05), S.ball([1.36, .22, -.08], .05));
    return HD.model({ cell: .0165, size: 3.2, parts: [
      { sdf: skin, box: [-.95, -1.05, -.68, 1.4, 1.06, .68], mat: 'cloth', colour: '#e9ddcb', paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 26; i++) P.blob(X((P.r() - .55) * 1.6, b), Y((P.r() - .35) * 1.0), 30 + P.r() * 70, 25 + P.r() * 55, '40,32,30', .65 + P.r() * .3); P.blob(X(1.25, b), Y(.2), 90, 80, '214,130,116', .9); for (i = 0; i < 60; i++) P.blob(X((P.r() - .5) * 2.4, b), Y(-.4 - P.r() * .5), 20 + P.r() * 40, 15 + P.r() * 30, '150,120,86', .25); }); } },
      { sdf: S.path(tail, .045), box: [-1.3, -.05, -.2, -.75, .35, .2], mat: 'cloth', colour: '#d9a89c', cell: .008 },
      { sdf: S.join(S.ball([1.13, .47, .17], .065), S.ball([1.13, .47, -.17], .065)), box: [1.04, .38, -.26, 1.22, .56, .26], mat: 'glaze', colour: '#17110d', cell: .008, wear: 0 }
    ], spots: [
      [[-1.22, .15, .13], [-.4, 0, 1], 'What happens if you wind the tail?', 'It played music! It was a musical toy pig.'],
      [[1.33, .2, .14], [.7, 0, .7], 'Who took this pig on to a lifeboat?', 'A passenger called Edith. It was thrown into the boat, and she followed.'],
      [[0, .1, .62], [0, 0, 1], 'Why might Edith have played the music?', 'People say she played it to cheer up children in the lifeboat.'],
      [[.86, .85, .35], [.3, .5, .8], 'Where is the real pig now?', 'In the National Maritime Museum in London.']
    ] });
  }
  function whistle() {
    var tube = S.cut(S.drum(0, [.1, 0, 0], .3, .9, .06), S.box([.45, .32, 0], [.2, .16, .2], .03), S.drum(0, [1.05, 0, 0], .2, .12, .02));
    var mouth = S.cut(S.drum(0, [-1.02, 0, 0], .21, .24, .04, .28), S.box([-1.28, 0, 0], [.14, .05, .14], .01));
    var bands = S.join(S.drum(0, [-.74, 0, 0], .33, .05, .02), S.drum(0, [.92, 0, 0], .33, .06, .02)), loop = S.torus(2, [1.19, 0, 0], .2, .045);
    var cord = S.path([[1.38, .02, 0], [1.55, -.35, .05], [1.3, -.75, .1], [.55, -.86, .05], [-.35, -.68, -.03], [-.9, -.85, 0], [-1.3, -.7, 0]], .055);
    return HD.model({ cell: .0145, size: 3.4, parts: [
      { sdf: S.join(tube, mouth, bands, loop), box: [-1.32, -.38, -.38, 1.45, .38, .38], mat: 'brass', colour: '#c4a15e', paint: function (P, X, Y) { [0, 1].forEach(function (b) { for (var i = 0; i < 80; i++) P.blob(X((P.r() - .5) * 2.8, b), Y((P.r() - .5) * .8), 10 + P.r() * 40, 6 + P.r() * 24, '74,58,30', .2 + P.r() * .35); I.text(P.col, 'BOY SCOUT', X(-.2, b), Y(-.02), 56, { font: 'bold', colour: '#5a4418' }); }); } },
      { sdf: cord, box: [-1.38, -.95, -.1, 1.62, .08, .18], mat: 'leather', colour: '#6a4026', cell: .011 }
    ], spots: [
      [[-1.2, .06, .24], [-.5, .2, 1], 'Which end do you blow?', 'This flat end. The air makes a very loud peep.'],
      [[.45, .2, .2], [0, .8, .6], 'What is this gap for?', 'The air rushes past it, and that makes the sound.'],
      [[.55, -.86, .1], [0, -.2, 1], 'Why is there a cord?', 'So it can hang round your neck and be ready.'],
      [[1.19, .2, .05], [.2, .4, 1], 'Why is a whistle useful at sea at night?', 'People can hear it in the dark and come to help.']
    ] });
  }
  function postcard() {
    return HD.sheet({ w: 2, h: 1.3, paper: '#ece0bc', curl: .05, ragged: .004, seed: 15,
      front: function (g, w, h) {
        g.save(); g.beginPath(); g.rect(34, 34, w - 68, h - 68); g.clip();
        var sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#8fb4cc'); sky.addColorStop(.7, '#f0d9a8'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
        g.fillStyle = '#2c5670'; g.fillRect(0, h * .7, w, h);
        g.strokeStyle = 'rgba(220,235,240,.55)'; g.lineWidth = 4; for (var i = 0; i < 60; i++) { var x = (i * 173) % w, y = h * .73 + (i * 41) % (h * .24); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 9, x + 36, y); g.stroke(); }
        function poly(c, p) { g.fillStyle = c; g.beginPath(); p.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0] * w, q[1] * h); }); g.closePath(); g.fill(); }
        poly('#17130f', [[.07, .58], [.94, .56], [.9, .72], [.14, .72]]); poly('#9c2c1e', [[.14, .72], [.9, .72], [.89, .755], [.155, .755]]); poly('#f4efe2', [[.2, .5], [.8, .495], [.82, .575], [.18, .585]]);
        [.28, .41, .54, .67].forEach(function (x) { poly('#d8a85a', [[x, .5], [x + .065, .5], [x + .085, .3], [x + .02, .3]]); poly('#17130f', [[x + .014, .36], [x + .079, .36], [x + .085, .3], [x + .02, .3]]); });
        g.strokeStyle = '#3a3028'; g.lineWidth = 5; [[.12, .6, .15, .22], [.88, .58, .9, .24]].forEach(function (m) { g.beginPath(); g.moveTo(m[0] * w, m[1] * h); g.lineTo(m[2] * w, m[3] * h); g.stroke(); });
        g.fillStyle = '#f2d27a'; for (i = 0; i < 46; i++) { g.beginPath(); g.arc(w * (.22 + i * .0128), h * .54, 4.5, 0, TAU); g.fill(); g.beginPath(); g.arc(w * (.18 + i * .0158), h * .64, 4, 0, TAU); g.fill(); }
        for (i = 0; i < 16; i++) { g.fillStyle = 'rgba(70,70,74,' + (.45 - i * .025) + ')'; g.beginPath(); g.arc(w * (.34 + i * .02), h * (.27 - i * .006), 18 + i * 3, 0, TAU); g.fill(); }
        g.restore(); I.text(g, 'R.M.S. TITANIC', w / 2, h * .87, 66, { font: 'bold', colour: '#f4efe2' });
      },
      back: function (g, w, h) {
        I.text(g, 'POST CARD', w / 2, h * .12, 60, { font: 'bold' }); g.fillStyle = '#5a4630'; g.fillRect(w / 2, h * .2, 4, h * .7);
        ['Dear Gran,', 'The ship is so big!', 'We have seen four', 'huge funnels.', 'Love from Rose'].forEach(function (t, i) { I.text(g, t, w * .26, h * (.3 + i * .13), 52, { hand: true, max: w * .44 }); });
        g.strokeStyle = '#8c2c20'; g.lineWidth = 8; g.strokeRect(w * .82, h * .18, w * .11, h * .2); I.text(g, '1d', w * .875, h * .28, 50, { colour: '#8c2c20' });
        for (var i = 0; i < 3; i++) { g.strokeStyle = '#2c2420'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * .66, h * (.22 + i * .045)); g.bezierCurveTo(w * .72, h * (.18 + i * .045), w * .76, h * (.27 + i * .045), w * .83, h * (.22 + i * .045)); g.stroke(); }
        ['Mrs A. Green', '4 Sea Street', 'Southampton'].forEach(function (t, i) { I.text(g, t, w * .75, h * (.56 + i * .12), 50, { hand: true }); });
      },
      spots: [
        [1, .45, .35, 'How many funnels can you count?', 'Four. But only three let out smoke: the back one let in air.'],
        [1, .85, .65, 'What was this ship called?', 'Titanic. It was one of the biggest ships in the world.'],
        [-1, .875, .28, 'What is this little square for?', 'A stamp. Titanic carried letters and parcels as well as people.'],
        [-1, .26, .42, 'How did people send news from far away?', 'They wrote letters and cards. Ships also sent radio messages.']
      ] });
  }
  HD.door({ slug: 'titanic', title: 'Old things from Titanic', door: 'The great ship', note: 'The pig and whistle are drawn from descriptions of things saved by passengers, now in the National Maritime Museum. The postcard and the names on it are made up.',
    objects: [{ id: 'pig', name: 'A toy pig', yaw: -.6, pitch: .15, make: pig }, { id: 'whistle', name: 'A whistle', yaw: -.3, pitch: .25, make: whistle }, { id: 'postcard', name: 'A postcard', yaw: -.15, pitch: .08, make: postcard }] });
})();
