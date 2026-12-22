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
    var b = make('button', 'fs-key ' + cls, html);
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

  // ---------------------------------------------------------------- one question
  var CHOICES = {
    sign: [['×', 'times'], ['÷', 'shared-by'], ['=', 'equals']],
    compare: [['<', 'less-than'], ['=', 'equals'], ['>', 'greater-than']]
  };

  function show(el, q, ctx) {
    var root = make('div', 'fs'), card = make('div', 'fs-card'), main = make('div', 'fs-main'), ctl = make('div', 'fs-ctl');
    var snick = make('div', 'fs-snick'), shares = [], mended = null, serial = ++turns, view;
    function pose(p) { snick.innerHTML = H.who.snick({ pose: p }); }
    pose('idle'); ctl.append(snick);
    root.append(card, main, ctl); el.append(root);
    if (ctx.scene) ctx.scene.still(true);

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
      v.destroy = function () { turns++; shares.forEach(function (s) { s.destroy(); }); };
      return v;
    }
    function praise(more) { return words(turns % 2 ? 'yes' : 'brilliant', more === undefined ? [] : more); }

    // ---- dealing: share, double, groups, rows ----
    if (q.kind === 'share') {
      var two = q.plates === 2 && ctx.stop === 8;
      var s = engine(box(main), { places: q.plates, total: q.total, tin: ctl, per: q.total > 10 ? 'round' : 'one', onChange: changed,
        sitter: function (i) { return two && i === 1 ? H.who.snick({ pose: 'idle' }) : bob(); } });
      var touched = false;
      s.tin.addEventListener('click', function () { touched = true; });
      var all = function (k) { return fill(q.plates, k); };
      return finishView({
        answer: function () {
          if (!touched && s.left() === q.total && q.total >= q.plates) return null;
          return { plates: s.counts(), left: s.left() };
        },
        right: function () {
          var over = s.left();
          if (over) { leftover = true; s.tin.classList.add('is-extra'); }
          H.say(over === 1 ? praise('one-left-over') : praise(s.counts()[0]));
          return wait(over ? 1400 : 600);
        },
        slip: function () {
          s.line(true); H.say('is-it-fair');
          return wait(2600).then(function () { if (alive()) s.line(false); });
        },
        help: function () { s.ghosts(all(Math.floor(q.total / q.plates))); },
        ghost: function () {
          if (mended) return [s.left() >= q.plates ? s.tin : s.places[s.counts().indexOf(Math.max.apply(null, s.counts()))]];
          return s.left() === q.total ? [s.tin] : [ctl.querySelector('.sh-tin'), bell()];
        },
        key: dealKeys(s),
        test: {
          right: function () { empty(s); var k = Math.floor(q.total / q.plates) * q.plates; while (q.total - s.left() < k) s.tin.click(); },
          wrong: function () {
            this.right();
            if (s.counts()[1]) s.places[1].click(); else s.tin.click();
          },
          mend: function () { this.right(); changed(); }
        }
      });
    }
    function empty(s) { s.counts().forEach(function (c, i) { while (s.counts()[i] && s.places[i]) { var before = s.counts()[i]; s.places[i].click(); if (s.counts()[i] === before) break; } }); }
    function bell() { return document.querySelector('.hb-bell'); }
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
        ghost: function () { return mended && d.counts()[1] > q.n ? [d.places[1]] : d.counts()[1] ? [d.tin, bell()] : [d.tin]; },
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
        var mini = '';
        for (var i = 0; i < c; i++) { var at = P.plate.at(i, c, 72); mini += '<b style="position:absolute;left:' + (at.x - at.d / 2) + 'px;top:' + (at.y - at.d / 2) + 'px;width:' + at.d + 'px;height:' + at.d + 'px">' + biscuit() + '</b>'; }
        copy.innerHTML = '<span style="position:relative">' + P.plate({ w: 220 }).replace('<svg', '<svg style="position:absolute;inset:0;width:100%;height:100%"') + mini + '</span><em style="font-style:normal;font-size:1.3rem;line-height:1">+1</em>';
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
        slip: function () { g.line(true); H.say(words('groups-of', q.size)); return wait(2800).then(function () { if (alive()) g.line(false); }); },
        help: function () { g.ghosts(fill(12, q.size)); },
        ghost: function () {
          if (mended && g.counts()[0] !== q.size) return [g.counts()[0] > q.size ? g.places[0] : g.tin];
          return !g.counts()[0] ? [g.tin] : copy.disabled ? [bell()] : [copy];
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
      var lay = function (rows, cols) {
        for (var r = 0; r < 5; r++) if (t.counts()[r]) hole(r, 0).click();
        for (r = 0; r < rows; r++) hole(r, cols - 1).click();
      };
      return finishView({
        answer: function () { var c = t.counts().filter(Boolean); return c.length ? c : null; },
        right: function () { return t.count('total', H.sayNumber).then(function () { return wait(500); }); },
        slip: function () { H.say(words(q.rows, 'groups-of', q.cols)); return wait(1800).then(function () { if (alive()) return t.count('rows', H.sayNumber); }).then(function () { return wait(500); }); },
        help: function () { t.ghosts(fill(q.rows, q.cols)); },
        ghost: function () { return mended || t.counts()[0] ? [t.places[0], bell()] : [hole(0, 0)]; },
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
        : q.kind === 'howmany' ? { style: 'row', places: rows, holes: cols, per: 'full', total: q.total, tin: ctl, onChange: changed }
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
        help: function () { var list = [], run = 0; st.counts().forEach(function (c) { list.push(run += c); }); st.number(list); }
      });
    }

    if (q.kind === 'turn' || q.kind === 'sharing') {
      var both = make('div', 'fs-two'), mid = make('span', 'fs-slot'), sides = [make('div', 'fs-side'), make('div', 'fs-side')];
      both.append(sides[0], mid, sides[1]); main.append(both); slots = [mid];
      var pairs = q.kind === 'turn' ? [[q.a, q.b], [q.c, q.d]] : [[q.a, q.b], [q.b, q.a]];
      var made = sides.map(function (side, i) {
        var p = pairs[i];
        side.append(make('div', 'fs-sum', p[0] + (q.kind === 'turn' ? ' × ' : ' ÷ ') + p[1]));
        var b = box(side);
        if (q.kind === 'turn') {
          var tray = trayIn(b, p[0], p[1]);
          var spin = key('fs-turn', 'Turn this tray', '&#8635;', function () { if (spin.disabled) return; spin.disabled = true; H.say('turn'); tray.turn().then(function () { spin.disabled = false; ctx.changed(); }); });
          side.append(spin);
          return { tray: tray, spin: spin };
        }
        if (p[0] >= p[1]) return { tray: engine(b, { style: 'row', places: p[1], holes: p[0] / p[1], tap: 'none', drag: false, counts: fill(p[1], p[0] / p[1]), sitter: function () { return bob(); } }) };
        return { crowd: crowd(b, p[1], p[0]) };
      });
      choose(CHOICES.compare, 1);
      return choiceView({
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
        var up = make('span', 'fs-two-up', bob() + (c + 1 < Math.min(10, left) ? bob() : ''));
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
      ups.forEach(function (u) { u.classList.remove('is-paired', 'is-lone'); });
      return ups.reduce(function (p, u) {
        return p.then(function () {
          if (!alive()) return;
          var lone = u.children.length < 2;
          u.classList.add(lone ? 'is-lone' : 'is-paired'); H.tick();
          return wait(ms);
        });
      }, Promise.resolve()).then(function () { if (alive()) H.say(q.n % 2 ? 'odd' : 'even'); return wait(1300); });
    }
    var v = choiceView({ right: pairUp, slip: pairUp, help: function () { pairUp(); } });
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
      var s = 56, cols;
      var most = W > Ht * 1.3 ? 20 : 10;                   // rows of ten, or twenty where the box is wide and low
      for (; s > 7; s--) { cols = Math.min(most, Math.floor(W / s)); if (Math.ceil(people / cols) * s <= Ht) break; }
      cols = Math.min(most, Math.floor(W / s), people);
      c.style.setProperty('--c', s + 'px'); c.style.width = cols * s + 'px';
    }
    new ResizeObserver(size).observe(el); size();
    return c;
  }

  // ---------------------------------------------------------------- pictures
  function tale(el) { var t = make('div', 'fs-tale'); el.append(t); return t; }
  function host(pose) { return make('div', 'fs-host', H.who.snick({ pose: pose })); }
  function guest(look) { return make('div', 'fs-guest', bob(look)); }
  function dish(side, n) {
    var d = make('div', 'fs-dish is-' + side, P.plate({ w: 220 }));
    for (var i = 0; i < n; i++) {
      var at = P.plate.at(i, n, 100), b = make('span', 'fs-bit', biscuit());
      b.style.cssText = 'left:' + (at.x - at.d / 2) + '%;top:' + (at.y - at.d / 2) / .7 + '%;width:' + at.d + '%;height:' + at.d / .7 + '%';
      d.append(b);
    }
    return d;
  }
  function scene(el, his, theirs, pose, look) {
    var t = tale(el), a = dish('his', his), b = dish('bobs', theirs), s = host(pose), g = guest(look);
    t.append(a, b, s, g);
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
      var tin = make('div', 'fs-dish is-tin', P.plate({ w: 220 }));
      s.his.remove(); s.bobs.remove();
      for (var i = 0; i < 8; i++) {
        var b = make('span', 'fs-bit', biscuit());
        b.style.cssText = 'left:' + (22 + (i % 4) * 14) + '%;top:' + (24 + (i / 4 | 0) * 22) + '%;width:14%;height:20%';
        tin.append(b);
        move(b, [{ transform: 'translateX(-260%)' }, { transform: 'none' }], { duration: 900, delay: 900 + i * 120, fill: 'backwards', easing: 'ease-in-out' });
      }
      s.t.append(tin);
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
      move(b, [{ transform: 'translateX(-50%)' }, { transform: 'translate(' + (to.left + to.width / 2 - a.left - a.width) + 'px,' + (to.top + to.height / 2 - a.top - a.height / 2) + 'px) scale(.3)' }], { duration: 600, fill: 'forwards' });
      setTimeout(function () {
        b.hidden = true; snick.innerHTML = H.who.snick({ pose: 'happy' }); burp();
        move(snick, [{ transform: 'none' }, { transform: 'translateX(-8%)' }, { transform: 'translateX(8%)' }, { transform: 'none' }], { duration: 500 });
      }, 620);
    });
    t.append(b);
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
      id: 'fair-shares', title: 'Fair Shares', who: 'snick', nextUrl: '/maths/harbour/',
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
