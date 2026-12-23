/* SNAP: fitting shapes on a square grid, with quarter turns. Games 10 and 11. No other files needed.
 *
 * Each grid square is four triangles N, E, S, W. A cell is [x, y, 'N'] (y down), or the key "x,y,N".
 *   HARBOUR.snap.cells(shape, turn)            shape = [[x,y,q]..] turned clockwise `turn` quarters and pushed to the top left
 *   HARBOUR.snap.keys(cells, x, y)             -> ["x,y,N"..]
 *   HARBOUR.snap.size(cells)                   -> {w, h} in squares
 *   HARBOUR.snap.path(keys, u, ox, oy)         SVG path round those triangles, one square = u
 *   HARBOUR.snap.fit(open, shape, turn, fx, fy, reach) -> {x, y} nearest (fx, fy) where every triangle is in open{}, or null
 *   HARBOUR.snap.solve(outline, shapes, names, placed, accept) -> placements completing `placed`, or null
 *   HARBOUR.snap.pieces(options) -> the pieces themselves: drag, tap to turn, keyboard.
 *       { root (position:fixed pieces go in it), shapes, names:[..], turns:[..], outline:[keys], reach (squares),
 *         colour:{name: css}, board:()=>({ox, oy, u}), slot:(i)=>({x, y, u}) its home, top left, changed(), busy() }
 *     .list [{el, name, turn, at:{x,y}|null}]   .placements()   .open()   .arrange()   .lock(v)   .reset()
 *     .put(i, turn, x, y)  .home(i)             move without a hand     .drag(i, turn, x, y) the same, by real pointer events
 *   Keyboard: Enter picks a piece up, arrows move it, Space or R turns it, Enter puts it down, Escape sends it home.
 */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {}, S = H.snap = {}, Q = 'NESW', INK = '#2b2250';

  S.cells = function (shape, turn) {
    var c = shape;
    for (var t = 0; t < ((turn % 4) + 4) % 4; t++) c = c.map(function (k) { return [-k[1], k[0], Q[(Q.indexOf(k[2]) + 1) % 4]]; });
    var mx = Math.min.apply(null, c.map(function (k) { return k[0]; })), my = Math.min.apply(null, c.map(function (k) { return k[1]; }));
    return c.map(function (k) { return [k[0] - mx, k[1] - my, k[2]]; });
  };
  S.keys = function (cells, x, y) { return cells.map(function (k) { return (k[0] + (x || 0)) + ',' + (k[1] + (y || 0)) + ',' + k[2]; }); };
  S.parse = function (keys) { return keys.map(function (k) { var a = k.split(','); return [+a[0], +a[1], a[2]]; }); };
  S.size = function (cells) {
    return { w: 1 + Math.max.apply(null, cells.map(function (k) { return k[0]; })), h: 1 + Math.max.apply(null, cells.map(function (k) { return k[1]; })) };
  };
  // The outline of a set of triangles: every side that only one of them has, joined up into loops.
  S.loops = function (keys) {
    var edges = {}, from = {};
    S.parse(keys).forEach(function (k) {
      var x = k[0] * 2, y = k[1] * 2, c = [x + 1, y + 1], p = [[x, y], [x + 2, y], [x + 2, y + 2], [x, y + 2]], i = Q.indexOf(k[2]);
      var t = [p[i], p[(i + 1) % 4], c];
      t.forEach(function (a, n) {
        var b = t[(n + 1) % 3];
        if (edges[b + '>' + a]) delete edges[b + '>' + a]; else edges[a + '>' + b] = [a, b];
      });
    });
    Object.keys(edges).forEach(function (k) { var e = edges[k]; (from[e[0]] = from[e[0]] || []).push(e[1]); });
    var loops = [];
    Object.keys(from).forEach(function (start) {
      while (from[start] && from[start].length) {
        var at = start.split(',').map(Number), loop = [];
        while (from[at] && from[at].length) { loop.push(at); at = from[at].shift(); }
        loops.push(loop.filter(function (p, i) {
          var a = loop[(i + loop.length - 1) % loop.length], b = loop[(i + 1) % loop.length];
          return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]);
        }).map(function (p) { return [p[0] / 2, p[1] / 2]; }));
      }
    });
    return loops;
  };
  S.path = function (keys, u, ox, oy) {
    return S.loops(keys).map(function (l) {
      return 'M' + l.map(function (p) { return ((ox || 0) + p[0] * u).toFixed(1) + ',' + ((oy || 0) + p[1] * u).toFixed(1); }).join('L') + 'Z';
    }).join('');
  };
  S.fit = function (open, shape, turn, fx, fy, reach) {
    var c = S.cells(shape, turn), best = null, near = reach * reach;
    for (var x = Math.floor(fx - reach); x <= Math.ceil(fx + reach); x++) for (var y = Math.floor(fy - reach); y <= Math.ceil(fy + reach); y++) {
      var d = (x - fx) * (x - fx) + (y - fy) * (y - fy);
      if (d <= near && S.keys(c, x, y).every(function (k) { return open[k]; })) { near = d; best = { x: x, y: y }; }
    }
    return best;
  };
  // Fill the hole from its first empty triangle. Small holes, so trying everything is quick.
  S.solve = function (outline, shapes, names, placed, accept) {
    var open = {}, left = names.slice(), done = (placed || []).slice(), found = null;
    outline.forEach(function (k) { open[k] = 1; });
    var clash = done.some(function (p) {
      var i = left.indexOf(p.piece); if (i >= 0) left.splice(i, 1);
      return S.keys(S.cells(shapes[p.piece], p.turn), p.x, p.y).some(function (k) { if (!open[k]) return true; delete open[k]; });
    });
    if (clash) return null;
    (function go() {
      if (found) return;
      var first = outline.filter(function (k) { return open[k]; })[0];
      if (!first) { if (!left.length && (!accept || accept(done))) found = done.slice(); return; }
      var at = S.parse([first])[0], tried = {};
      left.slice().forEach(function (name) {
        for (var turn = 0; turn < 4 && !found; turn++) {
          var c = S.cells(shapes[name], turn), sig = name + S.keys(c).sort().join();
          if (tried[sig]) continue;
          tried[sig] = 1;
          c.forEach(function (k) {
            if (found || k[2] !== at[2]) return;
            var x = at[0] - k[0], y = at[1] - k[1], keys = S.keys(c, x, y);
            if (!keys.every(function (m) { return open[m]; })) return;
            keys.forEach(function (m) { delete open[m]; });
            var i = left.indexOf(name); left.splice(i, 1); done.push({ piece: name, turn: turn, x: x, y: y });
            go();
            done.pop(); left.splice(i, 0, name); keys.forEach(function (m) { open[m] = 1; });
          });
        }
      });
    })();
    return found;
  };

  S.art = function (cells, u, fill) {
    var z = S.size(cells), keys = S.keys(cells), d = S.path(keys, u), w = z.w * u, h = z.h * u;
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" overflow="visible" aria-hidden="true">' +
      '<path class="sn-shadow" d="' + d + '" transform="translate(0 ' + Math.max(4, u * .08) + ')" fill="' + INK + '" opacity=".35"/>' +
      '<path class="sn-face" d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + Math.max(3, u * .045) + '" stroke-linejoin="round"/>' +
      '<g fill="#fff" opacity=".75">' + cells.filter(function (k) { return k[2] === 'N'; }).map(function (k) {
        return '<circle cx="' + (k[0] + .5) * u + '" cy="' + (k[1] + .24) * u + '" r="' + u * .045 + '"/>';
      }).join('') + '</g></svg>';
  };

  var css = '.sn-piece{position:fixed;margin:0;padding:0;border:0;background:none;cursor:grab;touch-action:none;pointer-events:auto;z-index:2;outline:none}' +
    '.sn-piece svg{display:block;pointer-events:none}.sn-piece.is-go{transition:left .25s,top .25s,width .25s,height .25s}' +
    '.sn-piece.is-held{z-index:7;cursor:grabbing}.sn-piece:focus-visible .sn-face,.sn-piece.is-key .sn-face{stroke:#fff;stroke-width:7}' +
    '.sn-piece.is-key{z-index:7;filter:drop-shadow(0 0 3px #2b2250) drop-shadow(0 8px 6px rgba(43,34,80,.5))}.sn-piece.is-in .sn-shadow{display:none}' +
    '.sn-piece.is-no{animation:sn-no .4s 2}@keyframes sn-no{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}';

  S.pieces = function (o) {
    if (!document.getElementById('sn-css')) { var st = document.createElement('style'); st.id = 'sn-css'; st.textContent = css; document.head.appendChild(st); }
    var locked = false, api = {}, list = o.names.map(function (name, i) {
      var el = document.createElement('button');
      el.type = 'button'; el.className = 'sn-piece'; el.dataset.piece = name;
      o.root.appendChild(el);
      return { el: el, name: name, turn: o.turns[i] || 0, at: null, i: i };
    });
    api.list = list;
    function cellsOf(p, turn) { return S.cells(o.shapes[p.name], turn === undefined ? p.turn : turn); }
    api.open = function (but) {
      var open = {};
      o.outline.forEach(function (k) { open[k] = 1; });
      list.forEach(function (p) { if (p !== but && p.at) S.keys(cellsOf(p), p.at.x, p.at.y).forEach(function (k) { delete open[k]; }); });
      return open;
    };
    api.placements = function () {
      return list.filter(function (p) { return p.at; }).map(function (p) { return { piece: p.name, turn: p.turn, x: p.at.x, y: p.at.y }; });
    };
    function set(p, left, top, u) {
      var c = cellsOf(p), z = S.size(c), w = z.w * u, h = z.h * u;
      p.u = u;
      var s = p.el.style;
      s.left = left + 'px'; s.top = top + 'px'; s.width = w + 'px'; s.height = h + 'px';
      var sig = p.turn + ':' + Math.round(u);
      if (p.sig !== sig) { p.sig = sig; p.el.innerHTML = S.art(c, u, o.colour[p.name]); }
      // In the hole, only the wood itself can be touched, so a neighbour's corner is never in the way.
      var loop = S.loops(S.keys(c))[0];
      s.clipPath = p.at && !p.held && !p.key ? 'polygon(' + loop.map(function (q) { return (q[0] / z.w * 100) + '% ' + (q[1] / z.h * 100) + '%'; }).join(',') + ')' : '';
      p.el.classList.toggle('is-in', !!p.at && !p.held);
      p.el.setAttribute('aria-label', (p.name === 'tri' ? 'small triangle' : p.name === 'bigtri' ? 'big triangle' : p.name === 'rect' ? 'long piece' : p.name === 'ell' ? 'corner piece' : 'square') +
        (p.at ? ', in the hole' : ', on the bench') + '. Tap to turn, drag to move.');
    }
    function show(p) {
      if (p.held) return;
      var b = o.board();
      if (p.key) set(p, b.ox + p.key.x * b.u, b.oy + p.key.y * b.u, b.u);
      else if (p.at) set(p, b.ox + p.at.x * b.u, b.oy + p.at.y * b.u, b.u);
      else { var h = o.slot(p.i), z = S.size(cellsOf(p)); set(p, h.x - z.w * h.u / 2, h.y - z.h * h.u / 2, h.u); }
    }
    api.arrange = function () { list.forEach(show); };
    function glide(p) { p.el.classList.add('is-go'); show(p); setTimeout(function () { p.el.classList.remove('is-go'); }, 300); }
    function no(p) { p.el.classList.remove('is-no'); void p.el.offsetWidth; p.el.classList.add('is-no'); }
    // Put a piece down near (fx, fy) in squares; if it fits nowhere close, it goes back to the bench.
    function drop(p, fx, fy, reach) {
      var spot = S.fit(api.open(p), o.shapes[p.name], p.turn, fx, fy, reach === undefined ? o.reach : reach);
      p.at = spot; p.key = null; p.held = false;
      glide(p);
      if (H.noise) H.noise(spot ? 'bob' : 'tick');
      if (!spot) no(p);
      o.changed();
    }
    function turn(p) {
      var was = cellsOf(p), z = S.size(was), at = p.at, key = p.key;
      p.turn = (p.turn + 1) % 4;
      if (at || key) {
        var now = S.size(cellsOf(p)), from = at || key, x = from.x + (z.w - now.w) / 2, y = from.y + (z.h - now.h) / 2;
        if (key) p.key = { x: Math.round(x), y: Math.round(y) };
        else p.at = S.fit(api.open(p), o.shapes[p.name], p.turn, x, y, Math.min(1.1, o.reach));
      }
      show(p);
      var svg = p.el.firstChild;
      if (svg && svg.animate) svg.animate([{ transform: 'rotate(-90deg)' }, { transform: 'rotate(0)' }], { duration: 220, easing: 'ease-out' });
      if (H.noise) H.noise('tick');
      o.changed();
    }
    api.put = function (i, t, x, y) { var p = list[i]; p.turn = t; p.at = { x: x, y: y }; p.key = null; glide(p); o.changed(); };
    api.home = function (i) { var p = list[i]; p.at = null; p.key = null; glide(p); o.changed(); };
    api.reset = function () { list.forEach(function (p, i) { p.at = p.key = null; p.held = false; glide(p); }); };
    api.lock = function (v) { locked = v; list.forEach(function (p) { if (v && p.key) { p.key = null; p.el.classList.remove('is-key'); show(p); } }); };

    list.forEach(function (p) {
      var down = null;
      p.el.addEventListener('pointerdown', function (e) {
        if (locked || down || (e.pointerType === 'mouse' && e.button)) return;
        var r = p.el.getBoundingClientRect();
        down = { id: e.pointerId, x: e.clientX, y: e.clientY, fx: (e.clientX - r.left) / r.width, fy: (e.clientY - r.top) / r.height, moved: false };
        try { p.el.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault();
      });
      p.el.addEventListener('pointermove', function (e) {
        if (!down || e.pointerId !== down.id || locked) return;
        if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12) return;
        down.moved = true; p.held = true; p.key = null; p.el.classList.remove('is-key', 'is-go'); p.el.classList.add('is-held');
        // it grows to its true size as soon as it is picked up, and rides a little above a finger
        var b = o.board(), z = S.size(cellsOf(p)), lift = e.pointerType === 'touch' ? b.u * .35 : 0;
        down.left = e.clientX - down.fx * z.w * b.u; down.top = e.clientY - down.fy * z.h * b.u - lift;
        set(p, down.left, down.top, b.u);
        if (o.busy) o.busy();
      });
      function up(e) {
        if (!down || e.pointerId !== down.id) return;
        var d = down; down = null; p.el.classList.remove('is-held');
        if (locked) { p.held = false; show(p); return; }
        if (e.type === 'pointercancel') { p.held = false; glide(p); return; }
        if (!d.moved) return turn(p);
        var b = o.board();
        drop(p, (d.left - b.ox) / b.u, (d.top - b.oy) / b.u);
      }
      p.el.addEventListener('pointerup', up);
      p.el.addEventListener('pointercancel', up);
      p.el.addEventListener('keydown', function (e) {
        if (locked || e.repeat && (e.key === 'Enter' || e.key === ' ')) return;
        var step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (e.key === 'Enter') {
          if (p.key) { var k = p.key; p.el.classList.remove('is-key'); drop(p, k.x, k.y, .1); }
          else {
            var c = S.parse(o.outline), x = Math.min.apply(null, c.map(function (q) { return q[0]; })), y = Math.min.apply(null, c.map(function (q) { return q[1]; }));
            p.key = p.at || { x: x, y: y }; p.at = null; p.el.classList.add('is-key'); show(p); o.changed();
          }
        } else if (e.key === ' ' || e.key === 'r' || e.key === 'R') turn(p);
        else if (step && p.key) { p.key = { x: Math.max(-1, Math.min(4, p.key.x + step[0])), y: Math.max(-1, Math.min(4, p.key.y + step[1])) }; glide(p); }
        else if (e.key === 'Escape') { p.el.classList.remove('is-key'); api.home(p.i); }
        else return;
        e.preventDefault(); e.stopPropagation();
      });
      // Space on a button would otherwise click it as well
      p.el.addEventListener('keyup', function (e) { if (e.key === ' ') e.preventDefault(); });
    });

    // A hand for the scripted tests: the same events a finger makes.
    function fire(el, type, x, y) { el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, pointerType: 'mouse', button: 0 })); }
    api.tap = function (i) { var el = list[i].el, r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; fire(el, 'pointerdown', x, y); fire(el, 'pointerup', x, y); };
    api.drag = function (i, t, x, y) {
      var p = list[i], n = 0;
      while (p.turn !== t && n++ < 4) api.tap(i);
      var el = p.el, r = el.getBoundingClientRect(), b = o.board(), z = S.size(cellsOf(p));
      var sx = r.left + r.width / 2, sy = r.top + r.height / 2, ex = b.ox + (x + z.w / 2) * b.u, ey = b.oy + (y + z.h / 2) * b.u;
      fire(el, 'pointerdown', sx, sy); fire(el, 'pointermove', sx + 40, sy + 40); fire(el, 'pointermove', ex, ey); fire(el, 'pointerup', ex, ey);
    };
    api.arrange();
    return api;
  };
})();
