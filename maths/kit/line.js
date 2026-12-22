/* LINE engine: a jetty of planks over the sea. Needs harbour.css, characters.js, props.js.
   l = HARBOUR.line(el, {slots:[spec|null], loose:[spec], reuse, unit, model:[spec], sign:html, fog:{lo,hi}, onChange(), onPick()})
     spec {v: value, mark:'svg' | text, turn:'css transform', label}. null slot = hole. el needs a size.
     Drag or tap a loose plank to fit it, a fitted one to take it out. reuse: loose planks are a supply.
   l.values() holes in order (null = empty)   l.fill(hole, v)  l.empty(hole)  l.holes() l.looseEls()  l.lock(bool)
   l.walk(onStep(i, spec)) -> promise: Twill strides the row    l.fall(hole): foot finds it, waist deep
   l.home(hole, [specs], k) the plank in hole swims off to be specs[k], beside its neighbours
   l.under([html|null]) a chip below each plank    l.wobble(hole)  l.stand(i)  l.destroy()
   fog mode: l.values() -> [number|null]  l.place(n)  l.lift(n, off) -> promise: mist rises, plank slides to n
     off:true shows how far out it was.  l.cover(clear) plank home; mist back unless clear.  l.water (tap target)  l.halfway()
   l.curl(true, total) bends the row (or plank i at spec.at/total) into a circle, top first, clockwise. */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var CSS = '.hl{position:absolute;inset:0;touch-action:none}.hl>*{position:absolute;box-sizing:border-box}' +
    '.hl button{margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;border-radius:12px;pointer-events:auto;font:inherit;color:inherit}' +
    '.hl-face{display:block;position:absolute;inset:0;pointer-events:none}.hl-face>svg{display:block;width:100%;height:100%;overflow:visible}' +
    '.hl-mark{position:absolute;left:14%;width:72%;top:20%;height:51.4%}.hl-mark>svg{display:block;width:100%;height:100%;overflow:visible}' +
    '.hl-plank{z-index:2;transition:left .5s,top .5s}.hl-loose{z-index:4}.hl-loose>.hl-face{animation:hl-bob 2.6s ease-in-out infinite alternate}' +
    '.hl-plank.is-aim{filter:drop-shadow(0 0 7px #fff) drop-shadow(0 0 4px #fff27a)}.hl-plank.is-wobble>.hl-face{animation:hb-wig .45s ease 2}' +
    '.hl-post{z-index:1;pointer-events:none}.hl-beam{z-index:1;height:12px;background:#a9682f;border:3px solid #2b2250;border-radius:6px;pointer-events:none}' +
    '.hl-twill{z-index:5;pointer-events:none;transition:left .32s ease-in-out,top .32s ease-in-out,clip-path .4s,transform .4s}' +
    '.hl-twill.is-step{animation:hl-step .34s ease}' +
    '.hl-chip{z-index:3;display:flex;justify-content:center;pointer-events:none}.hl-chip>*{flex:none}' +
    '.hl-model{z-index:2;pointer-events:none}.hl-sign{z-index:3;left:0;right:0;display:flex;justify-content:center;align-items:center;pointer-events:none}' +
    '.hl-drag{position:fixed!important;z-index:30;pointer-events:none}' +
    '.hl-water{z-index:3}.hl .hl-placed{z-index:4}.hl-mist{z-index:3;pointer-events:none;transition:transform 1.1s ease-in,opacity 1.1s}.hl-mist>svg{width:100%;height:100%}' +
    '.hl.is-lifted>.hl-mist{transform:translateY(-70%);opacity:0}.hl-rule{z-index:2;pointer-events:none;overflow:visible}' +
    '.hl-pin{z-index:4;width:6px;margin-left:-3px;background:#2b2250;border-radius:3px;pointer-events:none;transition:left .9s}' +
    '.hl-spark{z-index:6;width:14px;height:14px;margin:-7px;background:#fff27a;border:2px solid #b46a14;border-radius:3px;pointer-events:none;animation:hl-spark .9s ease-out forwards}' +
    '@keyframes hl-bob{from{transform:translateY(-3px) rotate(-2deg)}to{transform:translateY(4px) rotate(2deg)}}' +
    '@keyframes hl-step{50%{translate:0 -14px}}' +
    '@keyframes hl-spark{from{transform:translate(0,0) rotate(45deg) scale(1.3)}to{transform:translate(var(--x),var(--y)) rotate(225deg) scale(0)}}';

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (tag === 'button') e.type = 'button';
    return e;
  }
  function at(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; if (w != null) e.style.width = w + 'px'; if (h != null) e.style.height = h + 'px'; return e; }
  function face(spec, state) {
    var P = H.props, text = spec && spec.mark == null ? spec.v : null;
    var html = P.plank({ state: state || 'still', text: text });
    if (spec && spec.mark != null) html += '<span class="hl-mark"' + (spec.turn ? ' style="transform:' + spec.turn + '"' : '') + '>' + spec.mark + '</span>';
    return '<span class="hl-face">' + html + '</span>';
  }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  H.line = function (el, o) {
    if (!document.getElementById('hl-css')) { var st = make('style', '', CSS); st.id = 'hl-css'; document.head.append(st); }
    var root = make('div', 'hl');
    el.append(root);
    var fog = o.fog, slots = (o.slots || []).slice(), holeAt = [], placed = [], aim = 0, locked = false, dead = false;
    slots.forEach(function (s, i) { if (!s) holeAt.push(i); });
    var guess = null, lifted = null, dragged = false, drag = null, curled = 0, homeOf = null, chips = null, standing = 0, half = false, marks = false, walking = false;
    var G = {};   // the layout, in px

    function changed() { if (o.onChange) o.onChange(); }
    function add(e) { root.append(e); return e; }
    function free(i) { return !o.reuse && placed.indexOf(o.loose[i]) >= 0; }

    var sign = o.sign ? add(make('div', 'hl-sign', o.sign)) : null;
    var model = (o.model || []).map(function (s) { return add(make('div', 'hl-model', face(s))); });
    var posts = [], beams = [], planks = [], loose = [], twill, mist, rule, water, pin, ends = [];
    if (!fog) {
      slots.forEach(function (s, i) {
        posts.push(add(make('div', 'hl-post', H.props.post())));
        var b = add(make(s ? 'div' : 'button', 'hl-plank'));
        if (s) b.setAttribute('aria-label', s.label || 'plank ' + s.v);
        else b.addEventListener('click', function () { tapHole(holeAt.indexOf(i)); });
        planks.push(b);
      });
    } else {
      posts = [add(make('div', 'hl-post', H.props.post())), add(make('div', 'hl-post', H.props.post()))];
      ends = [fog.lo, fog.hi].map(function (v) { return add(make('div', 'hl-plank', face({ v: v }))); });
      rule = add(make('div', 'hl-rule'));
      water = add(make('button', 'hl-water'));
      water.setAttribute('aria-label', 'The water: tap where the plank goes. Arrow keys move it.');
      mist = add(make('div', 'hl-mist'));
      pin = add(make('div', 'hl-pin'));
      planks = [add(make('button', 'hl-plank hl-placed'))];
      planks[0].addEventListener('click', function () { if (!dragged && !locked && lifted === null) { guess = null; draw(); changed(); } });
      water.addEventListener('click', function (e) {
        if (locked || dragged) return;
        if (e.clientX || e.clientY) place(valueAt(e.clientX));
        else place(guess === null ? Math.round((fog.lo + fog.hi) / 2) : guess);
      });
      water.addEventListener('keydown', function (e) {
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -5, ArrowUp: 5 }[e.key];
        if (!step || locked) return;
        e.preventDefault(); e.stopPropagation();
        place(guess === null ? Math.round((fog.lo + fog.hi) / 2) : guess + step);
      });
    }
    o.loose.forEach(function (s, i) {
      var b = add(make('button', 'hl-plank hl-loose'));
      b.setAttribute('aria-label', s.label || 'loose plank ' + s.v);
      var last = -1e9;   // a double tap fits one plank, not two
      b.addEventListener('click', function (e) { if (!e.isTrusted || e.timeStamp - last > 350) { last = e.timeStamp; tapLoose(i); } });
      b.addEventListener('pointerdown', function (e) { grab(e, i, b); });
      loose.push(b);
    });
    if (fog) planks[0].addEventListener('pointerdown', function (e) { if (lifted === null) grab(e, 0, planks[0]); });
    twill = add(make('div', 'hl-twill', H.who.twill({ pose: 'idle' })));
    H.still(twill, true);
    if (!fog) holeAt.forEach(function (i) { planks[i].addEventListener('pointerdown', function (e) { var h = holeAt.indexOf(i); if (placed[h]) grab(e, o.loose.indexOf(placed[h]), planks[i], h); }); });

    // ---- what the child does ----
    function nextAim() {
      for (var k = 0; k < holeAt.length; k++) { var h = (aim + k) % holeAt.length; if (!placed[h]) return h; }
      return aim;
    }
    function put(h, i) {
      if (!o.reuse) placed.forEach(function (s, k) { if (s === o.loose[i]) placed[k] = null; });
      placed[h] = o.loose[i]; aim = h; aim = nextAim(); homeOf = null;
      draw(); if (o.onPick) o.onPick(o.loose[i]); changed();
    }
    function tapHole(h) {
      if (locked || dragged) return;
      aim = h; if (placed[h]) placed[h] = null;
      draw(); changed();
    }
    function tapLoose(i) {
      if (locked || dragged) return;
      if (fog) return place(guess === null ? Math.round((fog.lo + fog.hi) / 2) : guess);
      if (!holeAt.length || free(i)) return;
      var held = document.activeElement === loose[i];
      put(nextAim(), i);
      if (held && free(i)) loose.some(function (b) { if (!b.disabled) { b.focus({ preventScroll: true }); return true; } });
    }
    function grab(e, i, b, from) {
      dragged = false;
      if (locked || e.button > 0 || (from === undefined && free(i)) || i < 0) return;
      drag = { i: i, b: b, x: e.clientX, y: e.clientY, from: from, ghost: null };
      window.addEventListener('pointermove', moving);
      window.addEventListener('pointerup', dropped);
      window.addEventListener('pointercancel', dropped);
    }
    function moving(e) {
      if (!drag) return;
      if (!drag.ghost) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
        drag.ghost = make('div', 'hl-drag', face(o.loose[drag.i]));
        root.append(drag.ghost); drag.b.style.opacity = .35; dragged = true;
      }
      at(drag.ghost, e.clientX - G.lw / 2, e.clientY - G.lw * .9, G.lw, G.lw * 1.4);
      e.preventDefault();
    }
    function dropped(e) {
      window.removeEventListener('pointermove', moving);
      window.removeEventListener('pointerup', dropped);
      window.removeEventListener('pointercancel', dropped);
      var d = drag; drag = null;
      setTimeout(function () { dragged = false; }, 0);
      if (!d || !d.ghost) return;
      d.ghost.remove(); d.b.style.opacity = '';
      if (locked || dead || e.type === 'pointercancel') return draw();
      var box = root.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
      if (fog) {
        if (y < G.looseY - 10) place(valueAt(e.clientX)); else { guess = null; draw(); changed(); }
        return;
      }
      var best = -1, near = G.pw * 1.1;
      holeAt.forEach(function (i, h) {
        var p = G.spot[i], far = Math.hypot(x - p.x - G.pw / 2, y - G.pw * .2 - p.y - G.pw * .7);
        if (far < near) { near = far; best = h; }
      });
      if (d.from !== undefined) placed[d.from] = best >= 0 ? placed[best] || null : null;
      if (best >= 0) put(best, d.i); else { draw(); changed(); }
    }

    // ---- fog ----
    function xOf(n) { return G.x0 + (n - fog.lo) / (fog.hi - fog.lo) * (G.x1 - G.x0); }
    function valueAt(clientX) {
      var x = clientX - root.getBoundingClientRect().left;
      return Math.round(fog.lo + (x - G.x0) / (G.x1 - G.x0) * (fog.hi - fog.lo));
    }
    function place(n) {
      if (locked || lifted !== null) return;
      guess = Math.max(fog.lo, Math.min(fog.hi, n)); draw(); if (o.onPick) o.onPick(o.loose[0]); changed();
    }
    function ticks() {
      var span = fog.hi - fog.lo, minor = span > 40 ? 5 : 1, label = span > 40 ? 10 : span > 10 ? 5 : 1, s = '', y = 12;
      var W = G.W, size = Math.max(12, Math.min(20, (G.x1 - G.x0) / (span / label) * .5));
      s += '<path d="M' + G.x0 + ' ' + y + 'H' + G.x1 + '" stroke="#2b2250" stroke-width="6" stroke-linecap="round"/>';
      if (lifted !== null || marks) for (var n = fog.lo; n <= fog.hi; n += minor) {
        var big = (n - fog.lo) % label === 0, x = xOf(n);
        s += '<path d="M' + x + ' ' + (y - (big ? 10 : 6)) + 'V' + (y + (big ? 10 : 6)) + '" stroke="#2b2250" stroke-width="' + (big ? 3.5 : 2) + '"/>';
        if (big && n > fog.lo && n < fog.hi) s += '<text x="' + x + '" y="' + (y + 16 + size) + '" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="' + size + '" fill="#2b2250" stroke="#fff" stroke-width="4" paint-order="stroke">' + n + '</text>';
      }
      if (half && lifted === null && !marks) {
        var m = xOf((fog.lo + fog.hi) / 2);
        s += '<path d="M' + m + ' ' + (y - 14) + 'V' + (y + 14) + '" stroke="#2b2250" stroke-width="5"/><text x="' + m + '" y="' + (y + 38) + '" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="22" fill="#2b2250" stroke="#fff" stroke-width="4" paint-order="stroke">' + (fog.lo + fog.hi) / 2 + '</text>';
      }
      if (lifted && lifted.off && lifted.guess !== lifted.to) {
        var a = xOf(lifted.guess), b = xOf(lifted.to), top = y + 46, far = Math.abs(lifted.guess - lifted.to);
        s += '<path d="M' + a + ' ' + (y + 8) + 'V' + top + 'H' + b + 'V' + (y + 8) + '" fill="none" stroke="#f08a24" stroke-width="6" stroke-linejoin="round"/>' +
          '<circle cx="' + (a + b) / 2 + '" cy="' + (top + 6) + '" r="19" fill="#fff8ea" stroke="#f08a24" stroke-width="4"/><text x="' + (a + b) / 2 + '" y="' + (top + 13) + '" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="20" fill="#2b2250">' + far + '</text>';
      }
      return '<svg width="' + W + '" height="90" overflow="visible">' + s + '</svg>';
    }

    // ---- layout ----
    function layout() {
      var W = root.clientWidth, Ht = root.clientHeight;
      if (!W || !Ht) return false;
      G.W = W; G.Ht = Ht;
      var looseN = o.loose.length, n = slots.length, cols = n, unit = o.unit || 1;
      var short = Ht < 380;   // a phone on its side: one row, and room kept for the signs
      if (!fog && n > 5 && (W - 8) / n < (short ? 36 : 70)) {
        cols = Math.ceil(Math.ceil(n / 2) / unit) * unit;
        while (cols > 3 && (W - 8) / cols < 52) cols -= unit > 1 && cols > unit ? unit : 1;
      }
      var rows = fog ? 1 : Math.ceil(n / cols);
      var lfit = Math.min(150, (W - 8) / Math.max(looseN, 5) - 9);
      var modelN = model.length, mw = modelN ? Math.min(64, (W - 8) / modelN - 3) : 0;
      var signH = sign ? Math.max(48, Math.min(80, Ht * .12)) : 0;
      if (modelN) mw = Math.min(mw, Ht * .1);
      var top = signH + (modelN ? mw * 1.4 + 14 : 0);
      var head = short ? 1.05 : 1.45, sg = short ? 36 : 0;   // sg: height of the signs when it isn't pw * .55
      var units = fog ? 6 : head + rows * 1.4 + (rows - 1) * 1.1 + (sg ? 0 : .55) + 1.4;
      var pw = Math.min((W - 8) / (fog ? 5 : Math.max(cols, 4)) - 8, (Ht - top - 12) / units, 140);
      if (cols === n && rows === 1) pw = Math.max(pw, Math.min(52, (W - 8) / cols - 3));
      var lw = Math.min(lfit, short && !fog ? Math.max(44, (Ht - top - 12 - sg) / units) : Math.max(pw, 60));
      if (!fog && (short || lw > pw)) pw = Math.min(pw, (Ht - top - 12 - sg - lw * 1.4) / (units - 1.4));   // short screens: leave the sea its planks
      var ph = pw * 1.4, rowStep = ph + pw * 1.1;
      var used = fog ? pw * 5.6 : pw * head + rows * ph + (rows - 1) * pw * 1.1 + (sg || pw * .55) + lw * 1.4;
      var spare = Math.max(0, Ht - top - used);
      var y0 = top + spare * .45 + pw * head;
      G.pw = pw; G.lw = lw; G.ph = ph; G.spot = [];
      if (sign) at(sign, 0, spare * .15, null, signH).style.width = '100%';
      model.forEach(function (m, i) { at(m, (W - modelN * (mw + 3)) / 2 + i * (mw + 3), signH + spare * .2 + 4, mw, mw * 1.4); });
      if (fog) {
        G.x0 = Ht < 380 ? Math.max(pw * .75, 96) : pw * .75; G.x1 = W - G.x0;
        G.lineY = top + spare * .4 + pw * 2.1;
        G.looseY = Math.min(Ht - lw * 1.4 - 8, G.lineY + pw * 2.25);
      } else {
        var gap = Math.min(6, pw * .08);
        slots.forEach(function (_, i) {
          var r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
          G.spot[i] = { x: (W - inRow * (pw + gap) + gap) / 2 + (i % cols) * (pw + gap), y: y0 + r * rowStep };
        });
        if (curled) {
          var R = Math.min(W, Ht) / 2 - pw, small = Math.min(pw, 2 * Math.PI * R / Math.max(n, 12) * .92);
          R = Math.min(W, Ht) / 2 - small * .8;
          slots.forEach(function (s, i) {
            var a = 2 * Math.PI * (curled === true ? i / n : s && s.at != null ? s.at / curled : i / (n - 1)) - Math.PI / 2;   // numbers stay upright
            G.spot[i] = { x: W / 2 + R * Math.cos(a) - small / 2, y: Ht / 2 + R * Math.sin(a) - small * .7, w: small };
          });
        }
        G.looseY = Math.min(Ht - lw * 1.4 - 6, y0 + (rows - 1) * rowStep + ph + (sg || pw * .55) + spare * .25);
      }
      return true;
    }

    function draw() {
      if (dead || !layout()) return;
      var pw = G.pw, ph = G.ph, lw = G.lw, n = o.loose.length;
      var gap = Math.min(10, (G.W - n * lw) / (n + 1));
      loose.forEach(function (b, i) {
        at(b, (G.W - n * lw - (n - 1) * gap) / 2 + i * (lw + gap), G.looseY, lw, lw * 1.4);
        b.innerHTML = face(o.loose[i], 'afloat');
        b.firstChild.style.animationDelay = -i * .7 + 's';
        var gone = free(i) || (fog && guess !== null);
        b.style.visibility = gone || homeOf ? 'hidden' : ''; b.disabled = gone;
      });
      if (fog) return drawFog();
      beams.forEach(function (b) { b.remove(); }); beams = [];
      var rowsSeen = {};
      G.spot.forEach(function (p, i) {
        var w = p.w || pw, b = planks[i], h = holeAt.indexOf(i), spec = h >= 0 ? placed[h] : slots[i];
        if (homeOf && homeOf.i === i) spec = null;
        at(b, p.x, p.y, w, w * 1.4);
        b.innerHTML = spec ? face(spec) : face(null, 'gap');
        if (h >= 0) {
          b.setAttribute('aria-label', spec ? 'Take out ' + (spec.label || 'plank ' + spec.v) : 'A gap in the jetty');
          b.classList.toggle('is-aim', !spec && holeAt.length > 1 && h === aim && !locked);
        }
        at(posts[i], p.x + w * .28, p.y + w * .75, w * .44, w * 1.5);
        posts[i].hidden = !!curled;
        if (!curled) (rowsSeen[p.y] = rowsSeen[p.y] || []).push(p.x);
      });
      Object.keys(rowsSeen).forEach(function (y) {
        var xs = rowsSeen[y], b = add(make('div', 'hl-beam'));
        at(b, xs[0] - 6, +y + pw * .95, xs[xs.length - 1] - xs[0] + pw + 12);
        beams.push(b);
      });
      if (chips) drawChips();
      if (homeOf) drawHome();
      stand(standing);
    }
    function drawChips() {
      root.querySelectorAll('.hl-chip').forEach(function (c) { c.remove(); });
      (chips || []).forEach(function (html, i) {
        var p = G.spot[i];
        if (html && p) at(add(make('div', 'hl-chip', html)), p.x, p.y + G.ph + 4, G.pw);
      });
    }
    function drawFog() {
      var pw = G.pw, ph = G.ph, y = G.lineY;
      [G.x0, G.x1].forEach(function (x, i) {
        at(posts[i], x - pw * .22, y - 16, pw * .44, pw * 1.5);
        at(ends[i], x - pw / 2, y + pw * .5, pw, ph);
      });
      at(rule, 0, y - 12, G.W, 90); rule.innerHTML = ticks();
      at(water, G.x0 - 12, y - pw * 1.2, G.x1 - G.x0 + 24, pw * 2);
      at(mist, G.x0 - pw * .2, y - pw * .95, G.x1 - G.x0 + pw * .4, pw * 1.9);
      mist.innerHTML = H.props.fog({ w: Math.round(G.x1 - G.x0), h: Math.round(pw * 1.9) });
      mist.firstChild.setAttribute('preserveAspectRatio', 'none');
      var shown = lifted ? lifted.n : guess, p = planks[0];
      p.hidden = pin.hidden = shown === null;
      if (shown !== null) {
        var x = xOf(shown);
        at(p, x - pw / 2, y - ph - pw * .62, pw, ph); p.innerHTML = face(o.loose[0]);
        p.setAttribute('aria-label', 'Your plank: tap to take it back');
        at(pin, x, y - pw * .66, null, pw * .66);
      }
      stand(standing);
    }
    // Where Twill stands: on top of plank i (or along the water line in fog, where i is a number).
    function stand(i, sunk) {
      standing = i;
      var low = !fog && G.spot[i] && G.spot[0] && G.spot[i].y > G.spot[0].y;   // a lower row: a shorter Twill, clear of the row above
      var h = G.pw * (low ? 1.1 : 1.45), w = h * .63, x, y;
      if (fog) {
        if (!lifted || !walking) { twill.hidden = true; return; }
        twill.hidden = false; h = G.pw * 1.15; w = h * .63; x = xOf(i) - w * .44; y = G.lineY - h * .95;
      } else {
        var p = G.spot[Math.max(0, Math.min(i, slots.length - 1))];
        if (!p) return;
        x = p.x + (p.w || G.pw) / 2 - w * .44; y = p.y - h * .93;
      }
      at(twill, x, y + (sunk ? h * .72 : 0), w, h);
      twill.style.clipPath = sunk ? 'inset(-20% -20% 40% -20%)' : '';
    }
    function hop(i) {
      stand(i);
      twill.classList.remove('is-step'); void twill.offsetWidth; if (!calm.matches) twill.classList.add('is-step');
    }
    function drawHome() {
      root.querySelectorAll('.hl-home').forEach(function (c) { c.remove(); });
      var list = homeOf.specs, w = Math.min(G.lw, (G.W - 16) / list.length - 6), x = (G.W - list.length * (w + 6)) / 2;
      list.forEach(function (s, k) {
        var d = make('div', 'hl-plank hl-home', face(s, 'afloat')), target = x + k * (w + 6);
        root.append(d);
        if (k === homeOf.k) {
          var p = G.spot[homeOf.i];
          at(d, p.x, p.y, G.pw, G.ph);
          if (homeOf.swum) at(d, target, G.looseY, w, w * 1.4);
          else { d.getBoundingClientRect(); homeOf.swum = true; at(d, target, G.looseY, w, w * 1.4); }
        } else at(d, target, G.looseY, w, w * 1.4);
      });
    }

    var watch = window.ResizeObserver ? new ResizeObserver(function () { draw(); }) : null;
    if (watch) watch.observe(root);
    draw();

    var api = {
      el: root, water: water,
      holes: function () { return holeAt.map(function (i) { return planks[i]; }); },
      looseEls: function () { return loose; },
      values: function () { return fog ? [guess] : holeAt.map(function (_, h) { return placed[h] ? placed[h].v : null; }); },
      fill: function (h, v) { var i = o.loose.findIndex(function (s) { return s.v === v; }); if (i >= 0) put(h, i); },
      empty: function (h) { placed[h] = null; aim = h; homeOf = null; root.querySelectorAll('.hl-home').forEach(function (c) { c.remove(); }); draw(); },
      lock: function (on) { locked = on !== false; if (!fog) draw(); },
      wobble: function (h) { var p = planks[holeAt[h]]; p.classList.remove('is-wobble'); void p.offsetWidth; p.classList.add('is-wobble'); },
      under: function (list) { chips = list; drawChips(); },
      stand: function (i) { stand(i); },
      walk: function (onStep, upTo) {
        var end = upTo === undefined ? slots.length : upTo, chain = wait(0), pace = Math.min(420, 2600 / Math.max(end, 1));
        for (var i = 0; i < end; i++) (function (i) {
          chain = chain.then(function () {
            if (dead) return;
            var h = holeAt.indexOf(i);
            hop(i); if (onStep) onStep(i, h >= 0 ? placed[h] : slots[i]);
            return wait(pace);
          });
        })(i);
        return chain;
      },
      fall: function (h) { stand(holeAt[h], true); },
      home: function (h, specs, k) {
        homeOf = { i: holeAt[h], specs: specs, k: k };
        placed[h] = null; draw();
      },
      place: place,
      halfway: function () { half = true; if (fog) draw(); },
      lift: function (n, off) {
        lifted = { n: guess === null ? n : guess, to: n, guess: guess === null ? n : guess, off: off };
        standing = fog.lo; root.classList.add('is-lifted'); draw();
        return wait(450).then(function () {
          if (dead) return;
          lifted.n = n; var x = xOf(n);
          planks[0].style.left = x - G.pw / 2 + 'px'; pin.style.left = x + 'px';
          if (!off && !calm.matches) for (var k = 0; k < 12; k++) {
            var s = add(make('div', 'hl-spark'));
            at(s, x, G.lineY - G.pw);
            s.style.setProperty('--x', Math.cos(k / 2) * G.pw * 1.3 + 'px'); s.style.setProperty('--y', Math.sin(k / 2) * G.pw * 1.3 + 'px');
            s.addEventListener('animationend', function () { this.remove(); });
          }
          return wait(900);
        });
      },
      walkFog: function (to, onStep) {
        walking = true;
        var chain = wait(0);
        [0, .25, .5, .75, 1].forEach(function (k) {
          chain = chain.then(function () { if (dead) return; var n = fog.lo + (to - fog.lo) * k; hop(n); if (onStep) onStep(k * 4); return wait(330); });
        });
        return chain;
      },
      cover: function (clear) { lifted = null; guess = null; walking = false; marks = !!clear; root.classList.toggle('is-lifted', marks); draw(); },
      curl: function (on, total) { curled = on === false ? 0 : total || true; draw(); },
      destroy: function () { dead = true; if (watch) watch.disconnect(); if (drag && drag.ghost) drag.ghost.remove(); root.remove(); }
    };
    return api;
  };
})();
