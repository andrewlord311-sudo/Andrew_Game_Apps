// All Aboard: read the flag, load that many Bobs, ring the bell. Stop 1.
(function () {
  var H = window.HARBOUR, mount = document.getElementById('game');
  var asked = new URLSearchParams(location.search).get('stop');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function make(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function move(el, frames, opt) { if (!calm.matches && el && el.animate) return el.animate(frames, opt); }

  // Stops 5, 11 and 22 are still to be built.
  if (asked && asked !== '1') {
    document.documentElement.classList.add('hb-page');
    var stage = make('div', 'hb-stage');
    var shut = make('div', 'aa-shut hb-card', '<div class="aa-shut-pic">' + H.who.dollop({ pose: 'oops' }) + '</div>' +
      '<h1 class="hb-title">Not open yet</h1><p>Dollop is still getting this boat ready.</p>' +
      '<a class="hb-btn hb-btn--go" href="?stop=1">Play &#9654;</a>');
    stage.append(shut); mount.append(stage);
    if (H.scene) H.scene(stage);
    return;
  }
  if (!asked) { var params = new URLSearchParams(location.search); params.set('stop', '1'); history.replaceState(null, '', '?' + params); }

  var HULLS = ['#e8503f', '#2f9e8f', '#8a63d2'];   // a new boat for each stage

  var DICE = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[24, 24], [50, 50], [76, 76]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[24, 24], [76, 24], [50, 50], [24, 76], [76, 76]] };
  function dots(n, layout) {
    var row = layout === 'row';
    var at = row ? DICE[n].map(function (_, i) { return [50 + (i - (n - 1) / 2) * 30, 22]; }) : DICE[n];
    return '<svg viewBox="' + (row ? '-24 0 148 44' : '4 4 92 92') + '" aria-hidden="true">' + at.map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (row ? 12 : 11) + '" fill="#2b2250"/>';
    }).join('') + '</svg>';
  }
  function bobsAt(n, layout) {
    var at = layout === 'row' ? DICE[n].map(function (_, i) { return [50 + (i - (n - 1) / 2) * 19.5, 50]; })
      : DICE[n].map(function (p) { return [50 + (p[0] - 50) * .94, 50 + (p[1] - 50) * .94]; });
    var w = layout === 'row' ? 20 : 31;
    return at.map(function (p) {
      return '<span style="left:' + (p[0] - w / 2) + '%;top:' + (p[1] - w * .53) + '%;width:' + w + '%;height:' + w * 1.07 + '%">' + H.bob() + '</span>';
    }).join('');
  }

  // A boat with Bobs in it, for the pictures (story, first and last screens).
  function picture(aboard, glow, colour) {
    var art = H.boat({ glow: glow || [], colour: colour });
    var box = make('div', 'aa-boat', art.svg);
    for (var i = 0; i < 10; i++) {
      var s = art.seat(i), b = make('span', 'aa-sit', i < aboard ? H.bob() : '');
      b.style.cssText = 'left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%;height:' + s.h + '%';
      box.append(b);
    }
    return box;
  }
  function who(pose, cls) { return make('div', cls, H.who.dollop({ pose: pose })); }
  function flag(inner, cls) { return make('div', 'aa-flag ' + (cls || ''), '<i></i><div class="aa-cloth">' + inner + '</div>'); }
  function tableau(el) { var t = make('div', 'aa-tale'); el.append(t); return t; }

  // Where something on the quay is, as a shift from where it ends up.
  function fromQuay(el, t, x) {
    var r = el.getBoundingClientRect(), box = t.getBoundingClientRect();
    return { x: box.left + box.width * x - r.left - r.width / 2, y: box.bottom - box.height * .06 - r.bottom, up: box.height * .2 };
  }
  function jump(el, t, x, opt) {
    var d = fromQuay(el, t, x);
    move(el, [{ transform: 'translate(' + d.x + 'px,' + d.y + 'px)' }, { transform: 'translate(' + d.x / 2 + 'px,' + (d.y / 2 - d.up) + 'px)' }, { transform: 'none' }], opt);
  }

  // Wordless beats. The page as drawn is how each beat ends, so it still reads with motion off.
  var story = [
    { noise: 'dollop', ms: 4000, draw: function (el) {
      var t = tableau(el), ship = make('div', 'aa-ship');
      ship.append(picture(9), who('happy', 'aa-captain'));
      t.append(ship);
      move(ship, [{ transform: 'none' }, { transform: 'translateX(-3%)', offset: .15 }, { transform: 'translateX(0)', offset: .45 }, { transform: 'translateX(130%)' }],
        { duration: 4000, fill: 'forwards', easing: 'ease-in' });
    } },
    { noise: 'bob', ms: 4000, draw: function (el) {
      var t = tableau(el), far = make('div', 'aa-ship aa-far'), left = make('div', 'aa-left', H.bob({ look: 'worried', suitcase: true }));
      far.append(picture(9, [9]));
      t.append(far, left);
      move(far, [{ transform: 'translateX(-12%) scale(.92)' }, { transform: 'none' }], { duration: 2500, easing: 'ease-out' });
      move(left, [{ transform: 'translateY(0)' }, { transform: 'translateY(-18%)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 1200, iterations: 3 });
    } },
    { ms: 4200, draw: function (el) {
      var t = tableau(el), ship = make('div', 'aa-ship'), boat = picture(10), captain = who('happy', 'aa-captain');
      ship.append(boat, captain); t.append(ship);
      move(ship, [{ transform: 'translateX(130%)' }, { transform: 'none' }], { duration: 1300, easing: 'ease-out', fill: 'backwards' });
      // The last Bob hops into the empty seat; then Dollop hops into the empty space by the funnel.
      jump(boat.querySelectorAll('.aa-sit')[9], t, .2, { duration: 800, delay: 1400, fill: 'backwards' });
      jump(captain, t, .82, { duration: 900, delay: 2400, fill: 'backwards' });
      setTimeout(function () { if (t.isConnected) H.noise('dollop'); }, 3200);
    } },
    { ms: 5500, draw: function (el) {
      var t = tableau(el), ship = make('div', 'aa-ship'), boat = picture(5);
      var up = flag(dots(5, 'dice'), 'aa-rise');
      ship.append(boat); t.append(ship, up, who('point', 'aa-ashore'));
      move(up, [{ transform: 'translateY(70%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, fill: 'backwards' });
      [].slice.call(boat.querySelectorAll('.aa-sit'), 0, 5).forEach(function (seat, i) {
        jump(seat, t, .14 + i * .09, { duration: 500, delay: 600 + i * 550, fill: 'backwards' });
        setTimeout(function () { if (t.isConnected) { H.noise('bob'); H.sayNumber(i + 1); } }, 1100 + i * 550);
      });
    } }
  ];

  var saidTry = '', turn = 0;

  var HAND = '<svg viewBox="0 0 56 64" aria-hidden="true"><path d="M14 6c0-6 9-6 9 0v22l3-1c1-4 8-4 8 1 2-3 8-2 8 2 3-2 8 0 8 4v12c0 10-6 16-15 16h-7c-7 0-10-4-18-18-3-6 3-9 7-4l4 5z" fill="#fff" stroke="#2b2250" stroke-width="3" stroke-linejoin="round"/></svg>';

  function show(el, q, ctx) {
    var root = make('div', 'aa'), sign = make('div', 'aa-sign'), sea = make('div', 'aa-sea'), quay = make('div', 'aa-load');
    var captain = who('idle', 'aa-dollop'), card, shutting, nudge, mended = null, serial = ++turn;
    var keepOpen = false;
    if (ctx.scene) ctx.scene.still(true);

    if (q.kind === 'porthole') {
      card = make('button', 'aa-port', '<span class="aa-glass">' + bobsAt(q.n, q.layout) + '</span><span class="aa-lid"><b></b><span class="aa-tap">' + HAND + '</span></span>');
      card.type = 'button'; card.setAttribute('aria-label', 'Porthole: look again');
      card.addEventListener('click', function () { H.tick(); look(1800); ctx.changed(); });
      // Shut, a hand taps it: "your turn to look".
      move(card.querySelector('.aa-tap'), [{ transform: 'translate(18%,22%)' }, { transform: 'none', offset: .35 }, { transform: 'scale(.82)', offset: .45 }, { transform: 'none', offset: .55 }, { transform: 'translate(18%,22%)' }], { duration: 2000, iterations: Infinity });
    } else {
      card = make('button', 'aa-flagbtn');
      card.type = 'button'; card.setAttribute('aria-label', 'The flag: hear what to do');
      card.append(flag(q.kind === 'dots' ? dots(q.n, q.layout) : '<span class="aa-numeral">' + q.n + '</span>'));
      card.addEventListener('click', function () { H.say('make-it-match'); ctx.changed(); });
    }
    function look(ms) {
      clearTimeout(shutting); card.classList.add('is-open');
      if (!keepOpen) shutting = setTimeout(function () { card.classList.remove('is-open'); }, ms);
    }

    sign.append(card);
    root.append(sign, sea, quay, captain);
    el.append(root);
    H.still(root, true);

    var f = H.frame(sea, quay, { boats: [10], colour: HULLS[(ctx.stage - 1) % HULLS.length], onChange: function (n) {
      ctx.changed();
      clearTimeout(nudge);
      if (mended && n === q.n) { var done = mended; mended = null; f.lock(true); pose('happy'); done(); return; }
      // The very first boat: say what comes next once the child has stopped loading.
      if (q.kind === 'dots' && ctx.stage === 1 && n && !mended) nudge = setTimeout(function () { if (serial === turn && window.HARBOUR_TEST.ready()) H.say('ring-the-bell'); }, 4500);
    } });
    if (q.kind === 'porthole') look(2200);

    function pose(p) { captain.innerHTML = H.who.dollop({ pose: p }); H.still(captain, p === 'point' || p === 'idle'); }

    return {
      answer: function () { return f.count() || null; },
      right: function () {
        clearTimeout(nudge); f.lock(true);
        keepOpen = true; if (q.kind === 'porthole') look();
        H.still(root, false); if (ctx.scene) ctx.scene.still(false);
        pose('happy'); f.ghosts(0);
        // Ten, and right: the whole boat does a wave.
        var full = q.n === 10;
        if (full) f.wave();
        H.say(full ? ['full-boat'] : [turn % 2 ? 'yes' : 'brilliant'].concat(H.numberIds(q.n)));
        return new Promise(function (ok) { setTimeout(function () { f.sail().then(ok); }, full ? 1900 : 900); });
      },
      slip: function () {
        clearTimeout(nudge); f.lock(true);
        pose('oops');
        if (q.kind === 'porthole') { keepOpen = true; look(); }
        return new Promise(function (ok) { setTimeout(ok, 900); }).then(function () {
          if (serial !== turn) return;
          H.say('count-with-me');
          return new Promise(function (ok) { setTimeout(ok, 1300); }).then(function () { return f.why(q.n, H.sayNumber); });
        });
      },
      // The child puts the load right; then the runner gives the same flag with an empty boat.
      mend: function () {
        pose('point');
        return new Promise(function (ok) { mended = ok; });
      },
      // After two slips, or on a second go, the earlier picture comes back.
      help: function () {
        if (q.kind === 'dots') f.ghosts(q.n);
        else if (q.kind === 'numeral') { var c = card.querySelector('.aa-cloth'); c.innerHTML = '<span class="aa-numeral">' + q.n + '</span>' + dots(q.n, 'row'); c.classList.add('aa-both'); }
        else { keepOpen = true; look(); }
      },
      // Four tries are enough: the whole load, counted in, then on to the next flag.
      reveal: function () {
        pose('point'); keepOpen = true; if (q.kind === 'porthole') look();
        H.say('lets-look');
        return new Promise(function (ok) { setTimeout(ok, 900); }).then(function () { if (serial === turn) return f.reveal(q.n, H.sayNumber); });
      },
      ghost: function () {
        var bell = document.querySelector('.hb-bell');
        if (mended) return [f.hint()];
        if (f.count()) return [bell];
        // A shut porthole has its own tapping hand.
        if (q.kind === 'porthole' && !card.classList.contains('is-open')) return [];
        return [f.queue, bell];
      },
      key: function (e) {
        if (e.key === '+' || e.key === '=') f.add();
        else if (e.key === '-' || e.key === 'Backspace') f.remove();
        else return;
        e.preventDefault();
      },
      destroy: function () { turn++; clearTimeout(nudge); clearTimeout(shutting); f.destroy(); },
      test: {
        right: function () { load(q.n); },
        // Too many first; the next wrong answer is too few (or, for a flag of one, more still).
        wrong: function () { load(wrongs++ % 2 && q.n > 1 ? q.n - 1 : q.n + 1); },
        mend: function () { load(q.n); }
      }
    };
    function load(n) {
      while (f.count() > n) f.seats.filter(function (b) { return b.querySelector('.hf-bob'); }).pop().click();
      while (f.count() < n) f.queue.click();
    }
  }
  var wrongs = 0;

  document.addEventListener('harbour:surprise', function () { H.noise('splash'); });

  H.play({
    mount: mount,
    questions: window.ALL_ABOARD_QUESTIONS,
    game: {
      id: 'all-aboard', title: 'All Aboard', who: 'dollop', nextUrl: '/maths/harbour/',
      story: story,
      prompt: function (q) {
        var first = saidTry !== q.kind; saidTry = q.kind;
        var ids = q.kind === 'porthole' ? ['how-many', 'make-it-match'] : ['make-it-match'];
        return first ? ['lets-try'].concat(ids) : ids;
      },
      show: show,
      cover: function (el) {
        var t = tableau(el), ship = make('div', 'aa-ship');
        ship.append(picture(9, [9])); t.append(ship, who('happy', 'aa-ashore'));
      },
      // The full boat sails off and the next one comes in.
      between: function (el, stop, next) {
        var t = tableau(el), old = make('div', 'aa-ship aa-gone'), fresh = make('div', 'aa-ship');
        old.append(picture(10, [], HULLS[(next - 2) % HULLS.length]));
        fresh.append(picture(0, [], HULLS[(next - 1) % HULLS.length]));
        t.append(old, fresh, who('happy', 'aa-ashore'));
        move(old, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(130%)', opacity: 1 }], { duration: 1500, delay: 300, easing: 'ease-in', fill: 'both' });
        move(fresh, [{ transform: 'translateX(-130%)' }, { transform: 'none' }], { duration: 1400, delay: 1500, easing: 'ease-out', fill: 'backwards' });
        return 3300;
      },
      finish: function (el) {
        var t = tableau(el), ship = make('div', 'aa-ship');
        ship.append(picture(10)); t.append(ship, who('happy', 'aa-ashore'));
        move(ship, [{ transform: 'translateX(-130%)' }, { transform: 'none' }], { duration: 1600, easing: 'ease-out' });
      }
    }
  });
})();
