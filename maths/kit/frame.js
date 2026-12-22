/* FRAME engine: ten-seat boats (two rows of five) and one-seat dinghies, loaded with Bobs.
   Needs harbour.css, characters.js (HARBOUR.bob) and scene.js (HARBOUR.boat).
     const f = HARBOUR.frame(seaEl, quayEl, {boats:[10], fill:0, onChange(count, 'in'|'out')})
     boats: seats per boat, e.g. [10,10,1,1]. fill: how many start aboard. quayEl takes the waiting queue.
   Seats are numbered across the whole fleet, top row first, left to right. A Bob takes the first free one.
     f.count()  f.counts() (per boat)  f.add()  f.remove(i)  (i left out: the last one)
     f.why(target, say) -> promise: numbers pop up over each Bob in turn; then, until the load is right,
                           missing seats glow and spare Bobs bounce. say(n) speaks each number.
     f.ghosts(n)  outline Bobs in the first n seats (a hint)     f.wave()  the full-boat Bob wave and bubble ring
     f.sail() -> promise   f.seats (buttons)   f.queue (button)   f.el   f.destroy()
   Tap the queue (or an empty seat) to load, tap a Bob to unload, or drag either way. */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  var SIZE = { 10: { w: 680, h: 440 }, 1: { w: 200, h: 250 } };
  var COLOURS = ['#e8503f', '#2f9e8f', '#8a63d2', '#f08a24'];
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  var CSS = '.hf-fleet{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;align-items:flex-end;pointer-events:none}' +
    '.hf-boat{position:relative;flex:none;pointer-events:auto}.hf-boat>.hb-boat{position:absolute;inset:0}' +
    '.hf-seat{position:absolute;margin:0;padding:0;border:0;background:none;cursor:pointer;border-radius:40%;touch-action:none;-webkit-tap-highlight-color:transparent}' +
    '.hf-bob,.hf-ghost,.hf-glow{position:absolute;left:8%;top:5.2%;width:84%;height:89.6%;pointer-events:none}' +
    '.hf-glow{left:-6%;top:12%;width:112%;height:100%;border-radius:50%;background:radial-gradient(closest-side,#fff27a 55%,rgba(255,242,122,0));display:none}' +
    '.hf-seat.is-missing .hf-glow{display:block}' +
    '.hf-num{position:absolute;left:50%;bottom:-12%;transform:translateX(-50%);min-width:1.5em;height:1.5em;border-radius:1em;background:#2b2250;color:#fff;border:2px solid #fff;font:400 clamp(16px,4.6vmin,34px)/1.5em "Fredoka One",sans-serif;text-align:center;pointer-events:none;z-index:2}' +
    '.hf-queue{position:relative;display:block;width:clamp(230px,44vmin,340px);height:clamp(72px,13vmin,100px);margin:0;padding:0;border:4px solid #2b2250;border-radius:999px;background:rgba(255,248,234,.92);cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}' +
    '.hf-queue span{position:absolute;bottom:6%;width:23%;height:86%;pointer-events:none}' +
    '.hf-drag{position:fixed;z-index:20;pointer-events:none;width:64px;height:68px;margin:-34px 0 0 -32px}' +
    '.hf-ring{position:absolute;left:14%;top:6%;width:13%;aspect-ratio:1;border:5px solid #fff;border-radius:50%;pointer-events:none}';

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function move(el, frames, opt) { return !calm.matches && el.animate ? el.animate(frames, opt) : null; }

  H.frame = function (sea, quay, opt) {
    opt = opt || {};
    if (!document.getElementById('hf-css')) { var st = make('style', '', CSS); st.id = 'hf-css'; document.head.append(st); }
    var sizes = opt.boats || [10], seats = [], boats = [], full = [], target = null, timers = [], dead = false, dragged = false, drag = null;
    var fleet = make('div', 'hf-fleet');
    sizes.forEach(function (n, k) {
      var art = H.boat({ seats: n, colour: opt.colour || COLOURS[k % COLOURS.length] }), size = SIZE[n === 1 ? 1 : 10];
      var box = make('div', 'hf-boat', art.svg);
      for (var i = 0; i < n; i++) {
        var s = art.seat(i), b = make('button', 'hf-seat');
        b.type = 'button';
        // A square 100 drawing units across, centred on the Bob: the biggest target that never overlaps.
        b.style.left = (s.x + s.w / 2 - 50 / size.w * 100) + '%';
        b.style.top = (s.y + s.h / 2 - 50 / size.h * 100) + '%';
        b.style.width = 100 / size.w * 100 + '%'; b.style.height = 100 / size.h * 100 + '%';
        b.append(make('span', 'hf-glow'));
        box.append(b); seats.push(b); full.push(false);
        wire(b, seats.length - 1);
      }
      fleet.append(box); boats.push({ box: box, size: size, n: n });
    });
    sea.append(fleet);

    var queue = make('button', 'hf-queue');
    queue.type = 'button'; queue.setAttribute('aria-label', 'Bobs waiting: put one aboard');
    quay.append(queue);
    queue.addEventListener('click', function () { if (!dragged) add(); });
    queue.addEventListener('pointerdown', function (e) { start(e, -1); });

    function wire(b, i) {
      b.addEventListener('click', function () { if (dragged) return; if (full[i]) remove(i); else add(); });
      b.addEventListener('pointerdown', function (e) { if (full[i]) start(e, i); });
    }

    // Dragging: from the queue onto a boat, or from a seat back off it.
    function start(e, from) {
      if (e.button > 0 || drag || (from < 0 && count() >= seats.length)) return;
      dragged = false;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: from, ghost: null };
    }
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.ghost) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 14) return;
        drag.ghost = make('div', 'hf-drag', H.bob()); document.body.append(drag.ghost); dragged = true;
      }
      drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (!d.ghost) return;
      d.ghost.remove();
      var aboard = e.type === 'pointerup' && boats.some(function (b) {
        var r = b.box.getBoundingClientRect();
        return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      });
      if (d.from < 0 && aboard) add(); else if (d.from >= 0 && !aboard && e.type === 'pointerup') remove(d.from);
      setTimeout(function () { dragged = false; }, 50);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    function count() { return full.filter(Boolean).length; }
    function counts() {
      var at = 0;
      return boats.map(function (b) { var n = full.slice(at, at += b.n).filter(Boolean).length; return n; });
    }
    function paintQueue() {
      queue.innerHTML = '';
      for (var i = 0, left = Math.min(5, seats.length - count()); i < left; i++) {
        var s = make('span', '', H.bob({ look: 'up' })); s.style.left = (5 + i * 17) + '%'; s.style.zIndex = 5 - i;
        queue.append(s);
      }
    }
    function paintSeat(i) {
      var b = seats[i], old = b.querySelector('.hf-bob');
      if (old) old.remove();
      if (full[i]) b.append(make('span', 'hf-bob', H.bob()));
      b.tabIndex = full[i] ? 0 : -1;
      b.setAttribute('aria-label', full[i] ? 'Bob in seat ' + (i + 1) + ': lift out' : 'Empty seat ' + (i + 1));
    }
    function fly(el, from, to, done) {
      var dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
      return move(el, [
        { transform: 'translate(' + dx + 'px,' + dy + 'px)' },
        { transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - 70) + 'px)', offset: .5 },
        { transform: 'none' }], { duration: 380, easing: 'ease-in-out' });
    }
    function add() {
      var i = full.indexOf(false);
      if (i < 0 || dead) return false;
      var from = queue.getBoundingClientRect();
      full[i] = true; paintSeat(i); paintQueue(); clearNumbers(); remark();
      var bob = seats[i].querySelector('.hf-bob');
      seats[i].style.zIndex = 3;
      var a = fly(bob, { left: from.left, top: from.top, width: from.width * .28, height: from.height }, bob.getBoundingClientRect());
      if (a) a.onfinish = function () { seats[i].style.zIndex = ''; }; else seats[i].style.zIndex = '';
      if (H.noise) H.noise('bob');
      if (opt.onChange) opt.onChange(count(), 'in');
      return true;
    }
    function remove(i) {
      if (i == null) i = full.lastIndexOf(true);
      if (i < 0 || !full[i] || dead) return false;
      var from = seats[i].getBoundingClientRect(), to = queue.getBoundingClientRect();
      full[i] = false; paintSeat(i); paintQueue(); clearNumbers(); remark();
      var out = make('div', 'hf-drag', H.bob()); document.body.append(out);
      out.style.left = (to.left + to.width * .2) + 'px'; out.style.top = (to.top + to.height / 2) + 'px';
      var a = fly(out, from, out.getBoundingClientRect());
      if (a) a.onfinish = function () { out.remove(); }; else out.remove();
      if (H.tick) H.tick();
      if (opt.onChange) opt.onChange(count(), 'out');
      return true;
    }

    function clearNumbers() {
      timers.forEach(clearTimeout); timers = [];
      fleet.querySelectorAll('.hf-num').forEach(function (n) { n.remove(); });
    }
    function bounce(bob, on) {
      if (bob.moving) { bob.moving.cancel(); bob.moving = null; }
      bob.style.transform = on ? 'translateY(-16%)' : '';
      if (on) bob.moving = move(bob, [{ transform: 'translateY(-8%)' }, { transform: 'translateY(-30%)' }],
        { duration: 320, iterations: Infinity, direction: 'alternate', easing: 'ease-out' });
    }
    // Once a slip has been shown, keep showing what is missing or spare until the load is right.
    function remark() {
      var want = target == null ? 0 : target - count(), seen = 0;
      seats.forEach(function (b, i) {
        var glow = !full[i] && want > 0;
        if (glow) want--;
        b.classList.toggle('is-missing', glow);
        var bob = b.querySelector('.hf-bob');
        if (full[i]) {
          var spare = target != null && seen++ >= target;
          b.classList.toggle('is-spare', spare);
          if (bob && (spare || bob.moving || bob.style.transform)) bounce(bob, spare);
        } else b.classList.remove('is-spare');
      });
    }
    function why(n, say) {
      clearNumbers(); target = null; remark();
      var aboard = seats.filter(function (_, i) { return full[i]; });
      return new Promise(function (done) {
        aboard.forEach(function (b, k) {
          timers.push(setTimeout(function () {
            var num = make('span', 'hf-num', String(k + 1)); b.append(num);
            move(num, [{ scale: .2 }, { scale: 1.35 }, { scale: 1 }], { duration: 300 });
            if (say) say(k + 1);
          }, k * 750));
        });
        timers.push(setTimeout(function () { target = n; remark(); done(); }, aboard.length * 750 + 200));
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
      var a = ring.animate([{ transform: 'translateY(0) scale(.3)', opacity: 1 }, { transform: 'translateY(-120%) scale(1.8)', opacity: 0 }], { duration: 1800, easing: 'ease-out' });
      a.onfinish = function () { ring.remove(); };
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
      boats.forEach(function (b) { b.box.style.width = Math.floor(b.size.w * low) + 'px'; b.box.style.height = Math.floor(b.size.h * low) + 'px'; });
    }
    var watch = window.ResizeObserver ? new ResizeObserver(layout) : null;
    if (watch) watch.observe(sea);

    for (var i = 0; i < seats.length; i++) { full[i] = i < (opt.fill || 0); paintSeat(i); }
    paintQueue(); layout();

    return {
      el: fleet, queue: queue, seats: seats, count: count, counts: counts, add: add, remove: remove,
      why: why, ghosts: ghosts, wave: wave, sail: sail,
      destroy: function () {
        dead = true; clearNumbers(); if (watch) watch.disconnect(); if (drag && drag.ghost) drag.ghost.remove();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        document.querySelectorAll('body>.hf-drag').forEach(function (d) { d.remove(); });
        fleet.remove(); queue.remove();
      }
    };
  };
})();
