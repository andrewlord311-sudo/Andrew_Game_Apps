// Build a Boat: fill the hole in Fettle's boat (stop 2), name shapes (15), sides, mirrors, prints, counts, sorting (32).
(function () {
  var H = window.HARBOUR, Q = window.BUILD_A_BOAT_QUESTIONS, P = H.props, S = H.snap;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!/[?&]stop=/.test(location.search)) history.replaceState(null, '', location.search ? location.search + '&stop=2' : '?stop=2');

  var INK = '#2b2250', turns = 0;
  var shown = {};   // the hand carries a piece once, on each stage's first question
  var slippedOn = null;   // the fetch question last got wrong: it keeps its little outline
  var COLOUR = { square: '#5aa9f0', rect: '#ffd34d', tri: '#ff8a5c', bigtri: '#ff8fc0', ell: '#6fd06a' };
  var TINTS = ['#ff8fc0', '#ffd34d', '#5aa9f0', '#6fd06a', '#ff8a5c', '#b99bf0'];
  var SOLID = { cube: 'cube', cuboid: 'cuboid', sphere: 'sphere', pyramid: 'pyramid', 'square pyramid': 'pyramid', cylinder: 'cylinder' };
  var FACES = {
    box: [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]],
    pyramid: [[0, 1, 2, 3], [3, 2, 4], [2, 1, 4], [1, 0, 4], [0, 3, 4]]
  };

  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }
  function put(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = Math.max(0, w) + 'px'; e.style.height = Math.max(0, h) + 'px'; }
  function shuffle(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" overflow="visible" aria-hidden="true">' + inner + '</svg>'; }
  var LINE = function (w) { return 'stroke="' + INK + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; };

  // ------------------------------------------------------------ the side of a boat, any size
  function hull(w, h, panel) {
    var r = Math.min(w, h) * .2, top = Math.min(26, h * .08), m = Math.min(w, h) * .055;
    var body = 'M4,' + top + 'H' + (w - 4) + 'V' + (h - r) + 'Q' + (w - 6) + ',' + (h - 4) + ' ' + (w - r * 1.4) + ',' + (h - 4) + 'H' + (r * 1.4) + 'Q6,' + (h - 4) + ' 4,' + (h - r) + 'Z';
    var planks = '';
    for (var y = top + h * .2; y < h - r; y += h * .18) planks += '<path d="M8,' + y + 'H' + (w - 8) + '" stroke="#24796e" stroke-width="3" fill="none"/>';
    return svg(w, h, '<path d="' + body + '" fill="#3fae9f" ' + LINE(5) + '/>' + planks +
      '<path d="M8,' + (h - r * .62) + 'H' + (w - 8) + 'Q' + (w - 10) + ',' + (h - 6) + ' ' + (w - r * 1.4) + ',' + (h - 6) + 'H' + (r * 1.4) + 'Q10,' + (h - 6) + ' 8,' + (h - r * .62) + 'Z" fill="#e8503f"/>' +
      '<rect x="2" y="2" width="' + (w - 4) + '" height="' + top * 1.3 + '" rx="' + top * .6 + '" fill="#ffc737" ' + LINE(4) + '/>' +
      (panel ? '<rect x="' + m + '" y="' + (top * 1.3 + m * .6) + '" width="' + (w - m * 2) + '" height="' + (h - top * 1.3 - m * 1.6) + '" rx="' + m + '" fill="#fff0d2" ' + LINE(4) + '/>' : ''));
  }

  // Water spurting out of a hole: the hole's own shape, swept out and down, then drops.
  function jet(d, cx, cy, u, toX) {
    var back = '', front = '', drops = '';
    for (var i = 8; i >= .3; i -= .3) {
      var k = .9 + i * .035, t = 'translate(' + (cx + toX * i * u * .15) + ' ' + (cy + i * i * u * .027 - i * u * .05) + ') scale(' + k + ') translate(' + -cx + ' ' + -cy + ')';
      back += '<path d="' + d + '" transform="' + t + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/>';
      front += '<path d="' + d + '" transform="' + t + '" fill="' + (i > 6 ? '#7fd0f2' : '#4fb7e8') + '"/>';
    }
    front += '<path d="M' + cx + ',' + cy + 'q' + toX * u * .7 + ',' + -u * .1 + ' ' + toX * u * 1.05 + ',' + u * 1.3 + '" fill="none" stroke="#d6f5ff" stroke-width="' + u * .09 + '" stroke-linecap="round"/>';
    for (var n = 0; n < 9; n++) drops += '<circle cx="' + (cx + toX * u * (.7 + (n * .37 % 1.1))) + '" cy="' + (cy + u * (.5 + (n * .53 % 1.5))) + '" r="' + u * (.05 + (n % 3) * .025) + '" fill="#8edbf5" ' + LINE(2.5) + '/>';
    return '<g class="bb-jet">' + back + front + '<path d="' + d + '" fill="#c9f0ff" ' + LINE(6) + '/>' + drops + '</g>';
  }

  // ------------------------------------------------------------ things to sort, each with just the sides it says
  function itemArt(name, tint) {
    var f = function (d, fill) { return '<path d="' + d + '" fill="' + fill + '" ' + LINE(4) + '/>'; }, s = 'fill="none" ' + LINE(2.5);
    var art = {
      sail: f('M50,8 L90,86 H10 Z', '#fffdf2') + '<path d="M36,36 H64 M24,60 H76" ' + s + ' opacity=".5"/>',
      pennant: f('M10,18 L94,48 L10,80 Z', '#e8503f') + '<circle cx="32" cy="49" r="9" fill="#ffd34d" ' + LINE(2.5) + '/>',
      window: f('M16,16 H84 V84 H16 Z', '#8fd6f5') + '<path d="M50,16 V84 M16,50 H84" ' + s + '/>',
      door: f('M28,6 H72 V94 H28 Z', '#c98d4e') + '<circle cx="62" cy="52" r="5" fill="#ffc737" ' + LINE(2.5) + '/>',
      'crate lid': f('M14,20 H86 V80 H14 Z', '#d99a55') + '<path d="M14,40 H86 M14,60 H86" ' + s + '/>',
      porthole: '<circle cx="50" cy="50" r="40" fill="#ffc737" ' + LINE(4) + '/><circle cx="50" cy="50" r="26" fill="#8fd6f5" ' + LINE(4) + '/>',
      lifebuoy: '<circle cx="50" cy="50" r="29" fill="none" stroke="' + INK + '" stroke-width="27"/><circle cx="50" cy="50" r="29" fill="none" stroke="#fffdf6" stroke-width="20"/><circle cx="50" cy="50" r="29" fill="none" stroke="#e8503f" stroke-width="20" stroke-dasharray="23 22.5"/>',
      wheel: '<circle cx="50" cy="50" r="38" fill="#c98d4e" ' + LINE(4) + '/><circle cx="50" cy="50" r="27" fill="#fff0d2" ' + LINE(3) + '/><path d="M50,23 V77 M23,50 H77 M31,31 L69,69 M69,31 L31,69" ' + s + '/><circle cx="50" cy="50" r="7" fill="#ffc737" ' + LINE(3) + '/>',
      hatch: f('M30,16 H70 L92,50 L70,84 H30 L8,50 Z', '#8595b3') + '<rect x="38" y="44" width="24" height="12" rx="6" fill="#ffc737" ' + LINE(2.5) + '/>',
      'lamp glass': f('M50,8 L90,38 L74,88 H26 L10,38 Z', '#fff27a') + '<path d="M50,34 q14,18 0,32 q-14,-14 0,-32 Z" fill="#ff8a3d" ' + LINE(2.5) + '/>'
    };
    return art[name] ? svg(100, 100, art[name]) : P.shape({ kind: name, colour: tint });
  }

  var css = document.createElement('style');
  css.textContent =
    '.bb,.bb>*{pointer-events:none}.bb{position:static}.bb button{pointer-events:auto}' +
    '.bb-board,.bb-bench,.bb-who,.bb-fx,.bb-mark,.bb-thing,.bb-card,.bb-note{position:fixed;box-sizing:border-box;margin:0}' +
    '.bb-board svg{display:block}.bb-bench{background:#c98d4e;border:4px solid #2b2250;border-radius:22px;box-shadow:inset 0 0 0 6px #e3b071}' +
    '.bb-fx{left:0;top:0;width:100%;height:100%;z-index:6}' +
    '.bb .bb-card{display:flex;align-items:center;justify-content:center;padding:6px;border:4px solid #2b2250;border-radius:22px;background:#fffdf7;box-shadow:0 5px 0 rgba(43,34,80,.35);cursor:pointer;font:400 2rem/1 "Fredoka One",sans-serif;color:#2b2250;z-index:2}' +
    '.bb .bb-card>svg{width:100%;height:100%;display:block}.bb .bb-card.is-on{background:#fff27a;box-shadow:0 0 0 6px #2b2250;transform:translateY(-4px)}' +
    '.bb .bb-card.is-wrong{animation:sn-no .4s 3}.bb .bb-card.is-miss{animation:bb-pulse .7s 4 alternate}@keyframes bb-pulse{to{transform:scale(1.1);background:#bfeaff}}' +
    '.bb .bb-say{min-height:66px;gap:10px;padding:4px 16px;font-size:1.7rem;border-radius:999px;background:#fffdf7;z-index:3}.bb .bb-say svg{width:44px;height:44px;display:block}' +
    '@media (max-height:500px) and (orientation:landscape){.bb .bb-say{flex-direction:column;gap:2px;padding:2px 4px;font-size:1.05rem;border-radius:18px;text-align:center}.bb .bb-say svg{width:30px;height:30px}}' +
    '.bb .bb-fetch{gap:8px;padding:4px 10px}.bb .bb-fetch>span{flex:none;display:block}.bb .bb-say .bb-outline path,.bb .bb-say .bb-outline circle{stroke-width:11;stroke-dasharray:none}' +
    '.bb .bb-say .bb-outline svg{width:52px;height:52px;overflow:visible}.bb .bb-say .bb-outline path[fill^="rgb"],.bb .bb-say .bb-outline circle{fill:#fff;stroke:#2b2250}.bb .bb-say .bb-outline path[fill^="rgb"]{stroke:#fff;stroke-width:1}' +
    '.bb .bb-say.bb-count svg{width:var(--ic);height:var(--ic);flex:none}' +
    '@media (max-height:500px) and (orientation:landscape){.bb .bb-fetch{flex-direction:row;flex-wrap:wrap;align-content:center;gap:1px 2px;padding:1px}.bb .bb-fetch>.bb-word{order:3;flex-basis:100%}.bb .bb-say .bb-outline svg{width:32px;height:32px}}' +
    '.bb-flash{animation:bb-flash 1.1s ease-in-out infinite alternate}@keyframes bb-flash{to{opacity:.35}}@media (prefers-reduced-motion:reduce){.bb-flash{animation:none!important}}' +
    '.bb-badge{position:absolute;right:-6px;top:-10px;min-width:1.6em;padding:2px 6px;border:3px solid #2b2250;border-radius:999px;background:#fff;font:400 1.3rem/1.3 "Fredoka One",sans-serif}' +
    '.bb-thing{z-index:1}.bb-thing>svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.bb-note{display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);min-width:30px;height:30px;padding:0 6px;border:3px solid #2b2250;border-radius:999px;background:#fff27a;font:400 1.1rem/1 "Fredoka One",sans-serif;color:#2b2250;z-index:5}' +
    '.bb-mark{width:2px;height:2px}' +
    '.bb .bb-cell{position:fixed;margin:0;padding:0;border:3px dashed rgba(43,34,80,.45);border-radius:8px;background:#fffdf7;cursor:pointer;z-index:2}' +
    '.bb .bb-cell.is-on{border:4px solid #2b2250;background:#ff8a5c}.bb .bb-cell.is-wrong{animation:sn-no .4s 4}.bb .bb-cell.is-miss{animation:bb-pulse .7s 4 alternate}' +
    '@keyframes sn-no{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '.bb-tale{position:absolute;inset:0}.bb-tale>div{position:absolute}.bb-tale svg.hb-char{width:100%;height:100%}';
  document.head.appendChild(css);

  function show(el, q, ctx) {
    var root = make('div', 'bb'), who = make('div', 'bb-who'), board = make('div', 'bb-board'), bench = make('div', 'bb-bench');
    var serial = ++turns, mended = null, locked = false, view, parts = [], notes = [], refit = null;
    var stageKey = ctx.stop + ':' + ctx.stage, firstLook = !shown[stageKey];
    shown[stageKey] = 1;
    function alive() { return serial === turns; }
    function pose(p) { who.innerHTML = H.who.fettle({ pose: p }); }
    pose('idle');
    root.append(board, bench, who); el.append(root);
    if (ctx.scene) ctx.scene.still(true);
    function bell() { return document.querySelector('.hb-bell'); }
    function changed() {
      if (!alive()) return;
      if (refit) refit();
      ctx.changed();
      var a = view && view.answer();
      if (mended && a != null && Q.isRight(q, a)) { var done = mended; mended = null; lock(true); pose('happy'); done(); }
    }
    function lock(v) { locked = v; if (view.lock) view.lock(v); }

    // Where everything goes. Sideways screens: Fettle, the boat, the bench. Upright: boat above bench, Fettle by the bell.
    function regions() {
      var W = innerWidth, Ht = innerHeight, bar = document.querySelector('.hb-bar');
      var top = (bar ? bar.getBoundingClientRect().bottom : 70) + 4;
      var b = bell() && bell().getBoundingClientRect(), bellTop = b && b.height ? b.top : Ht - 100, bellW = b && b.width || 100;
      var r = { W: W, H: Ht, top: top, short: W > Ht && Ht <= 500 };
      if (W > Ht) {
        var side = clamp(W * .17, 92, 210), short = Ht <= 500, tw = clamp((W - side) * .36, 196, 440);
        r.board = { x: side, y: top, w: W - side - tw - 12, h: (short ? Ht - 6 : bellTop - 6) - top };
        r.tray = { x: W - tw - 6, y: top, w: tw, h: (short ? bellTop - 4 : Ht - 8) - top };
        r.full = { x: side, y: top, w: W - side - (short ? bellW + 16 : 8), h: (short ? Ht - 6 : bellTop - 6) - top };
        var fh = Math.min((side - 8) * 1.3, (Ht - top) * .7);
        r.who = { x: 4, y: Ht - fh - 4, w: side - 8, h: fh };
      } else {
        var bottom = bellTop - 2, bh = Math.min((bottom - top) * .6, W * 1.08);
        r.board = { x: 4, y: top, w: W - 8, h: bh };
        r.tray = { x: 6, y: top + bh + 8, w: W - 12, h: bottom - top - bh - 8 };
        r.full = { x: 4, y: top, w: W - 8, h: bottom - top };
        var ww = Math.min(170, (W - bellW) / 2 - 6);
        r.who = { x: 2, y: Ht - Math.min(ww * 1.3, Ht - bellTop + 8), w: ww, h: Math.min(ww * 1.3, Ht - bellTop + 8) };
      }
      return r;
    }
    // The order card goes at the top of the boat, or on a short screen above Fettle. Returns the room left.
    function head(label, r, box, w) {
      if (r.short) { put(label, 3, r.top, r.who.w + 2, 72); return { x: box.x + 10, y: box.y + 12, w: box.w - 20, h: box.h - 24 }; }
      w = Math.min(w, box.w - 30);
      put(label, box.x + (box.w - w) / 2, box.y + 30, w, 66);
      return { x: box.x + 14, y: box.y + 102, w: box.w - 28, h: box.h - 122 };
    }
    function arrange() {
      if (!alive()) return;
      var r = regions();
      put(who, r.who.x, r.who.y, r.who.w, r.who.h);
      parts.forEach(function (f) { f(r); });
    }
    function later() { requestAnimationFrame(arrange); }
    document.addEventListener('harbour:place', later); window.addEventListener('resize', later);

    function mark(x, y) {
      var m = root.querySelector('.bb-mark:not(.is-used)');
      if (!m) { m = make('div', 'bb-mark'); root.append(m); }
      m.style.left = x + 'px'; m.style.top = y + 'px';
      return m;
    }
    function note(text, x, y) { var n = make('div', 'bb-note', text); n.style.left = x + 'px'; n.style.top = y + 'px'; root.append(n); notes.push(n); return n; }
    function clearNotes() { notes.forEach(function (n) { n.remove(); }); notes = []; root.querySelectorAll('.bb-fx,.bb-badge,.bb-ghosted,.bb-one').forEach(function (n) { n.remove(); }); }
    function card(html, label, onTap, into) {
      var b = make('button', 'bb-card', html); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', onTap); (into || root).append(b); return b;
    }
    // The order: a picture and a word, and it says itself again when tapped.
    function order(html, label) {
      var b = card(html, label, function () { H.say(prompt(q)); ctx.changed(); });
      b.classList.add('bb-say'); return b;
    }
    // As big a grid of cards as the space will take.
    function grid(cards, box, max) {
      var n = cards.length, gap = 10, best = null;
      for (var c = 1; c <= n; c++) {
        var rows = Math.ceil(n / c), w = (box.w - gap * (c + 1)) / c, h = (box.h - gap * (rows + 1)) / rows, s = Math.min(w, h);
        if (!best || s > best.s) best = { s: s, c: c, rows: rows, w: Math.min(w, max || 240, h * 1.35), h: Math.min(h, max || 240, w * 1.35) };
      }
      var y0 = box.y + (box.h - best.rows * best.h - (best.rows - 1) * gap) / 2;
      cards.forEach(function (b, i) {
        var row = Math.floor(i / best.c), inRow = Math.min(best.c, n - row * best.c), x0 = box.x + (box.w - inRow * best.w - (inRow - 1) * gap) / 2;
        put(b, x0 + (i % best.c) * (best.w + gap), y0 + row * (best.h + gap), best.w, best.h);
      });
    }
    function paintHull(box, panel) {
      put(board, box.x, box.y, box.w, box.h);
      var sig = Math.round(box.w) + 'x' + Math.round(box.h);
      if (board.dataset.sig !== sig) { board.dataset.sig = sig; board.innerHTML = hull(box.w, box.h, panel); }
    }

    function finishView(v) {
      view = v;
      var slip = v.slip, right = v.right, reveal = v.reveal;
      v.right = function () { lock(true); clearNotes(); pose('happy'); return right(); };
      v.slip = function (a) { lock(true); pose('oops'); return wait(400).then(function () { if (alive()) return slip(a); }); };
      v.mend = function () { pose('point'); if (v.again) v.again(); lock(false); return new Promise(function (ok) { mended = ok; }); };
      v.reveal = function () {
        lock(true); clearNotes(); pose('point');
        return wait(400).then(function () { if (alive()) return reveal(); }).then(function () { if (alive()) { pose('happy'); return wait(900); } });
      };
      v.destroy = function () { turns++; document.removeEventListener('harbour:place', later); window.removeEventListener('resize', later); };
      arrange(); later();
      return v;
    }

    // One or several of a set of cards. values[i] is what card i answers.
    function chooser(cards, values, many, onPick) {
      var on = cards.map(function () { return false; });
      function paint() { cards.forEach(function (c, i) { c.classList.toggle('is-on', on[i]); c.setAttribute('aria-pressed', String(on[i])); }); }
      cards.forEach(function (c, i) {
        c.addEventListener('click', function () {
          if (locked) return;
          if (many) on[i] = !on[i]; else on = on.map(function (_, k) { return k === i; });
          cards.forEach(function (x) { x.classList.remove('is-wrong', 'is-miss'); });
          paint(); H.noise('bob'); if (onPick) onPick(i); changed();
        });
      });
      paint();
      function press(want) {
        if (!many) return cards[values.indexOf(want)].click();
        cards.forEach(function (c, i) { if (on[i] !== (want.indexOf(values[i]) >= 0)) c.click(); });
      }
      return {
        answer: function () { var l = values.filter(function (_, i) { return on[i]; }); return many ? (l.length ? l : null) : (l.length ? l[0] : null); },
        clear: function () { on = on.map(function () { return false; }); paint(); },
        press: press,
        // the answer shown by the game itself, while the child's taps are locked out
        show: function (want) { on = values.map(function (v) { return many ? want.indexOf(v) >= 0 : v === want; }); paint(); },
        other: function () { return values.filter(function (v) { return !Q.isRight(q, v); })[0]; }
      };
    }
    function tests(pick) {
      return { right: function () { pick.press(Q.answer(q)); }, wrong: function () { pick.press(q.kind === 'sort' ? Q.slip(q) : pick.other()); }, mend: function () { pick.press(Q.answer(q)); } };
    }

    // ================= stop 2: fill the hole =================
    if (q.kind === 'fit' || q.kind === 'another') return fit();
    function fit() {
      var cellsOut = S.parse(q.outline), z = S.size(cellsOut), another = q.kind === 'another';
      var shapeSig = function (l) { return l.map(function (p) { return S.keys(S.cells(q.shapes[p.piece], p.turn), p.x, p.y).sort().join(' '); }).sort().join(';'); };
      var accept = function (l) { return !q.done || shapeSig(l) !== shapeSig(q.done); };
      var geo = { ox: 0, oy: 0, u: 80 }, slots = [];
      var holeSvg = make('div', 'bb-thing'), old = another ? make('div', 'bb-thing') : null, helpOn = false;
      root.insertBefore(holeSvg, bench); if (old) root.append(old);
      // At first one piece needs a turn; then one that isn't square; then any.
      var turnsAt = q.tray.map(function (name, i) {
        if (another) return q.done[i].turn;
        var want = q.solution.filter(function (p) { return p.piece === name; })[q.tray.slice(0, i).filter(function (n) { return n === name; }).length];
        if (ctx.stage >= 3) return Math.floor(Math.random() * 4);
        return want.turn;
      });
      if (ctx.stage === 1 && !another) {
        var looks = function (i, t) { return S.keys(S.cells(q.shapes[q.tray[i]], t)).sort().join(); };
        var wrong = [];
        q.tray.forEach(function (n, i) {
          var ways = [1, 2, 3].map(function (d) { return (turnsAt[i] + d) % 4; }).filter(function (t) { return looks(i, t) !== looks(i, turnsAt[i]); });
          if (ways.length) wrong.push({ i: i, ways: ways });
        });
        if (wrong.length) { var w = wrong[Math.floor(Math.random() * wrong.length)]; turnsAt[w.i] = w.ways[Math.floor(Math.random() * w.ways.length)]; }
      }
      if (ctx.stage === 2) {
        var odd = q.tray.map(function (n, i) { return i; }).filter(function (i) { return q.tray[i] !== 'square'; });
        if (odd.length) { var one = odd[Math.floor(Math.random() * odd.length)]; turnsAt[one] = (turnsAt[one] + 1) % 4; }
      }

      function paintHole() {
        var u = geo.u, pad = 4, w = z.w * u + pad * 2, h = z.h * u + pad * 2, d = S.path(q.outline, u, pad, pad), ribs = '';
        put(holeSvg, geo.ox - pad, geo.oy - pad, w, h);
        for (var x = u * .5; x < z.w * u; x += u) ribs += '<path d="M' + (x + pad) + ',0V' + h + '" stroke="#a9682f" stroke-width="' + u * .09 + '"/>';
        var help = helpOn ? q.solution.map(function (p) {
          return '<path d="' + S.path(S.keys(S.cells(q.shapes[p.piece], p.turn), p.x, p.y), u, pad, pad) + '" fill="none" stroke="#fff27a" stroke-width="4" stroke-dasharray="10 8"/>';
        }).join('') : '';
        holeSvg.innerHTML = svg(w, h, '<path d="' + d + '" fill="#1f4a6e"/>' +
          '<clipPath id="bb-hole-' + serial + '"><path d="' + d + '"/></clipPath><g clip-path="url(#bb-hole-' + serial + ')" opacity=".55">' + ribs +
          '<path d="M0,' + h * .72 + 'q' + w * .12 + ',-' + u * .14 + ' ' + w * .25 + ',0t' + w * .25 + ',0t' + w * .25 + ',0t' + w * .25 + ',0V' + h + 'H0Z" fill="#4fb7e8"/></g>' +
          '<path d="' + d + '" fill="none" ' + LINE(9) + '/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="11 9" stroke-linecap="round"/>' + help);
      }
      function paintOld() {
        var u = old.u;
        old.innerHTML = svg(z.w * u, z.h * u, q.done.map(function (p) {
          return '<path d="' + S.path(S.keys(S.cells(q.shapes[p.piece], p.turn), p.x, p.y), u) + '" fill="' + COLOUR[p.piece] + '" ' + LINE(4) + '/>';
        }).join(''));
      }
      var pieces = S.pieces({
        root: root, shapes: q.shapes, names: q.tray, turns: turnsAt, outline: q.outline, colour: COLOUR,
        reach: ctx.stage === 1 ? .8 : 1.6, board: function () { return geo; }, slot: function (i) { return slots[i] || { x: -200, y: -200, u: 44 }; },
        changed: changed
      });

      // Pieces on the bench, as near their true size as the bench allows, never under a finger's width.
      // Usually each gets a square place, so turning moves nothing. On a small bench they share it as they are now,
      // and it is packed again when a turned piece would hang off or lie on another.
      var bench_ = null;
      function sized(u, min, square) {
        return pieces.list.map(function (p) {
          var s = S.size(S.cells(q.shapes[p.name], p.turn)), own = Math.max(u, min / Math.min(s.w, s.h));
          return { w: (square ? Math.max(s.w, s.h) : s.w) * own, h: (square ? Math.max(s.w, s.h) : s.h) * own, u: own };
        });
      }
      function rowsOf(list, W, H, gap) {
        var rows = [], row = null, at = [];
        list.forEach(function (s, i) {
          if (!row || row.w + gap + s.w > W) rows.push(row = { w: -gap, h: 0, l: [] });
          row.l.push(i); row.w += gap + s.w; row.h = Math.max(row.h, s.h);
        });
        var tall = rows.reduce(function (t, r) { return t + r.h + gap; }, -gap), y = 0;
        if (tall > H || rows.some(function (r) { return r.w > W; })) return null;
        rows.forEach(function (r) {
          var x = (W - r.w) / 2;
          r.l.forEach(function (i) { at[i] = { x: x, y: y + (r.h - list[i].h) / 2 }; x += list[i].w + gap; });
          y += r.h + gap;
        });
        return { at: at, w: W, h: tall };
      }
      // When rows won't go: try every corner for each piece, biggest first.
      function tuck(list, W, H, gap) {
        var order = list.map(function (_, i) { return i; }).sort(function (a, b) { return list[b].w * list[b].h - list[a].w * list[a].h; });
        var done = [], at = [], tries = 0;
        function go(k) {
          if (k === order.length) return true;
          var i = order[k], w = list[i].w, h = list[i].h;
          var xs = [0].concat(done.map(function (d) { return d.x + d.w + gap; })), ys = [0].concat(done.map(function (d) { return d.y + d.h + gap; }));
          for (var b = 0; b < ys.length; b++) for (var a = 0; a < xs.length; a++) {
            var x = xs[a], y = ys[b];
            if (++tries > 20000 || x + w > W || y + h > H) continue;
            if (done.some(function (d) { return x < d.x + d.w + gap && d.x < x + w + gap && y < d.y + d.h + gap && d.y < y + h + gap; })) continue;
            done.push(at[i] = { x: x, y: y, w: w, h: h });
            if (go(k + 1)) return true;
            done.pop();
          }
          return false;
        }
        if (!go(0)) return null;
        return { at: at, w: Math.max.apply(null, done.map(function (d) { return d.x + d.w; })), h: Math.max.apply(null, done.map(function (d) { return d.y + d.h; })) };
      }
      function pack(box, min, max) {
        var W = box.w - 8, H = box.h - 8;
        bench_ = { box: box, min: min, max: max, shared: false };
        function lay(list, got) {
          var x = box.x + (box.w - got.w) / 2, y = box.y + (box.h - got.h) / 2;
          list.forEach(function (s, i) { slots[i] = { x: x + got.at[i].x + s.w / 2, y: y + got.at[i].y + s.h / 2, u: s.u }; });
        }
        for (var square = 1; square >= 0; square--) for (var u = Math.max(min, max); u >= min / 2; u -= 2) {
          var list = sized(u, min, square), got = rowsOf(list, W, H, u > min + 6 ? 18 : 4);
          if (got) { bench_.shared = !square; return lay(list, got); }
        }
        bench_.shared = true;
        for (var v = Math.max(min, max); v >= min / 2; v -= 2) for (var gap = 4; gap >= 2; gap -= 2) {
          var l = sized(v, min, 0), t = tuck(l, W, H, gap);
          if (t) return lay(l, t);
        }
        var last = sized(min / 2, min, 0);
        lay(last, rowsOf(last, W, 1e4, 2));
      }
      // Does every home still hold its piece, the way it is turned now?
      function sits() {
        var b = bench_.box;
        var r = pieces.list.map(function (p, i) {
          var s = S.size(S.cells(q.shapes[p.name], p.turn)), c = slots[i];
          return { x: c.x - s.w * c.u / 2, y: c.y - s.h * c.u / 2, w: s.w * c.u, h: s.h * c.u };
        });
        return r.every(function (a, i) {
          return a.x >= b.x + 3 && a.y >= b.y + 3 && a.x + a.w <= b.x + b.w - 3 && a.y + a.h <= b.y + b.h - 3 && r.every(function (c, k) {
            return k <= i || a.x + a.w <= c.x + 1 || c.x + c.w <= a.x + 1 || a.y + a.h <= c.y + 1 || c.y + c.h <= a.y + 1;
          });
        });
      }
      refit = function () {
        if (!bench_ || !bench_.shared || sits()) return;
        pack(bench_.box, bench_.min, bench_.max);
        pieces.arrange();
      };
      parts.push(function (r) {
        var b = r.board, big = Math.min(r.W, r.H) >= 600;
        paintHull(b, false); put(bench, r.tray.x, r.tray.y, r.tray.w, r.tray.h);
        var area = { x: b.x, y: b.y + 14, w: b.w, h: b.h - 24 };
        if (old) {
          var wide = area.w > area.h * 1.15, keep = wide ? area.w * .28 : area.h * .26;
          old.u = Math.min(keep * .8 / z.w, (wide ? area.h * .5 : keep * .8) / z.h);
          if (wide) { put(old, area.x + (keep - z.w * old.u) / 2 + 6, area.y + area.h * .1, z.w * old.u, z.h * old.u); area = { x: area.x + keep, y: area.y, w: area.w - keep, h: area.h }; }
          else { put(old, area.x + (area.w - z.w * old.u) / 2, area.y + 14, z.w * old.u, z.h * old.u); area = { x: area.x, y: area.y + keep, w: area.w, h: area.h - keep }; }
          paintOld();
        }
        geo.u = Math.min(area.w / (z.w + .5), area.h / (z.h + .4), Math.min(area.w, area.h) / 2.35);
        geo.ox = area.x + (area.w - z.w * geo.u) / 2; geo.oy = area.y + (area.h - z.h * geo.u) / 2;
        paintHole(); pack(r.tray, big ? 64 : 44, geo.u); pieces.arrange();
      });

      // Water through the gap, in exactly the shape that is missing.
      function squirt() {
        var open = pieces.open(), gap = q.outline.filter(function (k) { return open[k]; });
        if (!gap.length) return;
        var u = geo.u, d = S.path(gap, u, geo.ox, geo.oy), c = S.parse(gap);
        var cx = geo.ox + u * (c.reduce(function (t, k) { return t + k[0] + .5; }, 0) / c.length), cy = geo.oy + u * (c.reduce(function (t, k) { return t + k[1] + .5; }, 0) / c.length);
        var fx = make('div', 'bb-fx'), toX = who.getBoundingClientRect().left < cx ? -1 : 1;
        fx.innerHTML = '<svg width="100%" height="100%">' + jet(d, cx, cy, u, toX) + '</svg>';
        root.append(fx); H.noise('splash');
        var g = fx.querySelector('.bb-jet'); g.style.transformOrigin = cx + 'px ' + cy + 'px';
        move(g, [{ transform: 'scale(.25)', opacity: .6 }, { transform: 'scale(1.06)', opacity: 1 }, { transform: 'scale(.97)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 1400 });
        setTimeout(function () { fx.remove(); }, 2900);
      }
      function fillWith(list, each) {
        var used = {};
        return list.reduce(function (chain, s) {
          return chain.then(function () {
            if (!alive()) return;
            var p = pieces.list.filter(function (x) { return x.name === s.piece && !used[x.i]; })[0];
            used[p.i] = 1; pieces.put(p.i, s.turn, s.x, s.y); H.noise('bob');
            return wait(each);
          });
        }, Promise.resolve());
      }
      function full() { var a = pieces.placements(); return a.length === q.tray.length; }
      function dragAll(list) {
        pieces.list.forEach(function (p) { if (p.at) pieces.home(p.i); });
        var used = {};
        list.forEach(function (s) {
          var p = pieces.list.filter(function (x) { return x.name === s.piece && !used[x.i]; })[0];
          used[p.i] = 1; pieces.drag(p.i, s.turn, s.x, s.y);
        });
      }
      return finishView({
        answer: function () { var a = pieces.placements(); return a.length ? a : null; },
        lock: function (v) { pieces.lock(v); },
        right: function () {
          H.say('yes');
          pieces.list.forEach(function (p, i) { move(p.el, [{ filter: 'none' }, { filter: 'brightness(1.35) drop-shadow(0 0 12px #fff)' }, { filter: 'none' }], { duration: 800, delay: i * 130 }); });
          return wait(1900);
        },
        slip: function () {
          if (full()) {   // it fills the hole, but it is the same way as before
            H.say('another-way');
            move(old, [{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 800, iterations: 3 });
            pieces.list.forEach(function (p) { move(p.el, [{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 800, iterations: 3 }); });
            return wait(2600);
          }
          squirt(); return wait(3000);
        },
        again: function () { if (full()) pieces.reset(); },
        help: function () { helpOn = true; paintHole(); },
        reveal: function () {
          var sol = S.solve(q.outline, q.shapes, q.tray, [], accept) || q.solution;
          pieces.reset();
          return wait(500).then(function () { return fillWith(sol, 900); }).then(function () { return wait(800); });
        },
        ghost: function () {
          root.querySelectorAll('.bb-mark').forEach(function (m) { m.remove(); });
          var placed = pieces.placements();
          if (full() && Q.isRight(q, placed)) return [bell()];
          // It shows how to move, not where: one piece towards the hole, once; after that, just the bench.
          // Only a child putting a slip right is shown the place.
          if (!mended) {
            var first = firstLook && pieces.list.filter(function (p) { return !p.at; })[0];
            if (!first) return [bench];
            firstLook = false;
            var from = first.el.getBoundingClientRect();
            return [first.el, mark((from.left + from.width / 2 + geo.ox + z.w * geo.u / 2) / 2, (from.top + from.height / 2 + geo.oy + z.h * geo.u / 2) / 2)];
          }
          var sol = S.solve(q.outline, q.shapes, q.tray, placed, accept);
          var loose = pieces.list.filter(function (p) { return !p.at; });
          if (sol && loose.length) {
            var sig = function (n, t) { return S.keys(S.cells(q.shapes[n], t)).sort().join(); };
            var next = sol.slice(placed.length), best = null;
            next.forEach(function (s) {
              loose.forEach(function (p) {
                if (p.name !== s.piece) return;
                var taps = 0; while (sig(p.name, p.turn + taps) !== sig(s.piece, s.turn)) taps++;
                if (!best || taps < best.taps) best = { p: p, s: s, taps: taps };
              });
            });
            var size = S.size(S.cells(q.shapes[best.s.piece], best.s.turn)), path = [best.p.el];
            for (var i = 0; i < best.taps; i++) path.push(best.p.el);
            return path.concat(mark(geo.ox + (best.s.x + size.w / 2) * geo.u, geo.oy + (best.s.y + size.h / 2) * geo.u));
          }
          // Something in the hole is in the way: take it back to the bench.
          var stuck = pieces.list.filter(function (p) { return p.at; }).reverse();
          var culprit = stuck.filter(function (p) {
            return S.solve(q.outline, q.shapes, q.tray, pieces.list.filter(function (o) { return o.at && o !== p; }).map(function (o) { return { piece: o.name, turn: o.turn, x: o.at.x, y: o.at.y }; }), accept);
          })[0] || stuck[0];
          return culprit ? [culprit.el, mark(slots[culprit.i].x, slots[culprit.i].y)] : [];
        },
        test: {
          right: function () { dragAll(S.solve(q.outline, q.shapes, q.tray, [], accept)); },
          wrong: function () { dragAll(Q.slip(q)); },
          mend: function () { dragAll(S.solve(q.outline, q.shapes, q.tray, [], accept)); }
        }
      });
    }

    // ================= stop 15: fetch it by name =================
    if (q.kind === 'fetch') {
      var solid = !!SOLID[q.name] && q.tray.some(function (t) { return t.shape === 'sphere'; });
      var say = order('<span class="bb-ear">' + svg(44, 44, '<circle cx="22" cy="22" r="20" fill="#ffd34d" ' + LINE(3) + '/><path d="M9,17 H15 L23,10 V34 L15,27 H9 Z" fill="#fff" ' + LINE(2.5) + '/><path d="M28,16 q5,6 0,12 M32,11 q10,11 0,22" fill="none" ' + LINE(3) + '/>') + '</span><span class="bb-word">' + q.name + '</span>', 'Fetch the ' + q.name + '. Say it again');
      say.classList.add('bb-fetch');
      // A small outline to help, never matching the right thing on the shelf like for like.
      function hint() {
        if (say.querySelector('.bb-outline')) return;
        var art;
        if (solid) art = P.solid({ kind: q.name, view: q.name === 'sphere' ? 2 : 1, hidden: false });
        else {
          var best = 0, far = -1;
          for (var t = 0; t < 180; t += 15) {
            var near = Math.min.apply(null, q.tray.filter(function (o, i) { return Q.isRight(q, i); }).map(function (o) {
              var p = { square: 90, rectangle: 180, triangle: 120 }[o.shape] || 180, d = (((t - o.tilt) % p) + p) % p;
              return Math.min(d, p - d);
            }));
            if (near > far) { far = near; best = t; }
          }
          art = P.shape({ kind: q.name, turn: best, hole: true });
        }
        say.insertAdjacentHTML('beforeend', '<span class="bb-outline">' + art + '</span>');
      }
      if (slippedOn === q) hint();
      // Sound off and nothing done for eight seconds: the word alone is no help to a child who cannot read it.
      var quietFor;
      function quiet() {
        clearTimeout(quietFor);
        quietFor = setTimeout(function () { if (!alive()) return; if (H.muted()) hint(); else quiet(); }, 8000);
      }
      window.addEventListener('pointerdown', quiet, true); window.addEventListener('keydown', quiet, true); quiet();
      var tints = shuffle(TINTS.slice());
      var things = q.tray.map(function (t, i) {
        var art = solid ? P.solid({ kind: t.shape, view: 0 }) : P.shape({ kind: t.shape, turn: t.tilt, colour: tints[i] });
        var b = card('<span style="position:absolute;inset:6px;display:flex;align-items:center;justify-content:center">' +
          (solid ? '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M0,42 L72,96 H100 V100 H0Z" fill="#c98d4e" ' + LINE(2) + '/></svg>' : '') +
          '<span class="bb-obj" style="position:relative;display:block;width:' + t.size * 100 + '%;height:' + t.size * 100 + '%">' + art + '</span></span>', 'Thing ' + (i + 1), function () {});
        b.querySelector('.bb-obj>svg').style.cssText = 'width:100%;height:100%';
        return b;
      });
      var pick = chooser(things, q.tray.map(function (_, i) { return i; }), false, function (i) {
        var o = things[i].querySelector('.bb-obj');
        move(o, [{ transform: 'translateY(0)' }, { transform: 'translateY(-14%) rotate(8deg)' }, { transform: 'none' }], { duration: 500 });
      });
      parts.push(function (r) {
        var f = r.full; paintHull(f, true); bench.style.display = 'none';
        grid(things, head(say, r, f, 320), 300);
      });
      // Solids come down a ramp first: the ball rolls, the others slide and tip.
      if (solid) setTimeout(function () {
        if (!alive()) return;
        things.forEach(function (b, i) {
          var o = b.querySelector('.bb-obj'), ball = q.tray[i].shape === 'sphere';
          move(o, [{ transform: 'translate(-55%,-60%) rotate(' + (ball ? -360 : 24) + 'deg)' }, { transform: 'translate(0,0) rotate(0)' }], { duration: 1100, delay: i * 180, easing: 'cubic-bezier(.45,0,.7,1)', fill: 'backwards' });
          if (!ball) [1, 2, 0].forEach(function (v, k) {
            setTimeout(function () { if (!alive()) return; o.innerHTML = P.solid({ kind: q.tray[i].shape, view: v }); o.firstChild.style.cssText = 'width:100%;height:100%'; }, i * 180 + k * 370 + 40);
          });
        });
        H.noise('tick');
      }, 100);
      var named = function (i) { var n = note(q.tray[i].shape, 0, 0), r = things[i].getBoundingClientRect(); n.style.left = r.left + r.width / 2 + 'px'; n.style.top = r.bottom - 14 + 'px'; };
      var fetchView = finishView({
        answer: pick.answer,
        right: function () { var i = pick.answer(); H.say(q.name); things.forEach(function (c, k) { if (k !== i) c.style.opacity = .35; }); return wait(1600); },
        slip: function (a) { slippedOn = q; hint(); things[a].classList.add('is-wrong'); named(a); H.say(q.tray[a].shape); return wait(2600); },
        again: function () { pick.clear(); },
        help: hint,
        reveal: function () { clearNotes(); pick.show(Q.answer(q)); named(Q.answer(q)); H.say(q.name); return wait(2200); },
        ghost: function () { var a = pick.answer(); return a != null && Q.isRight(q, a) ? [bell()] : [say]; },
        test: tests(pick)
      });
      var gone = fetchView.destroy;
      fetchView.destroy = function () { clearTimeout(quietFor); window.removeEventListener('pointerdown', quiet, true); window.removeEventListener('keydown', quiet, true); gone(); };
      return fetchView;
    }

    // ================= stop 32: count the sides =================
    function numberTiles(list) { return list.map(function (n) { return card(String(n), String(n), function () {}); }); }
    if (q.kind === 'sides') {
      var label = order(svg(44, 44, '<path d="M22,6 L40,38 H4 Z" fill="#fff" ' + LINE(3) + '/><path d="M22,6 L40,38" stroke="#e4572e" stroke-width="7" stroke-linecap="round"/>') + '<span>sides</span>', 'How many sides?');
      var shape = make('div', 'bb-thing'), snail = make('div', 'bb-thing'); root.append(shape, snail); snail.style.display = 'none';
      var tiles = numberTiles([3, 4, 5, 6]), pickS = chooser(tiles, [3, 4, 5, 6], false, function (i) { H.say(H.numberIds(i + 3)); });
      var box = { x: 0, y: 0, s: 100 };
      var pts = function () { return q.points.map(function (p) { return [box.x + p[0] * box.s, box.y + p[1] * box.s]; }); };
      parts.push(function (r) {
        var b = r.board; paintHull(b, true); put(bench, r.tray.x, r.tray.y, r.tray.w, r.tray.h);
        var in_ = head(label, r, b, 200), s = Math.min(in_.w - 8, in_.h - 8);
        box = { x: in_.x + (in_.w - s) / 2, y: in_.y + (in_.h - s) / 2, s: s };
        put(shape, box.x, box.y, s, s);
        shape.innerHTML = svg(100, 100, '<path d="M' + q.points.map(function (p) { return p[0] * 100 + ',' + p[1] * 100; }).join('L') + 'Z" fill="' + TINTS[(q.tilt || 0) % 6] + '" ' + LINE(1.6) + '/>');
        grid(tiles, r.tray, 150);
      });
      var walk = function () {
        clearNotes(); snail.style.display = '';
        var p = pts(), sn = clamp(box.s * .2, 44, 90), n = p.length;
        put(snail, p[0][0] - sn / 2, p[0][1] - sn * .7, sn, sn * .77); snail.innerHTML = P.snail({}); snail.style.transition = 'left .5s linear, top .5s linear';
        var chain = wait(200);
        p.forEach(function (a, i) {
          var b = p[(i + 1) % n];
          chain = chain.then(function () {
            if (!alive()) return;
            snail.style.left = b[0] - sn / 2 + 'px'; snail.style.top = b[1] - sn * .7 + 'px';
            return wait(520).then(function () { if (!alive()) return; note('&#9873; ' + (i + 1), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); H.noise('tick'); });
          });
        });
        return chain.then(function () {
          if (!alive()) return;
          H.say(H.numberIds(q.sides).concat('sides', q.sides === 5 ? 'pentagon' : q.sides === 6 ? 'hexagon' : []));
          var len = p.map(function (a, i) { var b = p[(i + 1) % n]; return Math.hypot(a[0] - b[0], a[1] - b[1]); });
          // a square standing on a corner turns upright and back: still a square
          if (n === 4 && Math.max.apply(null, len) - Math.min.apply(null, len) < box.s * .03) {
            var up = 45 - (((q.tilt % 90) + 90) % 90);
            clearNotes(); snail.style.display = 'none';
            move(shape, [{ transform: 'rotate(0)' }, { transform: 'rotate(' + up + 'deg)', offset: .35 }, { transform: 'rotate(' + up + 'deg)', offset: .65 }, { transform: 'rotate(0)' }], { duration: 2400 });
            return wait(2600);
          }
          return wait(1500);
        });
      };
      return finishView({
        answer: pickS.answer,
        right: function () { H.say(H.numberIds(q.sides).concat('sides')); move(shape, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 600, iterations: 2 }); return wait(1600); },
        slip: walk,
        again: function () { pickS.clear(); },
        help: function () { snail.style.display = ''; var p = pts()[0], sn = clamp(box.s * .2, 44, 90); put(snail, p[0] - sn / 2, p[1] - sn * .7, sn, sn * .77); snail.innerHTML = P.snail({ flag: '' }); },
        reveal: function () { return walk().then(function () { pickS.show(q.sides); }); },
        ghost: function () { var a = pickS.answer(); return a === q.sides ? [bell()] : [label]; },
        test: tests(pickS)
      });
    }

    // ================= the other half, across the mirror =================
    if (q.kind === 'mirror') {
      var labelM = order(svg(44, 44, '<path d="M22,3 V41" ' + LINE(4) + '/><path d="M17,10 L5,34 H17 Z" fill="#ff8a5c" ' + LINE(3) + '/><path d="M27,10 L39,34 H27 Z" fill="#fff" ' + LINE(3) + ' stroke-dasharray="4 4"/>') + '<span>mirror</span>', 'Make the other half match');
      var half = make('div', 'bb-thing'); root.append(half); bench.style.display = 'none';
      var spots = [], on = {}, geoM = { x: 0, y: 0, u: 60 };
      for (var yy = 0; yy < 4; yy++) for (var xx = 3; xx < 6; xx++) spots.push([xx, yy]);
      var keys = spots.map(function (c) {
        var b = make('button', 'bb-cell'); b.type = 'button'; b.setAttribute('aria-label', 'Square: row ' + (c[1] + 1) + ', ' + (c[0] - 2) + ' from the mirror'); b.setAttribute('aria-pressed', 'false'); root.append(b);
        b.addEventListener('click', function () { if (locked) return; on[c] = !on[c]; b.classList.remove('is-wrong', 'is-miss'); paintCells(); H.noise('bob'); changed(); });
        return b;
      });
      var paintCells = function () { keys.forEach(function (b, i) { b.classList.toggle('is-on', !!on[spots[i]]); b.setAttribute('aria-pressed', String(!!on[spots[i]])); }); };
      var chosen = function () { var l = spots.filter(function (c) { return on[c]; }); return l.length ? l : null; };
      var setM = function (list) { var want = {}; list.forEach(function (c) { want[c] = 1; }); spots.forEach(function (c, i) { if (!!on[c] !== !!want[c]) keys[i].click(); }); };
      parts.push(function (r) {
        var f = r.full; paintHull(f, true);
        var in_ = head(labelM, r, f, 220), u = Math.min((in_.w + 10) / 6, in_.h / 4);
        geoM = { x: in_.x + (in_.w - 6 * u) / 2, y: in_.y + (in_.h - 4 * u) / 2, u: u };
        put(half, geoM.x, geoM.y, 6 * u, 4 * u);
        var lines = '';
        for (var y = 0; y < 4; y++) for (var x = 0; x < 3; x++) {
          var filled = q.cells.some(function (c) { return c[0] === x && c[1] === y; });
          lines += '<rect x="' + (x * 100 + 4) + '" y="' + (y * 100 + 4) + '" width="92" height="92" rx="12" fill="' + (filled ? '#ff8a5c' : '#fffdf7') + '" ' + (filled ? LINE(6) : 'stroke="#2b2250" stroke-opacity=".25" stroke-width="3"') + '/>';
        }
        half.innerHTML = svg(600, 400, lines + '<path d="M300,-14 V414" ' + LINE(18) + '/><path d="M300,-14 V414" stroke="#cfeaf5" stroke-width="9" stroke-linecap="round"/>');
        keys.forEach(function (b, i) { var c = spots[i]; put(b, geoM.x + c[0] * u + 3, geoM.y + c[1] * u + 1, u - 4, u - 3); });
      });
      // Fold the child's half over the mirror: it should land exactly on the other one.
      var fold = function () {
        var want = {}; Q.answer(q).forEach(function (c) { want[c] = 1; });
        var fx = make('div', 'bb-thing bb-ghosted'), u = geoM.u; fx.style.zIndex = 4; root.append(fx);
        put(fx, geoM.x + 3 * u, geoM.y, 3 * u, 4 * u);
        fx.innerHTML = svg(300, 400, (chosen() || []).map(function (c) { return '<rect x="' + ((c[0] - 3) * 100 + 14) + '" y="' + (c[1] * 100 + 14) + '" width="72" height="72" rx="10" fill="#5aa9f0" fill-opacity=".75" ' + LINE(5) + '/>'; }).join(''));
        fx.style.transformOrigin = '0 50%'; fx.style.transform = 'scaleX(-1)';
        move(fx, [{ transform: 'scaleX(1)' }, { transform: 'scaleX(-1)' }], { duration: 1200, easing: 'ease-in-out' });
        return wait(1300).then(function () {
          if (!alive()) return;
          spots.forEach(function (c, i) { if (on[c] && !want[c]) keys[i].classList.add('is-wrong'); if (!on[c] && want[c]) keys[i].classList.add('is-miss'); });
          return wait(2200).then(function () { fx.remove(); });
        });
      };
      return finishView({
        answer: chosen,
        right: function () { H.say('the-same'); move(half, [{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 600, iterations: 2 }); return wait(1600); },
        slip: function () { H.say('make-it-match'); return fold(); },
        again: function () { on = {}; paintCells(); keys.forEach(function (b) { b.classList.remove('is-wrong', 'is-miss'); }); },
        help: function () {
          var m = q.cells[0];   // one pair shown, as in the picture cards
          spots.forEach(function (c, i) { if (c[0] === 5 - m[0] && c[1] === m[1]) keys[i].style.borderColor = '#e4572e'; });
        },
        reveal: function () { on = {}; paintCells(); var l = Q.answer(q); return l.reduce(function (ch, c) { return ch.then(function () { if (!alive()) return; on[c] = true; paintCells(); H.noise('bob'); return wait(600); }); }, wait(100)).then(function () { return wait(900); }); },
        ghost: function () {
          var a = chosen(); if (a && Q.isRight(q, a)) return [bell()];
          var c = q.cells[0];
          return [mark(geoM.x + (c[0] + .5) * geoM.u, geoM.y + (c[1] + .5) * geoM.u), mark(geoM.x + 3 * geoM.u, geoM.y + (c[1] + .5) * geoM.u)];
        },
        test: { right: function () { setM(Q.answer(q)); }, wrong: function () { setM(Q.slip(q)); }, mend: function () { setM(Q.answer(q)); } }
      });
    }

    // ================= solids pressed in the sand =================
    if (q.kind === 'print') {
      var toPrint = !!q.solid;   // shown a solid, pick its print
      var names = shuffle(q.choices.slice()), target = make('div', 'bb-thing'), extra = make('div', 'bb-thing'); root.append(target, extra);
      var art = toPrint ? P.solid({ kind: SOLID[q.solid] }) : P.print({ kind: q.print });
      var labelP = order(svg(44, 44, '<ellipse cx="22" cy="28" rx="20" ry="12" fill="#f3cf87" ' + LINE(3) + '/><rect x="14" y="22" width="16" height="11" fill="#a9742f" ' + LINE(2) + '/>') + '<span>which?</span>', toPrint ? 'Which print does it make?' : 'Which one made this print?');
      var opts = names.map(function (n) { return card(toPrint ? P.print({ kind: n }) : P.solid({ kind: SOLID[n] }), toPrint ? n + ' print' : n, function () {}); });
      var pickP = chooser(opts, names, false, function (i) { H.say(SOLID[names[i]] || names[i]); });
      var geoP = { x: 0, y: 0, w: 100, h: 100 };
      var lay = function () {
        var two = extra.innerHTML !== '', g = geoP, w = two ? g.w / 2 : g.w;
        put(target, g.x + 6, g.y, w - 12, g.h); put(extra, g.x + w + 6, g.y, two ? w - 12 : 0, g.h);
      };
      target.innerHTML = art;
      parts.push(function (r) {
        var b = r.board; paintHull(b, true); put(bench, r.tray.x, r.tray.y, r.tray.w, r.tray.h);
        geoP = head(labelP, r, b, 220); lay(); grid(opts, r.tray, 220);
      });
      // Show what this solid really prints.
      var press = function (kind) {
        var marks = { cube: ['square'], cuboid: ['rectangle'], 'square pyramid': ['square', 'triangle'], cylinder: ['circle', 'rectangle'] };
        extra.innerHTML = '<div style="display:flex;flex-direction:column;height:100%"><div style="flex:1;min-height:0">' + P.solid({ kind: SOLID[kind], hidden: false }) + '</div><div style="flex:1;min-height:0">' + P.print({ kind: SOLID[kind] }) + '</div></div>';
        extra.querySelectorAll('svg').forEach(function (s) { s.style.cssText = 'width:100%;height:100%'; });
        lay();
        var top = extra.firstChild.firstChild;
        move(top, [{ transform: 'translateY(0)' }, { transform: 'translateY(75%)' }, { transform: 'translateY(0)' }], { duration: 1400, delay: 200 });
        H.noise('bob');
        return marks[kind];
      };
      return finishView({
        answer: pickP.answer,
        right: function () { press(toPrint ? q.solid : pickP.answer()); H.say('yes'); return wait(2200); },
        slip: function (a) {
          var i = names.indexOf(a); opts[i].classList.add('is-wrong');
          var solidName = toPrint ? q.solid : a;
          press(solidName); H.say(SOLID[solidName]);
          return wait(3200);
        },
        again: function () { pickP.clear(); extra.innerHTML = ''; lay(); },
        help: function () { var t = target.querySelector('svg'); if (t) t.style.filter = 'drop-shadow(0 0 10px #ffc737)'; },
        reveal: function () { pickP.show(Q.answer(q)); press(toPrint ? q.solid : Q.answer(q)); return wait(3000); },
        ghost: function () { var a = pickP.answer(); return a != null && Q.isRight(q, a) ? [bell()] : [labelP]; },
        test: tests(pickP)
      });
    }

    // ================= faces, edges, corners =================
    if (q.kind === 'count') {
      var CUBE = 'M6,14 H30 V38 H6 Z M6,14 L14,6 H38 L30,14 M38,6 V30 L30,38';
      var icon = {
        faces: '<path d="M6,14 H30 V38 H6 Z" fill="#ffd34d"/><path class="bb-flash" d="M6,14 H30 V38 H6 Z" fill="#e4572e"/><path d="' + CUBE + '" fill="none" ' + LINE(2.5) + '/>',
        edges: '<path d="' + CUBE + '" fill="none" ' + LINE(2.5) + '/><path class="bb-flash" d="M6,14 V38" stroke="#e4572e" stroke-width="6" stroke-linecap="round"/>',
        corners: '<path d="' + CUBE + '" fill="none" ' + LINE(2.5) + '/><circle class="bb-flash" cx="30" cy="14" r="6.5" fill="#e4572e" ' + LINE(1.5) + '/>'
      };
      var labelC = order(svg(44, 44, icon[q.of]) + '<span>' + q.of + '</span>', 'How many ' + q.of + '?');
      labelC.classList.add('bb-count');
      var big = make('div', 'bb-thing'); root.append(big);
      big.innerHTML = P.solid({ kind: SOLID[q.solid] });
      // At the start one face, edge or corner of the big solid shows what is meant, then goes.
      (function () {
        var v = corners(), box = q.solid === 'square pyramid';
        var mark = q.of === 'faces' ? '<path d="M' + (box ? FACES.pyramid[2] : FACES.box[0]).map(function (i) { return v[i].join(','); }).join('L') + 'Z" fill="#e4572e" fill-opacity=".75" ' + LINE(5) + '/>' :
          q.of === 'edges' ? (function (a, b) { var d = 'M' + v[a].join(',') + 'L' + v[b].join(','); return '<path d="' + d + '" fill="none" ' + LINE(15) + '/><path d="' + d + '" fill="none" stroke="#ff6a3d" stroke-width="9" stroke-linecap="round"/>'; })(box ? 3 : 6, box ? 2 : 7) :
          '<circle cx="' + v[box ? 4 : 6][0] + '" cy="' + v[box ? 4 : 6][1] + '" r="13" fill="#ff6a3d" ' + LINE(4) + '/>';
        big.firstChild.insertAdjacentHTML('beforeend', '<g class="bb-one"><g class="bb-flash">' + mark + '</g></g>');
        setTimeout(function () { var one = big.querySelector('.bb-one'); if (one) one.remove(); }, 4500);
      })();
      // where each corner of the solid is drawn, on the picture's 200 by 200
      function corners() {
        var hold = make('div', null, P.solid({ kind: SOLID[q.solid], corners: true }));
        return [].map.call(hold.querySelectorAll('circle'), function (c) { return [+c.getAttribute('cx'), +c.getAttribute('cy')]; });
      }
      var tilesC = numberTiles([5, 6, 8, 12]), pickC = chooser(tilesC, [5, 6, 8, 12], false, function (i) { H.say(H.numberIds([5, 6, 8, 12][i])); });
      var geoC = { x: 0, y: 0, s: 100 };
      parts.push(function (r) {
        var b = r.board; paintHull(b, true); put(bench, r.tray.x, r.tray.y, r.tray.w, r.tray.h);
        var in_, lh, ic;
        if (r.short) {
          lh = clamp(r.who.y - r.top - 4, 72, 116); ic = Math.min(lh - 30, r.who.w - 8);
          put(labelC, 3, r.top, r.who.w + 2, lh); in_ = { x: b.x + 10, y: b.y + 12, w: b.w - 20, h: b.h - 24 };
        } else {
          lh = clamp(b.h * .26, 70, 150); ic = lh - 14;
          var lw = Math.min(ic + 180, b.w - 30);
          put(labelC, b.x + (b.w - lw) / 2, b.y + 24, lw, lh); in_ = { x: b.x + 14, y: b.y + lh + 32, w: b.w - 28, h: b.h - lh - 46 };
        }
        labelC.style.setProperty('--ic', ic + 'px');
        var s = Math.min(in_.w, in_.h);
        geoC = { x: in_.x + (in_.w - s) / 2, y: in_.y + (in_.h - s) / 2, s: s };
        put(big, geoC.x, geoC.y, s, s); grid(tilesC, r.tray, 150);
      });
      // Number every one of them, in turn.
      var tally = function () {
        clearNotes();
        var v = corners();
        var faces = q.solid === 'square pyramid' ? FACES.pyramid : FACES.box, seen = {}, edges = [];
        faces.forEach(function (f) { f.forEach(function (a, i) { var b = f[(i + 1) % f.length], k = Math.min(a, b) + '-' + Math.max(a, b); if (!seen[k]) { seen[k] = 1; edges.push([a, b]); } }); });
        var groups = q.of === 'corners' ? v.map(function (_, i) { return [i]; }) : q.of === 'edges' ? edges : faces;
        var at = groups.map(function (g) { return [0, 1].map(function (k) { return geoC[k ? 'y' : 'x'] + g.reduce(function (t, i) { return t + v[i][k]; }, 0) / g.length * geoC.s / 200; }); });
        // nudge labels apart so each one can be counted
        for (var n = 0; n < 60; n++) at.forEach(function (a, i) {
          at.forEach(function (b, j) {
            if (i >= j) return;
            var dx = a[0] - b[0] || (i - j) * .5, dy = a[1] - b[1], d = Math.hypot(dx, dy) || 1;
            if (d < 36) { var k = (36 - d) / d / 2; a[0] += dx * k; a[1] += dy * k; b[0] -= dx * k; b[1] -= dy * k; }
          });
        });
        return at.reduce(function (ch, p, i) { return ch.then(function () { if (!alive()) return; note(String(i + 1), p[0], p[1]); H.noise('tick'); return wait(400); }); }, wait(100))
          .then(function () { if (alive()) H.say(H.numberIds(groups.length).concat(q.of)); return wait(1800); });
      };
      return finishView({
        answer: pickC.answer,
        right: function () { H.say(H.numberIds(Q.answer(q)).concat(q.of)); move(big, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 600, iterations: 2 }); return wait(1800); },
        slip: tally,
        again: function () { pickC.clear(); clearNotes(); },
        help: function () { big.innerHTML = P.solid({ kind: SOLID[q.solid], corners: q.of === 'corners' }); },
        reveal: function () { return tally().then(function () { pickC.show(Q.answer(q)); }); },
        ghost: function () { var a = pickC.answer(); return a === Q.answer(q) ? [bell()] : [labelC]; },
        test: tests(pickC)
      });
    }

    // ================= sort by one rule =================
    var RULE = { 'three sides': ['3 sides', ['three', 'sides']], 'four sides': ['4 sides', ['four', 'sides']], 'no corners': ['no corners', ['zero', 'corners']], 'more than four sides': ['more than 4 sides', ['greater-than', 'four', 'sides']] };
    var labelR = order('<span>' + RULE[q.rule][0] + '</span>', 'Choose all with ' + q.rule);
    bench.style.display = 'none';
    var sorts = q.items.map(function (t, i) { return card(itemArt(t.name, TINTS[i]), t.name, function () {}); });
    var pickR = chooser(sorts, q.items.map(function (_, i) { return i; }), true);
    parts.push(function (r) {
      var f = r.full; paintHull(f, true);
      grid(sorts, head(labelR, r, f, 340), 260);
    });
    function badge(i) { var n = q.items[i].sides; sorts[i].insertAdjacentHTML('beforeend', '<span class="bb-badge">' + n + '</span>'); }
    return finishView({
      answer: pickR.answer,
      right: function () { H.say('yes'); sorts.forEach(function (c, i) { if (!c.classList.contains('is-on')) c.style.opacity = .3; }); return wait(1800); },
      slip: function (a) {
        var want = Q.answer(q);
        q.items.forEach(function (_, i) {
          var picked = a.indexOf(i) >= 0, should = want.indexOf(i) >= 0;
          if (picked !== should) { sorts[i].classList.add(picked ? 'is-wrong' : 'is-miss'); badge(i); }
        });
        H.say(RULE[q.rule][1]);
        return wait(3200);
      },
      again: function () { pickR.clear(); clearNotes(); sorts.forEach(function (c) { c.classList.remove('is-wrong', 'is-miss'); }); },
      help: function () { sorts.forEach(function (_, i) { badge(i); }); },
      reveal: function () { pickR.show(Q.answer(q)); Q.answer(q).forEach(badge); return wait(2600); },
      ghost: function () { var a = pickR.answer(); return a && Q.isRight(q, a) ? [bell()] : [labelR]; },
      test: tests(pickR)
    });
  }

  // ------------------------------------------------------------ pictures
  function tale(el) {
    var t = make('div', 'bb-tale'); el.append(t);
    var over = el.parentElement;
    if (over && over.classList.contains('hb-over') && !over.querySelector('.hb-place-slipway')) {
      var old = over.querySelector('.hb-scene'); if (old) old.remove();
      H.place(over, 'slipway');
    }
    return t;
  }
  // A whole boat: hull, mast and flag. hole: a shape name, or null when it is mended.
  function boat(opt) {
    var hole = opt.hole, c = hole ? P.shape.corners(hole, 1, 0) : [];
    var cut = hole === 'circle' ? '<circle cx="190" cy="232" r="42" fill="#1f4a6e" ' + LINE(5) + '/>' :
      hole ? '<path transform="translate(190 232) scale(.6) translate(-100 -110)" d="M' + c.join('L') + 'Z" fill="#1f4a6e" ' + LINE(9) + '/>' : '';
    var flag = opt.flag ? '<path d="M206,24 L292,52 L206,82 Z" fill="#ff8a5c" ' + LINE(5) + '/>' : '<path d="M206,24 H268 L254,42 L268,60 H206 Z" fill="#fffdf2" ' + LINE(4) + '/>';
    return svg(420, 310, '<path d="M200,170 V20" ' + LINE(14) + '/><path d="M200,170 V20" stroke="#d99a55" stroke-width="7"/>' + flag +
      '<path d="M194,44 L96,158 H194 Z" fill="#fff0d2" ' + LINE(5) + '/>' +
      '<path d="M14,170 H406 Q396,262 330,292 H92 Q30,268 14,170 Z" fill="#3fae9f" ' + LINE(6) + '/><path d="M40,240 H382 Q366,276 330,292 H92 Q58,278 40,240 Z" fill="#e8503f"/>' +
      '<path d="M8,162 H412 V184 H8 Z" fill="#ffc737" ' + LINE(5) + '/><g fill="#fff0d2" ' + LINE(4) + '><circle cx="78" cy="212" r="15"/><circle cx="318" cy="212" r="15"/></g>' + cut);
  }
  function scene(el, opt) {
    var t = tale(el), add = function (html) { var d = make('div', null, html); t.append(d); return d; };
    var b = add(boat(opt)), f = add(H.who.fettle({ pose: opt.fettle || 'idle' })), d = opt.dollop ? add(H.who.dollop({ pose: opt.dollop })) : null;
    var s = { t: t, boat: b, fettle: f, dollop: d, add: add, at: {} };
    var extra = [], covers = [];
    s.over = function (node) { covers.push(node); arrange(); };
    s.on = function (node, fx, fy, fw) { extra.push([node, fx, fy, fw]); arrange(); };
    function arrange() {
      if (!t.isConnected) return;
      var W = innerWidth, Ht = innerHeight, wide = W > Ht, low = wide && Ht < 500;
      var bw = wide ? Math.min(W * .56, Ht * (low ? .82 : opt.top || 1)) : W * .96, bh = bw * 310 / 420;
      var foot = wide ? Ht * (low ? .72 : opt.foot || .84) : Ht * .66, x = (W - bw) / 2;
      put(b, x, foot - bh, bw, bh); s.at = { x: x, y: foot - bh, w: bw };
      var fw = wide ? Math.min(W * .2, Ht * .36) : W * .36;
      put(f, wide ? x - fw * .95 : W * .04, (wide ? foot : Ht * .9) - fw * 1.3, fw, fw * 1.3);
      if (d) { var dw = wide ? Math.min(W * .2, Ht * .38) : W * .34; put(d, wide ? Math.min(W - dw - 4, x + bw * .98) : W - dw - 6, (wide ? foot : Ht * .9) - dw * 1.4, dw, dw * 1.4); }
      covers.forEach(function (n) { put(n, x, foot - bh, bw, bh); });
      extra.forEach(function (e) { var w = bw * e[3]; put(e[0], x + bw * e[1] - w / 2, foot - bh + bh * e[2] - w / 2, w, w); });
    }
    window.addEventListener('resize', arrange); arrange(); requestAnimationFrame(arrange); setTimeout(arrange, 0);
    return s;
  }
  function piece(name, turn) { var c = S.cells(piecesFor[name], turn || 0), z = S.size(c); return S.art(c, 100 / Math.max(z.w, z.h), COLOUR[name]); }
  var piecesFor = { square: [[0, 0, 'N'], [0, 0, 'E'], [0, 0, 'S'], [0, 0, 'W']], tri: [[0, 0, 'N'], [0, 0, 'W']] };
  var PLAN = svg(100, 100, '<rect x="4" y="12" width="92" height="76" rx="6" fill="#cfe6ff" ' + LINE(4) + '/><g transform="rotate(180 50 50)" fill="none" ' + LINE(3) + '><path d="M18,56 H82 L72,74 H30 Z M50,56 V22 L68,46 H50"/></g>');

  var story = [
    { noise: 'fettle', ms: 4800, draw: function (el) {
      var s = scene(el, { hole: 'triangle', fettle: 'happy' });
      var plan = s.add(PLAN); s.on(plan, .12, .42, .24);
      move(plan, [{ transform: 'rotate(-6deg)' }, { transform: 'rotate(8deg)' }], { duration: 1200, iterations: 4, direction: 'alternate' });
    } },
    { noise: 'splash', ms: 4800, draw: function (el) {
      var s = scene(el, { hole: 'triangle', fettle: 'oops', dollop: 'oops' });
      var c = P.shape.corners('triangle').map(function (p) { return [190 + (p[0] - 100) * .6, 232 + (p[1] - 110) * .6]; });
      var water = s.add(svg(420, 310, jet('M' + c.join('L') + 'Z', 190, 232, 70, 1))); s.over(water);
      water.style.transformOrigin = '45% 75%';
      move(water, [{ transform: 'scale(.2)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 900 });
    } },
    { noise: 'fettle', ms: 5200, draw: function (el) {
      var s = scene(el, { hole: 'triangle', fettle: 'point', dollop: 'idle' });
      var round = s.add(svg(100, 100, '<circle cx="50" cy="50" r="40" fill="#ff8fc0" ' + LINE(5) + '/>')); s.on(round, .45, .75, .2);
      setTimeout(function () { if (!s.t.isConnected) return; H.noise('bob'); move(round, [{ transform: 'none' }, { transform: 'translate(60%,-190%)' }, { transform: 'translate(150%,60%)' }], { duration: 1100, fill: 'forwards' }); }, 1200);
      setTimeout(function () {
        if (!s.t.isConnected) return;
        s.fettle.innerHTML = H.who.fettle({ pose: 'happy' });
        var box = s.add('<div style="display:flex;flex-wrap:wrap;gap:4%;align-content:center;justify-content:center;height:100%;background:#c98d4e;border:4px solid ' + INK + ';border-radius:18px">' +
          [piece('tri'), piece('square'), piece('tri', 2)].map(function (a) { return '<div style="width:28%;height:28%">' + a + '</div>'; }).join('') + '</div>');
        s.on(box, .2, .96, .3);
        move(box, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 500 });
      }, 2800);
    } }
  ];

  function prompt(q) {
    switch (q.kind) {
      case 'fit': return ['where-does-it-go'];
      case 'another': return ['another-way'];
      case 'fetch': return [q.name];
      case 'sides': return ['how-many', 'sides'];
      case 'mirror': return ['make-it-match'];
      case 'print': return ['where-does-it-go'];
      case 'count': return ['how-many', q.of];
      case 'sort': return q.rule === 'no corners' ? ['zero', 'corners'] : q.rule === 'more than four sides' ? ['greater-than', 'four', 'sides'] : [q.rule.split(' ')[0], 'sides'];
    }
  }
  var tried = '';

  H.play({
    mount: document.getElementById('game'),
    questions: Q,
    game: {
      id: 'build-a-boat', title: 'Build a Boat', who: 'fettle', place: 'slipway',
      story: story,
      prompt: function (q) { var first = tried !== q.kind; tried = q.kind; return (first ? ['lets-try'] : []).concat(prompt(q)); },
      show: show,
      cover: function (el) {
        var s = scene(el, { hole: 'square', fettle: 'happy', dollop: 'idle', top: .9, foot: .76 });
        var loose = s.add(piece('square')); loose.style.rotate = '14deg'; s.on(loose, .8, .82, .15);
      },
      between: function (el, stop, sg) {
        var s = scene(el, { fettle: 'happy', dollop: 'happy' });
        move(s.boat, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 1600 });
        H.noise('fettle');
        return 2400;
      },
      // the spare piece from behind Fettle's ear is the boat's flag
      finish: function (el) {
        var s = scene(el, { flag: true, fettle: 'happy', dollop: 'happy', top: .8, foot: .72 });
        move(s.boat, [{ transform: 'rotate(-2deg)' }, { transform: 'rotate(2deg)' }], { duration: 1800, iterations: Infinity, direction: 'alternate' });
      }
    }
  });
})();
