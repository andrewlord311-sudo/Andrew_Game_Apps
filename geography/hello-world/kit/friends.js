/* Hello, World!: Melody, Barnaby and their balloon. The two hosts are the site's own drawings (/music/mascots.js), turned into sprites once.
     HD.mel({x,y,sc,pose}) / HD.barn({..}) -> actor (feet at x,y). actor.pose = 'cheer' changes the pose. .wear = 'coat'|'sun'|'rain' for Barnaby.   HD.balloon -> art with both in it */
(function () {
  var HD = window.HD, K = {}, POSE = ['idle', 'wave', 'point', 'cheer', 'think'];
  function load(id, svg, w, h) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { var c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(i, 0, 0, w, h); K[id] = c; ok(); }; i.onerror = ok;
    // The drawings repeat some attributes, which a page forgives and a picture file does not: let the page tidy them first.
    var d = document.createElement('div'); d.innerHTML = svg; var e = d.firstElementChild; e.setAttribute('width', w); e.setAttribute('height', h); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(e)); }); }
  HD.friendsReady = function () {
    var jobs = []; [['mel', MASCOTS.melody], ['barn', MASCOTS.barnaby]].forEach(function (m) { POSE.forEach(function (p) { jobs.push(load(m[0] + p, m[1]({ pose: p, mouth: p === 'cheer' ? .8 : .15 }), 400, 492)); }); jobs.push(load(m[0] + 'bust', m[1]({ bust: true, mouth: .3 }), 336, 340)); });
    return Promise.all(jobs).then(function () { HD.setFace('mel', K.melbust); HD.setFace('barn', K.barnbust); });
  };
  HD.pic = function (id) { return K[id]; };
  function friend(who) { return function (o) { var a = HD.add({ x: o.x, y: o.y, z: o.z || 30, sx: (o.flip ? -1 : 1) * (o.sc || 1), sy: o.sc || 1, pose: o.pose || 'idle', wear: o.wear, w: 0, h: 0 }), n = Math.random() * 9;
    a.paint = function (g, t) { var b = HD.calm ? 0 : Math.sin(t / 420 + n) * 3; g.fillStyle = 'rgba(28,22,66,.16)'; g.beginPath(); g.ellipse(0, 0, 70, 12, 0, 0, 7); g.fill(); g.drawImage(K[who + a.pose], -100, -238 + b, 200, 246 - b); if (a.wear) wear(g, a.wear, b); };
    a.cheer = function () { a.pose = 'cheer'; HD.jump(a, 46).then(function () { return HD.wait(900); }).then(function () { a.pose = 'idle'; }); }; return a; }; }
  HD.mel = friend('mel'); HD.barn = friend('barn');
  var W = {
    coat: HD.art('w-coat', [-90, -250, 90, 10], function () { P(blob([[-52, -96], [0, -104], [52, -96], [58, -40], [44, -18], [-44, -18], [-58, -40]]), { f: C.red }); [-74, -50, -28].forEach(function (y) { P(ell(0, y, 5), { f: C.yellow, lift: 3 }); }); P(blob([[-56, -116], [0, -98], [56, -116], [52, -94], [0, -80], [-52, -94]]), { f: C.yellow }); P(blob([[-62, -192], [-46, -232], [0, -244], [46, -232], [62, -192], [0, -204]]), { f: C.blue }); P(blob([[-66, -200], [0, -214], [66, -200], [64, -182], [0, -196], [-64, -182]]), { f: C.white }); P(bumpy(0, -240, 16, 14, .12, 7), { f: C.white }); }),
    sun: HD.art('w-sun', [-110, -260, 110, 10], function () { P(ell(0, -200, 88, 18), { f: C.straw }); P(blob([[-46, -202], [-38, -244], [0, -252], [38, -244], [46, -202]]), { f: C.straw }); P(blob([[-47, -214], [0, -206], [47, -214], [46, -200], [0, -194], [-46, -200]]), { f: C.red, flat: 1 }); }),
    rain: HD.art('w-rain', [-130, -330, 130, 10], function () { P(ln([72, -40], [72, -290]), { s: C.brown, w: 7 }); P(blob([[-60, -262], [-20, -312], [64, -324], [116, -290], [126, -250], [70, -262]]), { f: C.teal }); P(ln([64, -322], [70, -262]), { s: C.white, w: 4 }); })
  };
  function wear(g, w, b) { var a = W[w]; if (!a) return; g.drawImage(HD.sprite(a, 0), a.box[0], a.box[1] + b * .6, a.box[2] - a.box[0], a.box[3] - a.box[1]); }
  HD.balloon = function (o) { var a = HD.add(Object.assign({ z: 40, tapBox: [-70, -250, 70, 10], w: 0, h: 0 }, o)); a.paint = function (g, t) {
    var s = HD.sprite(BAL, 0), b = BAL.box, y = HD.calm ? 0 : Math.sin(t / 600) * 5; g.drawImage(K.melbust, -60, -92 + y, 62, 63); g.drawImage(K.barnbust, -2, -94 + y, 64, 65); g.drawImage(s, b[0], b[1] + y, b[2] - b[0], b[3] - b[1]); }; return a; };
  var BAL = HD.art('balloon', [-120, -300, 120, 20], function () {
    P(ln([-62, -130], [-42, -28]), { s: C.dkbrown, w: 4 }); P(ln([62, -130], [42, -28]), { s: C.dkbrown, w: 4 });
    var cols = [C.red, C.yellow, C.teal, C.yellow, C.red]; P(blob([[0, -290], [70, -268], [104, -206], [84, -146], [46, -104], [-46, -104], [-84, -146], [-104, -206], [-70, -268]]), { f: C.coral });
    P(blob([[0, -290], [38, -260], [56, -200], [44, -140], [26, -104], [-26, -104], [-44, -140], [-56, -200], [-38, -260]]), { f: C.yellow, lift: 3 }); P(blob([[0, -290], [16, -250], [22, -200], [16, -140], [9, -104], [-9, -104], [-16, -140], [-22, -200], [-16, -250]]), { f: C.teal, lift: 3 });
    P(poly([-54, -30], [54, -30], [44, 12], [-44, 12]), { f: C.tan }); P(ln([-50, -14], [50, -14]), { s: C.brown, w: 4 }); P(ln([-46, 0], [46, 0]), { s: C.brown, w: 4 }); P(poly([-60, -36], [60, -36], [58, -24], [-58, -24]), { f: C.brown });
  }, { res: 1.4 });
  HD.balloonArt = BAL;
  HD.starPath = function (x, y, r) { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; p.push((i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ',' + (y + Math.sin(a) * q).toFixed(1)); } return p.join('') + 'Z'; };
  HD.cloud = HD.art('cloud', [-120, -70, 120, 50], function () { P(blob([[-104, 24], [-92, -14], [-52, -20], [-28, -52], [22, -54], [48, -22], [92, -16], [104, 24], [0, 32]]), { f: C.white }); }, { res: 1.3 });
  HD.clouds = function (n, y0, y1, z) { for (var i = 0; i < n; i++) (function (i) { var a = HD.add({ art: HD.cloud, x: i * 1900 / n - 100, y: y0 + (i * 71 % 100) / 100 * (y1 - y0), z: z || 2, sx: .6 + (i * 37 % 10) / 14, alpha: .9 }), v = .006 + (i % 3) * .004; a.idle = function () { if (HD.calm) return; a.x += v * 16; if (a.x > 1800) a.x = -200; }; })(i); };
})();
