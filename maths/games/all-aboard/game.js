// All Aboard: read the flag, load that many Bobs, ring the bell. Stops 1, 5, 11 and 22.
// Seats (one or two boats) up to 20; above that, and for tens, whole boats of ten and dinghies of one in the bay.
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

  if (['1', '5', '11', '22'].indexOf(asked) < 0) { var params = new URLSearchParams(location.search); params.set('stop', '1'); history.replaceState(null, '', '?' + params); }

  // Stop 1 has its own questions; a round may mix in questions from the stop before.
  var ONE = window.ALL_ABOARD_QUESTIONS, MORE = window.ALL_ABOARD_MORE_QUESTIONS;
  function from(stop) { return stop === 1 ? ONE : MORE; }
  var Q = {
    stages: function (stop) { return from(stop).stages(stop); },
    all: function (stop, stage) { return from(stop).all(stop, stage); },
    make: function (stop, stage, seed) { return from(stop).make(stop, stage, seed); },
    isRight: function (q, a) { return q.kind === 'twoways' ? MORE.isRight(q, a) : a === q.n; }
  };
  // Whole boats and dinghies instead of seats.
  function inPieces(q) { return q.kind === 'tens' || q.kind === 'boats' || q.kind === 'twoways' || (q.kind === 'word' && q.n > 20); }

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

  // A dinghy with its one Bob, and the flag unrolled: so many full boats, so many dinghies.
  function dinghy(colour) {
    var art = H.boat({ seats: 1, colour: colour }), s = art.seat(0);
    return '<span class="aa-dinghy">' + art.svg + '<span style="left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%;height:' + s.h + '%">' + H.bob() + '</span></span>';
  }
  function unrolled(tens, ones, colour) {
    var t = '', o = '';
    for (var i = 0; i < tens; i++) t += '<span class="aa-ten">' + H.props.tenboat({ colour: colour }) + '</span>';
    for (var k = 0; k < ones; k++) o += dinghy(colour);
    return (t ? '<span class="aa-tens">' + t + '</span>' : '') + (o ? '<span class="aa-ones">' + o + '</span>' : '');
  }

  var HORN = '<svg viewBox="0 0 120 90" aria-hidden="true"><g stroke="#2b2250" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M14 34 H40 L78 10 V80 L40 56 H14 Z" fill="#ffc737"/><ellipse cx="78" cy="45" rx="11" ry="35" fill="#e8503f"/><path d="M26 56 V80 H44 V58" fill="#d9a25a"/>' +
    '<g class="aa-blast" fill="none"><path d="M96 30 q9 15 0 30"/><path d="M106 18 q17 27 0 54"/></g></g></svg>';

  var HAND = '<svg viewBox="0 0 56 64" aria-hidden="true"><path d="M14 6c0-6 9-6 9 0v22l3-1c1-4 8-4 8 1 2-3 8-2 8 2 3-2 8 0 8 4v12c0 10-6 16-15 16h-7c-7 0-10-4-18-18-3-6 3-9 7-4l4 5z" fill="#fff" stroke="#2b2250" stroke-width="3" stroke-linejoin="round"/></svg>';

  function show(el, q, ctx) {
    var root = make('div', 'aa'), sign = make('div', 'aa-sign'), sea = make('div', 'aa-sea'), quay = make('div', 'aa-load');
    var captain = who('idle', 'aa-dollop'), card, shutting, nudge, mended = null, serial = ++turn;
    var keepOpen = false;
    if (ctx.scene) ctx.scene.still(true);
    var pieces = inPieces(q), two = q.kind === 'twoways', kept = null, sameWay = false, demo = false;
    var colour = HULLS[(ctx.stage - 1) % HULLS.length];
    var timers = [], slot = null, second = null, unroll = null, puffs = null, horn = null, watcher = null;
    function later(ms, fn) { timers.push(setTimeout(function () { if (serial === turn) fn(); }, ms)); }
    function hush() { timers.forEach(clearTimeout); timers = []; }

    if (q.kind === 'porthole') {
      card = make('button', 'aa-port', '<span class="aa-glass">' + bobsAt(q.n, q.layout) + '</span><span class="aa-lid"><b></b><span class="aa-tap">' + HAND + '</span></span>');
      card.type = 'button'; card.setAttribute('aria-label', 'Porthole: look again');
      card.addEventListener('click', function () { H.tick(); look(1800); ctx.changed(); });
      // Shut, a hand taps it: "your turn to look".
      move(card.querySelector('.aa-tap'), [{ transform: 'translate(18%,22%)' }, { transform: 'none', offset: .35 }, { transform: 'scale(.82)', offset: .45 }, { transform: 'none', offset: .55 }, { transform: 'translate(18%,22%)' }], { duration: 2000, iterations: Infinity });
    } else if (q.kind === 'honks') {
      card = horn = make('button', 'aa-horn', HORN + '<span class="aa-puffs"></span>');
      card.type = 'button'; card.setAttribute('aria-label', 'Foghorn: hear the honks again');
      puffs = card.querySelector('.aa-puffs');
      card.addEventListener('click', function () { honk(false); ctx.changed(); });
      if (ctx.scene && ctx.scene.set) ctx.scene.set({ weather: 'fog' });
    } else {
      card = make('button', 'aa-flagbtn');
      card.type = 'button'; card.setAttribute('aria-label', 'The flag: hear what to do');
      card.append(flag(q.kind === 'dots' ? dots(q.n, q.layout) : q.kind === 'word' ? word(q.word) : '<span class="aa-numeral' + (q.n > 99 ? ' aa-three' : '') + '">' + q.n + '</span>'));
      card.addEventListener('click', function () { H.say('make-it-match'); ctx.changed(); });
    }
    function word(w) { return '<span class="aa-word">' + w.replace('-', '-<br>').replace(' ', '<br>') + '</span>'; }
    // One honk at a time, each seen as well as heard. Numbered puffs stay when we are showing why.
    function honk(numbered) {
      hush(); puffs.innerHTML = ''; card.classList.toggle('is-counted', numbered);
      for (var i = 0; i < q.n; i++) (function (i) {
        later(250 + i * 900, function () {
          H.noise('dollop');
          if (numbered) { H.sayNumber(i + 1); puffs.append(make('span', 'aa-puff', String(i + 1))); }
          else { puffs.innerHTML = ''; puffs.append(make('span', 'aa-puff aa-going', '')); }
          card.classList.remove('is-honking'); void card.offsetWidth; card.classList.add('is-honking');
        });
      })(i);
      return 250 + q.n * 900;
    }
    function look(ms) {
      clearTimeout(shutting); card.classList.add('is-open');
      if (!keepOpen) shutting = setTimeout(function () { card.classList.remove('is-open'); }, ms);
    }

    sign.append(card);
    if (two) {
      // Two empty places: it wants loading two ways. The first is filled by tapping it.
      var ways = make('div', 'aa-ways');
      slot = make('button', 'aa-way aa-keep', '<b>Keep it</b>');
      slot.type = 'button'; slot.setAttribute('aria-label', 'Keep this way of loading');
      slot.addEventListener('click', keep);
      second = make('span', 'aa-way aa-second', '<b>?</b>');
      ways.append(slot, second);
      sign.append(ways);
    }
    if (pieces) root.classList.add('aa-bay');
    root.append(sign, sea, quay, captain);
    el.append(root);
    H.still(root, true);

    var boats = [10];
    if (q.kind === 'word' || q.boats === 2) boats = [10, 10];
    if (boats.length === 2 && !pieces) root.classList.add('aa-two');
    var f = H.frame(sea, quay, { boats: boats, wholeBoat: true, pieces: pieces, colour: colour, onChange: function (n) {
      if (demo) return;
      ctx.changed();
      clearTimeout(nudge);
      if (mended && mendedNow()) { var done = mended; mended = null; f.lock(true); pose('happy'); done(); return; }
      // The very first boat: say what comes next once the child has stopped loading.
      if (q.kind === 'dots' && ctx.stage === 1 && n && !mended) nudge = setTimeout(function () { if (serial === turn && window.HARBOUR_TEST.ready()) H.say('ring-the-bell'); }, 4500);
    } });
    if (q.kind === 'porthole') look(2200);
    if (q.kind === 'honks') later(900, function () { honk(false); });
    if (pieces) {
      // Moored tens wear the small bold boat, so ten of them still read as boats of ten.
      var dress = function () {
        sea.querySelectorAll('.hf-piece>.hf-art:not(.aa-tenart)').forEach(function (art) {
          art.classList.add('aa-tenart'); art.style.aspectRatio = '120 / 78'; art.innerHTML = H.props.tenboat({ colour: colour });
        });
      };
      watcher = new MutationObserver(dress); watcher.observe(sea, { childList: true, subtree: true }); dress();
    }

    function load2() { var c = f.counts(); return { tens: c.tens, ones: c.ones }; }
    function loaded() { return f.count() === q.n && (!two || load2().ones <= 19); }
    function mendedNow() { return loaded() && (!sameWay || load2().tens !== kept.tens); }
    function showWay(el, w) { el.classList.add('aa-full'); el.innerHTML = unrolled(w.tens, w.ones, colour); el.setAttribute('aria-label', w.tens + ' tens ' + w.ones + ' ones'); }
    function keep() {
      if (kept) return ctx.changed();
      if (!f.count()) return;
      // A wrong load is a wrong answer: let the bell show why.
      if (!loaded()) { document.querySelector('.hb-bell').click(); return; }
      kept = load2(); showWay(slot, kept); slot.disabled = true;
      H.ding(); H.say(['yes', 'another-way']); ctx.changed();
      move(slot, [{ transform: 'scale(.6)' }, { transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 450 });
    }
    function flagOut() {
      if (unroll) return;
      unroll = make('div', 'aa-unroll', unrolled(Math.floor(q.n / 10), q.n % 10, colour));
      sign.append(unroll);
      move(unroll, [{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 500, easing: 'ease-out' });
    }
    function wait(ms) { return new Promise(function (ok) { later(ms, ok); }); }
    function sail() {
      if (!pieces) return f.sail();
      return new Promise(function (ok) {
        var a = move(f.el, [{ transform: 'none' }, { transform: 'translateX(130vw)' }], { duration: 1300, easing: 'ease-in', fill: 'forwards' });
        setTimeout(ok, a ? 1300 : 700);
      });
    }
    function pose(p) { captain.innerHTML = H.who.dollop({ pose: p }); H.still(captain, p === 'point' || p === 'idle'); }

    return {
      // Two ways: the bell wants both. A right first load is kept by its own place, not the bell.
      answer: function () {
        if (!f.count()) return null;
        if (!two) return f.count();
        var now = load2();
        if (kept) return [kept, now];
        return loaded() ? null : [now, now];
      },
      right: function () {
        clearTimeout(nudge); f.lock(true); hush();
        keepOpen = true; if (q.kind === 'porthole') look();
        H.still(root, false); if (ctx.scene) ctx.scene.still(false);
        pose('happy'); if (!pieces) f.ghosts(0);
        if (two) showWay(second, load2());
        // Ten, and right: the whole boat does a wave.
        var full = q.n === 10 && !pieces;
        if (full) f.wave();
        H.say(full ? ['full-boat'] : [turn % 2 ? 'yes' : 'brilliant'].concat(H.numberIds(q.n)));
        return new Promise(function (ok) { setTimeout(function () { sail().then(ok); }, full ? 1900 : two ? 1500 : 900); });
      },
      slip: function (a) {
        clearTimeout(nudge); f.lock(true); hush();
        pose('oops');
        sameWay = two && !!kept && loaded() && load2().tens === kept.tens;
        if (q.kind === 'porthole') { keepOpen = true; look(); }
        return new Promise(function (ok) { setTimeout(ok, 900); }).then(function () {
          if (serial !== turn) return;
          if (sameWay) {
            showWay(second, load2()); H.say('the-same');
            [slot, second].forEach(function (el) { move(el, [{ transform: 'none' }, { transform: 'scale(1.15)' }, { transform: 'none' }], { duration: 600, iterations: 2 }); });
          } else H.say('count-with-me');
          return new Promise(function (ok) { setTimeout(ok, 1300); }).then(function () {
            if (serial !== turn) return;
            if (q.kind === 'honks') {
              // The honks again, numbered; then the Bobs.
              var ms = honk(true);
              return wait(ms + 300).then(function () { return f.why(q.n, H.sayNumber); });
            }
            if (pieces && !sameWay) flagOut();
            return f.why(q.n, H.sayNumber).then(function () {
              if (sameWay) { second.className = 'aa-way aa-second'; second.innerHTML = '<b>?</b>'; }
            });
          });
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
        else if (q.kind === 'numeral' && q.layout) { var c = card.querySelector('.aa-cloth'); c.innerHTML = '<span class="aa-numeral">' + q.n + '</span>' + dots(q.n, 'row'); c.classList.add('aa-both'); }
        else if (q.kind === 'porthole') { keepOpen = true; look(); }
        else if (q.kind === 'honks') honk(true);
        else if (pieces) flagOut();
        else {
          if (q.kind === 'word') card.querySelector('.aa-cloth').innerHTML = word(q.word) + '<span class="aa-numeral aa-under">' + q.n + '</span>';
          f.ghosts(q.n);
        }
      },
      // Four tries are enough: the whole load, counted in, then on to the next flag.
      reveal: function () {
        pose('point'); keepOpen = true; if (q.kind === 'porthole') look();
        hush(); demo = true; if (q.kind === 'honks') honk(true);
        H.say('lets-look');
        return new Promise(function (ok) { setTimeout(ok, 900); }).then(function () {
          if (serial !== turn) return;
          return f.reveal(q.n, H.sayNumber).then(function () {
            if (!two || serial !== turn) return;
            // Then the other way: one boat goes, ten dinghies come.
            showWay(slot, load2());
            f.lock(false); f.remove(Math.floor(q.n / 10) - 1);
            for (var i = 0; i < 10; i++) later(300 + i * 220, function () { f.lock(false); f.add(1); f.lock(true); });
            f.lock(true);
            return wait(2900).then(function () { showWay(second, load2()); return wait(900); });
          });
        });
      },
      ghost: function () {
        var bell = document.querySelector('.hb-bell');
        if (mended) return sameWay && load2().tens === kept.tens ? [f.pieces()[0]] : [f.hint()];
        if (two && kept) return load2().tens === kept.tens && loaded() ? [f.pieces()[0], f.sources[1]] : [bell];
        if (two && loaded()) return [slot];
        if (f.count()) return two ? [] : [bell];
        // A shut porthole has its own tapping hand.
        if (q.kind === 'porthole' && !card.classList.contains('is-open')) return [];
        var next = pieces ? f.sources[10] : f.queue;
        return horn ? [horn, next] : [next];
      },
      key: function (e) {
        if (e.key === '+' || e.key === '=') f.add(pieces ? 1 : undefined);
        else if (e.key === '-' || e.key === 'Backspace') f.remove();
        else return;
        e.preventDefault();
      },
      destroy: function () {
        turn++; clearTimeout(nudge); clearTimeout(shutting); hush(); if (watcher) watcher.disconnect(); f.destroy();
        if (q.kind === 'honks' && ctx.scene && ctx.scene.set) ctx.scene.set({ weather: 'clear' });
      },
      test: {
        right: function () {
          if (two) { var w = MORE.answer(q); if (!kept) { build(w[0]); slot.click(); } build(w[kept.tens === w[1].tens ? 0 : 1]); }
          else load(q.n);
        },
        // Stop 1: too many first; the next wrong answer is too few (or, for a flag of one, more still).
        wrong: function () {
          if (two) { var w = MORE.answer(q); build(w[0]); if (!kept) slot.click(); }
          else if (pieces) load(MORE.slip(q));
          else if (q.boats || q.kind === 'honks' || q.kind === 'word') load(q.n - 1);   // one short
          else load(wrongs++ % 2 && q.n > 1 ? q.n - 1 : q.n + 1);
        },
        mend: function () { if (two) build(MORE.answer(q)[sameWay && kept.tens === MORE.answer(q)[1].tens ? 0 : 1]); else load(q.n); }
      }
    };
    function load(n) {
      if (pieces) return build({ tens: Math.floor(n / 10), ones: n % 10 });
      while (f.count() > n) f.seats.filter(function (b) { return b.querySelector('.hf-bob'); }).pop().click();
      while (f.count() < Math.min(n, f.seats.length)) f.queue.click();
    }
    // Whole boats and dinghies, by the real buttons and the engine's own removing.
    function build(w) {
      while (load2().ones > w.ones) f.remove();
      while (load2().tens > w.tens) f.remove(load2().tens - 1);
      while (load2().tens < w.tens) f.sources[10].click();
      while (load2().ones < w.ones) f.sources[1].click();
    }
  }
  var wrongs = 0;

  document.addEventListener('harbour:surprise', function () { H.noise('splash'); });

  H.play({
    mount: mount,
    questions: Q,
    game: {
      id: 'all-aboard', title: 'All Aboard', who: 'dollop', nextUrl: '/maths/harbour/',
      story: story,
      place: function (stop, stage) { return stop === 22 || (stop === 11 && stage > 1) ? 'bay' : null; },
      prompt: function (q) {
        var first = saidTry !== q.kind; saidTry = q.kind;
        var ids = q.kind === 'porthole' ? ['how-many', 'make-it-match'] : q.kind === 'honks' ? ['count-them', 'make-it-match'] : ['make-it-match'];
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
