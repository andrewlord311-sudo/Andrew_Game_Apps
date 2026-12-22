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
  if (!asked) history.replaceState(null, '', '?stop=1');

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
  function picture(aboard, glow) {
    var art = H.boat({ glow: glow || [] });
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
  function tableau(el) { var t = make('div', 'aa-tale', '<div class="aa-water"></div>'); el.append(t); return t; }

  // Three wordless beats. The page as drawn is how each beat ends, so it still reads with motion off.
  var story = [
    { noise: 'dollop', draw: function (el) {
      var t = tableau(el), ship = make('div', 'aa-ship');
      ship.append(picture(9), who('happy', 'aa-captain'));
      t.append(ship);
      move(ship, [{ transform: 'none' }, { transform: 'translateX(-3%)', offset: .15 }, { transform: 'translateX(0)', offset: .45 }, { transform: 'translateX(105%)' }],
        { duration: 5000, fill: 'forwards', easing: 'ease-in' });
    } },
    { noise: 'bob', draw: function (el) {
      var t = tableau(el), far = make('div', 'aa-ship aa-far'), left = make('div', 'aa-left', H.bob({ look: 'worried', suitcase: true }));
      far.append(picture(9, [9]));
      t.append(far, make('div', 'aa-quay'), left);
      move(far, [{ transform: 'translateX(-12%) scale(.92)' }, { transform: 'none' }], { duration: 2500, easing: 'ease-out' });
      move(left, [{ transform: 'translateY(0)' }, { transform: 'translateY(-18%)' }, { transform: 'translateY(0)' }], { duration: 600, delay: 1400, iterations: 3 });
    } },
    { draw: function (el) {
      var t = tableau(el), ship = make('div', 'aa-ship'), boat = picture(10), captain = who('idle', 'aa-captain');
      var up = flag(dots(5, 'dice'), 'aa-rise');
      ship.append(boat, captain); t.append(ship, make('div', 'aa-quay'), up);
      var last = boat.querySelectorAll('.aa-sit')[9];
      move(ship, [{ transform: 'translateX(105%)' }, { transform: 'none' }], { duration: 1300, easing: 'ease-out', fill: 'backwards' });
      // The last Bob hops from the quay into the empty seat.
      var r = last.getBoundingClientRect(), box = t.getBoundingClientRect();
      var dx = box.left + box.width * .2 - r.left, dy = box.top + box.height * .8 - r.top;
      move(last, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(' + dx / 2 + 'px,' + (dy / 2 - box.height * .2) + 'px)' }, { transform: 'none' }],
        { duration: 800, delay: 1400, fill: 'backwards' });
      // Dollop sits on him, then shuffles off. End place is his own, at the back of the boat.
      var d = captain.getBoundingClientRect(), sx = r.left + r.width / 2 - d.left - d.width / 2, sy = r.bottom - d.bottom + d.height * .1;
      move(captain, [
        { transform: 'none' }, { transform: 'translate(' + sx + 'px,' + (sy - box.height * .25) + 'px)', offset: .15 },
        { transform: 'translate(' + sx + 'px,' + sy + 'px) scale(1.06,.9)', offset: .3 },
        { transform: 'translate(' + sx + 'px,' + sy + 'px)', offset: .55 },
        { transform: 'translate(' + (sx - 24) + 'px,' + sy + 'px) rotate(-7deg)', offset: .65 },
        { transform: 'translate(' + (sx - 48) + 'px,' + sy + 'px) rotate(7deg)', offset: .75 },
        { transform: 'none' }], { duration: 2200, delay: 2000 });
      move(up, [{ transform: 'translateY(70%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, delay: 4000, fill: 'backwards' });
      setTimeout(function () { if (t.isConnected) H.noise('dollop'); }, 2300);
    } }
  ];

  var saidTry = '', turn = 0;

  function show(el, q, ctx) {
    var root = make('div', 'aa'), sign = make('div', 'aa-sign'), sea = make('div', 'aa-sea'), quay = make('div', 'aa-load');
    var captain = who('idle', 'aa-dollop'), card, shutting, nudge, wasFull = false, serial = ++turn;
    var keepOpen = false;
    if (ctx.scene) ctx.scene.still(true);

    if (q.kind === 'porthole') {
      card = make('button', 'aa-port', '<span class="aa-glass">' + bobsAt(q.n, q.layout) + '</span><span class="aa-lid"><b></b></span>');
      card.type = 'button'; card.setAttribute('aria-label', 'Porthole: look again');
      card.addEventListener('click', function () { H.tick(); look(1800); ctx.changed(); });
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

    sign.append(captain, card);
    root.append(sign, sea, quay);
    el.append(root);
    H.still(root, true);

    var f = H.frame(sea, quay, { boats: [10], onChange: function (n) {
      ctx.changed();
      clearTimeout(nudge);
      if (n === 10 && !wasFull) { f.wave(); H.say('full-boat'); }
      wasFull = n === 10;
      // The very first boat: say what comes next once the child has stopped loading.
      if (q.kind === 'dots' && ctx.stage === 1 && n && n < 10) nudge = setTimeout(function () { if (serial === turn && window.HARBOUR_TEST.ready()) H.say('ring-the-bell'); }, 4500);
    } });
    if (q.kind === 'porthole') look(2200);

    function pose(p) { captain.innerHTML = H.who.dollop({ pose: p }); H.still(captain, false); }

    return {
      answer: function () { return f.count() || null; },
      right: function () {
        clearTimeout(nudge);
        keepOpen = true; if (q.kind === 'porthole') look();
        H.still(root, false); if (ctx.scene) ctx.scene.still(false);
        pose('happy'); f.ghosts(0);
        H.say([turn % 2 ? 'yes' : 'brilliant'].concat(H.numberIds(q.n)));
        return new Promise(function (ok) { setTimeout(function () { f.sail().then(ok); }, 900); });
      },
      slip: function () {
        clearTimeout(nudge);
        pose('oops');
        if (q.kind === 'porthole') { keepOpen = true; look(); }
        return new Promise(function (ok) { setTimeout(ok, 900); }).then(function () {
          if (serial !== turn) return;
          H.say('count-with-me');
          return new Promise(function (ok) { setTimeout(ok, 1300); }).then(function () { return f.why(q.n, H.sayNumber); });
        }).then(function () {
          captain.innerHTML = H.who.dollop({ pose: 'point' }); H.still(captain, true);
          // The porthole closes again once there has been time to compare.
          if (q.kind === 'porthole') { keepOpen = false; look(2500); }
        });
      },
      // After two slips, the earlier picture comes back.
      help: function () {
        if (q.kind === 'dots') f.ghosts(q.n);
        else if (q.kind === 'numeral') { card.querySelector('.aa-cloth').innerHTML = '<span class="aa-numeral">' + q.n + '</span>' + dots(q.n, 'row'); card.querySelector('.aa-cloth').classList.add('aa-both'); }
        else { keepOpen = true; look(); }
      },
      ghost: function () {
        if (f.count()) return [document.querySelector('.hb-bell')];
        return q.kind === 'porthole' ? [card, f.queue] : [f.queue, document.querySelector('.hb-bell')];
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
        wrong: function () { load(f.count() > q.n ? (q.n > 1 ? q.n - 1 : q.n + 2) : q.n + 1); }
      }
    };
    function load(n) {
      while (f.count() > n) f.seats.filter(function (b) { return b.querySelector('.hf-bob'); }).pop().click();
      while (f.count() < n) f.queue.click();
    }
  }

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
        ship.append(picture(9, [9]), who('happy', 'aa-captain')); t.append(ship);
      },
      finish: function (el) {
        el.hidden = false;
        var t = tableau(el), ship = make('div', 'aa-ship');
        ship.append(picture(10), who('happy', 'aa-captain')); t.append(ship);
        move(ship, [{ transform: 'translateX(-70%)' }, { transform: 'none' }], { duration: 1600, easing: 'ease-out' });
      }
    }
  });
})();
