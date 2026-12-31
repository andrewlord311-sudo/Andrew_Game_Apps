// Two Ropes: Bobs in towers, one rope joining the tops and one the bottoms. The ropes are the sign. Stops 6, 14, 24.
(function () {
  var H = window.HARBOUR, Q = window.TWO_ROPES_QUESTIONS;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var levels = 0, turn = 0, wrongs = 0, learnt = false, hinted = null;
  var GLYPH = { '<': '<', '=': '=', '>': '>' };
  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function button(cls, label, html, tap) {
    var b = make('button', cls, html); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', tap); return b;
  }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function wave(els) { els.forEach(function (b, i) { move(b, [{ transform: 'none' }, { transform: 'translateY(-22%) rotate(-14deg)' }, { transform: 'rotate(12deg)' }, { transform: 'none' }], { duration: 520, delay: i * 90, iterations: 3 }); }); }

  // Where the ends of a sign made of the two ropes go: middle (cx, cy), size s.
  function signShape(sign, cx, cy, s) {
    var a = s * .46, n = s * .2;
    var y = sign === '<' ? [0, -a, 0, a] : sign === '>' ? [-a, 0, a, 0] : [-n, -n, n, n];
    return { x0: cx - s / 2, x1: cx + s / 2, y0: cy + y[0], y1: cy + y[1], f0: cy + y[2], f1: cy + y[3] };
  }
  function signArt(sign) {
    var s = signShape(sign, 75, 50, 118);
    return H.props.ropes({ w: 150, h: 100, top: [s.y0, s.y1], foot: [s.f0, s.f1] });
  }

  // ---------------------------------------------------------------- Twill, with his tea
  function Twill(stage, T) {
    var size = T;
    var el = make('div', 'tr-twill'), who = make('div', 'tr-who'), cup = make('div', 'tr-cup'), at = { x: 0, y: 0 };
    function resize(t) { size = t; el.style.width = t * .63 + 'px'; el.style.height = t + 'px'; }
    resize(T);
    el.append(who, cup); stage.append(el);
    function pose(p, spill, look) { who.innerHTML = H.who.twill({ pose: p, look: look }); cup.innerHTML = H.props.teacup({ spill: !!spill, steam: !spill }); H.still(who, true); }
    function place(x, y) { at = { x: x, y: y }; el.style.left = (x - size * .28) + 'px'; el.style.top = (y - size * .945) + 'px'; }
    // Through points [{x, y, r}] (r turns him); ends at the last one.
    function go(points, ms, easing) {
      var end = points[points.length - 1], frames = [at].concat(points).map(function (p) { return { transform: 'translate(' + (p.x - end.x) + 'px,' + (p.y - end.y) + 'px) rotate(' + (p.r || 0) + 'deg)' }; });
      place(end.x, end.y);
      move(el, frames, { duration: ms, easing: easing || 'ease-in-out' });
      return wait(calm.matches ? 300 : ms);
    }
    pose('idle');
    return {
      el: el, resize: resize, pose: pose, place: place, go: go, get at() { return at; }, get size() { return size; },
      toe: function () { move(who, [{ transform: 'none' }, { transform: 'translate(12%,5%) rotate(9deg)' }, { transform: 'none' }], { duration: 650, delay: 250 }); }
    };
  }
  function splash(stage, x, y) {
    H.noise('splash');
    for (var i = 0; i < 12; i++) {
      var d = make('span', 'tr-splash'), a = Math.PI * (1.05 + i / 12 * .9), far = 40 + (i % 3) * 22;
      d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.opacity = 0; stage.append(d);
      move(d, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * far * 1.4 + 'px,' + Math.sin(a) * far + 'px)', opacity: 1, offset: .6 }, { transform: 'translate(' + Math.cos(a) * far * 1.8 + 'px,10px)', opacity: 0 }], { duration: 800 });
      setTimeout(function (e) { e.remove(); }, 850, d);
    }
  }
  function ropeAt(s, t) { return { x: s.x0 + (s.x1 - s.x0) * t, y: s.y0 + (s.y1 - s.y0) * t - 7 }; }
  // Level: across with dignity, now and then a cartwheel. Sloping: down he goes, splash, fish.
  function cross(stage, twill, s, near) {
    var level = Math.abs(s.y0 - s.y1) < .5, t0 = .14, t1 = .86;
    twill.pose('idle');
    if (level) {
      var a = ropeAt(s, t0), b = ropeAt(s, t1), cart = levels++ % 3 === 1;
      return twill.go([a], 400).then(function () {
        if (!cart) return twill.go([0, .25, .5, .75, 1].map(function (k, i) { return { x: a.x + (b.x - a.x) * k, y: a.y - (i % 2) * 6 }; }), 1700, 'linear');
        var lift = twill.el.offsetHeight * .25;
        return twill.go([{ x: (a.x + b.x) / 2, y: a.y - lift, r: 180 }, { x: b.x, y: b.y, r: 360 }], 1300).then(function () {
          twill.pose('idle', false, 'left'); return wait(450);
        }).then(function () { twill.pose('idle', false, 'right'); return wait(450); }).then(function () { twill.pose('idle'); });
      }).then(function () { H.noise('twill'); });
    }
    var down = s.y1 > s.y0, from = ropeAt(s, down ? .2 : .8), to = ropeAt(s, down ? .9 : .1), lean = down ? 8 : -8;
    var floor = stage.clientHeight, mid = (s.x0 + s.x1) / 2;
    return twill.go([from], 450).then(function () {
      // Nearly right: he teeters before he goes.
      return near ? twill.go([{ x: from.x, y: from.y, r: -9 }, { x: from.x, y: from.y, r: 9 }, { x: from.x, y: from.y }], 800) : wait(250);
    }).then(function () {
      twill.pose('idle', true);
      return twill.go([{ x: to.x, y: to.y, r: lean }], 800, 'ease-in');
    }).then(function () { return twill.go([{ x: mid, y: floor }], 350, 'ease-in'); })
      .then(function () { splash(stage, mid, floor - 6); twill.pose('joke', true); return wait(700); })
      .then(function () { twill.pose('joke', false); move(twill.el.lastChild, [{ transform: 'none' }, { transform: 'translate(-70%,-45%) rotate(-25deg)' }, { transform: 'none' }], { duration: 900 }); return wait(900); });
  }

  // A small picture of what is wanted, for a child who can't read the words: little towers, the wanted one gold.
  function clue(q) {
    var kind = q.kind, hs = [2, 4], lit = [], w = 18, gap = 10, s = '', extra = '';
    if (kind === 'pick') { hs = [4, 2]; lit = [q.ask === 'more' ? 0 : 1]; }
    else if (kind === 'three') { hs = q.ask === 'most' ? [2, 4, 3] : [3, 1, 4]; lit = [1]; }
    else if (kind === 'order') hs = [1, 2, 3];
    else if (kind === 'match' || kind === 'gap') hs = [3, 3];
    else if (kind === 'one') hs = q.ask === 'more' ? [3, 4] : [3, 2];
    else { gap = 30; extra = '<text x="33" y="34" font-size="30">?</text>'; }
    var W = hs.length * w + (hs.length - 1) * gap + 4;
    hs.forEach(function (h, i) {
      var x = 2 + i * (w + gap);
      for (var k = 0; k < h; k++) s += '<rect x="' + x + '" y="' + (42 - k * 10) + '" width="' + w + '" height="10" rx="3" fill="' + (lit.indexOf(i) >= 0 || (kind === 'one' && i === 1 && k === 3) ? '#ffc737' : '#8fd0dd') + '" stroke="#2b2250" stroke-width="2.500"/>';
    });
    if (kind === 'match' || kind === 'gap') extra = '<path d="M11,19 H39" stroke="#e4572e" stroke-width="6" stroke-linecap="round"/>';
    if (kind === 'one') {
      if (q.ask === 'less') extra = '<rect x="30" y="22" width="18" height="10" rx="3" fill="none" stroke="#e4572e" stroke-width="3" stroke-dasharray="4 3"/>';
      extra += '<text x="' + (W + 2) + '" y="38" font-size="28">' + (q.ask === 'more' ? '+1' : '\u22121') + '</text>'; W += 36;
    }
    if (kind === 'order') hs.forEach(function (h, i) { extra += '<text x="' + (11 + i * (w + gap)) + '" y="' + (38 - h * 10) + '" font-size="15" text-anchor="middle">' + (i + 1) + '</text>'; });
    return '<svg class="tr-clue" viewBox="0 0 ' + W + ' 54" style="aspect-ratio:' + W + '/54" aria-hidden="true" fill="#2b2250" font-family="Fredoka One,sans-serif">' + s + extra + '</svg>';
  }

  // ---------------------------------------------------------------- one question
  var WORDS = { more: 'Which has more?', fewer: 'Which has fewer?', most: 'Which has most?', least: 'Which has least?' };
  var SIGN_SAY = { '<': 'less-than', '>': 'greater-than', '=': 'equals' };
  function promptText(q) {
    if (q.kind === 'pick' || q.kind === 'three') return WORDS[q.ask];
    if (q.kind === 'match') return 'Make it level';
    if (q.kind === 'gap') return 'Make it level';
    if (q.kind === 'one') return q.ask === 'more' ? 'One more' : 'One less';
    if (q.kind === 'order') return 'Smallest first';
    if (q.kind === 'measure') return { height: 'Height: which rope sign?', mass: 'Weight: which rope sign?', capacity: 'Jugfuls: which rope sign?' }[q.what];
    return 'Which rope sign?';
  }

  // The towers a question stands up: what is in each, its label, the tallest (which sets the scale)
  // and, where the child builds, the most a tower may hold.
  function plan(q) {
    function p(towers, labels, hard) {
      var max = Math.max.apply(null, towers.map(function (t) { return t.reduce(function (a, b) { return a + b; }, 0); }));
      return { towers: towers, labels: labels, max: max, hard: hard };
    }
    if (q.kind === 'pick') return p([[q.left], [q.right]], ['', '']);
    if (q.kind === 'match') return p([[q.target], [q.have]], ['', ''], 10);
    if (q.kind === 'one') {
      var one = p([[q.n], [q.n]], [q.n + (q.ask === 'more' ? ' + 1' : ' − 1'), '?'], q.n < 10 ? 10 : Math.max(20, Math.ceil((q.n + 1) / 10) * 10));
      one.max = q.n + 1; return one;
    }
    if (q.kind === 'gap') { var g = p([[q.a, q.b], [q.c, 0]], [q.a + ' + ' + q.b, '? + ' + q.c], Math.max(20, q.a + q.b + q.c)); g.max = q.a + q.b; return g; }
    if (q.kind === 'three') return p(q.towers.map(function (v) { return [v]; }), q.towers.map(String));
    if (q.kind === 'order') return p(q.numbers.map(function (v) { return [v]; }), q.numbers.map(String));
    if (q.kind === 'compare' || q.kind === 'measure') {
      var unit = q.kind === 'measure' ? ' ' + q.unit : '';
      return p([[q.a], [q.b]], [q.a + unit, q.b + unit]);
    }
    if (q.op === '+') return p([[q.a, q.b], [q.b, q.a]], [q.a + ' + ' + q.b, q.b + ' + ' + q.a]);
    return p([[q.a], [q.b]], [q.a + ' − ' + q.b, q.b + ' − ' + q.a]);
  }

  function show(el, q, ctx) {
    var root = make('div', 'tr'), say = q.kind === 'three' ? button('tr-say tr-arrow', WORDS[q.ask], clue(q), function () { H.say(q.ask); }) : make('p', 'tr-say', clue(q) + '<span>' + promptText(q) + '</span>'), stage = make('div', 'tr-stage'), foot = make('div', 'tr-foot');
    var p = plan(q), n = p.towers.length, building = q.kind === 'match' || q.kind === 'one' || q.kind === 'gap', signs = q.kind === 'compare' || q.kind === 'measure' || q.kind === 'sums';
    var towers = [], labels = [], picks = [], ropes = [], twill = null, dead = false, serial = ++turn;
    var chosen = null, order = [], mine = null, mended = null, busy = false, extra = null, helped = false, done = false;
    var paired = 0, waved = false, tops = 0, roped = false, signed = false;   // how far WATCH ME has got with its thinking
    var scale, W, Ht, u, mode, unit, tall, colX, host, Tmax, Thost, ceil, wideMax, sky = false;
    root.append(say, stage, foot); el.append(root);
    if (building) mine = q.kind === 'gap' ? 0 : q.kind === 'one' ? q.n : q.have;
    var start = mine, joined = false;
    // The hand may show one true first step, once, at the start of a stage.
    var stageKey = ctx.stop + ':' + ctx.stage, first = hinted !== stageKey; hinted = stageKey;

    function built(v) { return v + (q.kind === 'gap' ? q.c : 0); }
    function measure() {
      var w = innerWidth, h = innerHeight, low = h < 500 && w > h, small = h < 600 || w <= 360, narrow = w < h && w < 600;
      var at = ctx.place ? ctx.place.surface : { x: 14.5, y: 26.5, w: 71, h: 52 };
      var sx = w * at.x / 100, sw = w * at.w / 100, bar = small ? 68 : 92;
      root.classList.toggle('is-low', low);
      // Where Twill waits high up, the card moves aside for him.
      root.classList.toggle('is-aside', building && !low && !narrow);
      root.style.setProperty('--say', (low ? 72 : bar) + 'px');
      W = w; Ht = Math.round(h * (low ? .85 : .832));
      // Sign cards along the bottom must not cover the numbers.
      if (signs && !low && !narrow) Ht = Math.min(Ht, h - 144);
      // On a short phone the numbers sit clear above the bell and the keys.
      if (!low && narrow) Ht = Math.min(Ht, h - 126);
      // The tallest tower fills from the deck to the sign; where Twill waits on the rope, he has the room above it.
      sky = narrow && signs;
      ceil = low ? bar : bar + say.offsetHeight + (sky ? 116 : 4);
      tall = Ht - ceil - 8;
      if (building) tall = Math.min(tall, low ? Ht - 140 : narrow ? tall - 150 : Ht - 176);
      if (q.kind === 'order') tall -= low ? 50 : 90;
      stage.style.cssText = 'left:0;top:0;width:' + W + 'px;height:' + Ht + 'px';
      var share = n === 2 ? (narrow ? [.22, .78] : [.25, .75]) : n === 3 ? [.14, .5, .86] : [.125, .375, .625, .875];
      colX = share.map(function (k) { return sx + sw * k; });
      var apart = colX[1] - colX[0], cap = n === 2 ? (narrow ? apart - (building ? 40 : 20) : apart * .66) : apart * (narrow ? .88 : .76);
      // Never out as far as the rigging.
      cap = Math.min(cap, 2 * (colX[0] - sx) + 8);
      wideMax = cap;
      var most = p.max;
      // A tower built taller than that shrinks the scale so that it still fits.
      if (building) most = Math.max(most, built(mine));
      scale = most;
      mode = most <= 10 ? 'column' : most <= 20 ? 'rows' : 'boats';
      var hats = q.kind === 'gap' || (q.kind === 'sums' && q.op === '+');
      // Room to be left for a row that is stretched out (one Bob cannot be).
      var high = q.kind === 'pick' && q.spread && p.towers[q.spread === 'left' ? 0 : 1][0] > 1 ? tall * .7 : tall;
      var deep = mode === 'column' ? most : mode === 'rows' ? Math.ceil(most / 5) : Math.floor(most / 10) + (most % 10 ? .87 : 0);   // loose ones stand nearly a boat high
      // A boat no taller than its ten can fill.
      u = mode === 'boats' ? Math.min(high / deep, (cap - 14) / (5 * 47 / 56.5) / .39) : Math.min(high / deep, cap / H.towerWidth(mode, 1, hats));
      unit = u / (mode === 'boats' ? 10 : mode === 'rows' ? 5 : 1);
      // Twill: big on the rope, and at his own spot on the deck, clear of the left tower.
      var edge = colX[0] - H.towerWidth(mode, u, hats, wideMax) / 2 - 4;
      Tmax = Math.min(h * (low ? .34 : .27), w * .58);
      Thost = Math.min(Tmax, Math.max(low ? 96 : 110, edge / .7));
      host = { x: Thost * .28 + 6, y: h * .975 };
      root.classList.toggle('is-sky', sky);
      foot.style.left = low ? '' : sky ? '8px' : Thost * .63 + 12 + 'px';
      foot.style.right = sky ? '8px' : narrow ? '100px' : '';
      foot.style.top = sky ? bar + say.offsetHeight + 8 + 'px' : '';
      foot.style.bottom = sky ? 'auto' : '';
    }
    // As big as the room above the taller tower allows.
    function onTop() { var high = Math.max.apply(null, towers.map(function (t) { return t.value * unit; })); return Math.max(innerHeight < 500 ? 72 : 100, Math.min(Tmax, Ht - high - 6 - (innerHeight > innerWidth && innerWidth < 600 ? ceil : 0))); }
    function rest() { twill.resize(n > 2 ? Math.min(Thost, 150) : Thost); twill.pose('idle'); twill.place(host.x, host.y); keepClear(); }
    // Twill never stands in front of anything to be counted or tapped: if he would, he finds another spot.
    function keepClear(ms) {
      var boxes = [].map.call(stage.querySelectorAll('.tr-bob,.tr-label'), function (e) {
        var w = e.offsetWidth, hh = e.offsetHeight, l = e.offsetLeft;
        if (e.classList.contains('tr-label')) return { l: l - w / 2, r: l + w / 2, t: e.offsetTop, b: e.offsetTop + hh };
        return { l: l + w * .1, r: l + w * .9, t: e.offsetTop + hh * .08, b: e.offsetTop + hh * .97 };
      });
      [say].concat([].slice.call(foot.children), [].slice.call(document.querySelectorAll('.hb-bell'))).forEach(function (e) {
        var r = e.getBoundingClientRect(); if (r.width) boxes.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
      });
      function free(at, T) {
        // Him and his cup, then his feet.
        var parts = [[at.x - T * .27, at.x + T * .43, at.y - T * .93, at.y - T * .2], [at.x - T * .13, at.x + T * .15, at.y - T * .2, at.y]];
        return at.x - T * .26 >= -T * .05 && parts.every(function (p) {
          return boxes.every(function (o) { return Math.min(p[1], o.r) - Math.max(p[0], o.l) <= 3 || Math.min(p[3], o.b) - Math.max(p[2], o.t) <= 4; });
        });
      }
      twill.el.style.visibility = '';
      var T = twill.size;
      if (free(twill.at, T)) return Promise.resolve();
      var spots = [function (T) { return { x: T * .28 + 4, y: host.y }; }, function (T) { return { x: W / 2 - T * .08, y: host.y }; }];
      // Between the two towers, on the rope.
      if (n === 2 && ropes[0]) spots.unshift(function (T) {
        var s = seg(0), x = (s.x0 + s.x1) / 2 - T * .08;
        return ropeAt(s, (x - s.x0) / (s.x1 - s.x0));
      });
      for (; T >= 48; T *= .92) for (var i = 0; i < spots.length; i++) {
        var at = spots[i](T);
        if (!free(at, T)) continue;
        twill.resize(T);
        if (ms) return twill.go([at], ms);
        twill.place(at.x, at.y); return Promise.resolve();
      }
      twill.el.style.visibility = 'hidden';   // no room anywhere
      return Promise.resolve();
    }
    function parts(i) {
      if (building && i === 1) return q.kind === 'gap' ? [q.c, mine] : [mine];
      if (i === 0 && q.kind === 'sums' && q.op === '+') return p.towers[0];
      if (i === 0 && q.kind === 'one' && joined) return [q.n + (q.ask === 'more' ? 1 : -1)];
      return p.towers[i];
    }
    // A pick question starts with one row stretched and the other bunched.
    var closed = !(q.kind === 'pick' && q.spread);
    function stepFor(i) {
      if (closed) return undefined;
      var long = q.spread === 'left' ? 0 : 1, v = p.towers[i][0];
      return i === long && v > 1 ? (tall - u) / (v - 1) : u;
    }
    function label(i) {
      if (building && i === 1) {
        if (q.kind === 'gap') return (mine || '?') + ' + ' + q.c;
        return q.kind === 'one' ? (mine === q.n ? '?' : String(mine)) : '';
      }
      return p.labels[i];
    }
    function drawTower(i) {
      towers[i].set(parts(i), { step: stepFor(i) });
      labels[i].textContent = label(i);
      labels[i].style.left = colX[i] + 'px';
    }
    function draw() {
      stage.innerHTML = ''; towers = []; labels = []; picks = []; ropes = []; extra = null;
      measure();
      for (var i = 0; i < n; i++) {
        towers.push(H.tower(stage, { x: colX[i], u: u, mode: mode, w: wideMax, inner: n === 2 && i === 1 ? -1 : 1 }));
        labels.push(make('div', 'tr-label')); stage.append(labels[i]); drawTower(i);
      }
      if (q.kind === 'pick' || q.kind === 'three' || q.kind === 'order') towers.forEach(function (t, i) {
        var w = Math.max(56, Math.min(colX[1] - colX[0] - 6, 260));
        var b = button('tr-pick', (q.kind === 'order' ? 'Tower ' + q.numbers[i] : 'Tower ' + (i + 1) + ' of ' + n), '<b></b>', function () { tapTower(i); });
        b.style.left = (colX[i] - w / 2) + 'px'; b.style.width = w + 'px'; b.style.top = Ht - tall - 8 + 'px';
        // The order number goes above its tower, never over a Bob.
        b.firstChild.style.top = Math.max(0, tall - towers[i].value * unit - (mode === 'boats' ? u * .8 : u) - 34) + 'px';
        stage.append(b); picks.push(b);
      });
      twill = Twill(stage, Thost);
      if (building && q.kind !== 'one') { tie(); waiting(); }
      else rest();
      if (signs) cards();
      paint();
    }
    // ---- ropes
    function seg(i) {
      var a = towers[i], b = towers[i + 1];
      return { x0: a.right(), x1: b.left(), y0: a.top(), y1: b.top(), f0: Ht - 4, f1: Ht - 4 };
    }
    function tie() {
      for (var i = 0; i < n - 1; i++) {
        if (!ropes[i]) ropes[i] = H.ropeBetween(stage);
        ropes[i].set(seg(i));
      }
    }
    // He waits at the higher end, so that he is above the Bobs and never in front of them.
    function waiting() { var s = seg(0), at = ropeAt(s, s.y1 < s.y0 - .5 ? .96 : .04); twill.resize(onTop()); twill.pose('idle'); twill.place(at.x, at.y); keepClear(); }
    function ropesUp() {
      var flat = [];
      for (var i = 0; i < n - 1; i++) {
        var s = seg(i);
        if (!ropes[i]) { ropes[i] = H.ropeBetween(stage); ropes[i].set({ x0: s.x0, x1: s.x1, y0: Ht - 12, y1: Ht - 12, f0: Ht - 4, f1: Ht - 4 }); }
        flat.push(ropes[i].to(s, 700));
      }
      H.tick();
      return Promise.all(flat);
    }
    // The ropes leave the towers and become the sign, in the space between.
    function toSign() {
      var moves = [];
      ropes.forEach(function (r, i) {
        var a = towers[i].value, b = towers[i + 1].value, sign = a < b ? '<' : a > b ? '>' : '=';
        var gap = towers[i + 1].left() - towers[i].right(), s = Math.min(gap * .9, 200);
        var x = (towers[i].right() + towers[i + 1].left()) / 2, y = Ht - tall * .45;
        // Where the space between is tight, the sign goes up into the clear sky.
        if (n > 2 || gap < 90) {
          s = n > 2 ? Math.max(52, Math.min((colX[i + 1] - colX[i]) * .62, 130)) : 88; x = (colX[i] + colX[i + 1]) / 2;
          y = Math.max(ceil + s * .5 + 4, Ht - Math.max.apply(null, towers.map(function (t) { return t.value * unit; })) - s * .5 - 26);
        }
        moves.push(r.to(signShape(sign, x, y, s), 1300));
      });
      rest();
      foot.style.opacity = '';
      return Promise.all(moves).then(function () { if (!dead) { learnt = true; cards(); } });
    }
    // Once the ropes have made a sign, the cards carry the written one too.
    function cards() {
      if (!learnt) return;
      [].forEach.call(foot.querySelectorAll('[data-v]'), function (b) { if (!b.querySelector('b')) b.append(make('b', '', '')), b.lastChild.textContent = GLYPH[b.dataset.v]; });
    }
    function pairLine(svg, k) {
      var x = towers[0].bobs[k], y = towers[1].bobs[k], path = document.createElementNS(svg.namespaceURI, 'path');
      path.setAttribute('d', 'M' + (x.offsetLeft + x.offsetWidth * .9) + ',' + (x.offsetTop + x.offsetHeight * .6) + ' L' + (y.offsetLeft + y.offsetWidth * .1) + ',' + (y.offsetTop + y.offsetHeight * .6));
      path.setAttribute('stroke', '#a9661a'); path.setAttribute('stroke-width', 6); path.setAttribute('stroke-linecap', 'round'); svg.append(path);
      H.noise('bob'); H.sayNumber(k + 1);
    }
    function pairSvg() {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'tr-pairs'); svg.setAttribute('width', W); svg.setAttribute('height', Ht);
      if (extra) extra.remove(); extra = svg; stage.append(svg); return svg;
    }
    // Hands across the rows, pair by pair; whoever is left over waves.
    function pairUp() {
      var a = towers[0], b = towers[1], m = Math.min(a.bobs.length, b.bobs.length), svg = pairSvg();
      var chain = wait(200);
      for (var k = 0; k < m; k++) (function (k) {
        chain = chain.then(function () { if (dead) return; pairLine(svg, k); return wait(550); });
      })(k);
      return chain.then(function () { if (dead) return; var left = a.bobs.slice(m).concat(b.bobs.slice(m)); wave(left); return wait(left.length ? 1200 : 300); });
    }
    function closeUp() {
      if (closed) return Promise.resolve();
      var was = towers.map(function (t) { return t.bobs.map(function (b) { return b.offsetTop; }); });
      closed = true;
      towers.forEach(function (t, i) {
        drawTower(i);
        t.bobs.forEach(function (b, k) { move(b, [{ transform: 'translateY(' + (was[i][k] - b.offsetTop) + 'px)' }, { transform: 'none' }], { duration: 700, easing: 'ease-in-out' }); });
      });
      return wait(800);
    }
    // The other sum's Bobs hop on to (or off) the left tower; a take-away runs out.
    function join() {
      if (joined) return Promise.resolve();
      joined = true; drawTower(0);
      var t = towers[0], top = t.bobs[t.bobs.length - 1];
      move(top, [{ transform: 'translate(0,-90px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500 });
      H.noise('bob');
      return wait(600);
    }
    var taken = false;
    function takeAway() {
      if (q.kind !== 'sums' || q.op === '+' || taken) return Promise.resolve();
      taken = true;
      var chain = Promise.resolve();
      [[0, q.a, q.b], [1, q.b, q.a]].forEach(function (s) {
        chain = chain.then(function () {
          if (dead) return;
          var t = towers[s[0]], have = s[1], off = s[2], m = Math.min(have, off);
          t.bobs.slice(have - m).forEach(function (b, k) {
            var a = move(b, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (s[0] ? 90 : -90) + 'px,-30px) rotate(' + (s[0] ? 40 : -40) + 'deg)', opacity: 0 }], { duration: 420, delay: (m - 1 - k) * 150, fill: 'forwards' });
            if (!a) b.style.opacity = 0;
          });
          return wait(500 + m * 150).then(function () {
            if (dead) return;
            t.set([Math.max(0, have - off)]);
            if (off <= have) { labels[s[0]].textContent = p.labels[s[0]] + ' = ' + (have - off); return; }
            // Still more to take, and nobody there: empty places show how many.
            labels[s[0]].style.opacity = .4;      // it cannot be done: it fades, no cross
            var holes = [];
            for (var k = 0; k < off - have; k++) {
              var g = make('div', 'tr-bob', H.ghostBob());
              g.style.cssText = hole(colX[s[0]], k);
              stage.append(g); holes.push(g);
            }
            wave(holes);
            return wait(1600).then(function () { holes.forEach(function (g) { g.remove(); }); });
          });
        });
      });
      return chain;
    }

    function hole(x, k) { var h = u * 64 / 56.5; return 'left:' + (x - h * 30 / 64) + 'px;width:' + h * 60 / 64 + 'px;height:' + h + 'px;bottom:' + (k * u - h / 32) + 'px'; }

    // ---- the child's controls
    function paint() {
      picks.forEach(function (b, i) {
        var k = order.indexOf(i);
        b.classList.toggle('is-on', q.kind === 'order' ? k >= 0 : chosen === (q.kind === 'pick' ? ['left', 'right'][i] : i));
        b.firstChild.textContent = q.kind === 'order' && k >= 0 ? k + 1 : '';
      });
      [].forEach.call(foot.querySelectorAll('[data-v]'), function (b) { b.classList.toggle('is-on', chosen === b.dataset.v); });
    }
    // The hand lands on a Bob (or the number, under an empty tower), never on open water.
    function onTower(i) { var b = towers[i].bobs; return b[Math.floor((b.length - 1) / 2)] || labels[i]; }
    function right(v) { return Q.isRight(q, v); }
    function settle() { var done_ = mended; mended = null; done_(); }
    function choose(v, wrongEl) {
      if (dead || busy) return;
      H.tick();
      if (mended) {
        if (right(v)) { chosen = v; paint(); busy = true; return celebrate().then(function () { busy = false; settle(); }); }
        move(wrongEl, [{ translate: '0' }, { translate: '-8px' }, { translate: '8px' }, { translate: '0' }], { duration: 350 });
        return;
      }
      chosen = v; paint(); ctx.changed();
    }
    function tapTower(i) {
      if (dead || busy) return;
      if (q.kind !== 'order') return choose(q.kind === 'pick' ? ['left', 'right'][i] : i, picks[i]);
      var k = order.indexOf(i);
      if (mended) {
        // Putting it right: only the next smallest will go.
        if (q.numbers[i] !== Q.answer(q)[order.length] || k >= 0) { move(picks[i], [{ translate: '0' }, { translate: '-8px' }, { translate: '8px' }, { translate: '0' }], { duration: 350 }); return; }
        order.push(i); paint(); H.noise('bob');
        if (order.length === n) { busy = true; celebrate().then(function () { busy = false; settle(); }); }
        return;
      }
      if (k >= 0) order.splice(k, 1); else order.push(i);
      H.tick(); paint(); ctx.changed();
    }
    function floorFor() { return q.kind === 'gap' ? q.c : 0; }
    function change(d) {
      if (dead || busy) return false;
      var next = mine + d, total = next + (q.kind === 'gap' ? q.c : 0);
      if (next < 0 || total > p.hard) { move(twill.el, [{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], { duration: 300 }); return false; }
      var before = towers[1].value, had = scale;
      mine = next;
      // Past the top of the scale, or back under it: stand both towers up again.
      if (Math.max(p.max, total) !== had) { ropes = []; draw(); } else drawTower(1);
      if (d > 0) { H.noise('bob'); var b = towers[1].bobs[towers[1].bobs.length - 1]; move(b, [{ transform: 'translateY(-70px)' }, { transform: 'none' }], { duration: 300, easing: 'ease-in' }); }
      else H.tick();
      // Ten singles join into a block, or a block opens: show it happen.
      if (mode === 'boats' && Math.floor(before / 10) !== Math.floor(towers[1].value / 10)) towers[1].bobs.forEach(function (b) { move(b, [{ scale: 1.3 }, { scale: 1 }], { duration: 400 }); });
      if (q.kind !== 'one' || joined) { tie(); waiting(); twill.toe(); }
      ctx.changed();
      if (mended && right(mine)) { busy = true; var m = mended; mended = null; celebrate().then(function () { busy = false; m(); }); }
      return true;
    }
    if (building) {
      var plus = button('hb-btn tr-add', 'One more Bob', H.bob({ look: 'up' }) + '<span>+1</span>', function () { change(1); });
      var minus = button('hb-btn tr-add', 'Take one Bob away', H.bob({ look: 'worried' }) + '<span>−1</span>', function () { change(-1); });
      foot.append(minus, plus);
    } else if (q.kind === 'pick') {
      var same = button('hb-btn tr-sign', 'The same', signArt('=') + '<span>same</span>', function () { choose('same', same); });
      same.dataset.v = 'same'; foot.append(same);
    } else if (signs) ['<', '=', '>'].forEach(function (s) {
      var b = button('hb-btn tr-sign tr-card', SIGN_SAY[s].replace('-', ' '), signArt(s), function () { choose(s, b); });
      b.dataset.v = s; foot.append(b);
    });

    function answer() {
      if (building) return mine === start ? null : mine;
      if (q.kind === 'order') return order.length === n ? order.map(function (i) { return q.numbers[i]; }) : null;
      return chosen;
    }
    // Put the towers in the order picked, so the ropes run from each to the next.
    function lineUp(list) {
      var was = colX.slice(), xs = colX.slice();
      picks.forEach(function (b) { b.style.display = 'none'; });
      var vals = list.map(function (i) { return p.towers[i]; }), names = list.map(function (i) { return p.labels[i]; });
      stage.querySelectorAll('.tr-bob,.tr-hull').forEach(function (e) { e.remove(); });
      vals.forEach(function (v, k) {
        towers[k] = H.tower(stage, { x: xs[k], u: u, mode: mode, w: wideMax });
        towers[k].set(v); labels[k].textContent = names[k]; labels[k].style.left = xs[k] + 'px';
        var from = was[list[k]] - xs[k];
        towers[k].bobs.forEach(function (b) { move(b, [{ transform: 'translateX(' + from + 'px)' }, { transform: 'none' }], { duration: 700, easing: 'ease-in-out' }); });
      });
      return wait(800);
    }
    function onRope(i, near) {
      twill.el.style.visibility = '';
      twill.resize(n > 2 ? Math.min(onTop(), 130) : onTop());
      if (sky) foot.style.opacity = 0;
      return cross(stage, twill, seg(i), near).then(function () { foot.style.opacity = ''; if (!dead) return keepClear(300); });
    }

    // Everything is right: show it, the ropes, and the sign where signs have started.
    function celebrate() {
      done = true;
      var go;
      if (q.kind === 'match' || q.kind === 'gap') {
        tie();
        return onRope(0).then(function () { if (q.kind !== 'gap' || dead) return; H.say(['equals']); return toSign(); }).then(function () { return wait(300); });
      }
      if (q.kind === 'one') {
        return join().then(function () { if (dead) return; return ropesUp(); }).then(function () { if (dead) return; return onRope(0); });
      }
      if (q.kind === 'pick') {
        return closeUp().then(function () { if (dead) return; return ropesUp(); }).then(function () {
          if (dead) return;
          if (q.left === q.right) return onRope(0);
          wave(towers[Q.answer(q) === 'left' ? 0 : 1].bobs); twill.pose('point'); return wait(1000);
        });
      }
      if (q.kind === 'three') {
        wave(towers[Q.answer(q)].bobs);
        return ropesUp().then(function () { return wait(900); });
      }
      if (q.kind === 'order') {
        go = lineUp(order.slice());
        return go.then(function () { if (dead) return; return ropesUp(); }).then(function () { if (dead) return; return wait(500); }).then(function () { if (!dead) return toSign(); }).then(function () { return wait(500); });
      }
      var s = Q.answer(q);
      return takeAway().then(function () { if (dead) return; return ropesUp(); }).then(function () {
        if (dead) return;
        return s === '=' ? onRope(0) : wait(600);
      }).then(function () {
        if (dead) return;
        var v = q.kind === 'sums' ? null : [].concat(H.numberIds(q.a), SIGN_SAY[s], H.numberIds(q.b));
        H.say(v || SIGN_SAY[s]); return toSign();
      }).then(function () { return wait(900); });
    }

    function topOf(i) { var b = towers[i].bobs; return b[b.length - 1] || labels[i]; }
    function tapPick(i) { return { el: onTower(i), act: function () { picks[i].click(); } }; }
    function card(v) { return foot.querySelector('[data-v="' + v + '"]'); }
    // A line across the sky at a tower's top, so that heights can be compared.
    function mark(i) {
      var line = make('div', 'tr-part tr-mark');
      line.style.cssText = 'left:0;width:' + W + 'px;top:' + (towers[i].top() - 3) + 'px';
      stage.append(line); H.sayNumber(towers[i].value);
    }
    // The next single move. The moves that only point (pairs, tops, ropes) are WATCH ME's thinking aloud.
    function step() {
      if (dead || busy) return false;
      var a = Q.answer(q);
      if (building) return mine < a ? foot.children[1] : mine > a ? foot.children[0] : null;
      if (q.kind === 'pick') {
        if (ctx.watching) {
          var m = Math.min(q.left, q.right);
          if (paired < m) return { el: towers[0].bobs[paired], to: towers[1].bobs[paired], ms: 300, act: function () { pairLine(extra || pairSvg(), paired++); } };
          if (!waved && q.left !== q.right) {
            var more = towers[q.left > q.right ? 0 : 1], left = more.bobs.slice(m);
            waved = true; return { el: left[left.length - 1], ms: 900, act: function () { wave(left); } };
          }
          if (!waved) { waved = true; return { el: topOf(0), to: topOf(1), ms: 900, act: ropesUp }; }
        }
        if (chosen === a) return null;
        return a === 'same' ? card('same') : tapPick(a === 'left' ? 0 : 1);
      }
      if (q.kind === 'three') {
        if (ctx.watching && tops < n) return { el: topOf(tops), ms: 250, act: function () { mark(tops++); } };
        return chosen === a ? null : tapPick(a);
      }
      if (q.kind === 'order') {
        var want = a.map(function (v) { return q.numbers.indexOf(v); });
        if (order.some(function (i, k) { return i !== want[k]; })) return tapPick(order[order.length - 1]);
        return order.length < n ? tapPick(want[order.length]) : null;
      }
      if (ctx.watching) {
        var big = towers[1].value > towers[0].value ? 1 : 0, take = q.kind === 'sums' && q.op !== '+';
        // Ropes first, from top to top: then they close up into the sign, open end at the bigger.
        if (!roped) { roped = true; return { el: topOf(0), to: topOf(1), ms: take ? 5200 : 1400, act: function () { takeAway().then(function () { if (!dead) ropesUp(); }); } }; }
        if (!signed) { signed = true; return { el: topOf(big), ms: 1700, act: function () { learnt = true; toSign(); } }; }
      }
      return chosen === a ? null : card(a);
    }
    function goal() {
      if (q.kind === 'match') return towers[0].bobs;
      if (q.kind === 'gap') return towers[0].bobs.concat(labels[0]);
      if (signs) return [topOf(0), topOf(1)];
      return say;
    }
    function match() {
      if (building) return towers[1].bobs.length ? towers[1].bobs : labels[1];
      if (q.kind === 'order') return order.length === n ? [].concat.apply([], towers.map(function (t) { return t.bobs; })) : null;
      if (chosen === null) return null;
      if (signs) return card(chosen);
      if (q.kind === 'three') return towers[chosen].bobs;
      return chosen === 'same' ? card('same') : towers[chosen === 'left' ? 0 : 1].bobs;
    }

    draw();
    var resized = 0;
    function onResize() { clearTimeout(resized); resized = setTimeout(function () { if (!busy && !done) { ropes = []; draw(); } }, 200); }
    window.addEventListener('resize', onResize);

    return {
      answer: answer,
      goal: goal, match: match, step: step,
      tally: function () { return building ? towers[1].value : null; },
      right: function () { busy = true; H.say(turn % 2 ? 'yes' : 'brilliant'); return celebrate(); },
      slip: function (a) {
        busy = true;
        var after;
        if (q.kind === 'match' || q.kind === 'gap') {
          after = onRope(0, Math.abs(mine - Q.answer(q)) === 1).then(function () { if (dead) return; waiting(); });
        } else if (q.kind === 'one') {
          after = join().then(function () { if (!dead) return ropesUp(); }).then(function () { if (!dead) return onRope(0, Math.abs(mine - Q.answer(q)) === 1); })
            .then(function () { if (!dead) waiting(); });
        } else if (q.kind === 'pick') {
          after = closeUp().then(function () { if (!dead) return pairUp(); }).then(function () { if (!dead) return ropesUp(); }).then(function () { if (!dead) return onRope(0, Math.abs(q.left - q.right) === 1); });
        } else if (q.kind === 'three') {
          // A line at the chosen top: who stands above it, or below?
          extra = make('div', 'tr-part'); extra.style.cssText = 'left:0;width:' + W + 'px;top:' + (towers[a].top() - 3) + 'px;height:6px;background:#ffe25a;z-index:4';
          stage.append(extra); wave(towers[Q.answer(q)].bobs);
          after = wait(900).then(function () { if (!dead) return ropesUp(); }).then(function () { return wait(1200); });
        } else if (q.kind === 'order') {
          var list = order.slice();
          after = lineUp(list).then(function () { if (!dead) return ropesUp(); }).then(function () {
            if (dead) return;
            for (var i = 0; i < n - 1; i++) if (towers[i].value > towers[i + 1].value) return onRope(i);
          });
        } else {
          after = takeAway().then(function () { if (!dead) return ropesUp(); }).then(function () {
            if (!dead) return onRope(0, false);
          });
        }
        return after.then(function () { busy = false; if (extra) { extra.remove(); extra = null; } });
      },
      // The child puts it right; then the same question comes back fresh.
      mend: function () {
        chosen = null;
        if (q.kind === 'order') {
          order = []; ropes.forEach(function (r) { r.remove(); }); ropes = []; draw();
        } else paint();
        return new Promise(function (ok) { mended = ok; });
      },
      // After two slips: hands across, or empty places up to level.
      help: function () {
        if (helped) return;
        helped = true;
        if (q.kind === 'match' || q.kind === 'gap' || q.kind === 'one') {
          var want = q.kind === 'gap' ? q.a + q.b : towers[0].value + (q.kind === 'one' && !joined ? (q.ask === 'more' ? 1 : -1) : 0);
          // Empty places up to where it would be level (a gold line where the towers are in blocks).
          if (mode === 'column') for (var k = towers[1].value; k < want; k++) {
            var g = make('div', 'tr-bob', H.ghostBob());
            g.style.cssText = 'z-index:2;' + hole(colX[1], k);
            stage.append(g);
          }
          if (mode !== 'column' || towers[1].value > want) {
            var line = make('div', 'tr-part');
            line.style.cssText = 'left:' + (colX[1] - towers[1].width) + 'px;width:' + towers[1].width * 2 + 'px;top:' + (Ht - want * unit - 4) + 'px;height:8px;background:#ffe25a;border:0;z-index:4';
            stage.append(line);
          }
        } else if (q.kind === 'pick') closeUp().then(function () { if (!dead) pairUp(); });
        else if (q.kind === 'sums') takeAway();
        else towers.forEach(function (t) {
          var line = make('div', 'tr-part');
          line.style.cssText = 'left:0;width:' + W + 'px;top:' + (t.top() - 2) + 'px;height:4px;background:#fff;z-index:2;border:0';
          stage.append(line);
        });
      },
      reveal: function () {
        busy = true; H.say('lets-look');
        if (building) { mine = Q.answer(q); ropes = []; draw(); }
        else if (q.kind === 'order') { order = Q.answer(q).map(function (v) { return q.numbers.indexOf(v); }); ropes.forEach(function (r) { r.remove(); }); ropes = []; var keep = order.slice(); draw(); order = keep; }
        else { chosen = Q.answer(q); paint(); }
        return wait(500).then(function () { if (dead) return; if (q.kind === 'pick') return closeUp().then(pairUp).then(celebrate); return celebrate(); });
      },
      // Shows how to move, never what to answer. Where it only passes over the choices, it does not tap.
      ghost: function () {
        var bell = document.querySelector('.hb-bell'), a = Q.answer(q), hint = first, hover = false;
        first = false;
        function over(list) { hover = true; return list; }
        function sweep(list) { return over(list); }
        var to = (function () {
          if (building) {
            var key = function () { return foot.children[a > mine ? 1 : 0]; };
            if (q.kind === 'one') return mine !== start && !mended ? [bell] : over([foot.children[0], foot.children[1]]);
            if (mended) return [key()];
            if (mine === a) return [bell];
            return hint && mine === start ? [key()] : [onTower(1)];
          }
          if (mended) {      // putting it right: the hand may show where
            if (q.kind === 'order') return order.length < n ? [onTower(q.numbers.indexOf(a[order.length]))] : [bell];
            var t = q.kind === 'pick' ? ['left', 'right'].indexOf(a) : picks.length && typeof a === 'number' ? a : -1;
            return t >= 0 && towers[t] ? [onTower(t)] : [].slice.call(foot.children).filter(function (b) { return b.dataset.v === String(a); });
          }
          if (q.kind === 'order') {
            if (order.length === n) return [bell];
            if (order.length) return sweep(towers.map(function (_, i) { return i; }).filter(function (i) { return order.indexOf(i) < 0; }).map(onTower));
            return hint ? [onTower(q.numbers.indexOf(a[0]))] : sweep(towers.map(function (_, i) { return onTower(i); }));
          }
          if (answer() != null) return [bell];
          return sweep(picks.length ? towers.map(function (_, i) { return onTower(i); }) : [].slice.call(foot.children));
        })();
        document.documentElement.classList.toggle('tr-hover', hover);
        return to;
      },
      key: function (e) {
        if (building && (e.key === '+' || e.key === '=')) change(1);
        else if (building && (e.key === '-' || e.key === 'Backspace')) change(-1);
        else if (signs && /^[<>=]$/.test(e.key)) choose(e.key, foot.querySelector('[data-v="' + e.key + '"]'));
        else return;
        e.preventDefault();
      },
      destroy: function () { dead = true; clearTimeout(resized); window.removeEventListener('resize', onResize); },
      test: {
        right: function () { give(Q.answer(q)); },
        wrong: function () {
          var a = Q.slip(q);
          if (building) {
            var good = Q.answer(q), cap = p.hard - (q.kind === 'gap' ? q.c : 0);
            var other = [a, good + (wrongs % 2 ? -1 : 1), good - (wrongs % 2 ? -1 : 1), good + 2, good - 2];
            wrongs++;
            a = other.filter(function (v) { return v !== good && v !== start && v >= 0 && v <= cap; })[0];
          }
          give(a);
        },
        mend: function () { give(Q.answer(q)); }
      }
    };
    function give(a) {
      if (building) { var g = 0; while (mine !== a && g++ < 120) foot.children[a > mine ? 1 : 0].click(); return; }
      if (q.kind === 'order') {
        order.slice().reverse().forEach(function (i) { if (!mended) picks[i].click(); });
        a.forEach(function (v) { picks[q.numbers.indexOf(v)].click(); });
        return;
      }
      if (q.kind === 'three') picks[a].click();
      else if (q.kind === 'pick' && a !== 'same') picks[a === 'left' ? 0 : 1].click();
      else foot.querySelector('[data-v="' + a + '"]').click();
    }
  }

  // ---------------------------------------------------------------- pictures: cover, between, finish
  function tableau(el, left, right, opt) {
    opt = opt || {};
    var t = make('div', 'tr-tale'), stage = make('div', 'tr-stage'); t.append(stage); el.append(t);
    var W = stage.clientWidth || innerWidth, Hh = stage.clientHeight || innerHeight;
    var base = Hh * (Hh < 500 ? .8 : .79), maxH = Math.min(Hh * .34, W * .6);
    stage.style.bottom = (Hh - base) + 'px';
    var u = Math.min(maxH / 5, W * .16), s = Math.min(W * .9, 760), x0 = W / 2 - s * .34, x1 = W / 2 + s * .34, T = Math.min(Hh * .34, W * .55, 300);
    var a = H.tower(stage, { x: x0, u: u }).set([left]), b = H.tower(stage, { x: x1, u: u }).set([right]);
    var seg = { x0: a.right(), x1: b.left(), y0: a.top(), y1: b.top(), f0: base - 4, f1: base - 4 };
    var rope = H.ropeBetween(stage).set(seg), twill = Twill(stage, T);
    var at = ropeAt(seg, opt.t == null ? .5 : opt.t);
    twill.place(at.x, at.y);
    return { stage: stage, twill: twill, rope: rope, seg: seg, T: T, W: W, base: base, mid: (seg.x0 + seg.x1) / 2 };
  }
  H.play({
    mount: document.getElementById('game'),
    questions: Q,
    game: {
      id: 'two-ropes', title: 'Two Ropes', who: 'twill', place: 'deck',
      // One show for each kind of turn that looks or works differently.
      task: function (q) {
        if (q.kind === 'pick') return q.left === q.right ? 'same' : q.ask;
        if (q.kind === 'match') return 'level';
        if (q.kind === 'one') return 'one-' + q.ask;
        if (q.kind === 'three') return q.ask;
        if (q.kind === 'sums') return q.op === '+' ? 'sums-add' : 'sums-take';
        return q.kind;
      },
      sample: function (q) {
        if (q.kind === 'pick') {
          var level = q.left === q.right;
          return { kind: 'pick', left: level ? 3 : q.ask === 'more' ? 4 : 5, right: level ? 3 : 2, ask: q.ask, spread: null };
        }
        if (q.kind === 'match') return { kind: 'match', have: 2, target: 5 };
        if (q.kind === 'one') return { kind: 'one', n: q.ask === 'more' ? 4 : 5, ask: q.ask };
        if (q.kind === 'gap') return { kind: 'gap', a: 3, b: 2, c: 2 };
        if (q.kind === 'three') return { kind: 'three', towers: q.ask === 'most' ? [3, 7, 5] : [6, 2, 4], ask: q.ask };
        if (q.kind === 'order') return { kind: 'order', numbers: [7, 2, 5] };
        if (q.kind === 'compare') return { kind: 'compare', a: 3, b: 8 };
        if (q.kind === 'measure') return { kind: 'measure', what: q.what, unit: q.unit, a: 8, b: 5 };
        return { kind: 'sums', op: q.op, a: q.op === '+' ? 3 : 5, b: q.op === '+' ? 2 : 3 };
      },
      prompt: function (q) {
        if (q.kind === 'pick') return q.ask === 'more' ? 'which-has-more' : 'fewer';
        if (q.kind === 'three') return q.ask;
        if (q.kind === 'match' || q.kind === 'gap') return 'make-them-the-same';
        if (q.kind === 'one') return q.ask === 'more' ? 'one-more' : 'one-less';
        if (q.kind === 'order') return 'least';
        return 'lets-try';
      },
      show: show,
      cover: function (el) { tableau(el, 4, 4, { t: .5 }); },
      between: function (el) {
        var s = tableau(el, 5, 5, { t: .12 });
        setTimeout(function () { levels = 1; cross(s.stage, s.twill, s.seg); }, 100);
        return 3600;
      },
      finish: function (el, stop) {
        var s = tableau(el, 5, 5, { t: .5 });
        if (stop !== 6) setTimeout(function () { if (s.stage.isConnected) { s.twill.go([{ x: s.mid, y: s.base }], 500); s.rope.to(signShape('=', s.mid, s.base - (s.base - s.seg.y0) * 1.1 - s.T * .5, Math.min(170, s.W * .3)), 1500); } }, 1200);
      }
    }
  });
})();
