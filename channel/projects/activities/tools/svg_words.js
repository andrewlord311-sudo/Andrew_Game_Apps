/* Runs inside a History or World page. Turns that kit's canvas drawings into SVG, in colour ('c') or as outlines to colour in ('l').
   SVGW.catch() must run before the kit loads (an init script); then SVGW.make(key, mode) -> {vb, svg}. */
(function () {
  var HD = window.HD = window.HD || {}, arts = window.__arts = {}, real;
  Object.defineProperty(HD, 'art', { configurable: true, get: function () { return real && function (k, b, f, o) { var a = real(k, b, f, o); if (!arts[k]) arts[k] = a; return a; }; }, set: function (f) { real = f; } });
  var out, mode, crayon;
  function n(v) { return Math.round(v * 10) / 10; }
  function lum(c) { if (!c) return 1; if (c[0] !== '#') { var q = c.match(/[\d.]+/g); if (!q) return 1; return (q[0] * .3 + q[1] * .59 + q[2] * .11) / 255; } if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; var v = parseInt(c.slice(1), 16); return ((v >> 16) * .3 + (v >> 8 & 255) * .59 + (v & 255) * .11) / 255; }
  function span(d) { var q = (d.match(/-?[\d.]+/g) || []).map(Number), x = [1e9, -1e9], y = [1e9, -1e9]; for (var i = 0; i + 1 < q.length; i += 2) { x[0] = Math.min(x[0], q[i]); x[1] = Math.max(x[1], q[i]); y[0] = Math.min(y[0], q[i + 1]); y[1] = Math.max(y[1], q[i + 1]); } return Math.max(x[1] - x[0], y[1] - y[0]); }
  function round(d) { return d.replace(/-?\d+\.\d+/g, function (q) { return n(+q); }); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var W = {
    P: function (d, o) {
      o = o || {}; d = round(d); var w = o.w === undefined ? (crayon ? 7 : 6) : o.w, st = crayon ? (w > 0 ? o.s || '#2b2b2b' : null) : o.s;
      if (mode === 'c') { out.push('<path d="' + d + '" fill="' + (o.f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + w + '"' : '') + '/>'); return ''; }
      if (o.f) {
        if (o.f.indexOf('rgba') === 0) return '';                           // soft tints
        if (crayon && w === 0 && o.flat) return '';                         // cheeks, wash behind a scene
        var dark = lum(o.f) < .24 && span(d) < 34;                          // pupils, noses, buttons stay black
        out.push('<path class="' + (dark ? 'k' : 'r') + '" d="' + d + '" fill="' + (dark ? '#111' : '#fff') + '" stroke="#111" stroke-width="' + (crayon ? Math.min(7, Math.max(4, w || 4)) : 4) + '"/>');
        if (!crayon && st && !dark) out.push('');
      } else if (st) {
        if (w >= 10 && lum(st) > .2) out.push('<path d="' + d + '" fill="none" stroke="#111" stroke-width="' + (w + 5) + '"/><path class="s" d="' + d + '" fill="none" stroke="#fff" stroke-width="' + (w - 3) + '"/>');
        else if (lum(st) > .93) return '';                                  // white shine marks
        else out.push('<path d="' + d + '" fill="none" stroke="#111" stroke-width="' + Math.min(w, 6) + '"/>');
      }
      return '';
    },
    dot: function (x, y, r, c) {
      r = r || 6; c = c || '#2b2b2b'; var a = 'cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '"';
      if (mode === 'c') out.push('<circle ' + a + ' fill="' + c + '"/>');
      else if (c.indexOf('rgba') === 0) return '';
      else if (lum(c) < .24) out.push('<circle ' + a + ' fill="#111"/>'); else if (r < 5 && lum(c) > .9) out.push('<circle ' + a + ' fill="#fff"/>'); else out.push('<circle class="r" ' + a + ' fill="#fff" stroke="#111" stroke-width="3"/>');
      return '';
    },
    TX: function (t, x, y, o) { o = o || {}; var s = o.size || 48, c = o.c || (o.cols && o.cols[0]) || '#2b2b2b'; out.push('<text x="' + n(x) + '" y="' + n(y) + '" font-family="Fredoka One" font-size="' + s + '" text-anchor="' + (o.anchor || 'middle') + '" ' + (mode === 'c' ? 'fill="' + c + '"' : 'fill="#fff" stroke="#111" stroke-width="' + n(Math.max(1.5, s / 22)) + '"') + '>' + esc(t) + '</text>'); return ''; },
    turn: function (a, x, y, fn) { out.push('<g transform="rotate(' + n(a) + ' ' + n(x) + ' ' + n(y) + ')">'); fn(); out.push('</g>'); return ''; },
    at: function (x, y, s, fn) { if (s === undefined) s = 1; out.push('<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + Math.round(s * 1000) / 1000 + ' ' + Math.round(Math.abs(s) * 1000) / 1000 + ')">'); fn(); out.push('</g>'); return ''; }
  };
  window.SVGW = {
    make: function (a, m) {
      crayon = !HD.words.blob; mode = m; out = [];
      if (typeof a === 'string') a = arts[a]; var keep = {}, k;
      HD.sprite({ key: a.key + '~' + m, box: [0, 0, 4, 4], frames: 1, res: .01 + Math.random() * .001, fn: function () { for (k in W) { keep[k] = window[k]; window[k] = W[k]; } try { a.fn(); } finally { for (k in W) window[k] = keep[k]; } } }, 0);
      var b = a.box; return { vb: [b[0], b[1], b[2] - b[0], b[3] - b[1]].map(n).join(' '), svg: '<g stroke-linecap="round" stroke-linejoin="round">' + out.join('') + '</g>' };
    }
  };
})();
