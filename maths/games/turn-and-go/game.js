// Turn and Go: lay picture cards, ring the bell, and watch Fettle row them. Stops 20 and 33.
(function () {
  var H = window.HARBOUR, Q = window.TURN_AND_GO_QUESTIONS;
  var params = new URLSearchParams(location.search), stop = +params.get('stop');
  if (stop !== 20 && stop !== 33) { params.set('stop', 20); history.replaceState(null, '', '?' + params); }
  var INK = '#2b2250', STEP = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  var TURNS = ['quarter', 'half', 'three-quarter', 'whole'];

  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function svg(inner, box) { return '<svg viewBox="' + (box || '0 0 100 100') + '" aria-hidden="true">' + inner + '</svg>'; }
  function st(w, c) { return ' stroke="' + (c || INK) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function at(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; }

  // ---- drawings the kit has not got ----
  var ROCK = svg('<ellipse cx="50" cy="78" rx="44" ry="13" fill="#fff" opacity=".8"/><path d="M12,74 Q8,42 34,34 Q46,12 66,26 Q92,34 89,74 Q52,90 12,74 Z" fill="#9aa5bd"' + st(4) + '/><path d="M24,56 q8,-14 22,-14 M62,40 q10,6 12,16" fill="none"' + st(4, '#fff') + '/><path d="M89,74 Q52,90 12,74 Q48,74 70,54 Z" fill="' + INK + '" opacity=".18"/>');
  // The point ahead of the bows, and a ring round the red mitten: both turn with the boat.
  var NOSE = svg('<g class="tg-nose"><path d="M76,2 L90,-13 L104,2" fill="none"' + st(13) + '/><path d="M76,2 L90,-13 L104,2" fill="none"' + st(7, '#ffd02e') + '/><g class="tg-mitt"><circle cx="123" cy="91" r="24" fill="none"' + st(11) + '/><circle cx="123" cy="91" r="24" fill="none"' + st(6, '#ffe27a') + '/></g></g>', '0 0 180 180');
  // How much of a whole turn, with a curved arrow when the way matters.
  function pie(n, way) {
    var s = '<circle cx="50" cy="50" r="34" fill="#fff"' + st(4) + '/>';
    if (n === 4) s += '<circle cx="50" cy="50" r="34" fill="#ffb13d"' + st(4) + '/>';
    else if (n) { var end = [[84, 50], [50, 84], [16, 50]][n - 1]; s += '<path d="M50,50 V16 A34,34 0 ' + (n > 2 ? 1 : 0) + ' 1 ' + end + ' Z" fill="#ffb13d"' + st(4) + '/>'; }
    s += '<path d="M50,16 V84 M16,50 H84" fill="none"' + st(2) + '/>';
    if (way) s += '<g' + (way === 'anticlockwise' ? ' transform="matrix(-1 0 0 1 100 0)"' : '') + '><path d="M58,5 A46,46 0 0 1 93,37" fill="none"' + st(7) + '/><path d="M82,34 L96,49 L103,29 Z" fill="' + INK + '"' + st(3) + '/></g>';
    return svg(s);
  }
  function cardArt(c) {
    return c === 'R' || c === 'L' ? H.props.card({ turn: 1, way: c === 'R' ? 'clock' : 'anti' })
      : H.props.card({ move: c === 'B' ? 'back' : 'forward', n: +c.slice(1) || 1 });
  }
  function cardName(c) { return c === 'R' ? 'quarter turn clockwise' : c === 'L' ? 'quarter turn anticlockwise' : c === 'B' ? 'back 1' : 'forward ' + (+c.slice(1) || 1); }
  // Where the buoy goes, as a little picture: the rock or rocks and the buoy.
  function whereArt(where) {
    function put(art, x, y, s) { return art.replace('<svg ', '<svg x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" '); }
    var spots = { above: [[30, 58], [30, 2]], below: [[30, 2], [30, 58]], left: [[58, 30], [2, 30]], right: [[2, 30], [58, 30]], between: [[-2, 30], [32, 30], [66, 30]] }[where];
    var buoy = function (p, s) { return put(H.props.buoy(), p[0], p[1], s); };
    var frame = { above: '26 0 48 100', below: '26 0 48 100', left: '0 26 100 48', right: '0 26 100 48', between: '-4 28 110 40' }[where];
    return svg(where === 'between' ? put(ROCK, spots[0][0], spots[0][1], 36) + buoy(spots[1], 36) + put(ROCK, spots[2][0], spots[2][1], 36)
      : put(ROCK, spots[0][0], spots[0][1], 40) + buoy(spots[1], 40), frame);
  }

  // ---- one card on the water: null if it runs into a rock or the edge ----
  function go(q, size, b, card) {
    if (card === 'R' || card === 'L') return { x: b.x, y: b.y, deg: b.deg + (card === 'R' ? 90 : -90), ok: true };
    var back = card === 'B', f = (((b.deg / 90) % 4) + 4 + (back ? 2 : 0)) % 4, x = b.x, y = b.y;
    for (var i = 0; i < (+card.slice(1) || 1); i++) {
      var nx = x + STEP[f][0], ny = y + STEP[f][1];
      if (nx < 0 || ny < 0 || nx >= size || ny >= size || (q.rocks || []).some(function (p) { return p[0] === nx && p[1] === ny; }))
        return { x: x, y: y, deg: b.deg, ok: false, bump: [STEP[f][0] * .28, STEP[f][1] * .28] };
      x = nx; y = ny;
    }
    return { x: x, y: y, deg: b.deg, ok: true };
  }
  // The one change that puts a route right; else the shortest right answer.
  function fix(q, cards) {
    var deck = q.deck || (q.kind === 'turn' ? ['R', 'L'] : ['F', 'B']);
    for (var i = 0; i <= cards.length; i++) {
      var tries = [];
      if (i < cards.length) { tries.push(cards.slice(0, i).concat(cards.slice(i + 1))); deck.forEach(function (c) { tries.push(cards.slice(0, i).concat(c, cards.slice(i + 1))); }); }
      deck.forEach(function (c) { tries.push(cards.slice(0, i).concat(c, cards.slice(i))); });
      for (var j = 0; j < tries.length; j++) if (Q.isRight(q, tries[j])) return tries[j];
    }
    return Q.answer(q);
  }

  var shown = {};      // the first move is shown once for each stage

  // ============================================================ one question
  function show(el, q, ctx) {
    var root = make('div', 'tg'), dead = false, locked = false, mending = null, cards = [], chosen = null, spot = null, L = {};
    var kind = q.kind, hasCards = kind === 'move' || kind === 'turn' || kind === 'route';
    var size = q.size || 3, mid = kind === 'turn' || kind === 'angles';
    var home = kind === 'move' || kind === 'route' ? { x: q.boat.x, y: q.boat.y, deg: q.boat.face * 90 } : mid ? { x: 1, y: 1, deg: q.face * 90 } : null;
    var deck = kind === 'route' ? q.deck : kind === 'move' ? ['F', 'B'] : kind === 'turn' ? ['L', 'R'] : [];
    var max = kind === 'route' ? q.max : kind === 'move' ? 4 : 5;
    var demo = !!(ctx.watching || ctx.helping);       // Watch me, or Your turn
    var stageKey = ctx.stop + ':' + ctx.stage, firstLook = !shown[stageKey];
    if (!demo) shown[stageKey] = 1;
    el.append(root);
    function add(tag, cls, html, into) { var e = make(tag, cls, html); (into || root).append(e); return e; }
    function btn(cls, label, html, into) { var b = add('button', cls, html, into); b.type = 'button'; b.setAttribute('aria-label', label); return b; }

    // ---- the water ----
    var board = add('div', 'tg-board'), cells = [], lines, boat, chest, buoy, pos;
    board.setAttribute('role', 'group');
    board.setAttribute('aria-label', 'Water, ' + size + ' squares by ' + size + (home ? '. The boat points ' + ['up', 'right', 'down', 'left'][home.deg / 90] : ''));
    function rockAt(x, y) { return (q.rocks || []).some(function (p) { return p[0] === x && p[1] === y; }); }
    function pc(v) { return v * 100 / size + '%'; }
    function cellBox(e, x, y, k) { k = k || 1; e.style.left = pc(x - (k - 1) / 2); e.style.top = pc(y - (k - 1) / 2); e.style.width = e.style.height = pc(k); }
    for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) (function (x, y) {
      var tap = kind === 'buoy' && !rockAt(x, y);
      var c = tap ? btn('tg-cell', 'Square ' + (x + 1) + ' across, ' + (y + 1) + ' down', '', board) : add('div', 'tg-sq', '', board);
      cellBox(c, x, y); cells[y * size + x] = c;
      if (tap) c.addEventListener('click', function () { drop(x, y); });
    })(x, y);
    (q.rocks || []).forEach(function (p) { var r = add('div', 'tg-thing', ROCK, board); cellBox(r, p[0], p[1]); r.setAttribute('role', 'img'); r.setAttribute('aria-label', 'rock'); });
    if (kind === 'route') { chest = add('div', 'tg-thing', H.props.chest(), board); cellBox(chest, q.chest[0], q.chest[1], .96); }
    lines = add('div', 'tg-lines', '', board);
    if (home) {
      boat = add('div', 'tg-boat', '<div>' + H.props.rowboat({ turn: home.deg }) + '</div><div>' + NOSE + '</div>', board);
      boat.querySelector('.tg-nose').style.cssText = 'transform-origin:90px 90px';
      place(home, 0);
    }
    function place(p, ms) {
      pos = p;
      boat.style.transitionDuration = (ms || 0) + 'ms';
      cellBox(boat, p.x, p.y, 1.3);
      boat.querySelectorAll('.hb-turns,.tg-nose').forEach(function (g) { g.style.transform = 'rotate(' + p.deg + 'deg)'; });
    }

    // ---- marks on the water: wakes, lit squares, right angles ----
    var marks = { taken: '', need: '', corners: '', help: '' };
    function draw() {
      lines.innerHTML = svg(marks.help + marks.need + marks.taken + marks.corners, '0 0 ' + size + ' ' + size);
    }
    function path(pts, colour, off, dash) {
      var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + (p.x + .5 + off) + ',' + (p.y + .5 + off); }).join(' ');
      var end = pts[pts.length - 1];
      return '<path d="' + d + '" fill="none"' + st(.15) + ' stroke-dasharray="' + (dash || 'none') + '"/><path d="' + d + '" fill="none"' + st(.085, colour) + ' stroke-dasharray="' + (dash || 'none') + '"/>' +
        '<circle cx="' + (end.x + .5 + off) + '" cy="' + (end.y + .5 + off) + '" r=".13" fill="' + colour + '"' + st(.04) + '/>';
    }
    function trail(list) {
      var p = { x: home.x, y: home.y, deg: home.deg }, pts = [p];
      for (var i = 0; i < list.length; i++) { p = go(q, size, p, list[i]); if (p.x !== pts[pts.length - 1].x || p.y !== pts[pts.length - 1].y) pts.push(p); if (!p.ok) break; }
      return { pts: pts, end: p };
    }
    // Right angle number i of a turn from the start heading: a square corner and its number.
    function corner(i, way, numbered) {
      var f = home.deg / 90, a = (f + way * i + 4) % 4, b = (f + way * (i + 1) + 8) % 4, c = 1.5;
      var u = STEP[a], v = STEP[b], k = .5;
      var px = function (m, n) { return (c + u[0] * m + v[0] * n) + ',' + (c + u[1] * m + v[1] * n); };
      return '<path d="M' + px(0, 0) + ' L' + px(1.2, 0) + ' M' + px(0, 0) + ' L' + px(0, 1.2) + '" fill="none"' + st(.05) + '/>' +
        '<path d="M' + px(k + .35, 0) + ' L' + px(k + .35, k + .35) + ' L' + px(0, k + .35) + '" fill="none"' + st(.11) + '/><path d="M' + px(k + .35, 0) + ' L' + px(k + .35, k + .35) + ' L' + px(0, k + .35) + '" fill="none"' + st(.06, '#ffe27a') + '/>' +
        (numbered ? '<circle cx="' + (c + u[0] * 1.05 + v[0] * 1.05) + '" cy="' + (c + u[1] * 1.05 + v[1] * 1.05) + '" r=".25" fill="#fff8ea"' + st(.05) + '/><text x="' + (c + u[0] * 1.05 + v[0] * 1.05) + '" y="' + (c + u[1] * 1.05 + v[1] * 1.05 + .12) + '" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size=".34" fill="' + INK + '">' + (i + 1) + '</text>' : '');
    }

    // ---- what is asked ----
    var sign = null, words = '';
    if (kind === 'buoy') words = q.where;
    else if (kind === 'move') words = q.way + ' ' + q.steps;
    else if (kind === 'turn') words = q.turn + ' turn';
    else if (kind === 'angles') words = q.turn + ' turn ' + q.way;
    if (kind !== 'route') {
      sign = add('div', 'tg-sign', '<div class="tg-art">' + (kind === 'buoy' ? whereArt(q.where) : kind === 'move' ? H.props.card({ move: q.way === 'forwards' ? 'forward' : 'back', n: q.steps }) :
        kind === 'turn' ? pie(q.quarters) : pie(TURNS.indexOf(q.turn) + 1, q.way)) + '</div><b></b>');
      sign.querySelector('b').textContent = words;
      sign.setAttribute('role', 'img'); sign.setAttribute('aria-label', words + (kind === 'angles' ? '. How many right angles?' : ''));
    }

    // ---- the cards ----
    var deckBtns = [], slots = [], track = [], nums = [];
    deck.forEach(function (c) {
      var b = btn('tg-card tg-deck', 'Add card: ' + cardName(c), cardArt(c));
      b.addEventListener('click', function () {
        if (locked) return;
        if (cards.length >= max) { wobble(track[max - 1]); return; }
        cards.push(c); H.noise('tick'); changed();
      });
      deckBtns.push({ c: c, el: b });
    });
    if (hasCards) for (var i = 0; i < max; i++) slots.push(add('div', 'tg-slot'));
    // On the longer routes the next empty card place glows, and the hand takes a first card to it.
    var guided = ctx.stop === 33 && ctx.stage > 1 && hasCards, carried = null;
    function glow() { if (guided) slots.forEach(function (s, i) { s.classList.toggle('is-next', i === cards.length); }); }
    function uncarry() { if (carried) carried.remove(); carried = null; }
    function carry(from, to, c) {
      uncarry();
      var e = carried = add('div', 'tg-carry', cardArt(c));
      e.setAttribute('aria-hidden', 'true');
      at(e, from.offsetLeft, from.offsetTop, from.offsetWidth, from.offsetHeight);
      // in step with the kit's hand: it reaches the card, taps, then moves on
      setTimeout(function () { if (e.isConnected) at(e, to.offsetLeft, to.offsetTop, to.offsetWidth, to.offsetHeight); }, 1150);
      setTimeout(function () { e.remove(); }, 2600);
    }
    window.addEventListener('pointerdown', uncarry, true); window.addEventListener('keydown', uncarry, true);
    glow();
    function wobble(e) { if (!e) return; e.classList.remove('tg-wob'); void e.offsetWidth; e.classList.add('tg-wob'); }
    function drawTrack() {
      track.forEach(function (b) { b.remove(); });
      track = cards.map(function (c, i) {
        var b = btn('tg-card tg-laid', 'Card ' + (i + 1) + ': ' + cardName(c) + '. Take it away', cardArt(c));
        b.addEventListener('click', function () { if (locked) return; cards.splice(i, 1); H.noise('tick'); changed(); });
        return b;
      });
      placeTrack(); glow();
    }
    function placeTrack() { track.forEach(function (b, i) { if (L.slots) { var s = L.slots[i]; at(b, s.x, s.y, s.w, s.h); } }); }
    function changed() {
      if (boat && !locked) place(home, 0);
      marks.corners = ''; if (!mending) { marks.taken = ''; marks.need = ''; }
      drawTrack(); preview(); draw();
      if (mending && Q.isRight(q, cards)) return mended();
      ctx.changed();
    }
    if (kind === 'angles') [1, 2, 3, 4].forEach(function (n) {
      var b = btn('tg-num', n + (n > 1 ? ' right angles' : ' right angle'), '<span>' + n + '</span>' +
        '<svg viewBox="0 0 ' + n * 18 + ' 18" style="height:18px;max-width:92%;width:' + n * 20 + 'px" aria-hidden="true">' + Array.from({ length: n }, function (_, i) { return '<path d="M' + (i * 18 + 3) + ',2 V15 H' + (i * 18 + 16) + ' M' + (i * 18 + 3) + ',9 h6 v6" fill="none"' + st(2.4) + '/>'; }).join('') + '</svg>');
      b.addEventListener('click', function () {
        if (locked) return;
        chosen = n; H.noise('tick'); nums.forEach(function (o) { o.el.classList.toggle('is-on', o.n === n); });
        if (mending && Q.isRight(q, n)) return mended();
        ctx.changed();
      });
      nums.push({ n: n, el: b });
    });
    function drop(x, y) {
      if (locked) return;
      spot = [x, y];
      if (!buoy) { buoy = add('div', 'tg-thing tg-over', H.props.buoy(), board); buoy.style.zIndex = 4; }
      cellBox(buoy, x, y, .9);
      H.noise('tick');
      if (mending && Q.isRight(q, spot)) return mended();
      ctx.changed();
    }
    function overRow() {      // a spot in the middle of the row of cards, for the hand
      var e = root.querySelector('.tg-over-row') || add('div', 'tg-over-row'), x = 0, y = 0;
      deckBtns.forEach(function (d) { x += (d.el.offsetLeft + d.el.offsetWidth / 2) / deckBtns.length; y += (d.el.offsetTop + d.el.offsetHeight / 2) / deckBtns.length; });
      e.style.left = x + 'px'; e.style.top = y + 'px';
      return e;
    }
    function mended() { var done = mending; mending = null; locked = true; if (done) done(); }

    // ---- everything to scale ----
    function fit(n, x, y, w, h, most) {       // n card places in a box, as big as they go
      var best = null;
      for (var cols = 1; cols <= n; cols++) {
        var rows = Math.ceil(n / cols), cw = w / cols, ch = h / rows, score = Math.min(cw, ch, Math.max(56, ch / 1.3));
        if (!best || score > best.score + .5) best = { cols: cols, rows: rows, cw: cw, ch: ch, score: score };
      }
      var iw = Math.min(best.cw - 3, most), ih = Math.min(best.ch - 3, iw * 1.3);
      var cellW = iw + 6, cellH = ih + 6, out = [];
      var x0 = x + (w - Math.min(w, cellW * best.cols)) / 2, y0 = y + (h - Math.min(h, cellH * best.rows)) / 2;
      cellW = Math.min(cellW, w / best.cols); cellH = Math.min(cellH, h / best.rows);
      for (var i = 0; i < n; i++) out.push({ x: x0 + (i % best.cols) * cellW + (cellW - iw) / 2, y: y0 + Math.floor(i / best.cols) * cellH + (cellH - ih) / 2, w: iw, h: ih });
      return out;
    }
    function box(e, b) { at(e, b.x, b.y, b.w, b.h); }
    function signAt(x, y, w, h) {
      if (!sign) return;
      at(sign, x, y, w, h);
      var b = sign.querySelector('b'), art = sign.querySelector('.tg-art');
      var long = Math.max.apply(null, words.split(' ').map(function (s) { return s.length; }));
      var view = art.querySelector('svg').getAttribute('viewBox').split(' '), ratio = kind === 'buoy' ? view[2] / view[3] : kind === 'move' ? 130 / 170 : 1;
      var aw = Math.min(w * .5, (h - 14) * ratio), tall = h > w * .7 || (w - aw - 24) / (long * .6) < 17;
      var ah = tall ? Math.min(h * .7, (w - 20) / ratio) : aw / ratio;
      if (tall) {      // leave room for every line of words under the picture
        var per = Math.floor((w - 16) / (Math.max(14, Math.min(22, (w - 16) / (long * .6))) * .6)), rows = 1, run = 0;
        words.split(' ').forEach(function (s) { if (run && run + 1 + s.length > per) { rows++; run = s.length; } else run += (run ? 1 : 0) + s.length; });
        if (rows > 1) ah = Math.min(ah, h - 22 - rows * 1.1 * Math.max(14, Math.min(22, (w - 16) / (long * .6))));
      }
      sign.classList.toggle('is-tall', tall);
      art.style.height = ah + 'px'; art.style.width = ah * ratio + 'px';
      var f = tall ? Math.min(30, (w - 16) / (long * .6), (h - ah - 14) / (1.1 * (rows > 1 ? rows : 2))) : Math.min(30, h * .3, (w - aw - 24) / (long * .6));
      b.style.fontSize = Math.max(14, f) + 'px';
    }
    function layout() {
      var W = el.clientWidth, Hh = el.clientHeight, m = 16, side;
      if (!W || !Hh) return;
      var n = deck.length || nums.length;
      if (W > Hh * 1.15) {
        side = Math.min(Hh - 12, W - 2 * 150 - 26);
        var gx = (W - side) / 2, col = Math.min(330, gx - 17);
        at(board, gx, (Hh - side) / 2, side, side);
        var lx = gx - 13 - col, sh = !sign ? 0 : deck.length ? Math.min(Hh * .42, col * 1.1) : Math.min(Hh - 8, col * 1.1);
        signAt(lx, deck.length ? 4 : (Hh - sh) / 2, col, sh);
        var rx = gx + side + 13, rw = Math.min(col, W - rx - 2);
        if (deck.length) fit(deck.length, lx, sh + 8, col, Hh - sh - 10, 130).forEach(function (s, i) { box(deckBtns[i].el, s); });
        if (nums.length) fit(4, rx, 4, rw, Hh - 88, 130).forEach(function (s, i) { box(nums[i].el, s); });
        L.slots = hasCards ? fit(max, rx, 2, rw, Math.max(120, Hh - 86), 110) : null;
      } else {
        var signH = sign ? Math.max(58, Math.min(130, Hh * .15)) : 0;
        var cw = Math.max(52, Math.min(100, (W - 8) / 4 - 6, Hh * .105));
        var trackRows = hasCards ? (max * 56 > W ? 2 : 1) : 0, sw = Math.min(66, W / Math.ceil(max / (trackRows || 1)) - 6);
        var trackH = trackRows * (Math.min(sw * 1.3, cw * 1.3) + 8);
        var deckRows = deck.length > 4 ? 2 : n ? 1 : 0, deckH = deckRows * (Math.max(58, cw * 1.15) + 8) + (nums.length ? 8 : 0);
        side = Math.min(W - 28, Hh - signH - trackH - deckH - 3 * m);
        // A short screen: the water comes first, 36px a square. The card places make one short row and the rest closes up.
        if (side < size * 36) {
          m = 14;
          if (signH) signH = 58;
          if (hasCards) { trackRows = 1; trackH = 48; }
          if (deck.length) deckH = deckRows * 60;
          side = Math.min(W - 28, Hh - signH - trackH - deckH - 3 * m + 6);
        }
        var total = signH + side + trackH + deckH + 3 * m, y = Math.max(0, (Hh - total) / 2);
        signAt(Math.max(8, (W - 360) / 2), y + 2, Math.min(360, W - 16), signH);
        y += signH + m;
        at(board, (W - side) / 2, y, side, side);
        y += side + m;
        L.slots = hasCards ? fit(max, 4, y, W - 8, trackH, 78) : null;
        y += trackH + m - 6;
        if (deck.length) {
          var per = deck.length > 4 ? 4 : deck.length, dh = deckH / deckRows;
          deckBtns.forEach(function (d, i) {
            var row = Math.floor(i / per), count = Math.min(per, deck.length - row * per);
            at(d.el, W / 2 + (i % per - count / 2) * (cw + 8) + 4, y + row * dh + 2, cw, dh - 6);
          });
        }
        if (nums.length) fit(4, 4, y, W - 8, deckH, 92).forEach(function (s, i) { box(nums[i].el, s); });
      }
      if (L.slots) slots.forEach(function (s, i) { box(s, L.slots[i]); });
      placeTrack();
    }
    function relayout() { requestAnimationFrame(function () { if (!dead) layout(); }); }
    window.addEventListener('resize', relayout);
    layout();

    // ---- rowing ----
    // Fettle rows the cards one at a time. `slow` also rings his mitten on each turn towards it.
    function row(list, slow) {
      place(home, 0);
      var trailPts = [{ x: home.x, y: home.y }], n = 0;
      var chain = wait(200);
      var each = list.length > 4 ? .8 : 1;
      list.forEach(function (c, i) {
        chain = chain.then(function () {
          if (dead || n < 0) return;
          if (track[i] && track.length === list.length) track[i].classList.add('is-now');
          var to = go(q, size, pos, c), turn = c === 'R' || c === 'L';
          var ms = turn ? 750 : (+c.slice(1) || 1) * 280 + 200;
          boat.classList.toggle('is-mitt', !!slow && c === 'R');
          if (turn) { H.noise('tick'); place(to, 0); }
          else {
            H.noise('splash');
            if (to.bump) {        // row up to it, bump, and back
              place({ x: to.x + to.bump[0], y: to.y + to.bump[1], deg: to.deg }, ms * each);
              return wait(ms * each + 100).then(function () { if (dead) return; H.noise('bob'); place(to, 250); n = -1; if (track[i]) track[i].classList.remove('is-now'); return wait(500); });
            }
            place(to, ms * each);
          }
          return wait(ms * each + (slow && turn ? 350 : 80)).then(function () {
            if (track[i]) track[i].classList.remove('is-now');
          });
        });
      });
      return chain.then(function () { boat.classList.remove('is-mitt'); });
    }
    // A faint boat left facing the way it started, under the real one.
    function ghostBoat() {
      var g = add('div', 'tg-thing tg-was', '<div>' + H.props.rowboat({ turn: home.deg }) + '</div><div>' + NOSE + '</div>', board);
      g.querySelector('.tg-nose').style.cssText = 'transform-origin:90px 90px;transform:rotate(' + home.deg + 'deg)';
      cellBox(g, home.x, home.y, 1.55);   // a little bigger, so it still shows after a half turn
    }
    function fill(n) { if (kind === 'turn') sign.querySelector('.tg-art').innerHTML = pie(n); }
    // Turning on the spot, one right angle at a time, each left on the water.
    function count(n, way) {
      place(home, 0); marks.corners = ''; draw(); fill(0);
      var chain = wait(250);
      for (var i = 0; i < n; i++) (function (i) {
        chain = chain.then(function () {
          if (dead) return;
          H.noise('tick'); place({ x: 1, y: 1, deg: home.deg + way * 90 * (i + 1) }, 0);
          return wait(750).then(function () { if (dead) return; marks.corners += corner(i, way, true); draw(); fill(i + 1); return wait(200); });
        });
      })(i);
      return chain;
    }
    function quartersOf() { return kind === 'turn' ? q.quarters : TURNS.indexOf(q.turn) + 1; }
    function hatSpin() { if (boat) boat.classList.add('is-hat-spinning'); }
    function lightRight() {
      cells.forEach(function (c, i) { if (Q.isRight(q, [i % size, Math.floor(i / size)])) c.classList.add('is-lit'); });
    }
    function showNeed(list) {
      if (kind === 'buoy') return lightRight();
      if (kind === 'turn' || kind === 'angles') {
        var way = kind === 'turn' ? 1 : q.way === 'clockwise' ? 1 : -1, s = '';
        for (var i = 0; i < quartersOf(); i++) s += corner(i, way, true);
        marks.corners = s;
      } else marks.need = path(trail(list).pts, '#ffe27a', .09, '.22 .2');
      draw();
    }

    // ---- watch me, your turn ----
    var next = null, pointed = false, demos = 0;
    // Each card shows where it will take the boat: the path lit, and a faint boat waiting at the end of it.
    function preview() {
      if (next) { next.remove(); next = null; }
      if (!demo || !hasCards || !cards.length) return;
      var t = trail(cards);
      if (t.pts.length > 1) marks.taken = path(t.pts, '#ffe27a', 0);
      if (kind === 'turn' && cards.every(function (c) { return c === cards[0]; }))
        for (var i = 0; i < Math.min(4, cards.length); i++) marks.corners += corner(i, cards[0] === 'R' ? 1 : -1, false);
      next = add('div', 'tg-thing tg-was tg-next', '<div>' + H.props.rowboat({ turn: t.end.deg }) + '</div><div>' + NOSE + '</div>', board);
      next.querySelector('.tg-nose').style.cssText = 'transform-origin:90px 90px;transform:rotate(' + t.end.deg + 'deg)';
      cellBox(next, t.end.x, t.end.y, kind === 'turn' ? 1.75 : 1.2);
    }
    // Forwards is the way the nose points; backwards is behind it. The squares are numbered along that way.
    function noseArrow() {
      var f = (q.boat.face + (q.way === 'forwards' ? 0 : 2)) % 4, pts = [{ x: home.x, y: home.y }], s = '';
      for (var k = 1; k <= q.steps; k++) {
        var x = home.x + STEP[f][0] * k, y = home.y + STEP[f][1] * k;
        pts.push({ x: x, y: y });
        s += '<circle cx="' + (x + .5) + '" cy="' + (y + .5) + '" r=".24" fill="#fff8ea"' + st(.04) + '/><text x="' + (x + .5) + '" y="' + (y + .62) + '" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size=".34" fill="' + INK + '">' + k + '</text>';
      }
      marks.help = path(pts, '#fff', 0, '.14 .2') + s;
      draw();
    }
    // The square that is so and nearest the (first) rock: between two rocks, the middle.
    function nearest() {
      var best = null, far = 99;
      for (var i = 0; i < size * size; i++) {
        var x = i % size, y = Math.floor(i / size);
        if (!Q.isRight(q, [x, y])) continue;
        var d = q.rocks.reduce(function (t, r) { return t + Math.abs(x - r[0]) + Math.abs(y - r[1]); }, 0);
        if (d < far) { far = d; best = [x, y]; }
      }
      return best;
    }
    // One example turn: the picture on the sign, the boat going round, its number lit.
    function example(n) {
      var art = sign.querySelector('.tg-art'), w = q.way === 'clockwise' ? 1 : -1;
      art.innerHTML = pie(n, q.way); sign.querySelector('b').textContent = TURNS[n - 1] + ' turn';
      H.say([TURNS[n - 1], 'turn']);
      count(n, w);
      setTimeout(function () { if (!dead) nums[n - 1].el.classList.add('is-on'); }, 250 + n * 950);
    }
    function sameAgain() {
      sign.querySelector('.tg-art').innerHTML = pie(quartersOf(), q.way); sign.querySelector('b').textContent = words;
      nums.forEach(function (o) { o.el.classList.remove('is-on'); }); marks.corners = ''; place(home, 0); draw();
    }
    function think(el, fn, ms) { return { el: el, act: fn, ms: ms }; }
    function step() {
      if (locked) return false;
      if (kind === 'buoy') {
        if (ctx.watching && !pointed) return think(board.querySelector('.tg-thing'), function () { pointed = true; lightRight(); H.say(q.where); }, 1400);
        if (spot && Q.isRight(q, spot)) return null;
        var a = nearest();
        return cells[a[1] * size + a[0]];
      }
      if (kind === 'angles') {
        // a quarter and a whole turn first, then back to the one asked
        if (ctx.watching && demos < 3) {
          var k = demos++, n = [1, 4][k];
          if (k < 2) return think(sign.querySelector('.tg-art'), function () { nums.forEach(function (o) { o.el.classList.remove('is-on'); }); example(n); }, 250 + n * 950 + 500);
          return think(sign.querySelector('.tg-art'), sameAgain, 500);
        }
        return chosen === quartersOf() ? null : nums[quartersOf() - 1].el;
      }
      if (ctx.watching && kind === 'move' && !pointed) return think(boat, function () { pointed = true; noseArrow(); H.say(q.way === 'forwards' ? 'forward' : 'backwards'); }, 1300);
      if (cards.length && Q.isRight(q, cards)) return null;
      var good = fix(q, cards), i = 0;
      while (i < cards.length && cards[i] === good[i]) i++;
      if (i < cards.length) return track[i];
      return deckBtns.filter(function (o) { return o.c === good[i]; })[0].el;
    }
    // In Your turn the same wordless help is there from the start.
    if (ctx.helping) {
      if (kind === 'buoy') lightRight();
      if (kind === 'move') noseArrow();
    }

    return {
      step: step,
      goal: function () { return kind === 'route' ? chest : sign.querySelector('.tg-art'); },
      match: function () {
        if (kind === 'buoy') return buoy ? [].slice.call(board.querySelectorAll('.tg-thing')) : null;
        if (kind === 'angles') return chosen ? nums[chosen - 1].el : null;
        return kind === 'move' ? (track.length ? track.slice() : null) : next;
      },
      tally: function () { return kind === 'move' && cards.length ? cards.length : null; },
      answer: function () { return kind === 'buoy' ? spot : kind === 'angles' ? chosen : cards.length ? cards.slice() : null; },
      right: function () {
        locked = true;
        var p;
        if (next) { next.remove(); next = null; }
        if (kind === 'buoy') { H.noise('splash'); buoy.classList.add('tg-wob'); p = wait(900); }
        else if (kind === 'angles') p = count(chosen, q.way === 'clockwise' ? 1 : -1);
        else p = row(cards);
        return p.then(function () {
          if (dead) return;
          if (chest) chest.innerHTML = H.props.chest({ open: true });
          if (kind === 'turn' && q.turn === 'whole' || kind === 'angles' && q.turn === 'whole') hatSpin();
          H.say(['yes']);
          return wait(kind === 'turn' && q.turn === 'whole' ? 1700 : 900);
        });
      },
      slip: function (a) {
        locked = true;
        if (kind === 'buoy') { buoy.classList.add('tg-wob'); return wait(700).then(function () { if (dead) return; lightRight(); sign.classList.add('tg-wob'); return wait(1500); }); }
        if (kind === 'angles') { var w = q.way === 'clockwise' ? 1 : -1; return count(quartersOf(), w).then(function () { return wait(900); }); }
        if (kind === 'turn') ghostBoat();
        return row(a, true).then(function () {
          if (dead) return;
          if (kind === 'turn') { wobble(sign); return wait(900).then(function () { return count(q.quarters, 1); }).then(function () { return wait(600); }); }
          marks.taken = path(trail(a).pts, '#ff8a3d', -.09); draw();
          return wait(700).then(function () { if (dead) return; showNeed(fix(q, a)); return wait(1400); });
        });
      },
      mend: function () {
        locked = false;
        if (hasCards) {
          var good = fix(q, cards), i = 0;
          while (i < cards.length && cards[i] === good[i]) i++;
          place(home, 0);
          if (track.length) track[Math.min(i, track.length - 1)].classList.add('is-odd');
        }
        if (kind === 'angles') { chosen = null; nums.forEach(function (o) { o.el.classList.remove('is-on'); }); }
        return new Promise(function (ok) { mending = ok; });
      },
      help: function () {
        if (kind === 'turn' || kind === 'angles') {
          marks.help = '<path d="M1.5,.1 V2.9 M.1,1.5 H2.9" fill="none"' + st(.07, '#fff') + ' stroke-dasharray=".16 .14"/><circle cx="1.5" cy="1.5" r="1.2" fill="none"' + st(.05, '#fff') + '/>';
        } else if (kind === 'move') {
          var f = home.deg / 90, s = '';
          [1, -1].forEach(function (d) {
            for (var k = 1; k <= 3; k++) {
              var x = q.boat.x + STEP[f][0] * k * d, y = q.boat.y + STEP[f][1] * k * d;
              if (x >= 0 && y >= 0 && x < size && y < size) s += '<circle cx="' + (x + .5) + '" cy="' + (y + .5) + '" r=".26" fill="#fff8ea"' + st(.04) + '/><text x="' + (x + .5) + '" y="' + (y + .62) + '" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size=".34" fill="' + INK + '">' + k + '</text>';
            }
          });
          marks.help = s;
        } else if (kind === 'route') {
          var first = [], best = Q.answer(q);
          for (var i = 0; i < best.length; i++) { first.push(best[i]); if (best[i][0] === 'F') break; }
          marks.help = path(trail(first).pts, '#fff', .09, '.14 .2');
        } else {
          q.rocks.forEach(function (r) {
            marks.help += '<path d="M' + (r[0] + .5) + ',.2 V' + (size - .2) + ' M.2,' + (r[1] + .5) + ' H' + (size - .2) + '" fill="none"' + st(.07, '#fff') + ' stroke-dasharray=".16 .14"/>';
          });
        }
        draw();
      },
      reveal: function () {
        locked = true;
        if (kind === 'buoy') { locked = false; var a = Q.answer(q); lightRight(); return wait(700).then(function () { if (dead) return; drop(a[0], a[1]); locked = true; buoy.classList.add('tg-wob'); H.say(prompt(q)); return wait(2500); }); }
        if (kind === 'angles') {
          return count(quartersOf(), q.way === 'clockwise' ? 1 : -1).then(function () { if (dead) return; var n = quartersOf(); nums[n - 1].el.classList.add('is-on'); H.sayNumber(n); return wait(2000); });
        }
        var list = Q.answer(q), chain = wait(300);
        cards = []; marks.taken = marks.need = marks.corners = ''; draw(); drawTrack(); place(home, 0);
        list.forEach(function (c) { chain = chain.then(function () { if (dead) return; cards.push(c); drawTrack(); H.noise('tick'); return wait(400); }); });
        return chain.then(function () { if (dead) return; showNeed(list); return row(cards, true); }).then(function () { if (chest) chest.innerHTML = H.props.chest({ open: true }); return wait(1200); });
      },
      ghost: function () {
        var bell = document.querySelector('.hb-bell');
        var now = kind === 'buoy' ? spot : kind === 'angles' ? chosen : cards;
        var ok = now !== null && (!hasCards || cards.length) && Q.isRight(q, now);
        if (ok && !mending) return [bell];
        var first = firstLook; firstLook = false;
        if (kind === 'buoy') {
          if (mending) { var a = Q.answer(q); return [cells[a[1] * size + a[0]]]; }
          return [sign, board.querySelector('.tg-thing')];
        }
        if (kind === 'angles') return mending ? [nums[quartersOf() - 1].el] : [sign, boat];
        // Cards: only ever a card that leads to a right answer.
        var good = fix(q, cards), i = 0;
        while (i < cards.length && cards[i] === good[i]) i++;
        if (!mending && !first) return [sign || chest, slots[Math.min(cards.length, max - 1)]];
        if (i < cards.length && (i >= good.length || cards[i] !== good[i])) return [track[i]];
        // When one card is the whole answer, the hand stays over the row and leaves the choosing to the child.
        if (!mending && good.length === 1) return [overRow(), slots[Math.min(cards.length, max - 1)]];
        var d = deckBtns.filter(function (o) { return o.c === good[i]; })[0];
        if (d && guided && first && !cards.length && !mending) carry(d.el, slots[0], d.c);
        return d ? [d.el, slots[Math.min(cards.length, max - 1)]] : [];
      },
      key: function (e) {
        if ((e.key === 'Backspace' || e.key === 'Delete') && !locked && cards.length) { e.preventDefault(); cards.pop(); H.noise('tick'); changed(); }
      },
      destroy: function () { dead = true; mending = null; window.removeEventListener('resize', relayout); window.removeEventListener('pointerdown', uncarry, true); window.removeEventListener('keydown', uncarry, true); },
      test: {       // press the real controls
        right: function () { load(Q.answer(q)); },
        wrong: function () {
          if (kind === 'buoy') { for (var i = 0; i < size * size; i++) { var p = [i % size, Math.floor(i / size)]; if (!rockAt(p[0], p[1]) && !Q.isRight(q, p)) return load(p); } }
          load(Q.slip(q));
        },
        mend: function () { load(kind === 'buoy' || kind === 'angles' ? Q.answer(q) : fix(q, cards)); }
      }
    };
    function load(a) {
      if (kind === 'buoy') return cells[a[1] * size + a[0]].click();
      if (kind === 'angles') return nums[a - 1].el.click();
      var i = 0;
      while (i < cards.length && cards[i] === a[i]) i++;
      while (cards.length > i && !locked) track[cards.length - 1].click();
      for (; i < a.length && !locked; i++) deckBtns.filter(function (o) { return o.c === a[i]; })[0].el.click();
    }
  }

  // ============================================================ the pictures
  function tale(el) {
    var t = make('div', 'tg-tale'), box = make('div', 'tg-box');
    t.append(box); el.append(t);
    // Places on a 400 by 300 board.
    function at(html, x, y, w, h) {
      var e = make('div', '', html); e.style.cssText = 'left:' + x / 4 + '%;top:' + y / 3 + '%;width:' + w / 4 + '%;height:' + h / 3 + '%';
      box.append(e); e.querySelectorAll(':scope > svg').forEach(function (s) { s.style.width = '100%'; s.style.height = '100%'; }); return e;
    }
    return { at: at };
  }
  function still() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function anim(e, frames, opt) { if (!still() && e && e.animate) e.animate(frames, opt); }
  function prompt(q) {
    if (q.kind === 'buoy') return ['where-does-it-go', q.where];
    if (q.kind === 'move') return [q.way === 'forwards' ? 'forward' : 'backwards'].concat(H.numberIds(q.steps));
    if (q.kind === 'route') return ['your-turn'];
    var turn = q.turn === 'three-quarter' ? ['three', 'quarters', 'turn'] : [q.turn, 'turn'];
    return q.kind === 'turn' ? turn : turn.concat(q.way, 'how-many', 'corners');
  }

  H.play({
    mount: document.getElementById('game'),
    questions: Q,
    game: {
      id: 'turn-and-go', title: 'Turn and Go', who: 'fettle', nextUrl: '/maths/harbour/', place: 'cove',
      prompt: prompt, show: show,
      // Turns that work differently have their own show: two rocks, and going backwards.
      task: function (q) { return q.kind === 'buoy' && q.where === 'between' ? 'between' : q.kind === 'move' && q.way === 'backwards' ? 'backwards' : q.kind; },
      // One small turn for each. The half turns show what part of a whole the picture means.
      sample: function (q) {
        if (q.kind === 'buoy') {
          var rocks = { above: [[2, 3]], below: [[2, 1]], left: [[3, 2]], right: [[1, 2]], between: [[1, 2], [3, 2]] }[q.where];
          return { kind: 'buoy', size: 5, where: q.where, rocks: rocks };
        }
        if (q.kind === 'move') return { kind: 'move', size: 5, boat: { x: q.way === 'forwards' ? 1 : 3, y: 2, face: 1 }, way: q.way, steps: 2 };
        if (q.kind === 'turn') return { kind: 'turn', turn: 'half', quarters: 2, face: 0 };
        if (q.kind === 'angles') return { kind: 'angles', turn: 'half', way: 'clockwise', face: 0 };
        return { kind: 'route', size: 4, boat: { x: 0, y: 3, face: 0 }, chest: [2, 1], rocks: [], deck: ['F1', 'F2', 'F3', 'L', 'R'], max: 3 };
      },
      cover: function (el) {
        var s = tale(el);
        s.at(H.props.rowboat({ turn: 45 }), 40, 30, 250, 250);
        s.at(H.props.chest(), 270, 10, 120, 104);
        s.at(H.props.buoy(), 310, 160, 80, 115);
      },
      between: function (el) {
        var s = tale(el);
        var b = s.at(H.props.rowboat({ turn: 0 }), 90, 40, 220, 220);
        b.classList.add('is-hat-spinning');
        anim(b, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 1600, fill: 'both' });
        return 2200;
      },
      finish: function (el) {
        var s = tale(el);
        s.at(H.props.chest({ open: true }), 190, 50, 200, 173);
        var b = s.at(H.props.rowboat({ turn: 60 }), 0, 70, 210, 210);
        anim(b, [{ transform: 'translateX(-60%)' }, { transform: 'none' }], { duration: 1800, easing: 'ease-out', fill: 'backwards' });
      }
    }
  });
})();
