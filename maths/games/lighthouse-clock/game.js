// Lighthouse Clock: turn the long hand and the short, fat one creeps with it. Stops 21 and 31.
(function () {
  var H = window.HARBOUR, Q = window.LIGHTHOUSE_CLOCK_QUESTIONS, mount = document.getElementById('game');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var params = new URLSearchParams(location.search), stop = +params.get('stop');
  if (stop !== 21 && stop !== 31) { params.set('stop', 21); history.replaceState(null, '', '?' + params); }
  var INK = '#2b2250';

  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }
  function svg(inner, box) { return '<svg viewBox="' + (box || '0 0 100 100') + '" aria-hidden="true">' + inner + '</svg>'; }
  function st(w, c) { return ' stroke="' + (c || INK) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function path(d, fill, w) { return '<path d="' + d + '" fill="' + fill + '"' + st(w || 2.4) + '/>'; }
  function circle(x, y, r, fill, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (w === 0 ? '' : st(w || 2.4)) + '/>'; }
  function nest(art, x, y, w, h) { return art.replace('<svg ', '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" '); }
  function mod(n, m) { return ((n % m) + m) % m; }

  // ---- the day, in seven pictures (the kit has none) ----
  var NAMES = { wake: 'waking up', breakfast: 'breakfast', school: 'school', lunch: 'lunch', tea: 'tea', bath: 'bath time', bed: 'bed time' };
  var SKY = { dawn: '#ffc9b5', day: '#9fdcff', dusk: '#ffad6b', night: '#27306b' };
  function sun(x, y, r) { return circle(x, y, r, '#ffd02e'); }
  function moon(x, y) { return path('M' + x + ',' + (y - 10) + ' a10,10 0 1 0 9,15 a8,8 0 0 1 -9,-15 Z', '#fff4bd'); }
  function room(sky, floor, sunArt) { return '<rect width="100" height="100" fill="' + sky + '"/>' + sunArt + '<rect y="76" width="100" height="24" fill="' + floor + '"/><path d="M0,76 H100"' + st(2) + '/>'; }
  function bob(look, x, y, s, hat) { return nest(H.bob({ look: look, hat: hat }), x, y, s, s * 64 / 60); }
  var bed = function (cover) { return path('M10,52 V92 M90,66 V92', 'none', 5) + path('M12,66 H90 V84 H12 Z', '#fff8ea') + path('M42,64 H90 V84 H42 Z', cover); };
  var table = path('M8,66 H92 V74 H8 Z', '#c98d4e') + path('M18,74 V94 M82,74 V94', 'none', 5);
  var SCENE = {
    wake: function () { return room(SKY.dawn, '#d9a86a', sun(78, 62, 17) + path('M78,36 V28 M58,44 L52,38 M96,44 L100,40', 'none', 3)) + bed('#4f86e6') + bob('wow', 14, 24, 42) + path('M8,28 q6,-8 12,-1 M5,40 h9', 'none', 2.6); },
    breakfast: function () { return room('#fff0c4', '#d9a86a', path('M4,10 H36 V46 H4 Z', '#bfe8ff', 3) + path('M9,42 a11,11 0 0 1 22,0 Z', '#ffd02e') + path('M20,26 V20 M10,31 L6,27 M30,31 L34,27', 'none', 2.4) + path('M4,42 H36 V46 H4 Z', '#7dcb7a')) + bob('happy', 36, 17, 46) + table + path('M43,59 h30 q-2,11 -15,11 q-13,0 -15,-11 Z', '#4f86e6') + [[48, 58], [54, 57], [62, 57], [68, 58], [58, 59]].map(function (c) { return circle(c[0], c[1], 3, '#ffb52e', 1.6); }).join('') + path('M69,57 L78,44', 'none', 3.4) + path('M78,45 H92 L89,66 H81 Z', '#fff') + path('M79.5,50 H90.5 L88.6,64 H81.4 Z', '#ff9a1f', 1.4); },
    school: function () { return room(SKY.day, '#7dcb7a', sun(84, 16, 9)) + path('M46,34 L70,16 L94,34 Z', '#ec4b42') + path('M50,34 H90 V76 H50 Z', '#fff3dc') + path('M63,76 V58 q7,-8 14,0 V76 Z', '#a9682f') + path('M55,40 h9 v9 h-9 Z M76,40 h9 v9 h-9 Z', '#8fd6f5') + circle(70, 27, 4, '#fff') + bob('right', 6, 40, 36) + path('M5,62 h11 v13 h-11 Z', '#8a63d2'); },
    lunch: function () { return room(SKY.day, '#7dcb7a', sun(50, 13, 11) + path('M33,13 h-7 M67,13 h7', 'none', 3)) + bob('happy', 6, 24, 46) + table + path('M50,65 L70,34 L92,65 Z', '#ffe0a3') + path('M55,60 H87', 'none', 4.4) + path('M58,56 q4,-5 8,0 t8,0 t8,0', 'none', 2); },
    tea: function () { return room('#6a5598', '#a9682f', path('M43,8 H67 V38 H43 Z', '#27306b', 3) + moon(54, 22) + circle(62, 14, 1.4, '#fff', 0) + '<path d="M82,22 L60,68 H100 V60 Z" fill="rgba(255,214,60,.35)"/>' + path('M82,0 V12', 'none', 2.4) + path('M73,12 H91 L97,26 H67 Z', '#ffd02e')) + bob('happy', 3, 24, 46) + table + '<ellipse cx="66" cy="62" rx="24" ry="8" fill="#fff"' + st(2.4) + '/>' + path('M50,58 L66,55 L68,60 L52,63 Z M54,64 L70,61 L72,65 L57,68 Z', '#e8902e', 1.8) + [[74, 58], [80, 61], [76, 64], [82, 65]].map(function (c) { return circle(c[0], c[1], 2.6, '#5cb85c', 1.4); }).join(''); },
    bath: function () { return room('#cdeefc', '#b7a7d8', path('M74,8 h18 v22 h-18 Z', '#5b4b9a') + moon(83, 18)) + bob('happy', 30, 22, 40) + path('M10,56 H90 L84,82 Q82,88 74,88 H26 Q18,88 16,82 Z', '#fff') + path('M8,54 H92', 'none', 6) + [[24, 52, 8], [36, 56, 6], [68, 54, 8], [80, 50, 5], [16, 36, 4], [78, 34, 3]].map(function (c) { return circle(c[0], c[1], c[2], '#e8f8ff', 2); }).join('') + path('M24,88 v6 M76,88 v6', 'none', 5); },
    bed: function () { return room(SKY.night, '#4a3f78', moon(76, 20) + [[20, 14], [44, 24], [58, 9], [92, 46], [10, 34]].map(function (p) { return circle(p[0], p[1], 1.6, '#fff', 0); }).join('')) + bed('#8a63d2') + bob('asleep', 12, 36, 40, 'bobble') + '<g fill="none"' + st(2.6, '#fff') + '><path d="M54,44 h8 l-8,9 h8 M68,30 h6 l-6,7 h6"/></g>'; }
  };
  function scene(name) { return svg(SCENE[name]()); }

  // ---- time ----
  // A 12-hour start put somewhere sensible in the day, in minutes from midnight.
  function dayMinutes(h, m) { return (h >= 7 ? h : h + 12) * 60 + m; }
  function lightAt(t) { var h = mod(t, 1440) / 60; return h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 18 ? 'day' : h >= 18 && h < 20 ? 'dusk' : 'night'; }
  function lifeAt(t) { var h = mod(t, 1440) / 60; return h >= 6 && h < 7.5 ? 'wake' : h >= 7.5 && h < 9 ? 'breakfast' : h >= 9 && h < 12 ? 'school' : h >= 12 && h < 14 ? 'lunch' : h >= 14 && h < 16 ? 'school' : h >= 16 && h < 18 ? 'tea' : h >= 18 && h < 19.5 ? 'bath' : 'bed'; }
  function hourOf(t) { return Math.floor(mod(t, 720) / 60) || 12; }
  function words(h, m) {
    var next = h % 12 + 1;
    return m === 0 ? h + ' o’clock' : m === 30 ? 'half past ' + h : m === 15 ? 'quarter past ' + h : m === 45 ? 'quarter to ' + next : m + ' past ' + h;
  }
  function wordsFor(q) { return q.to ? q.to + ' to ' + q.toHour : words(q.h, q.m); }
  function voiceFor(q) {
    var n = H.numberIds;
    if (q.to) return n(q.to).concat('minutes', 'to', n(q.toHour));
    var next = q.h % 12 + 1;
    return q.m === 0 ? n(q.h).concat('oclock') : q.m === 30 ? ['half', 'past'].concat(n(q.h)) : q.m === 15 ? ['quarter', 'past'].concat(n(q.h)) :
      q.m === 45 ? ['quarter', 'to'].concat(n(next)) : n(q.m).concat('minutes', 'past', n(q.h));
  }

  // ---- small drawings ----
  function arrowArt(back) { return svg('<g' + (back ? ' transform="matrix(-1 0 0 1 100 0)"' : '') + '><path d="M22,70 A32,32 0 1 1 78,62" fill="none"' + st(13) + '/><path d="M93,52 L78,82 L60,56 Z" fill="' + INK + '"' + st(5) + '/></g>'); }
  function handArt(kind) { return H.props.hand({ kind: kind }).replace('viewBox="0 0 300 300"', 'viewBox="100 60 100 120"'); }
  function faceMarks(cx, cy, r) {
    var s = '';
    for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; s += '<path d="M' + (cx + r * Math.sin(a)) + ',' + (cy - r * Math.cos(a)) + ' L' + (cx + r * .84 * Math.sin(a)) + ',' + (cy - r * .84 * Math.cos(a)) + '"' + st(2.4) + '/>'; }
    return s;
  }
  function wedge(cx, cy, r, from, to, fill) {
    if (to - from >= 360) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>';
    function p(a) { return (cx + r * Math.sin(a * Math.PI / 180)) + ',' + (cy - r * Math.cos(a * Math.PI / 180)); }
    return '<path d="M' + cx + ',' + cy + ' L' + p(from) + ' A' + r + ',' + r + ' 0 ' + (to - from > 180 ? 1 : 0) + ' 1 ' + p(to) + ' Z" fill="' + fill + '"/>';
  }
  // A count round a face: 5, 10, 15... (or hours), the last one the biggest.
  function countMarks(cx, cy, r, n, each, size) {
    var s = '';
    for (var i = 1; i <= n; i++) {
      var b = i * each * Math.PI / 6 / (each === 1 ? 1 : 5), x = cx + r * Math.sin(b), y = cy - r * Math.cos(b);
      s += circle(x, y, size * (i === n ? 1.1 : 1), i === n ? '#ffd02e' : '#fff', i === n ? 2 : 1) + '<text x="' + x + '" y="' + (y + size * .48) + '" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="' + size * 1.35 + '" fill="' + INK + '">' + i * each + '</text>';
    }
    return s;
  }
  // A length of time: the minutes filled in, and written underneath. counted: fives counted so far (undefined: filled, no count).
  function lengthArt(m, counted) {
    var shown = counted === undefined ? m : counted * 5;
    return svg(circle(50, 48, 43, '#fffdf4', 3) + wedge(50, 48, 41, 0, shown * 6, '#ff9a8f') + faceMarks(50, 48, 41) + circle(50, 48, 3.5, INK, 0) + countMarks(50, 48, 27, counted || 0, 5, 6.6) +
      '<text x="50" y="112" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="19" fill="' + INK + '">' + m + ' minutes</text>', '0 0 100 118');
  }

  var WEEK = [['#8fb8ff', moon(50, 50)], ['#ffa08f', path('M22,50 q18,-24 42,0 q-24,24 -42,0 Z M64,50 L82,36 V64 Z', '#fff', 4)], ['#8fdc8a', path('M24,72 Q22,28 76,26 Q76,74 24,72 Z M24,72 L58,42', '#fff', 4)],
    ['#c9a5f0', path('M50,18 L59,40 L82,42 L64,57 L70,80 L50,67 L30,80 L36,57 L18,42 L41,40 Z', '#fff', 4)], ['#ffc46b', path('M50,78 C10,52 24,18 50,38 C76,18 90,52 50,78 Z', '#fff', 4)], ['#7fdcd8', circle(50, 50, 24, '#fff', 4) + circle(50, 50, 8, '#7fdcd8', 4)], ['#ffe45c', circle(50, 50, 20, '#fff', 4) + path('M50,14 V22 M50,78 V86 M14,50 H22 M78,50 H86 M25,25 L31,31 M69,69 L75,75 M75,25 L69,31 M31,69 L25,75', 'none', 5)]];
  function dayArt(i) { return '<rect x="4" y="4" width="92" height="92" rx="20" fill="' + WEEK[i][0] + '"' + st(6) + '/>' + WEEK[i][1]; }

  function sayTick(n) { for (var i = 0; i < n; i++) setTimeout(function () { H.noise('tick'); }, 350 + i * 260); }
  var taught = {}, lastSaid = '';

  // ============================================================ one question
  function show(el, q, ctx) {
    var root = make('div', 'lc'), dead = false, locked = false, mending = null, chosen = null, items = [], slots = [], L = {}, timers = [];
    var clockQ = q.kind === 'time' || q.kind === 'hands', ordering = q.kind === 'order' || q.kind === 'sort';
    var scn = ctx.scene, answer = Q.answer(q);
    // coach: the show and the first go, when the thinking is drawn on the screen too.
    var coach = ctx.watching || ctx.helping, phase = 0, busy = false, hop = ctx.helping ? 2 : 0;
    el.append(root);
    function later(f, ms) { timers.push(setTimeout(function () { if (!dead) f(); }, ms)); }
    function add(tag, cls, html) { var e = make(tag, cls, html); root.append(e); return e; }
    function btn(cls, label, html) { var b = add('button', cls, html); b.type = 'button'; b.setAttribute('aria-label', label); return b; }
    function at(e, x, y, w, h) { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; }
    var twill = add('div', 'lc-twill', H.who.twill({ pose: 'idle', look: 'right' }));
    function pose(p) { twill.innerHTML = H.who.twill({ pose: p, look: 'right' }); }

    // ---- the clock ----
    var clock, noted = false, card, port, back, fwd, pick = {}, beam, snick;
    var guide, marks = [], stepSize = ctx.stop === 21 ? 15 : 5, t = 0, short = 0, long = 0, which = 'long', moved = false, drag = null, lastLight = '', lastLife = '', cuckooAt = null;
    var pictureCard = !(q.to || q.kind === 'hands');       // words alone once it is the last step
    function start() {
      if (q.kind === 'time') { t = dayMinutes(q.start.h, q.start.m); }
      else if (q.from) { short = q.from.short; long = q.from.long; }
      else {      // both hands somewhere clearly wrong
        short = Math.round((answer.short + 135 + (q.h % 3) * 30) / 15) * 15 % 360;
        long = (answer.long + 90 + (q.h % 2) * 180) % 360;
      }
    }
    function drawHands() {
      var hh = clock.querySelector('.hb-hand-h'), mm = clock.querySelector('.hb-hand-m');
      var a = q.kind === 'time' ? t / 2 : short, b = q.kind === 'time' ? t * 6 : long;
      hh.style.transform = 'rotate(' + a + 'deg)'; mm.style.transform = 'rotate(' + b + 'deg)';
      clock.setAttribute('aria-valuetext', say());
    }
    function say() { return q.kind === 'time' ? words(hourOf(t), mod(Math.round(t), 60)) : 'short hand ' + Math.round(mod(short, 360) / 30 * 10) / 10 + ', long hand ' + (mod(Math.round(long / 6), 60)); }
    // Guarded: play.js clears its tap ripples by class (.hb-tap), which the room's own tap spots share,
    // so after a show the room can throw while changing its light. The turn must still count.
    function sky(time) { try { scn.set({ time: time }); } catch (e) {} }
    function outside() {
      if (q.kind !== 'time') return;
      var light = lightAt(t), life = lifeAt(t);
      if (light !== lastLight) {
        lastLight = light;
        if (scn) { sky(light); if (light === 'night') { scn.still(false); scn.surprise('lamp'); } }
      }
      if (life + light !== lastLife) { lastLife = life + light; port.innerHTML = scene(life); port.setAttribute('aria-label', NAMES[life]); }
    }
    function value() {
      if (q.kind === 'time') return { h: hourOf(t), m: mod(Math.round(t), 60) };
      return { short: mod(short, 360), long: mod(long, 360) };
    }
    function update() { drawHands(); outside(); drawGuide(); }

    // ---- the clock, shown and helped: short hand to its number, then the long hand, counting in fives ----
    var back12 = q.to || q.m === 45;          // "to" times: the next hour first, then back from 12
    var hourNo = back12 ? q.h % 12 + 1 : q.h, longNo = q.m / 5 || 12;
    var rung = { short: ctx.helping, long: ctx.helping }, hourDone = false;
    function spot(n, r) { var b = n * Math.PI / 6; return { x: 150 + r * Math.sin(b), y: 150 - r * Math.cos(b) }; }
    function ringAt(n, colour, dash) { var p = spot(n, 88.5); return '<circle cx="' + p.x + '" cy="' + p.y + '" r="20" fill="none" stroke="' + colour + '" stroke-width="7"' + (dash ? ' stroke-dasharray="9 5"' : '') + '/>'; }
    function drawGuide() {
      if (!guide || !coach) return;
      var a = mod(q.kind === 'time' ? t * 6 : long, 360), s = '';
      // The first go counts only once the short hand is at its number, as the show did.
      if (q.kind === 'time' && gapTo(hourNo % 12 * 60) === 0) hourDone = true;
      var counting = phase >= 3 || ctx.helping && (q.kind === 'time' ? hourDone : Math.abs(mod(answer.short - short + 180, 360) - 180) <= 7);
      if (counting && q.m && a) {
        var n = Math.round((back12 ? 360 - a : a) / 30);
        s += wedge(150, 150, 84, back12 ? a : 0, back12 ? 360 : a, 'rgba(236,75,66,.32)');
        for (var i = 1; i <= n; i++) {
          var p = spot(back12 ? 12 - i : i, 55);
          s += circle(p.x, p.y, i === n ? 15 : 12, i === n ? '#ffd02e' : '#fff', 2) + '<text x="' + p.x + '" y="' + (p.y + 5) + '" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="' + (i === n ? 16 : 13) + '" fill="' + INK + '">' + i * 5 + '</text>';
        }
      }
      if (rung.short) {
        if (q.kind === 'hands' && q.m === 30) s += wedge(150, 150, 110, q.h % 12 * 30, q.h % 12 * 30 + 30, 'rgba(47,111,208,.28)') + ringAt(q.h, '#2f6fd0') + ringAt(q.h % 12 + 1, '#2f6fd0');
        else s += ringAt(hourNo, '#2f6fd0');
      }
      if (rung.long) s += ringAt(longNo, '#ec4b42', true);
      guide.innerHTML = svg(s, '0 0 300 300');
    }
    function gapTo(want) { var d = mod(want - t, 720); return d > 360 ? d - 720 : d; }
    // Several small moves as one, slow enough to see; count: say each five.
    function run(n, each, ms, count, done) {
      var i = 0;
      busy = true; clock.classList.add('is-drag');
      (function next() {
        if (dead) return;
        each(++i); H.noise('tick'); update();
        if (count) { var c = count(); if (c) H.sayNumber(c); }
        if (i < n) later(next, ms); else { busy = false; clock.classList.remove('is-drag'); if (done) done(); }
      })();
    }
    function demoDone() { moved = true; if (q.kind === 'time' && q.m === 0) cuckoo(hourOf(t)); }
    function clockStep() {
      if (busy) return false;
      var hourT = hourNo % 12 * 60, goalT = q.h % 12 * 60 + q.m, side = function (d) { return d > 0 ? fwd : back; };
      if (q.kind === 'time') {
        if (ctx.watching) {
          if (phase === 0) return { el: marks[hourNo % 12], act: function () { rung.short = true; phase = 1; drawGuide(); H.sayNumber(hourNo); }, ms: 800 };
          if (phase === 1) {
            var d = gapTo(hourT), n = Math.abs(d) / 5;
            return { el: side(d), ms: n * 180 + 600, act: function () { phase = 2; if (n) run(n, function () { t += d > 0 ? 5 : -5; }, 180); } };
          }
          if (phase === 2) return { el: marks[longNo % 12], ms: 800, act: function () { rung.long = true; phase = 3; drawGuide(); H.sayNumber(q.m || 12); if (!q.m) demoDone(); } };
          var e = gapTo(goalT), k = Math.abs(e) / 5;
          if (!k) return null;
          return { el: side(e), ms: k * 550 + 600, act: function () { run(k, function () { t += e > 0 ? 5 : -5; }, 550, function () { return back12 ? mod(-t, 60) : mod(t, 60); }, demoDone); } };
        }
        if (gapTo(hourT) === 0 || gapTo(goalT) === 0) hourDone = true;
        var g = gapTo(hourDone ? goalT : hourT);
        return g ? side(g) : null;
      }
      // The shorter way round; exactly half way goes forwards, so the count goes up.
      var near = function (d) { d = mod(d, 360); return d > 180 ? d - 360 : d; };
      var off = { short: near(answer.short - short), long: near(answer.long - long) };
      var w = Math.abs(off.short) > 7 ? 'short' : Math.abs(off.long) > 7 ? 'long' : null;
      if (!w) return null;
      var size = w === 'short' ? 15 : 30, turns = Math.round(Math.abs(off[w]) / size), way = off[w] > 0 ? 1 : -1;
      if (ctx.watching) {
        if (which !== w || !rung[w]) return { el: pick[w], ms: 700, act: function () { choose(w); rung[w] = true; if (w === 'long') phase = 3; drawGuide(); H.sayNumber(w === 'short' ? q.h : q.m || 12); } };
        return { el: side(way), ms: turns * 500 + 600, act: function () {
          run(turns, function () { if (w === 'short') short += way * size; else long += way * size; }, 500,
            w === 'long' && q.m ? function () { return Math.round(mod(long, 360) / 6); } : null, function () { if (w === 'long') demoDone(); });
        } };
      }
      return which !== w ? pick[w] : side(way);
    }
    function clearBeam() { if (beam) beam.innerHTML = ''; }
    function settled() {       // the child has let go, or tapped
      if (dead || locked) return;
      moved = true; clearBeam();
      if (q.kind === 'time' && mod(t, 60) === 0 && cuckooAt !== t) { cuckooAt = t; cuckoo(hourOf(t)); }
      if (mending && Q.isRight(q, value())) return mended();
      ctx.changed();
    }
    function cuckoo(n) {
      if (calm.matches) return;
      snick.innerHTML = H.who.snick({ pose: 'joke' }); sayTick(n);
      snick.getAnimations().forEach(function (a) { a.cancel(); });
      snick.animate([{ opacity: 0, transform: 'translateX(-70%) scale(.5)' }, { opacity: 1, transform: 'none', offset: .12 }, { opacity: 1, transform: 'none', offset: .85 }, { opacity: 0, transform: 'translateX(-70%) scale(.5)' }], { duration: 900 + n * 260, fill: 'both' });
    }
    function mended() { var done = mending; mending = null; locked = true; if (done) done(); }
    function stepBy(dir) {
      if (locked) return;
      if (q.kind === 'time') { var u = t / stepSize; t = (dir > 0 ? Math.floor(u + 1e-6) + 1 : Math.ceil(u - 1e-6) - 1) * stepSize; }
      else if (which === 'long') long += dir * 30;
      else short += dir * 15;
      H.noise('tick'); update(); settled();
    }
    function choose(w) { which = w; if (pick.short) { pick.short.classList.toggle('is-on', w === 'short'); pick.long.classList.toggle('is-on', w === 'long'); } }
    function pointer(e) {
      var r = clock.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      return { a: mod(Math.atan2(x, -y) * 180 / Math.PI, 360), r: Math.hypot(x, y) / (r.width / 2) };
    }
    function turnTo(a) {       // the hand comes to the finger by the shortest way, then follows it
      var now = q.kind === 'time' ? t * 6 : which === 'long' ? long : short;
      var d = mod(a - now + 180, 360) - 180;
      if (q.kind === 'time') t = Math.round(t + d / 6);
      else if (which === 'long') long += d; else short += d;
      update();
    }
    function snap() {
      if (q.kind === 'time') t = Math.round(t / 5) * 5;
      else { long = Math.round(long / 30) * 30; short = Math.round(short / 15) * 15; }
      clock.classList.remove('is-drag'); update();
    }
    function buildClock() {
      card = add('div', 'lc-card');
      card.setAttribute('role', 'img'); card.setAttribute('aria-label', wordsFor(q));
      drawCard();
      clock = add('div', 'lc-clock', H.props.clock({ h: 12, m: 0, minutes: ctx.stop === 31 }));
      clock.tabIndex = 0; clock.setAttribute('role', 'slider'); clock.setAttribute('aria-label', 'Clock. Arrow keys turn the long hand.');
      beam = add('div', 'lc-beam');
      guide = add('div', 'lc-beam');
      for (var n = 0; n < 12; n++) { marks.push(add('div', '')); marks[n].style.cssText = 'width:2px;height:2px;pointer-events:none'; }
      snick = add('div', 'lc-snick'); snick.style.opacity = 0;
      if (q.kind === 'time') { port = add('div', 'lc-port'); port.setAttribute('role', 'img'); }
      else {
        ['short', 'long'].forEach(function (w) {
          pick[w] = btn('lc-btn lc-pick-' + w, w === 'short' ? 'Turn the short hand' : 'Turn the long hand', handArt(w === 'short' ? 'hour' : 'minute'));
          pick[w].addEventListener('click', function () { choose(w); ctx.changed(); });
        });
        choose('long');
      }
      [-1, 1].forEach(function (dir) {
        var b = btn('lc-btn ' + (dir < 0 ? 'lc-back' : 'lc-fwd'), dir < 0 ? 'Turn back a step' : 'Turn on a step', arrowArt(dir < 0));
        var hold = 0, repeated = false;
        function off() { clearTimeout(hold); clearInterval(hold); }
        b.addEventListener('pointerdown', function () { repeated = false; off(); hold = setTimeout(function () { hold = setInterval(function () { if (dead || locked) return off(); repeated = true; stepBy(dir); }, 220); }, 450); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { b.addEventListener(n, off); });
        b.addEventListener('click', function (e) { if (repeated && e.detail) { repeated = false; return; } stepBy(dir); });
        if (dir < 0) back = b; else fwd = b;
      });
      clock.addEventListener('pointerdown', function (e) {
        if (locked || drag) return;
        var p = pointer(e);
        if (p.r > 1.02) return;
        e.preventDefault();
        if (q.kind === 'hands') {
          // Near the middle is the short hand; further out, the long one; where they're apart, the nearer in angle.
          var ds = Math.abs(mod(p.a - short + 180, 360) - 180), dl = Math.abs(mod(p.a - long + 180, 360) - 180);
          choose(ds < 25 && dl > 35 && p.r < .65 ? 'short' : dl < 25 && ds > 35 ? 'long' : p.r < .42 ? 'short' : 'long');
        }
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, going: false };
        try { clock.setPointerCapture(e.pointerId); } catch (x) {}
      });
      clock.addEventListener('pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id || locked) return;
        if (!drag.going && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
        if (pointer(e).r < .06) return;        // too near the pin to have a direction
        if (!drag.going) { drag.going = true; clock.classList.add('is-drag'); clearBeam(); }
        turnTo(pointer(e).a);
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) {
        clock.addEventListener(n, function (e) {
          if (!drag || e.pointerId !== drag.id) return;
          var went = drag.going; drag = null;
          if (went) { snap(); H.noise('tick'); settled(); }
        });
      });
      clock.addEventListener('keydown', function (e) {
        var dir = /ArrowRight|ArrowUp/.test(e.key) ? 1 : /ArrowLeft|ArrowDown/.test(e.key) ? -1 : 0;
        if (!dir) return;
        e.preventDefault(); e.stopPropagation(); stepBy(dir);
      });
      start(); update();
    }
    function drawCard() {
      var big = '<b>' + wordsFor(q) + '</b>';
      card.innerHTML = pictureCard ? ferryCard() + big : big;
    }
    // The ferry's clock is the only clue for a child who can't read yet, so it is shown big, the ferry small.
    function ferryCard() {
      var art = H.props.ferry({ h: q.h, m: q.m });
      return '<div class="lc-art lc-two"><span class="lc-face">' + art.replace('viewBox="0 0 360 240"', 'viewBox="147 35 98 98"') + '</span><span class="lc-boat">' + H.props.ferry({}) + '</span></div>';
    }

    // ---- pictures to put in order ----
    var names = q.cards || q.lengths;
    function itemArt(v) { return q.kind === 'order' ? scene(v) : lengthArt(v, ctx.helping ? v / 5 : undefined); }
    // What the places are for: the sun going across the day; or a slice that grows.
    function slotArt(i, n) {
      var f = i / (n - 1);
      return q.kind === 'order' ?
        svg('<path d="M10,70 Q50,4 90,70" fill="none"' + st(3) + ' stroke-dasharray="5 6"/><path d="M6,72 H94"' + st(3) + '/>' + sun(10 + 80 * f, 70 - 132 * f * (1 - f) - 2, 12) + '<text x="50" y="97" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="26" fill="' + INK + '">' + (i + 1) + '</text>') :
        svg(circle(50, 44, 30, '#fff', 3) + wedge(50, 44, 28, 0, 60 + 210 * f, '#ff9a8f') + '<text x="50" y="97" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="24" fill="' + INK + '">' + (i + 1) + '</text>');
    }
    var counted = [], passed = false;
    function light(k) { slots.forEach(function (s, i) { s.classList.toggle('is-next', i === k); }); }
    function lightNext() { if (coach) light(values().indexOf(null)); }
    // The red part of one length grows, counted in fives.
    function countUp(m, draw) {
      var i = 0, n = m / 5;
      busy = true;
      (function next() {
        if (dead) return;
        draw(++i); H.noise('tick'); H.sayNumber(i * 5);
        if (i < n) later(next, 420); else busy = false;
      })();
      return n * 420 + 300;
    }
    function orderStep() {
      if (busy) return false;
      if (ctx.watching && q.kind === 'order' && !passed) return { el: slots[0], to: slots[slots.length - 1], ms: 1500, act: function () { passed = true; slots.forEach(function (_, i) { later(function () { light(i); H.noise('tick'); }, i * 550); }); later(lightNext, slots.length * 550); } };
      if (ctx.watching && q.kind === 'sort') {
        var un = items.filter(function (it) { return !counted[it.home]; })[0];
        if (un) {
          var ms = un.v / 5 * 420 + 300;
          return { el: un.el, ms: ms, act: function () { counted[un.home] = true; countUp(un.v, function (i) { un.el.innerHTML = lengthArt(un.v, i); }); } };
        }
      }
      var wrong = items.filter(function (it) { return it.slot >= 0 && it.v !== answer[it.slot]; })[0];
      if (wrong) return wrong.el;
      var k = values().indexOf(null);
      return k < 0 ? null : items.filter(function (it) { return it.v === answer[k] && it.slot < 0; })[0].el;
    }
    function itemName(v) { return q.kind === 'order' ? NAMES[v] : v + ' minutes'; }
    function place() {
      items.forEach(function (it) {
        var box = it.slot < 0 ? L.tray[it.home] : L.slots[it.slot];
        at(it.el, box.x, box.y, box.w, box.h);
      });
    }
    function inSlot(i) { return items.filter(function (it) { return it.slot === i; })[0]; }
    function values() { return slots.map(function (_, i) { var it = inSlot(i); return it ? it.v : null; }); }
    function put(it, slot) {
      if (slot >= 0) { var other = inSlot(slot); if (other && other !== it) other.slot = it.slot; }
      it.slot = slot; H.noise('tick'); place(); hideWhy(); lightNext();
      if (ctx.watching && q.kind === 'order' && slot >= 0) H.sayNumber(slot + 1);
      if (mending) {
        var v = values();
        if (v.every(function (x) { return x !== null; })) {
          if (Q.isRight(q, v)) return mended();
          later(function () { if (!mending) return; items.forEach(function (o) { if (o.slot >= 0 && o.v !== answer[o.slot]) { o.slot = -1; wob(o.el); } }); place(); }, 600);
        }
      }
      ctx.changed();
    }
    function wob(e) { e.classList.remove('lc-wob'); void e.offsetWidth; e.classList.add('lc-wob'); }
    function firstFree() { var v = values(); return v.indexOf(null); }
    function buildOrder() {
      names.forEach(function (v, i) {
        slots.push(add('div', 'lc-slot', slotArt(i, names.length)));
      });
      names.forEach(function (v, i) {
        var it = { v: v, home: i, slot: -1, el: btn('lc-item', itemName(v), itemArt(v)) };
        it.el.dataset.v = v; items.push(it);
        var d = null, dragged = false;
        it.el.addEventListener('pointerdown', function (e) { if (locked) return; dragged = false; d = { x: e.clientX, y: e.clientY, l: it.el.offsetLeft, t: it.el.offsetTop }; try { it.el.setPointerCapture(e.pointerId); } catch (x) {} });
        it.el.addEventListener('pointermove', function (e) {
          if (!d || locked) return;
          if (!dragged && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10) return;
          dragged = true; it.el.classList.add('is-drag');
          it.el.style.left = d.l + e.clientX - d.x + 'px'; it.el.style.top = d.t + e.clientY - d.y + 'px';
        });
        function drop(e) {
          if (!d) return;
          d = null; it.el.classList.remove('is-drag');
          if (!dragged || locked) return place();
          var to = -1;
          slots.forEach(function (s, k) { var r = s.getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) to = k; });
          put(it, to);
        }
        it.el.addEventListener('pointerup', drop);
        it.el.addEventListener('pointercancel', function (e) { if (d) { d = null; it.el.classList.remove('is-drag'); place(); } });
        it.el.addEventListener('click', function (e) {
          if (locked) return;
          if (dragged && e.detail) { dragged = false; return; }
          put(it, it.slot >= 0 ? -1 : firstFree());
        });
      });
    }

    // ---- choices ----
    var banner, DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], choices = [];
    var FACT = { 'half-turn': 'Long hand: half way round', turn: 'Long hand: once round', 'one-trip': 'Short hand: once round', 'two-trips': 'Short hand: twice round (a whole day)' };
    function factArt(turn, count) {      // turn: how much of the face has been swept, 0 to 1; count: fives counted so far
      var hour = /trip/.test(q.ask), end = q.ask === 'half-turn' ? 180 : 360, r = 41;
      var s = circle(50, 50, 46, '#fffdf4', 3) + wedge(50, 50, r, 0, end * Math.min(1, turn), hour ? '#a9ccff' : '#ff9a8f') + faceMarks(50, 50, r);
      s += '<g class="lc-sweep" style="transform-origin:50px 50px;transform:rotate(' + end * turn + 'deg)">' + (hour ? path('M46,52 L46,32 H40 L50,19 L60,32 H54 L54,52 Z', '#2f6fd0') : path('M48,54 L48.5,22 H45 L50,11 L55,22 H51.5 L52,54 Z', '#ec4b42')) + '</g>' + circle(50, 50, 4, '#ffc737');
      s += countMarks(50, 50, 28, count || 0, hour ? 1 : 5, 6.6);
      if (q.ask === 'two-trips') s += sun(10, 11, 8) + moon(90, 14);
      return svg(s);
    }
    function lengthChoice(c) {
      var sym = { '<': 'M62,14 L28,35 L62,56', '>': 'M38,14 L72,35 L38,56', '=': 'M28,25 H72 M28,45 H72' }[c];
      return svg('<path d="' + sym + '" fill="none"' + st(9) + '/><text x="50" y="' + (innerHeight <= 500 ? 90 : 84) + '" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="' + (innerHeight <= 500 ? 21 : 17) + '" fill="' + INK + '">' + { '<': 'less than', '>': 'more than', '=': 'equals' }[c] + '</text>', '0 0 100 90');
    }
    var gapDay = -1;
    function weekArt() {
      var today = DAYS.indexOf(q.today), to = (today + (q.ask === 'tomorrow' ? 1 : 6)) % 7, s = '';
      for (var i = 0; i < 7; i++) {
        var x = 1 + i * 32, on = i === today, next = hop === 2 && i === to;
        s += '<g class="lc-d' + i + '">' + (on && hop || next ? '<rect x="' + (x - 1) + '" y="7" width="32" height="32" rx="9" fill="#e4572e"/>' : '') + nest(svg(dayArt(i)), x + (on && hop || next ? 2 : 0), on && hop || next ? 10 : 8, on && hop || next ? 26 : 30, on && hop || next ? 26 : 30) + '</g>';
        if (on) s += sun(x + 15, 4, 4);
      }
      if (hop === 2) { var a = 16 + today * 32, b = 16 + to * 32; if (Math.abs(a - b) < 40) s += path('M' + a + ',40 Q' + (a + b) / 2 + ',54 ' + b + ',40', 'none', 3); }
      [0, 1, 2].forEach(function (i) {
        var x = 26 + i * 62, want = (q.ask === 'tomorrow' ? 2 : 0) === i, fill = i === 1 ? today : want ? gapDay : -1;
        s += '<g' + (want ? ' class="lc-gap"' : i === 1 ? ' class="lc-today"' : '') + '><rect x="' + x + '" y="55" width="48" height="44" rx="8" fill="' + (i === 1 ? '#ffe08a' : want ? '#fff' : '#e6dfd0') + '"' + st(want ? 3.5 : 2) + (want && fill < 0 ? ' stroke-dasharray="7 5"' : '') + '/>' +
          (fill >= 0 ? nest(svg(dayArt(fill)), x + 6, 59, 36, 36) : want ? '<text x="' + (x + 24) + '" y="88" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="30" fill="' + INK + '">?</text>' : '') + (i === 1 ? sun(x + 42, 58, 7) : '') + '</g>';
      });
      return svg(s + path(q.ask === 'tomorrow' ? 'M82,108 H146 M139,103 l8,5 l-8,5' : 'M144,108 H80 M87,103 l-8,5 l8,5', 'none', 3), '0 0 224 116');
    }
    function drawWeek() { banner.querySelector('.lc-art').innerHTML = weekArt(); }
    var fives = [ctx.helping ? 9 : undefined, ctx.helping ? 9 : undefined], sign = null;
    function compareArt() {
      var one = function (i) { return lengthArt(q.lengths[i], fives[i] === 9 ? q.lengths[i] / 5 : fives[i]); };
      return svg(nest(one(0), 0, 0, 100, 118) + nest(one(1), 160, 0, 100, 118) + '<g class="lc-gap"><rect x="108" y="28" width="44" height="44" rx="9" fill="#fff" stroke="' + INK + '" stroke-width="3"' + (sign ? '' : ' stroke-dasharray="7 6"') + '/>' +
        (sign ? '<path d="' + { '<': 'M141,37 L119,50 L141,63', '>': 'M119,37 L141,50 L119,63', '=': 'M118,43 H142 M118,57 H142' }[sign] + '" fill="none"' + st(6) + '/>' : '') + '</g>', '0 0 260 118');
    }
    var tallied = ctx.helping;
    function choiceStep() {
      if (busy) return false;
      if (ctx.watching && q.kind === 'day') {
        var today = DAYS.indexOf(q.today), to = (today + (q.ask === 'tomorrow' ? 1 : 6)) % 7, tile = function (i) { return banner.querySelector('.lc-d' + i); };
        if (hop === 0) return { el: tile(today), ms: 900, act: function () { hop = 1; drawWeek(); H.say(q.today.toLowerCase()); } };
        if (hop === 1) { var from = tile(today), on = tile(to); return { el: from, to: on, ms: 1100, act: function () { hop = 2; later(function () { drawWeek(); H.noise('tick'); }, 600); busy = true; later(function () { busy = false; }, 700); } }; }
      }
      if (ctx.watching && q.kind === 'compare') {
        var k = fives[0] === undefined ? 0 : fives[1] === undefined ? 1 : -1;
        if (k >= 0) return { el: banner.querySelectorAll('.lc-art > svg > svg')[k], ms: q.lengths[k] / 5 * 420 + 300, act: function () { countUp(q.lengths[k], function (i) { fives[k] = i; banner.querySelector('.lc-art').innerHTML = compareArt(); }); } };
      }
      if (ctx.watching && q.kind === 'fact' && !tallied) return { el: banner.querySelector('.lc-art'), ms: steps() * pace() + 500, act: function () { tallied = true; sweep(true); } };
      return chosen === answer ? null : choices.filter(function (c) { return c.v === answer; })[0].el;
    }
    function steps() { return q.unit === 'minutes' ? answer / 5 : answer; }
    function pace() { return q.unit === 'minutes' ? 450 : 320; }

    function buildChoices() {
      var list, label, html;
      if (q.kind === 'day') {
        list = DAYS; label = function (d) { return d; }; html = function (d) { return svg(dayArt(DAYS.indexOf(d))) + '<span>' + d + '</span>'; };
        banner = add('div', 'lc-card', '<b>Today is ' + q.today + '.</b><b>' + (q.ask === 'tomorrow' ? 'Tomorrow is &hellip;' : 'Yesterday was &hellip;') + '</b><div class="lc-art">' + weekArt() + '</div>');
        banner.setAttribute('role', 'img'); banner.setAttribute('aria-label', 'Today is ' + q.today + '. What ' + (q.ask === 'tomorrow' ? 'is tomorrow?' : 'was yesterday?'));
      } else if (q.kind === 'compare') {
        list = ['<', '=', '>']; label = function (c) { return { '<': 'less than', '>': 'more than', '=': 'equals' }[c]; }; html = lengthChoice;
        banner = add('div', 'lc-card', '<div class="lc-art">' + compareArt() + '</div>');
        banner.setAttribute('role', 'img'); banner.setAttribute('aria-label', q.lengths[0] + ' minutes and ' + q.lengths[1] + ' minutes');
      } else {
        list = [6, 12, 24, 30, 60]; label = function (n) { return n + ' ' + q.unit; }; html = function (n) { return '<span style="font-size:1.5em">' + n + '</span>'; };
        banner = add('div', 'lc-card', '<b>' + FACT[q.ask] + '</b><div class="lc-art">' + factArt(1, ctx.helping ? steps() : 0) + '</div><b>= ? ' + q.unit + '</b>');
        banner.setAttribute('role', 'img'); banner.setAttribute('aria-label', FACT[q.ask] + '. How many ' + q.unit + '?');
      }
      list.forEach(function (c) {
        var b = btn('lc-btn lc-choice' + (q.kind === 'day' ? ' lc-day' : ''), label(c), html(c));
        b.dataset.v = c; choices.push({ v: c, el: b });
        b.addEventListener('click', function () {
          if (q.kind === 'day') { var said = list[choices.findIndex(function (c) { return c.el === b; })]; if (said) H.say(said.toLowerCase()); }
          if (locked) return;
          if (mending) {
            if (c === answer) { mark(c); return mended(); }
            wob(b); H.noise('tick'); return;
          }
          mark(c); H.noise('tick'); ctx.changed();
        });
      });
    }
    function mark(c) {
      chosen = c; choices.forEach(function (o) { o.el.classList.toggle('is-on', o.v === c); o.el.setAttribute('aria-pressed', o.v === c); });
      if (q.kind === 'day') { gapDay = c === null ? -1 : DAYS.indexOf(c); drawWeek(); }
      if (q.kind === 'compare') { sign = c; banner.querySelector('.lc-art').innerHTML = compareArt(); }
    }

    // ---- where everything goes ----
    function fitText() {
      root.querySelectorAll('.lc-card b').forEach(function (b) {
        if (b.className === 'lc-said') { b.style.fontSize = Math.max(14, Math.min(26, b.parentNode.clientWidth * .095, b.parentNode.clientHeight * .13)) + 'px'; return; }
        var c = b.parentNode, w = c.clientWidth - 14, s = Math.min(c === card ? (pictureCard ? c.clientHeight * .2 : c.clientHeight * .3) : c.clientHeight * .13, 42);
        if (c === card) s = Math.min(s, w / Math.max(6, b.textContent.length * .54) * (pictureCard ? 1 : 1.5));
        else s = Math.min(s, w / (b.textContent.length * .52) * (b.textContent.length > 24 ? 2 : 1));
        b.style.fontSize = Math.max(14, Math.floor(s)) + 'px';
      });
    }
    function layout() {
      if (dead) return;
      var a = el.getBoundingClientRect(), W = a.width, Hh = a.height, sh = innerHeight, land = W > Hh * 1.15, short_ = sh <= 500;
      var hostH = Math.min(sh * .24, 200), hostW = hostH * .63;
      if (clockQ && land) {
        var side = Math.max(short_ ? 148 : 170, W * .2);
        var R = Math.min(innerWidth * .435, sh * .355);
        var D = Math.min(Hh - 4, W - 2 * side, Math.max(1.84 * R, Hh * .88));
        var cx = W / 2, cy = Math.max(D / 2 + 2, Math.min(Hh - D / 2 - 2, sh * .465 - a.top));
        var col = cx - D / 2;                       // room each side
        at(clock, cx - D / 2, cy - D / 2, D, D);
        var cw = Math.min(col - 12, 330), ch = Math.min(Hh * (short_ ? .66 : .58), cw * (pictureCard ? .95 : .7));
        at(card, (col - cw) / 2, short_ ? 2 : Math.max(4, Hh * .06), cw, ch);
        var th = Math.min(Hh - ch - (short_ ? 8 : Hh * .09), hostH);
        at(twill, (col - th * .63) / 2, Hh - th, th * .63, th);
        var rx = W - col, bs = short_ ? 64 : Math.min(96, (col - 20) / 2);
        var used = q.kind === 'time' ? Math.min(col - 24, 250, Hh * (short_ ? .34 : .48)) : 0;
        var py = short_ ? 2 : Math.max(4, Hh * .04);
        if (q.kind === 'time') at(port, rx + (col - used) / 2, py, used, used);
        else {
          used = short_ ? 64 : bs * 1.3;
          at(pick.short, rx + col / 2 - bs - 4, py, bs, used); at(pick.long, rx + col / 2 + 4, py, bs, used);
        }
        var by = py + used + (short_ ? 8 : 22);
        at(back, rx + col / 2 - bs - 4, by, bs, bs); at(fwd, rx + col / 2 + 4, by, bs, bs);
      } else if (clockQ) {
        var bs2 = Hh < 520 ? 64 : 82, ctl = bs2 + 12;
        var top = Math.min(Hh * .27, 240), D2 = Math.min(W - 8, Hh - top - ctl - 8);
        top = Math.min(Hh - D2 - ctl - 8, 280);
        var spare = Hh - top - D2 - ctl, y = spare > 0 ? 0 : 0;
        if (q.kind === 'time') {
          var ps = Math.min(top - 6, W * .38), cw2 = Math.min(W - ps - 22, ps * 1.45), x0 = (W - cw2 - ps - 10) / 2;
          at(card, x0, y + (top - ps) / 2, cw2, ps); at(port, x0 + cw2 + 10, y + (top - ps) / 2, ps, ps);
        } else at(card, W * .1, y + 4, W * .8, top - 10);
        at(clock, (W - D2) / 2, top + spare / 2, D2, D2);
        var yy = Hh - ctl + 2;
        if (q.kind === 'time') { at(back, W / 2 - bs2 - 10, yy, bs2, bs2); at(fwd, W / 2 + 10, yy, bs2, bs2); }
        else [back, pick.short, pick.long, fwd].forEach(function (b, i) { var g = 8, x = W / 2 - (bs2 * 4 + g * 3 + 8) / 2; at(b, x + i * (bs2 + g) + (i ? 4 : 0) + (i > 2 ? 4 : 0), yy, bs2, bs2); });
        var foot = sh - a.bottom, th2 = Math.min(Math.max(foot, 76), 170);
        at(twill, 4, sh - a.top - th2 - 4, th2 * .63, th2);
      }
      if (clockQ) {
        var d = clock.offsetWidth;
        at(beam, clock.offsetLeft, clock.offsetTop, d, d);
        at(guide, clock.offsetLeft, clock.offsetTop, d, d);
        marks.forEach(function (m, i) { var p = spot(i, 88.5); at(m, clock.offsetLeft + d * p.x / 300 - 1, clock.offsetTop + d * p.y / 300 - 1, 2, 2); });
        var ss = d * .3; at(snick, Math.min(W - ss, clock.offsetLeft + d * .8), clock.offsetTop + d * .06, ss, ss);
      }
      if (ordering) layoutOrder(W, Hh, a, land);
      else if (!clockQ) layoutChoices(W, Hh, a, land);
      fitText();
    }
    function layoutOrder(W, Hh, a, land) {
      var n = names.length, ratio = q.kind === 'sort' ? 100 / 118 : 1, g = Math.max(6, Math.min(W, Hh) * .025);
      var perRow = land || n === 3 && W > Hh * .75 ? n : n === 4 ? 2 : 3;
      if (!land && n === 3) perRow = 3;
      var rows = Math.ceil(n / perRow), stack = !land && n === 3 && W < 600;
      var w, h;
      var side = land ? Math.min(100, W * .12) : 0, full = W;
      if (land && innerHeight <= 500) side = Math.max(side, 90);       // the bell sits in the corner
      W -= side * 2;
      if (stack) {   // phone, three: the places down the left, the pictures down the right
        h = Math.min((Hh - g * 4) / 3, (W - g * 3) / 2 / ratio); w = h * ratio;
        var x1 = W / 2 - w - g, x2 = W / 2 + g, y0 = (Hh - h * 3 - g * 2) / 2;
        L.slots = names.map(function (_, i) { return { x: x1, y: y0 + i * (h + g), w: w, h: h }; });
        L.tray = names.map(function (_, i) { return { x: x2, y: y0 + i * (h + g), w: w, h: h }; });
      } else {
        var between = g * 3;
        w = Math.min((W - g * (perRow + 1)) / perRow, (Hh - between - g * (rows * 2)) / (rows * 2) * ratio, 300);
        h = w / ratio;
        var total = h * rows * 2 + g * (rows - 1) * 2 + between, top = Math.max(0, (Hh - total) / 2);
        function row(y) { return names.map(function (_, i) { var r = Math.floor(i / perRow), c = i % perRow, inRow = Math.min(perRow, n - r * perRow); return { x: (W - inRow * w - (inRow - 1) * g) / 2 + c * (w + g), y: y + r * (h + g), w: w, h: h }; }); }
        L.slots = row(top); L.tray = row(top + rows * h + (rows - 1) * g + between);
      }
      L.slots.concat(L.tray).forEach(function (b) { b.x += side; });
      W = full;
      slots.forEach(function (s, i) { var b = L.slots[i]; at(s, b.x, b.y, b.w, b.h); });
      place();
      var foot = innerHeight - a.bottom, th = Math.min(Math.max(foot, 76), 170);
      if (land) { var tw = Math.min(side - 4, 120); if (tw > 40) at(twill, 2, Hh - tw / .63, tw, tw / .63); else at(twill, 2, innerHeight - a.top - 70, 44, 70); }
      else at(twill, 4, innerHeight - a.top - th - 4, th * .63, th);
    }
    function layoutChoices(W, Hh, a, land) {
      var n = choices.length, g = Math.max(6, Math.min(W, Hh) * .022), per, bh, bw;
      var full = W; if (land && innerHeight <= 500) W -= 88;       // the bell sits in the corner
      if (q.kind === 'day') per = land ? 4 : 2;
      else per = n === 3 ? 3 : (land || W > 600 ? 5 : 3);
      var rows = Math.ceil(n / per);
      bw = Math.min((W - g * (per + 1)) / per, 220);
      bh = q.kind === 'compare' ? Math.min(bw * .9, Hh * .3) : q.kind === 'day' ? Math.min(96, (Hh * (land ? .4 : .5) - g * rows) / rows) : Math.min(120, bw, Hh * .2);
      bh = Math.max(52, bh);
      var ctl = rows * bh + (rows - 1) * g, ch = Math.min(Hh - ctl - g * 3, land ? Hh * .72 : q.kind === 'compare' ? W * .62 : q.kind === 'day' ? Hh * .42 : W * 1.05);
      var cw = Math.min(W - g * 2, q.kind === 'compare' ? ch * 2.1 : q.kind === 'day' ? Math.max(ch * 1.7, 320) : ch * 1.25);
      var y0 = Math.max(0, (Hh - ch - ctl - g * 2) / 2);
      at(banner, (W - cw) / 2, y0, cw, ch);
      choices.forEach(function (c, i) {
        var r = Math.floor(i / per), k = i % per, inRow = Math.min(per, n - r * per);
        at(c.el, (W - inRow * bw - (inRow - 1) * g) / 2 + k * (bw + g), y0 + ch + g * 2 + r * (bh + g), bw, bh);
        c.el.style.fontSize = Math.max(15, Math.min(28, bw * (q.kind === 'day' ? .155 : .17), bh * .4)) + 'px';
      });
      W = full;
      var foot = innerHeight - a.bottom, th = Math.min(Math.max(foot, 76), 170), spare = (W - cw) / 2;
      if (land) { var tw = Math.min(spare - 8, hostW_(Hh)); if (tw > 40) at(twill, 4, y0 + ch - tw / .63, tw, tw / .63); else at(twill, 2, innerHeight - a.top - 70, 44, 70); }
      else at(twill, 4, innerHeight - a.top - th - 4, th * .63, th);
    }
    function hostW_(Hh) { return Math.min(130, Hh * .2); }

    if (clockQ) buildClock(); else if (ordering) buildOrder(); else buildChoices();
    layout(); drawGuide(); if (ordering && ctx.helping) light(0);
    function relayout() { layout(); later(layout, 60); }
    window.addEventListener('resize', relayout);
    later(layout, 60);

    // ---- why it is not so ----
    var note = null;
    // Make room for a note at the top or bottom of the picture, so it never covers what it explains.
    function squeeze(share, edge) { banner.style.transformOrigin = '50% ' + (edge === 'top' ? '100%' : '0'); banner.style.transform = 'scale(' + (1 - share) + ')'; }
    function hideWhy() { if (note) { note.remove(); note = null; banner.style.transform = ''; } root.querySelectorAll('.lc-why').forEach(function (e) { e.remove(); }); }
    // The lamp shines along the short hand, to where it really points.
    function shine() {
      var a = q.kind === 'time' ? t / 2 : short, s = '';
      var half = mod(a, 30) > 7 && mod(a, 30) < 23, from = Math.floor(mod(a, 360) / 30) * 30;
      if (half) s += wedge(150, 150, 112, from, from + 30, 'rgba(255,208,46,.55)');
      s += '<g transform="rotate(' + a + ' 150 150)"><path d="M144,150 L130,36 H170 L156,150 Z" fill="rgba(255,214,60,.6)"/></g>';
      function ring(n) { var b = n * Math.PI / 6; s += '<circle cx="' + (150 + 88.5 * Math.sin(b)) + '" cy="' + (150 - 88.5 * Math.cos(b)) + '" r="19" fill="none" stroke="#e4572e" stroke-width="6"/>'; }
      if (half) { ring(from / 30 || 12); ring(from / 30 + 1); } else ring(Math.round(mod(a, 360) / 30) || 12);
      beam.innerHTML = svg(s, '0 0 300 300');
    }
    function longRing(a, colour) {
      var b = a * Math.PI / 180;
      beam.innerHTML += svg('<circle cx="' + (150 + 88.5 * Math.sin(b)) + '" cy="' + (150 - 88.5 * Math.cos(b)) + '" r="21" fill="none" stroke="' + colour + '" stroke-width="6" stroke-dasharray="9 6"/>', '0 0 300 300');
      // one drawing, so both rings sit on the face
      var all = beam.querySelectorAll('svg'); if (all.length > 1) { all[0].innerHTML += all[1].innerHTML; all[1].remove(); }
    }
    // Faint hands where they should be; the child's own swing over to them and come back, ready to be moved.
    function ghostHands() {
      var art = beam.querySelector('svg'), g = document.createElementNS(art.namespaceURI, 'g');
      g.setAttribute('class', 'lc-ghost'); g.setAttribute('opacity', '.38'); art.append(g);
      [['.hb-hand-h', t / 2, q.h % 12 * 30 + q.m / 2], ['.hb-hand-m', t * 6, q.m * 6]].forEach(function (x) {
        var real = clock.querySelector(x[0]), faint = real.cloneNode(true), from = x[1], to = from + mod(x[2] - from + 180, 360) - 180;
        faint.style.transform = 'rotate(' + x[2] + 'deg)'; g.append(faint);
        var at = function (a, o) { return { transform: 'rotate(' + a + 'deg)', offset: o }; };
        move(real, [at(from, 0), at(to, .4), at(to, .7), at(from, 1)], { duration: 2400, delay: 1000, easing: 'ease-in-out' });
      });
    }
    function cardNote(one, two) {
      card.innerHTML = ferryCard() + '<b class="lc-said">' + one + '</b><b class="lc-said">' + two + '</b>';
      noted = true; fitText();
    }
    function when(i) {     // the sun or moon for a picture in the day
      var k = ['wake', 'breakfast', 'school', 'lunch', 'tea', 'bath', 'bed'].indexOf(i), x = 8 + k * 14;
      return svg('<rect width="100" height="34" rx="8" fill="#fff8ea"' + st(2) + '/><path d="M8,28 Q50,-12 92,28" fill="none"' + st(1.6) + ' stroke-dasharray="3 4"/>' + (k > 3 ? moon(x, 28 - Math.sin(Math.PI * k / 6) * 18).replace('Z', 'Z') : sun(x, 28 - Math.sin(Math.PI * k / 6) * 19, 6)), '0 0 100 34');
    }
    function why() {
      if (clockQ) {
        pose('point'); shine();
        if (q.kind === 'time') {
          longRing(q.m * 6, '#ec4b42');
          if (ctx.stop === 21 && ctx.stage === 4 || ctx.stop === 31 && ctx.stage === 1) ghostHands();
          var mine = words(hourOf(t), mod(t, 60));
          cardNote('You: ' + mine, 'Ferry: ' + wordsFor(q));
          wob(port);
          later(function () { H.say(voiceFor(q)); }, 1200);
        } else {
          longRing(answer.long, '#ec4b42');
          cardNote(wordsFor(q), q.m === 30 ? 'Short hand half way' : 'Long hand on 12');
        }
        return wait(3600);
      }
      if (q.kind === 'order') {
        var wrong = null;
        items.forEach(function (it) {
          if (it.slot < 0) return;
          var b = L.slots[it.slot], m = add('div', 'lc-why', when(it.v)), h = Math.min(b.h * .34, b.w * .34);
          at(m, b.x, b.y + b.h - h, b.w, h); m.style.zIndex = 3;
          if (it.v !== answer[it.slot]) wrong = it;
        });
        items.forEach(function (it) { if (it.slot >= 0 && it.v !== answer[it.slot]) wob(it.el); });
        return wait(3600);
      }
      if (q.kind === 'sort') { items.forEach(function (it) { if (it.slot >= 0 && it.v !== answer[it.slot]) wob(it.el); }); pose('point'); return wait(2600); }
      if (q.kind === 'compare') {
        var x = q.lengths[0], y = q.lengths[1];
        note = add('div', 'lc-card lc-why', '<b>' + x + ' ' + (x < y ? 'is less than' : x > y ? 'is more than' : 'equals') + ' ' + y + '</b>');
        var br = banner; at(note, br.offsetLeft, br.offsetTop, br.offsetWidth, Math.max(44, br.offsetHeight * .2)); note.style.zIndex = 3;
        squeeze(Math.min(.4, note.offsetHeight / br.offsetHeight + .02), 'top');
        note.firstChild.style.fontSize = Math.max(16, Math.min(30, br.offsetWidth * .06)) + 'px';
        return wait(3200);
      }
      if (q.kind === 'day') {
        var i = DAYS.indexOf(q.today);
        choices[i].el.style.background = '#ffe08a';
        choices[i].el.innerHTML = svg(dayArt(i)) + '<span>' + q.today + '</span><small>today</small>';
        wob(choices[i].el);
        note = add('div', 'lc-card lc-why', '<b>' + DAYS[(i + 6) % 7] + ' &rarr; ' + q.today + ' &rarr; ' + DAYS[(i + 1) % 7] + '</b>');
        at(note, banner.offsetLeft, banner.offsetTop + banner.offsetHeight * .7, banner.offsetWidth, banner.offsetHeight * .3); note.style.zIndex = 3;
        squeeze(.32, 'bottom');
        note.firstChild.style.fontSize = Math.max(14, Math.min(28, banner.offsetWidth * .048)) + 'px';
        return wait(3600);
      }
      return sweep(true).then(function () { return wait(800); });
    }
    // The hand goes round again, slowly, and the colour follows it.
    function sweep(counting) {
      var art = banner.querySelector('.lc-art'), n = 0, turns = q.ask === 'two-trips' ? 2 : 1;
      var counts = counting ? steps() : 0, n2 = counts || 16;
      return new Promise(function (ok) {
        (function next() {
          if (dead) return ok();
          n++; art.innerHTML = factArt(n / n2 * turns, counts ? n : 0);
          if (counts || n % 4 === 0) H.noise('tick');
          if (counts && ctx.watching) H.sayNumber(q.unit === 'minutes' ? n * 5 : n);
          if (n < n2) later(next, counts ? pace() : 180); else ok();
        })();
      });
    }

    // Turn the hands there slowly, for the reveal.
    function glide() {
      var from = { t: t, s: short, l: long }, n = 30, i = 0, to;
      if (q.kind === 'time') { var d = mod(q.h % 12 * 60 + q.m - t, 720); if (d > 360) d -= 720; to = { t: t + d }; }
      else to = { s: short + mod(answer.short - short + 180, 360) - 180, l: long + mod(answer.long - long + 180, 360) - 180 };
      clock.classList.add('is-drag');
      return new Promise(function (ok) {
        (function next() {
          if (dead) return ok();
          i++;
          if (q.kind === 'time') t = Math.round(from.t + (to.t - from.t) * i / n);
          else { short = from.s + (to.s - from.s) * i / n; long = from.l + (to.l - from.l) * i / n; }
          update();
          if (i < n) later(next, 90); else { clock.classList.remove('is-drag'); ok(); }
        })();
      });
    }

    function ferryIn() {
      var f = add('div', 'lc-ferry', H.props.ferry({ h: q.h, m: q.m }));
      var w = Math.min(el.clientWidth * .5, clock.offsetWidth * .65), h = w * 2 / 3;
      at(f, (el.clientWidth - w) / 2, el.clientHeight - h, w, h);
      move(f, [{ transform: 'translateX(' + el.clientWidth + 'px)' }, { transform: 'none' }], { duration: 1100, easing: 'ease-out' });
      H.splash();
    }

    function bellEl() { return document.querySelector('.hb-bell'); }

    return {
      goal: function () {
        if (clockQ) return card.querySelector('.lc-face') || card.querySelector('.lc-art') || card;
        if (ordering) return slots;
        return q.kind === 'fact' ? banner.querySelector('.lc-art') : banner.querySelector('.lc-gap');
      },
      match: function () {
        if (clockQ) return clock;
        if (ordering) return items.filter(function (it) { return it.slot >= 0; }).map(function (it) { return it.el; });
        return choices.filter(function (c) { return c.v === chosen; }).map(function (c) { return c.el; });
      },
      step: function () { return clockQ ? clockStep() : ordering ? orderStep() : choiceStep(); },
      answer: function () {
        if (clockQ) return moved && !busy ? value() : null;
        if (ordering) { var v = values(); return v.some(function (x) { return x === null; }) ? null : v; }
        return chosen;
      },
      right: function () {
        locked = true; hideWhy(); pose('happy'); if (scn) scn.still(false); if (ordering) light(-1);
        if (clockQ) {
          clearBeam(); ferryIn();
          H.say(['yes'].concat(voiceFor(q)));
          return wait(1900);
        }
        items.forEach(function (it, i) { move(it.el, [{ transform: 'none' }, { transform: 'translateY(-12%)' }, { transform: 'none' }], { duration: 500, delay: it.slot * 220 }); });
        if (q.kind === 'fact') { banner.lastChild.textContent = '= ' + answer + ' ' + q.unit; fitText(); }
        H.say(['yes']);
        return wait(1300);
      },
      slip: function () { locked = true; return why(); },
      mend: function () {
        locked = false;
        if (q.kind === 'order' || q.kind === 'sort') {
          root.querySelectorAll('.lc-why').forEach(function (e) { e.remove(); });
          items.forEach(function (it) { if (it.slot >= 0 && it.v !== answer[it.slot]) it.slot = -1; });
          place();
        } else if (!clockQ) {
          if (chosen !== answer) choices.forEach(function (o) { if (o.v === chosen) o.el.classList.add('is-dim'); });
          mark(null);
        }
        pose('idle');
        root.querySelectorAll('.lc-ghost').forEach(function (e) { e.remove(); });
        return new Promise(function (ok) { mending = ok; });
      },
      help: function () {
        if (clockQ && !pictureCard) { pictureCard = true; drawCard(); layout(); }
        if (q.kind === 'order') items.forEach(function (it) { if (!it.el.querySelector('.lc-tag')) { var m = make('div', 'lc-tag', when(it.v)); m.style.cssText = 'position:absolute;left:0;bottom:0;width:100%;height:30%'; it.el.append(m); } });
        if (q.kind === 'fact') sweep();
      },
      reveal: function () {
        locked = true; hideWhy();
        if (clockQ) {
          clearBeam(); pose('point');
          return wait(500).then(glide).then(function () { if (dead) return; shine(); longRing(q.m * 6, '#ec4b42'); cardNote('Ferry:', wordsFor(q)); H.say(voiceFor(q)); return wait(3000); });
        }
        if (ordering) {
          items.forEach(function (it) { it.slot = -1; }); place();
          var chain = wait(600);
          answer.forEach(function (v, k) { chain = chain.then(function () { if (dead) return; items.filter(function (it) { return it.v === v && it.slot < 0; })[0].slot = k; H.noise('tick'); place(); return wait(1100); }); });
          return chain.then(function () { return wait(1400); });
        }
        mark(answer);
        if (q.kind === 'fact') return sweep(true).then(function () { if (dead) return; banner.lastChild.textContent = '= ' + answer + ' ' + q.unit; fitText(); return wait(2500); });
        return why().then(function () { return wait(800); });
      },
      ghost: function () {
        var bell = bellEl();
        if (clockQ) {
          if (!mending && moved && Q.isRight(q, value())) return [bell];
          var mm = clock.querySelector('.hb-hand-m path');
          if (!mending) return [mm];   // where to take hold; which way to turn is the question
          if (q.kind === 'time') {
            var d = mod(q.h % 12 * 60 + q.m - t, 720);
            return [mm, d > 0 && d <= 360 ? fwd : back];
          }
          // Whichever hand is still out, and the way round to put it right.
          var w = Math.abs(mod(long - answer.long + 180, 360) - 180) > 10 ? 'long' : 'short';
          var gap = mod(w === 'long' ? answer.long - long : answer.short - short, 360);
          return [pick[w], gap <= 180 ? fwd : back];
        }
        if (ordering) {
          var v = values(), k = v.indexOf(null);
          if (k < 0) return [bell];
          var key = ctx.stop + ':' + ctx.stage;
          if (taught[key]) return [slots[k]];
          taught[key] = true;
          var it = items.filter(function (i) { return i.v === answer[k] && i.slot < 0; })[0];
          return it ? [it.el, slots[k]] : [slots[k]];
        }
        if (chosen !== null) return [bell];
        return [banner];
      },
      key: function (e) {
        if (e.key === '+' || e.key === '=') { if (clockQ) stepBy(1); }
        else if (e.key === '-') { if (clockQ) stepBy(-1); }
      },
      destroy: function () {
        dead = true; mending = null; timers.forEach(clearTimeout);
        window.removeEventListener('resize', relayout);
        if (scn && lastLight && lastLight !== 'day') sky('day');
      },
      test: {       // press the real controls
        right: function () { load(answer); },
        wrong: function () { load(q.kind === 'sort' || q.kind === 'order' ? answer.slice().reverse() : q.kind === 'fact' ? choices.filter(function (c) { return c.v !== answer; })[0].v : Q.slip(q)); },
        mend: function () { load(answer); }
      }
    };
    function load(a) {
      if (ordering) {
        items.forEach(function (it) { if (it.slot >= 0 && it.v !== a[it.slot] && !locked) it.el.click(); });
        a.forEach(function (v, k) {
          if (values()[k] === v) return;
          var it = items.filter(function (i) { return i.v === v && i.slot < 0; })[0];
          if (it) it.el.click();
        });
        return;
      }
      if (!clockQ) { choices.filter(function (c) { return c.v === a; })[0].el.click(); return; }
      function fire(type, deg, r) {
        var b = clock.getBoundingClientRect(), R = b.width / 2, x = b.left + R + R * r * Math.sin(deg * Math.PI / 180), y = b.top + R - R * r * Math.cos(deg * Math.PI / 180);
        clock.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 7, clientX: x, clientY: y }));
      }
      function drag(from, to, r) {
        fire('pointerdown', from, r);
        var d = mod(to - from + 180, 360) - 180, n = Math.max(2, Math.ceil(Math.abs(d) / 30));
        for (var i = 1; i <= n; i++) fire('pointermove', from + d * i / n, r);
        fire('pointerup', to, r);
      }
      if (q.kind === 'time') {
        var diff = mod(a.h % 12 * 60 + a.m - t, 720); if (diff > 360) diff -= 720;
        var goal = t + diff, now = t * 6, end = goal * 6;
        fire('pointerdown', mod(now, 360), .62);
        var steps = Math.max(2, Math.ceil(Math.abs(end - now) / 60));
        for (var i = 1; i <= steps; i++) fire('pointermove', mod(now + (end - now) * i / steps, 360), .62);
        fire('pointerup', mod(end, 360), .62);
        if (diff === 0) settled();
      } else {
        // Short first, out of the long hand's way.
        if (Math.abs(mod(short - a.short + 180, 360) - 180) > 1) { pick.short.click(); var n = 0; while (Math.abs(mod(short - a.short + 180, 360) - 180) > 7 && n++ < 30) stepBy(mod(a.short - short, 360) <= 180 ? 1 : -1); }
        pick.long.click(); var m = 0; while (Math.abs(mod(long - a.long + 180, 360) - 180) > 7 && m++ < 15) stepBy(mod(a.long - long, 360) <= 180 ? 1 : -1);
        if (!moved) settled();
      }
    }
  }

  // ============================================================ the pictures
  function tale(el, night) {
    var t = make('div', 'lc-tale'), box = make('div', 'lc-stagebox');
    if (night) t.append(make('div', '', '')), t.firstChild.style.cssText = 'position:absolute;inset:-20%;background:rgba(22,24,80,.72)';
    t.append(box); el.append(t);
    function at(html, x, y, w, h) { var e = make('div', '', html); e.style.cssText = 'left:' + x / 4 + '%;top:' + y / 3 + '%;width:' + w / 4 + '%;height:' + h / 3 + '%'; box.append(e); e.querySelectorAll(':scope > svg').forEach(function (s) { s.style.cssText += ';width:100%;height:100%;display:block'; }); return e; }
    return { at: at };
  }
  function pier(s) { s.at(svg('<path d="M4,6 H396 V30 H4 Z" fill="#c98d4e"' + st(4) + '/><path d="M40,30 V60 M140,30 V60 M260,30 V60 M360,30 V60"' + st(14, '#a9682f') + '/>', '0 0 400 60'), 0, 252, 400, 48); }
  function prompt(q) {
    var ids = q.kind === 'time' || q.kind === 'hands' ? ['turn'].concat(voiceFor(q)) :
      q.kind === 'day' ? [q.today.toLowerCase(), q.ask] :
      q.kind === 'order' ? ['before'] :
      q.kind === 'compare' ? ['minutes'] : q.kind === 'sort' ? ['least', 'minutes'] : ['how-many', 'minutes'];
    if (q.kind === 'fact' && q.unit === 'hours') ids = [];
    if (q.kind === 'hands') ids = voiceFor(q);
    var first = lastSaid !== q.kind; lastSaid = q.kind;
    return first ? ['lets-try'].concat(ids) : ids;
  }

  // A turn that looks or works differently has its own name, and its own show.
  function task(q) {
    if (q.kind === 'day') return q.ask;
    if (q.kind === 'fact') return q.unit;
    if (q.kind !== 'time') return q.kind;
    return q.to ? 'to' : q.m === 45 ? 'quarter-to' : q.m === 15 ? 'quarter' : played === 31 ? 'fives' : q.m ? 'half' : 'oclock';
  }
  function sample(q) {
    var name = task(q);
    function time(h, m, sh, sm) { return { kind: 'time', h: h, m: m, start: { h: sh, m: sm } }; }
    if (name === 'order') return { kind: 'order', cards: ['bed', 'wake', 'lunch'] };
    if (name === 'yesterday') return { kind: 'day', today: 'Thursday', ask: name };
    if (name === 'tomorrow') return { kind: 'day', today: 'Tuesday', ask: name };
    if (name === 'oclock') return time(3, 0, 1, 30);
    if (name === 'half') return time(2, 30, 1, 0);
    if (name === 'fives') return time(3, 20, 2, 30);
    if (name === 'quarter') return time(4, 15, 3, 30);
    if (name === 'quarter-to') return time(3, 45, 3, 30);
    // Not 10 to: the hand would stop on the 10, and a child would learn to point at the number said.
    if (name === 'to') { var x = time(3, 40, 3, 30); x.to = 20; x.toHour = 4; return x; }
    if (name === 'hands') return { kind: 'hands', h: 3, m: 30, from: { short: 45, long: 0 } };
    if (name === 'compare') return { kind: 'compare', lengths: [10, 25] };
    if (name === 'sort') return { kind: 'sort', lengths: [20, 5, 10] };
    return name === 'minutes' ? { kind: 'fact', ask: 'half-turn', unit: name } : { kind: 'fact', ask: 'one-trip', unit: name };
  }

  var played = +new URLSearchParams(location.search).get('stop');
  H.play({
    mount: mount,
    questions: Q,
    game: {
      id: 'lighthouse-clock', title: 'Lighthouse Clock', who: 'twill', nextUrl: '/maths/harbour/', place: 'lamproom',
      task: task, sample: sample, prompt: prompt, show: show,
      cover: function (el) {
        var s = tale(el);
        s.at(H.props.clock({ h: 3, m: 0, minutes: played === 31 }), 100, 0, 300, 300);
        s.at(H.who.twill({ pose: 'point', look: 'right' }), 0, 100, 124, 196);
      },
      between: function (el) {
        var s = tale(el), c = s.at(H.props.clock({ h: 12, m: 0 }), 110, 10, 260, 260);
        s.at(H.who.twill({ pose: 'happy' }), 0, 90, 130, 206);
        var mm = c.querySelector('.hb-hand-m'), hh = c.querySelector('.hb-hand-h');
        move(mm, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 2000, fill: 'both' });
        move(hh, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(30deg)' }], { duration: 2000, fill: 'both' });
        sayTick(5);
        return 2600;
      },
      finish: function (el) {
        var s = tale(el);
        var f = s.at(H.props.ferry({ h: 3, m: 0 }), 100, 60, 300, 200); pier(s);
        s.at(H.who.twill({ pose: 'happy' }), 0, 62, 124, 196);
        move(f, [{ transform: 'translateX(120%)' }, { transform: 'none' }], { duration: 2000, easing: 'ease-out', fill: 'backwards' });
      }
    }
  });
})();
