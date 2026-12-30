/* Artefact room: the shelf, and one object held up close. Data comes in HD.shelf (see places/roman-town/artefacts/objects.js):
   {door, back, title, note, objects:[{id, name, say, yaw, pitch, make() -> {parts, radius, middle, sdf, spots:[{at, n, q, a}]}}]}
   One finger turns and tips, two fingers make it bigger and slide it, a tap on a ring asks a question. */
(function () {
  var HD = window.HD, S = HD.shelf, M = HD.make, FOV = .42, KEY = 'history.artefacts';
  var $ = function (tag, cls, html, into) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (into) into.appendChild(e); return e; };
  var icon = function (d) { return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var found = {}; try { found = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function keep(id, n) { (found[id] = found[id] || [])[n] = 1; try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) {} }
  function count(id) { return (found[id] || []).filter(Boolean).length; }

  // the device's own British voice reads the words; nothing is downloaded
  var voice = null;
  function pick() { try { var v = speechSynthesis.getVoices().filter(function (k) { return /^en[-_]GB/i.test(k.lang); }), good = ['Serena', 'Kate', 'Stephanie', 'Martha', 'Google UK English Female', 'Daniel']; voice = good.map(function (n) { return v.filter(function (k) { return k.name.indexOf(n) >= 0; })[0]; }).filter(Boolean)[0] || v[0] || null; } catch (e) {} }
  if (window.speechSynthesis) { pick(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', pick); }
  var player = null;
  function hush() { try { speechSynthesis.cancel(); } catch (e) {} if (player) { player.pause(); player = null; } }
  // id: a line in S.lines. A recording is used if there is one, otherwise the device reads it.
  function read(id) {
    hush(); if (HD.muted()) return; var text = (S.spoken || {})[id] || S.lines[id];
    if (S.clips.indexOf(id) >= 0) { player = new Audio('voice/' + id + '.mp3'); player.play().catch(function () {}); return; }
    if (!window.speechSynthesis) return; try { var u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.lang = 'en-GB'; u.rate = .92; speechSynthesis.speak(u); } catch (e) {}
  }

  var main = $('main', 'ar', undefined, document.body);
  var top = $('nav', 'ar-top', undefined, main); top.setAttribute('aria-label', 'Controls');
  var back = $('a', 'hd-round', icon('M24 8L12 20l12 12'), top), mute = $('button', 'hd-round', undefined, top); mute.type = 'button';
  function showMute() { mute.setAttribute('aria-label', HD.muted() ? 'Sound on' : 'Sound off'); mute.innerHTML = icon(HD.muted() ? 'M6 15v10h7l9 8V7l-9 8zM28 15l8 10M36 15l-8 10' : 'M6 15v10h7l9 8V7l-9 8zM28 14q5 6 0 12'); }
  mute.onclick = function () { HD.mute(!HD.muted()); showMute(); if (HD.muted()) hush(); }; showMute();

  // ---- the shelf
  var shelf = $('section', 'ar-shelf', undefined, main); $('h1', '', S.title, shelf);
  var row = $('ul', 'ar-row', undefined, shelf); $('p', 'ar-note', S.note, shelf);
  var cards = S.objects.map(function (o) {
    var li = $('li', '', undefined, row), b = $('button', 'ar-item', '<span class="ar-pic"><span class="ar-wait">…</span></span><span class="ar-plank"></span><span class="ar-name">' + o.name + '</span><span class="ar-stars" aria-hidden="true"></span>', li); b.type = 'button'; b.disabled = true;
    b.onclick = function () { HD.sound('pop'); location.hash = o.id; };
    return b;
  });
  function stars() { S.objects.forEach(function (o, i) { if (!o.made) return; var s = ''; for (var n = 0; n < o.made.spots.length; n++) s += '<i' + (found[o.id] && found[o.id][n] ? ' class="got"' : '') + '></i>'; cards[i].querySelector('.ar-stars').innerHTML = s; cards[i].setAttribute('aria-label', o.name + '. ' + count(o.id) + ' of ' + o.made.spots.length + ' clues found'); }); }

  // ---- close up
  var view = $('section', 'ar-view', undefined, main); view.hidden = true;
  var canvas = $('canvas', '', undefined, view); canvas.tabIndex = 0;
  var spotBox = $('div', 'ar-spots', undefined, view), title = $('h2', 'ar-title', '', view);
  var zoomBox = $('div', 'ar-zoom', undefined, view), zin = $('button', 'hd-round', icon('M20 8v24M8 20h24'), zoomBox), zout = $('button', 'hd-round', icon('M8 20h24'), zoomBox);
  zin.type = zout.type = 'button'; zin.setAttribute('aria-label', 'Bigger'); zout.setAttribute('aria-label', 'Smaller');
  var hint = $('p', 'ar-hint', 'Drag to turn it. Pinch to look closer. Tap a ring!', view);
  var card = $('div', 'ar-card', '<p class="ar-q"></p><p class="ar-a" aria-live="polite"></p><div class="ar-btns"><button type="button" class="ar-say"></button><button type="button" class="ar-tell">Find out!</button><button type="button" class="ar-ok">Keep looking</button></div>', view); card.hidden = true;
  var q = card.querySelector('.ar-q'), a = card.querySelector('.ar-a'), tell = card.querySelector('.ar-tell'), say = card.querySelector('.ar-say'), ok = card.querySelector('.ar-ok');
  say.innerHTML = icon('M6 15v10h7l9 8V7l-9 8zM28 14q5 6 0 12'); say.setAttribute('aria-label', 'Read it to me');

  var G = HD.gl(canvas);
  if (!G) { $('p', 'ar-note', 'Sorry, this device cannot draw these objects. Please try a newer iPad, phone or computer.', shelf); back.href = S.back; row.hidden = true; return; }

  var cur = null, st = { yaw: 0, pitch: 0, zoom: 1, px: 0, py: 0, vy: 0, vp: 0, shift: 0 }, glide = null, dirty = true, open = -1, spotEls = [];
  function rot(yaw, pitch) { var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch); return [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]; } // tip (Rx) after turn (Ry), column order
  function turn(R, v) { return [R[0] * v[0] + R[3] * v[1] + R[6] * v[2], R[1] * v[0] + R[4] * v[1] + R[7] * v[2], R[2] * v[0] + R[5] * v[1] + R[8] * v[2]]; }
  function unturn(R, v) { return [R[0] * v[0] + R[1] * v[1] + R[2] * v[2], R[3] * v[0] + R[4] * v[1] + R[5] * v[2], R[6] * v[0] + R[7] * v[1] + R[8] * v[2]]; }
  function short() { return view.clientHeight && view.clientHeight < 480; } // a phone on its side: the card sits on the right
  function camera(o, w, h, zoom) {
    var asp = w / h, t = Math.tan(FOV / 2), room = card.hidden || !cur ? 0 : st.shift;
    var dist = o.made.radius / Math.sin(Math.atan(t * Math.min(1, asp) * (asp < 1 ? .98 : .82)));
    return { dist: dist, zoom: zoom, fov: FOV, shiftX: short() ? -room : 0, shiftY: short() ? 0 : room };
  }
  function fit() { var r = Math.min(2, window.devicePixelRatio || 1), w = Math.round(view.clientWidth * r), h = Math.round(view.clientHeight * r); if (w && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; dirty = true; } }
  var last = null;
  function draw() {
    var o = cur, w = view.clientWidth, h = view.clientHeight, R = rot(st.yaw, st.pitch), c = camera(o, w, h, st.zoom), mid = o.made.middle || [0, 0, 0];
    c.rot = R; c.shiftX += st.px; c.shiftY += st.py;
    // turn about the middle of the object
    if (!o.centred) { o.made.parts.forEach(function (p) { var P = p.mesh.pos; for (var i = 0; i < P.length; i += 3) { P[i] -= mid[0]; P[i + 1] -= mid[1]; P[i + 2] -= mid[2]; } }); o.centred = true; }
    G.show({ parts: o.made.parts }, c); last = { R: R, c: c, w: w, h: h };
    var f = c.zoom / Math.tan(FOV / 2);
    o.made.spots.forEach(function (s, i) {
      var el = spotEls[i], at = [s.at[0] - mid[0], s.at[1] - mid[1], s.at[2] - mid[2]], v = turn(R, at), n = turn(R, s.n), nl = Math.hypot(n[0], n[1], n[2]); v[2] -= c.dist;
      var vl = Math.hypot(v[0], v[1], v[2]), facing = -(n[0] * v[0] + n[1] * v[1] + n[2] * v[2]) / (nl * vl);
      var x = (f / (w / h) * v[0] / -v[2] + c.shiftX) * w / 2 + w / 2, y = h / 2 - (f * v[1] / -v[2] + c.shiftY) * h / 2, seen = facing > .3 && x > 8 && x < w - 8 && y > 8 && y < h - 8;
      if (seen && o.made.sdf) { // is the handle (or anything else) in the way?
        var eye = unturn(R, [0, 0, c.dist]), d = [eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]], dl = Math.hypot(d[0], d[1], d[2]);
        for (var t = .14; t < 3 && seen; ) { var dd = o.made.sdf(at[0] + mid[0] + d[0] / dl * t, at[1] + mid[1] + d[1] / dl * t, at[2] + mid[2] + d[2] / dl * t); if (dd < -.012) seen = false; t += Math.max(.035, dd * .8); }
      }
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; el.classList.toggle('away', !seen); el.disabled = !seen; el.classList.toggle('on', i === open);
    });
  }
  function frame(t) {
    requestAnimationFrame(frame); if (!cur || view.hidden) return; fit();
    if (glide) { var u = Math.min(1, (t - glide.t0) / 650), e = u < .5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 2) / 2; ['yaw', 'pitch', 'zoom', 'px', 'py'].forEach(function (k) { st[k] = glide.a[k] + (glide.b[k] - glide.a[k]) * e; }); dirty = true; if (u >= 1) glide = null; }
    else if (!pointers.size && Math.abs(st.vy) + Math.abs(st.vp) > .0004) { st.yaw += st.vy; st.pitch = M.clamp(st.pitch + st.vp, -1.55, 1.55); st.vy *= .92; st.vp *= .92; dirty = true; }
    var want = card.hidden ? 0 : short() ? Math.min(.5, card.offsetWidth / view.clientWidth) : Math.min(.5, (card.offsetHeight + 10) / view.clientHeight); if (Math.abs(want - st.shift) > .002) { st.shift += (want - st.shift) * .18; dirty = true; }
    if (dirty) { dirty = false; draw(); }
  }
  function go(to) { st.vy = st.vp = 0; glide = { t0: performance.now(), a: { yaw: st.yaw, pitch: st.pitch, zoom: st.zoom, px: st.px, py: st.py }, b: Object.assign({ yaw: st.yaw, pitch: st.pitch, zoom: st.zoom, px: st.px, py: st.py }, to) }; }
  function zoomBy(k, x, y) { // x, y: the point to keep still, in picture units -1..1
    var z = M.clamp(st.zoom * k, .8, 5), r = z / st.zoom; x = x || 0; y = y || 0; st.px = x - (x - st.px) * r; st.py = y - (y - st.py) * r; st.zoom = z; limit(); dirty = true;
  }
  function limit() { var lim = Math.max(0, st.zoom - 1); st.px = M.clamp(st.px, -lim, lim); st.py = M.clamp(st.py, -lim, lim); }

  // ---- fingers, mouse and keys
  var pointers = new Map(), moved = 0;
  function touched() { glide = null; hint.classList.add('gone'); }
  // a finger may land on a ring and then drag: that still turns the object, and only a tap asks the question
  view.addEventListener('pointerdown', function (e) { var ring = e.target.closest('.ar-spot'); if (e.target !== canvas && !ring) return; if (!ring) { e.preventDefault(); canvas.setPointerCapture(e.pointerId); } pointers.set(e.pointerId, [e.clientX, e.clientY]); st.vy = st.vp = 0; if (pointers.size === 1) moved = 0; if (!ring) touched(); });
  view.addEventListener('pointermove', function (e) {
    var p = pointers.get(e.pointerId); if (!p) return; if (!canvas.hasPointerCapture(e.pointerId)) { if (Math.hypot(e.clientX - p[0], e.clientY - p[1]) < 8) return; canvas.setPointerCapture(e.pointerId); touched(); } var dx = e.clientX - p[0], dy = e.clientY - p[1], w = view.clientWidth, h = view.clientHeight;
    if (pointers.size === 1) { var k = 5.2 / Math.max(320, Math.min(w, h)) / Math.sqrt(st.zoom); moved += Math.abs(dx) + Math.abs(dy); st.yaw += dx * k; st.pitch = M.clamp(st.pitch + dy * k, -1.55, 1.55); st.vy = dx * k * .6; st.vp = dy * k * .6; }
    else {
      var other; pointers.forEach(function (v, id) { if (id !== e.pointerId && !other) other = v; });
      var d0 = Math.hypot(p[0] - other[0], p[1] - other[1]), d1 = Math.hypot(e.clientX - other[0], e.clientY - other[1]), r = canvas.getBoundingClientRect();
      st.px += dx / w; st.py -= dy / h; if (d0 > 10) zoomBy(d1 / d0, ((e.clientX + other[0]) / 2 - r.left) / w * 2 - 1, 1 - ((e.clientY + other[1]) / 2 - r.top) / h * 2); else limit();
    }
    pointers.set(e.pointerId, [e.clientX, e.clientY]); dirty = true;
  });
  var tapped = 0;
  function up(e) { if (!pointers.delete(e.pointerId)) return; if (pointers.size) { st.vy = st.vp = 0; return; } if (moved < 8 && e.type === 'pointerup' && e.target === canvas) { if (Date.now() - tapped < 350) go({ zoom: st.zoom > 1.4 ? 1 : 2.4, px: 0, py: 0 }); tapped = Date.now(); st.vy = st.vp = 0; } }
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  view.addEventListener('wheel', function (e) { e.preventDefault(); touched(); var r = canvas.getBoundingClientRect(); zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0018)), (e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); }, { passive: false });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  window.addEventListener('keydown', function (e) {
    if (!cur) return; var k = e.key;
    if (k === 'Escape') { if (!card.hidden) shut(); else location.hash = ''; return; }
    var t = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[k];
    if (t) { e.preventDefault(); touched(); st.yaw += t[0]; st.pitch = M.clamp(st.pitch + t[1], -1.55, 1.55); dirty = true; }
    if (k === '+' || k === '=') zoomBy(1.3); if (k === '-') zoomBy(1 / 1.3);
  });
  zin.onclick = function () { touched(); go({ zoom: Math.min(5, st.zoom * 1.6) }); };
  zout.onclick = function () { touched(); var z = Math.max(1, st.zoom / 1.6); go({ zoom: z, px: z === 1 ? 0 : st.px / 1.6, py: z === 1 ? 0 : st.py / 1.6 }); };

  // ---- questions
  function ask(i) {
    var s = cur.made.spots[i]; open = i; touched(); HD.sound('pop');
    // turn the object so the spot comes round to face the child
    var n = s.n, l = Math.hypot(n[0], n[1], n[2]), yaw = Math.hypot(n[0], n[2]) / l > .25 ? -Math.atan2(n[0], n[2]) : st.yaw, pitch = M.clamp(Math.asin(n[1] / l) * .85, -1.2, 1.15);
    while (yaw - st.yaw > Math.PI) yaw -= Math.PI * 2; while (st.yaw - yaw > Math.PI) yaw += Math.PI * 2;
    go({ yaw: yaw + .08, pitch: pitch + .06, zoom: 1.3, px: 0, py: 0 });
    q.textContent = S.lines[s.q]; a.textContent = ''; a.hidden = true; tell.hidden = false; ok.hidden = true; card.hidden = false; dirty = true; read(s.q); tell.focus({ preventScroll: true });
  }
  tell.onclick = function () {
    var s = cur.made.spots[open]; a.textContent = S.lines[s.a]; a.hidden = false; tell.hidden = true; ok.hidden = false; HD.sound('ding'); keep(cur.id, open); spotEls[open].classList.add('got'); read(s.a); ok.focus({ preventScroll: true });
    if (count(cur.id) === cur.made.spots.length) { q.textContent = S.lines['all-found']; HD.sound('cheer'); }
  };
  say.onclick = function () { var s = cur.made.spots[open], id = a.hidden ? s.q : s.a; var was = HD.muted(); if (was) { HD.mute(false); showMute(); } read(id); };
  function shut() { card.hidden = true; open = -1; hush(); dirty = true; canvas.focus({ preventScroll: true }); }
  ok.onclick = function () { HD.sound('snap'); shut(); go({ zoom: 1, px: 0, py: 0 }); };

  function route() {
    var o = S.objects.filter(function (k) { return '#' + k.id === location.hash && k.made; })[0]; hush(); card.hidden = true; open = -1; pointers.clear(); cur = o || null; view.hidden = !o; shelf.hidden = !!o;
    back.href = o ? '#' : S.back; back.setAttribute('aria-label', o ? 'Back to the shelf' : 'Back to ' + S.door);
    stars(); if (!o) { S.objects.forEach(function (k, n) { if (k.later) { k.later = false; picture(k, cards[n]); } }); return; }
    title.textContent = o.name; canvas.setAttribute('aria-label', o.name + '. Use the arrow keys to turn it, and plus or minus to look closer.'); hint.classList.remove('gone');
    st = { yaw: o.yaw, pitch: o.pitch, zoom: 1, px: 0, py: 0, vy: 0, vp: 0, shift: 0 }; glide = null; spotBox.textContent = '';
    spotEls = o.made.spots.map(function (s, i) { var b = $('button', 'ar-spot' + (found[o.id] && found[o.id][i] ? ' got' : ''), '<span>?</span>', spotBox); b.type = 'button'; b.setAttribute('aria-label', S.lines[s.q]); b.onclick = function () { ask(i); }; return b; });
    fit(); draw(); read(o.say); canvas.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route); window.addEventListener('resize', function () { dirty = true; }); window.addEventListener('pagehide', hush);
  G.restored = function () { dirty = true; };

  // make the objects one at a time, and take each one's picture for the shelf
  function picture(o, b) {
    canvas.width = canvas.height = 520; var c = camera(o, 1, 1, 1.12); c.rot = rot(o.yaw, o.pitch); var mid = o.made.middle || [0, 0, 0];
    if (!o.centred) { o.made.parts.forEach(function (p) { var P = p.mesh.pos; for (var i = 0; i < P.length; i += 3) { P[i] -= mid[0]; P[i + 1] -= mid[1]; P[i + 2] -= mid[2]; } }); o.centred = true; }
    G.show({ parts: o.made.parts }, c); var img = new Image(); img.alt = ''; img.src = canvas.toDataURL(); var at = b.querySelector('.ar-pic'); at.textContent = ''; at.appendChild(img);
  }
  var i = 0;
  (function next() {
    if (i >= S.objects.length) { HD.ready = true; return; }
    var o = S.objects[i], b = cards[i++];
    setTimeout(function () { var t0 = performance.now(); o.made = o.make(); if (!cur) picture(o, b); else o.later = true; o.ms = Math.round(performance.now() - t0); b.disabled = false; stars(); if (location.hash === '#' + o.id) route(); next(); }, 30);
  })();
  route(); requestAnimationFrame(frame);
  HD.room = { state: function () { return st; }, set: function (v) { Object.assign(st, v); dirty = true; }, ask: ask, spots: function () { return spotEls; } };
})();
