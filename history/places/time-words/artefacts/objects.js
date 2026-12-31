/* What came first?: three things that measure or show time — a sand timer, a sundial and a baby photo. */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, I = HD.ink, PI = Math.PI, TAU = PI * 2;
  function timer() {
    var bulbs = S.melt(.09, S.ball([0, .46, 0], .43, [1, 1.05, 1]), S.ball([0, -.46, 0], .43, [1, 1.05, 1]), S.drum(1, [0, 0, 0], .065, .2, .02));
    var sandTop = S.both(S.ball([0, .46, 0], .34), function (x, y, z) { return y - (.34 - .4 * Math.hypot(x, z) * -1 * .4); });
    var sandLow = S.both(S.ball([0, -.46, 0], .38), function (x, y, z) { return y - (-.58 + Math.max(0, .22 - Math.hypot(x, z) * .7)); });
    // the glass is drawn as thin rings, so the sand can be seen inside it
    var ribs = []; for (var i = 0; i < 4; i++) { var a = i / 4 * TAU + PI / 4, c = Math.cos(a), s = Math.sin(a); var pts = []; for (var k = 0; k <= 16; k++) { var y = -.9 + k * .1125, r = .03 + .43 * Math.pow(Math.abs(Math.sin(y / .9 * PI)), .55); if (Math.abs(y) < .06) r = .08; pts.push([c * r, y, s * r]); } ribs.push(S.path(pts, .012)); }
    var glass = S.join(S.join.apply(0, ribs), S.torus(1, [0, .46, 0], .455, .012), S.torus(1, [0, -.46, 0], .455, .012), S.torus(1, [0, 0, 0], .085, .025));
    var ends = S.join(S.drum(1, [0, .99, 0], .66, .09, .04), S.drum(1, [0, -.99, 0], .66, .09, .04));
    var posts = []; for (i = 0; i < 3; i++) { a = i / 3 * TAU + PI / 2 + PI / 3; var x = Math.cos(a) * .55, z = Math.sin(a) * .55; posts.push(S.rod([x, -.92, z], [x, .92, z], .05), S.ball([x, 0, z], .1, [1, 1.6, 1]), S.ball([x, .55, z], .075), S.ball([x, -.55, z], .075)); }
    return HD.model({ cell: .0145, size: 2.4, parts: [
      { sdf: S.join(ends, S.join.apply(0, posts)), box: [-.68, -1.1, -.68, .68, 1.1, .68], mat: 'wood', colour: '#8a542c', look: { rough: .3 } },
      { sdf: glass, box: [-.48, -.92, -.48, .48, .92, .48], mat: 'glaze', colour: '#cfe4ec', cell: .0095, wear: 0 },
      { sdf: S.join(sandTop, sandLow, S.rod([0, .14, 0], [0, -.4, 0], .016)), box: [-.4, -.86, -.4, .4, .52, .4], mat: 'clay', colour: '#e0b766', cell: .0105, look: { grain: 70, speck: .9 } }
    ], spots: [
      [[0, -.62, .36], [0, 0, 1], 'What is slowly falling inside?', 'Sand. It trickles from the top to the bottom.'],
      [[.3, 1.0, .58], [.3, .5, 1], 'What happens if you turn it over?', 'It starts again, from the beginning.'],
      [[0, 0, .09], [0, 0, 1], 'Why is the middle so thin?', 'So only a little sand gets through at a time. That makes it take longer.'],
      [[-.48, 0, .28], [-.6, 0, .8], 'What can you time with it?', 'Short things, like brushing your teeth.']
    ] });
  }
  function sundial() {
    var plate = S.drum(1, [0, -.2, 0], 1.15, .09, .03), gnomon = S.slab(0, [[-.12, -.5], [-.12, .5], [.72, -.42]].map(function (p) { return [p[0], p[1]]; }), 0, .045, .015);
    var foot = S.drum(1, [0, -.52, 0], .5, .22, .06, .36);
    return HD.model({ cell: .0165, size: 2.8, parts: [
      { sdf: plate, box: [-1.18, -.32, -1.18, 1.18, -.08, 1.18], mat: 'brass', colour: '#a8823f', axis: 0, look: { rough: .42 }, paint: function (P, X, Y) {
        [0, 1].forEach(function (b) { for (var i = 0; i < 130; i++) P.blob(X((P.r() - .5) * 2.2) + (b ? 1024 : 0), Y((P.r() - .5) * 2.2), 8 + P.r() * 45, 8 + P.r() * 35, P.r() < .5 ? '60,100,82' : '72,48,20', .2 + P.r() * .35); });
        var cx = X(0), cy = Y(0); [395, 300].forEach(function (r) { P.col.strokeStyle = '#3a2808'; P.col.lineWidth = 6; P.col.beginPath(); P.col.arc(cx, cy, r, 0, TAU); P.col.stroke(); });
        ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach(function (t, k) { var a = k / 12 * TAU - PI / 2; P.text(t, cx + Math.cos(a) * 346, cy + Math.sin(a) * 346, 54, '#2c1c04', { rot: a + PI / 2, depth: 60 }); P.line([[cx + Math.cos(a) * 120, cy + Math.sin(a) * 120], [cx + Math.cos(a) * 292, cy + Math.sin(a) * 292]], 'rgba(56,38,8,.7)', 5, 80); });
      } },
      { sdf: gnomon, box: [-.07, -.14, -.54, .07, .74, .54], mat: 'brass', colour: '#8a682c', cell: .01 },
      { sdf: foot, box: [-.55, -.76, -.55, .55, -.3, .55], mat: 'stone', colour: '#a8a294' }
    ], spots: [
      [[.05, .3, -.1], [1, .2, .2], 'What is this upright piece for?', 'The sun shines on it and it makes a shadow.'],
      [[0, -.1, .92], [0, 1, .2], 'Why are there numbers round the edge?', 'The shadow points to one of them, and that tells the time.'],
      [[-.8, -.1, -.2], [0, 1, .15], 'Would it work at night?', 'No. There is no sunshine, so there is no shadow.'],
      [[.3, -.55, .34], [.5, 0, 1], 'Which came first, sundials or wrist watches?', 'Sundials! People used shadows long, long before watches.']
    ] });
  }
  function photo() {
    return HD.sheet({ w: 1.5, h: 1.85, paper: '#efe6cc', curl: .1, ragged: .006, seed: 27,
      front: function (g, w, h) {
        g.save(); g.beginPath(); g.rect(60, 60, w - 120, h * .76); g.clip(); var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8f7858'); gr.addColorStop(1, '#c6ae86'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        function el(x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x * w, y * h, rx * w, ry * h, 0, 0, TAU); g.fill(); }
        el(.5, .76, .34, .12, '#e8dcc0'); el(.5, .6, .2, .17, '#f4ecd6'); el(.27, .62, .1, .045, '#d8b894'); el(.73, .62, .1, .045, '#d8b894'); el(.5, .34, .22, .165, '#e0c29c'); el(.27, .34, .04, .04, '#d4b28c'); el(.73, .34, .04, .04, '#d4b28c');
        el(.42, .33, .025, .02, '#3a2a1a'); el(.58, .33, .025, .02, '#3a2a1a'); el(.5, .385, .024, .016, '#b8906c'); g.strokeStyle = '#6a4a30'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(w * .5, h * .41, w * .06, .3, PI - .3); g.stroke(); g.beginPath(); g.moveTo(w * .5, h * .18); g.quadraticCurveTo(w * .58, h * .12, w * .53, h * .1); g.stroke();
        g.restore(); I.text(g, 'Me, aged one', w / 2, h * .9, 78, { hand: true });
      },
      back: function (g, w, h) { I.text(g, 'Summer', w / 2, h * .36, 86, { hand: true }); I.text(g, 'In the garden', w / 2, h * .48, 70, { hand: true }); I.text(g, 'My first birthday', w / 2, h * .6, 62, { hand: true }); },
      spots: [
        [1, .5, .33, 'Who do you think this is?', 'A baby. Grown-ups were all babies once!'],
        [1, .5, .9, 'What do the words tell us?', 'How old the child was: one year old.'],
        [1, .5, .68, 'Which came first, being a baby or starting school?', 'Being a baby came first. School came later.'],
        [-1, .5, .48, 'Why write on the back of a photo?', 'So people remember when and where it was taken.']
      ] });
  }
  HD.door({ slug: 'time-words', title: 'Old things that tell of time', door: 'What came first?', note: 'These help with time words: before, after, first and later. The photo is a drawing.',
    objects: [{ id: 'timer', name: 'A sand timer', yaw: -.3, pitch: .2, make: timer }, { id: 'sundial', name: 'A sundial', yaw: -.9, pitch: .6, make: sundial }, { id: 'photo', name: 'A baby photo', yaw: -.15, pitch: .08, make: photo }] });
})();
