// Shell Shop: pay for hats. Every coin tips out into that many pennies (pounds into £1 coins), seated in tens.
// Stops 17 and 28. Questions and checks are in questions.js.
(function () {
  var H = window.HARBOUR, Q = window.SHELL_SHOP_QUESTIONS;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var sales = 0;                        // hats on Snick's own stack

  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function button(cls, label, html) { var b = make('button', cls, html); b.type = 'button'; b.setAttribute('aria-label', label); return b; }
  function move(el, frames, opt) { return !calm.matches && el && el.animate ? el.animate(frames, opt) : null; }
  function box(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; return e; }
  function name(v) { return v < 100 ? v + 'p' : '£' + v / 100; }
  function art(v, fit) { return v <= 200 ? H.props.coin({ value: name(v), fit: !!fit }) : H.props.note({ value: name(v) }); }
  function sum(a) { return a.reduce(function (t, c) { return t + c; }, 0); }
  function said(v) { return v < 100 ? H.numberIds(v).concat('pence') : H.numberIds(v / 100).concat(v === 100 ? 'pound' : 'pounds'); }
  function due(q) { return q.kind === 'two' ? q.items[0] + q.items[1] : q.kind === 'change' ? q.paid - q.price : q.price; }
  // The kit's hat, cropped to the hat itself so it is big.
  function hat(kind, half) { return H.props.hat({ kind: kind, half: half }).replace('viewBox="0 0 80 100"', 'viewBox="6 6 68 60"'); }
  function hatKind(q) { return H.props.hats[(due(q) || q.coins[0] + q.coins[1]) % 5]; }
  function bobs(n) { return H.bob(n); }
  function unitOf(q) {
    if (q.kind === 'match') return q.price >= 100 ? 100 : 1;
    if (q.kind === 'more') return Math.min(q.coins[0], q.coins[1]) >= 100 ? 100 : 1;   // pence against £1: both in pennies
    return q.kind !== 'two' && q.kind !== 'change' && q.price >= 100 ? 100 : 1;
  }
  // A right set of coins that the purse can make. (Q.answer's "another way" for pounds uses pennies.)
  function target(q) {
    var a = Q.answer(q);
    if (q.kind !== 'another' || q.price < 100) return a;
    var c = q.used.slice().sort(function (x, y) { return y - x; }), big = c.shift();
    if (big === 100) return greedy(sum(q.used), [200, 100]).join() === q.used.join() ? [100, 100].concat(c.slice(1)) : greedy(sum(q.used), [200, 100]);
    return greedy(big - 100, PURSE[100]).concat(100, c);
  }
  function greedy(v, coins) {
    var out = [];
    coins.slice().sort(function (a, b) { return b - a; }).forEach(function (c) { while (v >= c) { out.push(c); v -= c; } });
    return out;
  }
  var PURSE = { 1: [1, 2, 5, 10, 20, 50], 100: [100, 200, 500, 1000, 2000, 5000] };

  /* ---- Snick and his stack ---- */
  function stack(host, w, h, room) {
    host.innerHTML = H.who.snick({ pose: sales ? 'happy' : 'idle' });
    H.still(host, true);
    var hw = Math.min(w * .42, 90), step = Math.min(hw * .34, room / Math.max(1, sales));
    for (var i = 0; i < Math.min(sales, 30); i++) {
      var hat = make('span', 'sh-hat', H.props.hat({ kind: H.props.hats[i % 5] }));
      box(hat, 0, 0, hw, hw * 1.25);
      hat.style.position = 'absolute'; hat.style.left = (w / 2 - hw / 2 + (i % 2 ? 3 : -3)) + 'px'; hat.style.top = (h * .34 - hw * .8 - i * step) + 'px';
      host.append(hat);
    }
  }

  function show(el, q, ctx) {
    var unit = unitOf(q), need = q.kind === 'more' ? 0 : due(q), choosing = q.kind === 'match' || q.kind === 'more';
    var purseCoins = q.kind === 'match' ? q.choices : q.kind === 'more' ? [] : PURSE[unit];
    // Where coins and notes are seen together, the coins are drawn a bit smaller, so a note is wider than any coin.
    var small = (q.kind === 'more' ? q.coins : purseCoins).some(function (v) { return v > 200; }) ? .8 : 1;
    var first = !document.querySelector('.hb-dot.on');        // the stage's first question
    var mat = [], sel = null, gone = false, timers = [], mended = null, shown = null, locked = false;
    var live = ctx.stop === 28 && ctx.stage === 1 && q.kind === 'make', tipped = false, helped = false, lack = false, bundle = false;
    // Watch me and Your turn: coins tip into their holes as they are put down. In the show the working-out is
    // done one piece at a time: each coin of a pair opened, two prices added, the price covered before counting on.
    var demo = !!(ctx.watching || ctx.helping), opened = ctx.watching ? [false, false] : [true, true], fresh = -1, pointed = false;
    var counted = ctx.watching && (q.kind === 'two' || q.kind === 'change') ? 0 : 2;
    if (demo) { if (q.kind === 'more') tipped = true; else live = true; }
    var root = make('div', 'sh'), sign = button('sh-sign', 'Hear the price again'), trays = make('div', 'sh-trays');
    var matEl = make('div', 'sh-mat'), purse = make('div', 'sh-purse'), host = make('div', 'sh-host');
    var bought = false, L = null;
    root.append(trays, sign, matEl, purse, host); el.append(root);
    if (ctx.scene) ctx.scene.still(true);

    function later(ms, fn) { timers.push(setTimeout(function () { if (!gone) fn(); }, ms)); }
    function wait(ms) { return new Promise(function (ok) { later(ms, ok); }); }

    /* ---- where everything goes, in screen pixels ---- */
    function plan() {
      var W = innerWidth, Hh = innerHeight, bar = document.querySelector('.hb-bar').getBoundingClientRect().bottom;
      var h = ctx.place && ctx.place.host, host = h ? { x: h.x * W / 100, y: h.y * Hh / 100, w: h.w * W / 100, h: h.h * Hh / 100 } : { x: 8, y: Hh * .76, w: W * .25, h: Hh * .2 };
      var low = Hh < 500 && W > Hh, foot = low ? 4 : document.querySelector('.hb-foot').offsetHeight;
      var n = purseCoins.length || 1, side = host.x + host.w + 6, l = { W: W, H: Hh, host: host, low: low };
      var bell = low ? 92 : 0;
      if (low) { host = l.host = { x: 4, y: Hh - Math.min(84, Hh * .26) - 2, w: 92, h: Math.min(84, Hh * .26) }; side = host.x + host.w + 6; }
      var cw, px, pw, bottom;
      if (low) { px = side; pw = W - side - bell - 4; bottom = Hh - foot; }
      else if (W - 2 * side >= n * 62) { px = side; pw = W - 2 * side; bottom = Hh - foot - 2; }
      else { px = 4; pw = W - 8; bottom = Math.min(host.y - 4, Hh - foot - 2); }
      var rows = !low && W < 600 && purseCoins.some(function (v) { return v > 200; }) ? 2 : 1, cols = Math.ceil(n / rows);
      // A small phone with notes in the purse, or over fifty seats: the seats get the room first.
      var full = q.kind === 'more' ? unit === 1 && Math.max(q.coins[0], q.coins[1]) === 100 : need / unit > 50;
      var tight = !low && Hh < 600 && W < 600 && (full || (rows === 2 && !choosing));
      cw = Math.max(52, Math.min(tight ? 64 : 100, Math.floor((pw - 10) / cols)));
      var ph = purseCoins.length ? rows * Math.max(64, cw) + 8 : 0;
      var realW = Math.min(pw, cw * cols + 14);
      l.purse = { x: px + (pw - realW) / 2, y: bottom - ph, w: realW, h: ph, cw: cw, cols: cols };
      var matH = choosing ? 0 : tight ? 62 : Math.round(Math.min(cw * 1.5, Math.max(62, Hh * .16)));
      // A narrow phone with notes: the counter in two rows of three, like the purse, so each note is wide.
      l.matRows = !low && !choosing && rows === 2 ? 2 : 1;
      if (l.matRows === 2) matH = Math.max(matH, 96);
      var matY = (purseCoins.length ? l.purse.y : bottom) - matH - 4;
      l.mat = { x: l.purse.x, y: matY, w: l.purse.w, h: matH };
      if (q.kind === 'more') { matY = low ? host.y - 6 : Math.min(host.y, Hh - foot) - 6; l.mat = { x: 6, y: matY, w: W - 12, h: 0 }; }
      var top = bar + 4, margin = low ? 6 : Math.max(6, Math.min(W * .1, 110));
      if (low) {
        var sw = q.kind === 'two' || q.kind === 'another' ? W * .42 : W * .32;
        l.sign = { x: 6, y: top, w: sw, h: Math.min(150, matY - top - 4) };
        l.trays = { x: sw + 14, y: top, w: W - sw - 20, h: matY - top - 4 };
        if (q.kind === 'another') l.sign.h = matY - top - 4;
      } else {
        var many = need / unit > 20 || q.kind === 'more', sh = tight ? (q.kind === 'another' ? 100 : 80) : q.kind === 'another' ? Math.max(130, Math.min((matY - top) * .36, 200)) : Math.max(96, Math.min((matY - top) * (many ? .22 : .3), many ? 130 : 180)), wide = Math.min(W - 2 * 8, q.kind === 'two' || q.kind === 'another' ? 660 : 500);
        l.sign = { x: (W - wide) / 2, y: top, w: wide, h: sh };
        l.trays = { x: margin, y: top + sh + (tight ? 8 : 14), w: W - 2 * margin, h: matY - top - sh - (tight ? 14 : 22) };
      }
      return l;
    }

    /* ---- the sign: who is buying what, for how much ---- */
    function paintSign() {
      var s = L.sign, h = s.h - 12, html = '', inner = s.w - 24;
      var bob = function (px, o) { return '<span class="sh-bob" style="width:' + px + 'px;height:' + px * 1.07 + 'px">' + bobs(o) + '</span>'; };
      var forSale = function (k, px) { return '<span class="sh-forsale" style="width:' + px + 'px;height:' + px * .88 + 'px">' + hat(k) + '</span>'; };
      var price = function (t, f) { return '<span class="sh-price" style="--f:' + f + 'px">' + t + '</span>'; };
      var kind = hatKind(q), who = Math.min(h * .72, inner * .2), f = Math.min(h * .62, inner * .16);
      var buyer = bob(who, bought ? { hat: kind, look: 'happy' } : { look: 'up' });
      if (q.kind === 'more') {
        // a small pile and a big pile, the star on the big one
        var dot = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#e08a4f" stroke="#2b2250" stroke-width="3"/>'; };
        var worth = Math.min(h, inner * .34);
        html = bob(who, { hat: 'party' }) + forSale('bow', Math.min(h * .9, inner * .16)) + '<span class="sh-worth" style="width:' + worth * 1.2 + 'px;height:' + worth + 'px"><svg viewBox="0 0 120 100" aria-hidden="true">' +
          dot(14, 88) + dot(34, 88) + dot(68, 88) + dot(88, 88) + dot(108, 88) + dot(78, 72) + dot(98, 72) + dot(88, 56) +
          '<path d="M88,4 l6,13 14,2 -10,10 2,14 -12,-7 -12,7 2,-14 -10,-10 14,-2z" fill="#ffc02e" stroke="#2b2250" stroke-width="3" stroke-linejoin="round"/></svg></span>' +
          forSale('captain', Math.min(h * .9, inner * .16)) + bob(who, { hat: 'rain', look: 'happy' });
      } else if (q.kind === 'two') {
        var summed = demo && counted === 2;
        var k2 = H.props.hats[(H.props.hats.indexOf(kind) + 2) % 5], hh = Math.min(h * .8, inner * (summed ? .12 : .17)); f = Math.min(h * .5, inner * (summed ? .08 : .12));
        html = forSale(kind, hh) + price(name(q.items[0]), f) + price('+', f) + forSale(k2, hh) + price(name(q.items[1]), f) +
          (summed ? price('=', f) + '<span class="sh-price sh-total" style="--f:' + f * 1.2 + 'px">' + name(due(q)) + '</span>' : '');
      } else if (q.kind === 'change') {
        var cs = Math.min(h * .78, inner * .22); f = Math.min(h * .5, inner * .13);
        html = buyer + '<span class="sh-paid" style="width:' + cs + 'px;height:' + cs + 'px">' + art(q.paid) + '</span>' + price('&#10140;', f * .8) + forSale(kind, Math.min(h * .9, inner * .2)) + price(name(q.price), f);
      } else if (q.kind === 'another') {
        // the hat and price on top, the coins the other Bob used underneath, big
        var n = q.used.length + 1, per = Math.min(n, 7), lines = Math.ceil(n / per);
        var wide = function (v) { return v > 200 ? 1.25 : 1; }, row = 0;
        var all = q.used.concat(0);                  // 0: the empty coin, for the child's own way
        for (var j = 0; j < n; j += per) row = Math.max(row, all.slice(j, j + per).reduce(function (t, v) { return t + wide(v); }, 0));
        var c = Math.floor(Math.min((inner - 3 * per) / row, h * .54 / lines, 80));
        f = Math.min(h * .34, inner * .16);
        var rowsHtml = '';
        for (j = 0; j < n; j += per) {
          var part = all.slice(j, j + per), used = part.filter(Boolean);
          rowsHtml += '<span class="sh-line">' + (used.length ? '<span class="sh-struck">' +
            used.map(function (v) { return '<span style="width:' + c * wide(v) + 'px;height:' + c + 'px">' + art(v) + '</span>'; }).join('') +
            '<svg class="sh-strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M1,77 C17,70 31,80 52,74 S83,69 99,72"/></svg></span>' : '') +
            (part.length > used.length ? '<span class="sh-mine" style="width:' + c + 'px;height:' + c + 'px;font-size:' + c * .6 + 'px">?</span>' : '') + '</span>';
        }
        html = '<span class="sh-row">' + forSale(kind, Math.min(h * .44, inner * .3)) + price(name(q.price), f) + '</span><span class="sh-old">' + rowsHtml + '</span>';
      } else {
        html = buyer + forSale(kind, Math.min(h, inner * .3)) + price(name(q.price), f * 1.2);
      }
      sign.innerHTML = html;
      sign.style.flexDirection = q.kind === 'another' ? 'column' : '';
      H.still(sign, true);
      box(sign, s.x, s.y, s.w, s.h);
    }

    /* ---- seats in tens ---- */
    // groups: [{ seats: [class...], fill: how many pennies in, coin: value of the little coin }]
    // like: seats to size for, so two sides match. frame: draw that many, empty ones too.
    function drawTens(into, area, g, fresh, like, frame) {
      var most = like || g.seats.length, count = Math.max(1, Math.ceil(most / 10)), best = null, per = most <= 5 ? 5 : 10, ratio = per === 5 ? 4.6 : 2.4;
      var gap = frame && innerWidth < 360 ? 4 : 8;   // ten trays on a small phone: closer together
      for (var cols = 1; cols <= count; cols++) {
        var rows = Math.ceil(count / cols), w = Math.min((area.w - gap * (cols - 1)) / cols, ((area.h - gap * (rows - 1)) / rows) * ratio, per === 5 ? 560 : 600);
        if (!best || w > best.w) best = { w: w, cols: cols, rows: rows };
      }
      var w = Math.max(like ? 32 : 40, best.w), h = w / ratio, x0 = area.x + (area.w - best.cols * w - (best.cols - 1) * gap) / 2, y0 = area.y + (area.h - best.rows * h - (best.rows - 1) * gap) / 2;
      // A big pence sum, once the pennies are in: each full ten is one tray with "10" on it.
      if (bundle && !like && count >= 5) return drawBundled(into, area, g, fresh);
      var tiny = w / per < 30, coin = tiny ? '' : art(unit, true), k = 0;
      var trayCount = frame ? count : Math.max(1, Math.ceil(g.seats.length / 10));
      // Side by side: trays sit centred under their own coin. One above the other: both start at the left, to compare.
      if (like && L.W >= L.H) x0 = area.x + (area.w - Math.min(trayCount, best.cols) * (w + gap) + gap) / 2;
      for (var t = 0; t < trayCount; t++) {
        var tray = make('div', 'sh-tray' + (!frame && t * 10 >= g.due ? ' over' : '') + (tiny ? ' tiny' : '') + (unit === 100 ? ' gold' : ''));
        if (per === 5) tray.style.gridTemplateRows = '1fr';
        box(tray, x0 + (t % best.cols) * (w + gap), y0 + Math.floor(t / best.cols) * (h + gap), w, h);
        for (var i = 0; i < per; i++, k++) tray.append(seatAt(g, k, coin, fresh));
        into.append(tray);
      }
    }
    // rows of five, filled along the top first
    function seatAt(g, k, coin, fresh) {
      var seat = make('span', 'sh-seat ' + (g.seats[k] || ''));
      if (k >= g.from && k < g.from + g.fill) {
        var p = make('span', 'sh-in', coin); seat.append(p);
        if (fresh != null && k >= g.from + fresh) move(p, [{ transform: 'translateY(-260%) rotate(-160deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: Math.min(110, 1600 / g.fill) * (k - g.from - fresh), fill: 'backwards', easing: 'ease-in' });
      } else if (lack && k < g.due && g.fill && /need/.test(g.seats[k])) seat.classList.add('lack');
      return seat;
    }
    // Full tens (all alike) are small closed trays; only a tray still being filled shows its seats, and large.
    function drawBundled(into, area, g, fresh) {
      var whole = [], open = [], gap = 8;
      for (var t = 0; t * 10 < g.seats.length; t++) {
        var kinds = [];
        for (var k = t * 10; k < t * 10 + 10; k++) {
          var c = (g.seats[k] || '').split(' ')[0];
          kinds.push(k >= g.from && k < g.from + g.fill ? (c === 'spill' ? 'spill' : 'in') : c);
        }
        if (kinds[0] && kinds.every(function (x) { return x === kinds[0]; })) whole.push({ t: t, kind: kinds[0] }); else open.push(t);
      }
      var big = { w: 0, h: 0, cols: 1 };
      for (var bc = 1; bc <= open.length; bc++) {
        var br = Math.ceil(open.length / bc), bw = Math.min(420, (area.w - gap * (bc - 1)) / bc, (area.h * (whole.length ? .66 : 1) - gap * (br - 1)) / br * 2.4);
        if (bw > big.w) big = { w: bw, h: bw / 2.4, cols: bc };
      }
      var bigH = open.length ? Math.ceil(open.length / big.cols) * (big.h + gap) - gap : 0;
      var room = area.h - bigH - (open.length ? gap : 0), small = { w: 0, cols: 1 };
      for (var sc = 1; sc <= whole.length; sc++) {
        var sr = Math.ceil(whole.length / sc), sw = Math.min(110, (area.w - gap * (sc - 1)) / sc, (room - gap * (sr - 1)) / sr * 1.6);
        if (sw > small.w) small = { w: sw, cols: sc };
      }
      var sh = small.w / 1.6, smallH = whole.length ? Math.ceil(whole.length / small.cols) * (sh + gap) - gap : 0;
      var y0 = area.y + Math.max(0, (area.h - smallH - bigH - (whole.length && open.length ? gap : 0)) / 2);
      whole.forEach(function (o, i) {
        var row = Math.floor(i / small.cols), inRow = Math.min(small.cols, whole.length - row * small.cols);
        var empty = o.kind === 'need', tray = make('div', 'sh-tray sh-ten ' + o.kind + (o.t * 10 >= g.due ? ' over' : ''), '<b style="font-size:' + sh * .52 + 'px">10</b>');
        if (empty && lack && g.fill) tray.classList.add('lack');
        box(tray, area.x + (area.w - inRow * (small.w + gap) + gap) / 2 + (i % small.cols) * (small.w + gap), y0 + row * (sh + gap), small.w, sh);
        into.append(tray);
        if (fresh != null && (o.kind === 'in' || o.kind === 'spill') && (o.t + 1) * 10 > g.from + fresh) move(tray, [{ transform: 'translateY(-60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: 110 * i, fill: 'backwards', easing: 'ease-in' });
      });
      var top = y0 + (whole.length ? smallH + gap : 0), coin = art(unit, true);
      open.forEach(function (t, i) {
        var row = Math.floor(i / big.cols), inRow = Math.min(big.cols, open.length - row * big.cols);
        var tray = make('div', 'sh-tray' + (t * 10 >= g.due ? ' over' : ''));
        box(tray, area.x + (area.w - inRow * (big.w + gap) + gap) / 2 + (i % big.cols) * (big.w + gap), top + row * (big.h + gap), big.w, big.h);
        for (var k = t * 10; k < t * 10 + 10; k++) tray.append(seatAt(g, k, coin, fresh));
        into.append(tray);
      });
    }
    function group(total, price, from, two) {
      var want = price / unit, have = total / unit, seats = [], n = Math.min(150, from + Math.max(want, have));
      for (var i = 0; i < n; i++) seats.push(i < from ? 'paid' : i < from + want ? 'need' + (two && i >= two / unit ? ' b' : '') : 'spill');
      return { seats: seats, from: from, fill: Math.min(have, n - from), due: from + want };
    }
    function paintTrays(animate) {
      trays.innerHTML = '';
      if (!L) return;
      var t = L.trays, pour = live || tipped || helped || !!mended;
      bundle = unit === 1 && pour && !live;
      if (q.kind === 'more') {
        if (!pour) return;
        var most = Math.max(q.coins[0], q.coins[1]) / unit, pound = unit === 1 && most === 100;   // £1 is ten trays of ten
        q.coins.forEach(function (v, i) {
          if (opened[i]) drawTens(trays, pairSpot(i).seats, group(v, v, 0), animate && (fresh < 0 || fresh === i) ? 0 : null, most, pound);
        });
        return;
      }
      if (counted < 2) {      // the show: the first price's holes, or the holes for what was paid
        if (counted) drawTens(trays, t, group(0, q.kind === 'two' ? q.items[0] : q.paid, 0), null);
        return;
      }
      var total = choosing ? (sel == null || !pour ? 0 : sel) : pour ? sum(mat) : 0, from = 0;
      if (q.kind === 'change') {
        if (!(q.paid <= 10 || pour)) return;
        from = q.price;
      }
      var g = group(total, need, from, q.kind === 'two' ? q.items[0] : 0);
      drawTens(trays, t, g, animate ? (shown || 0) : null);
      shown = g.fill;
    }

    /* ---- coins: the purse, the piles on the counter, the two to choose between ---- */
    function coinSpan(v, px, x, y) {
      var s = make('span', '', art(v));
      if (v > 200) box(s, x, y + px * .22, px, px * .55); else box(s, x + px * (1 - small) / 2, y + px * (1 - small) / 2, px * small, px * small);
      return s;
    }
    function paintPurse() {
      var p = L.purse;
      box(purse, p.x, p.y, p.w, p.h);
      purse.hidden = !purseCoins.length;
      var keep = purse.children.length === purseCoins.length;
      purseCoins.forEach(function (v, i) {
        var b = keep ? purse.children[i] : button('sh-coin' + (choosing ? ' sh-choice' : ''), name(v) + (choosing ? '' : ': put one on the counter'));
        if (!keep) { b.dataset.v = v; purse.append(b); tapAndDrag(b, v, false); }
        var w = (p.w - 8) / p.cols, th = Math.max(64, p.cw);
        box(b, (i % p.cols) * w + (w - p.cw) / 2, Math.floor(i / p.cols) * th, p.cw, th);
        b.innerHTML = ''; b.append(coinSpan(v, p.cw, 0, (Math.max(64, p.cw) - p.cw) / 2));
        if (q.kind === 'match') { b.classList.toggle('on', sel === v); b.setAttribute('aria-pressed', sel === v); }
      });
    }
    var piles = {};
    function paintMat() {
      var m = L.mat, focus = matEl.contains(document.activeElement) ? +document.activeElement.dataset.v : null;
      matEl.innerHTML = ''; piles = {};
      if (q.kind === 'more') { paintPair(); return; }
      box(matEl, m.x, m.y, m.w, m.h);
      if (choosing) return;
      var two = L.matRows === 2, cols = two ? L.purse.cols : purseCoins.length, mh = m.h / L.matRows;
      var w = (m.w - 8) / cols, cw = two ? w - 4 : Math.max(52, Math.min(L.purse.cw, w));
      purseCoins.forEach(function (v, i) {
        var n = mat.filter(function (c) { return c === v; }).length, x = 4 + (i % cols) * w + (w - cw) / 2, y = Math.floor(i / cols) * mh;
        var size = two ? Math.min(cw, mh, L.purse.cw) : Math.min(cw, m.h);
        if (!n) { var slot = make('span', 'sh-slot'), d = two ? size * .7 : cw * .7; box(slot, x + (cw - d) / 2, y + mh - (two ? d * 1.2 : cw * .85), d, d); matEl.append(slot); return; }
        var b = button('sh-coin sh-pile', n + ' of ' + name(v) + ': take one back');
        b.dataset.v = v; box(b, x, y, cw, mh);
        var up = Math.min(n, two ? 4 : 8), rise = up > 1 ? Math.min(size * .2, (mh - size) / (up - 1)) : 0;
        if (two && v > 200) {
          var nw = Math.min(cw - 2, mh * 1.6, L.purse.cw);
          rise = up > 1 ? Math.min(6, (mh - nw * .55) / (up - 1)) : 0;
          for (var k = 0; k < up; k++) b.append(coinSpan(v, nw, (cw - nw) / 2, mh - nw * .77 - k * rise));
        } else for (var j = 0; j < up; j++) b.append(coinSpan(v, size, (cw - size) / 2, mh - size - j * rise));
        if (n > 1) b.append(make('span', 'sh-n', '&times;' + n));
        matEl.append(b); piles[v] = b; tapAndDrag(b, v, true);
        if (focus === v) b.focus({ preventScroll: true });
      });
      if (focus && !piles[focus]) { var back = purse.querySelector('[data-v="' + focus + '"]'); if (back) back.focus({ preventScroll: true }); }
    }
    var pair = [];
    // Where each of the two coins goes, and (once tipped out) its seats: side by side when wide, else one above the other.
    function pairSpot(i) {
      var t = L.trays, pour = tipped || helped || !!mended, tall = L.H > L.W, half = (t.w - 32) / 2;
      if (tall) {
        var row = (t.h - 16) / 2, y = t.y + i * (row + 16), px = Math.max(64, Math.min(pour ? t.w * .26 : t.w * .6, row * .9, 220));
        var w = pour ? px * 1.2 : t.w, x = pour ? t.x : t.x;
        return { coin: { x: x, y: y + (row - px) / 2, w: w, h: px }, seats: { x: t.x + w + 8, y: y, w: t.w - w - 8, h: row } };
      }
      var size = Math.max(64, Math.min(half * .8, pour ? t.h * .42 : t.h * .8, 260)), left = t.x + i * (half + 32);
      return { coin: { x: left, y: pour ? t.y : t.y + (t.h - size) / 2, w: half, h: size }, seats: { x: left, y: t.y + size + 10, w: half, h: t.h - size - 10 } };
    }
    function paintPair() {
      box(matEl, 0, 0, L.W, L.H);
      pair = q.coins.map(function (v, i) {
        var b = button('sh-coin sh-choice' + (sel === i ? ' on' : ''), name(v)), c = pairSpot(i).coin, px = c.h, w = Math.min(c.w, v > 200 ? px * 1.4 : px);
        b.setAttribute('aria-pressed', sel === i);
        box(b, c.x + (c.w - w) / 2, c.y, w, px);
        var s = make('span', '', art(v)), d = px * small;
        if (v > 200) box(s, 0, (px - w * .55) / 2, w, w * .55); else box(s, (w - d) / 2, (px - d) / 2, d, d);
        b.append(s);
        if (demo && opened[i]) b.append(make('span', 'sh-count', String(v / unit)));
        b.addEventListener('click', function () { choosePair(i); });
        matEl.append(b); return b;
      });
    }

    function layout() {
      L = plan();
      paintSign(); paintPurse(); paintMat(); paintTrays(false);
      var h = L.host;
      box(host, h.x, h.y, h.w, h.h);
      host.style.display = L.low && h.w < 60 ? 'none' : '';
      stack(host, h.w, h.h, L.low ? h.h * .5 : h.h * .9);
    }

    /* ---- what the child does ---- */
    function open() { return !locked; }
    function redraw() { paintMat(); paintPurse(); paintTrays(true); }
    function add(v) {
      if (!open()) return;
      if (q.kind === 'match') {
        sel = v; H.noise('bob'); paintPurse();
        // In the show and Your turn the coin tips out into the holes at once: this coin is that price.
        if (mended || demo) { shown = 0; paintTrays(true); if (mended && v === q.price) finishMend(); }
        ctx.changed(); return;
      }
      if (sum(mat) + v > Math.max(150 * unit, need)) return;
      mat.push(v); H.tick(); redraw(); ctx.changed(); check();
    }
    function takeBack(v) {
      var i = mat.lastIndexOf(v);
      if (!open() || i < 0) return;
      mat.splice(i, 1); H.tick(); redraw(); ctx.changed(); check();
    }
    function choosePair(i) {
      if (!open()) return;
      if (mended) {
        if (i === Q.answer(q)) { sel = i; finishMend(); }
        else { pair[i].classList.remove('wig'); void pair[i].offsetWidth; pair[i].classList.add('wig'); }
      } else { sel = i; H.noise('bob'); pair.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); }
      ctx.changed();
    }
    function check() { if (mended && Q.isRight(q, mat.slice())) finishMend(); }
    function finishMend() {
      var ok = mended; locked = true; lack = false;
      later(700, function () { bought = true; paintSign(); ok(); });
    }

    // A tap works; so does dragging a coin to the counter, or off it.
    var drag = null;
    function tapAndDrag(b, v, onMat) {
      var moved = false;
      b.addEventListener('click', function () { if (moved) { moved = false; return; } if (onMat) takeBack(v); else add(v); });
      b.addEventListener('pointerdown', function (e) {
        moved = false;
        if (!open() || e.button > 0) return;
        var x = e.clientX, y = e.clientY, size = Math.max(56, L.purse.cw);
        function mv(ev) {
          if (!drag && Math.hypot(ev.clientX - x, ev.clientY - y) < 14) return;
          if (!drag) { drag = make('div', 'sh-drag', art(v)); document.body.append(drag); moved = true; }
          var d = v > 200 ? size : size * small;
          box(drag, ev.clientX - d / 2, ev.clientY - d / 2, d, v > 200 ? d * .55 : d);
        }
        function up(ev) {
          end();
          if (!moved) return;
          var over = ev.clientY < L.purse.y && ev.clientY > L.sign.y + L.sign.h;
          if (ev.type === 'pointerup') { if (!onMat && over) add(v); else if (onMat && (ev.clientY > L.mat.y + L.mat.h || ev.clientY < L.mat.y)) takeBack(v); }
          later(50, function () { moved = false; });
        }
        function end() {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (drag) { drag.remove(); drag = null; }
        }
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    }
    sign.addEventListener('click', function () {
      H.say(game.prompt(q));
      move(trays, [{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 500 });
    });

    /* ---- what happens after the bell ---- */
    function pourOut() {
      tipped = true; shown = 0; opened = [true, true]; fresh = -1; counted = 2;
      if (q.kind === 'more') paintMat();
      paintTrays(true); H.noise('splash');
    }
    function putOn() {
      bought = true; paintSign();
      if (!demo) sales++;
      var h = L.host; stack(host, h.w, h.h, L.low ? h.h * .5 : h.h * .9);
      var last = !demo && host.lastElementChild;
      if (last && last.classList.contains('sh-hat')) move(last, [{ transform: 'translateY(-160px) rotate(40deg)' }, { transform: 'none' }], { duration: 600, easing: 'ease-in' });
    }

    function onSize() { if (!gone) layout(); }
    window.addEventListener('resize', onSize);
    document.addEventListener('harbour:place', onSize);
    layout();

    function press(v) { var b = purse.querySelector('[data-v="' + v + '"]'); if (b) b.click(); }
    function setMat(want) {
      var left = want.slice();
      mat.slice().forEach(function (c) { var i = left.indexOf(c); if (i >= 0) left.splice(i, 1); else if (piles[c]) piles[c].click(); });
      left.forEach(press);
    }

    // The hand may show one coin that belongs in the answer, never the whole of it.
    function firstCoin() {
      var a = target(q), v = a.length > 1 ? a[0] : greedy(a[0] - unit, PURSE[unit])[0];
      return v ? purse.querySelector('[data-v="' + v + '"]') : null;
    }
    // A place above the purse for the hand to pass over: end 0 is the left, 1 the right.
    function over(end) {
      return { getBoundingClientRect: function () {
        var r = purse.getBoundingClientRect(), half = L.purse.cw / 2;
        return { left: end ? r.right - half : r.left + half, top: r.top, width: 0, height: 0 };
      } };
    }

    /* ---- watch me, your turn ---- */
    function prices() { return [].slice.call(sign.querySelectorAll('.sh-price')); }
    function lastPrice() { return prices().pop(); }
    function trayList() { return [].slice.call(trays.children); }
    // The count so far: pennies down, or for change, counting on from the price.
    function counting() {
      if (q.kind === 'more') return 0;
      if (counted < 2) return counted ? (q.kind === 'two' ? q.items[0] : q.paid) : 0;
      if (choosing) return sel || 0;
      return (q.kind === 'change' ? q.price : 0) + sum(mat);
    }
    function think(el, fn) { return { el: el, ms: 1100, act: fn }; }
    function step() {
      if (locked) return false;
      if (q.kind === 'more') {
        var i = opened.indexOf(false), win = Q.answer(q);
        if (i >= 0) return think(pair[i], function () { opened[i] = true; fresh = i; paintMat(); paintTrays(true); H.sayNumber(q.coins[i] / unit); });
        return sel === win ? null : pair[win];
      }
      if (q.kind === 'match') return sel === q.price ? null : purse.querySelector('[data-v="' + q.price + '"]');
      if (counted < 2) return think(q.kind === 'two' ? prices()[counted * 2] : counted ? lastPrice() : sign.querySelector('.sh-paid'), function () {
        counted++; paintSign(); paintTrays(true);
        if (q.kind === 'two' && counted === 2) H.sayNumber(due(q) / unit);
      });
      if (ctx.watching && q.kind === 'another' && !pointed) return think(sign.querySelector('.sh-old'), function () {
        pointed = true; H.say('another-way'); move(sign.querySelector('.sh-old'), [{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { duration: 700 });
      });
      if (Q.isRight(q, mat.slice())) return null;
      var left = target(q).slice(), extra = 0;
      mat.forEach(function (c) { var k = left.indexOf(c); if (k >= 0) left.splice(k, 1); else extra = c; });
      return extra ? piles[extra] : purse.querySelector('[data-v="' + left[0] + '"]');
    }

    return {
      step: step,
      goal: function () {
        if (q.kind === 'more') return sign.querySelector('.sh-worth');
        if (q.kind === 'another') return [sign.querySelector('.sh-row'), sign.querySelector('.sh-old')];
        if (q.kind === 'change') return [sign.querySelector('.sh-paid'), lastPrice()];
        return prices();
      },
      match: function () {
        if (q.kind === 'more') {
          if (sel == null) return pair.slice();
          var s = pairSpot(sel).seats;
          return [pair[sel], { getBoundingClientRect: function () { return { left: s.x, top: s.y, right: s.x + s.w, bottom: s.y + s.h, width: s.w, height: s.h }; } }];
        }
        return q.kind === 'another' ? [].slice.call(matEl.querySelectorAll('.sh-pile')) : trayList();
      },
      tally: function () { var n = counting(); return !n ? null : unit === 1 ? n : name(n); },
      // The count sits beside the price tag it is counting towards.
      tallyAt: function () {
        var p = lastPrice();
        return { getBoundingClientRect: function () {
          var r = p.getBoundingClientRect(), right = r.right + 40, top = r.top, h = r.height;
          // A narrow screen has no room beside it: the count hangs under the price, never over it.
          if (right > innerWidth - 36) { right = r.left + r.width / 2; top = sign.getBoundingClientRect().bottom + 14; h = 0; }
          return { left: right, right: right, top: top, bottom: top + h, width: 0, height: h };
        } };
      },
      answer: function () { return choosing ? sel : mat.length ? mat.slice() : null; },
      right: function () {
        locked = true;
        var poured = live || tipped || helped;
        if (!poured || choosing) pourOut();
        return wait(1500).then(function () { putOn(); return wait(900); });
      },
      slip: function () {
        locked = true;
        // the chosen coin (or the pile) tips into the seats, so the gap or the spill can be seen
        lack = true; pourOut();
        if (q.kind === 'two' || q.kind === 'make' || q.kind === 'change') H.sayNumber(sum(mat) / unit);
        return wait(3600);
      },
      mend: function () {
        return new Promise(function (ok) {
          mended = ok; locked = false; lack = true;
          if (choosing) { sel = null; shown = 0; paintMat(); paintPurse(); paintTrays(false); }
          else paintTrays(false);
          check();
        });
      },
      help: function () { helped = true; if (L) { paintMat(); paintTrays(true); } },
      reveal: function () {
        locked = true; lack = false; tipped = true;
        if (q.kind === 'more') { sel = Q.answer(q); pourOut(); return wait(5000); }
        if (q.kind === 'match') { sel = q.price; paintPurse(); shown = 0; paintTrays(true); return wait(4000).then(function () { bought = true; paintSign(); }); }
        mat = []; shown = 0; redraw();
        var chain = wait(600);
        var want = target(q), gap = Math.min(900, 9000 / want.length);
        want.forEach(function (v) { chain = chain.then(function () { mat.push(v); H.tick(); redraw(); return wait(gap); }); });
        return chain.then(function () { bought = true; paintSign(); return wait(1800); });
      },
      // One true first coin at most, then only where to begin. The bell goes last: play.js decides.
      ghost: function () {
        var bell = document.querySelector('.hb-bell'), a = choosing ? sel : mat.length ? mat.slice() : null;
        var done = !mended && first && a != null && Q.isRight(q, a);
        var coin = !done && !choosing && !mended && first && !mat.length ? firstCoin() : null;
        document.body.classList.toggle('sh-hover', !done && !coin);
        if (done) return [bell];
        var to = coin ? [coin] : q.kind === 'more' ? pair.slice() : [over(0), over(1)];
        return mended ? to : to.concat(bell);
      },
      destroy: function () {
        gone = true; timers.forEach(clearTimeout);
        window.removeEventListener('resize', onSize);
        document.removeEventListener('harbour:place', onSize);
        document.body.classList.remove('sh-hover');
        document.querySelectorAll('.sh-drag').forEach(function (n) { n.remove(); });
      },
      test: {
        right: function () {
          if (q.kind === 'more') pair[Q.answer(q)].click();
          else if (q.kind === 'match') press(q.price);
          else setMat(target(q));
        },
        wrong: function () {
          if (q.kind === 'more') pair[Q.slip(q)].click();
          else if (q.kind === 'match') press(Q.slip(q));
          else if (unit === 100) setMat(q.kind === 'another' ? q.used : greedy(need - 100, PURSE[100]));
          else setMat(Q.slip(q));
        },
        mend: function () { this.right(); }
      }
    };
  }

  /* ---- pictures: cover, between stages, finish ---- */
  function scene(el) { var t = make('div', 'sh-tale'), b = make('div', 'sh-box'); t.append(b); el.append(t); return b; }
  // Everything is placed in the shop's own units, 440 x 360.
  function at(b, x, y, w, h, html, cls) {
    var e = make('span', cls, html);
    e.style.cssText = 'position:absolute;left:' + x / 4.4 + '%;top:' + y / 3.6 + '%;' + (w ? 'width:' + w / 4.4 + '%;height:' + h / 3.6 + '%' : '');
    b.append(e); H.still(e, true); return e;
  }
  function shop(b, part) { return at(b, 0, 0, 440, 360, H.props.shop({ part: part })); }
  function bobAt(b, x, y, s, o) { return at(b, x, y, s, s * 1.07, H.bob(o)); }
  function coinAt(b, v, x, y, s) { return at(b, x, y, s, s, art(v)); }
  function snickAt(b, x, y, w, pose) { return at(b, x, y, w, w * .72, H.who.snick({ pose: pose })); }
  function hatAt(b, x, y, w, k, half) { return at(b, x, y, w, w * .88, hat(k, half)); }
  // Snick with n hats, outside his own door.
  function tower(el, n, stuck) {
    var b = scene(el); shop(b, 'back'); if (!stuck) shop(b, 'front');
    var x = stuck ? 282 : 150;
    snickAt(b, x, stuck ? 262 : 250, 150, stuck ? 'oops' : 'happy');
    for (var i = 0; i < n; i++) {
      var h = hatAt(b, x + 48 + (i % 2 ? 6 : -6), (stuck ? 238 : 226) - i * (stuck ? 17 : 15), 54, H.props.hats[i % 5]);
      if (i === n - 1) move(h, [{ transform: 'translateY(-300%) rotate(60deg)' }, { transform: 'none' }], { duration: 800, delay: 300, fill: 'backwards', easing: 'ease-in' });
    }
    bobAt(b, 30, 290, 66, { hat: 'party', look: 'happy' }); bobAt(b, 100, 296, 66, { hat: 'bow', look: stuck ? 'wow' : 'happy' });
    return b;
  }

  var game = {
    id: 'shell-shop', title: 'Shell Shop', who: 'snick', place: 'shop',
    // One small turn for each kind. For "which is more" the smaller coin is worth more, so size is no help.
    sample: function (q) {
      var pounds = (q.price || 0) >= 100 && q.kind !== 'change';
      if (q.kind === 'match') return { kind: 'match', price: q.choices[2], choices: q.choices };
      if (q.kind === 'more') return { kind: 'more', coins: [2, 5] };
      if (q.kind === 'make') return { kind: 'make', price: pounds ? 700 : 7 };
      if (q.kind === 'another') return pounds ? { kind: 'another', price: 300, used: [200, 100] } : { kind: 'another', price: 5, used: [5] };
      if (q.kind === 'two') return { kind: 'two', items: [3, 4] };
      return { kind: 'change', paid: 10, price: 7 };
    },
    prompt: function (q) {
      if (q.kind === 'more') return ['which-has-more'];
      if (q.kind === 'another') return ['another-way'];
      if (q.kind === 'two') return said(q.items[0]).concat('add', said(q.items[1]));
      if (q.kind === 'change') return said(q.paid).concat('take-away', said(q.price));
      return said(q.price);
    },
    show: show,
    cover: function (el) {
      var b = scene(el); snickAt(b, 90, 30, 260, 'happy');
      hatAt(b, 0, 150, 110, 'party'); hatAt(b, 330, 150, 110, 'bow'); coinAt(b, 10, 164, 250, 112);
      bobAt(b, 10, 240, 110, { hat: 'captain', look: 'happy' }); bobAt(b, 320, 240, 110, { hat: 'rain' });
    },
    between: function (el) { tower(el, Math.max(3, Math.min(sales, 9)), false); H.noise('bob'); return 2600; },
    finish: function (el) { tower(el, 14, true); }
  };
  H.play({ mount: document.getElementById('game'), questions: Q, game: game });
})();
