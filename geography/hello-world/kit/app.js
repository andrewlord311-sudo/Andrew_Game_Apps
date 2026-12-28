/* Hello, World!: how it all runs.
   HD.place({id, name, where:[lon,lat], cont:'af', L:{id:'words'}, stamp: art, steps:[async fn(ctx)], quiz:{q:'line', cards:[{art,label,say:'line',right:true}]}, idea:'line', more:['line','line','line']})
   HD.game({id, name, icon: art, L, steps:[async fn(ctx)]})
   ctx: everything in HD, plus say('id' | 'mel:id' | 'barn:id'), scene({sky, ground, back: art, mel:{x,y,sc}, barn:{..}}), next(), good(x,y), L
   Addresses: ?go=kenya opens a place or a game, &step=2 starts part way, &fast=8 runs silently and fast for tests. */
(function () {
  var HD = window.HD, q = new URLSearchParams(location.search), PL = HD.places = [], GA = HD.games = [], nextBtn, bar, homeBtn, houseBtn, run = 0, here = null;
  HD.place = function (d) { d.kind = 'place'; PL.push(d); }; HD.game = function (d) { d.kind = 'game'; GA.push(d); };
  HD.COMMON = {
    hello: 'Hello! Spin the world. Then tap a picture to fly there.', again: 'Where shall we go next?', all: 'You have been to all seven continents. What an explorer!', every: 'You have been to every single place. Your passport is full!',
    house: 'Spin the world and tap the place where you live. A grown-up can help.', housed: 'There is your house! Now every trip starts from home.', housewet: 'That is the sea! Tap some land.',
    passport: 'Your passport. Tap a stamp to remember what you found out.', empty: 'Fly somewhere to get your first stamp.', stamp: 'A stamp for your passport!', more: 'Tap a star to find out more.',
    af: 'This is Africa.', as: 'This is Asia, the biggest continent.', eu: 'This is Europe.', na: 'This is North America.', sa: 'This is South America.', oc: 'This is Oceania. Australia is here.', an: 'This is Antarctica, the coldest continent.',
    pacific: 'This is the Pacific Ocean, the biggest ocean.', atlantic: 'This is the Atlantic Ocean.', indian: 'This is the Indian Ocean.', southern: 'This is the Southern Ocean. It goes all round Antarctica.', arctic: 'This is the Arctic Ocean, the smallest ocean.', sea: 'This is a sea.'
  };
  function conts(done) { var c = {}; PL.forEach(function (p) { if (done.indexOf(p.id) >= 0) c[p.cont] = 1; }); return Object.keys(c).length; }
  function everywhere(done) { return PL.every(function (p) { return done.indexOf(p.id) >= 0; }); }
  function line(def, id) { return def && def.L[id] || HD.COMMON[id] || id; }
  function svg(d, w) { return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#2b2250" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function btn(cls, label, html, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = html; b.onclick = fn; return b; }
  function shell() {
    var top = document.createElement('div'); top.className = 'hd-top'; bar = document.createElement('ol'); bar.className = 'hd-steps'; bar.setAttribute('aria-hidden', 'true');
    homeBtn = btn('hd-round', 'Back to the globe', svg('M20 5a15 15 0 1 0 .1 0M5 20h30M20 5q-13 15 0 30M20 5q13 15 0 30', 3.4), home);
    houseBtn = btn('hd-round', 'Put your house on the globe', svg('M20 36C10 24 8 20 8 15a12 12 0 0 1 24 0c0 5-2 9-12 21zM14 16l6-5 6 5M16 15v6h8v-6', 3.2), putHouse);
    var left = document.createElement('div'); left.className = 'hw-left'; left.append(homeBtn, houseBtn);
    var m = btn('hd-round', '', '', function () { HD.mute(!HD.muted()); face(); }); m.id = 'hd-mute'; function face() { m.setAttribute('aria-label', HD.muted() ? 'Turn the sound on' : 'Turn the sound off'); m.innerHTML = svg(HD.muted() ? 'M5 15v10h7l9 8V7l-9 8zM27 15l9 10M36 15l-9 10' : 'M5 15v10h7l9 8V7l-9 8zM27 14q5 6 0 12M32 10q8 10 0 20'); } face();
    top.append(left, bar, m); document.body.append(top);
    nextBtn = btn('hd-next', 'Next', svg('M8 20h24M22 9l11 11-11 11', 6).replace('#2b2250', '#fff'), null); nextBtn.hidden = true; document.body.append(nextBtn);
    var t = document.createElement('div'); t.className = 'hd-turn'; t.textContent = 'Turn your screen sideways'; document.body.append(t);
  }
  HD.next = function (soft) { nextBtn.hidden = false; nextBtn.className = 'hd-next' + (soft ? ' soft' : ''); return new Promise(function (ok) { nextBtn.onclick = function () { nextBtn.hidden = true; HD.sound('pop'); ok(); }; }); };
  function wipe(kind) { nextBtn.hidden = true; nextBtn.onclick = null; homeBtn.hidden = kind === 'home'; houseBtn.hidden = kind !== 'home'; bar.hidden = kind !== 'trip'; document.body.classList.toggle('trip', kind === 'trip'); HD.clear(); }

  // ---- the globe
  function sky() { HD.scene = { top: '#bfe6f5', bottom: '#bfe6f5' }; HD.clouds(6, 90, 780, 1); }
  function badge(p, done) { return HD.art('badge-' + p.id + done, [-74, -150, 90, 12], function () { P(poly([-7, 0], [-7, -40], [7, -40], [7, 0]), { f: C.dkbrown, lift: 3 }); P(ell(0, -80, 62), { f: C.white }); P(ell(0, -80, 53), { f: HD.LAND[p.cont].c === '#f4fbff' ? '#8fd0ea' : HD.pale(HD.LAND[p.cont].c, .45), flat: 1 }); at(0, -80, .5, p.stamp.fn); if (done) P(HD.starPath(46, -124, 25), { f: C.yellow, lift: 4 }); }, { res: 1.4 }); }
  var houseArt = HD.art('house-pin', [-40, -70, 40, 10], function () { P(poly([-22, 0], [-22, -30], [22, -30], [22, 0]), { f: C.white }); P(poly([-32, -26], [0, -58], [32, -26]), { f: C.red }); P(poly([-7, 0], [-7, -18], [7, -18], [7, 0]), { f: C.blue, flat: 1 }); });
  function card(o) { var a = HD.add({ x: o.x, y: o.y, z: 20, sx: .84, tapBox: [-125, -105, 125, 105], ringR: 1, art: HD.art('card-' + o.id, [-150, -130, 150, 140], function () { P(blob([[-118, -96], [0, -102], [118, -96], [124, 0], [118, 98], [0, 103], [-118, 98], [-124, 0]]), { f: C.white, lift: 12 }); at(0, -16, .74, o.icon.fn); TX(o.name, 0, 84, { size: 31, still: 1 }); }) }); return a; }
  var last = null, met = false;
  async function home() {
    var me = ++run; here = null; wipe('home'); HD.def = { L: HD.COMMON }; HD.stepNow = 0; HD.done = false; history.replaceState(null, '', location.pathname + (HD.fast ? '?fast=' + HD.fast : '')); sky();
    var st = HD.store.get(), start = last || st.home || [-0.1, 30], G = HD.globe({ x: 800, y: 462, r: 366, lon: start[0], lat: Math.max(-50, Math.min(50, start[1] * .7)), onTap: tapped, label: 'The world. Drag or use the arrow keys to spin it. Press Enter to hear what is in the middle.' });
    var pins = PL.map(function (p) { var a = G.pin({ art: badge(p, st.done.indexOf(p.id) >= 0), lon: p.where[0], lat: p.where[1], s: .8 }); a.def = p; return a; });
    if (st.home) G.pin({ art: houseArt, lon: st.home[0], lat: st.home[1], s: 1, z: 11 });
    var at0 = st.home || [-28, 28], bal = HD.balloon({ x: 0, y: 0, sx: .74, z: 40 }); bal.lon = at0[0]; bal.lat = at0[1];
    if (last) { bal.lon = last[0]; bal.lat = last[1]; }
    bal.idle = function (a) { if (a.fly) return; var p = G.at(a.lon, a.lat, .04), k = Math.max(0, p.z); a.alpha = p.z < 0 ? 0 : 1; a.x = p.x + (last || st.home ? -96 : 0); a.y = p.y - 26; a.sx = a.sy = .5 + .24 * k; };
    var spots = [[196, 190], [196, 378], [196, 566], [196, 754], [1404, 190], [1404, 378], [1404, 566]], order = ['find', 'compass', 'puzzle', 'uk', 'daynight', 'weather', 'hotcold'];
    GA.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
    GA.forEach(function (d, i) { var c = card({ id: d.id, name: d.name, icon: d.icon, x: spots[i][0], y: spots[i][1] }); hotCard(c, d.name, function () { HD.sound('paper'); go(d); }); });
    var pass = card({ id: 'pass', name: 'My passport', icon: passIcon, x: 1404, y: 754 }); hotCard(pass, 'My passport', function () { HD.sound('paper'); passport(); });
    pins.forEach(function (a) { var h = HD.hot(a, 'Fly to ' + a.def.name, { ring: false, tap: function () { fly(a); } }); h.b.addEventListener('focus', function () { if (h.b.matches(':focus-visible')) G.go(a.lon, a.lat * .7, 500); }); });
    var todo = pins.filter(function (a) { return st.done.indexOf(a.def.id) < 0; }), flying = false;
    HD.hint(function () { if (flying || !pins.length) return null; var list = todo.length ? todo : pins, f = list.filter(function (a) { return a.gz > .45; })[0]; return f ? { tap: [f.x, f.y - 74 * f.sy] } : { path: [[980, 470], [640, 470]] }; });
    function tapped(lon, lat) { if (flying) return; var k = HD.landAt(lon, lat, 2) || HD.oceanAt(lon, lat) || 'sea'; HD.sound('pop'); G.lit = HD.LAND[k] ? k : null; HD.say(HD.COMMON[k]); }
    function fly(a) {
      if (flying) return; flying = true; HD.sound('whoosh'); G.lit = a.def.cont; bal.fly = true; bal.alpha = 1; var from = [bal.lon, bal.lat], to = a.def.where, u = 0, x0 = bal.x, y0 = bal.y, lon0 = G.lon, lat0 = G.lat, dl = ((to[0] - lon0 + 540) % 360 + 360) % 360 - 180;
      G.route = []; HD.say('Off to ' + a.def.name + (a.def.name === HD.LAND[a.def.cont].n ? '' : ', in ' + HD.LAND[a.def.cont].n) + '!');
      HD.every(function (dt) {
        u = Math.min(1, u + dt / 2600); var e = u < .5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 2) / 2, p = HD.between(from, to, e); G.route.push(HD.vec(p[0], p[1])); G.lon = lon0 + dl * e; G.lat = lat0 + (Math.max(-62, Math.min(62, to[1])) - lat0) * e;
        var s = G.at(p[0], p[1], .05 + .22 * Math.sin(Math.PI * e)); if (s.z > -.1) { var w = Math.min(1, u * 6); bal.x = x0 + (s.x - x0) * w; bal.y = y0 + (s.y - 26 - y0) * w; } bal.sx = bal.sy = .74 + .2 * Math.sin(Math.PI * e);
        if (u >= 1) { last = to; HD.move(G, { r: 900, y: 462 + 900 * .1 }, 700, 'in'); HD.fog(1).then(function () { if (me === run) go(a.def); }); return true; }
      });
    }
    if (HD.veil) HD.fog(0);
    HD.say(everywhere(st.done) ? HD.COMMON.every : conts(st.done) >= 7 ? HD.COMMON.all : met || st.done.length ? HD.COMMON.again : HD.COMMON.hello); met = true;
    homeGlobe = G;
  }
  var homeGlobe = null;
  function hotCard(c, label, fn) { HD.hot(c, label, { ring: false, tap: fn }); }
  async function putHouse() {
    var me = ++run; wipe('home'); homeBtn.hidden = false; houseBtn.hidden = true; sky(); HD.def = { L: HD.COMMON };
    var G = HD.globe({ x: 800, y: 462, r: 390, lon: 0, lat: 25, scenery: false }), big = HD.add({ art: houseArt, x: 1390, y: 520, sx: 2.6 }), pin = null; HD.say(HD.COMMON.house);
    HD.hint(function () { return pin ? null : { path: [[960, 470], [660, 470]] }; });
    G.setTap(async function (lon, lat) {
      if (pin) return; if (!HD.landAt(lon, lat, 1.5)) { HD.say(HD.COMMON.housewet); HD.sound('splash'); return; }
      // Whole degrees only (about 100 km), kept on this device: near enough for a pin, never an address.
      lon = Math.round(lon); lat = Math.round(lat); pin = G.pin({ art: houseArt, lon: lon, lat: lat, s: 1.5 }); HD.remove(big); HD.pop(pin); HD.sound('ding'); HD.store.set(function (d) { d.home = [lon, lat]; }); last = null;
      HD.say(HD.COMMON.housed); await HD.next(); if (me === run) home();
    });
  }
  // ---- a trip or a game
  HD.good = function (x, y) { HD.sound('ding'); HD.puff('star', x, y, { n: 9, spread: 90, push: 260, up: 190, fall: 260, life: 1000, z: 90 }); };
  function context(def) {
    var ctx = Object.create(HD); ctx.L = def.L;
    ctx.say = function (id) { var m = id.split(':'), who = m.length > 1 ? m[0] : 'teller', k = m[m.length - 1]; return HD.say(line(def, k), { who: who }); };
    ctx.scene = function (o) { HD.clear(); nextBtn.hidden = true; HD.scene = { top: o.sky || '#bfe6f5', bottom: o.ground || o.sky || '#bfe6f5' }; if (o.clouds) HD.clouds(o.clouds, 90, 250, 2); if (o.back) HD.add({ art: o.back, x: 0, y: 0, z: 3 }); var r = {}; if (o.mel) r.mel = HD.mel(o.mel); if (o.barn) r.barn = HD.barn(o.barn); r.cheer = function () { if (r.mel) r.mel.cheer(); if (r.barn) r.barn.cheer(); }; return r; };
    return ctx;
  }
  async function go(def, from) {
    var me = ++run; here = def; last = def.where || last; wipe('trip'); HD.def = def; HD.done = false; var steps = def.steps.slice(), ctx = context(def);
    if (def.quiz) steps.push(quiz); if (def.kind === 'place') steps.push(stamp);
    HD.stepCount = steps.length; bar.innerHTML = steps.map(function () { return '<li></li>'; }).join(''); history.replaceState(null, '', '?go=' + def.id + (HD.fast ? '&fast=' + HD.fast : ''));
    for (var i = from || 0; i < steps.length; i++) {
      HD.stepNow = i; [].forEach.call(bar.children, function (l, k) { l.className = k < i ? 'done' : k === i ? 'now' : ''; });
      if (HD.veil) setTimeout(function () { HD.fog(0); }, 30);
      try { await steps[i](ctx, def); } catch (e) { console.error(def.id + ' step ' + i, e); } if (me !== run) return;
    }
    if (def.kind === 'game') HD.store.set(function (d) { if (d.games.indexOf(def.id) < 0) d.games.push(def.id); }); HD.done = true; if (!HD.fast) home();
  }
  var tileArt = {};
  function tile(id, c, pic, k) { return HD.art('tile-' + id, [-170, -170, 170, 180], function () { P(blob([[-142, -140], [0, -148], [142, -140], [148, 0], [142, 142], [0, 148], [-142, 142], [-148, 0]]), { f: C.white, lift: 14 }); P(blob([[-122, -120], [0, -126], [122, -120], [127, 0], [122, 122], [0, 126], [-122, 122], [-127, 0]]), { f: c, flat: 1 }); at(0, 0, k || 1, pic.fn); }); }
  HD.tile = tile;
  async function quiz(ctx, def) {
    var z = def.quiz, s = ctx.scene({ sky: HD.pale(HD.LAND[def.cont].c === '#f4fbff' ? '#8fd0ea' : HD.LAND[def.cont].c, .55), mel: { x: 150, y: 640, sc: .95, pose: 'think' }, barn: { x: 1450, y: 640, sc: .95, flip: 1, pose: 'think' } });
    var cards = z.cards.map(function (c, i) { var a = HD.add({ art: tile(def.id + i, c.bg || C.sky, c.art, c.k), x: 440 + i * 360, y: 440, z: 20, card: c }); return a; }); cards.forEach(function (a, i) { a.sx = a.sy = .01; HD.wait(i * 130).then(function () { HD.move(a, { sx: 1, sy: 1 }, 380, 'bounce'); }); });
    ctx.say(z.q); var left = cards.slice(), right = cards.filter(function (a) { return a.card.right; })[0];
    while (true) {
      var a = await HD.tap(left, left.map(function (b) { return b.card.label; }), { right: right, hint: left.length < cards.length }); if (a === right) { s.cheer(); HD.good(a.x, a.y - 60); HD.move(a, { sx: 1.12, sy: 1.12 }, 300, 'bounce'); left.forEach(function (b) { if (b !== a) HD.move(b, { alpha: .3 }, 300); }); await ctx.say(a.card.say); break; }
      HD.wobble(a); HD.move(a, { alpha: .4 }, 400); left = left.filter(function (b) { return b !== a; }); ctx.say(a.card.say);
    }
    await HD.next();
  }
  function page(o) { return HD.art('page', [0, 0, 1600, 900], function () { P(blob([[210, 110], [800, 92], [1390, 110], [1402, 450], [1390, 828], [800, 844], [210, 828], [198, 450]]), { f: C.blue, lift: 20 }); P(blob([[240, 136], [800, 126], [1360, 136], [1368, 450], [1360, 802], [800, 812], [240, 802], [232, 450]]), { f: C.cream, lift: 4 }); P(ln([800, 140], [800, 800]), { s: '#dcc9a4', w: 5 }); }); }
  // two stops for each continent, side by side: seven pairs over the open book
  var SX = { af: [400, 230], as: [1000, 230], eu: [400, 430], na: [1000, 430], sa: [330, 644], oc: [710, 644], an: [1090, 644] };
  function slotOf(p) { var s = SX[p.cont], k = PL.filter(function (q) { return q.cont === p.cont; }).indexOf(p); return [s[0] + (k ? s[1] > 600 ? 180 : 200 : 0), s[1]]; }
  function stampArt(p, got) { return HD.art('stamp-' + p.id + got, [-125, -125, 125, 160], function () { var c = HD.LAND[p.cont].c === '#f4fbff' ? '#8fd0ea' : HD.LAND[p.cont].c; if (got) { P(bumpy(0, 0, 104, 104, .035, 22), { f: C.white, lift: 6 }); P(ell(0, 0, 92), { f: HD.pale(c, .4), flat: 1 }); at(0, 0, .8, p.stamp.fn); TX(p.short || p.name, 0, 138, { size: 34, still: 1 }); } else { P(ell(0, 0, 92), { s: '#d8c49b', w: 6 }); TX('?', 0, 26, { size: 76, c: '#d8c49b', still: 1 }); } }, { res: 1.2 }); }
  function album(skip) { var st = HD.store.get(); HD.add({ art: page(), x: 0, y: 0, z: 3 }); return PL.map(function (p, i) { var got = st.done.indexOf(p.id) >= 0 && p.id !== skip, sl = slotOf(p); return HD.add({ art: stampArt(p, got), x: sl[0], y: sl[1], z: 10, sx: .72, def: p, got: got, rot: got ? (i % 3 - 1) * .07 : 0 }); }); }
  async function stamp(ctx, def) {
    ctx.scene({ sky: '#8fcbe8' }); var all = album(def.id), i = PL.indexOf(def), sp = slotOf(def); ctx.say('stamp');
    var big = HD.add({ art: stampArt(def, true), x: 800, y: 420, z: 60, sx: 2.1 }); HD.pop(big);
    await HD.tap(big, 'Put the stamp in your passport', { ring: false }); await HD.move(big, { x: sp[0], y: sp[1] - 60, sx: 1.1, sy: 1.1 }, 420); HD.remove(all[i]); await HD.move(big, { y: sp[1], sx: .72, sy: .72, rot: (i % 3 - 1) * .07 }, 150, 'in'); HD.sound('clunk'); HD.shake(9); HD.puff('dust', sp[0], sp[1] + 60, { n: 8, spread: 160 });
    var was = HD.store.get().done; HD.store.set(function (d) { if (d.done.indexOf(def.id) < 0) d.done.push(def.id); }); var now = HD.store.get().done, fin = now.length > was.length && (everywhere(now) ? 'every' : conts(now) >= 7 && conts(was) < 7 ? 'all' : null); HD.cheer(sp[0]);
    await ctx.say('mel:' + def.idea); if (fin) { HD.cheer(); await ctx.say(fin); }
    if (def.more) { // for bigger children: optional stars, never in the way
      var stars = def.more.map(function (id, k) { var a = HD.add({ art: moreStar, x: 1490, y: 250 + k * 150, z: 30, line: id }); HD.pop(a); HD.hot(a, 'Find out more', { ring: false, tap: function () { HD.sound('magic'); a.alpha = .55; HD.wobble(a); ctx.say(id); } }); return a; }); ctx.say('more');
    }
    await HD.next();
  }
  var moreStar = HD.art('more-star', [-60, -60, 60, 60], function () { P(HD.starPath(0, 0, 52), { f: C.yellow }); });
  var passIcon = HD.art('pass-icon', [-100, -100, 100, 100], function () { P(poly([-62, -88], [62, -88], [62, 80], [-62, 80]), { f: C.blue }); P(ell(0, -18, 40), { f: C.yellow, lift: 3 }); P(ell(0, -18, 30), { f: C.sea, flat: 1 }); P(blob([[-20, -30], [-4, -40], [6, -24], [-6, -8], [2, 4], [-10, 6]]), { f: C.lime, flat: 1 }); P(ln([-30, 46], [30, 46]), { s: C.yellow, w: 7 }); });
  async function passport() {
    ++run; wipe('home'); homeBtn.hidden = false; houseBtn.hidden = true; HD.def = { L: HD.COMMON }; HD.scene = { top: '#8fcbe8', bottom: '#8fcbe8' }; var got = album().filter(function (a) { return a.got; });
    HD.mel({ x: 110, y: 830, sc: .8 }); HD.barn({ x: 1490, y: 830, sc: .8, flip: 1 });
    got.forEach(function (a) { HD.hot(a, 'Remember ' + a.def.name, { ring: false, tap: function () { HD.sound('pop'); HD.wobble(a); HD.say(a.def.L[a.def.idea]); } }); }); var dn = HD.store.get().done; HD.say(everywhere(dn) ? HD.COMMON.every : conts(dn) >= 7 ? HD.COMMON.all : got.length ? HD.COMMON.passport : HD.COMMON.empty); if (conts(dn) >= 7) HD.cheer();
  }
  HD.boot = async function () {
    shell(); await HD.friendsReady(); await HD.start(document.getElementById('stage')); var g = document.querySelector('.hw-grown'); if (g) document.body.append(g);
    var id = q.get('go'), def = PL.concat(GA).filter(function (d) { return d.id === id; })[0]; HD.ready = true; if (def) go(def, +q.get('step') || 0); else if (id === 'passport') passport(); else home();
  };
})();
