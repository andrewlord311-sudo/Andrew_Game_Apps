/* History Detectives: how every place runs.
   HD.place({slug, L:{id:'words'}, ask, steps:[async fn(ctx)...], clues, stick})
   Order: ask (in the den) -> draw the magic door -> the ride back through time -> your steps -> clues -> stick it on the Big Timeline.

   L: every spoken line, by id. ctx.say('id') or ctx.say('maya:id') / ('theo:id') when it is the child talking. The recordings will use these ids.
   ask: { thing: art shown in the den, q:'line id' (Maya's question), guess:'line id' (Theo's wrong guess), guessPic: function drawing his idea (about 170 x 130), go:'line id' }
   ctx (in steps): everything in HD, plus
     ctx.scene({key, sky, ground.., world, maya:[x,y,sc], theo:[x,y,sc]}) clears the stage, draws the backdrop, returns {maya, theo}
     ctx.look([{a:actor, label, say:'line id', act: async fn}], {min, next}) free exploring: tap each ringed thing; the children run to it
     ctx.next(soft) waits for the big green arrow
     ctx.good(x,y) a small well done
   clues: { say:'line id', cards:[{art, label, say:'line id', real:true|false, why:'line id if not real'}] } three real, one that could not exist yet
   stick: { say:'line id' (the answer to Theo's guess), end:'line id', quiet:true for a gentle ending with no confetti, guessPic only if there is no ask }
   ?step=3 starts at a step (0 ask, 1 door, 2 ride, 3 your first), ?fast=8 speeds everything up silently for tests. */
