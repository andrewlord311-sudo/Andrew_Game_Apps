/* Globe puzzle: curved pieces of land are dragged (or tapped) back onto the ball. Three levels: 3 pieces, then 5, then all 7.
   A piece is the continent exactly as the globe draws it when its gap faces us, so it fits like a jigsaw.
   A switch stops the ball turning by itself, for children who want to find the gap on their own. */
(function () {
  var HD = window.HD, D = Math.PI / 180, SNAP = 28;
  // at: the middle of the land (where its name goes, and where a drop counts from). view: how the globe turns to show the gap.
  var P7 = {
    af: { at: [20, 3], view: [18, 3] }, sa: { at: [-60, -15], view: [-60, -16] }, oc: { at: [137, -25], view: [145, -22] },
    na: { at: [-100, 45], view: [-98, 45] }, eu: { at: [18, 52], view: [16, 52] }, as: { at: [90, 45], view: [92, 36] }, an: { at: [0, -85], view: [0, -66] }
  };
  var LEVELS = [['af', 'sa', 'oc'], ['af', 'na', 'sa', 'eu', 'oc'], ['na', 'eu', 'as', 'af', 'sa', 'oc', 'an']];
  function far(a, b) { return Math.acos(Math.max(-1, Math.min(1, Math.sin(a[1] * D) * Math.sin(b[1] * D) + Math.cos(a[1] * D) * Math.cos(b[1] * D) * Math.cos((a[0] - b[0]) * D)))) / D; }
  function onLand(k, p) { return (k === 'an' && p[1] < -74) || window.MAP.land[k].some(function (r) { return HD.inRing(r, p[0], p[1]); }); }
  // the place under a point of the screen, for a ball at G that is turned to (lon, lat)
  function under(G, x, y, lon, lat) {
    var u = (x - G.x) / G.r, v = (G.y - y) / G.r, q = u * u + v * v; if (q > 1) return null; var w = Math.sqrt(1 - q), sb = Math.sin(lat * D), cb = Math.cos(lat * D);
    return [((lon + Math.atan2(u, w * cb - v * sb) / D + 540) % 360 + 360) % 360 - 180, Math.asin(Math.max(-1, Math.min(1, v * cb + w * sb))) / D];
  }
  function shape(k) {
    var rings = HD.outline(k, P7[k].view[0], P7[k].view[1]), b = [9, 9, -9, -9], d = new Path2D();
    rings.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
    var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, w = (b[2] - b[0]) / 2, h = (b[3] - b[1]) / 2;
    rings.forEach(function (r) { r.forEach(function (p, i) { i ? d.lineTo(p[0] - cx, p[1] - cy) : d.moveTo(p[0] - cx, p[1] - cy); }); d.closePath(); });
    return { d: d, cx: cx, cy: cy, w: w, h: h };
  }
  // The loose piece: drawn with a ball of radius a.sx, a paper peel with a light side and a dark side so it looks bent.
  function peel(k, s) {
    var col = HD.LAND[k].c, ice = k === 'an';
    return function (g) {
      var u = 1 / (this.sx || 1);
      g.lineJoin = g.lineCap = 'round';
      g.save(); g.shadowColor = 'rgba(16,32,80,.45)'; g.shadowBlur = 16; g.shadowOffsetY = 12; g.strokeStyle = '#fffdf7'; g.lineWidth = 11 * u; g.stroke(s.d); g.restore();
      g.strokeStyle = ice ? '#6aa9d0' : col; g.lineWidth = 4 * u; g.stroke(s.d); g.fillStyle = col; g.fill(s.d);
      var r = Math.max(s.w, s.h), sh = g.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.25); sh.addColorStop(0, 'rgba(255,255,255,.4)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(20,24,80,.4)'); g.fillStyle = sh; g.fill(s.d);
    };
  }
  function tag(n) { return HD.art('jig-' + n, [-190, -34, 190, 36], function () { TX(n, 0, 12, { size: 34, edge: '#fffdf7', still: 1 }); }); }

  // Where everything goes: beside the ball on a wide screen, under it on a tall one.
  function plan(n) {
    var V = HD.view, cap = document.querySelector('.hd-cap'), tall = V.w < V.h, slots = [], i;
    if (!tall) {
      var cols = n > 3 ? 2 : 1, rows = Math.ceil(n / cols);
      for (i = 0; i < n; i++) slots.push(cols === 1 ? [1330, 210 + i * 245] : [1180 + (i % 2) * 260 + (i === n - 1 && n % 2 ? 130 : 0), 175 + Math.floor(i / 2) * (rows > 3 ? 205 : 245)]);
      return { x: 640, y: 450, r: 385, slots: slots, w: cols === 1 ? 300 : 220, h: rows > 3 ? 170 : 205, friends: true };
    }
    var top = -V.y / V.s, room = (V.h - (cap ? cap.offsetHeight : 90)) / V.s, head = 100 / V.s, per = n > 3 ? Math.ceil(n / 2) : n, lines = Math.ceil(n / per), each = 400;
    var r = Math.max(260, Math.min(630, (room - head - lines * each - 40) / 2)), y0 = top + head + Math.max(0, (room - head - 2 * r - 40 - lines * each) / 2);
    for (i = 0; i < n; i++) { var row = Math.floor(i / per), inRow = Math.min(per, n - row * per); slots.push([800 + (i - row * per - (inRow - 1) / 2) * (1500 / per), y0 + 2 * r + 40 + row * each + each / 2]); }
    return { x: 800, y: y0 + r, r: r, slots: slots, w: Math.min(430, 1460 / per), h: 370 };
  }

  // The switch: does the ball turn by itself to show the gap? Remembered on this device.
  function turnSwitch(flip) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'hw-help';
    function face() { var on = !HD.store.get().still; b.setAttribute('aria-pressed', on); b.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M32 14a13 13 0 1 0 1 10M33 5v10H23" fill="none" stroke="#2b2250" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Turns for you: <b>' + (on ? 'on' : 'off') + '</b></span>'; }
    b.onclick = function () { HD.store.set(function (d) { d.still = !d.still; }); face(); HD.sound('pop'); HD.poke(); flip(!HD.store.get().still); };
    document.querySelectorAll('.hw-help').forEach(function (e) { e.remove(); }); face(); document.body.append(b); return b;
  }

  function level(li) {
    return async function (ctx) {
      var ids = LEVELS[li], s = ctx.scene({ sky: '#bfe6f5', clouds: 5 }), P = plan(ids.length);
      var G = HD.globe({ x: P.x, y: P.y, r: P.r, lon: -20, lat: 10, scenery: false, follow: true, label: 'The world. Drag or use the arrow keys to spin it.' });
      G.bare = true; G.gap = {}; ids.forEach(function (k) { G.gap[k] = 1; });
      var mel = HD.mel({ x: 150, y: 850, sc: .9 }), placed = {}, turning = 0;
      var helps = function () { return !HD.store.get().still; };
      function face(k, ms) { turning = HD.now() + ms; G.go(P7[k].view[0], P7[k].view[1], ms); }
      var items = ids.map(function (k) { var sh = shape(k), a = HD.add({ x: 0, y: 0, z: 20, id: k, sx: 1, tapBox: [-sh.w, -sh.h, sh.w, sh.h], ringR: 1 }); a.shape = sh; a.paint = peel(k, sh); return a; });
      var spots = ids.map(function (k) { return HD.add({ x: 0, y: 0, w: 0, h: 0, z: 2, id: k }); });
      function home(a) { return a.shape.cx * G.r + G.x; } function homeY(a) { return a.shape.cy * G.r + G.y; } // where its gap is, once turned to face us
      function small(a, i) { return Math.min(P.w / (2 * a.shape.w), P.h / (2 * a.shape.h), G.r * .95); }
      var size = '';
      function layout() {
        P = plan(ids.length); G.x = P.x; G.y = P.y; G.r = P.r; mel.alpha = P.friends ? 1 : 0;
        items.forEach(function (a, i) { if (placed[a.id]) return; a.home = [P.slots[i][0], P.slots[i][1]]; if (!a.held) { a.x = a.home[0]; a.y = a.home[1]; a.sx = a.sy = small(a, i); } });
      }
      items.forEach(function (a, i) { a.x = P.slots[i][0]; a.y = P.slots[i][1]; a.sx = a.sy = small(a, i); });
      var picked = null;
      HD.every(function (dt) {
        if (!G.on) return true; var now = HD.view.w + 'x' + HD.view.h; if (size !== now) { size = now; layout(); }
        items.forEach(function (a, i) {
          if (placed[a.id]) return;
          var w = a.held ? G.r : small(a, i) * (picked === a ? 1.15 : 1); a.sx += (w - a.sx) * Math.min(1, dt / 90); a.sy = a.sx;
        });
        G.lock = items.some(function (a) { return a.held; });
        spots.forEach(function (t, i) { t.x = home(items[i]); t.y = homeY(items[i]); });
      });
      // A drop counts if the piece is near its gap, or the finger is on the right bit of the ball. Generous on purpose.
      function find(a, finger) {
        var k = a.id, t = spots[ids.indexOf(k)], c = P7[k], v = HD.now() < turning ? c.view : [G.lon, G.lat];
        // where the gap is on the screen: where it will be once turned, or where it is now if the ball is staying still
        var m = G.at(c.at[0], c.at[1]), gx = helps() ? home(a) : m.x, gy = helps() ? homeY(a) : m.y;
        if (Math.hypot(a.x - a.home[0], a.y - a.home[1]) > 40 && (helps() || m.z > .3) && Math.hypot(a.x - gx, a.y - gy) < G.r * Math.sin(SNAP * D)) return t;
        var p = finger && under(G, finger[0], finger[1], v[0], v[1]); return p && (far(p, c.at) < SNAP || onLand(k, p)) ? t : null;
      }
      var o = {
        items: items, targets: spots, once: true, ring: false, accept: function (a, b) { return a.id === b.id; }, find: find,
        labels: ids.map(function (k) { return 'The piece: ' + HD.LAND[k].n; }), targetLabels: ids.map(function (k) { return 'The gap for ' + HD.LAND[k].n; }),
        at: function (a) { return [home(a), homeY(a)]; },
        onPick: function (a) {
          picked = a; G.want = a ? a.id : null; if (!a) return;
          if (helps()) face(a.id, 600);
        },
        onDrop: async function (a, t, left) {
          var k = a.id, c = P7[k]; placed[k] = 1; a.z = 25; picked = null; G.want = k;
          face(k, 350); await HD.move(a, { x: home(a), y: homeY(a), sx: G.r, sy: G.r }, 350, 'out');
          delete G.gap[k]; G.want = null; G.lit = k; HD.remove(a); HD.sound('clunk'); HD.note(ids.length - left, .35);
          HD.puff('star', home(a), homeY(a), { n: 10, up: 190, spread: 160, push: 260, fall: 260, life: 1000, z: 90 });
          var name = G.pin({ art: tag(HD.LAND[k].n), lon: c.at[0], lat: c.at[1], z: 30, s: 1.15 }); HD.pop(name); mel.cheer(); ctx.say(k);
          HD.wait(900).then(function () { if (G.lit === k) G.lit = null; });
          await HD.wait(left ? 250 : 1900);
        },
        onMiss: function () { G.want = null; ctx.say('no'); }
      };
      ctx.say('go' + li); var done = HD.drag(o);
      o.api.targets.forEach(function (h) { h.b.style.pointerEvents = 'none'; }); // a finger on the ball spins it or taps it; these are for the keyboard
      // With the turning off, the helping hand first shows how to spin until the gap can be seen.
      HD.hint(function () {
        var a = items.filter(function (q) { return !placed[q.id]; })[0]; if (!a || a.held) return null; if (helps()) return { drag: a, to: spots[ids.indexOf(a.id)] };
        var m = G.at(P7[a.id].at[0], P7[a.id].at[1]); if (m.z > .5) return { drag: a, to: [m.x, m.y] };
        var d = ((P7[a.id].at[0] - G.lon + 540) % 360 + 360) % 360 - 180, up = Math.abs(d) < 50 ? (P7[a.id].at[1] > G.lat ? 1 : -1) : 0, side = up ? 0 : d > 0 ? -1 : 1;
        return { path: [[G.x - side * G.r * .5, G.y - up * G.r * .4], [G.x + side * G.r * .5, G.y + up * G.r * .4]] };
      });
      var help = turnSwitch(function (on) { if (on && picked) face(picked.id, 600); ctx.say(on ? 'turnon' : 'turnoff'); });
      G.setTap(function (lon, lat) { var a = o.api.selected(); if (!a) return; var q = G.at(lon, lat); o.api.put([q.x, q.y]); });
      await done;
      help.remove();
      G.want = null; HD.cheer(); s.cheer(); mel.cheer(); await G.go(G.lon, 14, 900); // stand the world up again, then let it turn
      var spin = true; HD.every(function (dt) { if (!G.on) return true; if (G.held) spin = false; if (spin) G.lon += dt * .014; });
      await ctx.say(li === 2 ? 'whole' : 'well' + li); await ctx.next();
    };
  }
  var icon = HD.art('ic-jigsaw', [-100, -100, 100, 100], function () {
    P(ell(-12, 8, 68), { f: C.sea }); P(blob([[-56, -20], [-26, -44], [-8, -24], [-24, 0], [-48, 10]]), { f: C.lime, flat: 1 }); P(blob([[-6, 2], [28, -6], [30, 22], [8, 52], [-4, 30]]), { f: '#2a6c9f', flat: 1 });
    turn(14, 46, -44, function () { P(blob([[30, -66], [64, -74], [72, -40], [54, -8], [38, -30], [26, -46]]), { f: '#f2a03d', lift: 10 }); });
  });
  HD.game({ id: 'jigsaw', name: 'Globe puzzle', icon: icon, steps: [level(0), level(1), level(2)], L: {
    go0: 'Put the land back on the world. Drag each piece to its gap.', go1: 'Now five pieces. Drag each one to its gap.', go2: 'All seven! Can you build the whole world?',
    no: 'Not quite. Look for the flashing gap.', turnon: 'The world will turn to show you the gap.', turnoff: 'Now you spin the world yourself to find the gap.',
    af: 'Africa!', sa: 'South America!', oc: 'Oceania! Australia is here.', na: 'North America!', eu: 'Europe!', as: 'Asia, the biggest one!', an: 'Antarctica, at the bottom of the world!',
    well0: 'Well done! Press the arrow for more pieces.', well1: 'Brilliant! Press the arrow to build the whole world.', whole: 'You put the whole world together!' } });
})();
