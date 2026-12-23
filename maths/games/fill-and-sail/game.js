// Fill and Sail: move the crew (fill the empty seats first, a full ten sails), or let them off
// (a full boat opens when the singles run out), then set the harbour sign. Stops 13, 26, 27.
(function () {
  var H = window.HARBOUR, mount = document.getElementById('game'), Q = window.FILL_AND_SAIL_QUESTIONS;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var HULLS = ['#e8503f', '#2f9e8f', '#8a63d2', '#f08a24'];
  var BAG = '<svg viewBox="44 36 28 28" aria-hidden="true"><path d="M52,45v-4q0,-3 3,-3h6q3,0 3,3v4" fill="none" stroke="#2b2250" stroke-width="3"/><rect x="46" y="45" width="24" height="17" rx="3.4" fill="#b8602f" stroke="#2b2250" stroke-width="3"/><path d="M52,46v15M64,46v15" stroke="#ffd27a" stroke-width="3"/></svg>';

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function button(cls, label, html) { var b = make('button', cls, html); b.type = 'button'; b.setAttribute('aria-label', label); return b; }
  function move(el, frames, opt) { return !calm.matches && el && el.animate ? el.animate(frames, opt) : null; }

  // A small whole boat with n Bobs: a full one is ten.
  function mini(n, colour, look) {
    var art = H.boat({ colour: colour }), box = make('span', 'fs-mini', art.svg);
    for (var i = 0; i < n; i++) {
      var s = art.seat(i), b = make('span', '', H.bob({ look: look }));
      b.style.cssText = 'left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%;height:' + s.h + '%';
      box.append(b);
    }
    return box;
  }

  /* ---- the sum, as numbers: what is here at the start, and who is to move ---- */
  function shape(q) {
    var s = { take: q.kind === 'take', a: q.a, groups: [], boats: 0 };
    if (q.kind === 'missing') { s.a = q.result; s.groups = [q.b % 10]; s.boats = q.b / 10 | 0; }
    else if (q.kind === 'three') s.groups = [q.b, q.c];
    else if (q.kind === 'add') { s.groups = [q.b % 10]; s.boats = q.b / 10 | 0; }
    s.tens = s.a / 10 | 0; s.ones = s.a % 10;
    // Up to ten, the passengers to be taken from are all in the one boat.
    if (s.take && s.a <= 10) { s.tens = 0; s.ones = s.a; }
    if (s.take) {
      s.boats = Math.min(q.b / 10 | 0, s.tens);
      s.groups = [q.b - 10 * s.boats];
    }
    return s;
  }

  // Length or money, drawn true: a on the ruler or in coins, then b.
  function ruler(q) {
    var take = q.kind === 'take', total = take ? q.a : q.a + q.b, end = Math.ceil(total / 10) * 10, out = '';
    var x = function (cm) { return 24 + cm * 392 / end; };          // only as long as is needed, so it is big
    function strip(from, to, fill, dashed) {
      out += '<rect x="' + x(from) + '" y="44" width="' + (x(to) - x(from)) + '" height="56" rx="4" fill="' + fill + '" stroke="#2b2250" stroke-width="3"' + (dashed ? ' stroke-dasharray="7 5" fill-opacity=".35"' : '') + '/>';
    }
    // Lengths are named above their strips, kept apart when a strip is short.
    function labels(at1, one, at2, two) {
      var l = Math.max(40, Math.min(x(at1), 310)), r = Math.min(400, Math.max(x(at2), l + 90));
      [[l, x(at1), one], [r, x(at2), two]].forEach(function (p) {
        out += '<path d="M' + p[0] + ',34L' + p[1] + ',50" stroke="#2b2250" stroke-width="2.5"/><text x="' + p[0] + '" y="30" text-anchor="middle" font-size="32" fill="#2b2250" font-family="Fredoka One,sans-serif">' + p[2] + '</text>';
      });
    }
    if (take) { strip(0, q.a - q.b, '#ffd02e'); strip(q.a - q.b, q.a, '#e8568a', true); labels((q.a - q.b) / 2, '?', q.a - q.b / 2, '&minus;' + q.b); }
    else { strip(0, q.a, '#ffd02e'); strip(q.a, total, '#7ee0d2'); labels(q.a / 2, q.a, q.a + q.b / 2, q.b); }
    out += '<rect x="12" y="104" width="416" height="52" rx="6" fill="#f6cd92" stroke="#2b2250" stroke-width="3"/>';
    var fine = end > 50 ? 2 : 1, every = end > 50 ? 10 : 5;
    for (var i = 0; i <= end; i += fine) out += '<path d="M' + x(i) + ',105v' + (i % every ? 10 : 20) + '" stroke="#2b2250" stroke-width="' + (i % every ? 1.5 : 3) + '"/>';
    for (i = 0; i <= end; i += 10) out += '<text x="' + x(i) + '" y="148" text-anchor="middle" font-size="20" fill="#2b2250" font-family="Fredoka One,sans-serif">' + i + '</text>';
    return '<svg class="fs-ruler" viewBox="0 0 440 160" role="img" aria-label="ruler">' + out + '</svg>';
  }
  // One purse. `out` is what is spent from it: those coins are marked as leaving. When there are not
  // enough pennies to give, one 10p is shown changed into ten of them.
  function purse(n, out) {
    var t = n / 10 | 0, o = n % 10, tens = '', ones = '';
    out = out || 0;
    if (out % 10 > o) { t--; o += 10; }
    function coin(v, gone) { var c = H.props.coin({ value: v, fit: true }); return gone ? '<span class="fs-gone">' + c + '</span>' : c; }
    for (var i = 0; i < t; i++) tens += coin('10p', i >= t - (out / 10 | 0));
    for (i = 0; i < o; i++) ones += coin('1p', i >= o - out % 10);
    return '<span class="fs-purse">' + (tens ? '<span>' + tens + '</span>' : '') + (ones ? '<span>' + ones + '</span>' : '') + '</span>';
  }
  function sumHtml(q, shown) {
    var u = q.unit || '', ans = (shown == null ? '?' : shown) + u, text;
    if (q.kind === 'missing') text = q.result + ' = ' + (shown == null ? '?' : shown) + ' &minus; ' + q.b;
    else if (q.kind === 'three') text = q.a + ' + ' + q.b + ' + ' + q.c + ' = ' + ans;
    else text = q.a + u + (q.kind === 'add' ? ' + ' : ' &minus; ') + q.b + u + ' = ' + ans;
    return '<span>' + text + '</span>';
  }
  function moneyOrLength(q) {
    if (q.unit === 'cm') return ruler(q);
    return '<span class="fs-coins">' + (q.kind === 'add' ? purse(q.a) + '<b>+</b>' + purse(q.b) : purse(q.a, q.b) + '<b>&minus;' + q.b + 'p</b>') + '</span>';
  }

  var turn = 0;

  function show(el, q, ctx) {
    var s = shape(q), story = q.story, serial = ++turn, gone = false, timers = [];
    var colour = HULLS[(ctx.stage - 1) % HULLS.length];
    var root = make('div', 'fs'), sea = make('div', 'fs-sea'), dock = make('div', 'fs-dock'), water = make('div', 'fs-water'), hold = make('div', 'fs-hold');
    var sum = button('fs-sum', 'The sum: hear the question'), slot = make('div', 'fs-slot'), captain = make('div', 'fs-dollop');
    var card = null, f = null, tens, ones, boats, groups, bags, wheels = [0, 0, 0], touched = false, glow = null;
    var phase = 'move', busy = false, locked = false, demo = false, numbers = false, speed = 1, mended = null, skiing = null;
    if (ctx.scene) ctx.scene.still(true);

    function later(ms, fn) { timers.push(setTimeout(function () { if (serial === turn && !gone) fn(); }, ms * speed)); }
    function wait(ms) { return new Promise(function (ok) { later(ms, ok); }); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; busy = false; }
    function pose(p) { captain.innerHTML = H.who.dollop({ pose: p }); H.still(captain, p === 'idle' || p === 'point'); }

    /* ---- what is where ---- */
    function reset() {
      clearTimers(); clearFlying();
      tens = s.tens; ones = s.ones; boats = s.boats; groups = s.groups.slice(); bags = s.take && story ? s.groups[0] : 0;
      water.querySelectorAll('.fs-deck,.fs-link').forEach(function (n) { n.remove(); });
      paintBoat(); paintDock(); paintCrew();
    }
    function done() { return !boats && groups.every(function (g) { return !g; }); }
    function clearFlying() { document.querySelectorAll('body>.fs-fly,body>.fs-drag').forEach(function (n) { n.remove(); }); }

    /* ---- the filling boat (the FRAME engine's seats) ---- */
    function paintBoat() {
      if (f) f.destroy();
      f = H.frame(water, hold, { boats: [10], colour: colour, fill: ones });
      f.lock(true);
      f.seats.forEach(function (b, i) {
        b.addEventListener('click', function () { seatTap(i); });
        b.addEventListener('pointerdown', function (e) { if (s.take && i < ones) dragStart(e, 'off'); });
      });
      markBags(); label();
    }
    // Picture stories: those with suitcases are the ones getting off.
    function markBags() {
      f.seats.forEach(function (b, i) {
        var bob = b.querySelector('.hf-bob');
        if (bob && i < ones && i >= ones - bags && !bob.dataset.bag) { bob.innerHTML = H.bob({ suitcase: true }); bob.dataset.bag = '1'; }
      });
    }
    // On a moored boat the number sits under the two rows of faces, never over one.
    function placeMarks() {
      [].forEach.call(dock.querySelectorAll('.fs-moored>.fs-label'), function (m) {
        var b = m.parentNode, tall = Math.min(b.clientHeight, b.clientWidth * 78 / 120);
        m.style.top = (b.clientHeight - tall) / 2 + tall * .67 + 'px';
        m.style.fontSize = Math.max(11, Math.min(15, tall * .27)) + 'px';
      });
    }
    function label() {
      root.querySelectorAll('.fs-label').forEach(function (n) { n.remove(); });
      if (!numbers) return;
      [].forEach.call(dock.querySelectorAll('.fs-moored'), function (b, i) { b.append(make('span', 'fs-label', String((i + 1) * 10))); });
      // Above the top row of Bobs, below the bottom row.
      for (var i = 0; i < ones; i++) f.seats[i].append(make('span', 'fs-label ' + (i < 5 ? 'fs-above' : 'fs-below'), String(tens * 10 + i + 1)));
      placeMarks();
    }

    /* ---- the full boats, moored in the bay: ten spots ---- */
    var NEXT = HULLS[(ctx.stage) % HULLS.length];
    function spot(i) {
      var m = ctx.place.moorings.at(Math.max(0, Math.min(9, i)));
      // Low and wide, two rows of moorings leave no room for the sum above the sign: one row of ten.
      if (innerWidth > innerHeight && innerHeight <= 500 && Math.abs(ctx.place.moorings.at(0).y - ctx.place.moorings.at(9).y) > 1) {
        var k = Math.max(0, Math.min(9, i)), one = (innerWidth - 16 - 8 * 3 - 8) / 10;
        return { left: 8 + k * (one + 3) + (k > 4 ? 5 : 0), top: 68, width: one, height: 44 };
      }
      var w = m.w * innerWidth / 100, h = m.h * innerHeight / 100, tall = Math.max(44, h);
      return { left: m.x * innerWidth / 100, top: m.y * innerHeight / 100 - (tall - h) / 2, width: w, height: tall };
    }
    function oneRow() { return Math.abs(spot(0).top - spot(9).top) < 2; }
    // Those on the way wait at the far end of the moorings, bobbing, in another colour.
    function comingSpot(k) { return (oneRow() || s.tens + s.boats > 5 ? 9 : 4) - k; }
    function put(e, r) { e.style.left = r.left + 'px'; e.style.top = r.top + 'px'; e.style.width = r.width + 'px'; e.style.height = r.height + 'px'; return e; }
    function paintDock() {
      dock.innerHTML = '';
      for (var i = 0; i < tens; i++) dock.append(dockBoat(i));
      if (!s.take) for (var k = 0; k < boats; k++) dock.append(comingBoat(k));
      bagBoats();
    }
    function dockBoat(i) {
      var b = button('fs-boat fs-moored', s.take ? 'Full boat of ten: send away or open' : 'Full boat of ten', H.props.tenboat({ colour: colour }));
      b.addEventListener('click', function () { dockTap(b); });
      if (!s.take) b.tabIndex = -1;
      return put(b, spot(i));
    }
    function comingBoat(k) {
      var b = button('fs-boat fs-coming', 'A full boat of ten on the way: bring it in', '<span class="fs-float">' + H.props.tenboat({ colour: NEXT }) + '</span>');
      if (q.kind === 'missing' && story) b.append(make('span', 'fs-bag', BAG));
      b.addEventListener('click', boardBoat);
      return put(b, spot(comingSpot(k)));
    }
    // In a picture story, as many moored boats as are going carry a suitcase.
    function bagBoats() {
      if (!(s.take && story)) return;
      [].forEach.call(dock.children, function (b, i) {
        var old = b.querySelector('.fs-bag'), on = i >= tens - boats;
        if (on && !old) b.append(make('span', 'fs-bag', BAG));
        if (!on && old) old.remove();
      });
    }

    /* ---- the pontoon: singles waiting to board (or places for those getting off) ---- */
    var pontoons = [];
    function paintCrew() {
      var old = slot.querySelector('.fs-crew'); if (old) old.remove();
      var crew = make('div', 'fs-crew'); pontoons = [];
      s.groups.forEach(function (n, g) {
        var p = button('fs-pontoon', s.take ? 'The pontoon: one gets off' : 'The pontoon: one Bob boards');
        var deck = make('span', 'fs-deck', H.props.pontoon({ pads: 9 }));
        var total = s.take ? n : groups[g], full = s.take ? n - groups[g] : groups[g];
        for (var k = 0; k < total; k++) {
          var at = padAt(k), one = make('span', 'fs-on' + (k < full ? ' is-here' : ''), k < full ? H.bob({ look: 'up', suitcase: (s.take && story) || q.kind === 'missing' }) : H.ghostBob());
          one.style.left = (at.x - 42) / 5.8 + '%'; one.style.top = (at.y - 74) / 2.6 + '%';
          deck.append(one);
        }
        p.append(deck);
        p.addEventListener('click', function () { if (!dragged) pontoonTap(g); });
        p.addEventListener('pointerdown', function (e) { if (!s.take && groups[g]) dragStart(e, g); });
        crew.append(p); pontoons.push(p);
      });
      slot.append(crew);
      crew.hidden = phase === 'wheels';
    }
    function padAt(k) { return k < 9 ? H.props.pontoon.at(k) : { x: 140 + (k - 9) * 100, y: 110 }; }

    /* ---- moving ---- */
    function can() { return !card && !locked && !busy && !demo && phase === 'move'; }
    function seatTap(i) { if (!can() || dragged) return; if (s.take) { if (i < ones) off(); } else if (i >= ones) board(firstGroup()); }
    function pontoonTap(g) { if (!can()) return; if (s.take) off(); else board(g); }
    function dockTap(b) {
      if (!can() || !s.take) return;
      if (!ones && groups[0]) openBoat(b); else if (boats) leave(b); else wobble(b);
    }
    function wobble(e) { move(e, [{ rotate: '0deg' }, { rotate: '-7deg' }, { rotate: '7deg' }, { rotate: '0deg' }], { duration: 350 }); }
    function firstGroup() { for (var g = 0; g < groups.length; g++) if (groups[g]) return g; return -1; }

    // One Bob from pontoon g into the first empty seat. Ten aboard: they sail.
    function board(g) {
      if (g < 0 || !groups[g] || ones > 9) return;
      var from = pontoons[g].getBoundingClientRect();
      var h = hold.querySelector('.hf-queue');
      f.lock(false); f.add(); f.lock(true);
      var bob = f.seats[ones].querySelector('.hf-bob');
      if (bob) {
        var z = bob.getBoundingClientRect();
        if (bob.getAnimations) bob.getAnimations().forEach(function (a) { a.cancel(); });
        move(bob, [{ transform: 'translate(' + (from.left + from.width / 2 - z.left - z.width / 2) + 'px,' + (from.top + from.height / 2 - z.top) + 'px)' }, { transform: 'translateY(-40%)', offset: .7 }, { transform: 'none' }], { duration: 340 * speed });
      }
      ones++; groups[g]--; label(); paintCrew(); ctx.changed();
      if (ones === 10) fullBoat(); else settle();
    }
    // The exchange: ten link arms, honk, and the boat sails up to the others.
    function fullBoat() {
      busy = true;
      later(380, function () {
        link(); f.wave(); H.noise('tick');
        later(500, function () {
          H.noise('dollop'); if (!demo) H.say('full-boat');
          fly(water.querySelector('.hf-boat'), nextMooring(), function () {
            tens++; ones = 0; busy = false; paintDock(); paintBoat(); settle();
          });
        });
      });
    }
    function link() {
      var box = water.querySelector('.hf-boat'), arms = '';
      for (var i = 0; i < 9; i++) if (i !== 4) arms += '<path d="M' + (120 + (i % 5) * 100 + 30) + ',' + (i < 5 ? 190 : 290) + ' q20,22 40,0"/>';
      arms += '<path d="M520,206 q34,40 6,82"/>';
      var svg = make('span', 'fs-link', '<svg viewBox="0 0 680 440" width="100%" height="100%"><g fill="none" stroke="#2b2250" stroke-width="9" stroke-linecap="round">' + arms + '</g></svg>');
      box.append(svg);
    }
    function nextMooring() { return spot(tens); }
    // A copy of a boat glides to a place on the screen.
    function fly(from, to, then) {
      var r = from.getBoundingClientRect(), c = from.cloneNode(true);
      c.className += ' fs-fly';
      c.style.cssText = 'position:fixed;z-index:9;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
      c.style.setProperty('--u', from.closest('.hf-fleet') ? from.closest('.hf-fleet').style.getPropertyValue('--u') : '');
      from.style.visibility = 'hidden';
      var scale = to.width / r.width, a = null;
      document.body.append(c);
      a = move(c, [{ transform: 'none' }, { transform: 'translate(' + (to.left + to.width / 2 - r.left - r.width / 2) + 'px,' + (to.top + to.height / 2 - r.top - r.height / 2) + 'px) scale(' + scale + ')' }], { duration: 650 * speed, easing: 'ease-in-out', fill: 'forwards' });
      later(a ? 660 : 200, function () { c.remove(); then(); });
    }
    function boardBoat() {
      if (!can() && !demo) return;
      if (busy || (locked && !demo) || !boats) return;
      var b = dock.querySelector('.fs-coming'); if (!b) return;
      busy = true; H.noise('dollop');
      fly(b, nextMooring(), function () { busy = false; boats--; tens++; paintDock(); label(); paintCrew(); settle(); });
      ctx.changed();
    }
    // One passenger gets off on to the pontoon.
    function off() {
      if (!groups[0] || !ones) { if (groups[0]) hint(); return; }
      f.lock(false); f.remove(ones - 1); f.lock(true);
      document.querySelectorAll('body>.hf-drag').forEach(function (d) { d.remove(); });
      ones--; groups[0]--; if (bags) bags--; label(); paintCrew(); H.noise('bob'); ctx.changed();
      settle();
    }
    function leave(b) {
      var r = b.getBoundingClientRect();
      busy = true; H.noise('dollop');
      fly(b, { left: innerWidth + 20, top: r.top, width: r.width, height: r.height }, function () { busy = false; tens--; boats--; paintDock(); label(); paintCrew(); settle(); });
      ctx.changed();
    }
    // Not enough singles: a full boat opens and ten step out into the empty boat.
    function openBoat(b) {
      busy = true; H.noise('tick');
      fly(b, water.querySelector('.hf-boat').getBoundingClientRect(), function () {
        tens--; ones = 10; bags = story ? groups[0] : 0; paintDock(); paintBoat(); H.noise('splash');
        f.seats.forEach(function (seat, i) {
          move(seat.querySelector('.hf-bob'), [{ transform: 'scale(.1)' }, { transform: 'scale(1.2)', offset: .7 }, { transform: 'none' }], { duration: 300 * speed, delay: i * 60 * speed, fill: 'backwards' });
        });
        later(850, function () { busy = false; settle(); });
      });
      ctx.changed();
    }
    function hint() { var m = nextMove(); if (m) wobble(m.el); }
    // The next right move, for the ghost hand, the demonstration and the tests.
    function nextMove() {
      if (s.take) {
        if (groups[0] && ones) return { el: f.seats[ones - 1], act: off, ms: 330 };
        if (groups[0]) { var last = dock.lastElementChild; return { el: last, act: function () { openBoat(last); }, ms: 1650 }; }
        if (boats) { var b = dock.lastElementChild; return { el: b, act: function () { leave(b); }, ms: 750 }; }
        return null;
      }
      if (boats) return { el: dock.querySelector('.fs-coming'), act: boardBoat, ms: 750 };
      var g = firstGroup();
      if (g < 0) return null;
      return { el: pontoons[g].querySelector('.fs-on.is-here'), act: function () { board(g); }, ms: ones === 9 ? 2000 : 380 };
    }
    // All moved: the pontoon gives way to the sign.
    function settle() {
      ctx.changed();
      if (demo || phase !== 'move' || !done()) return;
      busy = true;
      later(500, function () { busy = false; toWheels(); ctx.changed(); });
    }
    function toWheels() {
      phase = 'wheels';
      var crew = slot.querySelector('.fs-crew'); if (crew) crew.hidden = true;
      paintSign();
    }

    /* ---- the harbour sign ---- */
    var panel = make('div', 'fs-wheels'), art = make('div'), turns = [], noHundreds = ctx.stop === 13 || q.kind === 'three';   // these sums never need them
    [0, 1, 2].forEach(function (i) {
      var at = H.props.sign.at(i, [noHundreds ? null : 0, 0, 0]);
      [1, -1].forEach(function (d) {
        var b = button('fs-turn ' + (d > 0 ? 'fs-up' : 'fs-down'), ['Hundreds', 'Tens', 'Ones'][i] + (d > 0 ? ' up' : ' down'));
        if (!at) b.hidden = true; else b.style.left = (at.x - 8 - 14) / 3.32 + '%'; b.style.top = (d > 0 ? 62 - 10 : 133 - 10) / 2.08 + '%';
        b.addEventListener('click', function () { if (!spun) spin(i, d); });
        b.addEventListener('pointerdown', function (e) { if (e.button > 0) return; spun = false; wheelDrag = { id: e.pointerId, i: i, y: e.clientY }; });
        turns.push(b); panel.append(b);
      });
    });
    panel.prepend(art);
    function value() {
      var h = wheels[0], t = wheels[1], o = wheels[2], text = (h ? h : '') + '' + (h || t ? t : '') + o;
      // More than nine ones will not fit one place: "5" and "13" reads 513, which is never right.
      return o > 9 ? text : Number(text);
    }
    function paintSign() {
      panel.hidden = phase !== 'wheels';
      art.innerHTML = H.props.sign({ wheels: noHundreds ? [null, wheels[1], wheels[2]] : wheels, glow: glow }).replace('viewBox="0 0 360 250"', 'viewBox="14 10 332 208"');
      var svg = art.firstChild; svg.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%');
      turns.forEach(function (b, k) { b.setAttribute('aria-description', String(wheels[k / 2 | 0])); });
    }
    function setWheels(h, t, o) { wheels = [h, t, o]; touched = true; paintSign(); }
    function setNumber(n) { setWheels(n / 100 | 0, (n / 10 | 0) % 10, n % 10); }
    function spin(i, d) {
      if (locked || demo || phase !== 'wheels') return;
      var v = wheels[i];
      if (i === 0) v = (v + 1) % 2;
      else if (i === 1) v = (v + d + 10) % 10;
      // Ones go up past nine to thirteen and on; down from nought is nine.
      else v = d > 0 ? (v >= 13 ? 0 : v + 1) : (v === 0 ? 9 : v - 1);
      wheels[i] = v; touched = true; H.tick(); paintSign(); ctx.changed();
      if (mended && value() === Q.answer(q)) { var ok = mended; mended = null; locked = true; pose('happy'); ok(); }
    }

    /* ---- dragging: a wheel, or a Bob between pontoon and boat ---- */
    var wheelDrag = null, spun = false, drag = null, dragged = false;
    function dragStart(e, from) { if (e.button > 0 || !can()) return; dragged = false; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: from, art: null }; }
    function onMove(e) {
      if (wheelDrag && e.pointerId === wheelDrag.id) {
        while (Math.abs(e.clientY - wheelDrag.y) >= 30) {
          var d = e.clientY < wheelDrag.y ? 1 : -1;
          wheelDrag.y -= d * 30; spun = true; spin(wheelDrag.i, d);
        }
      }
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.art) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 14) return;
        drag.art = make('div', 'fs-drag', H.bob()); document.body.append(drag.art); dragged = true;
      }
      drag.art.style.left = e.clientX + 'px'; drag.art.style.top = e.clientY + 'px';
    }
    function onUp(e) {
      if (wheelDrag && e.pointerId === wheelDrag.id) { wheelDrag = null; setTimeout(function () { spun = false; }, 50); }
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (d.art) {
        d.art.remove();
        var r = (d.from === 'off' ? slot : water).getBoundingClientRect();
        if (e.type === 'pointerup' && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom && can()) {
          if (d.from === 'off') off(); else board(d.from);
        }
      }
      setTimeout(function () { dragged = false; }, 50);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    /* ---- money and length: the picture, big, first; a tap on the sum brings it back ---- */
    function openCard() {
      if (card) return;
      card = button('fs-card', 'Ready: start', moneyOrLength(q) + '<span class="fs-cardsum">' + sumHtml(q) + '</span><span class="fs-go"></span>');
      card.addEventListener('click', function () { closeCard(); ctx.changed(); });
      root.append(card); sum.style.visibility = 'hidden'; size();
    }
    function closeCard() { if (card) card.remove(); card = null; sum.style.visibility = ''; }

    /* ---- where things go: tens at the moorings, the boat as big as it will go ---- */
    function box(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; }
    function size() {
      if (gone) return;
      var W = innerWidth, Ht = innerHeight, host = ctx.place.host, R = 680 / 440;
      var hx = host.x * W / 100, hy = host.y * Ht / 100, dh = host.h * Ht / 100, dw = dh * 1.1;
      var most = Math.max(s.tens + (s.take ? 0 : s.boats), Q.answer(q) / 10 | 0);
      var moor = spot(most > 5 && !oneRow() ? 9 : 0), top = most ? moor.top + moor.height + 4 : moor.top;
      var two = W >= 700 || W > Ht, tiny = !two && Ht < 650, three = s.groups.length > 1;
      captain.hidden = tiny;
      box(captain, hx, hy, dw, dh);
      sum.style.width = sum.style.height = '';
      sum.style.left = '0px';
      // Low and wide, a long sum is set a little smaller so that it stays over the sign, off the boats.
      sum.style.fontSize = '';
      if (W > Ht && Ht <= 500 && sum.offsetWidth > 244) sum.style.fontSize = parseFloat(getComputedStyle(sum).fontSize) * 208 / (sum.offsetWidth - 36) + 'px';
      var sumH = sum.hidden ? 0 : sum.offsetHeight, sumW = sum.hidden ? 0 : sum.offsetWidth;
      var sw, sh, x, y, cw, bw, bh;
      if (two) {
        var low = Ht <= 500, bell = low ? 86 : 112;
        // A long sum spans the bay above both; a short one sits over the pontoon or sign.
        var wide = sumW > Math.max(246, Math.min(470, W * .38)), head = wide ? sumH + 4 : 0, own = wide ? 0 : sumH + 4;
        var from_ = top + head;
        sw = Math.max(246, Math.min(470, W * .38, (Ht - from_ - own - 4) / .627));
        cw = Math.max(sw, wide ? 0 : sumW, three ? Math.min(640, W - bell - 390) : 0);
        sh = sw * .627;
        y = Math.max(0, Math.min(from_ + (low ? 0 : 12), Ht - 4 - own - sh));
        var right = y + own + sh > Ht - bell ? W - bell : W - 8;
        x = right - cw;
        box(sum, wide ? (W - sumW) / 2 : x + (cw - sumW) / 2, wide ? top : y, sumW, sumH);
        box(slot, x, y + own, cw, sh);
        box(panel, x + (cw - sw) / 2, y + own, sw, sh);
        top = from_;
        // The boat: above Dollop, or beside him, whichever makes it bigger.
        var room = x - 8, above = Math.min(room - 8, (hy - top) * R), beside = Math.min(room - hx - dw, (Ht - 4 - top) * R);
        var high = above >= beside;
        bw = Math.max(above, beside); bh = bw / R;
        var from = high ? 8 : hx + dw, floor = high ? hy : Ht - 4;
        box(water, from + (room - from - bw) / 2, top + Math.max(0, (floor - top - bh) / 2), bw, bh);
      } else {
        sw = tiny ? 243 : Math.max(246, Math.min(W - 8, Ht * .34, 430));
        sh = sw * .627;
        var bottom = tiny ? Ht - 2 : hy - 2;
        x = tiny ? 1 : (W - sw) / 2; y = bottom - sh;
        cw = three && !tiny ? W - 4 : sw;
        box(panel, x, y, sw, sh);
        box(slot, three ? 2 : x, y, three ? W - 4 : cw, three && tiny ? sh - 80 : sh);   // the bell keeps its corner
        box(sum, (W - sumW) / 2, y - sumH - 2, sumW, sumH);
        var space = y - sumH - 4 - top;
        bw = Math.min(W - 4, (space / .92) * R); bh = bw / R;
        // A tenth of the boat's box is sky, which may lie over the moorings.
        box(water, (W - bw) / 2, y - sumH - 4 - bh - Math.max(0, space - bh * .92) / 2, bw, bh);
      }
      if (three) {
        // Two pontoons: side by side or one above the other, whichever draws bigger Bobs.
        var pw = parseFloat(slot.style.width), ph = parseFloat(slot.style.height);
        var side2 = Math.min((pw - 8) / 2, 2.23 * ph), over = Math.min(pw, 2.23 * (ph - 8) / 2);
        slot.classList.toggle('fs-over', over > side2 * 1.1);
        slot.classList.toggle('fs-big', Math.max(side2, over) < 220);
      }
      if (card) {
        var low_ = Ht <= 500, ct = low_ ? 68 : Math.max(72, Ht * .1), cb = Ht - (Ht <= 500 ? 8 : 112), cwide = Math.min(W - 16, 760), cl = (W - cwide) / 2;
        if (Ht <= 500) { cwide = W - 104; cl = 8; }
        box(card, cl, ct, cwide, cb - ct);
        var used = low_ ? 130 : 170, rows = 0;
        [].forEach.call(card.querySelectorAll('.fs-purse>span'), function (r) { rows += Math.ceil(r.children.length / 5); });
        var side = Math.min((cwide - 70) / 10.8, (cb - ct - used) / 4.6), stack = Math.min((cwide - 40) / 5.4, (cb - ct - 210) / 9);
        var single = q.unit === 'p' && q.kind === 'take';
        if (single) { side = Math.min((cwide - 190) / 5.4, (cb - ct - used) / (rows / 2 * 2.3)); stack = Math.min((cwide - 40) / 5.4, (cb - ct - used - 50) / (rows / 2 * 2.3)); }
        card.style.setProperty('--ruler', Math.max(100, cb - ct - used) * 440 / 160 + 'px');
        card.style.setProperty('--coin', Math.min(68, Math.max(side, stack)) + 'px');
        card.classList.toggle('is-stack', stack > side);
        // Only as tall as what is in it.
        card.style.height = 'auto';
        card.style.top = ct + Math.max(0, (cb - ct - card.offsetHeight) / 2) + 'px';
      }
      [].forEach.call(dock.querySelectorAll('.fs-moored'), function (b, i) { put(b, spot(i)); });
      [].forEach.call(dock.querySelectorAll('.fs-coming'), function (b, k) { put(b, spot(comingSpot(k))); });
      placeMarks();
    }

    /* ---- the picture ---- */
    sea.append(water, hold);
    sum.innerHTML = story ? '' : sumHtml(q);
    sum.hidden = !!story;
    sum.addEventListener('click', function () { say(); if (q.unit && phase === 'move') openCard(); ctx.changed(); });
    root.append(sea, dock, sum, slot, panel, captain); el.append(root);
    pose('idle'); H.still(root, true);
    size();
    reset(); paintSign();
    if (done()) toWheels();
    if (q.unit) openCard();
    window.addEventListener('resize', size);
    document.addEventListener('harbour:place', size);

    function say() {
      var ids = [];
      if (q.kind === 'add' || q.kind === 'take') ids = H.numberIds(q.a).concat(q.kind === 'add' ? 'add' : 'take-away', H.numberIds(q.b));
      else ids = ['how-many'];
      H.say(ids);
    }

    // Everything moved at once (tests).
    function finishNow() {
      if (phase === 'wheels') return;
      clearTimers(); clearFlying();
      var n = tens * 10 + ones;
      var left = 10 * boats + groups.reduce(function (t, g) { return t + g; }, 0);
      n += s.take ? -left : left;
      if (s.take && !s.tens) { tens = 0; ones = n; } else { tens = n / 10 | 0; ones = n % 10; }
      boats = 0; groups = groups.map(function () { return 0; }); bags = 0;
      closeCard(); paintBoat(); paintDock(); paintCrew(); toWheels(); ctx.changed();
    }

    /* ---- showing it done: from the start, one move at a time, then count ---- */
    function run(fast) {
      demo = true; speed = fast; phase = 'move'; glow = null;
      paintSign(); reset();
      return new Promise(function (ok) {
        (function step() {
          if (busy) return later(150, step);
          var m = nextMove();
          if (!m) return ok();
          m.act();
          later(m.ms, step);
        })();
      });
    }
    function count() {
      numbers = true; label();
      var marks = [].slice.call(root.querySelectorAll('.fs-label')), values = marks.map(function (m) { return +m.textContent; });
      var step = Math.min(500, 3600 / Math.max(1, marks.length));
      marks.forEach(function (m, i) {
        m.style.visibility = 'hidden';
        later(i * step, function () { m.style.visibility = ''; if (step > 380) H.sayNumber(values[i]); move(m, [{ scale: .2 }, { scale: 1.2 }, { scale: 1 }], { duration: 250 }); });
      });
      return wait(marks.length * step + 300).then(function () { H.sayNumber(tens * 10 + ones); return wait(900); });
    }
    // Thirteen on a pontoon with nine pads: ten link arms, become a boat, and the tens wheel clicks up.
    function exchange() {
      demo = true; speed = 1; busy = true;
      var t = wheels[1], o = wheels[2];
      water.querySelector('.hf-fleet').style.visibility = 'hidden';
      dock.innerHTML = '';
      for (var i = 0; i < t; i++) dock.append(dockBoat(i));
      var deck = make('span', 'fs-deck', H.props.pontoon({ pads: 9 })), bobs = [];
      deck.style.width = 'min(96%, 460px)'; deck.style.bottom = '8%';
      for (i = 0; i < o; i++) {
        var at = padAt(i), b = make('span', 'fs-on', H.bob({ look: 'up' }));
        b.style.left = (at.x - 42) / 5.8 + '%'; b.style.top = (at.y - 74) / 2.6 + '%';
        deck.append(b); bobs.push(b);
        move(b, [{ transform: 'translateY(-220%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: i * 90, fill: 'backwards' });
      }
      water.append(deck);
      return wait(2200).then(function () {
        H.noise('tick');
        // Ten step up into two rows of five and link arms.
        bobs.slice(0, 10).forEach(function (b, i) {
          var from = b.getBoundingClientRect();
          b.style.left = (i % 5) * 17 + 8.75 + '%'; b.style.top = (i / 5 | 0) * 36 - 76 + '%'; b.style.zIndex = 3;
          var to = b.getBoundingClientRect();
          move(b, [{ transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px)' }, { transform: 'none' }], { duration: 600 });
        });
        return wait(700);
      }).then(function () {
        // Arm in arm: along each row, and round the end.
        var arms = '';
        for (var k = 0; k < 9; k++) if (k !== 4) arms += '<path d="M' + (((k % 5) * 17 + 16) * 5.8 + 28) + ',' + (k < 5 ? -142 : -48) + ' q22,22 43,0"/>';
        arms += '<path d="M515,-142 q50,50 0,94"/>';
        deck.append(make('span', 'fs-arms', '<svg class="fs-link" viewBox="0 0 580 260" style="z-index:4"><g fill="none" stroke="#2b2250" stroke-width="7" stroke-linecap="round">' + arms + '</g></svg>'));
        H.noise('tick');
        return wait(900);
      }).then(function () {
        deck.querySelector('.fs-arms').remove();
        bobs.slice(0, 10).forEach(function (b) { b.remove(); });
        var made = mini(10, colour, 'happy'), holder = make('span', 'fs-deck');
        holder.style.cssText = 'position:absolute;left:25%;top:12%;width:50%;transform:none;aspect-ratio:680/440';
        holder.append(made); water.append(holder);
        H.noise('dollop'); H.say('full-boat');
        move(made, [{ transform: 'scale(.4)' }, { transform: 'scale(1.15)' }, { transform: 'none' }], { duration: 500 });
        return wait(900).then(function () {
          return new Promise(function (ok) { fly(made, nextMooring(), function () { holder.remove(); ok(); }); });
        });
      }).then(function () {
        dock.append(dockBoat(t));
        var hundreds = wheels[0] + (t === 9 ? 1 : 0), now = (t + 1) % 10;
        glow = t === 9 ? 0 : 1; setWheels(hundreds, now, o); H.tick();
        move(art, [{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { duration: 500 });
        return wait(900);
      }).then(function () {
        setWheels(wheels[0], wheels[1], o - 10); H.tick();
        return wait(1600);
      }).then(function () { glow = null; paintSign(); busy = false; });
    }
    // The demonstration leaves the boats as they end up; the sign is the child's to set.
    function handOver() { demo = false; speed = 1; toWheels(); }

    /* ---- an exact ten: every boat sails past, towing Dollop on water-skis ---- */
    function ski(n) {
      var c = make('div', 'fs-convoy'), sk = make('div', 'fs-skier');
      sk.innerHTML = '<div>' + H.who.dollop({ pose: 'happy' }) + '</div><svg class="fs-skis" viewBox="0 0 170 36"><path d="M10,20 H92 q14,0 16,-12" fill="none" stroke="#2b2250" stroke-width="11" stroke-linecap="round"/><path d="M10,20 H92 q14,0 16,-12" fill="none" stroke="#ffc02e" stroke-width="6" stroke-linecap="round"/><path d="M24,30 H106 q14,0 16,-12" fill="none" stroke="#2b2250" stroke-width="11" stroke-linecap="round"/><path d="M24,30 H106 q14,0 16,-12" fill="none" stroke="#e8503f" stroke-width="6" stroke-linecap="round"/><path d="M84,0 L200,6" stroke="#2b2250" stroke-width="3"/><path d="M0,32 q10,-12 20,-2" fill="none" stroke="#fff" stroke-width="5"/></svg>';
      c.append(sk);
      for (var i = 0; i < n; i++) c.append(mini(10, HULLS[i % HULLS.length], 'happy'));
      document.body.append(c); skiing = c;
      [sea, dock, sum, captain].forEach(function (e) { e.style.visibility = 'hidden'; });
      H.noise('splash'); H.noise('cheer');
      var w = c.getBoundingClientRect().width;
      var a = move(c, [{ transform: 'translateX(' + -w + 'px)' }, { transform: 'translateX(' + innerWidth + 'px)' }], { duration: 3600, easing: 'linear', fill: 'forwards' });
      if (!a) c.style.transform = 'translateX(' + Math.max(0, (innerWidth - w) / 2) + 'px)';
      return wait(a ? 3600 : 1800).then(function () { c.remove(); });
    }

    // Everybody on the boats now.
    function aboard() {
      var on = [].slice.call(dock.querySelectorAll('.fs-moored')).concat(f.seats.filter(function (b) { return b.querySelector('.hf-bob'); }));
      return on.length ? on : [water];
    }
    // In the show and the first go everyone aboard wears a number, so the last one is how many.
    var counted = false;
    if (ctx.watching || ctx.helping) { numbers = true; label(); }

    return {
      answer: function () { return !card && phase === 'wheels' && (touched || Q.answer(q) === 0) ? value() : null; },
      right: function () {
        locked = true; pose('happy'); H.still(root, false); if (ctx.scene) ctx.scene.still(false);
        sum.innerHTML = sumHtml(q, Q.answer(q)); sum.hidden = false; size();
        var n = Q.answer(q);
        H.say([turn % 2 ? 'yes' : 'brilliant'].concat(H.numberIds(n)));
        return wait(1300).then(function () {
          if (n > 0 && n % 10 === 0) return ski(n / 10);
          var a = null; [water, dock].forEach(function (e) { a = move(e, [{ translate: '0 0' }, { translate: '130vw 0' }], { duration: 1300, easing: 'ease-in', fill: 'forwards' }); });
          return wait(a ? 1300 : 500);
        });
      },
      slip: function () {
        locked = true; closeCard(); pose('oops');
        var crowded = wheels[2] > 9;
        return wait(700).then(function () { return crowded ? exchange() : null; }).then(function () {
          // After the exchange the sign may already say it: the child has seen why.
          if (crowded && value() === Q.answer(q)) { numbers = true; label(); return wait(1200); }
          return run(.75).then(count);
        }).then(function () {
          if (value() === Q.answer(q)) setWheels(0, 0, 0);
          handOver(); busy = false;
        });
      },
      mend: function () {
        pose('point'); locked = false;
        return new Promise(function (ok) { mended = ok; });
      },
      // After two slips: numbers on the boats and Bobs.
      help: function () { numbers = true; label(); },
      reveal: function () {
        locked = true; closeCard(); pose('point'); H.say('lets-look');
        return run(.6).then(count).then(function () { handOver(); setNumber(Q.answer(q)); sum.hidden = false; sum.innerHTML = sumHtml(q, Q.answer(q)); size(); return wait(900); });
      },
      // First who has to move; at the end, how many are aboard beside what the sign says.
      goal: function () { return card ? card.firstElementChild || card : phase === 'wheels' ? aboard() : [sum.hidden ? null : sum, slot.querySelector('.fs-crew')]; },
      match: function () { return phase === 'wheels' ? [panel] : null; },
      step: function () {
        if (card) return card.querySelector('.fs-go');
        if (busy) return false;
        if (phase === 'move') { var m = nextMove(); return m ? { el: m.el, act: m.act, ms: Math.max(m.ms, 600) } : false; }
        if (ctx.watching && !counted) {
          return { el: aboard()[0], ms: Math.min(3600, 500 * root.querySelectorAll('.fs-label').length) + 1200, act: function () { counted = true; count(); } };
        }
        var want = Q.answer(q), digits = [want / 100 | 0, (want / 10 | 0) % 10, want % 10];
        for (var j = 2; j >= 0; j--) if (wheels[j] !== digits[j]) return { el: turns[j * 2 + (wheels[j] > digits[j] ? 1 : 0)], ms: 250 };      // always counting up to it
        return null;
      },
      ghost: function () {
        var bell = document.querySelector('.hb-bell');
        if (card) return [card.querySelector('.fs-go')];
        if (phase === 'move') { var m = nextMove(); return m && !busy ? [m.el] : []; }
        var want = Q.answer(q), digits = [want / 100 | 0, (want / 10 | 0) % 10, want % 10];
        if (mended) {
          for (var i = 0; i < 3; i++) if (wheels[i] !== digits[i]) return [turns[i * 2]];
          return [];
        }
        if (touched) return [bell];
        // The first wheel that has to move, ones first; if none has to, only the bell.
        for (var j = 2; j >= 0; j--) if (wheels[j] !== digits[j]) return [turns[j * 2], bell];
        return [bell];
      },
      destroy: function () {
        gone = true; turn++; clearTimers(); clearFlying();
        if (skiing) skiing.remove();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        window.removeEventListener('resize', size);
        document.removeEventListener('harbour:place', size);
        if (f) f.destroy();
      },
      test: {
        right: function () { finishNow(); setNumber(Q.answer(q)); },
        wrong: function () {
          finishNow();
          var v = Q.slip(q);
          if (v > 199) setWheels(0, v / 100 | 0, v % 100); else setNumber(v);
        },
        mend: function () {
          var n = Q.answer(q);
          setNumber(n);
          if (mended) { var ok = mended; mended = null; locked = true; pose('happy'); ok(); }
        }
      }
    };
  }

  /* ---- pictures: story, cover, between stages, finish ---- */
  function tale(el) { var t = make('div', 'fs-tale'); el.append(t); return t; }
  function dollop(pose, cls) { return make('div', cls, H.who.dollop({ pose: pose })); }
  function ship(n, colour, look) { var box = make('div', 'fs-ship'); box.append(mini(n, colour || HULLS[0], look)); return box; }
  function on(jetty, k, look) {
    var at = k < 9 ? H.props.pontoon.at(k) : { x: 290, y: 112 }, b = make('span', 'fs-on', H.bob({ look: look }));
    b.style.left = (at.x - 42) / 5.8 + '%'; b.style.top = (at.y - 74) / 2.6 + '%';
    jetty.append(b);
    return b;
  }
  function jetty(tip) { return make('div', 'fs-jetty', H.props.pontoon({ pads: 9, tip: tip || 0 })); }

  H.play({
    mount: mount,
    questions: Q,
    game: {
      id: 'fill-and-sail', title: 'Fill and Sail', who: 'dollop', nextUrl: '/maths/harbour/',
      place: 'bay',
      // Crossing ten, whole boats, money and lengths each ask for something new.
      task: function (q) {
        if (q.unit) return q.unit;
        if (q.kind === 'add') return q.b >= 10 ? 'add-boats' : q.a % 10 + q.b % 10 > 9 ? 'add-full' : 'add';
        if (q.kind === 'take') return q.b >= 10 ? 'take-boats' : q.a % 10 < q.b % 10 ? 'take-open' : 'take';
        return q.kind;
      },
      sample: function (q, stop) {
        var small = stop === 13, t = this.task(q), two = { add: [3, 2], 'add-full': [9, 3], 'add-boats': small ? [3, 10] : [11, 12], take: [5, 2], 'take-open': [12, 3], 'take-boats': small ? [12, 10] : [23, 11] }[t];
        if (two) return { kind: q.kind, a: two[0], b: two[1], story: false, unit: null };
        if (t === 'three') return { kind: 'three', a: 3, b: 2, c: 1, story: false, unit: null };
        if (t === 'missing') return { kind: 'missing', result: 3, b: 2, story: false, unit: null };
        return { kind: 'add', a: 21, b: 10, story: false, unit: q.unit };
      },
      prompt: function (q) {
        if (q.kind === 'add' || q.kind === 'take') {
          if (q.story) return ['how-many'];
          return H.numberIds(q.a).concat(q.kind === 'add' ? 'add' : 'take-away', H.numberIds(q.b));
        }
        return ['how-many'];
      },
      show: show,
      cover: function (el) {
        var t = tale(el), sh = ship(9, HULLS[0], 'happy'), j = jetty();
        on(j, 2, 'up');
        sh.append(dollop('point', 'fs-captain')); t.append(sh, j);
      },
      // A full boat sails out; an empty one comes in.
      between: function (el, stop, next) {
        var t = tale(el), old = ship(10, HULLS[(next - 2) % HULLS.length], 'happy'), fresh = ship(0, HULLS[(next - 1) % HULLS.length]);
        t.append(old, fresh, dollop('happy', 'fs-ashore'));
        move(old, [{ transform: 'none' }, { transform: 'translateX(130cqw)' }], { duration: 1400, delay: 200, easing: 'ease-in', fill: 'both' });
        move(fresh, [{ transform: 'translateX(-130cqw)' }, { transform: 'none' }], { duration: 1200, delay: 1300, easing: 'ease-out', fill: 'backwards' });
        H.noise('dollop');
        return 2800;
      },
      finish: function (el) {
        var t = tale(el), sh = ship(10, HULLS[0], 'happy');
        sh.append(dollop('happy', 'fs-captain')); t.append(sh);
      }
    }
  });
  document.addEventListener('harbour:surprise', function () { H.noise('splash'); });
})();
