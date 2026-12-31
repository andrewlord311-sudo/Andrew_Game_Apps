/* Artefact room: how old objects are built in code. Three kinds of shape, to be reused for every door:
     M.lathe(profile)  anything round that a potter or turner could make (pots, jars, cups, bottles, bells)
     M.struck(faces)   flat things with a picture pressed into them (coins, medals, tokens, seals, badges)
     M.solid(sdf)      anything moulded or lumpy (lamps, figurines, tools, keys), made from simple solids melted together
   Pictures in relief (M.relief) and painted surfaces (canvas) sit on top. No image files at all. */
(function () {
  var HD = window.HD, M = HD.make = {};
  var clamp = M.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  M.smooth = function (a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  M.rnd = function (seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  // smooth noise, -1 to 1
  function hash(x, y, z) { var h = (x * 374761393 + y * 668265263 + z * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
  M.noise = function (x, y, z) {
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), fx = x - X, fy = y - Y, fz = z - Z; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
    function l(a, b, t) { return a + (b - a) * t; }
    return l(l(l(hash(X, Y, Z), hash(X + 1, Y, Z), fx), l(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), fx), fy), l(l(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), fx), l(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), fx), fy), fz) * 2 - 1;
  };
  M.canvas = function (w, h, fill, read) { var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d', { willReadFrequently: !!read }); if (fill) { g.fillStyle = fill; g.fillRect(0, 0, w, h); } g.lineCap = g.lineJoin = 'round'; return g; };

  // ---- Roman capital letters, drawn as strokes on a 4 by 6 grid, so they look cut by hand and need no font
  var F = { F: '40 00 06|03 33', H: '00 06|40 46|03 43', K: '00 06|40 03 46', O: '10 30 41 45 36 16 05 01 10', Q: '10 30 41 45 36 16 05 01 10|24 47', U: '00 05 16 36 45 40', W: '00 16 23 36 40', Y: '00 23 40|23 26', Z: '00 40 06 46', J: '30 35 26 16 05', A: '06 20 46|14 34', B: '00 06 36 45 44 33 03|00 30 41 42 33', C: '41 30 10 01 05 16 36 45', D: '00 06 26 45 41 20 00', E: '40 00 06 46|03 33', I: '20 26', L: '00 06 46', M: '06 00 24 40 46', N: '06 00 46 40', P: '06 00 30 41 42 33 03', R: '06 00 30 41 42 33 03|23 46', S: '41 30 10 01 02 13 33 44 45 36 16 05', T: '00 40|20 26', V: '00 26 40', X: '00 46|40 06', G: '41 30 10 01 05 16 36 45 43 23', ' ': '' };
  M.letter = function (g, ch, h, serif) { // drawn centred on 0,0; h is the height in pixels
    var u = h / 6, wide = ch === 'I' ? 2 : ch === 'M' ? 2 : 2;
    (F[ch] || '').split('|').forEach(function (s) {
      var p = s.split(' ').filter(Boolean).map(function (q) { return [(+q[0] - wide) * u * (ch === 'M' ? 1.1 : .9), (+q[1] - 3) * u]; }); if (!p.length) return;
      g.beginPath(); p.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
      if (serif) [p[0], p[p.length - 1]].forEach(function (q) { if (Math.abs(Math.abs(q[1]) - 3 * u) < 1) { g.beginPath(); g.moveTo(q[0] - u * .55, q[1]); g.lineTo(q[0] + u * .55, q[1]); g.stroke(); } });
    });
  };
  M.letterWidth = function (ch, h) { return h / 6 * (ch === 'I' ? 2.4 : ch === ' ' ? 2.6 : ch === 'M' ? 5.6 : 4.9); };

  // ---- relief: a height picture built up shape by shape. Each shape is rounded off from its own edge, like a carving.
  function edt1(f, n, d, v, z) {
    var k = 0, q, s; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (q = 1; q < n; q++) { s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); } k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; }
    k = 0; for (q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]; }
  }
  M.relief = function (W, H) {
    var R = { w: W, h: H, a: new Float32Array(W * H) }, g = M.canvas(W, H, null, true);
    var sc = W / 1000;
    // draw(g) paints the shape (1000 wide design space). o: h height, r rounding in design units, mode 'max' | 'add' | 'cut', base
    R.shape = function (box, o, draw) {
      var x0 = Math.max(0, Math.floor(box[0] * sc) - 2), y0 = Math.max(0, Math.floor(box[1] * sc) - 2), w = Math.min(W - x0, Math.ceil((box[2] - box[0]) * sc) + 4), h = Math.min(H - y0, Math.ceil((box[3] - box[1]) * sc) + 4); if (w < 1 || h < 1) return R;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(x0, y0, w, h); g.setTransform(sc, 0, 0, sc, 0, 0); g.fillStyle = g.strokeStyle = '#000'; g.lineCap = g.lineJoin = 'round'; draw(g); g.setTransform(1, 0, 0, 1, 0, 0);
      var px = g.getImageData(x0, y0, w, h).data, n = Math.max(w, h), f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), D = new Float64Array(w * h), i, j;
      for (i = 0; i < w * h; i++) D[i] = px[i * 4 + 3] > 127 ? 1e12 : 0;
      for (i = 0; i < w; i++) { for (j = 0; j < h; j++) f[j] = D[j * w + i]; edt1(f, h, d, v, z); for (j = 0; j < h; j++) D[j * w + i] = d[j]; }
      for (j = 0; j < h; j++) { for (i = 0; i < w; i++) f[i] = D[j * w + i]; edt1(f, w, d, v, z); for (i = 0; i < w; i++) D[j * w + i] = d[i]; }
      var r = Math.max(1, (o.r || 4) * sc), mode = o.mode || 'max';
      for (j = 0; j < h; j++) for (i = 0; i < w; i++) {
        var al = px[(j * w + i) * 4 + 3] / 255; if (al <= 0) continue;
        var t = Math.min(1, Math.max(.25, Math.sqrt(D[j * w + i]) - (1 - al)) / r), p = Math.sqrt(t * (2 - t)) * Math.min(1, al * 1.4), k = (j + y0) * W + i + x0;
        if (mode === 'max') R.a[k] = Math.max(R.a[k], (o.base || 0) * Math.min(1, al * 1.4) + o.h * p); else R.a[k] += (mode === 'cut' ? -1 : 1) * o.h * p;
      }
      return R;
    };
    R.blur = function (radius, passes) { var rr = Math.max(1, Math.round(radius * sc)), out = R.a; for (var p = 0; p < (passes || 1); p++) out = M.blur(out, W, H, rr); R.a = out; return R; };
    R.get = function (u, v) { var x = clamp(u * W - .5, 0, W - 1.001), y = clamp(v * H - .5, 0, H - 1.001), i = x | 0, j = y | 0, fx = x - i, fy = y - j, a = R.a, k = j * W + i; return (a[k] * (1 - fx) + a[k + 1] * fx) * (1 - fy) + (a[k + W] * (1 - fx) + a[k + W + 1] * fx) * fy; };
    return R;
  };
  M.blur = function (a, W, H, r) {
    var t = new Float32Array(W * H), o = new Float32Array(W * H), x, y, s, n = 2 * r + 1;
    for (y = 0; y < H; y++) { s = 0; for (x = -r; x <= r; x++) s += a[y * W + clamp(x, 0, W - 1)]; for (x = 0; x < W; x++) { t[y * W + x] = s / n; s += a[y * W + Math.min(W - 1, x + r + 1)] - a[y * W + Math.max(0, x - r)]; } }
    for (x = 0; x < W; x++) { s = 0; for (y = -r; y <= r; y++) s += t[clamp(y, 0, H - 1) * W + x]; for (y = 0; y < H; y++) { o[y * W + x] = s / n; s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; } }
    return o;
  };

  // ---- meshes. A mesh is positions, normals, uv and a tint (colour multiplier + how open to the light)
  function mesh(nv, ni) { return { pos: new Float32Array(nv * 3), nor: new Float32Array(nv * 3), uv: new Float32Array(nv * 2), tint: new Float32Array(nv * 4).fill(1), idx: new Uint32Array(ni) }; }
  function gridIndex(idx, at, base, cols, rows, flip) { for (var j = 0; j < rows - 1; j++) for (var i = 0; i < cols - 1; i++) { var a = base + j * cols + i, b = a + 1, c = a + cols, d = c + 1; if (flip) { idx[at++] = a; idx[at++] = c; idx[at++] = b; idx[at++] = b; idx[at++] = c; idx[at++] = d; } else { idx[at++] = a; idx[at++] = b; idx[at++] = c; idx[at++] = b; idx[at++] = d; idx[at++] = c; } } return at; }
  M.normals = function (m) {
    var P = m.pos, N = m.nor, I = m.idx; N.fill(0);
    for (var t = 0; t < I.length; t += 3) { var a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; [a, b, c].forEach(function (k) { N[k] += nx; N[k + 1] += ny; N[k + 2] += nz; }); }
    for (var i = 0; i < N.length; i += 3) { var l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
    return m;
  };
  M.spline = function (pts, n) { // smooth line through the points, then n points evenly spaced along it
    var fine = [], i, k;
    for (i = 0; i < pts.length - 1; i++) { var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (k = 0; k < 16; k++) { var t = k / 16, t2 = t * t, t3 = t2 * t; fine.push([0, 1].map(function (d) { return .5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t3); })); } }
    fine.push(pts[pts.length - 1]);
    var len = [0]; for (i = 1; i < fine.length; i++) len.push(len[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
    var total = len[len.length - 1], out = []; k = 0;
    for (i = 0; i < n; i++) { var s = total * i / (n - 1); while (k < len.length - 2 && len[k + 1] < s) k++; var f = (s - len[k]) / ((len[k + 1] - len[k]) || 1); out.push([Math.max(0, fine[k][0] + (fine[k + 1][0] - fine[k][0]) * f), fine[k][1] + (fine[k + 1][1] - fine[k][1]) * f]); }
    out.length_ = total; return out;
  };
  // profile: [radius, height] from the middle of the bottom, up the outside, over the rim and down the inside.
  // o.shape(theta, v, p) may move p = {r, y}. theta 0 faces the child; v runs 0..1 along the profile
  M.lathe = function (profile, o) {
    var cols = 241, pr = M.spline(profile, o.rows || 260), rows = pr.length, m = mesh(cols * rows, (cols - 1) * (rows - 1) * 6);
    function point(th, v) { var f = clamp(v, 0, 1) * (rows - 1), j = Math.min(rows - 2, f | 0), t = f - j, p = { r: pr[j][0] + (pr[j + 1][0] - pr[j][0]) * t, y: pr[j][1] + (pr[j + 1][1] - pr[j][1]) * t }; if (o.shape && p.r > .001) o.shape(th, v, p); return [p.r * Math.sin(th), p.y, p.r * Math.cos(th)]; }
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) { var k = j * cols + i, u = i / (cols - 1), v = j / (rows - 1), q = point((u - .5) * Math.PI * 2, v); m.pos.set(q, k * 3); m.uv[k * 2] = u; m.uv[k * 2 + 1] = v; }
    gridIndex(m.idx, 0, 0, cols, rows); M.normals(m);
    for (j = 0; j < rows; j++) { var a = j * cols, b = a + cols - 1; for (var d = 0; d < 3; d++) { var avg = m.nor[a * 3 + d] + m.nor[b * 3 + d]; m.nor[a * 3 + d] = m.nor[b * 3 + d] = avg / 2; } }
    for (i = 0; i < cols; i++) { m.nor.set([0, -1, 0], i * 3); m.nor.set([0, 1, 0], ((rows - 1) * cols + i) * 3); }
    m.point = point;
    m.spot = function (th, v) { var a = point(th, v), b = point(th + .01, v), c = point(th, Math.min(1, v + .004)), e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(n[0], n[1], n[2]) || 1; return { at: a, n: [n[0] / l, n[1] / l, n[2] / l] }; };
    m.vAt = function (y, inside) { var j0 = 0; if (inside) for (var j = 1; j < rows; j++) if (pr[j][1] > pr[j0][1]) j0 = j; for (j = j0 + 1; j < rows; j++) if (inside ? pr[j][1] <= y : pr[j][1] >= y && pr[j][0] > .12) return j / (rows - 1); return 1; };
    m.radius = function (v) { return pr[Math.round(clamp(v, 0, 1) * (rows - 1))][0]; }; m.arc = pr.length_;
    if (o.tint) for (var t = 0; t < cols * rows; t++) m.tint.set(o.tint((m.uv[t * 2] - .5) * Math.PI * 2, m.uv[t * 2 + 1], [m.pos[t * 3], m.pos[t * 3 + 1], m.pos[t * 3 + 2]], m), t * 4);
    return m;
  };
  // a struck piece: two faces (+z front, -z back) with relief, and a wobbly edge.
  // o: relief [front, back] height pictures, depth, thick, edge(theta) radius
  M.struck = function (o) {
    var rings = 230, secs = 481, nf = rings * secs, m = mesh(nf * 2 + secs * 2, ((rings - 1) * (secs - 1) * 2 + (secs - 1)) * 6), at = 0;
    function face(side, r, th) { var R = o.edge(th) * r, x = Math.cos(th) * R, y = Math.sin(th) * R, lip = M.smooth(.93, 1, r), u = .5 + side * x * .48, v = .5 - y * .48; return { x: x, y: y, z: side * (o.thick / 2 + o.relief[side > 0 ? 0 : 1].get(u, v) * o.depth - lip * lip * o.thick * .22 + M.noise(x * 3, y * 3, side * 4) * .008), u: (side > 0 ? 0 : .5) + u / 2, v: v }; }
    [1, -1].forEach(function (side, s) {
      for (var j = 0; j < rings; j++) for (var i = 0; i < secs; i++) { var k = s * nf + j * secs + i, q = face(side, j / (rings - 1), i / (secs - 1) * Math.PI * 2); m.pos.set([q.x, q.y, q.z], k * 3); m.uv.set([q.u, q.v], k * 2); }
      at = gridIndex(m.idx, at, s * nf, secs, rings, side < 0);
    });
    for (var i = 0; i < secs; i++) [0, 1].forEach(function (s) { var k = nf * 2 + s * secs + i, from = (s * nf + (rings - 1) * secs + i) * 3; m.pos.set(m.pos.subarray(from, from + 3), k * 3); m.uv.set([.008, .5], k * 2); m.tint.set([.75, .72, .68, 1], k * 4); });
    for (i = 0; i < secs - 1; i++) { var a = nf * 2 + i, b = a + 1, c = a + secs, d = c + 1; m.idx.set([a, c, b, b, c, d], at); at += 6; }
    M.normals(m); m.face = face; return m;
  };
  // melt solids together: sdf(x,y,z) is the distance to the surface (negative inside). box: [x0,y0,z0,x1,y1,z1]
  M.solid = function (sdf, box, cell, shade) { // shade: what throws shadow into the hollows (the whole object)
    var nx = Math.ceil((box[3] - box[0]) / cell) + 1, ny = Math.ceil((box[4] - box[1]) / cell) + 1, nz = Math.ceil((box[5] - box[2]) / cell) + 1, D = new Float32Array(nx * ny * nz).fill(1), B = 6, i, j, k;
    for (k = 0; k < nz; k += B) for (j = 0; j < ny; j += B) for (i = 0; i < nx; i += B) {
      var c = sdf(box[0] + (i + B / 2) * cell, box[1] + (j + B / 2) * cell, box[2] + (k + B / 2) * cell), far = Math.abs(c) > cell * B * 1.3;
      for (var c3 = k; c3 < Math.min(nz, k + B); c3++) for (var c2 = j; c2 < Math.min(ny, j + B); c2++) for (var c1 = i; c1 < Math.min(nx, i + B); c1++) D[(c3 * ny + c2) * nx + c1] = far ? c : sdf(box[0] + c1 * cell, box[1] + c2 * cell, box[2] + c3 * cell);
    }
    var vid = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], off = [1, nx, nx * ny], cube = [0, 1, nx, nx + 1, nx * ny, nx * ny + 1, nx * ny + nx, nx * ny + nx + 1], edges = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 1, 3, 4, 6, 5, 7, 0, 4, 1, 5, 2, 6, 3, 7];
    for (k = 0; k < nz - 1; k++) for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      var p = (k * ny + j) * nx + i, mask = 0; for (var q = 0; q < 8; q++) if (D[p + cube[q]] < 0) mask |= 1 << q; if (!mask || mask === 255) continue;
      var sx = 0, sy = 0, sz = 0, n = 0;
      for (var e = 0; e < 24; e += 2) { var a = edges[e], b = edges[e + 1], da = D[p + cube[a]], db = D[p + cube[b]]; if ((da < 0) === (db < 0)) continue; var t = da / (da - db); sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
      vid[p] = P.length / 3; P.push(box[0] + (i + sx / n) * cell, box[1] + (j + sy / n) * cell, box[2] + (k + sz / n) * cell);
    }
    for (k = 1; k < nz - 1; k++) for (j = 1; j < ny - 1; j++) for (i = 1; i < nx - 1; i++) {
      var p0 = (k * ny + j) * nx + i, in0 = D[p0] < 0;
      for (var ax = 0; ax < 3; ax++) { if (in0 === (D[p0 + off[ax]] < 0)) continue; var o1 = off[(ax + 1) % 3], o2 = off[(ax + 2) % 3], v0 = vid[p0 - o1 - o2], v1 = vid[p0 - o2], v2 = vid[p0], v3 = vid[p0 - o1]; if (v0 < 0 || v1 < 0 || v2 < 0 || v3 < 0) continue; if (in0) I.push(v0, v1, v2, v0, v2, v3); else I.push(v0, v2, v1, v0, v3, v2); }
    }
    var m = mesh(P.length / 3, 0); m.pos.set(P); m.idx = new Uint32Array(I);
    for (i = 0; i < P.length; i += 3) {
      var x = P[i], y = P[i + 1], z = P[i + 2], h = cell * .6, gx = sdf(x + h, y, z) - sdf(x - h, y, z), gy = sdf(x, y + h, z) - sdf(x, y - h, z), gz = sdf(x, y, z + h) - sdf(x, y, z - h), l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; m.nor.set([gx, gy, gz], i);
      var ao = 0; [.05, .12, .24].forEach(function (s, w) { ao += clamp((s - (shade || sdf)(x + gx * s, y + gy * s, z + gz * s)) / s, 0, 1) * [.45, .35, .2][w]; }); m.tint[i / 3 * 4 + 3] = 1 - ao * .85;
    }
    m.sdf = sdf; return m;
  };
})();
