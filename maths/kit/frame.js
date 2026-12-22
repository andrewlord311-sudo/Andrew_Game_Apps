/* FRAME engine. Needs harbour.css, characters.js (HARBOUR.bob) and scene.js (HARBOUR.boat).
   f = HARBOUR.frame(seaEl, quayEl, options)   seaEl takes the boats, quayEl what is waiting.
     boats: [10, 10, 1]  seats per boat (default [10]).   fill: how many start aboard.
     colour: hull colour.   onChange(count, 'in'|'out').
     pieces: true  no seats: whole full boats (ten) and dinghies (one) are moored where the child drops them.
   Both kinds:
     f.count()            Bobs aboard            f.counts()  per boat, or {tens, ones} with pieces
     f.add()              load one (pieces: f.add(10|1, {x, y}) - x, y are screen points, optional)
     f.remove(i)          unload (i left out: the last one)
     f.why(target, say)   -> promise. Counts aloud (say(n) per step: 1,2,3 or 10,20,30,31; under 8 s), then
                          marks what is missing or spare until the load is right. Locked while counting.
     f.lock(bool)         refuse taps and drops (drops any drag in progress)
     f.el  f.queue  f.destroy()
   Seats only:
     f.seats              buttons, numbered across the fleet, top row first; a Bob takes the first free one.
     f.ghosts(n)          outline Bobs in the first n seats      f.wave()  Bob wave and bubble ring
     f.sail()             -> promise: the fleet leaves
   Pieces only:  f.pieces() -> the moored buttons.   f.sources = {10: button, 1: button}
   Tap what is waiting to load it, tap what is aboard to unload it, or drag either way. */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  var SIZE = { 10: { w: 680, h: 440 }, 1: { w: 200, h: 250 } };
  var COLOURS = ['#e8503f', '#2f9e8f', '#8a63d2', '#f08a24'];
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ARROW = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 3h14v17h10L20 38 3 20h10z" fill="#ffc737" stroke="#2b2250" stroke-width="3.5" stroke-linejoin="round"/></svg>';

  var CSS = '.hf-fleet{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;align-items:flex-end;pointer-events:none}' +
    '.hf-boat{position:relative;flex:none;pointer-events:auto}.hf-boat>.hb-boat,.hf-art>.hb-boat{position:absolute;inset:0}' +
    '.hf-seat,.hf-piece,.hf-source{margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}' +
    '.hf-seat{position:absolute;border-radius:40%}' +
    '.hf-bob,.hf-ghost,.hf-glow{position:absolute;left:8%;top:5.2%;width:84%;height:89.6%;pointer-events:none}' +
    '.hf-glow{left:-6%;top:6%;width:112%;height:104%;border-radius:50%;background:radial-gradient(closest-side,#fff27a 55%,rgba(255,242,122,0));display:none}' +
    '.is-missing>.hf-glow,.is-spare>.hf-glow{display:block}.is-spare>.hf-glow{background:radial-gradient(closest-side,#ffb02e 62%,rgba(255,176,46,0))}' +
    '.hf-num,.hf-arrow{position:absolute;left:50%;width:54%;height:54%;transform:translateX(-50%);pointer-events:none;z-index:2}' +
    '.hf-num{box-sizing:border-box;border-radius:50%;background:#2b2250;color:#fff;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font:400 calc(var(--u,.6px)*32)/1 "Fredoka One",sans-serif}' +
    '.hf-arrow svg{width:100%;height:100%;display:block}' +
    // Top row: above the Bob. Bottom row: below it. Never over a face.
    '.hf-top{top:-64%}.hf-low{top:104%}' +
    '.hf-queue{display:flex;align-items:center;justify-content:center;gap:2px;min-width:230px;min-height:56px;margin:0;padding:3px 14px;border:4px solid #2b2250;border-radius:999px;background:rgba(255,248,234,.92);cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}' +
    '.hf-queue span{width:clamp(40px,min(10vw,6.4vh),62px);height:clamp(43px,min(10.7vw,6.9vh),66px);flex:none;pointer-events:none}' +
    '.hf-drag{position:fixed;z-index:20;pointer-events:none;width:64px;height:68px;margin:-34px 0 0 -32px}' +
    '.hf-ring{position:absolute;left:14%;top:6%;width:13%;aspect-ratio:1;border:5px solid #fff;border-radius:50%;pointer-events:none}' +
    '.hf-moor{position:absolute;inset:0;pointer-events:none}.hf-piece{position:absolute;pointer-events:auto}' +
    '.hf-art{position:absolute;left:50%;transform:translateX(-50%);pointer-events:none}.hf-art>span{position:absolute}' +
    '.hf-piece>.hf-art{top:0;height:68%}.hf-piece>.hf-num,.hf-piece>.hf-arrow{top:68%;width:auto;height:32%;aspect-ratio:1.3;border-radius:999px;font-size:18px}' +
    '.hf-sources{display:flex;gap:14px}.hf-source{position:relative;width:112px;height:76px;border:4px solid #2b2250;border-radius:24px;background:rgba(255,248,234,.92)}' +
    '.hf-source[data-worth="1"]{width:72px}.hf-source>.hf-art{top:2px;height:calc(100% - 4px)}.hf-source.is-missing{box-shadow:0 0 0 8px #fff27a}';

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function button(cls, label) { var b = make('button', cls); b.type = 'button'; b.setAttribute('aria-label', label); return b; }
  function move(el, frames, opt) { return !calm.matches && el.animate ? el.animate(frames, opt) : null; }
  function style() {
    if (document.getElementById('hf-css')) return;
    var st = make('style', '', CSS); st.id = 'hf-css'; document.head.append(st);
  }
  function bounce(el, on) {
    if (el.moving) { el.moving.cancel(); el.moving = null; }
    if (on) el.moving = move(el, [{ translate: '0 0' }, { translate: '0 -14%' }], { duration: 300, iterations: Infinity, direction: 'alternate', easing: 'ease-out' });
  }
  function pop(el) { move(el, [{ scale: .2 }, { scale: 1.3 }, { scale: 1 }], { duration: 300 }); }

  // One drag at a time, with a floating copy under the finger. drop(from, event) is told where it ended.
  function dragger(art, drop) {
    var drag = null, api = { dragged: false };
    function end() { if (drag && drag.ghost) drag.ghost.remove(); drag = null; }
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.ghost) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 14) return;
        drag.ghost = make('div', 'hf-drag', art(drag.from)); document.body.append(drag.ghost); api.dragged = true;
      }
      drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag, real = !!d.ghost; end();
      if (real && e.type === 'pointerup') drop(d.from, e);
      setTimeout(function () { api.dragged = false; }, 50);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    api.start = function (e, from) {
      if (e.button > 0 || drag) return;
      api.dragged = false; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: from, ghost: null };
    };
    api.drop = end;
    api.destroy = function () {
      end();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    return api;
  }
  function inside(el, e) {
    var r = el.getBoundingClientRect();
    return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
  }
  function watchSize(el, fn) {
    var w = window.ResizeObserver ? new ResizeObserver(fn) : null;
    if (w) w.observe(el);
    return { stop: function () { if (w) w.disconnect(); } };
  }
  function hop(el, from, to) {
    var dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
    return move(el, [
      { transform: 'translate(' + dx + 'px,' + dy + 'px)' },
      { transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - 70) + 'px)', offset: .5 },
      { transform: 'none' }], { duration: 380, easing: 'ease-in-out' });
  }

  function seated(sea, quay, opt) {
    var sizes = opt.boats || [10], seats = [], rows = [], boats = [], full = [], target = null, timers = [];
    var dead = false, locked = false, last = { seat: null, at: 0 };
    var fleet = make('div', 'hf-fleet');
    var drag = dragger(function () { return H.bob(); }, function (from, e) {
      var aboard = boats.some(function (b) { return inside(b.box, e); });
      if (from < 0 && aboard) add(); else if (from >= 0 && !aboard) remove(from);
    });
    sizes.forEach(function (n, k) {
      var art = H.boat({ seats: n, colour: opt.colour || COLOURS[k % COLOURS.length] }), size = SIZE[n === 1 ? 1 : 10];
      var box = make('div', 'hf-boat', art.svg);
      for (var i = 0; i < n; i++) {
        var s = art.seat(i), b = button('hf-seat', '');
        // A square 100 drawing units across, centred on the Bob: the biggest target that never overlaps.
        b.style.left = (s.x + s.w / 2 - 50 / size.w * 100) + '%';
        b.style.top = (s.y + s.h / 2 - 50 / size.h * 100) + '%';
        b.style.width = 100 / size.w * 100 + '%'; b.style.height = 100 / size.h * 100 + '%';
        b.append(make('span', 'hf-glow'));
        box.append(b); seats.push(b); full.push(false); rows.push(n > 1 && i < 5 ? 'hf-top' : 'hf-low');
        wire(b, seats.length - 1);
      }
      fleet.append(box); boats.push({ box: box, size: size, n: n });
    });
    sea.append(fleet);

    var queue = button('hf-queue', 'Bobs waiting: put one aboard');
    quay.append(queue);
    queue.addEventListener('click', function () { if (!drag.dragged) add(); });
    queue.addEventListener('pointerdown', function (e) { if (!locked && count() < seats.length) drag.start(e, -1); });

    function wire(b, i) {
      b.addEventListener('click', function () {
        // A double tap on an empty seat loads one Bob, and doesn't lift it straight out again.
        if (drag.dragged || (b === last.seat && Date.now() - last.at < 500)) return;
        if (full[i]) remove(i); else if (add()) last = { seat: b, at: Date.now() };
      });
      b.addEventListener('pointerdown', function (e) { if (full[i] && !locked) drag.start(e, i); });
    }

    function count() { return full.filter(Boolean).length; }
    function counts() {
      var at = 0;
      return boats.map(function (b) { return full.slice(at, at += b.n).filter(Boolean).length; });
    }
    function paintQueue() {
      queue.innerHTML = '';
      for (var i = 0, left = Math.min(5, seats.length - count()); i < left; i++) queue.append(make('span', '', H.bob({ look: 'up' })));
    }
    function paintSeat(i) {
      var b = seats[i], old = b.querySelector('.hf-bob');
      if (old) old.remove();
      if (full[i]) b.append(make('span', 'hf-bob', H.bob()));
      b.tabIndex = full[i] ? 0 : -1;
      b.setAttribute('aria-label', full[i] ? 'Bob in seat ' + (i + 1) + ': lift out' : 'Empty seat ' + (i + 1));
    }
    function add() {
      var i = full.indexOf(false);
      if (i < 0 || dead || locked) return false;
      var from = queue.getBoundingClientRect();
      full[i] = true; paintSeat(i); paintQueue(); clearNumbers(); remark();
      var bob = seats[i].querySelector('.hf-bob');
      seats[i].style.zIndex = 3;
      var a = hop(bob, { left: from.left, top: from.top, width: from.width * .28, height: from.height }, bob.getBoundingClientRect());
      if (a) a.onfinish = function () { seats[i].style.zIndex = ''; }; else seats[i].style.zIndex = '';
      if (H.noise) H.noise('bob');
      if (opt.onChange) opt.onChange(count(), 'in');
      return true;
    }
    function remove(i) {
      if (i == null) i = full.lastIndexOf(true);
      if (i < 0 || !full[i] || dead || locked) return false;
      var from = seats[i].getBoundingClientRect(), to = queue.getBoundingClientRect();
      full[i] = false; paintSeat(i); paintQueue(); clearNumbers(); remark();
      var out = make('div', 'hf-drag', H.bob()); document.body.append(out);
      out.style.left = (to.left + to.width * .2) + 'px'; out.style.top = (to.top + to.height / 2) + 'px';
      var a = hop(out, from, out.getBoundingClientRect());
      if (a) a.onfinish = function () { out.remove(); }; else out.remove();
      if (H.tick) H.tick();
      if (opt.onChange) opt.onChange(count(), 'out');
      return true;
    }

    function clearNumbers() {
      timers.forEach(clearTimeout); timers = [];
      fleet.querySelectorAll('.hf-num').forEach(function (n) { n.remove(); });
    }
    // Once a slip has been shown, keep showing what is missing or spare until the load is right.
    function remark() {
      var want = target == null ? 0 : target - count(), seen = 0;
      seats.forEach(function (b, i) {
        var glow = !full[i] && want > 0, spare = full[i] && target != null && seen++ >= target;
        if (glow) want--;
        b.classList.toggle('is-missing', glow); b.classList.toggle('is-spare', spare);
        var old = b.querySelector('.hf-arrow'), bob = b.querySelector('.hf-bob');
        if (old) old.remove();
        if (spare) {
          var num = b.querySelector('.hf-num'); if (num) num.remove();
          b.append(make('span', 'hf-arrow ' + rows[i], ARROW));
        }
        if (bob && (spare || bob.moving)) bounce(bob, spare);
      });
    }
    function lock(on) { locked = !!on; if (locked) drag.drop(); }
    function why(n, say) {
      clearNumbers(); target = null; remark(); lock(true);
      var aboard = seats.map(function (b, i) { return i; }).filter(function (i) { return full[i]; });
      var step = Math.min(750, 6800 / Math.max(1, aboard.length));
      return new Promise(function (done) {
        aboard.forEach(function (i, k) {
          timers.push(setTimeout(function () {
            var num = make('span', 'hf-num ' + rows[i], String(k + 1)); seats[i].append(num); pop(num);
            if (say) say(k + 1);
          }, k * step));
        });
        timers.push(setTimeout(function () { target = n; lock(false); remark(); done(); }, aboard.length * step + 200));
      });
    }
    function ghosts(n) {
      seats.forEach(function (b, i) {
        var g = b.querySelector('.hf-ghost'); if (g) g.remove();
        if (i < n) b.insertBefore(make('span', 'hf-ghost', H.ghostBob()), b.firstChild);
      });
    }
    function wave() {
      seats.forEach(function (b, i) {
        var bob = b.querySelector('.hf-bob');
        if (bob) move(bob, [{ translate: '0 0' }, { translate: '0 -34%' }, { translate: '0 0' }], { duration: 420, delay: i % 10 * 80 });
      });
      var ring = make('div', 'hf-ring'); boats[0].box.append(ring);
      var a = move(ring, [{ transform: 'translateY(0) scale(.3)', opacity: 1 }, { transform: 'translateY(-120%) scale(1.8)', opacity: 0 }], { duration: 1800, easing: 'ease-out' });
      if (a) a.onfinish = function () { ring.remove(); }; else ring.remove();
    }
    function sail() {
      return new Promise(function (done) {
        var a = move(fleet, [{ transform: 'none' }, { transform: 'translateX(-4%)', offset: .2 }, { transform: 'translateX(130vw)' }], { duration: 1300, easing: 'ease-in', fill: 'forwards' });
        setTimeout(done, a ? 1300 : 700);
      });
    }

    // One scale for every boat, the biggest at which the whole fleet fits, so a dinghy stays dinghy-sized.
    function fits(s, W, H_) {
      var x = 0, y = 0, row = 0;
      for (var i = 0; i < boats.length; i++) {
        var w = boats[i].size.w * s, h = boats[i].size.h * s;
        if (w > W) return false;
        if (x + w > W + .5) { y += row; x = 0; row = 0; }
        x += w; row = Math.max(row, h);
      }
      return y + row <= H_;
    }
    function layout() {
      var W = sea.clientWidth, H_ = sea.clientHeight, low = 0, high = 4;
      for (var k = 0; k < 22; k++) { var mid = (low + high) / 2; if (fits(mid, W, H_)) low = mid; else high = mid; }
      fleet.style.setProperty('--u', low + 'px');
      boats.forEach(function (b) { b.box.style.width = Math.floor(b.size.w * low) + 'px'; b.box.style.height = Math.floor(b.size.h * low) + 'px'; });
    }
    var watch = watchSize(sea, layout);

    for (var i = 0; i < seats.length; i++) { full[i] = i < (opt.fill || 0); paintSeat(i); }
    paintQueue(); layout();

    return {
      el: fleet, queue: queue, seats: seats, count: count, counts: counts, add: add, remove: remove,
      why: why, lock: lock, ghosts: ghosts, wave: wave, sail: sail,
      destroy: function () {
        dead = true; clearNumbers(); watch.stop(); drag.destroy();
        document.querySelectorAll('body>.hf-drag').forEach(function (d) { d.remove(); });
        fleet.remove(); queue.remove();
      }
    };
  }

  // Whole boats as counters: a full one is ten, a dinghy is one. Each stays where it is dropped.
  function picture(worth, colour) {
    var seats = worth === 10 ? 10 : 1, art = H.boat({ seats: seats, colour: colour }), box = make('span', 'hf-art', art.svg);
    box.style.aspectRatio = String(art.ratio);
    for (var i = 0; i < seats; i++) {
      var s = art.seat(i), b = make('span', '', H.bob());
      b.style.cssText = 'left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%;height:' + s.h + '%';
      box.append(b);
    }
    return box;
  }
  function moored(sea, quay, opt) {
    var cols = 1, rows = 1, pieces = [], target = null, timers = [], dead = false, locked = false;
    var moor = make('div', 'hf-moor'), bar = make('div', 'hf-sources'), sources = {};
    sea.append(moor); quay.append(bar);
    var drag = dragger(function (from) { return picture(from.worth, colour(from.worth)).outerHTML; }, function (from, e) {
      var at = { x: e.clientX, y: e.clientY };
      if (from.piece) { if (!inside(sea, e)) remove(pieces.indexOf(from.piece)); else shift(from.piece, at); }
      else if (inside(sea, e)) add(from.worth, at);
    });
    function colour(worth) { return opt.colour || COLOURS[worth === 10 ? 0 : 1]; }
    [10, 1].forEach(function (worth) {
      var b = button('hf-source', worth === 10 ? 'A full boat: ten Bobs' : 'A dinghy: one Bob');
      b.dataset.worth = worth; b.append(picture(worth, colour(worth))); bar.append(b); sources[worth] = b;
      b.addEventListener('click', function () { if (!drag.dragged) add(worth); });
      b.addEventListener('pointerdown', function (e) { if (!locked) drag.start(e, { worth: worth }); });
    });

    function count() { return pieces.reduce(function (n, p) { return n + p.worth; }, 0); }
    function counts() { var t = pieces.filter(function (p) { return p.worth === 10; }).length; return { tens: t, ones: pieces.length - t }; }
    function freeCell(at, self) {
      var taken = pieces.filter(function (p) { return p !== self; }).map(function (p) { return p.cell; });
      var r = moor.getBoundingClientRect(), best = -1, near = Infinity;
      for (var c = 0; c < cols * rows; c++) {
        if (taken.indexOf(c) >= 0) continue;
        if (!at) return c;
        var d = Math.hypot(r.left + (c % cols + .5) * r.width / cols - at.x, r.top + (Math.floor(c / cols) + .5) * r.height / rows - at.y);
        if (d < near) { near = d; best = c; }
      }
      return best;
    }
    function place(p) {
      p.el.style.left = (p.cell % cols) * 100 / cols + '%'; p.el.style.top = Math.floor(p.cell / cols) * 100 / rows + '%';
      p.el.style.width = 100 / cols + '%'; p.el.style.height = 100 / rows + '%';
    }
    function add(worth, at) {
      if (dead || locked) return false;
      var cell = freeCell(at), source = sources[worth];
      if (cell < 0 || !source) return false;
      var p = { worth: worth, cell: cell, el: button('hf-piece', worth === 10 ? 'Full boat: send away' : 'Dinghy: send away') };
      p.el.append(make('span', 'hf-glow'), picture(worth, colour(worth)));
      p.el.addEventListener('click', function () { if (!drag.dragged) remove(pieces.indexOf(p)); });
      p.el.addEventListener('pointerdown', function (e) { if (!locked) drag.start(e, { worth: worth, piece: p }); });
      pieces.push(p); moor.append(p.el); place(p); clear(); remark();
      if (!at) hop(p.el, source.getBoundingClientRect(), p.el.getBoundingClientRect());
      if (H.noise) H.noise('bob');
      if (opt.onChange) opt.onChange(count(), 'in');
      return true;
    }
    function shift(p, at) { if (locked) return; var c = freeCell(at, p); if (c >= 0) { p.cell = c; place(p); } }
    function remove(i) {
      if (i == null) i = pieces.length - 1;
      if (i < 0 || !pieces[i] || dead || locked) return false;
      pieces.splice(i, 1)[0].el.remove(); clear(); remark();
      if (H.tick) H.tick();
      if (opt.onChange) opt.onChange(count(), 'out');
      return true;
    }
    function clear() {
      timers.forEach(clearTimeout); timers = [];
      moor.querySelectorAll('.hf-num').forEach(function (n) { n.remove(); });
    }
    function remark() {
      var over = target == null ? 0 : count() - target, order = counted();
      for (var i = order.length - 1; i >= 0; i--) {
        var p = order[i], spare = over >= p.worth, old = p.el.querySelector('.hf-arrow');
        if (spare) over -= p.worth;
        p.el.classList.toggle('is-spare', spare);
        if (old) old.remove();
        if (spare) {
          var num = p.el.querySelector('.hf-num'); if (num) num.remove();
          p.el.append(make('span', 'hf-arrow', ARROW));
        }
        if (spare || p.el.moving) bounce(p.el, spare);
      }
      var short = target == null ? 0 : target - count();
      sources[10].classList.toggle('is-missing', short >= 10);
      sources[1].classList.toggle('is-missing', short > 0 && short < 10);
    }
    // Tens first, then ones, each lot in reading order: how they are counted, and which are last.
    function counted() { return pieces.slice().sort(function (a, b) { return b.worth - a.worth || a.cell - b.cell; }); }
    function lock(on) { locked = !!on; if (locked) drag.drop(); }
    function why(n, say) {
      clear(); target = null; remark(); lock(true);
      var order = counted();
      var step = Math.min(750, 6800 / Math.max(1, order.length)), total = 0;
      return new Promise(function (done) {
        order.forEach(function (p, k) {
          var here = total += p.worth;
          timers.push(setTimeout(function () {
            var num = make('span', 'hf-num', String(here)); p.el.append(num); pop(num);
            if (say) say(here);
          }, k * step));
        });
        timers.push(setTimeout(function () { target = n; lock(false); remark(); done(); }, order.length * step + 200));
      });
    }
    // Cells are never smaller than 64 across, so every boat is an easy target.
    function layout() {
      cols = Math.max(1, Math.min(6, Math.floor(sea.clientWidth / 76)));
      rows = Math.max(1, Math.min(6, Math.floor(sea.clientHeight / 68)));
      var used = {};
      pieces.forEach(function (p) {
        if (p.cell >= cols * rows || used[p.cell]) p.cell = Math.max(0, freeCell(null, p));
        used[p.cell] = 1; place(p);
      });
    }
    var watch = watchSize(sea, layout);
    layout();

    return {
      el: moor, queue: bar, sources: sources, count: count, counts: counts, add: add, remove: remove, why: why, lock: lock,
      pieces: function () { return pieces.map(function (p) { return p.el; }); },
      destroy: function () { dead = true; clear(); watch.stop(); drag.destroy(); moor.remove(); bar.remove(); }
    };
  }

  H.frame = function (sea, quay, opt) {
    opt = opt || {};
    style();
    return opt.pieces ? moored(sea, quay, opt) : seated(sea, quay, opt);
  };
})();
