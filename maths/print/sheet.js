/* Drawing helpers for the maths printables. Units are millimetres on A4 (210 x 297). Black line art only. */
var S = (function () {
  var out = [];
  function attrs(o) { var s = ''; for (var k in o) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function el(tag, o, inner) { out.push('<' + tag + attrs(o) + (inner == null ? '/>' : '>' + inner + '</' + tag + '>')); }
  var line = function (o, w) { o.stroke = o.stroke || '#000'; o['stroke-width'] = w || .6; o.fill = o.fill || 'none'; o['stroke-linecap'] = 'round'; o['stroke-linejoin'] = 'round'; return o; };
  return {
    el: el,
    text: function (x, y, t, size, anchor, extra) { var o = { x: x, y: y, 'font-size': size || 5, 'text-anchor': anchor || 'start' }; for (var k in extra) o[k] = extra[k]; el('text', o, t); },
    path: function (d, w, extra) { var o = line(extra || {}, w); o.d = d; el('path', o); },
    rect: function (x, y, w, h, sw, extra) { var o = line(extra || {}, sw); o.x = x; o.y = y; o.width = w; o.height = h; el('rect', o); },
    circle: function (x, y, r, sw, extra) { var o = line(extra || {}, sw); o.cx = x; o.cy = y; o.r = r; el('circle', o); },
    ln: function (a, b, c, d, sw, extra) { var o = line(extra || {}, sw); o.x1 = a; o.y1 = b; o.x2 = c; o.y2 = d; el('line', o); },
    title: function (t, sub) { this.text(105, 20, t, 10, 'middle'); if (sub) this.text(105, 28, sub, 4.6, 'middle'); },
    done: function () {
      var svg = document.querySelector('.paper');
      svg.innerHTML = out.join('');
    }
  };
})();
