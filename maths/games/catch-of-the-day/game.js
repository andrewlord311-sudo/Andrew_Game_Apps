// Catch of the Day (stop 34): sort the catch into a chart, then use the chart.
(function () {
  var H = window.HARBOUR, Q = window.CATCH_OF_THE_DAY_QUESTIONS, P = H.props;
  if (!/[?&]stop=/.test(location.search)) history.replaceState(null, '', location.search ? location.search + '&stop=34' : '?stop=34');
  var INK = '#2b2250';
  // The question list names six kinds; the artist has four fish and a boot, so each chart hands the
  // fish out so that no two columns look alike. No name is ever shown or spoken.
  var FIXED = { herring: 'herring', mackerel: 'plaice', crab: 'puffer', starfish: 'angel', shrimp: 'angel' };
  function looks(kinds) {
    var used = {};
    return kinds.map(function (k) {
      if (k === 'boot') return 'boot';
      var f = FIXED[k];
      if (used[f]) f = P.fishes.filter(function (x) { return !used[x]; })[0];
      used[f] = 1; return f;
    });
  }
  var CALLED = { herring: 'blue fish', plaice: 'flat fish', puffer: 'spiky fish', angel: 'purple fish', boot: 'boot' };
  function fish(kind) { return kind === 'boot' ? P.boot() : P.fish({ kind: kind }); }
  function crate(kind, half) {
    var svg = P.crate({ w: 160, h: 130, fish: kind });
    return half ? svg.replace(/viewBox="[^"]*"/, 'viewBox="0 0 80 130" preserveAspectRatio="xMinYMid meet"').replace('<svg ', '<svg style="overflow:hidden" ') : svg;
  }
  function gate(n) {
    var s = '';
    for (var i = 0; i < Math.min(n, 4); i++) s += '<path d="M' + (20 + i * 20) + ',8 q' + (i % 2 ? 4 : -3) + ',22 0,44"/>';
    if (n === 5) s += '<path d="M6,46 L94,14"/>';
    return '<svg viewBox="0 0 100 60"><g fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round">' + s + '</g></svg>';
  }
  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function put(e, x, y, w, h) { e.style.left = Math.round(x) + 'px'; e.style.top = Math.round(y) + 'px'; e.style.width = Math.round(w) + 'px'; e.style.height = Math.round(h) + 'px'; return e; }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function sum(l) { return l.reduce(function (a, b) { return a + b; }, 0); }
  function mix(l, seed) { var a = l.slice(), s = seed; for (var i = a.length - 1; i > 0; i--) { s = (s * 16807 + 11) % 2147483647; var j = s % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Little picture of bars: most, fewest, order.
  function bars(which) {
    var hs = which === 'order' ? [14, 26, 40] : which === 'most' ? [20, 42, 28] : [34, 14, 42], lit = which === 'most' ? 1 : which === 'fewest' ? 1 : -1, s = '';
    hs.forEach(function (h, i) { s += '<rect x="' + (4 + i * 18) + '" y="' + (48 - h) + '" width="15" height="' + h + '" rx="3" fill="' + (i === lit ? '#ffc737' : '#8fd0dd') + '" stroke="' + INK + '" stroke-width="3"/>'; });
    var mark = which === 'order' ? '<path d="M8,20 L44,3 M32,2 L46,2 L40,14" fill="none" stroke="#e4572e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
      : which === 'most' ? '<path d="M29.500,1 l4,8 h-8 Z" fill="#e4572e"/>' : '<path d="M29.5,31 l-7,-10 h4 v-14 h6 v14 h4 Z" fill="#e4572e" stroke="' + INK + '" stroke-width="2"/>';
    return '<svg viewBox="0 0 58 52">' + s + mark + '</svg>';
  }
  // How many more: two rows, the longer one's extra part asked about.
  function moreIcon(a, b) {
    var row = function (kind, y, n) {
      var s = '<svg x="0" y="' + y + '" width="34" height="24" viewBox="0 0 140 100">' + fish(kind).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>';
// Smooth bars, not boxes: nothing here to count, the numbers are on the chart.
      s += '<rect x="38" y="' + (y + 4) + '" width="29" height="16" rx="3" fill="#8fd0dd" stroke="' + INK + '" stroke-width="2.500"/>';
      if (n > 2) s += '<rect x="68" y="' + (y + 4) + '" width="29" height="16" rx="3" fill="#ffc737" stroke="' + INK + '" stroke-width="2.500" stroke-dasharray="4 3"/><text x="82.500" y="' + (y + 17) + '" text-anchor="middle" font-family="Fredoka One,Quicksand" font-size="14" fill="' + INK + '">?</text>';
      return s;
    };
    return '<svg viewBox="0 0 101 52">' + row(a, 0, 4) + row(b, 27, 2) + '</svg>';
  }
  var BACK = '<svg viewBox="0 0 40 40"><path d="M16,10 L6,20 L16,30 M7,20 H27 q8,0 8,8" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var RUB = '<svg viewBox="0 0 40 30" style="width:70%;height:70%;margin:auto"><path d="M13,3 H36 V27 H13 L3,15 Z M19,10 L29,20 M29,10 L19,20" fill="none" stroke="' + INK + '" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var lastQ = null;
  function show(el, q, ctx) {
    var kinds = looks(q.kinds), n = q.kinds.length, type = q.chart, worth = q.worth || 0;
    var again = lastQ === q; lastQ = q;
    var bigMore = q.ask === 'more', miss = null;          // miss: {col: wrongly picked, right}
    function columnAsk(a) { return !!a && /most|fewest|order/.test(a.ask); }
    var root = make('div', 'cd'), askBox = make('div', 'cd-ask'), board = make('div', 'cd-board is-' + type), ctl = make('div', 'cd-ctl'), host = make('div', 'cd-fettle');
    root.append(host, board, askBox, ctl); el.append(root);
    if (ctx.scene) ctx.scene.still(true);
    function pose(p) { host.innerHTML = H.who.fettle({ pose: p }); }
    pose('idle');

    // What goes in each column: one thing per fish, or one picture per 2, 5 or 10.
    var items = q.counts.map(function (c, i) { return worth ? Math.ceil(q.pictures[i]) : c; });
    var placed = q.counts.map(function () { return 0; }), shown = placed.slice();
    // The child sorts the first few; the rest of the catch follows them in.
    var all = [];
    items.forEach(function (c, i) { for (var k = 0; k < c; k++) all.push(i); });
    var most = again || ctx.index > 0 ? 3 : innerHeight < 400 || (innerHeight >= innerWidth && innerHeight < 700) ? 6 : 8, picks = kinds.map(function (k, i) { return i; }).slice(0, most), left = items.map(function (c) { return c - 1; });
    mix(all, sum(q.counts) * 7 + n).forEach(function (i) { if (picks.length < most && left[i] > 0) { picks.push(i); left[i]--; } });
    var pile = mix(picks, sum(q.counts) + q.counts[0] * 31 + 5).map(function (i) { return { col: i, gone: false }; });

    var sorting = true, card = q.kind === 'cards' ? -1 : null, typed = '', chosen = null, order = [];
    // How far WATCH ME has got with its thinking: what it has read off the chart, and Dollop's answer checked.
    var dragged = false, running = false, asked = false, counted = false, read = {}, extras = 0, sumRead = false, judged = false, wrongSaid = false;
    var badges = false, lit = null, pairs = null, mended = null, help = false, flying = false, since = 0, dead = false, lastTap = ['', 0], tight = false, upright = false, boardAt = null, askAt = null, ctlAt = null;
    function ask() { return q.kind === 'cards' ? (card < 0 ? null : q.cards[card]) : q; }
    function value() {
      var a = ask(); if (!a) return null;
      if (a.ask === 'most' || a.ask === 'fewest') return chosen;
      if (a.ask === 'order') return order.length === n ? order.slice() : null;
      return typed === '' ? null : Number(typed);
    }
    function answer() {
      if (sorting) return null;
      var v = value(); if (v === null) return null;
      return q.kind === 'cards' ? { card: card, value: v } : v;
    }
    function changed() {
      paint();
      if (mended) {
        var a = answer();
        if (a !== null && Q.isRight(q, a)) { var done = mended; mended = null; pose('happy'); done(); return; }
      }
      ctx.changed();
    }
    // A real tap just after the controls change is the second half of a double tap.
    function tapped(b, fn) {
      b.addEventListener('click', function (e) {
        var now = Date.now();
        if (e.isTrusted && (now - since < 350 || (lastTap[0] === b.dataset.k && now - lastTap[1] < 300))) return;
        lastTap = [b.dataset.k, now]; fn();
      });
    }
    function button(cls, key, label, html) { var b = make('button', cls, html); b.type = 'button'; b.dataset.k = key; b.setAttribute('aria-label', label); return b; }

    // ---- sorting ----
    function sortOne(p) {
      if (!sorting || p.gone) return;
      p.gone = true; placed[p.col]++; H.tick();
      if (pile.every(function (x) { return x.gone; })) finishSort(); else changed();
    }
    function finishSort() {
      if (!sorting) return;
      pile.forEach(function (x) { x.gone = true; }); placed = items.slice(); sorting = false; since = Date.now(); flying = true;
      changed(); flying = false;
      popAsk();
    }
    function popAsk() { askBox.classList.remove('is-pop'); void askBox.offsetWidth; askBox.classList.add('is-pop'); }
    function dragFish(b, p) {
      var start = null, moved = false;
      b.addEventListener('pointerdown', function (e) { start = [e.clientX, e.clientY]; moved = false; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
      b.addEventListener('pointermove', function (e) {
        if (!start) return;
        var dx = e.clientX - start[0], dy = e.clientY - start[1];
        if (!moved && Math.hypot(dx, dy) < 12) return;
        moved = true; b.classList.add('is-drag'); b.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; ctx.changed();
      });
      b.addEventListener('pointerup', function (e) {
        if (!start) return;
        start = null;
        if (!moved) return;
        b.classList.remove('is-drag'); b.style.transform = '';
        var r = board.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
        var col = [].filter.call(board.querySelectorAll('.cd-col'), function (c) { var x = c.getBoundingClientRect(); return type === 'table' ? e.clientY >= x.top && e.clientY <= x.bottom : e.clientX >= x.left && e.clientX <= x.right; })[0];
        if (col && +col.dataset.i !== p.col) { b.classList.add('is-no'); setTimeout(function () { b.classList.remove('is-no'); }, 1100); return; }
        sortOne(p);
      });
      b.addEventListener('pointercancel', function () { start = null; b.style.transform = ''; b.classList.remove('is-drag'); });
      b.addEventListener('click', function () { if (moved) { moved = false; return; } sortOne(p); });
    }

    // ---- answering ----
    function column(i) {
      var a = ask();
      if (sorting) { var p = pile.filter(function (x) { return !x.gone && x.col === i; })[0]; if (p) sortOne(p); return; }
      if (!a) return;
      if (a.ask === 'most' || a.ask === 'fewest') { chosen = i; changed(); }
      else if (a.ask === 'order') {
        var at = order.indexOf(i);
        if (at >= 0) order.splice(at, 1); else order.push(i);
        changed();
      }
    }
    function type_(d) {
      var a = ask(); if (sorting || !a || /most|fewest|order/.test(a.ask)) return;
      if (d === 'x') typed = typed.slice(0, -1); else typed = (typed.length >= 2 || typed === '0' ? '' : typed) + d;
      changed();
    }
    function pick(k) { card = k; typed = ''; chosen = null; order = []; since = Date.now(); changed(); }

    // ---- the chart ----
    function total(i, upto) { return worth ? Math.min(q.counts[i], upto * worth) : upto; }
    function paintBoard() {
      var w = boardAt.w - 12, h = boardAt.h - 12;
      board.innerHTML = '';
      var keyH = 0, a = ask();
      // On a short sideways screen the key stands beside the columns, so it takes none of their height.
      var keyW = 0;
      if (worth && tight && !upright && type !== 'table') { keyW = 64; board.append(put(keyBox('is-side'), 2, 4, 60, 70)); }
      else if (worth) {
        keyH = Math.min(52, Math.max(30, h * .13));
        var key = keyBox('');
        key.style.fontSize = keyH * .62 + 'px';
        board.append(put(key, w / 2 - keyH * 1.9, 4, keyH * 3.8, keyH)); keyH += 4;
      }
      var lane = a && a.ask === 'order', tableW = Math.min(w - 12, 520);
      if (type === 'table') {
        var rh = (h - 8) / n;
        kinds.forEach(function (kind, i) {
          var row = button('cd-col', 'col' + i, CALLED[kind] + ' row', '');
          row.dataset.i = i;
          put(row, (w - tableW) / 2, 4 + i * rh, tableW, rh - 4);
          var inner = rh - 10, lw = Math.min(inner * 1.4, tableW * .3);
          row.append(put(make('div', 'cd-label', fish(kind)), 4, 2, lw, inner - 4));
          var num = make('div', 'cd-num-big', shown[i] ? String(total(i, shown[i])) : '');
          num.style.fontSize = Math.min(64, inner * .8) + 'px';
          row.append(put(num, lw + 10, 0, help ? tableW * .24 : tableW - lw - 70, inner));
          if (help) {
            var gw = Math.min((tableW * .76 - lw - 20) / 4, inner * 1.5);
            for (var g = 0; g * 5 < shown[i]; g++) row.append(put(make('div', 'cd-item', gate(Math.min(5, shown[i] - g * 5))), lw + 14 + tableW * .24 + g * gw, inner * .15, gw - 2, inner * .7));
          }
          decorate(row, i, tableW, inner);
          board.append(row);
          var rule = make('div', 'cd-base'); board.append(put(rule, (w - tableW) / 2, 4 + (i + 1) * rh - 4, tableW, 3));
        });
        return;
      }
      var cw = Math.min((w - 4 - keyW) / n, 190), x0 = keyW + (w - keyW - cw * n) / 2, labelH = tight ? (upright ? 30 : 20) : Math.min(cw * .72, h * .17, 74), topPad = tight ? 0 : Math.min(26, h * .07);
      var plot = h - keyH - labelH - topPad - (tight ? 8 : 14), asTallies = type === 'tallies' && !help;
      var tallest = Math.max.apply(null, items), unit, gateH;
      if (asTallies) gateH = Math.min(plot / Math.max(2, Math.ceil(tallest / 5)), (cw - 14) * .68, 90);
      else unit = Math.min(plot / Math.max(worth ? 3 : 5, tallest), (cw - 10) * (worth ? .8 : .72));
      var base = h - labelH - (tight ? 4 : 10), tops = [];
      kinds.forEach(function (kind, i) {
        var col = button('cd-col', 'col' + i, CALLED[kind] + ' column', '');
        col.dataset.i = i;
        put(col, x0 + i * cw + 2, keyH, cw - 4, h - keyH);
        var inW = cw - 10, floor = base - keyH - 3, inH = h - keyH - 6;
        col.append(put(make('div', 'cd-label', fish(kind)), (inW - Math.min(inW, labelH * 1.5)) / 2, inH - labelH - 1, Math.min(inW, labelH * 1.5), labelH));
        col.append(put(make('div', 'cd-base'), 0, floor, inW, 6));
        var k, it, iw, y, tall = 0;
        if (asTallies) {
          for (k = 0; k * 5 < shown[i]; k++) {
            y = floor - (k + 1) * gateH; iw = Math.min(inW - 2, gateH * 1.67);
            it = make('div', 'cd-item' + (flying && k * 5 >= placedByChild[i] ? ' is-new' : ''), gate(Math.min(5, shown[i] - k * 5)));
            it.style.animationDelay = k * .12 + 's';
            col.append(put(it, (inW - iw) / 2, y + 2, iw, gateH - 4)); tall += gateH;
            if (badges && lit === null) continue;
            if (badges && lit.indexOf(i) >= 0) col.append(numAt(total(i, Math.min(shown[i], k * 5 + 5)), Math.max(0, (inW - iw) / 2 - 8), y));
          }
        } else {
          iw = Math.min(inW - 2, tight && worth ? Math.max(33, unit * 16 / 13) : unit * (worth ? 16 / 13 : 2.1));
          var size = Math.max(11, Math.min(20, unit * .7));
          for (k = 0; k < shown[i]; k++) {
            var half = worth && k === shown[i] - 1 && q.pictures[i] % 1 !== 0 && shown[i] === items[i];
            y = floor - (k + 1) * unit;
            it = make('div', 'cd-item' + (worth ? '' : ' is-block') + (flying && k >= placedByChild[i] ? ' is-new' : ''), worth ? crate(kind, half) : fish(kind));
            it.style.animationDelay = Math.min(k * .07, 1) + 's';
            col.append(put(it, (inW - iw) / 2, y + (tight ? .5 : 1), half ? iw / 2 : iw, unit - (tight ? 1 : 2))); tall += unit;
            var counting = badges && lit && lit.indexOf(i) >= 0;
            if (worth && (counting || help)) {
              var t = numAt(counting ? (half ? q.counts[i] : total(i, k + 1)) : (half ? worth / 2 : worth), Math.min(inW - size * 2, (inW + iw) / 2 - size), y + (unit - size * 1.6) / 2);
              t.style.fontSize = size + 'px'; col.append(t);
            } else if (counting || (help && !worth && (k + 1) % 5 === 0)) {
              var t2 = numAt(k + 1, Math.min(inW - size * 1.8, (inW + iw) / 2 - size * .8), y + (unit - size * 1.6) / 2);
              t2.style.fontSize = size + 'px'; col.append(t2);
            }
          }
        }
        decorate(col, i, inW, inH, floor - tall);
        tops[i] = keyH + 3 + floor - tall;
        board.append(col);
      });
      if (miss) showMiss(tops, x0, cw, worth && !asTallies ? unit : 0, keyH || 2);
    }
    // The top of the column picked, carried across to the right one.
    function showMiss(tops, x0, cw, unit, keyed) {
      var i = miss.col, j = miss.right, y = tops[i];
      // Half a crate stands as high as a whole one: then the line goes at the true amount.
      if (unit && Math.abs(y - tops[j]) < 1) y += (Math.ceil(q.pictures[i]) - q.pictures[i]) * unit;
      var line = make('div', 'cd-line');
      board.append(put(line, x0 + Math.min(i, j) * cw + 6, y - 2, Math.abs(i - j) * cw + cw - 12, 0));
    }
    var placedByChild = items.map(function () { return 0; });
    function numAt(v, x, y) { var t = make('div', 'cd-num', String(v)); t.style.left = x + 'px'; t.style.top = y + 'px'; return t; }
    // Chosen marks, order numbers and, after a slip, each column's total on top.
    function decorate(col, i, w, h, top) {
      var a = ask(), mine = a && ((a.ask === 'most' || a.ask === 'fewest') && chosen === i), at = order.indexOf(i);
      if (mine || at >= 0) col.classList.add('is-on');
      col.setAttribute('aria-pressed', String(!!(mine || at >= 0)));
      if (lit && lit.length && lit.indexOf(i) < 0) col.classList.add('is-dim');
      var tag = null, y = type === 'table' ? (h - 36) / 2 : Math.max(0, top - 32);
      if (badges && lit === null) tag = make('div', 'cd-num', String(q.counts[i]));
      else if (at >= 0) tag = make('div', 'cd-tag', String(at + 1));
      else if (mine) tag = make('div', 'cd-tag', a.ask === 'most' ? '<span style="display:block;width:22px;height:26px">' + P.trophy() + '</span>' : '&#10003;');
      if (!tag) return;
      tag.style.fontSize = '20px';
      if (type === 'table') { tag.style.right = '6px'; tag.style.top = y + 'px'; }
      // No spare height above a short chart: the mark sits on the corner of the column's fish, not on the pile.
      else if (tight && at >= 0 || tight && mine) { tag.style.right = '0'; tag.style.top = h - 20 + 'px'; tag.style.fontSize = '14px'; }
      else { tag.style.left = '50%'; tag.style.transform = 'translateX(-50%)'; tag.style.top = y + 'px'; }
      col.append(tag);
    }
    // How many more: the two lined up one above the other, tied in pairs; only the extras glow.
    function keyBox(cls) {
      var key = make('div', 'cd-key ' + cls, '<span>' + crate('') + '</span>= ' + worth);
      key.setAttribute('aria-label', 'each crate is ' + worth); return key;
    }
    // Where there are halves the two rows are cut where the shorter one ends, so exactly the difference glows.
    function paintPairs() {
      var w = boardAt.w - 12, h = boardAt.h - 12, i = pairs[0], j = pairs[1];
      board.innerHTML = '';
      var size = [i, j].map(function (c) { return worth ? q.pictures[c] : q.counts[c]; });
      var common = Math.min(size[0], size[1]), len = Math.ceil(Math.max(size[0], size[1])), halves = size[0] % 1 || size[1] % 1;
      var up = h > w * .8, keyH = worth ? 44 : 0, H2 = h - keyH;
      var lead = !up && tight ? 52 : 74, room = up ? H2 - 64 : w - lead - 6;
      // Too long for one line of pictures you can count: two side by side.
      var lanes = Math.ceil(len / Math.max(1, Math.floor(room / (halves ? 36 : 25)))), long = room / Math.ceil(len / lanes);
      var across = up ? Math.min(w * (lanes > 1 ? Math.min(.17, .38 / lanes) : .3), long * 2) : Math.min(H2 * (lanes > 1 ? Math.min(.19, .4 / lanes) : .28), long * 1.6);
      long = Math.min(long, across * 1.2);
      var mid = [.28, .72].map(function (f) { return up ? w * f : keyH + H2 * f; }), half_ = across * lanes / 2, tied = {};
      [i, j].forEach(function (col, r) {
        var lane = mid[r], label = make('div', 'cd-label', fish(kinds[col]));
        if (up) put(label, lane - 38, h - 56, 76, 52); else put(label, 4, lane - 26, lead - 10, 52);
        board.append(label);
        var cuts = [];
        for (var k = 0; k < size[r]; k++) cuts.push(k);
        cuts.push(size[r]);
        if (common < size[r] && cuts.indexOf(common) < 0) cuts.push(common);
        cuts.sort(function (a, b) { return a - b; });
        cuts.slice(1).forEach(function (end, c) {
          var from = cuts[c], part = end - from, unit = Math.floor(from), row = Math.floor(unit / lanes), sub = unit % lanes, extra = from >= common;
          var it = make('div', 'cd-item is-block' + (extra ? ' is-extra' : ''), worth ? '' : fish(kinds[col]));
          if (extra) { it.style.background = '#ffd23a'; it.style.borderColor = '#e4572e'; it.style.boxShadow = '0 0 12px 3px #ffc737'; }
          it.dataset.v = part * (worth || 1);
          var along = (row + from - unit) * long, deep = part * long - 2;
          if (up) put(it, lane - half_ + sub * across, h - 62 - along - part * long, across - (lanes > 1 ? 2 : 0), deep);
          else put(it, lead + along, lane - half_ + sub * across, deep, across - (lanes > 1 ? 2 : 0));
          if (worth) {
            // A half crate is half of a whole one at the same size, cut across the way the row runs.
            var whole = make('div', 'cd-whole', crate(kinds[col]));
            if (part < 1) whole.firstChild.setAttribute('preserveAspectRatio', up ? 'xMidYMin meet' : 'xMinYMid meet');
            whole.style.width = Math.max(0, (up ? across - (lanes > 1 ? 2 : 0) : long - 2) - 7) + 'px';
            whole.style.height = Math.max(0, (up ? long - 2 : across - (lanes > 1 ? 2 : 0)) - 7) + 'px';
            it.append(whole);
          }
          board.append(it);
          var key = row + (from - unit) * 1;
          if (from < common && !tied[key + ':' + r]) {
            tied[key + ':' + r] = 1;
            if (tied[key + ':' + (1 - r)]) {
              var tie = make('div', 'cd-base'), m = along + part * long / 2;
              if (up) put(tie, mid[0] + half_, h - 62 - m - 3, mid[1] - mid[0] - half_ * 2, 5);
              else put(tie, lead + m - 3, mid[0] + half_, 5, mid[1] - mid[0] - half_ * 2);
              board.append(tie);
            }
          }
        });
      });
      if (worth) board.append(put(keyBox(''), w / 2 - 63, 2, 126, 40));
    }

    // ---- the question card and the controls ----
    function mini(i, s) { return '<span class="cd-ic" style="width:' + s * 1.3 + 'px;height:' + s + 'px">' + fish(kinds[i]) + '</span>'; }
    function picture(a, s) {
      var ic = function (svg, w) { return '<span class="cd-ic" style="width:' + w + 'px;height:' + s * 1.15 + 'px">' + svg + '</span>'; };
      if (a.ask === 'howmany') return mini(a.of[0], s);
      if (a.ask === 'most' || a.ask === 'fewest' || a.ask === 'order') return ic(bars(a.ask), s * 1.3);
      if (a.ask === 'more') {
        var icon = moreIcon(kinds[a.of[0]], kinds[a.of[1]]), tall = askAt.h - 16;
        if (bigMore && askAt.h >= 90) return '<span class="cd-ic" style="width:' + tall * 1.94 + 'px;height:' + tall + 'px">' + icon + '</span>';
        return ic(icon, s * 2.1);
      }
      return '<span style="display:flex;align-items:center;gap:1px;font-size:' + s * .5 + 'px">' + kinds.map(function (k, i) { return mini(i, s * .6); }).join('+') + '</span>';
    }
    function said(a, v, s) {
      if (a.ask === 'most' || a.ask === 'fewest') return mini(v, s);
      if (a.ask === 'order') return v.map(function (i) { return mini(i, s * .6); }).join('');
      return '<b style="font:400 ' + s + 'px/1.1 \'Fredoka One\',sans-serif;padding:0 4px">' + v + '</b>';
    }
    function dollop(s) { return '<span class="cd-ic" style="width:' + s + 'px;height:' + s * 1.2 + 'px">' + H.who.dollop({ pose: 'idle' }) + '</span>'; }
    function paintAsk() {
      // Smaller pictures until the card's contents fit.
      var s = Math.min(48, askAt.h - 16);
      fillAsk(s);
      while (askBox.scrollWidth > askBox.clientWidth && s > 24) fillAsk(s -= 3);
    }
    function fillAsk(s) {
      var a = ask();
      askBox.innerHTML = '';
      askBox.hidden = false;
      if (sorting) {
        // Every kind there is, on its way to the chart.
        var fishes = kinds.map(function (k) { return '<span class="cd-ic" style="width:' + s * .95 + 'px;height:' + s + 'px">' + fish(k) + '</span>'; }).join('');
        askBox.innerHTML = '<span class="cd-ic" style="display:flex;width:' + s * .95 * kinds.length + 'px;height:' + s + 'px">' + fishes + '</span><span class="cd-ic" style="width:' + s + 'px;height:' + s + 'px"><svg viewBox="0 0 40 40"><path d="M4,20 H30 M22,10 L33,20 L22,30" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="cd-ic" style="width:' + s * 1.3 + 'px;height:' + s + 'px">' + bars('order') + '</span>';
        return;
      }
      if (!a) { askBox.innerHTML = dollop(s * .9) + '<span>?</span>'; return; }
      if (q.kind === 'cards') {
        var back = button('cd-swap', 'swap', 'Choose another card', BACK);
        tapped(back, function () { pick(-1); });
        askBox.append(back);
      }
      var small = q.kind === 'cards' && askAt.w < 460 ? s * .72 : s;
      askBox.insertAdjacentHTML('beforeend', picture(a, small));
      if (q.kind === 'cards') askBox.insertAdjacentHTML('beforeend', '<span class="cd-said' + (wrongSaid ? ' is-wrong' : '') + '">' + dollop(small * .7) + said(a, a.dollop, small * .8) + '</span>');
      var v = a.ask === 'order' ? (order.length ? order.map(function (i) { return mini(i, small * .55); }).join('') : '?')
        : a.ask === 'most' || a.ask === 'fewest' ? (chosen === null ? '?' : mini(chosen, small * .8)) : (typed === '' ? '?' : typed);
      var slot = make('span', 'cd-slot', v); slot.style.fontSize = small * .82 + 'px';
      askBox.append(slot);
    }
    function fishButton(p, k) {
      var b = button('cd-fish' + (p.gone ? ' is-gone' : ''), 'fish' + k, 'Sort a ' + CALLED[kinds[p.col]], worth ? crate(kinds[p.col]) : fish(kinds[p.col]));
      b.disabled = p.gone; dragFish(b, p); ctl.append(b);
    }
    function paintCtl() {
      var w = ctlAt.w, h = ctlAt.h, a = ask();
      ctl.innerHTML = ''; ctl.style.gridTemplateColumns = ''; ctl.style.gridAutoRows = '';
      function grid(cols, cw, ch) { ctl.style.gridTemplateColumns = 'repeat(' + cols + ',' + Math.floor(cw) + 'px)'; ctl.style.gridAutoRows = Math.floor(ch) + 'px'; }
      if (sorting) {
        if (tight && upright) { grid(6, 52, 52); pile.forEach(fishButton); return; }
        var cols = h > w * 1.2 ? 2 : w >= 8 * 64 + 42 ? pile.length : Math.max(3, Math.min(4, Math.ceil(pile.length / 2))), rows = Math.ceil(pile.length / cols);
        var size = Math.max(54, Math.min(100, (w - (cols - 1) * 6) / cols, (h - rows * 6 - 4) / rows));
        grid(cols, size, size);
        pile.forEach(fishButton);
        return;
      }
      if (!a) {
        var up = w > h * 1.5 || (tight && upright), cw = up ? Math.min(230, (w - 16) / 3) : Math.min(340, w - 4), ch = up ? Math.min(190, h - 8) : Math.min(100, Math.max(52, (h - 12) / 3));
        grid(up ? 3 : 1, cw, ch);
        q.cards.forEach(function (c, k) {
          var s = up ? Math.min(46, (cw - 14) / 2.4) : Math.min(46, ch - 20);
          var saidSize = c.ask === 'order' && cw < 190 ? s * .46 : s * .7;
          var b = button('cd-card' + (up ? ' is-up' : ''), 'card' + k, 'Question card ' + (k + 1),
            '<span>' + picture(c, s) + '</span><span class="cd-said">' + dollop(s * .55) + said(c, c.dollop, saidSize) + '</span>');
          tapped(b, function () { pick(k); }); ctl.append(b);
        });
        return;
      }
      if (columnAsk(a)) {
        return;   // the chart itself is tapped: the hand floats over its columns
      }
      // A small upright phone: two rows of six, and the bell is the twelfth.
      if (tight && upright) { grid(6, 52, 52); numberKeys(); return; }
      // Number keys: as big as the room allows.
      var shapes = [[11, 1], [6, 2], [4, 3], [3, 4]], best = null;
      shapes.forEach(function (sh) {
        var s = Math.min(76, Math.floor((w - (sh[0] - 1) * 6) / sh[0]), Math.floor((h - sh[1] * 6 - 2) / sh[1]));
        if (!best || s > best.s) best = { s: s, c: sh[0] };
      });
      var key = Math.max(52, best.s);
      grid(best.c, key, key);
      numberKeys();
    }
    function numberKeys() {
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'x'].forEach(function (d) {
        var b = button('cd-num-key', 'n' + d, d === 'x' ? 'Rub out' : d, d === 'x' ? RUB : d);
        tapped(b, function () { type_(d); }); ctl.append(b);
      });
    }

    function paint() {
      if (dead) return;
      place();
      var had = root.contains(document.activeElement) ? document.activeElement.dataset.k : null;
      if (flying) placedByChild = shown.slice();
      shown = placed.slice();
      if (pairs) paintPairs(); else paintBoard();
      paintRead();
      [].forEach.call(board.querySelectorAll('.cd-col'), function (c) { tapped(c, function () { column(+c.dataset.i); }); });
      paintAsk(); paintCtl();
      if (had) { var f = root.querySelector('[data-k="' + had + '"]:not(:disabled)') || root.querySelector('button:not(:disabled)'); if (f) f.focus({ preventScroll: true }); }
    }

    // ---- where everything goes ----
    // On a small phone the chart comes first: at least half the height, so the rest shrinks.
    function place() {
      var W = innerWidth, Ht = innerHeight;
      upright = Ht >= W; tight = upright ? Ht < 700 : Ht < 420;
      document.body.classList.toggle('cd-small', tight);
      document.body.classList.toggle('cd-tight', tight && upright);
      ctl.style.gap = tight ? (upright ? '1px' : '4px') : ''; ctl.style.justifyContent = tight && upright && sortingOrKeys() ? 'end' : '';
      host.style.display = tight && upright && keysShown() ? 'none' : '';
      var bar = document.querySelector('.hb-bar'), bell = document.querySelector('.hb-bell');
      var tallCard = bigMore && !sorting;
      var top = (bar ? bar.getBoundingClientRect().bottom : 70) + 2, br = bell && bell.getBoundingClientRect(), bellH = br && br.height ? br.height : 96;
      var hx, hy, hw, hh, boardW;
      if (tight && upright) {
        // Two rows of controls at the foot; the bell is in the bottom right corner.
        var cards = !sorting && !ask(), askH0 = tallCard ? 100 : cards ? 44 : 52;
        hh = 52; hw = 40; hx = 6; hy = Ht - 54;
        boardW = W - 16;
        askAt = { x: 8, y: top, w: boardW, h: askH0 };
        ctlAt = cards ? { x: 8, y: Ht - 158, w: W - 16, h: 102 } : { x: 1, y: Ht - 107, w: W - 2, h: keysShown() ? 106 : 52 };
        boardAt = { x: 8, y: top + askH0 + 4, w: boardW, h: ctlAt.y - top - askH0 - 8 };
      } else if (upright) {
        var strip = Math.max(92, Math.min(170, Ht * .13)), askH = tallCard ? 126 : Math.min(80, Math.max(56, Ht * .085)), ctlH = Math.max(W < 360 ? 178 : 128, Math.min(190, Ht * .17));   // very narrow: the keys need three rows
        hh = strip; hw = hh * .77; hx = 6; hy = Ht - strip - 4;
        boardW = Math.min(W - 16, 860);
        askAt = { x: (W - boardW) / 2, y: top, w: boardW, h: askH };
        ctlAt = { x: 8, y: Ht - strip - ctlH - 6, w: W - 16, h: ctlH };
        boardAt = { x: (W - boardW) / 2, y: top + askH + 8, w: boardW, h: ctlAt.y - top - askH - 14 };
      } else {
        var side = Math.max(226, Math.min(290, W * .27)), leftW = W >= 900 ? Math.min(150, W * .13) : Math.max(62, W * .11);
        hw = leftW - 6; hh = hw / .77; hx = 8; hy = Ht - hh - 4;
        var askH2 = tallCard && Ht >= 420 ? 126 : Math.min(84, Math.max(54, Ht * .11));
        var bx = leftW + 8; boardW = Math.min(W - side - bx - 10, 900);
        askAt = { x: bx, y: top, w: boardW, h: askH2 };
        boardAt = { x: bx, y: top + askH2 + 8, w: boardW, h: Ht - top - askH2 - 16 };
        // A short screen: the question goes up between the shell and the speaker, so the chart gets the height.
        if (Ht < 420) {
          var r = document.querySelector('.hb-replay').getBoundingClientRect(), m = document.querySelector('.hb-mute').getBoundingClientRect();
          askAt = { x: r.right + 8, y: 6, w: m.left - r.right - 16, h: r.height };
          boardAt = { x: bx, y: top, w: boardW, h: Ht - top - 4 };
        }
        ctlAt = { x: bx + boardW + 6, y: top, w: W - bx - boardW - 12, h: Ht - top - bellH - 2 };
      }
      put(host, hx, hy, hw, hh);
      put(askBox, askAt.x, askAt.y, askAt.w, askAt.h);
      put(board, boardAt.x, boardAt.y, boardAt.w, boardAt.h);
      put(ctl, ctlAt.x, ctlAt.y, ctlAt.w, ctlAt.h);
    }
    function keysShown() { var a = !sorting && ask(); return !!a && !/most|fewest|order/.test(a.ask); }
    function sortingOrKeys() { return sorting || keysShown(); }
    function resized() { paint(); }
    window.addEventListener('resize', resized);
    paint();

    // ---- showing why ----
    function why(a) {
      if (a.ask === 'more') { pairs = a.of[0] === undefined ? null : [a.of[0], a.of[1]]; paint(); return; }
      badges = true;
      if (a.ask === 'howmany') lit = [a.of[0]];
      else if (a.ask === 'altogether') { lit = null; }
      else lit = null;
      paint();
      if (a.ask === 'howmany' && type === 'table') { help = true; paint(); }
    }
    function truth(a) { return q.kind === 'cards' ? Q.answer({ kind: 'cards', chart: q.chart, kinds: q.kinds, counts: q.counts, worth: q.worth, cards: [a] }).value : Q.answer(q); }
    function marks() {
      var a = ask(), v = a.ask, right = truth(a);
      typed = ''; chosen = null; order = [];
      if (v === 'most' || v === 'fewest') chosen = right; else if (v === 'order') order = right.slice(); else typed = String(right);
    }
    function enter(a) {
      finishSort();
      if (q.kind === 'cards') { if (card !== a.card) pick(a.card); a = { ask: q.cards[a.card].ask, v: a.value }; }
      else a = { ask: q.ask, v: a };
      function press(k) { var b = root.querySelector('[data-k="' + k + '"]'); if (b) b.click(); }
      if (a.ask === 'most' || a.ask === 'fewest') press('col' + a.v);
      else if (a.ask === 'order') { order.slice().forEach(function (i) { press('col' + i); }); a.v.forEach(function (i) { press('col' + i); }); }
      else { if (a.v % 1) a.v = Math.ceil(a.v) + 10; while (typed) press('nx'); String(a.v).split('').forEach(function (d) { press('n' + d); }); }
    }

    // ---- WATCH ME and the helping hand ----
    function key(k) { return root.querySelector('[data-k="' + k + '"]'); }
    function colEl(i) { return board.querySelector('[data-k="col' + i + '"]'); }
    function itemsOf(i) { return [].slice.call(colEl(i).querySelectorAll('.cd-item')); }
    function topOf(i) { var l = itemsOf(i); return l[l.length - 1] || colEl(i).querySelector('.cd-num-big') || colEl(i); }
    // What item k of column i counts up to: one each, five a gate, or the picture's worth.
    function upTo(i, k) { return type === 'tallies' && !help ? Math.min(q.counts[i], k * 5 + 5) : total(i, k + 1); }
    // What has been read off so far lights up, each with its running number.
    function paintRead() {
      if (pairs) {
        var more = [].slice.call(board.querySelectorAll('.cd-item.is-extra')), t = 0;
        more.slice(0, extras).forEach(function (e) {
          t += +e.dataset.v;
          board.append(numAt(t, e.offsetLeft + e.offsetWidth - 14, e.offsetTop + e.offsetHeight / 2 - 13));
        });
        return;
      }
      Object.keys(read).forEach(function (i) {
        var col = colEl(i), items = itemsOf(+i), num = col.querySelector('.cd-num-big');
        if (num) { num.classList.add('is-lit'); return; }
        items.slice(0, read[i]).forEach(function (e, k) {
          e.classList.add('is-lit');
          if (!counted && k < items.length - 1) return;    // a glance: just how high it goes
          var size = Math.max(13, Math.min(20, e.offsetHeight * .6));
          var t = numAt(upTo(+i, k), Math.min(col.clientWidth - size * 2, e.offsetLeft + e.offsetWidth - size * .7), e.offsetTop + (e.offsetHeight - size * 1.6) / 2);
          t.style.fontSize = size + 'px'; col.append(t);
        });
      });
    }
    function later(ms, fn) { setTimeout(function () { if (!dead) fn(); }, ms); }
    function lookAt(cols) { cols.forEach(function (i) { read[i] = 99; }); paint(); }
    // Count up one column, bottom to top, the hand going up with it.
    function countUp(i) {
      var items = itemsOf(i), num = colEl(i).querySelector('.cd-num-big');
      if (num) return { el: num, ms: 900, act: function () { lookAt([i]); H.sayNumber(q.counts[i]); } };
      var each = 500;
      return { el: items[0], to: items[items.length - 1], ms: items.length * each + 300, act: function () {
        counted = true;
        items.forEach(function (e, k) { later(k * each, function () { read[i] = k + 1; paint(); H.sayNumber(upTo(i, k)); }); });
      } };
    }
    // Moves that only read the chart, so that the answer is seen to come from it. WATCH ME only.
    function reading(a) {
      var all = kinds.map(function (x, i) { return i; }), i;
      if (!asked) { asked = true; return { el: askBox, ms: 900, act: function () { popAsk(); if (a.ask === 'order') lookAt(all); } }; }
      if (a.ask === 'howmany' && !sumRead) { sumRead = true; return countUp(a.of[0]); }
      if (a.ask === 'most' || a.ask === 'fewest' || a.ask === 'altogether') {
        i = Object.keys(read).length;
        if (i < n) return { el: topOf(i), ms: a.ask === 'altogether' ? 500 : 100, act: function () { lookAt([i]); H.sayNumber(q.counts[i]); } };
      }
      if (a.ask === 'more') {
        if (!pairs) return { el: colEl(a.of[0]), ms: 1100, act: function () { pairs = a.of.slice(); paint(); } };
        var extra = [].slice.call(board.querySelectorAll('.cd-item.is-extra'));
        if (!sumRead) {
          sumRead = true;
          return { el: extra[0], to: extra[extra.length - 1], ms: extra.length * 500 + 300, act: function () {
            var t = 0;
            extra.forEach(function (e, k) { t += +e.dataset.v; var so = t; later(k * 500, function () { extras = k + 1; paint(); H.sayNumber(so); }); });
          } };
        }
      }
      // A card: is what Dollop said right? A question mark if not.
      if (q.kind === 'cards' && !judged) {
        judged = true;
        return { el: askBox.querySelector('.cd-said'), ms: 900, act: function () { wrongSaid = JSON.stringify(a.dollop) !== JSON.stringify(truth(a)); paint(); } };
      }
      return null;
    }
    // The next single move from wherever things stand.
    function step() {
      if (dead || running) return false;
      var i;
      if (sorting) {
        var k = 0; while (pile[k].gone) k++;
        var move = { el: key('fish' + k), to: colEl(pile[k].col) };
        if (!ctx.watching) return move;
        // One by itself to show how, then the rest of them in a quick run.
        if (!dragged && q.kind !== 'cards') { dragged = true; move.act = function () { sortOne(pile[k]); }; move.ms = 400; return move; }
        var rest = pile.filter(function (p) { return !p.gone; });
        move.ms = rest.length * 200 + 600;
        move.act = function () { running = true; rest.forEach(function (p, j) { later(j * 200, function () { sortOne(p); if (j === rest.length - 1) running = false; }); }); };
        return move;
      }
      var a = ask();
      if (!a) return key('card0');
      if (ctx.watching) { var look = reading(a); if (look) return look; }
      var right = truth(a);
      if (a.ask === 'most' || a.ask === 'fewest') return chosen === right ? null : colEl(right);
      if (a.ask === 'order') {
        if (order.some(function (c, j) { return c !== right[j]; })) return colEl(order[order.length - 1]);
        return order.length < n ? colEl(right[order.length]) : null;
      }
      var want = String(right);
      if (typed === want) return null;
      return key(want.indexOf(typed) === 0 ? 'n' + want[typed.length] : 'nx');
    }
    // The part of the chart the answer comes from.
    function match() {
      var a = ask(); if (!a || sorting) return null;
      var all = [].slice.call(board.querySelectorAll('.cd-col'));
      if (pairs) return [].slice.call(board.querySelectorAll('.cd-item.is-extra'));
      if (a.ask === 'howmany') return colEl(a.of[0]);
      if (a.ask === 'more') return a.of.map(colEl);
      if (a.ask === 'most' || a.ask === 'fewest') return chosen === null ? all : colEl(chosen);
      return all;
    }

    var view = {
      answer: answer,
      step: step,
      goal: function () { return askBox; },
      match: match,
      // Altogether is the one that adds as it goes.
      tally: function () {
        var a = !sorting && ask();
        if (!a || a.ask !== 'altogether') return null;
        return sum(Object.keys(read).map(function (i) { return q.counts[i]; })) || null;
      },
      tallyAt: function () { return askBox; },
      right: function () { pose('happy'); board.classList.add('is-right'); return wait(500); },
      slip: function (v) {
        if (!q.cards && columnAsk(ask())) {
          var right = Q.answer(q);
          if (q.ask === 'order') { var k = 0; while (v[k] === right[k]) k++; miss = { col: v[k], right: right[k] }; }
          else miss = { col: v, right: right };
        }
        pose('oops'); why(ask());
        return wait(2600);
      },
      mend: function () {
        var p = new Promise(function (ok) { mended = ok; });
        typed = ''; chosen = null; order = []; since = 0; paint(); pose('idle');
        return p;
      },
      help: function () { help = true; paint(); },
      reveal: function () {
        finishSort();
        if (q.kind === 'cards' && card < 0) pick(0);
        pose('point'); pairs = null; miss = null; why(ask());
        return wait(3500).then(function () { if (dead) return; pairs = null; badges = ask().ask !== 'order'; marks(); paint(); pose('happy'); return wait(2500); });
      },
      ghost: function () {
        document.body.classList.remove('cd-hover');
        if (sorting) {
          var k = 0; while (pile[k] && pile[k].gone) k++;
          return [root.querySelector('[data-k="fish' + k + '"]'), pile[k] && board.querySelector('[data-k="col' + pile[k].col + '"]')];
        }
        var a = ask(), bell = document.querySelector('.hb-bell');
        if (!a) return [root.querySelector('[data-k="card0"]')];
        if (answer() !== null && !mended) return [bell];
        if (a.ask === 'howmany') return [board.querySelector('[data-k="col' + a.of[0] + '"]')];
        function at(i) { return board.querySelector('[data-k="col' + i + '"]'); }
        if (columnAsk(a)) {
          // Mending: the answer has been shown, so point at what to tap.
          if (mended && miss) {
            var right = Q.answer(q), k = 0;
            if (a.ask !== 'order') return [at(right)];
            while (k < order.length && order[k] === right[k]) k++;
            return [at(k < order.length ? order[k] : right[k])];
          }
          // Otherwise it floats over every column, never pressing: that is where to tap, not which.
          document.body.classList.add('cd-hover');
          return kinds.map(function (x, i) { return at(i); });
        }
        document.body.classList.add('cd-hover');
        return [askBox];   // any column or number it pointed at would be an answer
      },
      key: function (e) {
        if (/^[0-9]$/.test(e.key)) type_(e.key);
        else if (e.key === 'Backspace') { e.preventDefault(); type_('x'); }
      },
      destroy: function () { dead = true; document.body.classList.remove('cd-tight', 'cd-small', 'cd-hover'); window.removeEventListener('resize', resized); },
      test: {
        right: function () { enter(Q.answer(q)); },
        wrong: function () { enter(Q.slip(q)); },
        mend: function () { enter(Q.answer(q)); }
      }
    };
    return view;
  }

  // ---- pictures for the cover and between ----
  function stage(el) {
    var t = make('div', 'cd-tale'); el.append(t);
    var W = innerWidth, Ht = innerHeight, floor = Ht * (Ht > W ? .76 : Ht < 420 ? .7 : .81), u = Math.min(W / 5.8, (floor - Ht * .14) / 6, 130);
    function add(html, x, y, w, h, cls) { var d = make('div', cls || '', html); put(d, x, y, w, h); t.append(d); return d; }
    return {
      W: W, H: Ht, u: u, floor: floor, add: add,
      who: function (name, x, w, pose, flip) { return add(H.who[name]({ pose: pose || 'idle', flip: flip }), x - w / 2, floor - w * 1.3, w, w * 1.3); },
      // A stack of n crates on the floor, centred on x, with a gap (in crates) between, held up on two sticks.
      stack: function (n, x, gap, kind) {
        var ch = u * .8, cw = u, list = [];
        for (var i = 0; i < n; i++) {
          var y = floor - (i + 1) * ch - i * gap * ch, posts = [];
          if (i && gap) [.12, .8].forEach(function (f) { posts.push(add('', x - cw / 2 + cw * f, y + ch - 2, cw * .08, gap * ch + 4, 'cd-post')); });
          list.push({ box: add(crate(kind), x - cw / 2, y, cw, ch), posts: posts, i: i });
        }
        return { close: function () { list.forEach(function (c) { c.box.style.top = floor - (c.i + 1) * ch + 'px'; c.posts.forEach(function (p) { p.style.opacity = 0; }); }); } };
      }
    };
  }
  function cover(el) {
    var s = stage(el), u = s.u * 1.1, W = s.W, fw = Math.min(u * 2.2, W * .34);
    // A leaning tower of the day's catch, one of each, and a boot.
    ['herring', 'plaice', 'puffer', 'angel'].forEach(function (kind, i) { s.add(crate(kind), W * .64 - u / 2 + [0, u * .16, -u * .06, u * .2][i], s.floor - (i + 1) * u * .8, u, u * .8); });
    s.add(P.boot(), W * .64 - u * .4, s.floor - u * 3.2 - u * .66, u, u * .72);
    s.who('fettle', W * .32, fw, 'joke');
  }
  function cheer(el, stopNo, champ) {
    var s = stage(el), W = s.W, u = s.u, fw = Math.min(u * 2, W * .3);
    s.stack(5, W * .72, 0, 'herring');
    s.add(P.trophy(), W * .72 - u * .35, s.floor - u * 4 - u * .86, u * .7, u * .86);
    s.who('snick', W * .5, fw * .8, 'happy', true);
    s.who('fettle', W * .26, fw, champ ? 'joke' : 'happy');
  }

  H.play({
    game: {
      id: 'catch-of-the-day', title: 'Catch of the Day', who: 'fettle', place: 'market',
      cover: cover, show: show,
      // Each kind of question is its own turn. On a picture chart a number is read in twos, fives or tens: new again.
      task: function (q) {
        if (q.kind === 'cards') return 'cards';
        return (q.chart === 'pictures' && /howmany|altogether|more/.test(q.ask) ? 'pictures-' : '') + q.ask;
      },
      sample: function (q) {
        var pictures = q.chart === 'pictures', w = q.worth || 1;
        var counts = pictures ? [1, 3, 2].map(function (x) { return x * w; }) : [2, 4, 3];
        if (q.chart === 'tallies') counts = [3, 7, 2];   // past five, so that a gate is read
        // Pictures of ten: the three together must stay at 50 or under.
        if (w === 10 && (q.ask === 'altogether' || q.kind === 'cards')) counts = [10, 20, 10];
        var s = { kind: q.kind, chart: q.chart, kinds: ['herring', 'crab', 'starfish'], counts: counts };
        if (pictures) { s.worth = w; s.pictures = counts.map(function (c) { return c / w; }); }
        if (q.kind === 'cards') s.cards = [{ ask: 'howmany', of: [1], dollop: counts[1] + 1 }, { ask: 'most', dollop: 0 }, { ask: 'altogether', dollop: sum(counts) + 1 }];
        else { s.ask = q.ask; if (q.ask === 'howmany') s.of = [1]; if (q.ask === 'more') s.of = [1, 0]; }
        return s;
      },
      prompt: function (q) {
        if (q.kind === 'cards') return 'your-turn';
        return { howmany: 'how-many', most: 'most', fewest: 'fewest', order: ['fewest', 'to', 'most'], altogether: 'how-many', more: ['how-many', 'more'] }[q.ask];
      },
      between: function (el) { cheer(el); return 2400; },
      finish: function (el) { cheer(el, 0, true); }
    },
    questions: Q
  });
})();
