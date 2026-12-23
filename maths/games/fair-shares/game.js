// Fair Shares: deal biscuits until everyone has the same. Stops 8, 18, 29. Snick the crab is host.
(function () {
  var H = window.HARBOUR, P = H.props, Q = window.FAIR_SHARES_QUESTIONS, mount = document.getElementById('game');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!/[?&]stop=/.test(location.search)) history.replaceState(null, '', location.search ? location.search + '&stop=8' : '?stop=8');

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function key(cls, label, html, onTap) {
    var b = make('button', 'hb-btn fs-key ' + cls, html);
    b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', onTap);
    return b;
  }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function fill(n, v) { var l = []; for (var i = 0; i < n; i++) l.push(v); return l; }
  function num(n) { return H.numberIds(n); }
  function words() { return [].concat.apply([], [].slice.call(arguments).map(function (a) { return typeof a === 'number' ? num(a) : a; })); }
  function bob(look) { return H.bob({ look: look }); }
  function biscuit() { return P.biscuit(); }
  var leftover = false, turns = 0;

  // A little plate with n biscuits on it.
  function plateArt(n) {
    var mini = '';
    for (var i = 0; i < n; i++) { var at = P.plate.at(i, n, 100); mini += '<b style="position:absolute;left:' + (at.x - at.d / 2) + '%;top:' + (at.y - at.d / 2) / .7 + '%;width:' + at.d + '%;height:' + at.d / .7 + '%">' + biscuit() + '</b>'; }
    return '<span class="fs-mp">' + P.plate({ w: 220 }) + mini + '</span>';
  }

  // ---------------------------------------------------------------- one question
  var CHOICES = {
    sign: [['×', 'times'], ['÷', 'shared-by'], ['=', 'equals']],
    compare: [['<', 'less-than'], ['=', 'equals'], ['>', 'greater-than']]
  };

  function show(el, q, ctx) {
    var root = make('div', 'fs'), card = make('div', 'fs-card'), main = make('div', 'fs-main'), ctl = make('div', 'fs-ctl');
    var snick = make('div', 'fs-snick'), shares = [], mended = null, serial = ++turns, view;
    function pose(p) { snick.innerHTML = H.who.snick({ pose: p }); }
    pose('idle');
    root.append(card, main, ctl, snick); el.append(root);
    if (ctx.scene) ctx.scene.still(true);
    var kind = /total|howmany|each/.test(q.kind) ? 'pad' : /sign|turn|sharing|parity/.test(q.kind) ? 'tiles' : 'deal';
    var stageEl = el.closest('.hb-stage'), spot = ctx.place, after = [];
    if (stageEl) stageEl.dataset.fs = kind;
    function set(e, x, y, w, h) { e.style.cssText += ';left:' + Math.round(x) + 'px;top:' + Math.round(y) + 'px;width:' + Math.round(w) + 'px;height:' + Math.round(h) + 'px'; }
    // Things to count go on the cloth, Snick on his own ground, keys and tin below or beside.
    function arrange() {
      var W = innerWidth, Ht = innerHeight, at = spot || H.place.layout('picnic', W, Ht);
      var S = px(at.surface), host = px(at.host), top = 74;
      root.classList.toggle('is-wide', W > Ht);
      var m, c, k;
      if (Ht >= W) {
        c = kind === 'pad' ? { x: 4, y: Ht - 212, w: W - 92, h: 206 } : null;
        if (!c) { var need = q.kind === 'parity' ? 80 : q.kind === 'groups' || q.kind === 'share' ? 76 : 70; c = { x: 4, y: Math.min(S.y + S.h + 4, Math.max(host.y - need + 24, S.y + S.h * .8)), w: W - 8, h: need }; }
        m = { x: S.x, y: S.y, w: S.w, h: Math.min(S.h, c.y - 4 - S.y) };
        if (q.kind === 'turn' || q.kind === 'sharing') { m.x = W * .05; m.w = W * .9; }   // two lots: use the whole cloth
        k = { x: 0, y: top, w: W, h: m.y - top - 4 };
        var sw = Math.min(host.w * 1.3, W / 2 - 62 - host.x);
        set(snick, host.x, host.y + host.h - sw * .72, sw, sw * .72);
        snick.style.display = kind === 'pad' ? 'none' : '';
      } else {
        var low = Ht < 500, cw = kind === 'pad' ? (low ? 278 : 136) : low && q.kind === 'share' ? 208 : 140;
        var y = low ? 96 : S.y, h = low ? Ht - 96 - 10 : S.h, x = low ? Math.max(8, S.x - 40) : S.x;
        var cx = Math.max(x + 200, Math.min(W - cw - 6, S.x + S.w + 6));
        m = { x: x, y: y, w: Math.min(S.x + S.w - x, cx - 8 - x), h: h };
        c = { x: cx, y: top, w: cw, h: Ht - top - (low ? 88 : 8) };
        k = { x: m.x, y: low ? 40 : top, w: m.w, h: m.y - (low ? 40 : top) - 4 };
        var hw = low ? Math.min(host.w, m.x - 6) : host.w * 1.1;
        set(snick, host.x, host.y + host.h - hw * .72, hw, hw * .72);
        snick.style.display = low && hw < 80 ? 'none' : '';
      }
      var bellTop = bell() && bell().getBoundingClientRect().height ? bell().getBoundingClientRect().top : Ht - 96;
      if (Ht >= W && kind !== 'pad' && c.y + c.h > bellTop - 2) { c.y = bellTop - 2 - c.h; m.h = Math.min(m.h, c.y - 4 - m.y); }
      if (Ht < W && Ht < 500) {                    // short and wide: everything starts under the top bar
        var bar = document.querySelector('.hb-bar'), under = (bar ? bar.getBoundingClientRect().bottom : 66) + 2;
        k.y = under; k.h = q.kind === 'sign' ? 62 : 52; m.y = under + k.h + 4; m.h = Ht - m.y - 6;
        c.y = under; c.h = bellTop - under - 2;
      }
      set(card, k.x, k.y, k.w, k.h); set(main, m.x, m.y, m.w, m.h); set(ctl, c.x, c.y, c.w, c.h);
      after.forEach(function (f) { f(); });
    }
    function px(p) { return { x: p.x * innerWidth / 100, y: p.y * innerHeight / 100, w: p.w * innerWidth / 100, h: p.h * innerHeight / 100 }; }
    function moved(e) { if (e.detail && e.detail.surface) spot = e.detail; arrange(); }
    function resized() { spot = null; arrange(); }
    document.addEventListener('harbour:place', moved); window.addEventListener('resize', resized);
    arrange();

    function changed() {
      ctx.changed();
      if (mended && Q.isRight(q, view.answer())) {
        var done = mended; mended = null; shares.forEach(function (s) { s.lock(true); }); pose('happy'); done();
      }
    }
    function engine(box, opt) { var s = H.share(box, opt); shares.push(s); return s; }
    function box(parent) { var b = make('div', 'fs-box'); parent.append(b); return b; }
    function order(html, label, say) {
      var b = make('button', 'fs-order', html); b.type = 'button'; b.setAttribute('aria-label', label);
      b.addEventListener('click', function () { H.say(say); ctx.changed(); });
      card.append(b); return b;
    }
    function alive() { return serial === turns; }
    // What every view shares.
    function finishView(v) {
      view = v;
      var right = v.right, slip = v.slip;
      v.right = function () {
        shares.forEach(function (s) { s.lock(true); });
        pose('happy');
        return right ? right() : wait(400);
      };
      v.slip = function (a) {
        shares.forEach(function (s) { s.lock(true); });
        pose('oops');
        return wait(700).then(function () { if (alive()) return slip(a); });
      };
      v.mend = function () {
        shares.forEach(function (s) { s.lock(false); });
        pose('point');
        if (v.again) v.again();
        return new Promise(function (ok) { mended = ok; });
      };
      var show = v.reveal;
      v.reveal = function () {
        shares.forEach(function (s) { s.lock(true); s.line(false); s.ghosts(null); s.compare(null); s.number([]); });
        pose('point');
        return wait(600).then(function () { if (alive()) return show(); }).then(function () { if (alive()) { pose('happy'); return wait(900); } });
      };
      v.destroy = function () { turns++; shares.forEach(function (s) { s.destroy(); }); document.removeEventListener('harbour:place', moved); window.removeEventListener('resize', resized); };
      return v;
    }
    // One step every so often; the whole lot takes at most 'within'.
    function steps(k, within, each) {
      var ms = Math.min(800, within / Math.max(1, k)), i = 0;
      return new Promise(function (done) {
        (function go() { if (!alive()) return; if (i >= k) return done(); each(i++); H.tick(); setTimeout(go, ms); })();
      });
    }
    function praise(more) { return words(turns % 2 ? 'yes' : 'brilliant', more === undefined ? [] : more); }

    // ---- dealing: share, double, groups, rows ----
    if (q.kind === 'share') {
      var two = q.plates === 2 && ctx.stop === 8;
      var s = engine(box(main), { places: q.plates, total: q.total, tin: ctl, per: q.total > 10 ? 'round' : 'one', onChange: function () { unpick(); cardsShow(); changed(); },
        sitter: function (i) { return two && i === 1 ? H.who.snick({ pose: 'idle' }) : bob(); } });
      var touched = false;
      s.tin.addEventListener('click', function () { touched = true; });
      var all = function (k) { return fill(q.plates, k); };
      // Emptying the tin is not enough: the child also says how many each got.
      var each = Math.floor(q.total / q.plates), card_ = null;
      var rank = Math.floor(Math.random() * Math.min(3, each + 1));   // smallest, middle or biggest, and never below nought
      var cards = make('div', 'fs-cards');
      [0, 1, 2].forEach(function (i) {
        var v = each + i - rank;
        var b = key('fs-num', v + ' each', String(v), function () {
          if (s.left() >= q.plates) return;
          card_ = v; [].forEach.call(cards.children, function (o) { o.classList.toggle('is-on', o === b); });
          H.say(num(v)); changed();
        });
        b.dataset.v = v; cards.append(b);
      });
      ctl.append(cards);
      order('<span>How many each?</span>', 'How many each?', 'how-many');
      var ordered = card.lastChild;
      var unpick = function () { card_ = null; [].forEach.call(cards.children, function (o) { o.classList.remove('is-on'); }); };
      // The numbers come once there is not enough left for another one each.
      var cardsShow = function () {
        var done = s.left() < q.plates;
        cards.style.display = done ? '' : 'none'; s.tin.style.display = s.left() ? '' : 'none'; card.style.visibility = done ? '' : 'hidden';
      };
      var pickCard = function (v) { [].filter.call(cards.children, function (b) { return +b.dataset.v === v; })[0].click(); };
      var wrongCard = function () { return +[].filter.call(cards.children, function (b) { return +b.dataset.v !== each; })[0].dataset.v; };
      cardsShow();
      return finishView({
        answer: function () {
          var c = s.counts();
          if (s.left() < q.plates) {
            if (card_ === null) return null;
            var level = c.every(function (v) { return v === c[0]; });
            return { plates: level && card_ !== c[0] ? all(card_) : c, left: s.left() };
          }
          if (!touched && s.left() === q.total) return null;
          return { plates: c, left: s.left() };
        },
        again: unpick,
        right: function () {
          var over = s.left();
          if (over) { leftover = true; s.tin.classList.add('is-extra'); }
          H.say(over === 1 ? praise('one-left-over') : praise(s.counts()[0]));
          return wait(over ? 1400 : 600);
        },
        slip: function () {
          var c = s.counts(), level = c.every(function (v) { return v === c[0]; });
          if (level && s.left() < q.plates && card_ !== c[0]) {                               // that card's biscuits, laid beside one real share
            s.set([c[0], card_]); s.line(true); H.say(num(card_));
            return wait(2800).then(function () { if (alive()) { s.line(false); s.set(c); } });
          }
          s.line(true); H.say('is-it-fair');
          return wait(2600).then(function () { if (alive()) s.line(false); });
        },
        help: function () { s.ghosts(all(Math.floor(q.total / q.plates))); },
        reveal: function () {
          var k = Math.floor(q.total / q.plates);
          s.set(all(0)); cardsShow();
          return steps(k, 8000, function (i) { s.set(all(i + 1)); H.noise('bob'); }).then(function () {
            cardsShow();
            [].forEach.call(cards.children, function (o) { o.classList.toggle('is-on', +o.dataset.v === k); });
            if (s.left()) s.tin.classList.add('is-extra');
            H.say(s.left() === 1 ? 'one-left-over' : num(k));
            return wait(1500);
          });
        },
        // Never points at a wrong number or at one biscuit too many.
        ghost: function () {
          var c = s.counts(), most = Math.max.apply(null, c), level = c.every(function (v) { return v === c[0]; });
          var to = s.left() >= q.plates ? (most > each ? [s.places[c.indexOf(most)]] : [s.tin])
            : !level ? [s.places[c.indexOf(most)]]
            : card_ !== null && !mended ? [bell()] : [].slice.call(cards.children).concat(ordered);
          hovering(to.length > 1);
          return to;
        },
        key: dealKeys(s),
        test: {
          deal: function () { empty(s); var k = Math.floor(q.total / q.plates) * q.plates; while (q.total - s.left() < k) s.tin.click(); },
          right: function () { this.deal(); pickCard(each); },
          wrong: function () {
            this.deal();
            pickCard(wrongCard());
          },
          mend: function () { this.right(); changed(); }
        }
      });
    }
    function empty(s) { s.counts().forEach(function (c, i) { while (s.counts()[i] && s.places[i]) { var before = s.counts()[i]; s.places[i].click(); if (s.counts()[i] === before) break; } }); }
    function bell() { return document.querySelector('.hb-bell'); }
    // Where the hand only passes over the choices, it does not tap.
    function hovering(on) { document.documentElement.classList.toggle('fs-hover', on); }
    function dealKeys(s) {
      return function (e) {
        var i = +e.key - 1;
        if (i >= 0 && i < s.counts().length) s.put(i, 1);
        else if (e.key === '+') s.deal();
        else if (e.key === 'Backspace' || e.key === '-') { var c = s.counts(); s.back(c.lastIndexOf(Math.max.apply(null, c)), 1); }
        else return;
        e.preventDefault();
      };
    }

    if (q.kind === 'double') {
      order('<span>Double</span><span>' + q.n + '</span>', 'Double ' + q.n, words('double', q.n));
      var d = engine(box(main), { places: 2, total: q.n + 10, tin: ctl, fixed: [0], counts: [q.n, 0], onChange: changed, sitter: function (i) { return i ? bob() : H.who.snick({ pose: 'idle' }); } });
      // The tin holds plenty, so what is left in it gives nothing away.
      return finishView({
        answer: function () { var c = d.counts(); return c[1] ? c[0] + c[1] : null; },
        right: function () { H.say(words('double', q.n, 2 * q.n)); return wait(1600); },
        slip: function () { d.line(true); H.say('make-them-the-same'); return wait(2600).then(function () { if (alive()) d.line(false); }); },
        help: function () { d.ghosts([q.n, q.n]); },
        reveal: function () {
          d.set([q.n, 0]);
          return steps(q.n, 6000, function (i) { d.set([q.n, i + 1]); H.noise('bob'); }).then(function () { H.say(words('double', q.n, 2 * q.n)); return wait(2000); });
        },
        ghost: function () {
          var have = d.counts()[1];
          return !have ? [d.tin] : have === q.n ? [bell()] : have > q.n ? [d.places[1]] : [card.firstChild];
        },
        key: dealKeys(d),
        test: {
          right: function () { empty(d); for (var i = 0; i < q.n; i++) d.tin.click(); },
          wrong: function () { this.right(); d.tin.click(); },
          mend: function () { this.right(); }
        }
      });
    }

    if (q.kind === 'groups') {
      order('<svg viewBox="0 0 220 154" width="64" height="45">' + P.plate({ w: 220 }) + '</svg><span>' + q.size + '</span>', 'Groups of ' + q.size, words('groups-of', q.size));
      var g = engine(box(main), { places: 1, total: q.total, tin: ctl, onChange: function () { redraw(); changed(); } });
      // Tapping the first plate takes one back (and the copies with it); tapping a copy sends the whole plate back.
      g.tapPlace = function (i) {
        if (i) return g.remove(i);
        while (g.counts().length > 1) g.remove(g.counts().length - 1);
        g.back(0, 1);
      };
      var copy = key('fs-copy', 'Another plate the same', '', function () {
        var c = g.counts()[0];
        if (c && g.left() >= c && g.counts().length < 12) g.add(c);
      });
      ctl.append(copy);
      var redraw = function () {
        var c = g.counts()[0];
        copy.disabled = !c || g.left() < c;
        copy.innerHTML = plateArt(c) + '<em style="font-style:normal;font-size:1.1rem;line-height:1">+1</em>';
      };
      redraw();
      var build = function (size) {
        while (g.counts().length > 1) g.places[g.counts().length - 1].click();
        while (g.counts()[0]) g.places[0].click();
        for (var i = 0; i < size; i++) g.tin.click();
        while (!copy.disabled && g.counts().length < 12) copy.click();
      };
      return finishView({
        answer: function () { var c = g.counts().filter(Boolean); return c.length ? (g.left() ? c.concat(0) : c) : null; },
        right: function () { H.say(praise(words('groups-of', q.size))); return wait(1200); },
        slip: function () {
          var c = g.counts(), odd = c.filter(function (v) { return v !== q.size; })[0];
          H.say(words('groups-of', q.size));
          if (odd === undefined) { g.line(true); return wait(2800).then(function () { if (alive()) g.line(false); }); }   // some still in the tin
          g.set([odd, q.size]); g.line(true, ['', '<span class="fs-asked">' + q.size + '</span>']);
          return wait(3600).then(function () { if (alive()) { g.line(false); g.set(c); } });
        },
        reveal: function () {
          var k = q.total / q.size;
          g.set([0]); redraw();
          return steps(q.size, 4000, function (i) { g.set([i + 1]); H.noise('bob'); }).then(function () {
            return steps(k - 1, 5000, function (i) { g.set(fill(i + 2, q.size)); H.noise('bob'); });
          }).then(function () { redraw(); H.say(words('groups-of', q.size)); return wait(1500); });
        },
        help: function () { g.ghosts(fill(12, q.size)); },
        ghost: function () {
          var c = g.counts()[0];
          if (!c) return [g.tin];
          if (c !== q.size) return [c > q.size ? g.places[0] : card.firstChild];
          return Q.isRight(q, view.answer()) ? [bell()] : [copy];
        },
        key: function (e) {
          if (e.key === '+') g.put(0, 1); else if (e.key === 'c') copy.click(); else if (e.key === 'Backspace' || e.key === '-') g.tapPlace(g.counts().length - 1); else return;
          e.preventDefault();
        },
        test: { right: function () { build(q.size); }, wrong: function () { build(q.size > 2 || q.size === q.total ? q.size - 1 : q.size + 1); }, mend: function () { build(q.size); } }
      });
    }

    if (q.kind === 'rows') {
      var mini = ''; for (var m = 0; m < q.cols; m++) mini += biscuit();
      var lines = ''; for (var l = 0; l < q.rows; l++) lines += '<rect x="2" y="' + (l * 9 + 2) + '" width="32" height="6" rx="3" fill="#7db4ea" stroke="#2b2250" stroke-width="1.5"/>';
      order('<span>' + q.rows + '</span><svg width="36" height="' + (q.rows * 9 + 2) + '" viewBox="0 0 36 ' + (q.rows * 9 + 2) + '">' + lines + '</svg><span class="fs-mini">' + mini + '</span>',
        q.rows + ' rows of ' + q.cols, words(q.rows, 'groups-of', q.cols));
      var t = engine(box(main), { style: 'row', places: 5, holes: 5, tap: 'fill', onChange: changed });
      var hole = function (r, c) { return t.places[r].querySelectorAll('.sh-hole')[c]; };
      // Empty rows in between are closed up, so nothing empty is ever counted.
      var close = function () { var c = t.counts().filter(Boolean); while (c.length < 5) c.push(0); t.set(c); };
      var lay = function (rows, cols) {
        for (var r = 0; r < 5; r++) if (t.counts()[r]) hole(r, 0).click();
        for (r = 0; r < rows; r++) hole(r, cols - 1).click();
      };
      return finishView({
        answer: function () { var c = t.counts().filter(Boolean); return c.length ? c : null; },
        right: function () { close(); return t.count('total', H.sayNumber).then(function () { return wait(500); }); },
        slip: function () {
          close(); t.compare(fill(q.rows, q.cols)); H.say(words(q.rows, 'groups-of', q.cols));
          return wait(1800).then(function () { if (alive()) return t.count('rows', H.sayNumber); }).then(function () { return wait(1500); })
            .then(function () { if (alive()) t.compare(null); });
        },
        reveal: function () {
          var want = fill(q.rows, q.cols);
          var sofar = function (k) { return [0, 1, 2, 3, 4].map(function (i) { return i < k ? q.cols : 0; }); };
          t.set(sofar(0));
          return steps(q.rows, 4000, function (i) { t.set(sofar(i + 1)); H.noise('bob'); }).then(function () { H.say(words(want.length, 'groups-of', q.cols)); return wait(1800); })
            .then(function () { if (alive()) return t.count('total', H.sayNumber, 4000); });
        },
        help: function () { t.ghosts(fill(q.rows, q.cols)); },
        ghost: function () {
          if (!t.counts().some(Boolean)) return [hole(0, 0)];
          return view.answer() && Q.isRight(q, view.answer()) ? [bell()] : [card.firstChild];
        },
        key: function (e) { var r = +e.key - 1; if (r >= 0 && r < 5) { t.put(r, 1); e.preventDefault(); } else if (e.key === 'Backspace') { var c = t.counts(); for (var i = 4; i >= 0; i--) if (c[i]) { t.back(i, 1); break; } e.preventDefault(); } },
        test: { right: function () { lay(q.rows, q.cols); }, wrong: function () { if (q.rows < 5) lay(q.rows + 1, q.cols); else lay(q.rows - 1 || 1, q.cols); }, mend: function () { lay(q.rows, q.cols); } }
      });
    }

    // ---- stop 29: written sums, beside the biscuits ----
    if (q.kind === 'total' || q.kind === 'howmany' || q.kind === 'each') {
      var want = Q.answer(q), typed = '', slot = '<span class="fs-slot"></span>';
      var sum = make('div', 'fs-sum fs-card-sum', q.kind === 'total' ? q.groups + ' × ' + q.size + ' = ' + slot
        : q.total + ' ÷ ' + (q.kind === 'howmany' ? q.size : q.groups) + ' = ' + slot);
      card.append(sum);
      var rows = q.kind === 'each' ? q.groups : want, cols = q.kind === 'each' ? want : q.size;
      if (q.kind === 'total') rows = q.groups;
      var tr = engine(box(main), q.kind === 'total' ? { style: 'row', places: rows, holes: cols, tap: 'none', drag: false, counts: fill(rows, cols) }
        : q.kind === 'howmany' ? { style: 'row', places: rows, holes: cols, grow: true, per: 'full', total: q.total, tin: ctl, onChange: changed }
        : { style: 'row', places: rows, holes: 12, per: 'round', total: q.total, tin: ctl, sitter: function () { return bob(); }, onChange: changed });
      if (q.kind === 'howmany') tr.tapPlace = function () { var i = tr.counts().filter(Boolean).length - 1; if (i >= 0) tr.back(i, q.size); };   // any row: the last one goes back
      if (q.kind === 'each') tr.tapPlace = function () { if (tr.counts()[0]) { tr.set(tr.counts().map(function (c) { return Math.max(0, c - 1); })); changed(); } };
      var pad = make('div', 'fs-pad'), slotEl = sum.querySelector('.fs-slot');
      var type = function (k) {
        if (k === 'del') typed = typed.slice(0, -1); else if (typed.length < 3) typed += k; else typed = String(k);
        slotEl.textContent = typed; H.tick(); changed();
      };
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].forEach(function (k) { pad.append(key('', k, k, function () { type(k); })); });
      pad.append(key('fs-wide', 'Rub out', '&#9003;', function () { type('del'); }));
      ctl.append(pad);
      var say = q.kind === 'total' ? words(q.groups, 'groups-of', q.size) : q.kind === 'howmany' ? words('how-many', 'groups-of', q.size) : words(q.total, 'shared-by', q.groups);
      sum.addEventListener('click', function () { H.say(say); });
      var whole = function () { tr.set(q.kind === 'each' ? fill(rows, want) : fill(rows, cols)); };
      var enter = function (n) { while (typed) pad.lastChild.click(); String(n).split('').forEach(function (c) { pad.children[c === '0' ? 9 : c - 1].click(); }); };
      return finishView({
        answer: function () { return typed ? +typed : null; },
        right: function () { if (q.kind !== 'total') whole(); H.say(praise(want)); return wait(1200); },
        slip: function () {
          whole();
          return tr.count(q.kind === 'total' ? 'total' : q.kind === 'howmany' ? 'rows' : 'along', H.sayNumber).then(function () { return wait(900); });
        },
        again: function () { typed = ''; slotEl.textContent = ''; },
        reveal: function () {
          typed = ''; slotEl.textContent = '';
          var answered = function () { slotEl.textContent = want; H.say(num(want)); return wait(1500); };
          if (q.kind === 'total') return tr.count('total', H.sayNumber, 8000).then(answered);
          var none = fill(rows, 0);
          tr.set(none);
          var lay = q.kind === 'howmany'
            ? steps(rows, 4500, function (i) { tr.set(none.map(function (_, r) { return r <= i ? cols : 0; })); H.noise('bob'); })
            : steps(want, 4500, function (i) { tr.set(fill(rows, i + 1)); H.noise('bob'); });
          return lay.then(function () { if (alive()) return tr.count(q.kind === 'howmany' ? 'rows' : 'along', H.sayNumber, 4500); }).then(answered);
        },
        help: function () {
          if (q.kind !== 'total') return whole();
          var list = [], run = 0; for (var i = 0; i < rows - 1; i++) list.push(run += cols); tr.number(list);
        },
        ghost: function () { if (tr.tin && tr.left() && !mended) return [tr.tin]; return typed ? [bell()] : [slotEl]; },
        key: function (e) { if (/^[0-9]$/.test(e.key)) type(e.key); else if (e.key === 'Backspace') type('del'); else return; e.preventDefault(); },
        test: {
          right: function () { if (tr.tin) while (tr.left()) tr.tin.click(); enter(want); },
          wrong: function () { enter(want + 1); },
          mend: function () { enter(want); }
        }
      });
    }

    // ---- choosing a sign, a comparison, odd or even ----
    var picked = [], tiles = make('div', 'fs-tiles'), slots = [];
    function choose(list, many) {
      list.forEach(function (c) {
        var b = key(c[2] || '', c[1].replace(/-/g, ' '), c[3] || c[0], function () {
          if (many > 1) { var at = picked[0] === undefined ? 0 : picked[1] === undefined ? 1 : 0; if (at === 0 && picked[1] !== undefined && picked[0] !== undefined) picked = []; picked[at] = c[0]; }
          else picked[0] = c[0];
          H.say(c[1]); paint(); changed();
        });
        b.dataset.v = c[0]; tiles.append(b);
      });
      ctl.append(tiles);
    }
    function paint() {
      slots.forEach(function (s, i) { s.textContent = picked[i] || ''; });
      if (q.kind !== 'sign') [].forEach.call(tiles.children, function (b) { b.classList.toggle('is-on', b.dataset.v === picked[0]); });
    }
    function press(v) { [].filter.call(tiles.children, function (b) { return b.dataset.v === v; })[0].click(); }
    function clearPicked() { picked = []; paint(); }
    function choiceView(extra) {
      var many = q.kind === 'sign' ? 2 : 1, want = Q.answer(q), list = [].concat(want);
      var v = {
        answer: function () {
          if (many === 2) return picked[0] && picked[1] ? picked.slice(0, 2) : null;
          return picked[0] || null;
        },
        again: clearPicked,
        ghost: function () { return picked.filter(Boolean).length === many ? [bell()] : [slots[0] || main]; },
        key: function (e) {
          var k = { '*': '×', x: '×', '/': '÷', '=': '=', '<': '<', '>': '>', o: 'odd', e: 'even' }[e.key];
          if (k && tiles.querySelector('[data-v="' + k + '"]')) press(k); else if (e.key === 'Backspace') clearPicked(); else return;
          e.preventDefault();
        },
        test: {
          right: function () { clearPicked(); list.forEach(press); },
          wrong: function () { clearPicked(); if (many === 2) { press('='); press('='); } else press(Q.slip(q)); },
          mend: function () { this.right(); }
        }
      };
      Object.keys(extra).forEach(function (k) { v[k] = extra[k]; });
      return finishView(v);
    }
    function trayIn(parent, rows, cols) { return engine(parent, { style: 'row', places: rows, holes: cols, tap: 'none', drag: false, counts: fill(rows, cols) }); }

    if (q.kind === 'sign') {
      var n = q.numbers, big = n[0] * n[1] === n[2] ? [n[0], n[1]] : [n[2], n[1]];
      var line = make('div', 'fs-sum', n[0] + ' <button type="button" class="fs-slot" aria-label="First sign"></button> ' + n[1] + ' <button type="button" class="fs-slot" aria-label="Second sign"></button> ' + n[2]);
      card.append(line);
      slots = [].slice.call(line.querySelectorAll('.fs-slot'));
      slots.forEach(function (s, i) { s.addEventListener('click', function () { picked[i] = undefined; paint(); ctx.changed(); }); });
      // times: groups × size. shared: total ÷ size = groups.
      var st = trayIn(box(main), n[0] * n[1] === n[2] ? big[0] : n[2], big[1]);
      choose(CHOICES.sign, 2);
      return choiceView({
        right: function () { H.say(praise()); return wait(1100); },
        slip: function () { return st.count('total', H.sayNumber).then(function () { return wait(700); }); },
        help: function () { var list = [], run = 0; st.counts().forEach(function (c) { list.push(run += c); }); st.number(list); },
        reveal: function () {
          var signs = Q.answer(q);
          clearPicked();
          return st.count('total', H.sayNumber, 8000).then(function () {
            return steps(2, 1600, function (i) { picked[i] = signs[i]; paint(); });
          }).then(function () { return wait(1500); });
        }
      });
    }

    if (q.kind === 'turn' || q.kind === 'sharing') {
      var both = make('div', 'fs-two'), mid = make('span', 'fs-slot'), sides = [make('div', 'fs-side'), make('div', 'fs-side')];
      both.append(sides[0], mid, sides[1]); main.append(both); slots = [mid];
      var pairs = q.kind === 'turn' ? [[q.a, q.b], [q.c, q.d]] : [[q.a, q.b], [q.b, q.a]];
      var sums = make('div', 'fs-sums'); card.append(sums);
      var made = sides.map(function (side, i) {
        var p = pairs[i], head = make('div', 'fs-head');
        head.append(make('div', 'fs-sum', p[0] + (q.kind === 'turn' ? ' × ' : ' ÷ ') + p[1])); sums.append(head);
        var b = box(side);
        if (q.kind === 'turn') {
          var tray = trayIn(b, p[0], p[1]);
          var spin = key('fs-turn', 'Turn this tray', '&#8635;', function () {
            if (spin.disabled) return; spin.disabled = true; H.say('turn');
            tray.turn().then(function () {
              spin.disabled = false; if (!alive()) return;
              pairs[i] = [tray.counts().length, tray.holes()]; shapes[i] = [pairs[i][1] + 1, pairs[i][0]];
              head.querySelector('.fs-sum').textContent = pairs[i][0] + ' × ' + pairs[i][1];
              after.forEach(function (f) { f(); }); ctx.changed();
            });
          });
          head.append(spin);
          return { tray: tray, spin: spin };
        }
        if (p[0] >= p[1]) return { tray: engine(b, { style: 'row', places: p[1], holes: p[0] / p[1], tap: 'none', drag: false, counts: fill(p[1], p[0] / p[1]), sitter: function () { return bob(); } }) };
        return { crowd: crowd(b, p[1], p[0]) };
      });
      // Side by side, or one above the other: whichever makes the things to count bigger.
      var shapes = pairs.map(function (p) {
        if (q.kind === 'turn') return [p[1] + 1, p[0]];
        return p[0] >= p[1] ? [p[0] / p[1] + 2, p[1]] : [10, Math.ceil(p[1] / 10)];
      });
      after.push(function () {
        var w = main.clientWidth, h = main.clientHeight;
        var cell = function (bw, bh) { return Math.min.apply(null, shapes.map(function (g) { return Math.min(bw / g[0], bh / g[1]); })); };
        var stacked = cell(w, (h - 60) / 2) > cell((w - 56) / 2, h) * 1.15;
        both.classList.toggle('is-stacked', stacked); sums.classList.toggle('is-stacked', stacked);
        if (q.kind === 'turn') match();
      });
      // Both trays with biscuits of one size, or the comparison would mislead.
      var match = function () {
        var u = Math.min.apply(null, made.map(function (m) { return m.tray.roomFor(); }));
        made.forEach(function (m) { m.tray.scale(u); });
      };
      after[after.length - 1]();
      choose(CHOICES.compare, 1);
      var tell = function () {
        var v = Q.answer(q);
        picked = [v]; paint();
        H.say(v === '<' ? 'less-than' : v === '>' ? 'greater-than' : 'equals');
        return wait(1500);
      };
      // Count one side, then the other.
      var countBoth = function (within) {
        return made.reduce(function (before, m, i) {
          return before.then(function () {
            if (!alive()) return;
            if (m.crowd) { H.say(words(pairs[i][0], 'shared-by', pairs[i][1])); return wait(2200); }
            return m.tray.count(q.kind === 'turn' ? 'total' : 'along', H.sayNumber, within).then(function () { return wait(400); });
          });
        }, Promise.resolve());
      };
      return choiceView({
        reveal: function () { clearPicked(); return countBoth(4000).then(tell); },
        right: function () { H.say(praise()); return wait(1100); },
        slip: function () {
          H.say('count-them');
          return wait(900).then(function () {
            return made.reduce(function (before, m, i) {
              return before.then(function () {
                if (!alive()) return;
                if (m.crowd) { H.say(words(pairs[i][0], 'shared-by', pairs[i][1])); return wait(2200); }
                return m.tray.count(q.kind === 'turn' ? 'total' : 'along', H.sayNumber).then(function () { return wait(500); });
              });
            }, Promise.resolve());
          });
        },
        help: function () {
          made.forEach(function (m, i) {
            if (q.kind !== 'turn') return;
            var list = [], run = 0; m.tray.counts().forEach(function (c) { list.push(run += c); }); m.tray.number(list);
          });
        }
      });
    }

    // parity: the Bobs in tens (already pairs), then the ones.
    card.append(make('div', 'fs-sum', String(q.n)));
    var bobs = make('div', 'fs-bobs'), ups = [];
    for (var left = q.n; left > 0; left -= 10) {
      var ten = make('div', 'fs-ten');
      for (var c = 0; c < Math.min(10, left); c += 2) {
        var up = make('span', 'fs-two-up', '<i>' + bob() + '</i>' + (c + 1 < Math.min(10, left) ? '<i>' + bob() + '</i>' : ''));
        ups.push(up); ten.append(up);
      }
      bobs.append(ten);
    }
    main.append(bobs);
    function size() {
      if (!main.clientWidth) return;
      var blocks = bobs.children.length, c = 56;
      for (; c > 8; c--) {
        var wide = Math.min(blocks, Math.max(1, Math.floor((main.clientWidth + 8) / (5 * (c + 6) + 18))));
        var high = Math.ceil(blocks / wide) * (c * 2.14 + 24);
        if (5 * (c + 6) + 10 <= main.clientWidth && high <= main.clientHeight) break;
      }
      bobs.style.setProperty('--c', c + 'px');
    }
    var watch = new ResizeObserver(size); watch.observe(main); size();
    function mini(n) {
      var pairUp = '<span>' + bob('happy') + bob('happy') + '</span>';
      return '<span>' + (n ? bob('happy') + bob('happy') + '<i></i>' + bob('worried') : pairUp) + '</span>' + (n ? 'Odd' : 'Even');
    }
    choose([['odd', 'odd', 'fs-pair', mini(1)], ['even', 'even', 'fs-pair', mini(0)]], 1);
    function pairUp() {
      var ms = Math.min(220, 3000 / ups.length);
      ups.forEach(function (u) { u.classList.remove('is-paired', 'is-lone', 'is-walking'); });
      return ups.reduce(function (p, u) {
        return p.then(function () {
          if (!alive()) return;
          var lone = u.children.length < 2;
          u.classList.add('is-walking'); H.tick();
          setTimeout(function () { u.classList.add(lone ? 'is-lone' : 'is-paired'); }, 420);
          return wait(ms);
        });
      }, Promise.resolve()).then(function () { return wait(500); }).then(function () { if (alive()) H.say(q.n % 2 ? 'odd' : 'even'); return wait(1300); });
    }
    var v = choiceView({ right: pairUp, slip: pairUp, help: function () { pairUp(); }, reveal: function () {
      clearPicked();
      return pairUp().then(function () { if (alive()) { picked = [Q.answer(q)]; paint(); return wait(1200); } });
    } });
    var gone = v.destroy;
    v.destroy = function () { watch.disconnect(); gone(); };
    return v;
  }

  // More people than biscuits: a crowd of Bobs, and only some get one.
  function crowd(el, people, things) {
    var c = make('div', 'fs-crowd');
    for (var i = 0; i < people; i++) c.append(make('span', '', bob(i < things ? 'happy' : 'worried') + (i < things ? '<b>' + biscuit() + '</b>' : '')));
    el.append(c);
    function size() {
      var W = el.clientWidth, Ht = el.clientHeight; if (!W) return;
      var across = Math.min(10, people), s = Math.floor(Math.min(56, W / across, Ht / Math.ceil(people / 10)));
      c.style.setProperty('--c', s + 'px'); c.style.width = across * s + 'px';
    }
    new ResizeObserver(size).observe(el); size();
    return c;
  }

  // ---------------------------------------------------------------- pictures
  function tale(el) {
    var t = make('div', 'fs-tale'); el.append(t);
    // play.js puts the plain harbour behind "between" and "finish": lay the picnic there too.
    var over = el.parentElement;
    if (over && over.classList.contains('hb-over') && !over.querySelector('.hb-place-picnic')) {
      var old = over.querySelector('.hb-scene'); if (old) old.remove();
      H.place(over, 'picnic');
    }
    return t;
  }
  function host(pose) { return make('div', 'fs-host', H.who.snick({ pose: pose })); }
  function guest(look) { return make('div', 'fs-guest', bob(look)); }
  function dish(n) {
    var d = make('div', 'fs-dish', P.plate({ w: 220 }));
    for (var i = 0; i < n; i++) {
      var at = P.plate.at(i, n, 100), b = make('span', 'fs-bit', biscuit());
      b.style.cssText = 'left:' + (at.x - at.d / 2) + '%;top:' + (at.y - at.d / 2) / .7 + '%;width:' + at.d + '%;height:' + at.d / .7 + '%';
      d.append(b);
    }
    return d;
  }
  // Everything on the cloth: two plates, with Snick and a Bob sitting behind their own.
  function scene(el, his, theirs, pose, look) {
    var t = tale(el), a = dish(his), b = dish(theirs), s = host(pose), g = guest(look), tin = null;
    t.append(s, g, a, b);
    function arrange(e) {
      if (!t.isConnected && e) return document.removeEventListener('harbour:place', arrange);
      var W = innerWidth, Ht = innerHeight, at = e && e.detail && e.detail.surface ? e.detail : H.place.layout('picnic', W, Ht), S = at.surface;
      var x = S.x * W / 100, y = S.y * Ht / 100, w = S.w * W / 100, h = S.h * Ht / 100;
      var d = Math.min(w * .47, h * .7, 320), foot = y + h * .94, ph = d * .7;
      function put(n, cx, bottom, wide, high) { n.style.cssText += ';left:' + (cx - wide / 2) + 'px;top:' + (bottom - high) + 'px;width:' + wide + 'px;height:' + high + 'px'; }
      put(a, x + w * .26, foot, d, ph); put(b, x + w * .74, foot, d, ph);
      put(s, x + w * .26, foot - ph * .72, d * .92, d * .66); put(g, x + w * .74, foot - ph * .72, d * .5, d * .53);
      if (t.tin) put(t.tin, x + w / 2, foot, d * 1.3, d * .91);
      if (t.feed) put(t.feed, x + w / 2, foot - ph * .72 - d * .66 - 4, 84, 84);
    }
    t.arrange = arrange; document.addEventListener('harbour:place', arrange); arrange();
    return { t: t, his: a, bobs: b, snick: s, bob: g };
  }
  function dealt(x, i, from) {
    var el = x.children[i + 1];
    move(el, [{ transform: 'translate(' + from + ',-260%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 450, delay: 500 + i * 600, fill: 'backwards' });
  }
  var story = [
    { noise: 'snick', ms: 4800, draw: function (el) {
      var s = scene(el, 6, 3, 'happy', 'ahead');
      for (var i = 0; i < 6; i++) dealt(s.his, i, '120%');
      for (i = 0; i < 3; i++) dealt(s.bobs, i, '-200%');
      move(s.snick, [{ transform: 'translateX(0)' }, { transform: 'translateX(20%)' }, { transform: 'translateX(0)' }], { duration: 900, iterations: 4 });
    } },
    { noise: 'bob', ms: 4200, draw: function (el) {
      var s = scene(el, 6, 1, 'idle', 'worried');
      move(s.bob, [{ transform: 'none' }, { transform: 'scale(1.3)' }], { duration: 600, delay: 700, fill: 'forwards' });
    } },
    { ms: 5000, draw: function (el) {
      var s = scene(el, 0, 0, 'oops', 'happy');
      // Back into the middle: everything goes again, this time one each.
      var tin = make('div', 'fs-dish', P.plate({ w: 220 }));
      s.his.remove(); s.bobs.remove(); s.t.tin = tin;
      for (var i = 0; i < 8; i++) {
        var b = make('span', 'fs-bit', biscuit());
        b.style.cssText = 'left:' + (22 + (i % 4) * 14) + '%;top:' + (24 + (i / 4 | 0) * 22) + '%;width:14%;height:20%';
        tin.append(b);
        move(b, [{ transform: 'translateX(-260%)' }, { transform: 'none' }], { duration: 900, delay: 900 + i * 120, fill: 'backwards', easing: 'ease-in-out' });
      }
      s.t.append(tin); s.t.arrange();
      move(s.snick, [{ transform: 'none' }, { transform: 'translateX(12%)' }, { transform: 'none' }], { duration: 1800, delay: 800 });
      setTimeout(function () { if (s.t.isConnected) H.noise('snick'); }, 1000);
    } }
  ];

  function burp() {
    var ac = H.audio(); if (!ac || H.muted()) return;
    var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = 'square'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(85, t + .18);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
    o.connect(g); g.connect(H.audioOut()); o.start(t); o.stop(t + .25);
  }
  // The one left over: tap it, and Snick has it.
  function feed(t, snick) {
    if (!leftover) return;
    var b = make('button', 'fs-feed', biscuit()); b.type = 'button'; b.setAttribute('aria-label', 'Give Snick the last biscuit');
    var given = false;
    b.addEventListener('click', function () {
      if (given) return; given = true; leftover = false;
      var a = b.getBoundingClientRect(), to = snick.getBoundingClientRect();
      move(b, [{ transform: 'none' }, { transform: 'translate(' + (to.left + to.width / 2 - a.left - a.width / 2) + 'px,' + (to.top + to.height / 2 - a.top - a.height / 2) + 'px) scale(.3)' }], { duration: 600, fill: 'forwards' });
      setTimeout(function () {
        b.hidden = true; snick.innerHTML = H.who.snick({ pose: 'happy' }); burp();
        move(snick, [{ transform: 'none' }, { transform: 'translateX(-8%)' }, { transform: 'translateX(8%)' }, { transform: 'none' }], { duration: 500 });
      }, 620);
    });
    t.append(b); t.feed = b; t.arrange();
  }

  function prompt(q) {
    switch (q.kind) {
      case 'share': return words(q.total, 'shared-by', q.plates);
      case 'double': return words('double', q.n);
      case 'groups': return words('groups-of', q.size);
      case 'rows': return words(q.rows, 'groups-of', q.cols);
      case 'total': return words(q.groups, 'groups-of', q.size);
      case 'howmany': return words('how-many', 'groups-of', q.size);
      case 'each': return words(q.total, 'shared-by', q.groups);
      case 'sign': return ['where-does-it-go'];
      case 'turn': case 'sharing': return ['which-has-more'];
      case 'parity': return words(q.n);
    }
  }
  var tried = '';

  H.play({
    mount: mount,
    questions: Q,
    game: {
      id: 'fair-shares', title: 'Fair Shares', who: 'snick', nextUrl: '/maths/harbour/', place: 'picnic',
      story: story,
      prompt: function (q) { var first = tried !== q.kind; tried = q.kind; return (first ? ['lets-try'] : []).concat(prompt(q)); },
      show: show,
      cover: function (el) { scene(el, 3, 3, 'happy', 'happy'); },
      between: function (el) {
        var s = scene(el, 4, 4, 'happy', 'happy');
        var had = leftover; feed(s.t, s.snick);
        move(s.snick, [{ transform: 'translateX(-20%)' }, { transform: 'translateX(20%)' }, { transform: 'translateX(0)' }], { duration: 1500 });
        return had ? 4500 : 2600;
      },
      finish: function (el) { var s = scene(el, 5, 5, 'happy', 'happy'); feed(s.t, s.snick); }
    }
  });
})();
