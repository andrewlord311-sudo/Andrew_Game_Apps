// Who's Hiding: the crew is seen, a blanket flops over some, the child puts ghost Bobs on it. Stops 4, 7, 12, 25.
(function () {
  var H = window.HARBOUR, mount = document.getElementById('game');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var HULLS = ['#e8503f', '#2f9e8f', '#8a63d2', '#f08a24'];
  var ARROW = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 3h14v17h10L20 38 3 20h10z" fill="#ffc737" stroke="#2b2250" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  // Tusks sit on a Bob's own 60 x 64 drawing, either side of the mouth.
  var TUSKS = '<svg class="wh-tusks" viewBox="0 0 60 64" aria-hidden="true" overflow="visible"><g fill="#fffaf0" stroke="#2b2250" stroke-width="2.2" stroke-linejoin="round"><path d="M21 38h7q1 14-5 20q-5-7-2-20z"/><path d="M39 38h-7q-1 14 5 20q5-7 2-20z"/></g></svg>';

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function move(el, frames, opt) { return !calm.matches && el && el.animate ? el.animate(frames, opt) : null; }
  function pct(el, x, y, w, h) { el.style.left = x + '%'; el.style.top = y + '%'; el.style.width = w + '%'; el.style.height = h + '%'; return el; }

  // Places in a boat, in the drawing's 680 x 440 units: seat p of ten; extras wait above the boat with no seat.
  function seatAt(p) { return { cx: 120 + (p % 5) * 100, cy: p % 10 < 5 ? 206 : 306 }; }
  function bobBox(el, at) { return pct(el, (at.cx - 42) / 6.8, (at.cy - 76.6) / 4.4, 84 / 6.8, 89.6 / 4.4); }
  function touchBox(el, at) { return pct(el, (at.cx - 50) / 6.8, (at.cy - 81.8) / 4.4, 100 / 6.8, 100 / 4.4); }
  // A boat has only as many cushions as it has places for crew.
  function cushions(box, n) {
    [].filter.call(box.querySelectorAll('.hb-boat g'), function (g) { return g.querySelector(':scope > ellipse[rx="41"]'); })
      .forEach(function (g, i) { if (i >= n) g.remove(); });
  }
  // A small whole boat with ten Bobs (the unit for tens), or a few of them.
  function mini(n, colour, ghost, look) {
    var art = H.boat({ colour: colour }), box = make('span', 'wh-mini', art.svg);
    for (var i = 0; i < n; i++) {
      var s = art.seat(i), b = make('span', '', ghost ? H.ghostBob() : H.bob({ look: look }));
      pct(b, s.x, s.y, s.w, s.h); box.append(b);
    }
    cushions(box, n);
    return box;
  }

  // The blanket. Its size follows only what can be seen, never the number under it: always two boots, same lumps.
  function quilt(w, h, state, boots) { return H.props.blanket({ w: Math.round(w), h: Math.round(h), lumps: Math.max(1, Math.min(3, Math.round(w / 110))), state: state, boots: boots }); }
  function piece(host, box, w, h) {
    var b = make('span', 'wh-blanket');
    pct(b, box[0], box[1], box[2], box[3]);
    b.wh = { w: w, h: h, boots: 0 };
    host.append(b);
    return b;
  }
  function paint(pieces, giggling) {
    var wide = pieces.slice().sort(function (a, b) { return b.wh.w - a.wh.w; })[0];
    pieces.forEach(function (b) { b.innerHTML = quilt(b.wh.w, b.wh.h, giggling && b === wide ? 'giggle' : 'still', b.wh.boots); });
  }
  // Cover every place from `from` to the end of the boats, whether or not anyone is in it.
  function coverBoats(hosts, from) {
    var out = [];
    hosts.forEach(function (host, k) {
      [0, 1].forEach(function (r) {
        var c = Math.max(0, Math.min(5, from - k * 10 - r * 5));
        if (c > 4) return;
        var x = 62 + 100 * c, w = 116 + 100 * (4 - c), y = r ? 204 : 102, h = r ? 138 : 142;
        out.push(piece(host, [x / 6.8, y / 4.4, w / 6.8, h / 4.4], w, h));
      });
    });
    // Nothing left to cover: it lies folded in the bows, the same as ever.
    if (!out.length) out.push(piece(hosts[hosts.length - 1], [32, 5, 30, 19], 204, 84));
    else out[out.length - 1].wh.boots = 2;
    return out;
  }

  /* ---- what the picture holds ---- */
  function shape(q) {
    if (q.kind === 'boats') return { unit: 10, whole: q.small.whole, seen: q.small.seen, hidden: q.small.hidden, boats: 0 };
    // 23 + ? = 30: the full boats line up small; the last boat, big, shows its empty seats.
    if (q.kind === 'nextten') return { unit: 1, whole: 10, seen: q.seen % 10, hidden: q.hidden, boats: 1, full: (q.whole / 10) - 1, open: true };
    return { unit: 1, whole: q.whole, seen: q.seen, hidden: q.hidden, boats: Math.max(1, Math.ceil(q.whole / 10)) };
  }
  // The sum on the sign, exactly as the picture: yellow is in sight, pink is under the blanket.
  function sum(q, shown) {
    function n(v, cls) { return '<span class="' + (cls || '') + '">' + v + '</span>'; }
    var hid = n(shown == null ? '?' : shown, 'wh-hid'), a = n(q.a, 'wh-a'), seen = n(q.seen, 'wh-seen');
    function line(parts) { return '<span class="wh-line">' + parts.join(' ') + '</span>'; }
    if (q.kind === 'turn') return line((q.swap ? [n(q.b, 'wh-seen'), n('+'), a] : [a, n('+'), n(q.b, 'wh-seen')]).concat([n('='), n(q.whole)])) + line([n(q.whole), n('&minus;'), n(q.b, 'wh-seen'), n('='), hid]);
    if (q.form === 'take') return line([n(q.whole), n('&minus;'), seen, n('='), hid]);
    if (q.kind === 'boats' || q.kind === 'nextten') return line([seen, n('+'), hid, n('='), n(q.whole)]);
    return line([n(q.whole), n('='), seen, n('+'), hid]);
  }
  function smallSum(q, shown) {
    var s = q.small, hid = '<span class="wh-hid">' + (shown == null ? '?' : shown) + '</span>', seen = '<span class="wh-seen">' + s.seen + '</span>';
    return '<span class="wh-line">' + (q.form === 'take' ? s.whole + ' &minus; ' + seen + ' = ' + hid : seen + ' + ' + hid + ' = ' + s.whole) + '</span>';
  }

  var turn = 0, wrongs = 0;

  function show(el, q, ctx) {
    var s = shape(q), tens = s.unit === 10, later = q.kind === 'facts';
    var root = make('div', 'wh'), sea = make('div', 'wh-sea'), water = make('div', 'wh-water');
    var sign = make('button', 'wh-sign'), load = make('div', 'wh-load'), queue = make('button', 'wh-queue');
    var captain = who('idle', 'wh-dollop'), serial = ++turn, gone = false;
    var colour = HULLS[(ctx.stage - 1) % HULLS.length], tusks = s.hidden > 0 && Math.random() < .3;
    var f = null, grid = null, hosts = [], bobs = [], ghosts = [], quilts = [], timers = [];
    var ready = false, lifted = false, locked = false, picture = !later, mended = null, last = 0, sizer = null;
    var noneOk = q.hidden === 0 || window.WHOS_HIDING_QUESTIONS.all(ctx.stop, ctx.stage).some(function (x) { return x.hidden === 0; });
    function call() { queue.classList.toggle('is-calling', ready && !noneOk && !lifted && !ghosts.length); }
    var from = s.seen;                              // ghost number i sits at place from + i
    var total = tens ? 10 : s.boats * 10;
    if (ctx.scene) ctx.scene.still(true);

    // WATCH ME and YOUR TURN: count who is in sight, then on as each ghost goes on, to the number on the sign.
    var guided = !!(ctx.watching || ctx.helping), turning = q.kind === 'turn';
    var counted = 0, fulls = false, thought = false, lit = 0;
    function value(n) { return (fulls ? s.full * 10 : 0) + n * s.unit; }
    function pipRow() {
      if (!guided || turning || q.kind === 'hide') return;
      var n = tens ? q.whole / 10 : s.whole, html = '';
      for (var i = 0; i < n; i++) html += '<i></i>';
      sign.insertAdjacentHTML('beforeend', '<span class="wh-dots wh-pips" style="--c:' + Math.min(10, n) + '">' + html + '</span>');
    }
    function pips() {
      if (!guided) return;
      [].forEach.call(sign.querySelectorAll('.wh-dots i'), function (d, i) {
        d.className = i < counted ? 'is-seen' : i < counted + ghosts.length && thought ? 'is-ghost' : '';
      });
    }
    function countGhosts() {
      if (!guided || lifted) return;
      root.querySelectorAll('.wh-gn').forEach(function (n) { n.remove(); });
      ghosts.forEach(function (g, i) {
        var p = from + i;
        if (p < (tens ? 11 : total)) number(p, turning ? i + 1 : value(p + 1), 'wh-gn');
      });
      pips();
    }
    function countSeen(p) {
      counted = p + 1;
      if (picture) number(p, value(p + 1));
      pips();
    }
    // Turned round: the yellow number is in both sums, so the other one up there is who is hiding.
    function light(sel) { [].forEach.call(sign.querySelectorAll(sel), function (e) { e.classList.add('wh-lit'); }); }
    function thinkNow() {
      if (thought || gone) return;
      thought = true;
      if (turning) return light('.wh-seen,.wh-a');
      if (s.full) { fulls = true; [].forEach.call(sea.querySelectorAll('.wh-strip > span'), numberBoat); }
      for (var p = 0; p < s.seen; p++) countSeen(p);
      countGhosts();
    }
    function numberBoat(box, k) {
      var n = make('span', 'wh-num', String((k + 1) * 10));
      n.style.left = '50%'; n.style.top = '45%'; box.style.position = 'relative'; box.append(n);
    }
    // The counting the character does before the first ghost, as moves of the hand.
    function think() {
      if (turning) {
        if (lit === 2) return null;
        if (!lit) return { el: sign.querySelector('.wh-seen'), to: sign.querySelectorAll('.wh-seen')[1], ms: 900, act: function () { lit = 1; light('.wh-seen'); } };
        return { el: sign.querySelector('.wh-a'), ms: 900, act: function () { lit = 2; thought = true; light('.wh-a'); H.sayNumber(q.a); } };
      }
      if (thought) return null;
      if (s.full && !fulls) {
        var boats = sea.querySelectorAll('.wh-strip > span');
        return { el: boats[0], to: boats[boats.length - 1], ms: 500 + boats.length * 300, act: function () {
          fulls = true;
          [].forEach.call(boats, function (b, k) { later_(k * 300, function () { numberBoat(b, k); }); });
        } };
      }
      var marks_ = picture ? bobs : sign.querySelectorAll('.wh-dots i'), step_ = Math.min(420, 2400 / s.seen);
      return { el: marks_[0], to: marks_[s.seen - 1], ms: 500 + s.seen * step_, act: function () {
        thought = true;
        for (var p = 0; p < s.seen; p++) (function (p) {
          later_(150 + p * step_, function () { countSeen(p); if (p < s.seen - 1) H.sayNumber(value(p + 1)); });
        })(p);
      } };
    }

    function later_(ms, fn) { timers.push(setTimeout(function () { if (serial === turn && !gone) fn(); }, ms)); }
    function wait(ms) { return new Promise(function (ok) { later_(ms, ok); }); }
    function who(pose, cls) { return make('div', cls, H.who.dollop({ pose: pose })); }
    function pose(p) { captain.innerHTML = H.who.dollop({ pose: p }); H.still(captain, p === 'point' || p === 'idle'); }

    sign.type = queue.type = 'button';
    sign.setAttribute('aria-label', 'The sign: hear the question');
    queue.setAttribute('aria-label', tens ? 'Ghost boats: put one on' : 'Ghost Bobs: put one on');
    function writeSign(shown) {
      if (q.kind === 'hide') {
        var dots = ''; for (var i = 0; i < q.whole; i++) dots += '<i></i>';
        sign.innerHTML = '<span class="wh-board"><span class="wh-line">' + q.whole + '<span class="wh-dots">' + dots + '</span></span></span>';
      } else {
        sign.innerHTML = (tens ? '<span class="wh-board wh-small">' + smallSum(q, shown == null ? null : shown / 10) + '</span>' : '') +
          '<span class="wh-board' + (q.kind === 'turn' ? ' wh-twoline' : '') + '">' + sum(q, shown) + '</span>';
      }
      if (shown == null) pipRow();
    }
    sign.addEventListener('click', function () { H.say('how-many-are-hiding'); ctx.changed(); });
    if (tens) queue.append(make('span', 'wh-q10')), queue.firstChild.append(mini(10, colour, true));
    else for (var g = 0; g < 4; g++) queue.append(make('span', '', H.ghostBob()));

    writeSign();
    if (s.full) {
      var strip = make('div', 'wh-strip');
      for (var k = 0; k < s.full; k++) { var w = make('span'); w.append(mini(10, colour)); strip.append(w); }
      sea.append(strip); sea.classList.add('wh-full');
    }
    sea.append(water); load.append(queue);
    root.append(sea, sign, load, captain); el.append(root);
    H.still(root, true);

    // The sea begins 40% down the screen. The full boats stay below that line, under or beside the last boat,
    // whichever keeps both big: a full boat about a third the width of the last one.
    function placeFull() {
      var strip = sea.querySelector('.wh-strip');
      if (!strip || gone) return;
      var r = sea.getBoundingClientRect(), W = r.width, Ht = r.height, tall = 440 / 680;
      var wet = Math.max(40, Math.min(Ht, r.bottom - innerHeight * .41)), best = null;
      [false, true].forEach(function (beside) {
        for (var cols = 1; cols <= s.full; cols++) for (var w = 40; w <= 170; w += 2) {
          var rows = Math.ceil(s.full / cols), sw = cols * w, sh = rows * w * tall;
          if (sw > W || sh > wet) continue;
          var big = beside ? Math.min(W - sw, Ht / tall, 760) : Math.min(W, (Ht - sh) / tall, 760);
          var score = Math.min(big, w * 3.2) * 1000 + big + w;
          if (!best || score > best.score) best = { score: score, beside: beside, w: w, sw: sw, sh: sh, big: big };
        }
      });
      if (!best) return;
      var left = best.beside ? (W - best.sw - best.big) / 2 : (W - best.sw) / 2;
      strip.style.cssText = 'left:' + left + 'px;bottom:0;width:' + (best.sw + 1) + 'px';
      [].forEach.call(strip.children, function (c) { c.style.width = best.w + 'px'; });
      water.style.cssText = best.beside ? 'left:' + (left + best.sw) + 'px;width:' + best.big + 'px;top:0;bottom:0' : 'left:0;right:0;top:0;bottom:' + best.sh + 'px';
    }

    /* ---- the boats ---- */
    function build(real) {
      if (tens) return buildTens();
      if (f) f.destroy();
      var n = real ? s.boats : 2;
      f = H.frame(water, make('div'), { boats: new Array(n).fill(10), colour: colour });
      f.lock(true);
      hosts = [].slice.call(f.el.children); bobs = [];
      if (!real) return;
      hosts.forEach(function (host, k) { cushions(host, s.open ? 10 : s.whole - k * 10); });
      for (var p = 0; p < s.whole; p++) bobs.push(crew(p));
      if (s.open) for (p = s.seen; p < s.whole; p++) bobs[p].classList.add('is-under');
    }
    function crew(p) {
      var b = make('span', 'wh-bob', H.bob());
      if (tusks && p >= s.seen) b.dataset.tusks = '1';
      bobBox(b, seatAt(p)); hosts[p / 10 | 0].append(b);
      return b;
    }
    function buildTens() {
      grid = make('div', 'wh-tens'); water.append(grid); hosts = []; bobs = [];
      // Ten places for boats, and one more so that one too many can be put on.
      for (var p = 0; p < 11; p++) {
        var cell = make('div', 'wh-cell'); grid.append(cell); hosts.push(cell);
        if (p < s.whole) { var b = make('span', 'wh-bob'); b.append(mini(10, colour)); cell.append(b); bobs.push(b); }
      }
      // Two across or five across, whichever gives the bigger boats.
      function fit() {
        if (gone) return;
        var W = water.clientWidth, Ht = water.clientHeight;
        var two = Math.min(W / 2, Ht / 6 * 680 / 440), five = Math.min(W / 5, Ht / 3 * 680 / 440);
        var cols = two > five ? 2 : 5, cw = Math.floor(Math.max(two, five)), changed = grid.cols !== cols;
        grid.cols = cols;
        grid.style.gridTemplateColumns = 'repeat(' + cols + ',' + cw + 'px)';
        grid.style.gridAutoRows = Math.floor(cw * 440 / 680) + 'px';
        if (changed && quilts.length) { dropQuilts(); cover(false); }
      }
      fit();
      if (window.ResizeObserver) { sizer = new ResizeObserver(fit); sizer.observe(water); }
    }

    /* ---- the blanket ---- */
    function dropQuilts() { quilts.forEach(function (b) { b.remove(); }); quilts = []; }
    function cover(fall) {
      if (s.open) return;
      if (tens) {
        var cols = grid.cols, rows = 10 / cols, all = Math.ceil(11 / cols);
        for (var r = 0; r < rows; r++) {
          var c = Math.max(0, Math.min(cols, s.seen - r * cols));
          if (c < cols) quilts.push(piece(grid, [c / cols * 100, r / all * 100 - 1, (cols - c) / cols * 100, 100 / all + 2], (cols - c) * 210, 140));
        }
        if (!quilts.length) quilts.push(piece(grid, [30, -12, 40, 16], 204, 84));
        else quilts[quilts.length - 1].wh.boots = 2;
      } else quilts = coverBoats(hosts, picture ? s.seen : 0);
      paint(quilts, fall);
      quilts.forEach(function (b) {
        b.addEventListener('click', function () { add(); });
        if (fall) move(b, [{ transform: 'translateY(-260%) scale(.8, 1.3)', opacity: 0 }, { transform: 'translateY(0) scale(1.14, .76)', opacity: 1, offset: .6 }, { transform: 'translateY(-9%) scale(.96, 1.06)', offset: .8 }, { transform: 'none' }], { duration: 700, easing: 'ease-in' });
      });
      if (fall) later_(1700, function () { if (!lifted) paint(quilts, false); });
    }
    function fidget() {
      later_(3600 + Math.random() * 2500, function () {
        // Still while the child is counting ghosts; it only stirs after a quiet moment.
        if (!lifted && quilts.length && !calm.matches && Date.now() - last > 3000) {
          var q_ = quilts[Math.random() * quilts.length | 0].querySelector('.hb-quilt');
          if (q_) { q_.classList.remove('hb-quilt-wriggle'); void q_.getBoundingClientRect(); q_.classList.add('hb-quilt-wriggle'); }
        }
        fidget();
      });
    }
    // The crew under the blanket are out of sight.
    function hide() { bobs.forEach(function (b, p) { if (p >= s.seen) b.classList.add('is-under'); }); }
    function flop() {
      if (ready || gone) return;
      ready = true; hide(); cover(true); call();
      if (ctx.helping) later_(800, thinkNow);
      for (var i = 0; i < 3; i++) later_(500 + i * 170, function () { H.noise('bob'); });
      ctx.changed();
    }
    function settle() {
      if (ready) return;
      timers.forEach(clearTimeout); timers = [];
      if (tens) { var sm = sea.querySelector('.wh-first'); if (sm) sm.remove(); grid.style.visibility = ''; }
      flop(); fidget();
    }
    function lift() {
      if (lifted) return Promise.resolve();
      lifted = true;
      var rising = quilts; quilts = [];
      if (!picture) { picture = true; rising.forEach(function (b) { b.remove(); }); build(true); rising = []; hide(); cover(false); rising = quilts; quilts = []; redraw(); }
      rising.forEach(function (b) {
        var a = move(b, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(8%) scale(1.04, .9)', opacity: 1, offset: .25 }, { transform: 'translateY(-190%) rotate(-9deg)', opacity: 0 }], { duration: 750, easing: 'ease-in', fill: 'forwards' });
        if (a) a.onfinish = function () { b.remove(); }; else b.remove();
      });
      bobs.forEach(function (b) {
        b.classList.remove('is-under');
        if (b.dataset.tusks) b.insertAdjacentHTML('beforeend', TUSKS);
      });
      // On the empty-seats picture there is no blanket: the hidden ones pop up when the bell rings.
      if (s.open) bobs.forEach(function (b, p) { if (p >= s.seen) move(b, [{ transform: 'translateY(40%) scale(.3)' }, { transform: 'translateY(-10%) scale(1.1)' }, { transform: 'none' }], { duration: 450, delay: (p - s.seen) * 60, fill: 'backwards' }); });
      H.noise('splash');
      if (tusks) later_(500, function () { H.noise('dollop'); });
      return wait(700);
    }

    /* ---- ghosts ---- */
    function spot(i) {
      if (tens) return { host: hosts[from + i], p: from + i };
      var p = from + i;
      if (p < total) return { host: hosts[p / 10 | 0], p: p, at: seatAt(p) };
      return { host: hosts[hosts.length - 1], p: -1, at: { cx: 215 + (p - total) * 105, cy: 100 } };
    }
    function most() { return tens ? 11 - from : total - from + 4; }
    function ghostEl(i) {
      var b = make('button', 'wh-ghost' + (tens ? ' wh-ten' : '')), in_ = make('span');
      b.type = 'button'; b.setAttribute('aria-label', 'Ghost ' + (i + 1) + ': take off');
      if (tens) in_.append(mini(10, colour, true)); else in_.innerHTML = H.ghostBob();
      b.append(in_);
      var sp = spot(i);
      if (!tens) touchBox(b, sp.at);
      sp.host.append(b);
      b.addEventListener('click', function () { if (Date.now() - last > 450 || b !== ghosts[ghosts.length - 1]) remove(); });
      return b;
    }
    function redraw() {
      var n = ghosts.length;
      ghosts.forEach(function (g) { g.remove(); }); ghosts = [];
      for (var i = 0; i < n; i++) ghosts.push(ghostEl(i));
    }
    function add(quiet) {
      if (locked || !ready || ghosts.length >= most()) return false;
      var b = ghostEl(ghosts.length); ghosts.push(b); last = Date.now();
      var a = queue.getBoundingClientRect(), z = b.getBoundingClientRect();
      var flight = move(b, [{ transform: 'translate(' + (a.left + a.width / 2 - z.left - z.width / 2) + 'px,' + (a.top - z.top) + 'px) scale(.7)' }, { transform: 'translateY(-30%)', offset: .7 }, { transform: 'none' }], { duration: 380 });
      if (flight) { b.style.pointerEvents = 'none'; flight.onfinish = flight.oncancel = function () { b.style.pointerEvents = ''; }; }
      if (!quiet) H.noise('bob');
      changed();
      return true;
    }
    // The last one put on is the first one off, so ghosts always fill from the front.
    function remove() {
      if (locked || !ghosts.length) return false;
      ghosts.pop().remove(); H.tick(); changed();
      return true;
    }
    function clearMarks() { root.querySelectorAll('.wh-num,.wh-arrow,.wh-glow').forEach(function (n) { n.remove(); }); }
    function number(p, v, key) {
      var n = make('span', 'wh-num' + (tens ? ' wh-ten-num' : '') + (key ? ' ' + key : ''), String(v));
      if (tens) { n.style.left = '50%'; n.style.top = '8%'; hosts[p].append(n); }
      else { var at = seatAt(p); n.style.left = at.cx / 6.8 + '%'; n.style.top = (at.cy + (p % 10 < 5 ? -97 : 46)) / 4.4 + '%'; hosts[p / 10 | 0].append(n); }
      move(n, [{ scale: .2 }, { scale: 1.3 }, { scale: 1 }], { duration: 300 });
    }
    function bounce(el, on) {
      if (el.moving) { el.moving.cancel(); el.moving = null; }
      if (on) el.moving = move(el, [{ translate: '0 0' }, { translate: '0 -16%' }], { duration: 300, iterations: Infinity, direction: 'alternate', easing: 'ease-out' });
    }
    // Once the blanket is up: a ghost in a Bob's place sinks into him; a spare one has no seat; a Bob without one pokes out.
    function marks() {
      clearMarks();
      ghosts.forEach(function (g, i) {
        var spare = i >= s.hidden;
        g.classList.toggle('is-sunk', !spare); bounce(g, spare);
        if (spare) {
          var a = make('span', 'wh-arrow'); a.innerHTML = ARROW;
          var at = spot(i).at;
          if (tens) pct(a, 40, 58, 20, 32), hosts[from + i].append(a);
          else pct(a, (at.cx - 22) / 6.8, (at.cy + 18) / 4.4, 44 / 6.8, 44 / 4.4), spot(i).host.append(a);
        }
      });
      bobs.forEach(function (b, p) {
        var lonely = p >= s.seen + ghosts.length;
        bounce(b, lonely);
        if (lonely) {
          var glow = make('span', 'wh-glow');
          if (!tens) bobBox(glow, seatAt(p));
          hosts[tens ? p : p / 10 | 0].append(glow);
        }
      });
    }
    function changed() {
      call(); countGhosts(); ctx.changed();
      if (!lifted) return;
      marks();
      if (mended && ghosts.length === s.hidden) { var done = mended; mended = null; locked = true; pose('happy'); done(); }
    }
    // Ghosts drop down into their Bobs, one after another.
    function sink() {
      var mine = ghosts.slice(0, s.hidden);
      mine.forEach(function (g, i) {
        move(g, [{ transform: 'translateY(-55%)', opacity: 1 }, { transform: 'none', opacity: 1, offset: .7 }, { transform: 'scale(.6)', opacity: 0 }], { duration: 650, delay: i * 90, fill: 'both' });
        later_(450 + i * 90, function () {
          var b = bobs[s.seen + i];
          if (b) move(b, [{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], { duration: 280 });
        });
      });
      return wait(mine.length ? 750 + mine.length * 90 : 250).then(function () {
        mine.forEach(function (g) { g.getAnimations && g.getAnimations().forEach(function (a) { a.cancel(); }); g.classList.add('is-sunk'); });
      });
    }
    function countHidden() {
      var step = Math.min(700, 5200 / Math.max(1, s.hidden));
      for (var i = 0; i < s.hidden; i++) (function (i) {
        later_(i * step, function () { number(s.seen + i, (i + 1) * s.unit); H.sayNumber((i + 1) * s.unit); });
      })(i);
      if (!s.hidden) H.sayNumber(0);
      return wait(s.hidden * step + 500);
    }

    /* ---- the queue: tap, or drag onto the boats ---- */
    var drag = null, dragged = false;
    queue.addEventListener('click', function () { if (!dragged) add(); });
    queue.addEventListener('pointerdown', function (e) { if (e.button > 0 || locked || !ready) return; dragged = false; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, art: null }; });
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.art) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 14) return;
        drag.art = make('div', 'wh-drag', H.ghostBob()); document.body.append(drag.art); dragged = true;
      }
      drag.art.style.left = e.clientX + 'px'; drag.art.style.top = e.clientY + 'px';
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var art = drag.art; drag = null;
      if (art) {
        art.remove();
        var r = water.getBoundingClientRect();
        if (e.type === 'pointerup' && e.clientY > r.top && e.clientY < r.bottom && e.clientX > r.left && e.clientX < r.right) add();
      }
      setTimeout(function () { dragged = false; }, 50);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    /* ---- start: the crew is seen first ---- */
    if (s.full) {
      placeFull();
      if (window.ResizeObserver) { sizer = new ResizeObserver(placeFull); sizer.observe(sea); }
    }
    build(picture);
    if (!picture) { ready = true; cover(false); fidget(); call(); if (ctx.helping) later_(300, thinkNow); }
    else if (tens) {
      // Three Bobs in a boat; then each one grows into a whole boat.
      var first = make('div', 'wh-first');
      first.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,520px)';
      first.append(mini(q.small.whole, colour));
      grid.style.visibility = 'hidden'; water.append(first);
      later_(1900, function () {
        first.remove(); grid.style.visibility = '';
        bobs.forEach(function (b, p) { move(b, [{ transform: 'scale(.15)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .8 }, { transform: 'none' }], { duration: 500, delay: p * 70, fill: 'backwards' }); });
      });
      later_(3900, function () { flop(); fidget(); });
    } else {
      bobs.forEach(function (b, p) { if (!s.open || p < s.seen) move(b, [{ transform: 'translateY(-30%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: p * 45, fill: 'backwards' }); });
      later_(s.open ? 500 : 900 + s.whole * 90, function () { flop(); fidget(); });
    }

    function showAll(n) {
      // Put exactly n ghosts on, for tests and for the reveal.
      settle();
      while (ghosts.length > n && remove());
      while (ghosts.length < n && add(true));
    }

    return {
      answer: function () { return ready && (ghosts.length || noneOk) ? ghosts.length * s.unit : null; },   // the bell stays quiet until a ghost is on, unless none can be right
      right: function () {
        locked = true; pose('happy'); clearMarks();
        H.still(root, false); if (ctx.scene) ctx.scene.still(false);
        return lift().then(sink).then(function () {
          writeSign(q.hidden);
          H.say([turn % 2 ? 'yes' : 'brilliant'].concat(H.numberIds(q.hidden)));
          bobs.forEach(function (b, p) { move(b, [{ translate: '0 0' }, { translate: '0 -28%' }, { translate: '0 0' }], { duration: 420, delay: p % 10 * 70 }); });
          return wait(tusks ? 2200 : 1400);
        }).then(function () { return f ? f.sail() : sail(); });
      },
      slip: function () {
        locked = true; settle(); pose('oops');
        return wait(500).then(lift).then(sink).then(function () {
          H.say('count-with-me');
          return wait(1100).then(countHidden);
        }).then(function () {
          clearMarks(); marks(); locked = false;
          // Already the right load (it can't be after a slip), otherwise the child mends it.
        });
      },
      mend: function () {
        pose('point'); locked = false;
        return new Promise(function (ok) { mended = ok; });
      },
      // After two slips: the picture itself, or numbers on everyone in sight.
      help: function () {
        if (later && !picture) {
          picture = true; dropQuilts(); build(true); hide(); cover(true); redraw();
          return;
        }
        settle();
        for (var p = 0; p < s.seen; p++) number(p, (p + 1) * s.unit);
      },
      reveal: function () {
        locked = false; settle(); clearMarks(); pose('point'); H.say('lets-look');
        showAll(0); locked = true;
        return wait(600).then(lift).then(function () {
          locked = false; showAll(s.hidden); locked = true; clearMarks();
          return sink().then(countHidden).then(function () { writeSign(q.hidden); return wait(600); });
        });
      },
      goal: function () { return turning ? [sign.querySelector('.wh-hid')] : [sign]; },
      match: function () { return turning || !picture ? ghosts : bobs.slice(0, s.seen).concat(ghosts); },
      tallyAt: function () { return captain; },   // the running count is Dollop's: beside him it covers nothing
      tally: function () { return !guided || lifted ? null : turning ? ghosts.length : value(counted + (thought ? ghosts.length : 0)); },
      step: function () {
        if (!ready) return false;
        if (ctx.watching) { var m = think(); if (m) return m; }
        if (ghosts.length > s.hidden) return ghosts[ghosts.length - 1];
        return ghosts.length < s.hidden ? queue : null;
      },
      ghost: function () {
        var bell = document.querySelector('.hb-bell');
        if (mended) {
          if (ghosts.length > s.hidden) return [ghosts[ghosts.length - 1]];
          return [queue];
        }
        if (!ready) return [];
        return ghosts.length ? [bell] : [queue];
      },
      key: function (e) {
        if (e.key === '+' || e.key === '=') add();
        else if (e.key === '-' || e.key === 'Backspace') remove();
        else return;
        e.preventDefault();
      },
      destroy: function () {
        gone = true; turn++; timers.forEach(clearTimeout);
        if (sizer) sizer.disconnect();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        document.querySelectorAll('body>.wh-drag').forEach(function (d) { d.remove(); });
        if (f) f.destroy();
      },
      test: {
        right: function () { showAll(s.hidden); },
        // Too many, then too few, turn about.
        wrong: function () { showAll(wrongs++ % 2 && s.hidden ? s.hidden - 1 : s.hidden + 1); },
        mend: function () { showAll(s.hidden); }
      }
    };
    function sail() {
      var a = move(grid, [{ translate: '0 0' }, { translate: '130vw 0' }], { duration: 1300, easing: 'ease-in', fill: 'forwards' });
      return new Promise(function (ok) { setTimeout(ok, a ? 1300 : 500); });
    }
  }

  /* ---- pictures: cover, between stages, finish ---- */
  function tableau(el) { var t = make('div', 'wh-tale'); el.append(t); return t; }
  function dollop(pose, cls) { return make('div', cls, H.who.dollop({ pose: pose })); }
  // A boat of n Bobs, with the blanket over all the places after `from` (left out: no blanket).
  function ship(n, from, colour, look) {
    var box = make('div', 'wh-ship'), boat = mini(n, colour || HULLS[0], false, look);
    box.append(boat);
    var quilts = [];
    if (from != null) {
      quilts = coverBoats([boat], from); paint(quilts, false);
      [].forEach.call(boat.children, function (c, i) { if (c.tagName === 'SPAN' && !c.className && i > from) c.style.visibility = 'hidden'; });
    }
    box.quilts = quilts; box.boat = boat;
    return box;
  }
  function flopIn(quilts, delay) {
    quilts.forEach(function (b) { move(b, [{ transform: 'translateY(-300%)', opacity: 0 }, { transform: 'translateY(0) scale(1.14, .76)', opacity: 1, offset: .65 }, { transform: 'none' }], { duration: 800, delay: delay, fill: 'backwards', easing: 'ease-in' }); });
  }
  var said = false;
  H.play({
    mount: mount,
    questions: window.WHOS_HIDING_QUESTIONS,
    game: {
      id: 'whos-hiding', title: 'Who\'s Hiding', who: 'dollop', nextUrl: '/maths/harbour/',
      // One small, clear hide for each kind of turn: never nobody hiding.
      sample: function (q) {
        function h(whole, hidden, more) {
          var o = { kind: q.kind, whole: whole, seen: whole - hidden, hidden: hidden };
          for (var k in more) o[k] = more[k];
          return o;
        }
        if (q.kind === 'hide') return h(5, 2);
        if (q.kind === 'sum') return h(12, 2, { form: q.form });
        if (q.kind === 'facts') return h(7, 3, { form: q.form });
        if (q.kind === 'boats') return h(50, 20, { form: q.form, small: { whole: 5, seen: 3, hidden: 2 } });
        if (q.kind === 'nextten') return h(30, 3);
        return h(8, 3, { a: 3, b: 5, swap: false });
      },
      prompt: function () { var first = !said; said = true; return first ? ['lets-try', 'how-many-are-hiding'] : ['how-many-are-hiding']; },
      show: show,
      cover: function (el) {
        var t = tableau(el), sh = ship(7, 3);
        paint(sh.quilts, true);
        t.append(sh, dollop('point', 'wh-ashore'));
        setTimeout(function () { if (t.isConnected) paint(sh.quilts, false); }, 2000);
      },
      // The crew sail off; the next boat comes in and the blanket flops over it.
      between: function (el, stop, next) {
        var t = tableau(el), old = ship(10, null, HULLS[(next - 2) % HULLS.length], 'happy'), fresh = ship(6, 0, HULLS[(next - 1) % HULLS.length]);
        t.append(old, fresh, dollop('happy', 'wh-ashore'));
        move(old, [{ transform: 'none' }, { transform: 'translateX(130%)' }], { duration: 1400, delay: 200, easing: 'ease-in', fill: 'both' });
        move(fresh, [{ transform: 'translateX(-130%)' }, { transform: 'none' }], { duration: 1200, delay: 1400, easing: 'ease-out', fill: 'backwards' });
        flopIn(fresh.quilts, 2400);
        return 3500;
      },
      finish: function (el) {
        var t = tableau(el), sh = ship(10, null, HULLS[0], 'happy');
        t.append(sh, dollop('happy', 'wh-ashore'));
        var quilts = coverBoats([sh.boat], 0); paint(quilts, true);
        quilts.forEach(function (b) {
          var a = move(b, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-240%) rotate(-12deg)', opacity: 0 }], { duration: 900, delay: 900, fill: 'both', easing: 'ease-in' });
          if (!a) b.remove();
        });
      }
    }
  });
  document.addEventListener('harbour:surprise', function () { H.noise('splash'); });
})();
