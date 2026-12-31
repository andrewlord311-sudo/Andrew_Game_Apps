/* Hello, World!: the stage (from History Detectives). One canvas, 1600 x 900 drawing units, with actors, movement, touch, captions, voice and a helping hand.
   Everything here belongs to the scene on show: HD.clear() ends it, and anything still waiting is quietly forgotten.

   HD.add({art, x, y, z, sx, rot, alpha, idle(a,t), par}) -> actor     HD.remove(actor)
   HD.move(actor, {x:.., y:..}, ms, 'ease'|'in'|'out'|'bounce'|'line') -> promise     HD.wait(ms) -> promise
   HD.say(text, {who:'mel'|'barn'}) -> promise when it has been read
   HD.tap(actor|[actors], label|[labels]) -> promise of the actor tapped
   HD.drag({items, targets, accept(item,target), onDrop(item,target), onMiss}) -> promise when every item is home
   HD.rub({x,y,w,h, need, axis:'x'|'y', label, onMove(0..1, dx, dy)}) -> promise   (pump, crank, scrub, press, blow)
   HD.hold({actor|x,y,w,h, ms, label, onHold(0..1)}) -> promise
   HD.trace(points, {onMove(0..1)}) -> promise   (follow a path with a finger)
   Set actor.ringR for a smaller ring, actor.tapBox [l,t,r,b] for a smaller touch area.
   Every one of these shows a hand doing the next right move, first at once and then whenever the child is stuck. */
