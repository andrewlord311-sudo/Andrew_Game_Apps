/* SHARE engine: things dealt to plates, rows of a tray, or stacks. Needs harbour.css, props.js.
   s = HARBOUR.share(el, opt)   el: a sized box for the places. opt:
     places, style:'plate'|'row'|'stack', holes (row/stack: room in each), fixed:[places that can't change]
     total + tin (element): a pile to deal from. per:'one' (next place) | 'round' (one each) | 'full' (a whole row)
     tap:'back' (tap a place: one goes back) | 'fill' (row/stack: tap a hole, filled up to there) | 'none'
     item(i) / sitter(i) -> svg or html. counts:[...] to start. drag:false. onChange().
   s.counts() s.left()   s.deal()  s.put(i,n) s.back(i,n)  s.set(counts)  s.add(n) / s.remove(i) a place
   s.line(on, labels)    lay the places side by side, so extra ones stick out (and glow)
   s.compare(want)       mark rows against what was asked for. grow:true  rows appear as they fill
   s.count('total'|'rows'|'along', say) -> promise: 2,4,6.. down the rows, 1,2,3 rows, or along the first
   s.turn() -> promise   quarter turn of a row tray: rows become columns
   s.roomFor() s.scale(u) match the biscuit size of two trays
   s.ghosts(counts)  s.lock(bool)  s.places  s.destroy()
   Tap the tin to deal, or drag from tin or place to a chosen place (or back to the tin). */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var CSS = '.sh{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:var(--gap,6px)}' +
    '.sh-place,.sh-hole,.sh-tin{margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;-webkit-tap-highlight-color:transparent;touch-action:none}' +
    'button.sh-place,button.sh-hole,button.sh-tin{cursor:pointer;pointer-events:auto}' +
    '.sh-place{position:relative;flex:none}.sh-sit{position:absolute;pointer-events:none;display:block}.sh-it{position:absolute;pointer-events:none;display:block}' +
    '.sh-it>svg,.sh-sit>svg,.sh-plate>svg{width:100%;height:100%;display:block;overflow:visible}.sh-plate{position:absolute;left:0;bottom:0;width:100%;pointer-events:none}' +
    '.sh-ghost{opacity:.28;filter:grayscale(1)}.sh-extra{filter:drop-shadow(0 0 4px #fff27a) drop-shadow(0 0 9px #ffb02e) drop-shadow(0 0 2px #2b2250)}' +
    // rows and stacks sit on HARBOUR.props.tray, centred; places lie over its hollows.
    '.sh-board{position:relative;flex:none}.sh-art{position:absolute;inset:0;pointer-events:none}.sh-art>svg{width:100%;height:100%;display:block}' +
    '.sh-row{position:absolute;border-radius:999px}.sh-hole{position:absolute;display:block}.sh-hole>.sh-it{inset:0;width:100%;height:100%}' +
    '.sh-head{position:absolute}.sh-head>.sh-sit{inset:0}' +
    '.sh-num{position:absolute;white-space:nowrap;font-family:"Fredoka One",sans-serif;color:#2b2250;line-height:1;text-align:center}' +
    '.sh-num:not(:empty){background:#fffdf7;border:2px solid #2b2250;border-radius:999px;box-sizing:border-box}' +
    '.sh-row.is-on{background:rgba(255,242,122,.75)}' +
    '.sh-tin{display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:1px;box-sizing:border-box;min-width:96px;min-height:64px;padding:6px 10px;border:4px solid #2b2250;border-radius:18px;background:#e9b7a2}' +
    '.sh-tin i{display:block;width:var(--t);height:var(--t);pointer-events:none}.sh-tin i>svg{width:100%;height:100%;display:block}' +
    '.sh-tin.is-extra{box-shadow:0 0 0 7px #fff27a}' +
    '.sh-drag{position:fixed;z-index:20;width:56px;height:56px;margin:-28px 0 0 -28px;pointer-events:none}.sh-drag>svg{width:100%;height:100%}';

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function button(cls, label) { var b = make('button', cls); b.type = 'button'; b.setAttribute('aria-label', label); return b; }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  H.share = function (el, opt) {
    if (!document.getElementById('sh-css')) { var st = make('style', '', CSS); st.id = 'sh-css'; document.head.append(st); }
    var style = opt.style || 'plate', tray = style !== 'plate', holes = opt.holes || 5, per = opt.per || 'one', tap = opt.tap || 'back';
    var fixed = opt.fixed || [], n = [], total = opt.total, locked = false, dead = false, lined = false, ghost = null, numbers = [], drag = null, swallow = false, cap = 1, heads = null, asked = null;
    var grow = !!opt.grow;                                 // rows appear as they fill
    var item = opt.item || function () { return H.props.biscuit(); };
    var root = make('div', 'sh'), board = null, art = null, shape = '', tin = null, places = [];
    el.append(root);
    for (var i = 0; i < opt.places; i++) n.push(opt.counts ? opt.counts[i] || 0 : 0);
    if (opt.tin && total != null) {
      tin = button('sh-tin', 'The tin: deal');
      opt.tin.append(tin);
      tin.addEventListener('click', function () { if (!swallow) api.deal(); });
      grab(tin, -1);
    }

    function sum() { return n.reduce(function (a, b) { return a + b; }, 0); }
    function left() { return total == null ? Infinity : total - sum(); }
    function free(i) { return fixed.indexOf(i) < 0; }
    function room() { return tray ? holes : 12; }
    function changed() { numbers = []; draw(); if (opt.onChange) opt.onChange(); }
    function put(i, k) {
      if (locked || !free(i) || i < 0 || i >= n.length) return 0;
      k = Math.min(k || 1, left(), room() - n[i]);
      if (k <= 0) return 0;
      n[i] += k; H.noise('bob'); changed(); return k;
    }
    function back(i, k) {
      if (locked || !free(i) || !n[i]) return 0;
      k = Math.min(k || 1, n[i]); n[i] -= k; H.tick(); changed(); return k;
    }
    function deal() {
      if (locked) return;
      var open = n.map(function (_, i) { return i; }).filter(free);
      if (per === 'full') {
        var empty = open.filter(function (i) { return !n[i]; })[0];
        if (empty !== undefined) put(empty, holes);
      } else if (per === 'round' && left() >= open.length) {
        open.forEach(function (i) { n[i] = Math.min(room(), n[i] + 1); }); H.noise('bob'); changed();
      } else {
        var least = open.slice().sort(function (a, b) { return n[a] - n[b] || a - b; })[0];
        put(least, 1);
      }
    }

    // ---- drag: from the tin (-1) or a place, to a place or back ----
    function grab(from, i) {
      from.addEventListener('pointerdown', function (e) {
        swallow = false;
        if (locked || opt.drag === false || (i >= 0 && (!n[i] || !free(i))) || (i < 0 && !left())) return;
        drag = { from: i, x: e.clientX, y: e.clientY, id: e.pointerId, art: null };
      });
    }
    function moving(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.art) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 10) return;
        drag.art = make('div', 'sh-drag', item(0)); document.body.append(drag.art);
      }
      drag.art.style.left = e.clientX + 'px'; drag.art.style.top = e.clientY + 'px';
    }
    function dropped(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (!d.art) return;
      d.art.remove();
      swallow = true; setTimeout(function () { swallow = false; }, 80);    // the click that follows a drag is not a tap
      if (locked || e.type === 'pointercancel') return;
      var under = document.elementFromPoint(e.clientX, e.clientY);
      if (!under) return;
      var to = places.indexOf(under.closest('.sh-place'));
      if (tin && tin.contains(under)) { if (d.from >= 0) back(d.from, 1); return; }
      if (to < 0 || to === d.from || !free(to) || n[to] >= room()) return;
      if (d.from < 0) put(to, 1);
      else { n[d.from]--; n[to]++; H.noise('bob'); changed(); }
    }
    window.addEventListener('pointermove', moving, true);
    window.addEventListener('pointerup', dropped, true);
    window.addEventListener('pointercancel', dropped, true);

    // ---- drawing. Places and holes are made once, so keyboard focus stays put. ----
    function onTray() { return tray || lined; }
    function build() {
      if (onTray() && !board) {
        places.splice(0).forEach(function (p) { p.remove(); });
        board = make('div', 'sh-board'); art = make('div', 'sh-art'); board.append(art); root.append(board); shape = '';
      } else if (!onTray() && board) { places.splice(0); board.remove(); board = null; }
      while (places.length < n.length) (function (i) {
        var p;
        if (!onTray()) {
          p = button('sh-place', 'Plate ' + (i + 1));
          p.addEventListener('click', function () { if (!swallow && tap === 'back') api.tapPlace(i); });
        } else {
          p = make(tap === 'back' && tray ? 'button' : 'div', 'sh-place sh-row');
          if (p.tagName === 'BUTTON') { p.type = 'button'; p.setAttribute('aria-label', 'Row ' + (i + 1)); p.addEventListener('click', function () { if (!swallow) api.tapPlace(i); }); }
          if (opt.sitter || heads) p.append(make('span', 'sh-head'));
          p.append(make('span', 'sh-num'));
        }
        grab(p, i); places.push(p); (board || root).append(p);
      })(places.length);
      while (places.length > n.length) places.pop().remove();
    }
    function longest() { return tray ? holes : Math.max.apply(null, n.concat(1)); }
    function fit() {
      var W = el.clientWidth, Ht = el.clientHeight, k = n.length;
      if (!W || !Ht || !k) return null;
      if (onTray()) {
        var stood = style === 'stack', cols = stood ? k : longest(), rows = stood ? holes : k;
        var side = stood ? 0 : opt.sitter || heads ? 92 : tap === 'fill' ? 12 : 60;            // the same each side, so the tray stays in the middle
        if (grow && !lined) rows = Math.max(1, n.reduce(function (m, c, i) { return c ? i + 1 : m; }, 0));   // only the rows that have filled
        var u = Math.min(W / (cols * 76 + 44 + side * 2), Ht / ((grow && !lined ? Math.max(4, rows) : rows) * 76 + 44), cap);
        return { u: u, cols: cols, rows: rows, side: side };
      }
      var best = { w: 0 };
      for (var c = 1; c <= k; c++) {
        var r = Math.ceil(k / c), w = Math.min((W - (c - 1) * 6) / c, (Ht - (r - 1) * 6) / r / (opt.sitter ? 1.04 : .72), 260);
        if (w > best.w) best = { w: Math.floor(w), cols: c };
      }
      return best;
    }
    function at(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; return e; }
    function thing(cls, css, k) { var s = make('span', 'sh-it' + (cls ? ' ' + cls : ''), item(k)); if (css) s.style.cssText = css; return s; }
    function drawTray(f, least) {
      var u = f.u, T = H.props.tray, stood = style === 'stack', growing = grow && !lined;
      var W = (f.cols * 76 + 44) * u, Ht = (f.rows * 76 + 44) * u;
      board.style.width = W + 'px'; board.style.height = Ht + 'px';
      if (shape !== f.cols + 'x' + f.rows) { shape = f.cols + 'x' + f.rows; art.innerHTML = T({ rows: f.rows, cols: f.cols }); }
      var latest = numbers.reduce(function (m, v, k) { return v ? k : m; }, -1);
      places.forEach(function (p, i) {
        p.style.display = growing && i >= f.rows ? 'none' : '';
        var a = stood ? T.at(0, i) : T.at(i, 0), z = stood ? T.at(f.rows - 1, i) : T.at(i, f.cols - 1), x0 = a.x - 38, y0 = a.y - 38;
        at(p, x0 * u, y0 * u, (z.x + 38 - x0) * u, (z.y + 38 - y0) * u);
        // hollows: made once for each shape, so keyboard focus stays put
        var holeList = p.querySelectorAll('.sh-hole'), want = tray ? holes : f.cols;
        if (holeList.length !== want) {
          holeList.forEach(function (h) { h.remove(); });
          for (var j = 0; j < want; j++) p.append(hole(i, j));
          holeList = p.querySelectorAll('.sh-hole');
        }
        holeList.forEach(function (h, j) {
          var c = stood ? T.at(f.rows - 1 - j, i) : T.at(i, j);
          at(h, (c.x - 33 - x0) * u, (c.y - 33 - y0) * u, 66 * u, 66 * u);
          var over = lined ? j >= least : asked && j >= (asked[i] || 0), mark = asked || ghost;
          var has = j < n[i] ? (over ? 'extra' : 'full') : mark && j < (mark[i] || 0) ? 'ghost' : '';
          if (h.dataset.has !== has) { h.dataset.has = has; h.innerHTML = ''; if (has) h.append(thing(has === 'full' ? '' : 'sh-' + has, '', j)); }
        });
        var head = p.querySelector('.sh-head');
        if (head) { if (!head.firstChild) head.innerHTML = '<span class="sh-sit">' + (heads ? heads[i] || '' : opt.sitter(i)) + '</span>'; at(head, -(f.side + 16) * u, 2 * u, 72 * u, 72 * u); }
        var num = p.querySelector('.sh-num'), size = Math.max(11, Math.min(34, 46 * u));
        // Rows too close for a total each: only the newest shows, large enough to read.
        var crowd = !stood && f.rows > 1 && size * 1.4 + 4 > 76 * u;
        if (crowd) size = 20;
        num.textContent = !crowd || i === latest ? numbers[i] || '' : '';
        num.style.fontSize = size + 'px'; num.style.padding = (size * .1) + 'px 3px';
        num.style.left = stood ? '0' : 'calc(100% + ' + 24 * u + 'px)'; num.style.top = stood ? -(size + 10) + 'px' : (38 * u - size * .65) + 'px';
        // No room beside the tray: it goes above instead.
        if (num.textContent && !stood && num.getBoundingClientRect().right > (crowd ? el.getBoundingClientRect().right + 2 : innerWidth - 2)) {
          num.style.left = (W / 2 - x0 * u - num.offsetWidth / 2) + 'px'; num.style.top = (-y0 * u - num.offsetHeight - 2) + 'px';
        }
      });
    }
    function hole(i, j) {
      if (!(tap === 'fill' && tray)) return make('span', 'sh-hole');
      var h = button('sh-hole', 'Row ' + (i + 1) + ', space ' + (j + 1));
      h.addEventListener('click', function () {
        if (swallow || locked || !free(i)) return;
        var to = j < n[i] ? j : Math.min(j + 1, n[i] + left());
        if (to !== n[i]) { n[i] = to; H.noise('bob'); changed(); }
      });
      return h;
    }
    function draw() {
      if (dead) return;
      build();
      var f = fit(); if (!f) return;
      var least = Math.min.apply(null, n);
      if (onTray()) drawTray(f, least); else places.forEach(function (p, i) {
        p.innerHTML = '';
        var w = f.w, ph = w * .7;
        p.style.cssText = 'width:' + w + 'px;height:' + (opt.sitter ? w * 1.02 : ph) + 'px';
        if (opt.sitter) p.append(at(make('span', 'sh-sit', opt.sitter(i)), w * .29, 0, w * .42, w * .45));
        var plate = make('span', 'sh-plate', H.props.plate({ w: 220 })); plate.style.height = ph + 'px'; p.append(plate);
        var show = Math.max(n[i], ghost ? ghost[i] || 0 : 0), top = opt.sitter ? w * .32 : 0;
        for (var b = 0; b < show; b++) {
          var q = H.props.plate.at(b, show, w);
          p.append(thing(b >= n[i] ? 'sh-ghost' : '', 'left:' + (q.x - q.d / 2) + 'px;top:' + (top + q.y - q.d / 2) + 'px;width:' + q.d + 'px;height:' + q.d + 'px', b));
        }
      });
      if (tin) {
        var k = left(), size = k > 80 ? 11 : k > 40 ? 14 : k > 20 ? 18 : 24, per10 = k > 40 ? 20 : k > 10 ? 10 : 5;
        tin.innerHTML = '';
        tin.style.setProperty('--t', size + 'px');
        tin.style.width = Math.max(96, per10 * (size + 1) + 30) + 'px';
        for (var t = 0; t < k; t++) tin.append(make('i', '', item(t)));
        tin.setAttribute('aria-label', 'The tin: ' + k + ' to deal');
      }
    }
    function at(e, x, y, w, h) { e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px'; return e; }

    var watch = window.ResizeObserver ? new ResizeObserver(function () { draw(); }) : null;
    var api = {
      el: root, tin: tin, places: places,
      counts: function () { return n.slice(); },
      left: left, deal: deal, put: put, back: back,
      holes: function () { return holes; },
      tapPlace: function (i) { back(i, 1); },
      set: function (c) { n = c.slice(); numbers = []; draw(); },
      add: function (k) { if (locked) return; n.push(Math.min(k || 0, left(), room())); H.noise('bob'); changed(); },
      remove: function (i) { if (locked) return; n.splice(i, 1); var p = places.splice(i, 1)[0]; if (p) p.remove(); relabel(); H.tick(); changed(); },
      line: function (on, labels) {
        lined = !!on; numbers = []; shape = '';
        if (labels || heads) places.splice(0).forEach(function (p) { p.remove(); });
        heads = on && labels || null;
        draw();
        if (tin) tin.classList.toggle('is-extra', lined && left() >= n.length - fixed.length);
      },
      ghosts: function (c) { ghost = c; draw(); },
      // mark against what was asked for: missing ones as outlines, extra ones glowing
      compare: function (want) { asked = want; draw(); },
      lock: function (on) { locked = !!on; },
      count: function (how, say, within) {
        var full = n.map(function (_, i) { return i; }).filter(function (i) { return n[i]; });
        var steps = how === 'along' ? n[0] : full.length, ms = Math.min(850, (within || 6000) / Math.max(1, steps)), running = 0, i = 0;
        numbers = []; draw();
        return new Promise(function (done) {
          (function step() {
            if (dead) return;
            if (i >= steps) { places.forEach(function (p) { p.classList.remove('is-on'); }); return done(); }
            var value;
            if (how === 'along') {
              value = i + 1;
              var h = places[0].querySelectorAll('.sh-hole')[i]; if (h && h.firstChild) h.firstChild.classList.add('sh-extra');
              if (i === steps - 1) numbers[0] = value;
            } else {
              var at = full[i];
              running += n[at]; value = how === 'rows' ? i + 1 : running; numbers[at] = value;
              places[at].classList.add('is-on');
            }
            draw(); H.tick(); if (say) say(value);
            i++; setTimeout(step, ms);
          })();
        });
      },
      // the biggest scale this tray could have in its box (1 = hollows 76px apart), and a limit on it: two trays can then match
      roomFor: function () { var c = cap; cap = 1; var f = fit(); cap = c; return f && f.u ? f.u : 1; },
      scale: function (u) { cap = u || 1; draw(); },
      number: function (list) { numbers = list || []; draw(); },
      turn: function () {
        var rows = n.length, cols = holes;
        var spin = !calm.matches && root.animate ? root.animate([{ transform: 'none' }, { transform: 'rotate(90deg)' }], { duration: 650, easing: 'ease-in-out' }) : null;
        return wait(spin ? 640 : 0).then(function () {
          if (dead) return;
          holes = rows; n = []; for (var i = 0; i < cols; i++) n.push(rows);
          places.splice(0).forEach(function (p) { p.remove(); });
          numbers = []; draw(); H.tick();
        });
      },
      destroy: function () {
        dead = true; if (watch) watch.disconnect(); if (drag && drag.art) drag.art.remove(); drag = null;
        window.removeEventListener('pointermove', moving, true);
        window.removeEventListener('pointerup', dropped, true);
        window.removeEventListener('pointercancel', dropped, true);
        root.remove(); if (tin) tin.remove();
      }
    };
    function relabel() {
      // Listeners remember their place number, so build the places afresh.
      places.splice(0).forEach(function (p) { p.remove(); });
    }
    draw(); if (watch) watch.observe(el);
    return api;
  };
})();
