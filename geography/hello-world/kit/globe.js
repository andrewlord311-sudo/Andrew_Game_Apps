/* Hello, World!: the globe. Real coastlines (Natural Earth), drawn as cut paper, spun with a finger.
     var G = HD.globe({x, y, r, lon, lat, spin:true, onTap(lon,lat,land,ocean)})
     G.at(lon,lat,lift) -> {x,y,z}  z > 0 is the side we can see      G.under(x,y) -> [lon,lat] or null
     G.go(lon,lat,ms) -> promise     G.pin({art,lon,lat,s}) -> actor that rides on the globe
     G.gap = {af:1} shows Africa as a gap, G.want = 'af' flashes it, G.lock stops spinning, G.bare no rivers   HD.outline(k,lon,lat) a piece
     G.lit = 'af' lights one continent    G.night = true puts the sun on the right    G.dim fades the others
     {zoom: 7} lets it come closer: G.zoomTo(k, lon, lat, ms), G.zoomBy(k, x, y), G.big()   HD.ukAt(lon,lat) -> 'wales'.. or null
     HD.landAt(lon,lat) -> 'af'.. or null      HD.oceanAt(lon,lat) -> 'pacific'..                                  */
(function () {
  var HD = window.HD, M = window.MAP, D = Math.PI / 180;
  HD.LAND = { af: { n: 'Africa', c: '#f2a03d', at: [20, 5] }, as: { n: 'Asia', c: '#e8685a', at: [90, 45] }, eu: { n: 'Europe', c: '#8f6fd0', at: [18, 52] }, na: { n: 'North America', c: '#58b368', at: [-100, 45] },
    sa: { n: 'South America', c: '#ffcf4a', at: [-60, -14] }, oc: { n: 'Oceania', c: '#ee86ab', at: [134, -25] }, an: { n: 'Antarctica', c: '#f4fbff', at: [60, -82] } };
  HD.OCEAN = { pacific: { n: 'Pacific Ocean', at: [-150, 5] }, atlantic: { n: 'Atlantic Ocean', at: [-32, 20] }, indian: { n: 'Indian Ocean', at: [78, -20] }, southern: { n: 'Southern Ocean', at: [100, -62] }, arctic: { n: 'Arctic Ocean', at: [-160, 82] } };
  function vec(lon, lat) { var c = Math.cos(lat * D); return [c * Math.cos(lon * D), c * Math.sin(lon * D), Math.sin(lat * D)]; }
  HD.vec = vec;
  function vecs(r, close) { // long straight edges get extra points so they bend round the ball
    var o = [], n = r.length / 2; for (var i = 0; i < n - (close ? 0 : 1); i++) { var a = [r[2 * i], r[2 * i + 1]], j = (i + 1) % n, b = [r[2 * j], r[2 * j + 1]], m = Math.max(1, Math.ceil(Math.max(Math.abs(a[0] - b[0]) * Math.cos(a[1] * D), Math.abs(a[1] - b[1])) / 6)); for (var k = 0; k < m; k++) o.push(vec(a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m)); }
    if (!close) o.push(vec(r[2 * n - 2], r[2 * n - 1])); return o;
  }
  var rings = {}, box = {}; for (var k in M.land) { rings[k] = M.land[k].map(function (r) { return vecs(r, true); }); box[k] = M.land[k].map(function (r) { var b = [999, 999, -999, -999]; for (var i = 0; i < r.length; i += 2) { b[0] = Math.min(b[0], r[i]); b[1] = Math.min(b[1], r[i + 1]); b[2] = Math.max(b[2], r[i]); b[3] = Math.max(b[3], r[i + 1]); } return b; }); }
  var rivers = M.rivers.map(function (r) { return vecs(r); }), lakes = M.lakes.map(function (r) { return vecs(r, true); });
  // Close up: a finer coastline, and each shape knows roughly where it is so far-off ones are skipped.
  function cap(v) { var c = [0, 0, 0], m = 1; v.forEach(function (p) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; }); var h = Math.hypot(c[0], c[1], c[2]) || 1; c = c.map(function (q) { return q / h; }); v.forEach(function (p) { m = Math.min(m, p[0] * c[0] + p[1] * c[1] + p[2] * c[2]); }); v.mid = c; v.wide = Math.acos(Math.max(-1, m)); return v; }
  var fine = null; function fineRings() { if (!fine && window.MAPFINE) { fine = {}; for (var k in window.MAPFINE) fine[k] = window.MAPFINE[k].map(function (r) { return cap(vecs(r, true)); }); } return fine || rings; }
  var UK = [['england', '#b48fe6', 'England', [-1.2, 52.75]], ['scotland', '#6f8fe0', 'Scotland', [-4.2, 56.75]], ['wales', '#e38fc0', 'Wales', [-3.85, 52.25]], ['ni', '#f0b05a', 'N. Ireland', [-6.75, 54.55]]].map(function (u) { return { id: u[0], c: u[1], n: u[2], at: u[3], rings: M.uk[u[0]].map(function (r) { return cap(vecs(r, true)); }) }; });
  HD.ukAt = function (lon, lat) { for (var i = 0; i < UK.length; i++) for (var j = 0; j < M.uk[UK[i].id].length; j++) if (inside(M.uk[UK[i].id][j], lon, lat)) return UK[i].id; return null; };
  // One continent as it looks from (lon,lat), on a ball of radius 1 with y down: the same points the globe draws, for jigsaw pieces.
  HD.outline = function (k, lon, lat) {
    var a = lon * D, b = lat * D, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), out = [];
    rings[k].forEach(function (r) {
      var any = false, pts = r.map(function (v) { var p = v[0] * ca + v[1] * sa, x = v[1] * ca - v[0] * sa, y = v[2] * cb - p * sb; if (p * cb + v[2] * sb > 0) any = true; else { var h = Math.hypot(x, y) || 1; x /= h; y /= h; } return [x, -y]; });
      if (any) out.push(pts);
    });
    return out;
  };
  function inside(r, x, y) { var q = false; for (var i = 0, n = r.length, j = n - 2; i < n; j = i, i += 2) if (r[i + 1] > y !== r[j + 1] > y && x < (r[j] - r[i]) * (y - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) q = !q; return q; }
  HD.inRing = inside;
  // near: also counts a tap a few degrees out to sea, for small fingers and small places
  HD.landAt = function (lon, lat, near) {
    function hit(x, y) { if (y < -84) return 'an'; for (var k in M.land) for (var i = 0; i < M.land[k].length; i++) { var b = box[k][i]; if (x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && inside(M.land[k][i], x, y)) return k; } return null; }
    var h = hit(lon, lat); if (h || !near) return h;
    for (var a = 0; a < 8; a++) { h = hit(lon + Math.cos(a * .785) * near / Math.max(.3, Math.cos(lat * D)), lat + Math.sin(a * .785) * near); if (h) return h; } return null;
  };
  HD.oceanAt = function (lon, lat) {
    if (lat < -60) return 'southern'; if (lat > 66) return 'arctic';
    if (lat > 30 && lon > -6 && lon < 42 && lat < 47 || lat > 12 && lat < 30 && lon > 32 && lon < 44) return null; // the Mediterranean, Black and Red Seas
    if (lat < 31 && lon >= 20 && lon < (lat < -10 ? 147 : lat < 0 ? 106 : 100)) return lat < 30 ? 'indian' : null;
    var w = lat < 8 ? -70 : lat < 18 ? -84 - (lat - 8) * 1.1 : -100; if (lon < w || lon >= 98) return 'pacific'; return 'atlantic';
  };
  var STAND = [ // little paper things that stand on the land: mountains, trees, dunes
    ['mount', 86, 29], ['mount', 78, 33], ['mount', 95, 30], ['mount', -70, -15], ['mount', -70, -32], ['mount', -76, -4], ['mount', -110, 42], ['mount', -120, 53], ['mount', 10, 46.3], ['mount', 37, -3.5], ['mount', -152, 63], ['mount', 90, 48],
    ['tree', -58, -6], ['tree', -66, -1], ['tree', -63, -10], ['tree', 22, 1], ['tree', 17, -3], ['tree', 26, -2], ['tree', 114, 1], ['tree', 102, 15], ['tree', 144, -15],
    ['pine', 95, 61], ['pine', 110, 60], ['pine', 125, 62], ['pine', 30, 62], ['pine', 45, 60], ['pine', -80, 51], ['pine', -100, 57], ['pine', -72, 50], ['pine', 78, 60],
    ['dune', 5, 24], ['dune', 15, 22], ['dune', 25, 25], ['dune', -4, 20], ['dune', 47, 21], ['dune', 128, -25], ['dune', 104, 42], ['ice', 100, -76], ['ice', 0, -78], ['ice', -140, -78], ['ice', -42, 72] ];
  var art = {
    mount: HD.art('g-mount', [-40, -56, 40, 10], function () { P(poly([-32, 0], [-6, -44], [6, -34], [14, -46], [34, 0]), { f: '#8d7f9c', lift: 4 }); P(poly([-15, -28], [-6, -44], [2, -34], [-4, -26]), { f: C.white, flat: 1 }); P(poly([8, -36], [14, -46], [23, -26], [14, -30]), { f: C.white, flat: 1 }); }),
    tree: HD.art('g-tree', [-30, -50, 30, 10], function () { P(poly([-4, 0], [-3, -20], [3, -20], [4, 0]), { f: C.brown, lift: 3 }); P(bumpy(0, -28, 20, 15, .13, 6), { f: C.dkgreen, lift: 4 }); }),
    pine: HD.art('g-pine', [-24, -50, 24, 8], function () { P(poly([-3, 0], [-3, -10], [3, -10], [3, 0]), { f: C.brown, flat: 1 }); P(poly([-15, -8], [0, -42], [15, -8]), { f: C.dkgreen, lift: 4 }); }),
    dune: HD.art('g-dune', [-40, -26, 40, 8], function () { P(blob([[-32, 0], [-10, -16], [8, -4], [18, -12], [34, 0]]), { f: C.sand, lift: 3 }); }),
    ice: HD.art('g-ice', [-34, -36, 34, 8], function () { P(poly([-26, 0], [-14, -24], [-2, -10], [8, -28], [26, 0]), { f: C.iceblue, lift: 3 }); })
  };
  STAND = STAND.map(function (s) { return { art: art[s[0]], lon: s[1], lat: s[2] }; });
  HD.globe = function (o) {
    var G = HD.add({ x: o.x, y: o.y, r: o.r, lon: o.lon || 0, lat: o.lat || 0, z: o.z || 5, night: 0, scenery: o.scenery !== false, vx: 0 }), pad = null, pins = [], free = true, tapCb = o.onTap;
    function frame() { var a = G.lon * D, b = G.lat * D, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b); return function (v) { var p = v[0] * ca + v[1] * sa; return [v[1] * ca - v[0] * sa, v[2] * cb - p * sb, p * cb + v[2] * sb]; }; }
    G.at = function (lon, lat, lift) { var p = frame()(vec(lon, lat)), r = G.r * (1 + (lift || 0)); return { x: G.x + p[0] * r, y: G.y - p[1] * r, z: p[2] }; };
    G.under = function (x, y) {
      var u = (x - G.x) / G.r, v = (G.y - y) / G.r, q = u * u + v * v; if (q > 1) return null; var w = Math.sqrt(1 - q), sb = Math.sin(G.lat * D), cb = Math.cos(G.lat * D);
      var Z = v * cb + w * sb, p = w * cb - v * sb, lon = G.lon + Math.atan2(u, p) / D; return [((lon + 540) % 360 + 360) % 360 - 180, Math.asin(Math.max(-1, Math.min(1, Z))) / D];
    };
    function trail(g, f, r, close) { // points round the back slide to the rim, so shapes end cleanly at the edge
      var any = false, pts = r.map(function (v) { var p = f(v); if (p[2] > 0) any = true; else { var h = Math.hypot(p[0], p[1]) || 1; p[0] /= h; p[1] /= h; } return p; }); if (!any) return;
      if (close) { pts.forEach(function (p, i) { i ? g.lineTo(p[0] * G.r, -p[1] * G.r) : g.moveTo(p[0] * G.r, -p[1] * G.r); }); g.closePath(); }
      else { var pen = false; pts.forEach(function (p) { if (p[2] <= 0) { pen = false; return; } pen ? g.lineTo(p[0] * G.r, -p[1] * G.r) : g.moveTo(p[0] * G.r, -p[1] * G.r); pen = true; }); }
    }
    G.paint = function (g) {
      var r = G.r, f = frame(), k, near = r > 640, set = near ? fineRings() : rings, eye = vec(G.lon, G.lat), reach = Math.asin(Math.min(1, 1500 / r));
      function seen(q) { return !q.mid || reach > 1.5 || Math.acos(Math.max(-1, Math.min(1, q.mid[0] * eye[0] + q.mid[1] * eye[1] + q.mid[2] * eye[2]))) < q.wide + reach; }
      g.save(); if (!near) { g.shadowColor = 'rgba(28,22,66,.35)'; g.shadowBlur = 40; g.shadowOffsetY = 18; } g.fillStyle = '#fffdf7'; g.beginPath(); g.arc(0, 0, r * 1.035, 0, 7); g.fill(); g.restore();
      g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip();
      var s = g.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r * 1.05); s.addColorStop(0, '#6cc6ec'); s.addColorStop(.7, '#3b9ed6'); s.addColorStop(1, '#2876b8'); g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r);
      if (G.belt) { g.globalAlpha = .92; [[-23, 23, '#ffb765'], [66, 90, '#e8f6ff'], [-90, -66, '#e8f6ff']].forEach(function (b) { g.fillStyle = b[2]; g.beginPath(); var e = []; for (var q = 0; q <= 360; q += 6) e.push(f(vec(q, b[0]))); var e2 = []; for (q = 360; q >= 0; q -= 6) e2.push(f(vec(q, b[1]))); if (b[1] === 90 || b[0] === -90) { var c = b[1] === 90 ? e : e2; trail(g, function (v) { return v; }, c, true); } else trailBand(g, e, e2); g.fill(); }); g.globalAlpha = 1; }
      var gap = G.gap || {};
      for (k in set) if (gap[k]) { g.beginPath(); set[k].forEach(function (q) { if (seen(q)) trail(g, f, q, true); }); g.lineJoin = 'round'; g.strokeStyle = '#8cc3e2'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#2a6c9f'; g.fill(); } // rim first, then the fill hides the borders between countries
      for (k in set) if (!gap[k]) {
        g.beginPath(); set[k].forEach(function (q) { if (seen(q)) trail(g, f, q, true); });
        g.save(); g.lineJoin = 'round'; g.fillStyle = g.strokeStyle = HD.LAND[k].c;
        g.shadowColor = 'rgba(16,32,80,.45)'; g.shadowBlur = 9; g.shadowOffsetY = 5; g.lineWidth = G.lit === k ? 9 : 3; if (G.lit === k) g.strokeStyle = '#fffdf7'; g.stroke(); g.shadowColor = 'transparent'; g.fill(); g.restore();
        if (G.lit !== k) { g.lineWidth = 2; g.strokeStyle = HD.LAND[k].c; g.stroke(); }
      }
      if (G.want && gap[G.want]) { var beat = HD.calm ? 1 : .5 + .5 * Math.sin(HD.now() / 190); g.beginPath(); set[G.want].forEach(function (q) { if (seen(q)) trail(g, f, q, true); }); g.lineJoin = g.lineCap = 'round'; g.setLineDash([14, 16]); g.strokeStyle = '#fffdf7'; g.lineWidth = 12 + 6 * beat; g.stroke(); g.setLineDash([]); g.fillStyle = 'rgb(' + [42 + 110 * beat, 108 + 70 * beat, 159 - 40 * beat].map(Math.round) + ')'; g.fill(); }
      var uk = Math.max(0, Math.min(1, (r - 1100) / 500)); if (uk && seen(UK[0].rings[0])) { g.globalAlpha = uk; UK.forEach(function (u) { g.beginPath(); u.rings.forEach(function (q) { trail(g, f, q, true); }); g.fillStyle = u.c; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#fffdf7'; g.stroke(); }); g.globalAlpha = 1; }
      if (!G.bare) { g.strokeStyle = g.fillStyle = '#4fb0e0'; g.lineWidth = Math.max(2, Math.min(6, r / 170)); g.lineCap = 'round'; g.beginPath(); rivers.forEach(function (q) { trail(g, f, q); }); g.stroke(); g.beginPath(); lakes.forEach(function (q) { trail(g, f, q, true); }); g.fill(); }
      if (G.line) { g.setLineDash([14, 12]); g.lineWidth = 5; g.strokeStyle = '#fffdf7'; g.beginPath(); var e = []; for (var a = 0; a <= 360; a += 4) e.push(vec(a, 0)); trail(g, f, e); g.stroke(); g.setLineDash([]); }
      if (G.route) { g.setLineDash([3, 16]); g.lineCap = 'round'; g.lineWidth = 8; g.strokeStyle = '#fffdf7'; g.beginPath(); trail(g, f, G.route); g.stroke(); g.setLineDash([]); }
      if (G.scenery) STAND.forEach(function (s) { var p = f(vec(s.lon, s.lat)); if (p[2] < .12) return; if (near && (Math.abs(p[0] * r) > 1500 || Math.abs(p[1] * r) > 800)) return; var z = Math.min(1.7, r / 420) * (.45 + .55 * p[2]), b = s.art.box; g.drawImage(HD.sprite(s.art, 0), p[0] * r + b[0] * z, -p[1] * r + b[1] * z, (b[2] - b[0]) * z, (b[3] - b[1]) * z); });
      if (uk && seen(UK[0].rings[0])) { g.globalAlpha = uk; g.font = '400 ' + Math.round(13 + r / 260) + 'px "Fredoka One",sans-serif'; g.textAlign = 'center'; g.fillStyle = '#2b2250'; g.strokeStyle = 'rgba(255,253,247,.85)'; g.lineWidth = 5; g.lineJoin = 'round'; UK.forEach(function (u) { var p = f(vec(u.at[0], u.at[1])); g.strokeText(u.n, p[0] * r, -p[1] * r); g.fillText(u.n, p[0] * r, -p[1] * r); }); g.globalAlpha = 1; }
      s = g.createRadialGradient(-r * .35, -r * .4, r * .3, 0, 0, r); s.addColorStop(0, 'rgba(255,255,255,.16)'); s.addColorStop(.55, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(20,24,80,.34)'); g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r);
      if (G.night) { s = g.createLinearGradient(-r * .22, 0, r * .16, 0); s.addColorStop(0, 'rgba(18,20,70,.78)'); s.addColorStop(1, 'rgba(18,20,70,0)'); g.globalAlpha = G.night; g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r); g.globalAlpha = 1; }
      g.restore();
    };
    function trailBand(g, a, b) { // the seen part of a belt round the ball
      var up = a.filter(function (p) { return p[2] > 0; }).sort(function (p, q) { return p[0] - q[0]; }), dn = b.filter(function (p) { return p[2] > 0; }).sort(function (p, q) { return q[0] - p[0]; }), rim = function (p) { var h = Math.hypot(p[0], p[1]); return [p[0] / h, p[1] / h]; };
      if (!up.length || !dn.length) return; var pts = [rim(up[0])].concat(up, [rim(up[up.length - 1])], [rim(dn[0])], dn, [rim(dn[dn.length - 1])]);
      pts.forEach(function (p, i) { i ? g.lineTo(p[0] * G.r, -p[1] * G.r) : g.moveTo(p[0] * G.r, -p[1] * G.r); }); g.closePath();
    }
    G.go = function (lon, lat, ms) { G.vx = 0; var d = ((lon - G.lon + 540) % 360 + 360) % 360 - 180; return HD.move(G, { lon: G.lon + d, lat: lat }, ms || 900); };
    G.pin = function (p) { var a = HD.add({ art: p.art, paint: p.paint, tapBox: p.tapBox, x: -9e3, y: 0, z: p.z || 12, sx: 1, lon: p.lon, lat: p.lat, s: p.s || 1, lift: p.lift || 0, onG: true }); a.idle = function () { if (!a.onG) return; var q = G.at(a.lon, a.lat, a.lift); a.gz = q.z; if (q.z < .1) { a.x = -9e3; return; } a.x = q.x; a.y = q.y; a.sx = a.sy = a.s * (.6 + .4 * q.z) * (a.big || 1); }; a.idle(); pins.push(a); return a; };
    if (o.spin !== false) {
      pad = HD.add({ x: G.x - G.r, y: G.y - G.r, w: 2 * G.r, h: 2 * G.r, z: 1 });
      var h = HD.hot(pad, o.label || 'The world. Drag to spin it.', { ring: false, down: function (e) {
        var s = HD.point(e), last = s, moved = 0, el = h.b; G.vx = 0; G.held = true;
        function mv(ev) { if (G.pinching) { moved = 99; last = HD.point(ev); return; } var p = HD.point(ev), dx = p[0] - last[0], dy = p[1] - last[1]; last = p; moved = Math.max(moved, Math.hypot(p[0] - s[0], p[1] - s[1])); if (moved < 12 || G.lock) return; HD.poke(); var k = 57 / G.r; G.lon -= dx * k; if (!o.flat) G.lat = Math.max(-78, Math.min(78, G.lat + dy * k)); G.vx = Math.max(-2, Math.min(2, -dx * k)); /* a flick glides on, but never more than about 35 degrees */ if (G.onSpin) G.onSpin(); }
        function up() { G.held = false; el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); if (moved < 12 && !G.pinching) { G.vx = 0; var q = G.under(s[0], s[1]); if (q && tapCb && free) tapCb(q[0], q[1]); } }
        el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      } });
      h.b.style.borderRadius = '50%'; h.b.style.zIndex = 0; if (o.follow) pad.idle = function () { pad.x = G.x - G.r; pad.y = G.y - G.r; pad.w = pad.h = 2 * G.r; }; // the game may move or resize the ball
      h.b.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 12], ArrowDown: [0, -12] }[e.key]; if (d) { e.preventDefault(); if (G.lock) return; HD.poke(); G.vx = 0; G.lon += d[0]; if (!o.flat) G.lat = Math.max(-78, Math.min(78, G.lat + d[1])); if (G.onSpin) G.onSpin(); } else if ((e.key === 'Enter' || e.key === ' ') && tapCb) { e.preventDefault(); tapCb(((G.lon + 540) % 360 + 360) % 360 - 180, G.lat); } });
    }
    if (o.zoom) { // two fingers, a trackpad pinch or a mouse wheel. The place under the fingers stays under them.
      G.base = o.r; G.big = function () { return G.r / G.base; };
      G.zoomBy = function (k, x, y) { var a = G.under(x, y); G.r = Math.max(G.base, Math.min(G.base * o.zoom, G.r * k)); var b = a && G.under(x, y); if (a && b) { G.lon += ((a[0] - b[0] + 540) % 360 + 360) % 360 - 180; G.lat = Math.max(-78, Math.min(78, G.lat + a[1] - b[1])); } HD.poke(); };
      G.zoomTo = function (k, lon, lat, ms) { G.vx = 0; var to = { r: G.base * Math.max(1, Math.min(o.zoom, k)) }; if (lon !== undefined) { to.lon = G.lon + ((lon - G.lon + 540) % 360 + 360) % 360 - 180; to.lat = Math.max(-78, Math.min(78, lat)); } return HD.move(G, to, ms || 800); };
      var el = document.getElementById('stage'), was = 0, wheel = function (e) { if (!G.on) return off(); if (e.target.closest && e.target.closest('.hd-cap')) return; e.preventDefault(); var p = HD.point(e); G.zoomBy(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? .012 : .003)), p[0], p[1]); };
      var fingers = function (e) { if (!G.on) return off(); if (e.touches.length !== 2) { if (e.touches.length < 2 && G.pinching) { was = 0; HD.wait(250).then(function () { G.pinching = false; }); } return; }
        e.preventDefault(); var a = HD.point(e.touches[0]), b = HD.point(e.touches[1]), d = Math.hypot(a[0] - b[0], a[1] - b[1]); G.pinching = true; G.vx = 0; if (was && d > 20) G.zoomBy(d / was, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); was = d; };
      var off = function () { el.removeEventListener('wheel', wheel); ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(function (n) { el.removeEventListener(n, fingers); }); };
      el.addEventListener('wheel', wheel, { passive: false }); ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(function (n) { el.addEventListener(n, fingers, { passive: false }); });
      if (pad) pad.idle = function () { pad.x = G.x - G.r; pad.y = G.y - G.r; pad.w = pad.h = 2 * G.r; if (G.big() > 1.4) { pad.x = -500; pad.y = -200; pad.w = 2600; pad.h = 1300; } };
    }
    G.setTap = function (fn) { tapCb = fn; };
    HD.every(function (dt) { if (!G.on) return true; if (!G.held && Math.abs(G.vx) > .02) { G.lon += G.vx * dt / 16; G.vx *= Math.pow(.94, dt / 16); if (G.onSpin) G.onSpin(); } });
    return G;
  };
  // Straight along the ball between two places, u from 0 to 1
  HD.between = function (a, b, u) { var p = vec(a[0], a[1]), q = vec(b[0], b[1]), w = Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))) || 1e-6, s = Math.sin(w) || 1e-6, m = Math.sin((1 - u) * w) / s, n = Math.sin(u * w) / s, v = [0, 1, 2].map(function (i) { return p[i] * m + q[i] * n; }); return [Math.atan2(v[1], v[0]) / D, Math.asin(Math.max(-1, Math.min(1, v[2]))) / D]; };
})();