(function () {
  var HD = window.HD, W = HD.W = 1600, H = HD.H = 900;
  var q = new URLSearchParams(location.search);
  HD.fast = +q.get('fast') || 0; HD.speed = HD.fast || 1;
  HD.calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv, g, root, dpr = 1, V = HD.view = { s: 1, x: 0, y: 0, w: 1, h: 1 }, actors = [], jobs = [], hots = [], t = 0, last = 0, epoch = 0;
  var cam = HD.cam = { x: 0, y: 0, shake: 0 };
  var hintFn = null, hintAt = 0, hintSince = 0, touched = 0;
  HD.scene = { top: '#fffdf6', bottom: '#fffdf6' };

  // ---- set up
  HD.start = function (el) {
    root = el; root.classList.add('hd-stage');
    root.innerHTML = '<canvas aria-hidden="true"></canvas><div class="hd-hots"></div>' +
      '<div class="hd-cap" aria-live="polite"><span class="hd-who" aria-hidden="true"></span><p></p><button type="button" class="hd-again" aria-label="Say it again"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 15v10h7l9 8V7l-9 8z" fill="#2b2250"/><path d="M27 14q5 6 0 12M31 10q9 10 0 20" fill="none" stroke="#2b2250" stroke-width="3.4" stroke-linecap="round"/></svg></button></div>';
    cv = root.querySelector('canvas'); g = cv.getContext('2d');
    root.querySelector('.hd-again').onclick = function () { if (lastSaid) speak(lastSaid.text, function () {}); poke(); };
    window.addEventListener('resize', fit); fit();
    // A picture drawn before the lettering font arrives would keep the wrong letters.
    var go = function () { requestAnimationFrame(tick); };
    var fonts = document.fonts ? Promise.race([document.fonts.load('40px "Fredoka One"'), new Promise(function (r) { setTimeout(r, 2500); })]) : Promise.resolve();
    return fonts.catch(function () {}).then(go);
  };
  function fit() {
    var w = root.clientWidth, h = root.clientHeight, cap = root.querySelector('.hd-cap').offsetHeight || 80;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var room = h - cap; V.w = w; V.h = h; V.s = Math.min(w / W, room / H);
    V.x = (w - W * V.s) / 2; V.y = Math.max(0, (room - H * V.s) * 0.55);
    HD.setScale(V.s * dpr);
  }
  HD.fit = function () { if (root) fit(); };
  HD.toClient = function (x, y, fixed) { var b = root.getBoundingClientRect(); return [b.left + V.x + (x - (fixed ? 0 : cam.x)) * V.s, b.top + V.y + (y - (fixed ? 0 : cam.y)) * V.s]; };
  function fromEvent(e) { var b = root.getBoundingClientRect(); return [(e.clientX - b.left - V.x) / V.s + cam.x, (e.clientY - b.top - V.y) / V.s + cam.y]; }

  HD.point = fromEvent;

  // ---- actors
  var born = 0;
  HD.add = function (a) {
    a.x = a.x || 0; a.y = a.y || 0; if (a.sx === undefined) a.sx = 1; if (a.sy === undefined) a.sy = Math.abs(a.sx);
    a.rot = a.rot || 0; if (a.alpha === undefined) a.alpha = 1; if (a.z === undefined) a.z = 10; a.n = born++; a.on = true; actors.push(a); return a;
  };
  HD.remove = function (a) { [].concat(a).forEach(function (b) { if (!b) return; b.on = false; actors = actors.filter(function (c) { return c !== b; }); hots.slice().forEach(function (h) { if (h.a === b) unhot(h); }); }); };
  HD.clear = function () { epoch++; actors = []; jobs = []; hots.slice().forEach(unhot); hintFn = null; HD.bot = null; cam.x = cam.y = cam.shake = 0; HD.scene = { top: '#fffdf6', bottom: '#fffdf6' }; HD.hush(); };
  HD.alive = function () { var e = epoch; return function () { return e === epoch; }; };

  // ---- time: jobs run every tick until they say they are done
  function job(fn) { jobs.push(fn); }
  HD.every = job;                                   // fn(dtMs, t) -> true when finished
  HD.now = function () { return t; };
  HD.wait = function (ms) { return new Promise(function (ok) { var left = ms; job(function (dt) { left -= dt; if (left <= 0) { ok(); return true; } }); }); };
  var EASE = { line: function (u) { return u; }, 'in': function (u) { return u * u; }, out: function (u) { return 1 - (1 - u) * (1 - u); }, ease: function (u) { return u < .5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 2) / 2; },
    bounce: function (u) { var c = 1.7; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); } };
  HD.move = function (a, to, ms, ease) {
    var from = {}, u = 0, e = EASE[ease || 'ease']; for (var k in to) from[k] = a[k];
    return new Promise(function (ok) { job(function (dt) { if (a.held && 'x' in to) { ok(a); return true; } u = Math.min(1, u + dt / Math.max(1, ms)); for (var k in to) a[k] = from[k] + (to[k] - from[k]) * e(u); if (u >= 1) { ok(a); return true; } }); });
  };
  HD.pop = function (a, ms) { var x = a.sx, y = a.sy; a.sx = x * .01; a.sy = y * .01; HD.sound('pop'); return HD.move(a, { sx: x, sy: y }, ms || 380, 'bounce'); };
  HD.jump = function (a, h) { var y = a.y, u = 0; h = h || 40; return new Promise(function (ok) { job(function (dt) { u = Math.min(1, u + dt / 420); a.y = y - Math.sin(u * Math.PI) * h; if (u >= 1) { a.y = y; ok(); return true; } }); }); };
  HD.wobble = function (a) { var r = a.rot, u = 0; return new Promise(function (ok) { job(function (dt) { u = Math.min(1, u + dt / 450); a.rot = r + Math.sin(u * 18) * .12 * (1 - u); if (u >= 1) { a.rot = r; ok(); return true; } }); }); };
  HD.shake = function (n) { if (!HD.calm) cam.shake = n || 14; };

  // ---- bits: smoke, sparks, drops, confetti
  var bit = {
    smoke: HD.art('bit-smoke', [-46, -46, 46, 46], function () { P(bumpy(0, 0, 32, 28, .14, 5), { f: C.grey }); }),
    steam: HD.art('bit-steam', [-46, -46, 46, 46], function () { P(bumpy(0, 0, 32, 28, .05, 5), { f: C.white }); }),
    drop: HD.art('bit-drop', [-14, -26, 14, 12], function () { P(tear(0, 4, 8, 20), { f: C.sea, lift: 2 }); }),
    star: HD.art('bit-star', [-26, -26, 26, 26], function () { P(HD.starPath(0, 0, 20), { f: C.yellow, lift: 3 }); }),
    dust: HD.art('bit-dust', [-30, -30, 30, 30], function () { P(bumpy(0, 0, 18, 15, .15, 5), { f: C.sand, lift: 3 }); }),
    sand: HD.art('bit-sand', [-10, -10, 10, 10], function () { P(ell(0, 0, 5), { f: C.sand, lift: 2 }); }),
    bubble: HD.art('bit-bubble', [-16, -16, 16, 16], function () { P(ell(0, 0, 10), { s: C.white, w: 3 }); }),
    leaf: HD.art('bit-leaf', [-18, -18, 18, 18], function () { P(tear(0, 10, 8, 24), { f: C.green, lift: 3 }); }),
    note: HD.art('bit-note', [-20, -40, 30, 20], function () { P(ell(0, 0, 11, 8), { f: C.ink, lift: 2 }); P(ln([10, 0], [10, -32], [22, -24]), { s: C.ink, w: 5 }); }),
    snow: HD.art('bit-snow', [-10, -10, 10, 10], function () { P(ell(0, 0, 6), { f: C.white, lift: 2 }); })
  };
  HD.RAINBOW.forEach(function (c, i) { bit['conf' + i] = HD.art('bit-conf' + i, [-14, -14, 14, 14], function () { P(poly([-8, -5], [8, -5], [8, 5], [-8, 5]), { f: c, lift: 2 }); }); });
  // HD.puff('smoke', x, y, {n, spread, up, fall, life, size, z}) : a burst. Call it on a timer for a stream.
  HD.puff = function (kind, x, y, o) {
    o = o || {}; var n = HD.calm ? Math.ceil((o.n || 5) / 2) : o.n || 5;
    for (var i = 0; i < n; i++) (function (i) {
      var k = kind === 'conf' ? 'conf' + i % 5 : kind, a = HD.add({ art: bit[k], x: x + (Math.random() - .5) * (o.spread || 40), y: y + (Math.random() - .5) * (o.spread || 40) * .4, z: o.z || 60, sx: (o.size || 1) * (.6 + Math.random() * .7), rot: Math.random() * 6 });
      var vx = (Math.random() - .5) * (o.push || 160) + (o.wind || 0), vy = -(o.up === undefined ? 120 : o.up) * (.6 + Math.random() * .8), life = (o.life || 1400) * (.7 + Math.random() * .6), u = 0, s0 = a.sx, spin = (Math.random() - .5) * 4;
      job(function (dt) { u += dt; var s = dt / 1000; a.x += vx * s; a.y += vy * s; vy += (o.fall || 0) * s; a.rot += spin * s; a.alpha = Math.min(1, 2.2 * (1 - u / life)); if (kind === 'smoke' || kind === 'steam') a.sx = a.sy = s0 * (1 + u / life); if (u >= life) { HD.remove(a); return true; } });
    })(i);
  };
  HD.cheer = function (x, y) { HD.sound('cheer'); HD.puff('conf', x === undefined ? cam.x + 800 : x, y === undefined ? 260 : y, { n: 34, spread: 500, push: 700, up: 380, fall: 620, life: 2300, z: 95 }); };

  // ---- drawing
  function draw(a) {
    if (a.alpha <= 0) return;
    var px = a.par === undefined ? 1 : a.par, x = a.x - cam.x * px, y = a.y - cam.y * px;
    g.save(); g.globalAlpha = Math.min(1, a.alpha); g.translate(x, y); if (a.rot) g.rotate(a.rot); g.scale(a.sx, a.sy);
    if (a.paint) a.paint(g, t); 
    var art = typeof a.art === 'function' ? a.art(a, t) : a.art;
    if (art) {
      var b = art.box; if (a.sx > 0 || true) {
        var l = x + Math.min(b[0] * a.sx, b[2] * a.sx), r = x + Math.max(b[0] * a.sx, b[2] * a.sx), far = Math.abs(a.rot) > .3 ? 400 : 0;
        if (r + far > -V.x / V.s - 20 && l - far < W + V.x / V.s + 20) g.drawImage(HD.sprite(art, HD.calm ? 0 : Math.floor(t / 260 + a.n * .37)), b[0], b[1], b[2] - b[0], b[3] - b[1]);
      }
    }
    g.restore();
  }
  function tick(now) {
    var dt = Math.min(60, now - (last || now)) * HD.speed; last = now; t += dt;
    var e = epoch; jobs.slice().forEach(function (j) { if (e !== epoch || jobs.indexOf(j) < 0) return; if (j(dt, t)) jobs = jobs.filter(function (k) { return k !== j; }); });
    actors.forEach(function (a) { if (a.idle && !a.held) a.idle(a, t); });
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = 1;
    var mid = V.y + H * V.s * .6; g.fillStyle = HD.scene.top; g.fillRect(0, 0, V.w, mid); g.fillStyle = HD.scene.bottom; g.fillRect(0, mid, V.w, V.h - mid);
    var sh = cam.shake; if (sh) cam.shake = sh < .5 ? 0 : sh * .93;
    g.translate(V.x + Math.sin(t * .09) * sh * V.s, V.y + Math.cos(t * .11) * sh * V.s); g.scale(V.s, V.s);
    actors.sort(function (a, b) { return a.z - b.z || a.n - b.n; }).forEach(draw);
    rings(); hand(); if (HD.veil > 0) veil(); place();
    requestAnimationFrame(tick);
  }
  // Clouds that close over the scene and open again: HD.veil goes 0 to 1
  function veil() { var v = HD.veil; g.fillStyle = '#fffdf7'; for (var i = 0; i < 40; i++) { var x = (i % 8) * 260 - 110 + (i * 53) % 90, y = Math.floor(i / 8) * 270 - 90 + (i * 37) % 80, r = 235 * Math.max(0, Math.min(1, v * 1.8 - ((i * 7) % 10) * .08)); if (r > 0) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } if (v >= .97) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillRect(0, 0, cv.width, cv.height); } }
  HD.fog = function (to) { var from = HD.veil || 0, u = 0; return new Promise(function (ok) { job(function (dt) { u = Math.min(1, u + dt / 520); HD.veil = from + (to - from) * u; if (u >= 1) { ok(); return true; } }); }); };
  function rings() {
    hots.forEach(function (h) {
      if (!h.ring) return; var c = centre(h), r = c.r * (1 + (HD.calm ? 0 : Math.sin(t / 280 + h.n) * .05));
      g.save(); g.translate(c.x - cam.x, c.y - cam.y); g.rotate(HD.calm ? 0 : t / 2600); g.setLineDash([26, 20]); g.lineCap = 'round';
      g.strokeStyle = '#fff'; g.lineWidth = 15; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
      g.strokeStyle = h.got ? '#43b04a' : '#f7b500'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.restore();
    });
  }
  function centre(h) {
    var a = h.a; if (!a.art && !a.tapBox) return { x: a.x + (a.w || 0) / 2, y: a.y + (a.h || 0) / 2, r: Math.max(a.w || 60, a.h || 60) / 2, w: a.w || 100, h: a.h || 100 };
    var art = typeof a.art === 'function' ? a.art(a, t) : a.art, b = a.tapBox || art.box, w = (b[2] - b[0]) * Math.abs(a.sx), hh = (b[3] - b[1]) * a.sy;
    return { x: a.x + (b[0] + b[2]) / 2 * a.sx, y: a.y + (b[1] + b[3]) / 2 * a.sy, r: a.ringR || Math.max(46, Math.min(170, Math.max(w, hh) * .5)), w: w, h: hh };
  }
  HD.centre = function (a) { return centre({ a: a }); };

  // ---- touch: an invisible button over each thing, so keyboards and screen readers work too
  var hn = 0;
  // On a small screen the touch areas are made bigger and can overlap: the thing really under (or nearest) the finger wins.
  function nearest(h, e, kind) {
    if (!e || !e.isTrusted && !e.clientX || kind === 'tap' && !e.detail) return h; // a key press
    function far(q) { var c = centre(q), r = q.b.getBoundingClientRect(); return Math.hypot(Math.max(0, Math.abs(e.clientX - r.left - r.width / 2) - c.w * V.s / 2), Math.max(0, Math.abs(e.clientY - r.top - r.height / 2) - c.h * V.s / 2)); }
    var best = h, d = far(h); if (!d) return h;
    hots.forEach(function (q) { if (q === h || !q.o[kind] || q.b.disabled || q.off) return; var r = q.b.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return; var f = far(q); if (f < d) { d = f; best = q; } }); return best;
  }
  function hot(a, label, o) {
    var b = document.createElement('button'), h = { a: a, b: b, n: hn++, ring: o.ring !== false, o: o };
    b.type = 'button'; b.setAttribute('aria-label', label); b.className = 'hd-hot'; root.querySelector('.hd-hots').appendChild(b); hots.push(h);
    if (o.tap) b.addEventListener('click', function (e) { poke(); var q = nearest(h, e, 'tap'); q.o.tap(q.a, e); });
    if (o.down) b.addEventListener('pointerdown', function (e) { poke(); var q = nearest(h, e, 'down'); try { q.b.setPointerCapture(e.pointerId); } catch (x) {} q.o.down(e, q); e.preventDefault(); });
    return h;
  }
  function unhot(h) { h.b.remove(); hots = hots.filter(function (k) { return k !== h; }); }
  HD.hot = hot; HD.unhot = unhot;
  function place() {
    hots.forEach(function (h) {
      var c = centre(h), min = 58 / V.s, w = Math.max(min, c.w), hh = Math.max(min, c.h), x = V.x + (c.x - cam.x - w / 2) * V.s, y = V.y + (c.y - cam.y - hh / 2) * V.s;
      var k = [x, y, w * V.s, hh * V.s].map(Math.round).join(); if (k === h.k) return; h.k = k;
      h.b.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; h.b.style.width = Math.round(w * V.s) + 'px'; h.b.style.height = Math.round(hh * V.s) + 'px';
    });
  }

  // ---- the helping hand
  var handArt = HD.art('hand', [-60, -20, 90, 170], function () {
    P(cr([[-8, 6], [4, -6], [16, 8], [18, 60], [34, 52], [46, 62], [60, 60], [70, 76], [72, 118], [54, 156], [10, 156], [-22, 116], [-40, 92], [-30, 80], [-10, 90], [-8, 6]]), { f: '#ffffff', s: C.ink, w: 6 });
    P(ln([18, 64], [20, 92]), { s: C.ink, w: 4 }); P(ln([44, 68], [45, 92]), { s: C.ink, w: 4 });
  }, { frames: 1 });
  function poke() { touched = t; hintSince = t; }
  HD.poke = poke;
  // spec: {tap:actor|[x,y]} · {drag:actor, to:actor|[x,y]} · {path:[[x,y]..]} (also for rubbing: there and back) · {hold:[x,y]}
  HD.hint = function (fn) { hintFn = fn; hintSince = t; hintAt = t + 700; touched = 0; };
  function pt(a) { return Array.isArray(a) ? a : (function (c) { return [c.x, c.y]; })(centre({ a: a })); }
  HD.nextMove = function () {                      // the bot that tests every place follows the same hints a child sees
    var h = hintFn && hintFn() || HD.bot && HD.bot(); if (!h) return null; // HD.bot: the answer, for the test robot only, where a hand would give a question away
    var pts = h.tap ? [pt(h.tap)] : h.hold ? [pt(h.hold)] : h.path ? h.path : [pt(h.drag), pt(h.to)];
    return { kind: h.tap ? 'tap' : h.hold ? 'hold' : h.path ? 'path' : 'drag', pts: pts.map(function (p) { return HD.toClient(p[0], p[1]); }) };
  };
  function hand() {
    if (!hintFn || !cv) return; var idle = t - hintSince; if (touched ? idle < 6500 : t < hintAt) return;
    var h = hintFn(); if (!h) return;
    var L = 2100, u = ((t - (touched ? hintSince + 6500 : hintAt)) % L) / L, p, press = 0, al = 1;
    if (h.tap || h.hold) { p = pt(h.tap || h.hold); press = h.hold ? (u > .2 && u < .85 ? 1 : 0) : (u > .45 && u < .62 ? 1 : 0); var off = press ? 0 : 26; p = [p[0] + off, p[1] + off]; }
    else {
      var pts = h.path || [pt(h.drag), pt(h.to)], v = Math.max(0, Math.min(1, (u - .15) / .62)); press = u > .1 && u < .8 ? 1 : 0; al = u > .9 ? (1 - u) * 10 : u < .06 ? u * 16 : 1;
      var len = 0, seg = []; for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); len += l; }
      var go = v * len; p = pts[0]; for (i = 0; i < seg.length; i++) { if (go <= seg[i] || i === seg.length - 1) { p = mix(pts[i], pts[i + 1], seg[i] ? Math.min(1, go / seg[i]) : 1); break; } go -= seg[i]; }
    }
    var k = Math.max(1, .5 / V.s) * (press ? .92 : 1);
    if (press) { g.save(); g.globalAlpha = .5 * al; g.strokeStyle = '#f7b500'; g.lineWidth = 8; g.beginPath(); g.arc(p[0] - cam.x, p[1] - cam.y, 34 * k, 0, 7); g.stroke(); g.restore(); }
    draw({ art: handArt, x: p[0] - 4 * k, y: p[1], sx: k, sy: k, rot: -.18, alpha: al, n: 0 });
  }

  // ---- things a child can do
  HD.tap = function (list, labels, o) {
    list = [].concat(list); labels = [].concat(labels || 'Tap'); o = o || {};
    return new Promise(function (ok) {
      var hs = list.map(function (a, i) { return hot(a, labels[i] || labels[0], { ring: o.ring, tap: function () { if (!hs) return; var k = hs; hs = null; k.forEach(unhot); if (!o.keepHint) hintFn = null; HD.bot = null; HD.sound('pop'); ok(a); } }); });
      HD.bot = function () { return { tap: o.right || list[0] }; }; if (o.hint !== false) HD.hint(function () { return { tap: o.right || list[0] }; });
    });
  };
  HD.drag = function (o) {
    var items = o.items.slice(), left = items.slice(), targets = o.targets.slice(), accept = o.accept || function () { return true; }, sel = null, ths = [], busy = 0;
    var near = o.near || 150;
    function goal(it) { return targets.filter(function (x) { return !x.full && accept(it, x); })[0]; }
    return new Promise(function (ok) {
      function drop(it, tg, h) {
        if (!it.on || left.indexOf(it) < 0) return;
        if (tg && !tg.full && accept(it, tg)) {
          left = left.filter(function (k) { return k !== it; }); unhot(h); if (o.once) tg.full = true; HD.sound('snap');
          var c = pt(tg), to = o.at ? o.at(it, tg) : c; HD.move(it, { x: to[0], y: to[1] }, 180, 'out');
          busy++; Promise.resolve(o.onDrop && o.onDrop(it, tg, left.length)).then(function () { busy--; if (!left.length && !busy) { ths.forEach(unhot); hintFn = null; ok(); } });
        } else { HD.sound('nope'); HD.move(it, { x: it.home[0], y: it.home[1] }, 320, 'out'); if ((tg || o.find) && o.onMiss) o.onMiss(it, tg); }
      }
      function choose(it, h) { if (sel) { sel.it.sx /= 1.12; sel.it.sy /= 1.12; } if (sel && sel.it === it) { sel = null; if (o.onPick) o.onPick(null); return; } sel = { it: it, h: h }; it.sx *= 1.12; it.sy *= 1.12; HD.sound('pop'); if (o.onPick) o.onPick(it); }
      // For games whose places are not simple boxes: o.find(item, fingerPoint) says which target a drop belongs to (or none).
      o.api = { targets: ths, selected: function () { return sel && sel.it; }, put: function (p) { if (!sel) return; var s = sel; choose(s.it, s.h); drop(s.it, o.find ? o.find(s.it, p) : null, s.h); } };
      items.forEach(function (it, i) {
        it.home = [it.x, it.y]; var z = it.z;
        hot(it, (o.labels && o.labels[i]) || 'Pick this up', { ring: o.ring, down: function (e, h) {
          var s = fromEvent(e), dx = it.x - s[0], dy = it.y - s[1], moved = 0; it.held = true; it.z = 80; if (o.onPick) o.onPick(it);
          function mv(ev) { var p = fromEvent(ev); it.x = p[0] + dx; it.y = p[1] + dy; moved = Math.max(moved, Math.hypot(p[0] - s[0], p[1] - s[1])); hintSince = t; if (o.onMove) o.onMove(it); }
          function up(ev) {
            h.b.removeEventListener('pointermove', mv); h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', up); it.held = false; it.z = z;
            if (moved * V.s < 9) { it.x = it.home[0]; it.y = it.home[1]; choose(it, h); return; }
            if (sel) choose(sel.it, sel.h);
            if (o.find) return drop(it, o.find(it, fromEvent(ev)), h);
            var c = pt(it), best = null, bd = 1e9; targets.forEach(function (x) { if (x.full) return; var p = centre({ a: x }), d = Math.max(0, Math.abs(c[0] - p.x) - p.w / 2) + Math.max(0, Math.abs(c[1] - p.y) - p.h / 2); if (d < bd) { bd = d; best = x; } });
            drop(it, bd < near ? best : null, h);
          }
          h.b.addEventListener('pointermove', mv); h.b.addEventListener('pointerup', up); h.b.addEventListener('pointercancel', up);
        } });
        // Keyboard: Enter picks up, Enter on a target puts down.
        hots[hots.length - 1].b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(it, hots.filter(function (h) { return h.a === it; })[0]); } });
      });
      targets.forEach(function (x, i) { var h = hot(x, (o.targetLabels && o.targetLabels[i]) || 'Put it here', { ring: !!o.showTargets, tap: function () { if (!sel) return; var s = sel; choose(s.it, s.h); drop(s.it, x, s.h); } }); h.b.style.zIndex = 0; ths.push(h); });
      hots.forEach(function (h) { if (items.indexOf(h.a) >= 0) h.b.style.zIndex = 2; });
      HD.hint(function () { var it = left.filter(function (k) { return goal(k); })[0]; return it && !it.held ? { drag: it, to: goal(it) } : null; });
    });
  };
  function pad(o, label, down, ring) { var a = o.actor || HD.add({ x: o.x, y: o.y, w: o.w, h: o.h, z: 1 }); return hot(a, label, { ring: ring, down: down }); }
  HD.rub = function (o) {
    var need = o.need || 2500, got = 0, done = false;
    return new Promise(function (ok) {
      function add(d, dx, dy) { if (done) return; got += d; if (o.onMove) o.onMove(Math.min(1, got / need), dx, dy); if (got >= need) { done = true; unhot(h); hintFn = null; ok(); } }
      var h = pad(o, o.label || 'Rub here', function (e) {
        var p = fromEvent(e); function mv(ev) { var n = fromEvent(ev), dx = n[0] - p[0], dy = n[1] - p[1]; p = n; hintSince = t; add(o.axis === 'x' ? Math.abs(dx) : o.axis === 'y' ? Math.abs(dy) : Math.hypot(dx, dy), dx, dy); }
        function up() { h.b.removeEventListener('pointermove', mv); h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', up); }
        h.b.addEventListener('pointermove', mv); h.b.addEventListener('pointerup', up); h.b.addEventListener('pointercancel', up);
      }, !!o.ring);
      h.b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); add(need / 8, o.axis === 'y' ? 0 : 60, o.axis === 'x' ? 0 : 60); } });
      HD.hint(function () { var c = centre(h), x = c.x, y = c.y, w = Math.min(c.w * .35, 150), v = Math.min(c.h * .35, 150); return { path: o.axis === 'x' ? [[x - w, y], [x + w, y], [x - w, y], [x + w, y]] : o.axis === 'y' ? [[x, y - v], [x, y + v], [x, y - v], [x, y + v]] : [[x - w, y - v], [x + w, y], [x - w, y], [x + w, y + v]] }; });
    });
  };
  HD.hold = function (o) {
    var ms = o.ms || 1500, got = 0, down = false;
    return new Promise(function (ok) {
      var h = pad(o, o.label || 'Press and hold', function () { down = true; function up() { down = false; h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', up); } h.b.addEventListener('pointerup', up); h.b.addEventListener('pointercancel', up); }, o.ring);
      h.b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); down = true; } }); h.b.addEventListener('keyup', function () { down = false; });
      job(function (dt) { if (down) { got += dt; hintSince = t; } else if (o.slip) got = Math.max(0, got - dt * o.slip); if (o.onHold) o.onHold(Math.min(1, got / ms), down); if (got >= ms) { unhot(h); hintFn = null; ok(); return true; } });
      HD.hint(function () { var c = centre(h); return down ? null : { hold: [c.x, c.y] }; });
    });
  };
  HD.trace = function (pts, o) {
    o = o || {}; var at = 0, wide = o.near || 95, all = [];
    for (var i = 1; i < pts.length; i++) { var n = Math.max(1, Math.round(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) / 22)); for (var k = 0; k < n; k++) all.push(mix(pts[i - 1], pts[i], k / n)); } all.push(pts[pts.length - 1]);
    var line = HD.add({ z: o.z || 40, paint: function (c) {
      c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([4, 26]); c.strokeStyle = o.colour || '#f7b500'; c.lineWidth = 13; c.beginPath(); all.slice(at).forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke();
      if (at > 0 && o.ink !== false) { c.setLineDash([]); c.strokeStyle = o.ink || C.red; c.lineWidth = o.width || 14; c.beginPath(); all.slice(0, at + 1).forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke(); }
    } });
    return new Promise(function (ok) {
      var done = false;
      function step(n) { if (done) return; at = Math.min(all.length - 1, at + n); if (o.onMove) o.onMove(at / (all.length - 1), all[at]); if (at >= all.length - 1) { done = true; unhot(h); hintFn = null; if (!o.keep) HD.remove(line); HD.remove(h.a); ok(line); } }
      var h = pad({ x: cam.x - 600, y: -200, w: 2800, h: 1300 }, o.label || 'Follow the dots', function (e) {
        function mv(ev) { var p = fromEvent(ev), n = 0; hintSince = t; while (!done && n++ < 60 && at < all.length - 1 && Math.hypot(p[0] - all[at + 1][0], p[1] - all[at + 1][1]) < wide) step(1); }
        function up() { h.b.removeEventListener('pointermove', mv); h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', up); }
        mv(e); h.b.addEventListener('pointermove', mv); h.b.addEventListener('pointerup', up); h.b.addEventListener('pointercancel', up);
      }, false);
      h.b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); step(Math.ceil(all.length / 8)); } });
      HD.hint(function () { return { path: all.slice(at) }; });
    });
  };
  // Free finger drawing: calls back with each stroke's points. Used for the magic door.
  HD.scribble = function (o) {
    var strokes = [], ink = HD.add({ z: 50, paint: function (c) { c.lineCap = c.lineJoin = 'round'; c.strokeStyle = C.red; c.lineWidth = 16; strokes.forEach(function (s) { c.beginPath(); s.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke(); }); } });
    var h = pad(o, o.label || 'Draw', function (e) {
      var s = [fromEvent(e)]; strokes.push(s); var n = 0;
      function mv(ev) { s.push(fromEvent(ev)); hintSince = t; if (n++ % 5 === 0) HD.sound('scribble'); if (o.onMove) o.onMove(s[s.length - 1], strokes); }
      function up() { h.b.removeEventListener('pointermove', mv); h.b.removeEventListener('pointerup', up); h.b.removeEventListener('pointercancel', up); if (o.onStroke) o.onStroke(strokes, s); }
      h.b.addEventListener('pointermove', mv); h.b.addEventListener('pointerup', up); h.b.addEventListener('pointercancel', up);
    }, false);
    h.b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (o.onKey) o.onKey(); } });
    return { stop: function () { unhot(h); HD.remove(ink); if (!o.actor) HD.remove(h.a); }, ink: ink };
  };

  // ---- captions and voice
  var lastSaid = null, sayN = 0, manifest = {}, voices = [];
  HD.voiceClips = function (base, list) { list.forEach(function (id) { manifest[id] = base + id + '.mp3'; }); };
  function getVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) {} }
  getVoices(); if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', getVoices);
  function best() { var v = voices.filter(function (k) { return /^en[-_]GB/i.test(k.lang); }); var good = ['Serena', 'Kate', 'Stephanie', 'Martha', 'Google UK English Female', 'Daniel']; for (var i = 0; i < good.length; i++) for (var j = 0; j < v.length; j++) if (v[j].name.indexOf(good[i]) >= 0) return v[j]; return v[0] || null; }
  var player = null;
  HD.hush = function (carryOn) { var n = ++sayN; if (!carryOn) waiting = []; else HD.wait(600).then(function () { if (n !== sayN) return; var w = waiting; waiting = []; w.forEach(function (d) { d(); }); }); // sound off in the middle of a line: the story still goes on
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} if (player) { player.pause(); player = null; } };
  // If a new line cuts off an old one (or a child presses say it again), whatever was waiting for the old line waits for the new one: the story never freezes.
  var waiting = [];
  function speak(text, done) {
    waiting.push(done); var mine = ++sayN, over = false, fin = function () { if (over || mine !== sayN) return; over = true; var w = waiting; waiting = []; w.forEach(function (d) { d(); }); };
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} if (player) { player.pause(); player = null; }
    var read = 900 + text.length * 58, id = HD.idOf && HD.idOf(text);
    if (HD.fast || HD.muted()) { HD.wait(HD.fast ? 200 : read).then(fin); return; }
    if (id && manifest[id]) { player = new Audio(manifest[id]); player.onended = fin; player.onerror = function () { HD.wait(read).then(fin); }; player.play().catch(function () { HD.wait(read).then(fin); }); HD.wait(read * 3).then(fin); return; }
    // Until the real recordings are made, the device's own British voice reads the words.
    if (window.speechSynthesis && window.SpeechSynthesisUtterance && HD.unlocked) {
      try { var u = new SpeechSynthesisUtterance(text), v = best(); if (v) u.voice = v; u.lang = 'en-GB'; u.rate = .92; u.pitch = 1.08; u.onend = function () { setTimeout(fin, 180); }; u.onerror = function () { HD.wait(read).then(fin); }; speechSynthesis.speak(u); HD.utter = u; HD.wait(read * 2.4 + 2500).then(fin); return; } catch (e) {}
    }
    HD.wait(read).then(fin);
  }
  HD.said = [];
  HD.say = function (text, o) {
    o = o || {}; var c = root.querySelector('.hd-cap'); c.className = 'hd-cap show ' + (o.who || 'teller'); c.querySelector('p').textContent = text; lastSaid = { text: text };
    if (HD.said.indexOf(text) < 0) HD.said.push(text);
    var alive = HD.alive(); return new Promise(function (ok) { speak(text, function () { if (alive()) ok(); }); });
  };
  HD.setFace = function (who, canvas) { var st = document.createElement('style'); st.textContent = '.hd-cap.' + who + ' .hd-who{background-image:url(' + canvas.toDataURL() + ')}'; document.head.appendChild(st); };
})();
