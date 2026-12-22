/* Towers and ropes (needs characters.js for HARBOUR.bob and props.js for HARBOUR.props.ropes).
   HARBOUR.tower(parent, opts) -> t. Bobs standing on parent's bottom edge. The rope height is always value x t.unit.
     opts: {x (middle), mode, u, inner (1 or -1: the side the rope ties on, where a part row starts)}
     mode 'column' (to 10): one Bob on another, u = height of a Bob.
     mode 'rows'  (to 20): rows of five, bottom up, u = height of a row.
     mode 'boats' (over 20): a bold boat of ten for each ten (one row of ten, or two of five, whichever gives
                   bigger Bobs within opts.w), the ones in a row on top; u = height of a boat.
     t.set(parts, {step})  parts: [n] or [n, m] (two colours of hat, in order); step spreads a column out
     t.value  t.unit  t.top()  t.left() t.right()  t.width  t.bobs (elements, bottom first)
   HARBOUR.towerWidth(mode, u, hats, w) -> how wide that tower will be.
   HARBOUR.ropeBetween(parent) -> r; r.set({x0, x1, y0, y1, f0, f1}) ties top and foot ropes, level when the
     two gaps match; r.to(sameFields, ms) -> promise, moves them there. */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  function add(parent, cls, html, css) {
    var e = document.createElement('div'); e.className = cls; if (html) e.innerHTML = html;
    if (css) e.style.cssText = css; parent.append(e); return e;
  }
  function px(o) { return Object.keys(o).map(function (k) { return k + ':' + (typeof o[k] === 'number' ? o[k] + 'px' : o[k]); }).join(';'); }
  var HATS = ['bobble', 'rain'], HULLS = ['#e8503f', '#24408f'];
  // The drawn Bob inside its 60 x 64 box: 47 wide, feet at 62, head at 5.5, a hat up to -15.
  function wide(u, hats) { return u * 47 / (hats ? 77 : 56.5); }
  // How ten sit in a boat L high and at most w wide.
  function tenFit(L, w) {
    var one = Math.min(L * .74, (w - 14) / (10 * wide(1))), two = Math.min(L * .39, (w - 14) / (5 * wide(1)));
    return one > two * .9 ? { per: 10, c: one } : { per: 5, c: two };
  }
  H.towerWidth = function (mode, u, hats, w) {
    if (mode === 'boats') { var f = tenFit(u, w || u * 2.15); return f.per * wide(f.c) + 14; }
    return (mode === 'rows' ? 5 : 1) * wide(u, hats);
  };
  H.tower = function (parent, o) {
    var els = [], mode = o.mode || 'column';
    var t = { value: 0, bobs: [], unit: o.u / (mode === 'boats' ? 10 : mode === 'rows' ? 5 : 1) };
    function put(cls, html, css) { var e = add(parent, cls, html, px(css)); els.push(e); return e; }
    // A Bob filling the space u high whose middle is cx and whose floor is b.
    function bob(cx, b, u, hat) {
      var h = u * 64 / (hat ? 77 : 56.5);
      return put('tr-bob', H.bob(hat ? { hat: hat } : {}), { left: cx - h * 30 / 64, width: h * 60 / 64, height: h, bottom: b - h * 2 / 64 });
    }
    t.set = function (parts, how) {
      how = how || {};
      els.forEach(function (e) { e.remove(); }); els = []; t.bobs = [];
      var v = t.value = parts.reduce(function (a, b) { return a + b; }, 0), hats = parts.length > 1;
      var kind = [];
      parts.forEach(function (n, p) { for (var k = 0; k < n; k++) kind.push(hats ? HATS[p % 2] : null); });
      t.width = H.towerWidth(mode, o.u, hats, o.w);
      if (mode === 'boats') {
        var L = o.u, f = tenFit(L, o.w || L * 2.15), c = wide(f.c), tens = Math.floor(v / 10), ones = v % 10;
        var floor = (L - 10 / f.per * f.c) / 2;
        for (var i = 0; i < tens; i++) {
          // One solid colour to each ten, turn and turn about, so the tens can be counted at a glance.
          put('tr-hull', '', { left: o.x - t.width / 2, width: t.width, bottom: i * L + L * .08, height: L * .84, background: HULLS[i % 2], 'box-sizing': 'border-box', border: Math.max(1.5, Math.min(3, L * .06)) + 'px solid #2b2250', 'border-radius': Math.min(6, L * .12) + 'px ' + Math.min(6, L * .12) + 'px ' + Math.min(18, L * .4) + 'px ' + Math.min(18, L * .4) + 'px' });
          for (var k = 0; k < 10; k++) t.bobs.push(bob(o.x + (k % f.per - (f.per - 1) / 2) * c, i * L + floor + Math.floor(k / f.per) * f.c, f.c));
        }
        // The ones stand on the top boat, smaller than a boat is tall, so 39 never looks like 40.
        var one = Math.min(L * .85, f.c * 1.3, (t.width - 4) / (ones || 1) / wide(1));
        for (var j = 0; j < ones; j++) t.bobs.push(bob(o.x + (o.inner || 1) * (t.width / 2 - (j + .5) * wide(one)), tens * L, one));
      } else if (mode === 'rows') {
        var w = wide(o.u, hats), side = o.inner || 1;
        for (var n = 0; n < v; n++) t.bobs.push(bob(o.x + side * (2 - n % 5) * w, Math.floor(n / 5) * o.u, o.u, kind[n]));
      } else {
        var step = how.step || o.u;
        for (var m = 0; m < v; m++) t.bobs.push(bob(o.x, m * step, o.u, kind[m]));
      }
      if (H.still) t.bobs.forEach(function (e) { e.classList.add('hb-still'); });
      return t;
    };
    t.top = function () { return parent.clientHeight - t.value * t.unit; };
    t.left = function () { return o.x - t.width / 2; };
    t.right = function () { return o.x + t.width / 2; };
    t.x = o.x;
    return t;
  };
  H.ropeBetween = function (parent) {
    var el = add(parent, 'tr-rope'), now = null, timer = 0;
    var r = { el: el, get now() { return now; } };
    r.set = function (s) {
      now = s;
      var w = s.x1 - s.x0 + 32, h = parent.clientHeight, level = Math.abs((s.f0 - s.y0) - (s.f1 - s.y1)) < .5 && Math.abs(s.y0 - s.y1) < .5;
      el.style.left = (s.x0 - 16) + 'px';
      el.innerHTML = H.props.ropes({ w: w, h: h, top: [s.y0, s.y1], foot: [s.f0, s.f1], level: level });
      var svg = el.firstChild; svg.style.width = w + 'px'; svg.style.height = h + 'px';
      return r;
    };
    r.to = function (s, ms) {
      clearInterval(timer);
      var from = now || s, start = Date.now();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 0;
      return new Promise(function (ok) {
        (function tick() {
          var k = ms ? Math.min(1, (Date.now() - start) / ms) : 1, e = k * k * (3 - 2 * k), mid = {};
          for (var key in s) mid[key] = from[key] + (s[key] - from[key]) * e;
          if (el.isConnected) r.set(mid);
          if (k < 1 && el.isConnected) timer = setTimeout(tick, 30); else ok();
        })();
      });
    };
    r.remove = function () { clearTimeout(timer); el.remove(); };
    return r;
  };
})();
