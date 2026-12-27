/* The Big Timeline: one long crayon landscape from the Romans (far left) to the den, now (far right). Every place has a door.
   Places are in true order. Far-apart years are drawn further apart, but it is not to scale: the ride and the hundred-year posts show how long ago. */
(function () {
  var HD = window.HD, PL = HD.PLACES, q = new URLSearchParams(location.search), x = 420, pos = {};
  PL.forEach(function (p, i) { if (i) { var gap = p.year - PL[i - 1].year; x += 430 + Math.min(1500, gap * 1.4) + (/^(castle|words|nurses|flight|phones|my-street)$/.test(p.slug) ? 190 : 0); } pos[p.slug] = x; });
  var DEN = x + 330, W = DEN + 1250, G = 700;
  var ERAS = [ // name, from this place, ground, line, hills
    ['Romans', 'roman-town', '#b9c46a', '#7f8a35', '#d9dc9a'], ['Castles', 'castle', '#7fbf6a', '#3f7a3a', '#a9d59a'], ['Tudors and Stuarts', 'words', '#a9c667', '#6d8a34', '#cfdf9d'], ['Victorians', 'nurses', '#9fb48a', '#5f7a4c', '#c3d0b4'],
    ['Early 1900s', 'flight', '#d8c27a', '#9a8338', '#ead9a4'], ['1950s and 1960s', 'phones', '#9ccf8c', '#4c8a4a', '#c3e6b4'], ['Now', 'my-street', '#6cc878', '#2a7f33', '#aee0b2']];
  function scenery(e) {                            // the ground under one stretch of time, with hills behind
    var x0 = e.x0, w = e.x1 - e.x0;
    for (var a = 0; a < w; a += 1500) (function (a) {
      var len = Math.min(1500, w - a), last = a + len >= w;
      HD.add({ x: x0 + a, y: 0, z: 2, art: HD.art('land-' + e.x0 + '-' + a, [-6, 470, len + 6, 1900], function () {
        var h = [[-40, 1000]]; for (var i = 0; i <= 8; i++) h.push([-20 + (len + 40) * i / 8, 600 + (i === 0 || i === 8 ? 0 : J(46))]); h.push([len + 40, 1000]); P(ln.apply(null, h), { f: e.hill, s: e.hill, w: 6 });
        P(poly([-60, G + 20], [len + 60, G + 20], [len + 60, 1940], [-60, 1940]), { f: e.ground, s: e.line, w: 9 });
        P(cr([[-60, G + 96], [len * .25, G + 88 + J(8)], [len * .6, G + 104 + J(8)], [len + 60, G + 96]]), { s: '#f3e3b8', w: 74 });
        for (var n = 0; n < len / 110; n++) { var gx = R(20, len - 20), gy = R(G + 34, G + 50) + (n % 2 ? 130 : 0); P(ln([gx - 9, gy - 15], [gx, gy], [gx + 7, gy - 18]), { s: e.line, w: 5 }); }
      }, { frames: 1 }) });
    })(a);
  }
  HD.shell({ title: 'History Detectives with Maya and Theo', home: '/', homeLabel: 'Home', turn: true }).then(function () {
    HD.scene = { top: '#a9dcf7', bottom: '#7cbf74' }; var done = HD.store.get().done, cam = HD.cam, seen = HD.store.get().met;
    HD.add({ par: 0, z: 0, art: HD.art('map-sky', [-700, -1000, 2300, 760], function () { P(poly([-740, -1040], [2340, -1040], [2340, 800], [-740, 800]), { f: C.sky, w: 0 }); }, { frames: 1 }) });
    HD.add({ art: HD.pics.sun, par: 0, x: 1180, y: 150, z: 1, sx: .8 });
    for (var c = 0; c < 26; c++) HD.add({ art: HD.pics.cloud, par: .5, x: c * 330 - 300, y: 110 + (c * 83) % 190, z: 1, sx: .7 + (c % 4) * .17 });
    ERAS.forEach(function (e, i) { var o = { x0: i ? pos[e[1]] - 330 : -760, x1: i < ERAS.length - 1 ? pos[ERAS[i + 1][1]] - 330 : W + 760, ground: e[2], line: e[3], hill: e[4] }; e.x0 = o.x0; scenery(o); });
    // things of their time, standing between the doors
    HD.MILESTONES.forEach(function (m) { if (m.year === 2020) return; var a = PL.filter(function (p) { return p.year <= m.year; }).pop(), b = PL.filter(function (p) { return p.year > m.year; })[0]; if (!a || !b) return; var u = (m.year - a.year) / (b.year - a.year); if (pos[b.slug] - pos[a.slug] < 470) return; u = Math.max(.32, Math.min(.68, u)); if (/ship|viking/.test(m.art.key)) HD.add({ x: pos[a.slug] + (pos[b.slug] - pos[a.slug]) * u, y: G + 30, z: 6, art: HD.art('mapsea', [-230, -40, 230, 40], function () { P(ell(0, 0, 205, 26), { f: C.sea, s: C.blue, w: 7 }); [-90, 10, 100].forEach(function (v) { P(cr([[v - 24, 2], [v - 12, -8], [v, 2], [v + 12, -8], [v + 24, 2]]), { s: '#1d5fb8', w: 5 }); }); }) }); HD.add({ art: m.art, x: pos[a.slug] + (pos[b.slug] - pos[a.slug]) * u, y: m.y ? 300 : G + 24, z: 5, sx: .95 * (m.sc || 1) }); });
    for (var t = 0; t < 34; t++) { var tx = 160 + t * (DEN - 200) / 34, near = PL.some(function (p) { return Math.abs(pos[p.slug] - tx) < 170; }); if (!near) HD.add({ art: HD.pics.tree, x: tx, y: G + 22, z: 4, sx: .7 + (t % 3) * .14 }); }
    // a gateway where each stretch of time begins (walking back, you go in under its name)
    ERAS.forEach(function (e, i) { if (!i) return; HD.add({ x: e.x0 + 14, y: G + 60, z: 7, art: HD.art('gate' + i, [-190, -470, 190, 14], function () { [-150, 150].forEach(function (v) { P(poly([v - 13, 0], [v - 13, -380], [v + 13, -380], [v + 13, 0]), { f: C.brown, s: C.timber, w: 7 }); }); P(poly([-180, -375], [180, -375], [180, -455], [-180, -455]), { f: e[2], s: C.timber, w: 9 }); var n = e[0]; TX(n, 0, -402, { size: Math.min(50, 590 / n.length), c: C.ink }); }, { frames: 1 }) }); });
    // the doors
    PL.forEach(function (p, i) {
      var got = done.indexOf(p.slug) >= 0, dx = pos[p.slug]; p.x = dx;
      p.door = HD.add({ x: dx, y: G + 62, z: 12, art: HD.art('mapdoor' + (got ? 'y' : 'n'), [-135, -330, 135, 14], function () { P(poly([-98, 0], [-98, -318], [98, -318], [98, 0]), { f: got ? C.yellow : '#c46a3a', s: '#7a3a1a', w: 10 }); if (!got) P(poly([-70, -20], [-70, -92], [70, -92], [70, -20]), { s: '#7a3a1a', w: 6 }); P(ell(74, -62, 9), { f: C.gold, s: '#7a3a1a', w: 5 }); }), idle: function (a, t) { if (!got && !HD.calm) a.rot = Math.sin(t / 700 + i) * .006; } });
      HD.add({ x: dx, y: G - 146, z: 13, sx: 1, art: HD.art('mapcard', [-95, -95, 95, 95], function () { HD.draw.paperCard(166, 166); }) }); HD.add({ x: dx, y: G - 146, z: 14, sx: .7, art: HD.stickerArt(p.slug) });
      HD.add({ x: dx, y: G - 296, z: 14, art: HD.art('mapdate' + p.when, [-130, -52, 130, 34], function () { var w = Math.max(62, p.when.length * 16 + 26); P(poly([-w, -40], [w, -40], [w, 22], [-w, 22]), { f: got ? C.green : C.red, w: 7 }); TX(p.when, 0, 9, { size: 48, c: '#ffffff' }); }) });
      if (got) HD.add({ art: HD.pics.tick, x: dx + 84, y: G - 226, z: 16, sx: .95 });
      var h = HD.hot(p.door, p.name + '. ' + p.about + ', ' + p.when + (got ? '. Finished' : ''), { ring: false, tap: function () { go(p.x, p.slug, p.name); } }); h.b.addEventListener('focus', function () { if (h.b.matches(':focus-visible')) slide(p.x - 800); });
    });
    // a post for every hundred years, between the right doors
    var now = new Date().getFullYear(); for (var k = 1; k < 20; k++) (function (k) { var yr = now - k * 100, a = PL.filter(function (p) { return p.year <= yr; }).pop(), b = PL.filter(function (p) { return p.year > yr; })[0]; if (!a) return; var px = pos[a.slug] + 165 + (pos[b.slug] - pos[a.slug] - 330) * (yr - a.year) / (b.year - a.year); HD.add({ x: px, y: G + 176, z: 20, sx: .62, art: HD.art('mpost' + k, [-100, -250, 100, 10], function () { P(ln([0, 0], [0, -120]), { s: C.timber, w: 18 }); P(poly([-88, -230], [88, -230], [88, -115], [-88, -115]), { f: '#ffffff', s: C.timber, w: 8, flat: true }); TX(k * 100, 0, -165, { size: 56, c: C.red }); TX('years ago', 0, -128, { size: 30 }); }, { frames: 1 }) }); })(k);
    // the den, now
    HD.add({ x: DEN, y: 0, z: 8, art: HD.art('map-den', [-30, 60, 1130, G + 70], function () {
      P(poly([20, G + 40], [20, 300], [1080, 300], [1080, G + 40]), { f: C.wall, s: C.brown, w: 14 }); P(poly([-10, 306], [550, 90], [1110, 306]), { f: C.red, s: '#8a1f15', w: 12 }); for (var i = 0; i < 9; i++) P(poly([70 + i * 108, 318], [140 + i * 108, 318], [105 + i * 108, 372]), { f: HD.RAINBOW[i % 5], w: 5 }); TX('THE DEN', 550, 240, { size: 74, c: '#ffffff' });
      P(ell(550, G + 28, 420, 26), { f: '#f0a79c', s: C.red, w: 6 }); P(poly([470, 420], [630, 420], [630, 560], [470, 560]), { f: C.sky, s: C.brown, w: 9 }); P(ln([550, 420], [550, 560]), { s: C.brown, w: 7 }); }, { frames: 1 }) });
    var clock = HD.add({ x: DEN + 270, y: G + 44, z: 12, art: HD.art('lab-clock', [-110, -300, 110, 14], function () { P(poly([-62, 0], [-54, -170], [54, -170], [62, 0]), { f: C.brown, s: C.timber, w: 8 }); P(ell(0, -210, 72), { f: '#ffffff', s: C.timber, w: 11, flat: true }); for (var i = 0; i < 12; i++) dot(Math.sin(i * .5236) * 54, -210 - Math.cos(i * .5236) * 54, 5); P(ln([0, -210], [0, -252]), { w: 8 }); P(ln([0, -210], [30, -196]), { w: 8 }); P(ln([0, -150], [0, -60]), { s: C.gold, w: 6 }); P(ell(0, -50, 20), { f: C.gold, w: 5 }); }) });
    var trunk = HD.add({ x: DEN + 830, y: G + 44, z: 12, art: HD.art('lab-trunk', [-150, -240, 150, 14], function () { P(poly([-120, 0], [-120, -96], [120, -96], [120, 0]), { f: C.bronze, s: C.timber, w: 9 }); P(cr([[-124, -96], [-104, -152], [0, -168], [104, -152], [124, -96]]), { f: C.brown, s: C.timber, w: 9 }); P(poly([-20, -112], [20, -112], [20, -66], [-20, -66]), { f: C.gold, w: 6 }); at(52, -190, .62, function () { HD.drawMagnifier(1); }); }) });
    [[clock, HD.LABS[0]], [trunk, HD.LABS[1]]].forEach(function (l) { if (done.indexOf(l[1].slug) >= 0) HD.add({ art: HD.pics.tick, x: l[0].x + 78, y: l[0].y - 250, z: 16 }); var h = HD.hot(l[0], l[1].name + '. ' + l[1].about, { ring: false, tap: function () { go(l[0].x, l[1].slug, l[1].name); } }); h.b.addEventListener('focus', function () { if (h.b.matches(':focus-visible')) slide(l[0].x - 800); }); });

    var back = HD.placeOf(q.get('at') || ''), home = DEN + 560, start = back ? (pos[back.slug] || (back.slug === 'time-words' ? DEN + 270 : DEN + 830)) : home - 330;
    var side = back && back.year ? 175 : 65, maya = HD.maya({ x: start - side, y: G + 124, sc: .68, z: 30 }), theo = HD.theo({ x: start + side, y: G + 124, sc: .68, z: 31 });
    function clamp(v) { return Math.max(0, Math.min(W - 1600, v)); }
    cam.x = clamp(start - 800); var want = null, busy = false;
    function slide(v) { want = clamp(v); }
    HD.every(function (dt) { if (want !== null) { var d = want - cam.x; cam.x += d * Math.min(1, dt * .007); if (Math.abs(d) < 2) { cam.x = want; want = null; } } if (!busy) { var mid = cam.x + 800, d2 = mid - (maya.x + theo.x) / 2; if (Math.abs(d2) > 560) { var s = Math.sign(d2), v = Math.min(Math.abs(d2), dt * Math.max(.8, Math.abs(d2) / 500)); [maya, theo].forEach(function (a) { a.x += s * v; a.face(s); a.step = Math.floor(HD.now() / 110) % 4; a.on2 = 1; }); } else if (maya.on2) [maya, theo].forEach(function (a) { a.step = 0; a.on2 = 0; }); } paintBar(); });
    function go(px, slug, name) {
      if (busy || moved) return; busy = true; HD.hint(null); HD.sound('pop'); slide(px - 800); HD.say(name);
      var far = Math.abs(maya.x - px), ms = Math.min(1500, 250 + far * 1.2); Promise.all([maya.walk(px - 60, ms), theo.walk(px + 60, ms + 120)]).then(function () {
        HD.sound('magic'); HD.puff('star', px, G - 100, { n: 14, spread: 160, push: 300, up: 220, fall: 260 }); maya.pose({ mouth: 'grin' }); theo.pose({ mouth: 'wow' }); return Promise.all([maya, theo].map(function (a) { return HD.move(a, { sx: a.sx * .4, sy: a.sy * .4, alpha: 0, y: G + 40 }, 420, 'in'); }));
      }).then(function () { HD.went = slug; if (!HD.fast) location.href = '../places/' + slug + '/'; });
    }
    window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

    // moving along: drag anywhere, the wheel, the arrow keys, the two arrows, or the little map at the top
    var stage = document.querySelector('.hd-stage'), moved = false, down = null;
    stage.addEventListener('pointerdown', function (e) { down = { x: e.clientX, c: cam.x, v: 0, t: Date.now() }; moved = false; want = null; }, true);
    window.addEventListener('pointermove', function (e) { if (!down) return; var d = e.clientX - down.x; if (Math.abs(d) > 12) { moved = true; HD.poke(); } if (moved) { var n = clamp(down.c - d / HD.view.s); down.v = down.v * .6 + (n - cam.x) * .4; cam.x = n; } });
    function up() { if (down && moved) { slide(cam.x + down.v * 14); setTimeout(function () { moved = false; }, 60); } down = null; } window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', function (e) { e.preventDefault(); want = null; cam.x = clamp(cam.x + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / HD.view.s); HD.poke(); }, { passive: false });
    window.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') slide((want === null ? cam.x : want) - 700); if (e.key === 'ArrowRight') slide((want === null ? cam.x : want) + 700); });
    var nav = document.querySelector('.hd-steps'), box = document.createElement('div'); box.className = 'map-bar'; box.innerHTML = '<canvas aria-hidden="true"></canvas><input type="range" min="0" max="1000" aria-label="Move along the Big Timeline, from long ago to now">'; nav.replaceWith(box);
    var bc = box.querySelector('canvas'), bg = bc.getContext('2d'), range = box.querySelector('input'); range.addEventListener('input', function () { HD.poke(); slide(range.value / 1000 * (W - 1600)); });
    function paintBar() {
      var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, devicePixelRatio || 1), key = [w, h, Math.round(cam.x / 6)].join(); if (key === paintBar.k || !w) return; paintBar.k = key; if (bc.width !== w * r) { bc.width = w * r; bc.height = h * r; } bg.setTransform(r, 0, 0, r, 0, 0); bg.clearRect(0, 0, w, h);
      function X(v) { return 16 + v / W * (w - 32); } bg.lineCap = 'round'; bg.strokeStyle = '#2f7de1'; bg.lineWidth = 6; bg.beginPath(); bg.moveTo(16, h / 2); bg.lineTo(w - 16, h / 2); bg.stroke();
      PL.forEach(function (p) { bg.fillStyle = done.indexOf(p.slug) >= 0 ? '#43b04a' : '#fff'; bg.strokeStyle = '#2b2b2b'; bg.lineWidth = 2.5; bg.beginPath(); bg.arc(X(p.x), h / 2, w > 420 ? 7 : 5, 0, 7); bg.fill(); bg.stroke(); });
      bg.strokeStyle = '#e8392c'; bg.lineWidth = 5; var a = X(cam.x), b = X(cam.x + 1600); bg.beginPath(); bg.rect(a, 6, b - a, h - 12); bg.stroke(); if (document.activeElement !== range) range.value = cam.x / (W - 1600) * 1000; document.querySelectorAll('.map-go').forEach(function (b, i) { b.style.visibility = (i ? cam.x > W - 1605 : cam.x < 5) ? 'hidden' : ''; });
    }
    [['left', -1, 'Further back in time', 'M34 20H8M19 8L7 20l12 12'], ['right', 1, 'Nearer to now', 'M6 20h26M21 8l12 12-12 12']].forEach(function (a) { var b = document.createElement('button'); b.type = 'button'; b.className = 'hd-round map-go ' + a[0]; b.setAttribute('aria-label', a[2]); b.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + a[3] + '" fill="none" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; b.onclick = function () { HD.poke(); HD.sound('whoosh'); slide((want === null ? cam.x : want) + a[1] * 1150); }; document.querySelector('main').appendChild(b); });
    var grown = document.createElement('a'); grown.className = 'map-grown'; grown.href = '../grown-ups/'; grown.textContent = 'Grown-ups'; document.querySelector('main').appendChild(grown);

    HD.hint(function () { if (busy || want !== null) return null; var n = PL.filter(function (p) { return done.indexOf(p.slug) < 0 && Math.abs(p.x - cam.x - 800) < 640; }).sort(function (a, b) { return Math.abs(a.x - cam.x - 800) - Math.abs(b.x - cam.x - 800); })[0]; return n ? { tap: [n.x, G - 60] } : null; });
    var n = PL.filter(function (p) { return done.indexOf(p.slug) >= 0; }).length;
    if (back && done.indexOf(back.slug) >= 0) { if (!q.get('quiet')) { HD.cheer(start); maya.cheer(); theo.cheer(); } HD.say(n >= PL.length ? 'You found every picture on the Big Timeline! You are a master history detective!' : 'Another picture for the Big Timeline! Where shall we go next?'); }
    else HD.say(seen ? 'Where shall we go today? Pick any door!' : 'This is our Big Timeline. Walk this way to go back in time. Pick any door!');
    if (!seen && !back) { maya.pose({ lh: [-130, -240], mouth: 'grin' }); HD.wait(5000).then(function () { maya.pose({ lh: null, mouth: 'smile' }); }); }
    if (!seen) { HD.store.set(function (d) { d.met = true; }); }
    HD.mapReady = true;
  });
})();