(function () {
  var HD = window.HD, NOW = new Date().getFullYear(), q = new URLSearchParams(location.search), def, idx = 0, nextBtn, bar;
  var svg = function (d, w) { return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + (w || 6) + '" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var dark = function (d) { return svg(d, 4).replace('#fff', '#2b2b2b'); };
  HD.shell = function (o) {
    document.documentElement.classList.add('hd-page'); var app = document.createElement('main'); document.body.appendChild(app);
    app.innerHTML = '<h1 class="hd-sr"></h1>'; app.firstChild.textContent = o.title; var st = document.createElement('div'); app.appendChild(st);
    var top = document.createElement('nav'); top.className = 'hd-top'; top.setAttribute('aria-label', 'Controls');
    top.innerHTML = '<a class="hd-round" href="' + (o.home || '../../detectives/') + '" aria-label="' + (o.homeLabel || 'Back to the Big Timeline') + '">' + dark('M5 20L20 6l15 14M10 17v17h20V17M17 34v-9h6v9') + '</a><ol class="hd-steps" aria-hidden="true"></ol><button type="button" class="hd-round" id="hd-mute"></button>';
    app.appendChild(top); bar = top.querySelector('.hd-steps');
    var m = top.querySelector('#hd-mute'), show = function () { m.setAttribute('aria-label', HD.muted() ? 'Sound on' : 'Sound off'); m.innerHTML = HD.muted() ? dark('M6 15v10h7l9 8V7l-9 8zM28 15l8 10M36 15l-8 10') : dark('M6 15v10h7l9 8V7l-9 8zM28 14q5 6 0 12'); };
    m.onclick = function () { HD.mute(!HD.muted()); show(); }; show();
    nextBtn = document.createElement('button'); nextBtn.type = 'button'; nextBtn.className = 'hd-next'; nextBtn.hidden = true; nextBtn.setAttribute('aria-label', 'Go on'); nextBtn.innerHTML = svg('M6 20h26M21 8l12 12-12 12'); app.appendChild(nextBtn);
    if (o.turn !== false) { var tn = document.createElement('div'); tn.className = 'hd-turn'; tn.innerHTML = '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="13" width="32" height="17" rx="4" fill="#8fd0fa" stroke="#2b2b2b" stroke-width="3"/><path d="M10 8q10-7 20 0M26 3l5 6-7 1" fill="none" stroke="#e8392c" stroke-width="3" stroke-linecap="round"/></svg>Bigger if you turn me'; app.appendChild(tn); }
    return HD.start(st).then(function () { HD.setFace('maya', HD.artCanvas(HD.art('face-m', [-105, -350, 105, -190], function () { HD.figure(HD.MAYA, { mouth: 'grin' }); }), 90)); HD.setFace('theo', HD.artCanvas(HD.art('face-t', [-105, -365, 105, -205], function () { HD.figure(HD.THEO, { mouth: 'grin' }); }), 90)); [['maya', HD.MAYA, -350], ['theo', HD.THEO, -365]].forEach(function (f) { HD.setFace(f[0] + '.sad', HD.artCanvas(HD.art('sad-' + f[0], [-105, f[2], 105, f[2] + 160], function () { HD.figure(f[1], { mouth: 'sad' }); }), 90)); }); });
  };
  var lastTheo = null;
  HD.next = function (soft) {
    var th = lastTheo; if (th && th.on && th.x > 1340 && th.x < 1640 && th.y > 700) HD.move(th, { x: 1290 }, 420); // out from behind the button
    var alive = HD.alive(); nextBtn.hidden = false; nextBtn.classList.toggle('soft', !!soft);
    return new Promise(function (ok) { nextBtn.onclick = function () { HD.poke(); nextBtn.hidden = true; nextBtn.onclick = null; HD.sound('snap'); if (alive()) ok(); }; });
  };
  HD.noNext = function () { nextBtn.hidden = true; nextBtn.onclick = null; };

  var ctx = Object.create(HD);
  ctx.say = function (id) { var m = /^(maya|theo):(.*)$/.exec(id), key = m ? m[2] : id, words = def.L[key]; if (!words) { console.error('no line called ' + key); words = ''; } return HD.say(words, { who: m && m[1] + ((def.sad || []).indexOf(key) >= 0 ? ' sad' : '') }); };
  ctx.scene = function (o) {
    HD.clear(); HD.noNext(); if (o.den) HD.den(); else HD.backdrop(def.slug + '-' + o.key, o);
    var r = {}; if (o.maya) r.maya = HD.maya({ x: o.maya[0], y: o.maya[1], sc: o.maya[2] || .75, z: o.maya[3] || 40 }); if (o.theo) r.theo = HD.theo({ x: o.theo[0], y: o.theo[1], sc: o.theo[2] || .75, z: o.theo[3] || 40, face: -1 }); lastTheo = r.theo; return r;
  };
  ctx.good = function (x, y) { HD.sound('ding'); HD.puff('star', x === undefined ? 800 : x, y === undefined ? 400 : y, { n: 9, spread: 90, push: 380, up: 200, fall: 260, life: 900, z: 90 }); };
  ctx.look = function (finds, o) {
    o = o || {}; var left = finds.slice(), got = 0, busy = false, gone = false, kids = o.kids || {}, y = o.y, alive = HD.alive(), min = o.min === undefined ? Math.max(1, finds.length - 1) : o.min;
    return new Promise(function (ok) {
      var hs = [];
      function hint() { HD.hint(function () { return !busy && left.length ? { tap: left[0].a } : null; }); }
      finds.forEach(function (f) {
        var h = HD.hot(f.a, f.label, { tap: function () {
          if (busy || gone) return; busy = true; HD.sound('pop'); var c = HD.centre(f.a), run = [], want = f.stand || c.x;
          if (kids.maya) { run.push(kids.maya.walk(want - 105 < 70 ? want + 105 : want - 105)); } if (kids.theo) run.push(kids.theo.walk(want + 105 > 1530 + (HD.cam.x || 0) ? want - 215 : want + 105));
          Promise.all(run).then(function () { if (!alive() || gone) return; if (kids.maya) kids.maya.face(c.x < kids.maya.x ? -1 : 1).pose({ mouth: 'wow' }); if (kids.theo) kids.theo.face(c.x < kids.theo.x ? -1 : 1).pose({ mouth: 'wow' }); return Promise.all([f.act && f.act(f.a), ctx.say(f.say)]); }).then(function () {
            if (!alive() || gone) return; if (kids.maya) kids.maya.pose({ mouth: 'smile' }); if (kids.theo) kids.theo.pose({ mouth: 'smile' }); busy = false;
            if (left.indexOf(f) >= 0) { left = left.filter(function (k) { return k !== f; }); got++; h.ring = false; ctx.good(c.x, c.y); if (!f.noTick) HD.pop(HD.add({ art: HD.pics.tick, x: c.x + Math.min(c.w * .4, 120), y: c.y - Math.min(c.h * .4, 130), z: 65, sx: .9 }), 250); }
            if (got >= min && nextBtn.hidden || !left.length) HD.next(left.length > 0).then(function () { gone = true; HD.hint(null); hs.forEach(HD.unhot); ok(); });
          });
        } }); hs.push(h);
      });
      if (!alive()) return; hint();
    });
  };

  // ---- 1. The question, in the den
  function ask() {
    var d = def.ask, k = ctx.scene({ den: 1, maya: [330, 830, 1], theo: [1270, 830, 1] }), th;
    return HD.wait(300).then(function () { th = HD.add({ art: d.thing, x: 800, y: d.y || 500, z: 20, sx: d.sc || 1 }); HD.pop(th); k.maya.pose({ rh: [120, -230], mouth: 'wow' }); return ctx.say('maya:' + d.q); })
      .then(function () { k.maya.pose({ rh: null, mouth: 'smile' }); k.theo.pose({ mouth: 'grin', lh: [-85, -330], rh: [85, -330] }); HD.jump(k.theo, 40); k.theo.bubble(d.guessPic, 0, { think: true, side: 'left', key: def.slug + '-guess' }); return ctx.say('theo:' + d.guess); })
      .then(function () { k.theo.pose({ lh: null, rh: null }); return HD.next(); });
  }
  // ---- 2. Draw a door with the magic crayon: any scribble will do
  function door() {
    var k = ctx.scene({ den: 1, maya: [270, 830, 1], theo: [1330, 830, 1] }), pen = HD.add({ art: HD.pics.crayon, x: 640, y: 420, z: 60, rot: .5, idle: function (a, t) { if (!used) a.y = 420 + Math.sin(t / 300) * 12; } }), used = false, len = 0, last;
    HD.setPen = pen; ctx.say('maya:' + (def.ask.go || '_door'));
    var guide = HD.add({ z: 15, alpha: .55, art: HD.art('door-ghost', [-190, -580, 190, 20], function () { var p = [[-150, 0], [-150, -530], [150, -530], [150, 0]]; for (var i = 1; i < 4; i++) for (var n = 0; n < 9; n++) P(ln(mix(p[i - 1], p[i], n / 9), mix(p[i - 1], p[i], (n + .55) / 9)), { s: C.wallEdge, w: 9 }); }), x: 800, y: 800 });
    return new Promise(function (ok) {
      var pad = HD.scribble({ x: 470, y: 60, w: 660, h: 760, label: 'Draw a door', onMove: function (p, s) { used = true; pen.x = p[0]; pen.y = p[1]; var c = s[s.length - 1], b = c[c.length - 2]; if (b && b !== last) len += Math.hypot(p[0] - b[0], p[1] - b[1]); last = b; if (len > 900) fin(); }, onStroke: function () { if (len > 420) fin(); }, onKey: function () { fin(); } }), over = false;
      HD.hint(function () { return { path: [[650, 790], [650, 270], [950, 270], [950, 790]] }; });
      function fin() { if (over) return; over = true; HD.hint(null); setTimeout(function () { pad.stop(); HD.remove([guide, pen]); ok(); }, HD.fast ? 5 : 250); }
    }).then(function () {
      HD.sound('magic'); HD.puff('star', 800, 520, { n: 16, spread: 260, push: 420, up: 220, fall: 240, z: 60 }); var d = HD.add({ art: HD.pics.doorShut, x: 800, y: 800, z: 15 }); HD.pop(d); return HD.wait(800).then(function () { HD.sound('clunk'); HD.remove(d); HD.add({ art: HD.pics.doorOpen, x: 800, y: 800, z: 15 }); k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'wow' }); return HD.wait(350); });
    }).then(function () { return Promise.all([k.maya.walk(760, 900, 800), k.theo.walk(840, 900, 800)]); }).then(function () { return Promise.all([k.maya, k.theo].map(function (a) { return HD.move(a, { sx: a.sx * .4, sy: a.sy * .4, alpha: 0, y: 740 }, 450, 'in'); })); });
  }
  // ---- 3. The ride: the further back, the longer it takes. A post goes by for every hundred years.
  function ride() {
    var to = HD.placeOf(def.slug).year, gone = NOW - to, ms = Math.min(15000, 3000 + gone * 6), dist = 1700 + gone * 9, yr = NOW;
    HD.clear(); HD.noNext(); HD.scene = { top: '#a5dafb', bottom: '#69c06e' };
    HD.add({ z: 0, par: 0, art: HD.art('ride-sky', [-700, -500, 2300, 1400], function () { P(poly([-720, -520], [2320, -520], [2320, 760], [-720, 760]), { f: C.sky, w: 0 }); P(poly([-720, 720], [2320, 726], [2320, 1420], [-720, 1420]), { f: C.green, s: C.dkgreen, w: 8 }); }, { frames: 1 }) });
    var off = 0, things = [], spin = 0, alive = HD.alive();
    function put(art, at, y, z, sc, par) { things.push({ a: HD.add({ art: art, x: -900, y: y, z: z, sx: sc || 1 }), at: at, par: par || 1 }); }
    for (var c = 0; c < 6; c++) put(HD.pics.cloud, c * 420, 120 + (c * 97) % 170, 2, .8 + (c % 3) * .25, .25);
    HD.MILESTONES.forEach(function (m) { if (m.year >= to - 5) put(m.art, 900 + (NOW - m.year) * 9, m.y || 745, 10, m.sc || 1); });
    for (var h = 1; h * 100 <= gone; h++) (function (h) { put(HD.art('post' + h, [-100, -250, 100, 10], function () { P(ln([0, 0], [0, -120]), { s: C.timber, w: 18 }); P(poly([-88, -230], [88, -230], [88, -115], [-88, -115]), { f: '#ffffff', s: C.timber, w: 8, flat: true }); TX(h * 100, 0, -165, { size: 56, c: C.red }); TX('years ago', 0, -128, { size: 30 }); }, { frames: 1 }), 900 + h * 900, 850, 30, 1); })(h);
    var sled = HD.add({ x: 480, y: 560, z: 50, rot: 1.5, art: HD.pics.crayon }), m = HD.maya({ x: 690, y: 560, sc: .8, z: 52 }), t = HD.theo({ x: 860, y: 545, sc: .8, z: 51 });
    [m, t].forEach(function (a) { a.face(-1).pose({ mouth: 'grin', lh: [-86, -250], rh: [60, -150] }); }); sled.sx = sled.sy = 2.5;
    var sign = HD.add({ x: 800, y: 215, z: 80, paint: function (g) { g.font = '400 128px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; var s = Math.round(yr) < 1000 ? 'AD ' + Math.round(yr) : String(Math.round(yr)); g.lineWidth = 26; g.strokeStyle = '#fff'; g.strokeText(s, 0, 0); g.fillStyle = C.red; g.fillText(s, 0, 0); } });
    var u = 0, base = [sled.y, m.y, t.y];
    HD.sound('whoosh'); ctx.say(gone < 100 ? '_near' : '_far'); HD.next(true).then(function () { u = 1; });
    return new Promise(function (ok) {
      var over = false; HD.every(function (dt) {
        u = Math.min(1, u + dt / ms); var e = u < .5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 2) / 2; off = e * dist; yr = NOW - e * gone; spin += dt;
        things.forEach(function (k) { k.a.x = k.par < 1 ? ((k.at + off * k.par) % 2600) - 500 : 1000 - k.at + off; k.a.alpha = Math.abs(k.a.x - 800) < 1700 ? 1 : 0; });
        var b = HD.calm ? 0 : Math.sin(spin / 260) * 13; sled.y = base[0] + b; m.y = base[1] + b; t.y = base[2] + b; if (!HD.calm && Math.random() < .3) HD.puff('star', 1090, 530 + b, { n: 1, spread: 30, push: 60, up: 20, wind: 260, life: 600, z: 49 });
        if (u >= 1 && !over) { over = true; HD.noNext(); ctx.good(800, 200); HD.wait(1500).then(function () { if (alive()) ok(); }); return true; }
      });
    });
  }
  // ---- Clues: which of these could really be from then?
  function clues() {
    var c = def.clues, k = ctx.scene({ den: 1, maya: [170, 835, .8], theo: [1430, 835, .8] });
    var box = HD.add({ x: 480, y: 800, z: 12, art: HD.art('clue-box', [-190, -190, 190, 20], function () { P(poly([-165, 0], [-180, -130], [180, -130], [165, 0]), { f: C.straw, s: C.brown, w: 10 }); at(-20, -78, .62, function () { HD.drawMagnifier(1); }); P(ln([70, -80], [90, -55], [130, -105]), { s: C.dkgreen, w: 13 }); }) });
    var bin = HD.add({ x: 1120, y: 800, z: 12, art: HD.art('clue-bin', [-190, -190, 190, 20], function () { P(poly([-150, 0], [-175, -130], [175, -130], [150, 0]), { f: C.pink, s: C.red, w: 10 }); P(ell(0, -66, 46), { f: C.white, w: 6, flat: true }); P(ln([0, -66], [0, -96]), { w: 7 }); P(ln([0, -66], [22, -58]), { w: 7 }); P(ln([-100, -90], [-64, -46]), { s: C.red, w: 12 }); P(ln([-64, -90], [-100, -46]), { s: C.red, w: 12 }); P(ln([64, -90], [100, -46]), { s: C.red, w: 12 }); P(ln([100, -90], [64, -46]), { s: C.red, w: 12 }); }) });
    k.maya.pose({ mouth: 'grin' }); k.theo.pose({ mouth: 'grin' }); var i = 0;
    return ctx.say(c.say).then(function () { HD.wait(500).then(function () { HD.wobble(box); }); HD.wait(2600).then(function () { HD.wobble(bin); }); return ctx.say('_sort'); }).then(function one() {
      if (i >= c.cards.length) return HD.wait(300); var card = c.cards[i++];
      var a = HD.add({ x: 800, y: 330, z: 30, sx: 1, art: HD.art('card-' + def.slug + i, [-190, -165, 190, 165], function () { HD.draw.paperCard(350, 300); card.pic(); }) }); a.sx = a.sy = 1.05; HD.pop(a);
      var said = ctx.say(card.say), tries = 0;
      return HD.drag({ items: [a], labels: [card.label], targets: [box, bin], targetLabels: ['A real clue from then', 'It could not be from then'], near: 220, showTargets: true, accept: function (it, tg) { return tg === (card.real ? box : bin); },
        onMiss: function () { tries++; k.theo.pose({ mouth: 'oh' }); ctx.say(card.real ? '_couldbe' : card.why); },
        at: function (it, tg) { return [tg.x, tg.y - 150]; },
        onDrop: function () { k.maya.pose({ mouth: 'grin' }); HD.move(a, { sx: .3, sy: .3, alpha: 0, y: 720 }, 420, 'in'); ctx.good(card.real ? 480 : 1120, 690); return card.real ? HD.wait(650) : ctx.say(card.why); } }).then(function () { HD.remove(a); return one(); });
    });
  }
  // ---- The Big Timeline: put the picture in the right gap
  function stick() {
    var s = def.stick, me = HD.placeOf(def.slug), k = ctx.scene({ den: 1, maya: [150, 850, .72], theo: [1450, 850, .72] });
    if (!me || !me.year) return finish(k);
    var pic = (def.ask && def.ask.guessPic) || s.guessPic, guess = pic && k.theo.bubble(pic, 0, { think: true, side: 'left', key: def.slug + '-guess', sc: .8 });
    return ctx.say(s.say).then(function () {
      HD.remove(guess); k.theo.pose({ mouth: 'grin' });
      var all = HD.PLACES.filter(function (p) { return p.slug !== me.slug && Math.abs(p.year - me.year) > 8; }), before = all.filter(function (p) { return p.year < me.year; }), after = all.filter(function (p) { return p.year > me.year; });
      var pick = [], b = before.slice(-6), a = after.slice(0, 7); function some(l, n) { if (l.length <= n) return l; var o = []; for (var i = 0; i < n; i++) o.push(l[Math.round(i * (l.length - 1) / Math.max(1, n - 1))]); return o; }
      pick = some(b, Math.min(2, b.length)); pick = pick.concat(some(a, 4 - pick.length)); if (pick.length < 4) pick = some(b, 4 - a.length).concat(a);
      if (pick.filter(function (p) { return p.year === 2026; }).length === 0) pick = pick.slice(0, 4);
      var n = pick.length, X0 = 190, step = 1220 / n, cards = [];
      HD.add({ x: 0, y: 0, z: 14, art: HD.art('strip-' + me.slug, [40, 60, 1560, 560], function () { P(poly([70, 90], [1530, 90], [1530, 520], [70, 520]), { f: '#ffffff', w: 9, flat: true }); P(ln([110, 440], [1480, 440]), { s: C.blue, w: 11 }); P(ln([1440, 412], [1486, 440], [1440, 468]), { s: C.blue, w: 11 }); [95, 800, 1505].forEach(function (x) { dot(x, 96, 13, C.red); }); TX('LONG AGO', 120, 150, { size: 42, c: C.red, anchor: 'start' }); TX('NOW', 1490, 150, { size: 46, c: C.dkgreen, anchor: 'end' }); }, { frames: 1 }) });
      pick.forEach(function (p, i) { var x = X0 + step * (i + .5); cards.push([HD.add({ x: x, y: 330, z: 16, sx: .72, art: HD.stickerArt(p.slug) }), label(p.when, x, 498)]); if (i && p.year - pick[i - 1].year > 500) skip(X0 + step * i); });
      var gaps = [], right = pick.filter(function (p) { return p.year < me.year; }).length;
      for (var i = 0; i <= n; i++) { var gx = X0 + step * i; gaps.push(HD.add({ x: gx, y: 330, z: 15, i: i, art: HD.art('gap', [-48, -100, 48, 120], function () { for (var q = 0; q < 6; q++) { P(ln([-34, -84 + q * 32], [-34, -66 + q * 32]), { s: C.grey, w: 6 }); P(ln([34, -84 + q * 32], [34, -66 + q * 32]), { s: C.grey, w: 6 }); } }, { frames: 1 }) })); }
      var it = HD.add({ x: 800, y: 655, z: 40, sx: .85, art: HD.stickerArt(me.slug) }), tag = label(me.when, 800, 790, 58, 41, C.red); HD.pop(it); tag.idle = function () { tag.x = it.x; tag.y = it.y + 148 * it.sy / .95; };
      ctx.say('_where'); var saidMiss = 0;
      return HD.drag({ items: [it], labels: [me.name + ', ' + me.when], targets: gaps, targetLabels: gaps.map(function (g, i) { return i === 0 ? 'Before ' + pick[0].when : i === n ? 'After ' + pick[n - 1].when : 'Between ' + pick[i - 1].when + ' and ' + pick[i].when; }), near: 170, accept: function (x, g) { return g.i === right; }, at: function (x, g) { return [g.x, 330]; },
        onMiss: function (x, g) { k.theo.pose({ mouth: 'oh' }); ctx.say(g.i < right ? '_later' : '_earlier'); },
        onDrop: function () { HD.move(it, { sx: .72, sy: .72 }, 200); cards.forEach(function (c, i) { var d = i < right ? -46 : 46; HD.move(c[0], { x: c[0].x + d, sx: .56, sy: .56 }, 300); HD.move(c[1], { x: c[1].x + d }, 300); }); k.theo.pose({ mouth: 'smile' }); gaps.forEach(function (g) { if (g.i !== right) g.alpha = 0; }); ctx.good(it.x, 330); HD.store.set(function (d) { if (d.done.indexOf(me.slug) < 0) d.done.push(me.slug); }); } });
    }).then(function () { return finish(k); });
    // a wavy break in the line: more than five hundred years are left out here
    function skip(x) { HD.add({ x: x, y: 440, z: 15, art: HD.art('skip', [-50, -40, 50, 40], function () { P(poly([-30, -16], [30, -16], [30, 16], [-30, 16]), { f: '#ffffff', s: '#ffffff', w: 4, flat: true }); [-12, 12].forEach(function (d) { P(cr([[d - 8, 30], [d + 8, 10], [d - 8, -10], [d + 8, -30]]), { s: C.blue, w: 8 }); }); }, { frames: 1 }) }); }
    function label(t, x, y, size, z, c) { return HD.add({ x: x, y: y, z: z || 17, art: HD.art('lab-' + t + (size || 0), [-170, -60, 170, 26], function () { TX(t, 0, 0, { size: size || 42, c: c || C.ink, edge: '#ffffff' }); }) }); }
  }
  // The two labs have no year: three pictures to remember them by, then a badge
  function recall(k) {
    var r = def.stick.recall; if (!r) return Promise.resolve(k);
    var cs = r.cards.map(function (c, i) { var a = HD.add({ x: 440 + i * 360, y: 420, z: 30, ringR: 150, art: HD.art('recall-' + def.slug + i, [-150, -150, 150, 150], function () { HD.draw.paperCard(270, 270); c.pic(); }) }); HD.pop(a); return { a: a, label: c.label, say: c.say, act: function (x) { HD.sound('ding'); return HD.wobble(x); } }; });
    return ctx.say(r.say).then(function () { return ctx.look(cs, { min: 3 }); }).then(function () {
      k = ctx.scene({ den: 1, maya: [150, 850, .72], theo: [1290, 850, .72] }); var b = HD.add({ x: 800, y: 420, z: 30, sx: 1.25, art: HD.art('badge', [-150, -150, 150, 210], function () { [-1, 1].forEach(function (s) { P(poly([s * 20, 80], [s * 80, 60], [s * 100, 196], [s * 62, 168], [s * 30, 200]), { f: C.red, w: 8 }); }); P(bumpy(0, 0, 128, 128, .07, 14), { f: C.yellow, s: C.orange, w: 10 }); P(ell(0, 0, 92), { f: '#ffffff', w: 7 }); at(-14, -14, .7, function () { HD.drawMagnifier(1); }); }) });
      HD.sound('fanfare'); HD.pop(b); ctx.good(800, 420); return ctx.say('_badge').then(function () { return k; });
    });
  }
  function finish(k) { return recall(k).then(done); }
  function done(k) {
    HD.store.set(function (d) { if (d.done.indexOf(def.slug) < 0) d.done.push(def.slug); d.at = def.slug; });
    if (!def.stick.quiet) { HD.cheer(); if (k.maya) k.maya.cheer(); if (k.theo) k.theo.cheer(); } return ctx.say(def.stick.end).then(function () { return HD.next(); }).then(function () { HD.done = true; if (!HD.fast) location.href = '../../detectives/?at=' + def.slug + (def.stick.quiet ? '&quiet=1' : ''); });
  }
  HD.finish = finish;

  var COMMON = { _door: 'Let’s find out! Help me draw a magic door.', _near: 'Back to when some grandparents and great-grandparents were young!', _far: 'Back, back, back! Every post we pass is a hundred years.', _couldbe: 'Hmm. I think people did have those then. It could be a real clue!', _sort: 'Real clue? Yellow box. Not from back then? Pink box. Drag it!', _where: 'Drag our picture to its place on the Big Timeline.', _badge: 'You’ve won a detective badge!', _later: 'Not that far back! It happened later than that.', _earlier: 'It was longer ago than that! Try nearer to long ago.' };
  HD.COMMON = COMMON;
  HD.place = function (d) {
    def = HD.def = d; for (var k in COMMON) if (!d.L[k]) d.L[k] = COMMON[k]; var me = HD.placeOf(d.slug); HD.idOf = function (text) { for (var k in d.L) if (d.L[k] === text) return (COMMON[k] === text ? 'common/' : d.slug + '/') + k.replace(/^_/, ''); };
    var steps = []; if (d.ask) steps.push(ask); if (d.ask && me.year) steps.push(door, ride); if (d.steps) steps = steps.concat(d.steps); if (d.clues) steps.push(clues); if (d.stick) steps.push(stick); HD.stepCount = steps.length;
    HD.shell({ title: me.name }).then(function () {
      steps.forEach(function () { bar.appendChild(document.createElement('li')); }); idx = Math.min(steps.length - 1, +q.get('step') || 0);
      (function go() { if (idx >= steps.length) return; [].forEach.call(bar.children, function (li, i) { li.className = i < idx ? 'done' : i === idx ? 'now' : ''; }); HD.stepNow = idx; HD.hint(null); Promise.resolve(steps[idx](ctx)).then(function () { idx++; go(); }).catch(function (e) { console.error('step ' + idx, e); throw e; }); })();
    });
  };
  // A sticker is a picture about 200 wide and 200 high, with its middle at (0,0). Until it is drawn, a plain card stands in.
  HD.stickerArt = function (slug) { return HD.stickers[slug] || HD.art('st-' + slug, [-110, -110, 110, 110], function () { HD.draw.paperCard(170, 170, '#fff'); TX('?', 0, 34, { size: 110, c: C.grey }); }); };
  HD.sticker = function (slug, fn) { HD.stickers[slug] = HD.art('st-' + slug, [-115, -115, 115, 115], fn); };

  // Things that fly past on the ride, each at its true year.
  var A = HD.art;
  function wheel(x, y, r, c) { P(ell(x, y, r), { f: c || C.dkgrey, w: 6 }); dot(x, y, r * .28, C.tin); }
  HD.wheel = wheel;
  HD.MILESTONES = [
    { year: 2020, art: A('ms-car', [-150, -130, 150, 14], function () { P(cr([[-130, -26], [-126, -62], [-78, -72], [-48, -110], [40, -112], [78, -70], [124, -58], [132, -26], [-130, -26]]), { f: C.blue, w: 7 }); P(poly([-46, -74], [-30, -100], [32, -100], [56, -72]), { f: '#e4f3fa', w: 5 }); wheel(-78, -20, 25); wheel(76, -20, 25); }) },
    { year: 1969, y: 330, art: A('ms-rocket', [-60, -230, 60, 60], function () { P(tear(0, 46, 22, 70), { f: C.orange, s: C.red, w: 5 }); P(cr([[-34, 0], [-36, -110], [0, -215], [36, -110], [34, 0], [-34, 0]]), { f: '#f2f4f7', w: 7 }); P(ell(0, -112, 16), { f: C.sky, w: 6 }); P(poly([-34, -40], [-56, 8], [-34, 0]), { f: C.red, w: 6 }); P(poly([34, -40], [56, 8], [34, 0]), { f: C.red, w: 6 }); }) },
    { year: 1958, art: A('ms-bus', [-170, -210, 170, 14], function () { P(poly([-150, -22], [-150, -196], [146, -196], [150, -22]), { f: C.red, w: 8 }); for (var i = 0; i < 5; i++) { P(poly([-132 + i * 55, -178], [-90 + i * 55, -178], [-90 + i * 55, -132], [-132 + i * 55, -132]), { f: '#e4f3fa', w: 5 }); if (i < 4) P(poly([-132 + i * 55, -104], [-90 + i * 55, -104], [-90 + i * 55, -62], [-132 + i * 55, -62]), { f: '#e4f3fa', w: 5 }); } wheel(-92, -20, 27); wheel(88, -20, 27); }) },
    { year: 1930, art: A('ms-steam', [-200, -220, 200, 14], function () { P(poly([-60, -46], [-60, -120], [120, -120], [120, -46]), { f: C.dkgreen, w: 7 }); P(poly([-160, -40], [-160, -178], [-60, -178], [-60, -40]), { f: C.dkgreen, w: 8 }); P(poly([-140, -160], [-84, -160], [-84, -112], [-140, -112]), { f: '#e4f3fa', w: 5 }); P(poly([78, -120], [74, -178], [112, -178], [106, -120]), { f: C.ink, w: 6 }); P(cr([[92, -186], [70, -206], [30, -208]]), { s: C.grey, w: 16 }); wheel(-110, -28, 32, C.red); wheel(-20, -28, 32, C.red); wheel(70, -22, 25, C.red); P(ln([-110, -28], [-20, -28]), { s: C.tin, w: 9 }); }) },
    { year: 1909, y: 330, art: A('ms-plane', [-160, -90, 160, 70], function () { P(ln([-130, -56], [120, -62]), { s: C.straw, w: 17 }); P(ln([-130, 10], [120, 6]), { s: C.straw, w: 17 }); [-90, -30, 30, 90].forEach(function (x) { P(ln([x, -56], [x, 8]), { s: C.brown, w: 5 }); }); P(ln([-20, 0], [-140, -10]), { s: C.brown, w: 7 }); P(ell(0, -6, 16), { f: C.skin, w: 5 }); wheel(-30, 46, 16); wheel(40, 46, 16); }) },
    { year: 1850, art: A('ms-cart', [-190, -190, 190, 14], function () { P(cr([[60, -60], [76, -120], [130, -124], [160, -160], [178, -140], [160, -118], [158, -66], [60, -60]]), { f: C.brown, w: 7 }); [78, 100, 134, 152].forEach(function (x) { P(ln([x, -64], [x, 0]), { s: C.brown, w: 11 }); }); P(poly([-150, -58], [-150, -130], [-10, -130], [-10, -58]), { f: C.red, w: 7 }); P(ln([-10, -70], [70, -86]), { s: C.timber, w: 8 }); wheel(-112, -34, 34, C.straw); wheel(-44, -34, 34, C.straw); }) },
    { year: 1750, art: A('ms-ship', [-190, -300, 190, 14], function () { P(cr([[-160, -90], [-130, -14], [110, -14], [165, -96], [-160, -90]]), { f: C.brown, w: 8 }); [-70, 40].forEach(function (x) { P(ln([x, -92], [x, -285]), { s: C.timber, w: 11 }); P(cr([[x - 54, -262], [x + 50, -262], [x + 66, -200], [x + 54, -130], [x - 54, -130], [x - 40, -196], [x - 54, -262]]), { f: '#ffffff', w: 6 }); }); }) },
    { year: 1600, art: A('ms-house', [-140, -330, 140, 14], function () { HD.draw.wood(0, 0, 150, 210); }) },
    { year: 1400, art: A('ms-knight', [-110, -200, 110, 14], function () { P(poly([-56, -4], [-56, -110], [56, -110], [56, -4]), { f: C.grey, w: 7 }); P(poly([-56, -110], [-56, -140], [-30, -140], [-30, -118], [-12, -118], [-12, -140], [14, -140], [14, -118], [32, -118], [32, -140], [56, -140], [56, -110]), { f: C.grey, w: 7 }); P(ln([0, -140], [0, -192]), { w: 6 }); P(poly([0, -190], [60, -174], [0, -158]), { f: C.red, w: 5 }); }), sc: 1.3 },
    { year: 1090, art: A('ms-castle', [-170, -230, 170, 14], function () { P(poly([-120, 0], [-120, -170], [120, -170], [120, 0]), { f: C.stone, w: 8 }); [-130, 130].forEach(function (x) { P(poly([x - 26, 0], [x - 26, -205], [x + 26, -205], [x + 26, 0]), { f: C.stone, w: 8 }); }); P(cr([[-24, 0], [-24, -52], [0, -76], [24, -52], [24, 0]]), { f: C.ink, w: 5 }); [-60, 60].forEach(function (x) { P(ln([x, -128], [x, -92]), { w: 11 }); }); }), sc: 1.2 },
    { year: 800, art: A('ms-viking', [-190, -230, 190, 14], function () { P(cr([[-176, -128], [-140, -30], [0, -8], [140, -30], [178, -130]]), { f: C.brown, w: 8 }); P(ln([0, -20], [0, -220]), { s: C.timber, w: 10 }); P(poly([-80, -210], [80, -210], [92, -92], [-92, -92]), { f: '#fff', w: 7 }); [-54, 0, 54].forEach(function (x) { P(ln([x, -206], [x * 1.1, -96]), { s: C.red, w: 17 }); }); }) },
    { year: 450, art: A('ms-hut', [-140, -180, 140, 14], function () { P(poly([-90, 0], [-90, -66], [90, -66], [90, 0]), { f: C.soil, w: 7 }); P(poly([-126, -58], [0, -168], [126, -58]), { f: C.straw, s: C.bronze, w: 8 }); P(poly([-18, 0], [-18, -48], [18, -48], [18, 0]), { f: C.timber, w: 5 }); }) },
    { year: 130, art: A('ms-temple', [-180, -220, 180, 14], function () { P(poly([-150, -146], [0, -210], [150, -146]), { f: '#fff', w: 8 }); [-116, -58, 0, 58, 116].forEach(function (x) { P(poly([x - 13, -22], [x - 13, -146], [x + 13, -146], [x + 13, -22]), { f: '#fff', w: 6 }); }); P(poly([-158, 0], [-158, -24], [158, -24], [158, 0]), { f: C.stone, w: 7 }); }) }
  ];
})();
