/* Towers and ropes (needs characters.js for HARBOUR.bob and props.js for HARBOUR.props.ropes).
   HARBOUR.tower(parent, opts) -> t. Draws a tower whose height is its value times opts.u, standing on parent's bottom edge.
     opts: {x (middle), u (height of one), blocks (tens blocks with single Bobs beside, else one Bob on another),
            bs (size of a single beside blocks), bw (block width), side (-1 singles on the left, 1 right)}
     t.set(parts, {step})  parts: [n] or [n, m] (two colours); step spreads or bunches the Bobs (not with blocks)
     t.value  t.top() (y of the top)  t.left() t.right() (where a rope ties on)  t.bobs (elements, bottom first)
   HARBOUR.ropeBetween(parent) -> r; r.set({x0, x1, y0, y1, f0, f1}) ties top and foot ropes, level when the
     two gaps match; r.to(sameFields, ms) -> promise, moves them there. */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  function add(parent, cls, html, css) {
    var e = document.createElement('div'); e.className = cls; if (html) e.innerHTML = html;
    if (css) e.style.cssText = css; parent.append(e); return e;
  }
  function px(o) { return Object.keys(o).map(function (k) { return k + ':' + (typeof o[k] === 'number' ? o[k] + 'px' : o[k]); }).join(';'); }
  var TINT = ['#bfe3ff', '#ffc9dd'];
  H.tower = function (parent, o) {
    var els = [], t = { value: 0, bobs: [], parts: [] };
    function put(cls, html, css) { var e = add(parent, cls, html, px(css)); els.push(e); return e; }
    function ten(i) {
      var h = o.u * 10, lines = '';
      for (var k = 1; k < 10; k++) lines += 'M4,' + (k * 10) + ' h14 M82,' + (k * 10) + ' h14 ';
      return put('tr-ten', '<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><rect x="1" y="1" width="98" height="98" rx="9" fill="#ffd02e" stroke="#2b2250" stroke-width="2.500" vector-effect="non-scaling-stroke"/><path d="' + lines + '" stroke="#a9661a" stroke-width="1.500" vector-effect="non-scaling-stroke"/></svg><b style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 ' + Math.max(11, Math.min(h * .7, o.bw * .45)) + 'px var(--head)">10</b>',
        { left: o.x - o.bw / 2, width: o.bw, bottom: i * h, height: h });
    }
    t.set = function (parts, how) {
      how = how || {};
      els.forEach(function (e) { e.remove(); }); els = []; t.bobs = []; t.parts = parts;
      var v = t.value = parts.reduce(function (a, b) { return a + b; }, 0);
      if (o.blocks) {
        var tens = Math.floor(v / 10), ones = v % 10, side = o.side || -1;
        for (var i = 0; i < tens; i++) t.bobs.push(ten(i));
        if (ones) put('tr-post', '', { left: o.x - 6, width: 12, bottom: tens * 10 * o.u, height: ones * o.u, background: '#a9682f', border: '2px solid #2b2250', 'box-sizing': 'border-box' });
        for (var k = 0; k < ones; k++) t.bobs.push(put('tr-bob', H.bob(), { left: o.x + side * (o.bw / 2 + o.bs * (k % 2 + .5) + 2) - o.bs / 2, width: o.bs, height: o.bs, bottom: Math.floor(k / 2) * o.bs }));
        return t;
      }
      var step = how.step || o.u, w = o.u * 1.16, at = 0;
      parts.forEach(function (n, p) {
        if (parts.length > 1 && n) put('tr-part', '', { left: o.x - w / 2 - 6, width: w + 12, bottom: at * step, height: n * step, background: TINT[p % 2] });
        for (var k = 0; k < n; k++, at++) t.bobs.push(put('tr-bob', H.bob(), { left: o.x - w / 2, width: w, height: o.u * 1.22, bottom: at * step - o.u * .04 }));
      });
      t.spreadTop = v ? (v - 1) * step + o.u : 0;
      return t;
    };
    t.top = function () { return parent.clientHeight - t.value * o.u; };
    t.width = o.blocks ? o.bw : o.u * 1.1 + 6;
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
