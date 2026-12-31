// Mend the Jetty: find the plank that carries the rule on; Twill walks it and it plays. Stops 3, 9, 10, 16, 23.
(function () {
  var H = window.HARBOUR, Q = window.MEND_THE_JETTY_QUESTIONS, mount = document.getElementById('game');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var params = new URLSearchParams(location.search), stop = +params.get('stop');
  if (stop && [3, 9, 10, 16, 23].indexOf(stop) < 0) { params.delete('stop'); history.replaceState(null, '', '?' + params); }

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  // ---- what is painted on the planks ----
  var INK = '#2b2250';
  function svg(inner, box) { return '<svg viewBox="' + (box || '0 0 100 100') + '" aria-hidden="true" overflow="visible">' + inner + '</svg>'; }
  function path(d, fill, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  var ART = {
    starfish: svg(path('M50 6 Q57 8 59 24 L63 37 L86 39 Q98 42 90 50 L70 63 L77 85 Q79 96 68 92 L50 78 L32 92 Q21 96 23 85 L30 63 L10 50 Q2 42 14 39 L37 37 L41 24 Q43 8 50 6 Z', '#f4883c') +
      '<g fill="#ffe0a3"><circle cx="50" cy="52" r="5"/><circle cx="50" cy="30" r="3.5"/><circle cx="71" cy="47" r="3.5"/><circle cx="29" cy="47" r="3.5"/><circle cx="63" cy="73" r="3.5"/><circle cx="37" cy="73" r="3.5"/></g>'),
    star: svg(path('M50 5 L62 36 L95 38 L69 59 L78 92 L50 73 L22 92 L31 59 L5 38 L38 36 Z', '#ffd02e', 6)),
    heart: svg(path('M50 90 C16 66 4 48 8 30 C13 8 40 6 50 28 C60 6 87 8 92 30 C96 48 84 66 50 90 Z', '#ec4f7a', 6)),
    // Turners: every one lopsided, so a flip never looks like a turn.
    flag: svg(path('M26 10 h7 v82 h-7 Z', '#d9a25a', 4) + path('M33 12 L86 28 L33 48 Z', '#ec4040')),
    boot: svg(path('M28 10 h28 v46 q34 4 36 24 v8 H28 Z', '#4da05a') + path('M28 80 h64 v10 H28 Z', '#2f6e4c', 4) + path('M25 10 h34 v12 H25 Z', '#7dcb7a', 4)),
    mitten: svg(path('M30 92 V66 Q14 60 12 46 Q12 34 22 36 Q28 38 34 46 V30 Q36 8 56 8 Q78 10 78 34 V92 Z', '#8a63d2') + path('M28 74 h52 v18 H28 Z', '#ffd02e', 4)),
    key: svg(path('M42 38 h16 v54 H42 Z M58 62 h24 v11 H58 Z M58 80 h16 v11 H58 Z', '#ffc737', 4.5) + '<circle cx="50" cy="26" r="18" fill="#ffc737" stroke="' + INK + '" stroke-width="5"/><circle cx="50" cy="26" r="7" fill="#fff8ea" stroke="' + INK + '" stroke-width="4"/>'),
    sock: svg(path('M26 8 h30 v44 L86 68 Q96 78 88 88 Q80 96 68 90 L30 70 Q26 66 26 58 Z', '#2f9e8f') + path('M26 8 h30 v14 H26 Z', '#fff8ea', 4) + path('M70 60 Q92 70 88 88 Q80 96 68 90 Q64 74 70 60 Z', '#ffd02e', 4))
  };
  var SHELL = { scallop: 'scallop', cone: 'auger', snail: 'spiral', cockle: 'mussel' };
  function art(name) {
    if (ART[name]) return ART[name];
    if (SHELL[name]) return H.props.shell({ kind: SHELL[name] });
    return H.props.shape({ kind: name });
  }
  function number(n) { return { v: n, label: 'plank ' + n }; }
  function named(n) { return { v: n, mark: art(n), label: n }; }
  function turned(shape, d, at) {       // 'flip' is the mirror image, standing where the right one would
    if (d === 'flip') return { v: d, mark: ART[shape], turn: 'rotate(' + at + 'deg) scaleX(-1)', label: shape + ', flipped over' };
    return { v: d, mark: ART[shape], turn: 'rotate(' + d + 'deg)', label: shape + ' turned ' + d / 90 + ' quarter turns' };
  }

  // The little signs under planks that show the rule.
  var DOTS = [['#2b7fd0', '<circle cx="10" cy="10" r="8"/>'], ['#f08a24', '<rect x="2.5" y="2.5" width="15" height="15" rx="2"/>'], ['#8a63d2', '<path d="M10 1.5 L19 17.5 H1 Z"/>']];
  function dot(letter) { var d = DOTS[letter.charCodeAt(0) - 65]; return svg('<g fill="' + d[0] + '" stroke="' + INK + '" stroke-width="2">' + d[1] + '</g>', '0 0 20 20'); }
  var shown = {};
  function chip(inner) { return '<span class="mj-chip">' + inner + '</span>'; }
  function arrow(cw) { return svg('<g' + (cw ? '' : ' transform="matrix(-1 0 0 1 20 0)"') + '><path d="M4 11 A6.5 6.5 0 1 1 11 17" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M.5 8 L4 13.5 L8.5 9 Z" fill="' + INK + '"/></g>', '0 0 20 20'); }

  // ---- the xylophone: bigger numbers, higher notes ----
  function note(rank) {
    var ac = H.audio(), out = H.audioOut && H.audioOut();
    if (!ac || !out || H.muted()) return;
    var f = 392 * Math.pow(2, (12 * Math.floor(rank / 5) + [0, 2, 4, 7, 9][rank % 5]) / 12), t = ac.currentTime;
    [[1, .4, .6], [4, .1, .15]].forEach(function (p) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f * p[0];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(p[1], t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + p[2]);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + p[2] + .05);
    });
  }

  // ---- one question ----
  function setUp(q) {
    if (q.kind === 'fog') return { fog: { lo: q.lo, hi: q.hi }, loose: [number(q.n)] };
    if (q.kind === 'pattern') {
      var o = { loose: q.planks.map(named), reuse: true, unit: q.type.length };
      if (q.task === 'copy') { o.model = q.row.map(named); o.slots = q.row.map(function () { return null; }); }
      else if (q.task === 'own') {
        o.slots = Array.from({ length: q.length }, function () { return null; });
        o.sign = '<div class="mj-recipe" role="img" aria-label="Make this pattern">' + o.slots.map(function (_, i) { return dot(q.type[i % q.type.length]); }).join('') + '</div>';
      } else o.slots = q.row.map(function (x) { return x === null ? null : named(x); });
      return o;
    }
    if (q.kind === 'turn') {
      var right = Q.answer(q)[0];
      return { slots: q.row.map(function (d) { return d === null ? null : turned(q.shape, d); }), loose: q.planks.map(function (d) { return turned(q.shape, d, right); }) };
    }
    var row = q.kind === 'near' ? (q.ask === 'before' ? [null, q.n] : [q.n, null]) : q.row;
    return { slots: row.map(function (n) { return n === null ? null : number(n); }), loose: q.planks.map(number) };
  }

  // One name for each kind of turn that looks or works differently.
  function task(q) {
    if (q.kind === 'pattern') return q.task === 'copy' || q.task === 'own' ? q.task : 'pattern';
    if (q.kind === 'gap') return Math.abs(q.step) === 1 ? 'ones' : 'steps';
    if (q.kind === 'fog' && q.hi !== 20) return q.hi === 100 ? 'fog-tens' : 'fog-on';
    return q.kind === 'near' ? 'near-' + q.ask : q.kind;
  }
  // The small, clear one the character shows.
  function sample(q) {
    var t = task(q);
    if (q.kind === 'pattern') {
      var a = q.planks[0], b = q.planks[1], o = { kind: 'pattern', task: t === 'pattern' ? 'continue' : t, type: 'AB', planks: q.planks };
      if (t === 'own') o.length = 4; else o.row = t === 'copy' ? [a, b, a, b] : [a, b, a, b, null];
      return o;
    }
    if (t === 'ones') return { kind: 'gap', row: [1, 2, 3, null, 5], gaps: [3], step: 1, planks: [6, 4, 0, 8, 7] };
    if (t === 'steps') return { kind: 'gap', row: [2, 4, 6, null, 10], gaps: [3], step: 2, planks: [12, 8, 7, 14, 0] };
    if (q.kind === 'near') return { kind: 'near', n: 5, ask: q.ask, planks: [3, 6, 9, 4, 7] };
    // Count in ones from nought, in tens to a hundred, or on from the first post.
    if (q.kind === 'fog') return t === 'fog-tens' ? { kind: 'fog', lo: 0, hi: 100, n: 30, tol: 5 } : t === 'fog-on' ? { kind: 'fog', lo: 20, hi: 30, n: 24, tol: 1 } : { kind: 'fog', lo: 0, hi: 20, n: 5, tol: 1 };
    return { kind: 'turn', shape: 'flag', dir: 'cw', row: [0, 90, 180, null, 0], planks: [0, 90, 180, 270, 'flip'] };
  }

  var said = '', turn = 0;

  function show(el, q, ctx) {
    var root = make('div', 'mj'), serial = ++turn, mending = null, o = setUp(q), l, showing = false;
    var bell = document.querySelector('.hb-bell'), own = q.kind === 'pattern' && q.task === 'own';
    var isFog = q.kind === 'fog', single = q.kind === 'near' || isFog, answer = Q.answer(q);
    var holes = isFog ? [] : o.slots.map(function (s, i) { return s ? -1 : i; }).filter(function (i) { return i >= 0; });
    var rowValues = q.kind === 'pattern' ? q.planks : q.kind === 'turn' ? [0, 90, 180, 270] :
      isFog ? [] : o.slots.map(function (s) { return s && s.v; }).concat(answer).filter(function (v) { return v !== null; }).sort(function (a, b) { return a - b; });
    el.append(root);
    if (ctx.scene) ctx.scene.still(true);
    // WATCH ME and YOUR TURN: the rule is read along before the plank goes in, and the gap shows what it wants.
    var guided = !!(ctx.watching || ctx.helping), read = 0, pointed = -1, clue = null, marks = null, timers = [];
    var track = [];
    if (guided && q.kind === 'near') {
      for (var t = Math.max(0, q.n - 4); t <= q.n + 1; t++) track.push(t);
      o.sign = '<div class="mj-track">' + track.map(function (n) { return '<span>' + n + '</span>'; }).join('') + '</div>';
    }
    function soon(ms, fn) { timers.push(setTimeout(function () { if (serial === turn) fn(); }, ms)); }
    function sound(spec) {
      if (!spec) return;
      var r = rowValues.indexOf(spec.v);
      note(r >= 0 ? r : spec.v === 'flip' ? 0 : typeof spec.v === 'number' ? rowValues.filter(function (v) { return v < spec.v; }).length : 0);
    }
    o.onPick = function (spec) { sound(spec); if (typeof spec.v === 'number' && q.kind !== 'turn') H.sayNumber(spec.v); };
    o.onChange = function () {
      var v = current();
      if (mending) {
        // Make your own has many right rows, so the child rings to have it looked at.
        if (own) { if (bell) bell.classList.toggle('is-ready', v !== null); }
        else if (v !== null && Q.isRight(q, v)) return mended();
        else bounce();
      }
      tidyClue();
      ctx.changed();
    };
    l = H.line(root, o);

    function all(sel) { return [].slice.call(l.el.querySelectorAll(sel)); }
    function row() { return all('.hl-plank:not(.hl-loose):not(.hl-home)'); }
    function cells() { return all('.mj-track span'); }
    function chips() {
      if (q.kind === 'pattern') return o.slots.map(function (_, i) { return chip(dot(q.type[i % q.type.length])); });
      if (q.kind === 'turn') return o.slots.map(function (_, i) { return i ? chip(arrow(q.dir === 'cw')) : null; });
      var by = q.kind === 'near' ? 1 : q.step;
      return o.slots.map(function (_, i) { return i ? chip((by > 0 ? '+' : '&minus;') + Math.abs(by)) : null; });
    }
    // A pale copy of the plank that belongs, standing in the gap.
    function showClue() {
      var h = l.holes()[0], v = [].concat(answer)[0];
      if (clue) clue.remove();
      clue = make('div', 'mj-clue', q.kind === 'turn' ? '<span style="transform:rotate(' + v + 'deg)">' + ART[q.shape] + '</span>' :
        q.kind === 'pattern' ? '<span>' + art(v) + '</span>' : '<b>' + v + '</b>');
      clue.style.cssText = 'left:' + h.offsetLeft + 'px;top:' + h.offsetTop + 'px;width:' + h.offsetWidth + 'px;height:' + h.offsetHeight + 'px';
      l.el.append(clue);
    }
    function tidyClue() { if (clue) clue.hidden = l.values()[0] !== null; }
    function bob(e) { move(e, [{ translate: '0 0' }, { translate: '0 -18%' }, { translate: '0 0' }], { duration: 420 }); }
    function spin(e, to) {
      var by = q.dir === 'cw' ? 90 : -90;
      move(e, [{ transform: 'rotate(' + (to - by) + 'deg)' }, { transform: 'rotate(' + to + 'deg)' }], { duration: 600, easing: 'ease-in-out' });
    }
    // Plank i read: it hops and chimes (a flag turns into it), and its sign appears underneath.
    function readPlank(i) {
      var p = row()[i], spec = o.slots[i], gap = !spec;
      read = i + 1;
      l.under(chips().slice(0, read));
      if (gap) showClue();
      bob(gap ? clue : p);
      if (q.kind === 'turn') spin((gap ? clue : p).querySelector(gap ? 'span' : '.hl-mark'), gap ? answer[0] : q.row[i]);
      var v = gap ? [].concat(answer)[0] : spec.v;
      sound({ v: v });
      if (q.kind === 'gap') H.sayNumber(v);
    }
    function light(i) { var c = cells()[i]; c.classList.add('is-lit'); bob(c); H.sayNumber(track[i]); }
    // Marks along the water, counting on from the first post.
    function pips() {
      var w = l.water, list = [], by = q.hi - q.lo > 20 ? 10 : 1;
      for (var i = by; i <= q.n - q.lo; i += by) {
        var d = make('span', 'mj-pip', String(q.lo + i));
        d.style.left = w.offsetLeft + 12 + i / (q.hi - q.lo) * (w.offsetWidth - 24) + 'px';
        // Too close together on a phone: every other one steps down.
        d.style.top = w.offsetTop + w.offsetHeight * .6 + ((w.offsetWidth - 24) / (q.hi - q.lo) * by < 30 && i / by % 2 === 0 ? 28 : 0) + 'px';
        d.style.visibility = 'hidden'; l.el.append(d); list.push(d);
      }
      return list;
    }
    // Clues already there for the child's own practice turn.
    function allClues() {
      if (isFog) { marks = pips(); marks.forEach(function (d) { d.style.visibility = ''; }); }
      else if (q.kind === 'near') {
        cells().forEach(function (c, i) { if (track[i] <= q.n || track[i] === answer) c.classList.add('is-lit'); if (track[i] === answer) c.classList.add('is-it'); });
        l.under(q.ask === 'before' ? [chips()[1], null] : chips()); showClue();
      } else if (q.task !== 'copy') {
        l.under(chips());
        if (holes.length === 1) showClue();
      }
    }
    if (ctx.helping) soon(60, allClues);

    // What belongs in gap h, given what is already laid (a row of their own may start with any shell).
    function belongs(h) {
      if (!own) return [].concat(answer)[h];
      var v = l.values(), u = q.type.length, letter = q.type[h % u], used = [];
      for (var i = 0; i < v.length; i++) if (v[i] !== null && i !== h) {
        if (q.type[i % u] === letter) return v[i];
        used.push(v[i]);
      }
      return q.planks.filter(function (p) { return used.indexOf(p) < 0; })[0];
    }
    // What the character looks at before each plank goes in.
    function lookFirst() {
      if (isFog) {
        if (marks) return null;
        marks = pips();
        return { el: row()[0], to: marks[marks.length - 1], ms: 600 + marks.length * 420, act: function () {
          marks.forEach(function (d, i) { soon(200 + i * 420, function () { d.style.visibility = ''; bob(d); H.sayNumber(+d.textContent); }); });      // what the mark says
        } };
      }
      if (q.kind === 'near') {
        var here = track.indexOf(q.n), there = track.indexOf(answer);
        if (read === 0) return { el: cells()[0], to: cells()[here], ms: 500 + (here + 1) * 420, act: function () {
          read = 1;
          for (var i = 0; i <= here; i++) (function (i) { soon(150 + i * 420, function () { light(i); }); })(i);
        } };
        if (read === 1) return { el: cells()[here], to: cells()[there], ms: 1100, act: function () {
          read = 2; light(there); cells()[there].classList.add('is-it');
          l.under(q.ask === 'before' ? [chips()[1], null] : chips()); showClue();
        } };
        return null;
      }
      if (q.task === 'copy' || own) {
        var h = l.values().indexOf(null);
        if (h < 0 || pointed >= h) return null;
        var from = own ? all('.mj-recipe svg')[h] : all('.hl-model')[h];
        if (own && !read) { read = 1; l.under(chips()); }
        return { el: from, ms: 120, act: function () {
          pointed = h; bob(from);
          var want = belongs(h); sound(o.loose.filter(function (s) { return s.v === want; })[0]);
        } };
      }
      if (read >= o.slots.length) return null;
      var i = read;
      return { el: row()[i], ms: 250, act: function () { readPlank(i); } };
    }

    function mended() { var done = mending; mending = null; l.lock(); if (done) done(); }
    // The bell while mending a row of their own: right finishes; wrong shows why, and they try again.
    function look() {
      var v = current();
      if (!own || !mending || showing || v === null) return;
      if (bell) { bell.classList.remove('is-ready', 'is-ringing'); void bell.offsetWidth; bell.classList.add('is-ringing'); }
      H.ding();
      if (Q.isRight(q, v)) return mended();
      showing = true; l.lock(); H.say('lets-look');
      why(v).then(function () {
        if (serial !== turn) return;
        showing = false; l.stand(0); l.lock(false); ctx.changed();
      });
    }
    function ringKey(e) { if (e.key === 'b' && !e.repeat) look(); }
    if (own) { if (bell) bell.addEventListener('click', look); window.addEventListener('keydown', ringKey); }
    function current() {
      var v = l.values();
      if (v.some(function (x) { return x === null; })) return null;
      return single ? v[0] : v;
    }
    // While mending, a plank that does not belong bobs straight back.
    function bounce() {
      if (isFog) { if (l.values()[0] !== null) { l.lock(); setTimeout(function () { if (serial === turn) { l.cover(true); l.lock(false); } }, 900); } return; }
      var want = [].concat(answer);
      l.values().forEach(function (v, h) {
        if (v === null || v === want[h]) return;
        l.wobble(h);
        setTimeout(function () { if (serial === turn && mending && l.values()[h] === v) l.empty(h); }, 600);
      });
    }
    // The first hole holding something that does not fit.
    function wrongHole(a) {
      var list = [].concat(a), want = [].concat(answer);
      if (q.kind === 'pattern' && q.task === 'own') {
        var first = {};
        for (var i = 0; i < list.length; i++) {
          var letter = q.type[i % q.type.length];
          if (first[letter] === undefined) {
            if (Object.keys(first).some(function (k) { return first[k] === list[i]; })) return i;
            first[letter] = list[i];
          } else if (first[letter] !== list[i]) return i;
        }
        return list.length - 1;
      }
      var h = 0; while (h < list.length - 1 && list[h] === want[h]) h++;
      return h;
    }
    function rule() {
      if (isFog) return l.halfway();
      if (q.kind === 'pattern') return l.under(o.slots.map(function (_, i) { return chip(dot(q.type[i % q.type.length])); }));
      if (q.kind === 'turn') return l.under(o.slots.map(function (_, i) { return i ? chip(arrow(q.dir === 'cw')) : null; }));
      var step = q.kind === 'near' ? 1 : q.step;
      l.under(o.slots.map(function (_, i) { return i ? chip((step > 0 ? '+' : '&minus;') + Math.abs(step)) : null; }));
    }
    // Twill strides to plank `end`, counting or chiming as he goes.
    function stroll(end, a) {
      var chain = Promise.resolve(), all = [].concat(a);
      o.slots.slice(0, end).forEach(function (spec, i) {
        chain = chain.then(function () {
          if (serial !== turn) return;
          var s = spec || { v: all[holes.indexOf(i)] };
          l.stand(i); sound(s);
          var said = q.kind === 'gap' || q.kind === 'near' ? Promise.race([H.sayNumber(s.v), wait(1500)]) : null;
          return Promise.all([said, wait(550)]);
        });
      });
      return chain;
    }

    // Walk to the plank that does not fit; it goes back to the sea and Twill's foot finds the gap.
    function why(a) {
      var h = wrongHole(a), i = holes[h], w = [].concat(a)[h];
      rule();
      return stroll(i, a).then(function () {
        if (serial !== turn) return;
        if (q.kind !== 'gap' && q.kind !== 'near') {
          l.wobble(h);
          return wait(800).then(function () { if (serial !== turn) return; l.empty(h); l.fall(h); H.splash(); return wait(1300); });
        }
        l.fall(h); H.splash();
        // The wrong plank swims to its real home, next to the number one before it.
        var down = q.step < 0, pair = w === 0 ? [0, 1] : down ? [w, w - 1] : [w - 1, w];
        l.home(h, pair.map(number), pair.indexOf(w));
        return wait(900).then(function () { if (serial === turn) H.say(H.numberIds(w)); return wait(1500); });
      });
    }

    return {
      answer: current,
      right: function () {
        l.lock();
        if (clue) clue.remove();
        all('.mj-pip').forEach(function (d) { d.remove(); });
        if (ctx.scene) ctx.scene.still(false);
        if (isFog) {
          return l.lift(q.n, false).then(function () {
            if (serial !== turn) return;
            return l.walkFog(q.n, note);
          }).then(function () { if (serial === turn) H.say([turn % 2 ? 'yes' : 'brilliant'].concat(H.numberIds(q.n))); return wait(900); });
        }
        l.under([]);
        return wait(250).then(function () { return l.walk(function (i, spec) { sound(spec); }); }).then(function () {
          if (serial !== turn) return;
          H.say(turn % 2 ? 'yes' : 'brilliant');
          return wait(500);
        });
      },
      slip: function (a) {
        l.lock();
        if (isFog) return l.lift(q.n, true).then(function () { return wait(2200); });
        return why(a);
      },
      mend: function () {
        if (isFog) l.cover(true);
        else {
          var want = [].concat(answer), keep = l.values(), bad = wrongHole(current() || keep);
          if (own) l.empty(bad);
          else keep.forEach(function (v, h) { if (v !== want[h]) l.empty(h); });
          if (keep[bad] === null) l.empty(bad);       // the one that swam away
          l.stand(0);
        }
        l.lock(false);
        return new Promise(function (ok) { mending = ok; });
      },
      help: rule,
      goal: function () {
        if (isFog) return [l.looseEls()[0].style.visibility === 'hidden' ? row()[2] : l.looseEls()[0]];
        if (q.task === 'copy') return all('.hl-model');
        if (own) return all('.mj-recipe');
        return l.holes();
      },
      match: function () { return isFog ? [row()[2]] : row(); },
      step: function () {
        if (ctx.watching) { var m = lookFirst(); if (m) return m; }
        var v = l.values(), h;
        if (isFog) {
          if (v[0] !== null) return Q.isRight(q, v[0]) ? null : row()[2];
          if (!marks) return false;
          var at = marks[marks.length - 1];
          return { el: at, act: function () {
            var r = l.water.getBoundingClientRect(), x = at.getBoundingClientRect();
            l.water.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x.left + x.width / 2, clientY: r.top + r.height / 2 }));
          } };
        }
        for (h = 0; h < v.length; h++) if (v[h] !== null && v[h] !== belongs(h)) return l.holes()[h];
        h = l.holes().findIndex(function (e, i) { return v[i] === null && e.classList.contains('is-aim'); });
        if (h < 0) h = v.indexOf(null);
        if (h < 0) return null;
        var want = belongs(h);
        return l.looseEls()[o.loose.findIndex(function (s) { return s.v === want; })];
      },
      // Four slips: the whole answer, one plank at a time, then Twill walks it.
      reveal: function () {
        var chain = wait(600);
        l.lock();
        if (isFog) {
          l.cover();
          return chain.then(function () { return wait(600); }).then(function () { if (serial === turn) return l.lift(q.n, false); })
            .then(function () { if (serial === turn) { H.say(H.numberIds(q.n)); return l.walkFog(q.n, note); } })
            .then(function () { return wait(1500); });
        }
        var want = [].concat(answer);
        rule();
        l.values().forEach(function (v, h) { if (v !== null) l.empty(h); });
        l.stand(0);
        want.forEach(function (v, h) {
          chain = chain.then(function () {
            if (serial !== turn) return;
            l.stand(holes[h]); l.fill(h, v);
            return wait(Math.min(1200, 6000 / want.length));
          });
        });
        return chain.then(function () { if (serial === turn) return l.walk(function (i, spec) { sound(spec); }); })
          .then(function () { return wait(1200); });
      },
      ghost: function () {
        if ((!mending || own) && current() !== null) return [bell];
        // Show the move once a stage with a plank that fits; after that point at the gap, never at a wrong plank.
        var some = l.looseEls()[turn % o.loose.length], key = ctx.stop + ':' + ctx.stage, fits = [].concat(answer);
        if (isFog) return [some, l.water];
        var at = l.values().indexOf(null);
        var hole = l.holes()[at < 0 ? 0 : at];
        if (own) return [some, hole];
        if (shown[key]) return [hole];
        shown[key] = true;
        var good = o.loose.findIndex(function (s) { return s.v === fits[at < 0 ? 0 : at]; });
        return good < 0 ? [hole] : [l.looseEls()[good], hole];
      },
      key: function (e) {
        if (e.key !== 'Backspace' || isFog) return;
        var v = l.values(), h = v.length - 1;
        while (h >= 0 && v[h] === null) h--;
        if (h >= 0) { l.empty(h); ctx.changed(); }
        e.preventDefault();
      },
      destroy: function () {
        turn++; mending = null; timers.forEach(clearTimeout); l.destroy();
        if (bell) bell.removeEventListener('click', look);
        window.removeEventListener('keydown', ringKey);
      },
      test: {
        right: function () { load(answer); },
        wrong: function () {
          var a = Q.slip(q), no = q.kind === 'gap' || q.kind === 'near' ? q.planks.filter(function (p) { return [].concat(answer).indexOf(p) < 0; })[0] : null;
          // A plank can only be in one place; and 0 and 30 have no other neighbour afloat.
          if (q.kind === 'gap') a = answer.slice(0, -1).concat(no);
          if (q.kind === 'near' && q.planks.indexOf(a) < 0) a = no;
          load(a);
        },
        mend: function () { load(answer); if (own) bell.click(); }
      }
    };
    // Press the real planks.
    function load(a) {
      if (isFog) {
        var r = l.water.getBoundingClientRect(), x0 = r.left + 12, wide = r.width - 24;
        l.water.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x0 + (a - q.lo) / (q.hi - q.lo) * wide, clientY: r.top + r.height / 2 }));
        return;
      }
      [].concat(a).forEach(function (v, h) {
        if (l.values()[h] === v) return;
        l.holes()[h].click();
        l.looseEls()[o.loose.findIndex(function (s) { return s.v === v; })].click();
      });
    }
  }

  // ---- the pictures ----
  var PLAIN = { 3: ['scallop', 'cone', 'scallop', 'cone', 'scallop'], 9: [1, 2, 3, 4, 5], 10: [98, 99, 100, 101, 102], 16: [10, 20, 30, 40, 50], 23: [3, 6, 9, 12, 15] };
  function plank(v, state) {
    var num = typeof v === 'number';
    return H.props.plank({ text: num ? v : undefined, state: state }) + (num || v == null ? '' : '<span class="hl-mark">' + art(v) + '</span>');
  }
  // A jetty 500 units wide in a box of 500 x 350. holes: planks not there.
  function jetty(el, stop, holes) {
    var t = make('div', 'mj-tale'), box = make('div', 'mj-jetty'), row = PLAIN[stop] || PLAIN[9];
    t.append(box); el.append(t);
    function at(e, x, y, w, h) { e.style.cssText = 'left:' + x / 5 + '%;top:' + y / 3.5 + '%;width:' + w / 5 + '%;height:' + h / 3.5 + '%'; box.append(e); return e; }
    row.forEach(function (_, i) { at(make('div', '', H.props.post()), 36 + i * 96, 210, 44, 140); });
    var planks = row.map(function (v, i) { return at(make('div', '', holes.indexOf(i) < 0 ? plank(v) : H.props.plank({ state: 'gap' })), 12 + i * 96, 150, 92, 129); });
    function twill(i, pose, look) {
      var w = at(make('div', '', H.who.twill({ pose: pose, look: look })), 12 + i * 96 - 2, 3, 100, 158);
      return w;
    }
    function loose(v, x, y) { return at(make('div', '', plank(v, 'afloat')), x, y, 80, 112); }
    return { box: box, row: row, planks: planks, twill: twill, loose: loose };
  }
  function chime(j, n, gap, t) {
    for (var i = 0; i < n; i++) (function (i) { setTimeout(function () { if (j.box.isConnected) note(i); }, t + i * gap); })(i);
  }
  // He arrives where he is drawn, having strided `planks` planks.
  function walkAcross(j, w, ms, delay, planks) {
    var n = planks * 2;
    move(w, Array.from({ length: n + 1 }, function (_, k) { return { transform: 'translate(' + (k - n) * 48 + '%,' + (k % 2 ? -5 : 0) + '%)' }; }), { duration: ms, delay: delay || 0, fill: 'backwards' });
  }

  function prompt(q) {
    var ids = q.kind === 'fog' ? H.numberIds(q.n).concat('where-does-it-go') :
      q.kind === 'near' ? [q.ask].concat(H.numberIds(q.n)) :
      q.kind === 'turn' ? ['turn', q.dir === 'cw' ? 'clockwise' : 'anticlockwise'] :
      q.kind === 'pattern' ? [q.task === 'copy' ? 'make-it-match' : q.task === 'own' ? 'your-turn' : 'where-does-it-go'] :
      q.step < 0 ? ['backwards', 'where-does-it-go'] : ['where-does-it-go'];
    var first = said !== q.kind; said = q.kind;
    return first ? ['lets-try'].concat(ids) : ids;
  }

  document.addEventListener('harbour:surprise', function () { H.noise('splash'); });
  var played = +new URLSearchParams(location.search).get('stop');

  H.play({
    mount: mount,
    questions: Q,
    game: {
      id: 'mend-the-jetty', title: 'Mend the Jetty', who: 'twill', nextUrl: '/maths/harbour/',
      task: task,
      sample: sample,
      prompt: prompt,
      show: show,
      cover: function (el) {
        var j = jetty(el, played || 9, [3]);
        j.twill(0, 'idle', 'right');
        j.loose(j.row[3], 300, 238);
      },
      between: function (el, stop) {
        var j = jetty(el, stop, []), w = j.twill(4, 'idle', 'ahead');
        walkAcross(j, w, 1800, 200, 4); chime(j, 5, 360, 300);
        return 2600;
      },
      finish: function (el, stop) {
        var j = jetty(el, stop, []), w = j.twill(2, 'happy', 'ahead');
        chime(j, 5, 260, 900);
        j.planks.forEach(function (p, i) { move(p, [{ transform: 'none' }, { transform: 'translateY(12%)' }, { transform: 'none' }], { duration: 260, delay: 900 + i * 260 }); });
      }
    }
  });
})();
