/* Towers and ropes (needs characters.js for HARBOUR.bob and props.js for HARBOUR.props.ropes).
   HARBOUR.tower(parent, opts) -> t. Bobs standing on parent's bottom edge. The rope height is always value x t.unit.
     opts: {x (middle), mode, u, inner (1 or -1: the side the rope ties on, where a part row starts)}
     mode 'column' (to 10): one Bob on another, u = height of a Bob.
     mode 'rows'  (to 20): rows of five, bottom up, u = height of a row.
     mode 'boats' (over 20): a boat of ten (two rows of five) for each ten, the ones in a row on top; u = height of a boat.
     t.set(parts, {step})  parts: [n] or [n, m] (two colours of hat, in order); step spreads a column out
     t.value  t.unit  t.top()  t.left() t.right()  t.width  t.bobs (elements, bottom first)
   HARBOUR.towerWidth(mode, u, hats) -> how wide that tower will be.
   HARBOUR.ropeBetween(parent) -> r; r.set({x0, x1, y0, y1, f0, f1}) ties top and foot ropes, level when the
     two gaps match; r.to(sameFields, ms) -> promise, moves them there. */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  function add(parent, cls, html, css) {
    var e = document.createElement('div'); e.className = cls; if (html) e.innerHTML = html;
    if (css) e.style.cssText = css; parent.append(e); return e;
  }
  function px(o) { return Object.keys(o).map(function (k) { return k + ':' + (typeof o[k] === 'number' ? o[k] + 'px' : o[k]); }).join(';'); }
  var HATS = ['bobble', 'rain'], HULLS = ['#e8503f', '#2f9e8f'];
  // The drawn Bob inside its 60 x 64 box: 47 wide, feet at 62, head at 5.5, a hat up to -15.
  function wide(u, hats) { return u * 47 / (hats ? 77 : 56.5); }
  H.towerWidth = function (mode, u, hats) { return mode === 'boats' ? u * 2.15 : (mode === 'rows' ? 5 : 1) * wide(u, hats); };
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
      t.width = H.towerWidth(mode, o.u, hats);
      if (mode === 'boats') {
        var L = o.u, c = wide(L / 2), tens = Math.floor(v / 10), ones = v % 10;
        for (var i = 0; i < tens; i++) {
          put('tr-hull', '<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M1,38 H99 L90,92 Q88,99 80,99 H20 Q12,99 10,92 Z" fill="' + HULLS[i % 2] + '" stroke="#2b2250" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>',
            { left: o.x - t.width / 2, width: t.width, bottom: i * L, height: L });
          for (var k = 0; k < 10; k++) t.bobs.push(bob(o.x + (k % 5 - 2) * c, i * L + Math.floor(k / 5) * L / 2, L / 2));
        }
        // The ones stand on the top boat, smaller than a boat is tall, so 39 never looks like 40.
        var one = Math.min(L * .8, t.width / 9 / wide(1));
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
