/* FRAME engine. Needs harbour.css, characters.js (HARBOUR.bob) and scene.js (HARBOUR.boat).
   f = HARBOUR.frame(seaEl, quayEl, options)   seaEl takes the boats, quayEl what is waiting.
     boats: [10, 10, 1]  seats per boat (default [10]).   fill: how many start aboard.
     colour: hull colour.   onChange(count, 'in'|'out').
     wholeBoat: true  where seats are under 44px, a tap anywhere on a boat takes its last Bob out
               (or, if it is empty, puts one in).
     pieces: true  no seats: whole full boats (ten) and dinghies (one) are moored where the child drops them.
   Both kinds:
     f.count()            Bobs aboard            f.counts()  per boat, or {tens, ones} with pieces
     f.add()              load one (pieces: f.add(10|1, {x, y}) - x, y are screen points, optional)
     f.remove(i)          unload (i left out: the last one)
     f.why(target, say)   -> promise. Counts aloud (say(n) per step: 1,2,3 or 10,20,30,31; under 8 s), then
                          marks what is missing or spare until the load is right. Locked while counting.
     f.lock(bool)         refuse taps and drops (drops any drag in progress)
     f.reveal(n, say)     -> promise: empties and loads n, counting as it goes. Stays locked.
     f.hint()             what to touch next when mending: something spare, else what to add from
     f.el  f.queue  f.destroy()
   Seats only:
     f.seats              buttons, numbered across the fleet, top row first; a Bob takes the first free one.
     f.ghosts(n)          outline Bobs in the first n seats      f.wave()  Bob wave and bubble ring
     f.sail()             -> promise: the fleet leaves
   Pieces only:  boats moor where dropped (ten spots); dinghies gather in rows of five (twenty), a row
     being one button. f.pieces() -> what is aboard.   f.sources = {10: button, 1: button}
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
    '.hf-moor{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;pointer-events:none}.hf-docks{position:relative;flex:none}' +
    '.hf-piece{position:absolute;width:20%;height:50%;pointer-events:auto}.hf-docks>.hf-gap{position:absolute;width:20%;height:50%}' +
    '.hf-pens{display:grid;grid-auto-rows:1fr;flex:none}.hf-row{display:flex;margin:0;padding:0;border:0;min-width:0;min-height:0;background:none;cursor:pointer;pointer-events:auto;touch-action:none}.hf-row:disabled{cursor:default}' +
    '.hf-place{position:relative;flex:1;min-width:0}.hf-one{position:absolute;inset:0;display:block}' +
    '.hf-gap{pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,#fff27a 60%,rgba(255,242,122,0))}.hf-place>.hf-gap{position:absolute;inset:0}' +
    '.hf-art{position:absolute;left:50%;transform:translateX(-50%);pointer-events:none}.hf-art>span{position:absolute}' +
    '.hf-piece>.hf-art,.hf-one>.hf-art{top:0;height:66%;max-width:100%}.hf-piece>.hf-num,.hf-piece>.hf-arrow,.hf-one>.hf-num,.hf-one>.hf-arrow{top:64%;width:auto;height:36%;max-width:100%;aspect-ratio:1.3;border-radius:999px;font-size:clamp(12px,2.6vh,20px)}' +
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
      if (opt.wholeBoat) box.addEventListener('click', function (e) { if (!e.target.closest('.hf-seat') && small(box.querySelector('.hf-seat'))) tapBoat(box); });
    });
    sea.append(fleet);

    var queue = button('hf-queue', 'Bobs waiting: put one aboard');
    quay.append(queue);
    queue.addEventListener('click', function () { if (!drag.dragged) add(); });
    queue.addEventListener('pointerdown', function (e) { if (!locked && count() < seats.length) drag.start(e, -1); });

    // Seats too small to pick one by finger: the boat is the button. (A keyboard still picks a seat.)
    function small(b) { return b.getBoundingClientRect().width < 44; }
    function tapBoat(box) {
      if (drag.dragged || (box === last.seat && Date.now() - last.at < 400)) return;
      var mine = seats.map(function (b, i) { return i; }).filter(function (i) { return full[i] && seats[i].parentNode === box; });
      if (mine.length ? remove(mine[mine.length - 1]) : add()) last = { seat: box, at: Date.now() };
    }
    function wire(b, i) {
      b.addEventListener('click', function (e) {
        if (opt.wholeBoat && e.detail && small(b)) return tapBoat(b.parentNode);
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
    function reveal(n, say) {
      clearNumbers(); target = null; lock(true);
      full.forEach(function (_, i) { full[i] = false; paintSeat(i); bounce(seats[i], false); });
      seats.forEach(function (b) { var bob = b.querySelector('.hf-bob'); if (bob) bounce(bob, false); });
      remark(); paintQueue();
      var step = Math.min(800, 6800 / Math.max(1, n));
      return new Promise(function (done) {
        for (var k = 0; k < n; k++) (function (k) {
          timers.push(setTimeout(function () {
            full[k] = true; paintSeat(k); paintQueue();
            var num = make('span', 'hf-num ' + rows[k], String(k + 1)); seats[k].append(num); pop(num);
            if (say) say(k + 1);
          }, 400 + k * step));
        })(k);
        timers.push(setTimeout(done, 400 + n * step + 600));
      });
    }
    function hint() {
      var spare = fleet.querySelectorAll('.hf-seat.is-spare');
      return spare.length ? spare[spare.length - 1] : queue;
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
      var W = sea.clientWidth - 1, H_ = sea.clientHeight, low = 0, high = 4;
      for (var k = 0; k < 22; k++) { var mid = (low + high) / 2; if (fits(mid, W, H_)) low = mid; else high = mid; }
      fleet.style.setProperty('--u', low + 'px');
      boats.forEach(function (b) { b.box.style.width = Math.floor(b.size.w * low) + 'px'; b.box.style.height = Math.floor(b.size.h * low) + 'px'; });
    }
    var watch = watchSize(sea, layout);

    for (var i = 0; i < seats.length; i++) { full[i] = i < (opt.fill || 0); paintSeat(i); }
    paintQueue(); layout();

    return {
      el: fleet, queue: queue, seats: seats, count: count, counts: counts, add: add, remove: remove,
      why: why, lock: lock, reveal: reveal, hint: hint, ghosts: ghosts, wave: wave, sail: sail,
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
  // Ten mooring spots for boats; twenty places for dinghies, in rows of five. Nothing ever runs out.
  var SPOTS = 10, ROW = 5, ROWS = 4;
  function moored(sea, quay, opt) {
    var boats = [], ones = [], target = null, timers = [], dead = false, locked = false;
    var moor = make('div', 'hf-moor'), bar = make('div', 'hf-sources'), sources = {};
    var docks = make('div', 'hf-docks'), pens = make('div', 'hf-pens'), rows = [];
    moor.append(docks, pens); sea.append(moor); quay.append(bar);
    var drag = dragger(function (from) { return picture(from.worth, colour(from.worth)).outerHTML; }, function (from, e) {
      var at = { x: e.clientX, y: e.clientY }, out = !inside(sea, e);
      if (from.boat) { if (out) drop(from.boat); else shift(from.boat, at); }
      else if (from.row != null) { if (out) drop(lastIn(from.row)); }
      else if (!out) add(from.worth, at);
    });
    function colour(worth) { return opt.colour || COLOURS[worth === 10 ? 0 : 1]; }
    for (var r = 0; r < ROWS; r++) (function (r) {
      var row = button('hf-row', 'Row of dinghies: send one away');
      for (var i = 0; i < ROW; i++) row.append(make('span', 'hf-place'));
      row.addEventListener('click', function () { if (!drag.dragged) drop(lastIn(r)); });
      row.addEventListener('pointerdown', function (e) { if (!locked && lastIn(r)) drag.start(e, { worth: 1, row: r }); });
      pens.append(row); rows.push(row);
    })(r);
    [10, 1].forEach(function (worth) {
      var b = button('hf-source', worth === 10 ? 'A full boat: ten Bobs' : 'A dinghy: one Bob');
      b.dataset.worth = worth; b.append(picture(worth, colour(worth))); bar.append(b); sources[worth] = b;
      b.addEventListener('click', function () { if (!drag.dragged) add(worth); });
      b.addEventListener('pointerdown', function (e) { if (!locked) drag.start(e, { worth: worth }); });
    });

    function count() { return boats.length * 10 + ones.length; }
    function counts() { return { tens: boats.length, ones: ones.length }; }
    function lastIn(r) { return ones.slice(r * ROW, r * ROW + ROW).pop(); }
    function spot(at, self) {
      var taken = boats.filter(function (p) { return p !== self; }).map(function (p) { return p.cell; });
      var box = docks.getBoundingClientRect(), best = -1, near = Infinity;
      for (var c = 0; c < SPOTS; c++) {
        if (taken.indexOf(c) >= 0) continue;
        if (!at) return c;
        var d = Math.hypot(box.left + (c % 5 + .5) * box.width / 5 - at.x, box.top + (Math.floor(c / 5) + .5) * box.height / 2 - at.y);
        if (d < near) { near = d; best = c; }
      }
      return best;
    }
    function place(el, cell) {
      el.style.left = (cell % 5) * 20 + '%'; el.style.top = Math.floor(cell / 5) * 50 + '%';
    }
    // Dinghies fill the rows in order, so five to a row can be seen at a glance.
    function pack() {
      rows.forEach(function (row, r) {
        [].forEach.call(row.children, function (slot, i) {
          var p = ones[r * ROW + i];
          if (p) { if (p.el.parentNode !== slot) { slot.append(p.el); } }
        });
        row.disabled = !lastIn(r);
      });
    }
    function make1(worth) {
      if (worth === 10) {
        var b = button('hf-piece', 'Full boat: send away'), p = { worth: 10, cell: 0, el: b };
        b.append(make('span', 'hf-glow'), picture(10, colour(10)));
        b.addEventListener('click', function () { if (!drag.dragged) drop(p); });
        b.addEventListener('pointerdown', function (e) { if (!locked) drag.start(e, { worth: 10, boat: p }); });
        return p;
      }
      var s = make('span', 'hf-one'); s.append(make('span', 'hf-glow'), picture(1, colour(1)));
      return { worth: 1, el: s };
    }
    function put(worth, at) {
      var p = make1(worth);
      if (worth === 10) {
        p.cell = spot(at);
        if (p.cell < 0) return null;
        boats.push(p); docks.append(p.el); place(p.el, p.cell);
      } else {
        if (ones.length >= ROW * ROWS) return null;
        ones.push(p); pack();
      }
      return p;
    }
    function add(worth, at) {
      if (dead || locked || !sources[worth]) return false;
      var p = put(worth, at);
      if (!p) return false;
      clear(); remark();
      if (!at) hop(p.el, sources[worth].getBoundingClientRect(), p.el.getBoundingClientRect());
      if (H.noise) H.noise('bob');
      if (opt.onChange) opt.onChange(count(), 'in');
      return true;
    }
    function shift(p, at) { if (locked) return; var c = spot(at, p); if (c >= 0) { p.cell = c; place(p.el, c); } }
    function take(p) {
      var list = p.worth === 10 ? boats : ones;
      list.splice(list.indexOf(p), 1); p.el.remove(); pack();
    }
    function drop(p) {
      if (!p || dead || locked) return false;
      take(p); clear(); remark();
      if (H.tick) H.tick();
      if (opt.onChange) opt.onChange(count(), 'out');
      return true;
    }
    // Tens first, then ones, each lot in reading order: how they are counted, and which are last.
    function counted() { return boats.slice().sort(function (a, b) { return a.cell - b.cell; }).concat(ones); }
    function remove(i) { var all = counted(); return drop(all[i == null ? all.length - 1 : i]); }
    function clear() {
      timers.forEach(clearTimeout); timers = [];
      moor.querySelectorAll('.hf-num').forEach(function (n) { n.remove(); });
    }
    function badge(p, cls, inner) { p.el.append(make('span', cls, inner)); return p.el.lastChild; }
    // Place value decides what is spare or missing: 40 or 43 for 34 is a boat too many, not odd ones.
    function remark() {
      var most = target == null ? 0 : Math.floor(target / 10);
      var spareTens = target == null || count() === target ? 0 : Math.max(0, boats.length - most);
      var need = target == null || count() === target ? ones.length : target - 10 * (boats.length - spareTens);
      var spareOnes = Math.max(0, ones.length - need), short = Math.max(0, need - ones.length);
      var all = counted(), extra = all.slice(boats.length - spareTens, boats.length).concat(spareOnes ? ones.slice(-spareOnes) : []);
      all.forEach(function (p) {
        var spare = extra.indexOf(p) >= 0, old = p.el.querySelector('.hf-arrow');
        p.el.classList.toggle('is-spare', spare);
        if (old) old.remove();
        if (spare) {
          var num = p.el.querySelector('.hf-num'); if (num) num.remove();
          badge(p, 'hf-arrow', ARROW);
        }
        if (spare || p.el.moving) bounce(p.el, spare);
      });
      var lackTens = Math.floor(short / 10), lackOnes = short % 10;
      sources[10].classList.toggle('is-missing', lackTens > 0);
      sources[1].classList.toggle('is-missing', lackOnes > 0);
      // Glowing empty moorings show how many are wanting, as glowing empty seats do.
      moor.querySelectorAll('.hf-gap').forEach(function (g) { g.remove(); });
      for (var c = 0, left = lackTens; c < SPOTS && left > 0; c++) {
        if (boats.some(function (p) { return p.cell === c; })) continue;
        var gap = make('span', 'hf-gap'); docks.append(gap); place(gap, c); left--;
      }
      for (var k = ones.length; k < Math.min(ROW * ROWS, ones.length + lackOnes); k++) rows[Math.floor(k / ROW)].children[k % ROW].append(make('span', 'hf-gap'));
    }
    function lock(on) { locked = !!on; if (locked) drag.drop(); }
    function number(p, value) { pop(badge(p, 'hf-num', String(value))); }
    function why(n, say) {
      clear(); target = null; remark(); lock(true);
      var order = counted(), step = Math.min(750, 6800 / Math.max(1, order.length)), total = 0;
      return new Promise(function (done) {
        order.forEach(function (p, k) {
          var here = total += p.worth;
          timers.push(setTimeout(function () { number(p, here); if (say) say(here); }, k * step));
        });
        timers.push(setTimeout(function () { target = n; lock(false); remark(); done(); }, order.length * step + 200));
      });
    }
    function reveal(n, say) {
      clear(); target = null; lock(true);
      counted().forEach(take); remark();
      var tens = Math.floor(n / 10), steps = tens + n % 10, step = Math.min(800, 6800 / Math.max(1, steps));
      return new Promise(function (done) {
        for (var k = 0; k < steps; k++) (function (k) {
          timers.push(setTimeout(function () {
            var p = put(k < tens ? 10 : 1);
            number(p, count()); if (say) say(count());
          }, 400 + k * step));
        })(k);
        timers.push(setTimeout(done, 400 + steps * step + 600));
      });
    }
    function hint() {
      var spare = moor.querySelectorAll('.is-spare');
      if (spare.length) { var last = spare[spare.length - 1]; return last.closest('.hf-row') || last; }
      return sources[sources[10].classList.contains('is-missing') ? 10 : 1];
    }
    // Boats in two rows of five; under them the dinghy rows, side by side when the sea is low or wide.
    function layout() {
      var W = sea.clientWidth, H_ = sea.clientHeight, across = W >= 640 ? 4 : H_ >= 380 ? 1 : 2, down = ROWS / across;
      var unit = H_ / (2 + down);
      docks.style.height = Math.min(2 * unit, 2 * W / 5 * 1.1) + 'px';
      pens.style.height = Math.min(down * unit, down * 84) + 'px';
      pens.style.gridTemplateColumns = 'repeat(' + across + ',1fr)';
    }
    var watch = watchSize(sea, layout);
    layout(); pack();

    return {
      el: moor, queue: bar, sources: sources, count: count, counts: counts, add: add, remove: remove,
      why: why, lock: lock, reveal: reveal, hint: hint,
      pieces: function () { return counted().map(function (p) { return p.el; }); },
      destroy: function () { dead = true; clear(); watch.stop(); drag.destroy(); moor.remove(); bar.remove(); }
    };
  }

  H.frame = function (sea, quay, opt) {
    opt = opt || {};
    style();
    return opt.pieces ? moored(sea, quay, opt) : seated(sea, quay, opt);
  };
})();
