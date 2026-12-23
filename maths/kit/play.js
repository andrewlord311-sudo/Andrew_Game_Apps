/* HARBOUR.play({ game, questions, mount }): runs one stop. Needs sound.js, voice.js, stops.js;
   uses harbour.css, characters.js, scene.js and places.js when the page has them.
   questions (questions.js, also runs in Node):
     make(stop, stage, seed) -> one question | all(stop, stage) -> every question
     isRight(q, answer)      | stages(stop) -> how many stages (else stops.js, else game.stages)
   game:
     id (slug as in stops.js), title, who ('dollop'...), bell (default true)
     story: 3 x { draw(el, stop), noise, say, ms (5000) }   (or function(stop) returning them)
     prompt(q) -> voice id or [ids]
     show(el, q, ctx) -> view. Draw the question into el with real <button>s.
     place: 'picnic' or (stop, stage) -> name: HARBOUR.place behind question, cover and story (else scene)
   ctx: stop, stage, scene (handle or null), place (HARBOUR.place handle: surface, host in %; or null), changed() (child did something), answer(a) (only when bell:false)
   view (all optional except answer, when there is a bell, and test):
     answer()  -> current answer, or null if not ready yet
     right()   -> celebrate; may return a promise
     slip(a)   -> show why it is not so; may return a promise
     mend()    -> promise, resolves when the child has put it right (then same question, from new)
     help()    -> bring back the earlier picture (after two slips; first two of a repeat round)
     reveal()  -> after four slips: show the whole answer being done; then the next question
     ghost()   -> [elements] the ghost hand touches for the first move (at once as each stage starts,
                  and after 8 s of stillness)
     key(e)    -> extra keys (Tab, arrows, Enter and Space already work)
     test: { right(), wrong(), mend() }  press the real controls
   game.cover(el), game.finish(el, stop): full-screen pictures for the first and last screens.
   game.between(el, stop, nextStage) -> ms: the short celebration before a new stage.
   HARBOUR.makeRound(questions, stop, stage, stages, seed, earlier, last) -> 6 questions (pure).
   window.HARBOUR_TEST: start() skip() ready() state() question() answerRight() answerWrong() mend()
   ?stop=N&stage=M picks both. A stage is done with 4 unaided in the last 5; else the round repeats with
   help on two (twice over), then moves on as tried. Helped answers never count. A mended question is
   shown again from new. slip (30 s), right, help, mend, reveal (15 s) can fail without freezing play.
   Saves to localStorage harbour.v1: {done:{stop:[stages]}, tried, seen, mute}. */
(function (root) {
  var H = root.HARBOUR = root.HARBOUR || {};

  function shuffle(list, seed) {
    var s = seed >>> 0 || 1;
    for (var i = list.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      var j = Math.floor(s / 4294967296 * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t;
    }
    return list;
  }

  // Four new and two from an earlier stage, no repeats. earlier = [stop, stage] or null.
  H.makeRound = function (Q, stop, stage, stages, seed, earlier, last) {
    if (earlier === undefined) earlier = stage > 1 ? [stop, stage - 1] : null;
    var seen = {}, round = [];
    function take(st, sg, n, s) {
      var add = function (q) {
        var k = JSON.stringify(q);
        if (n > 0 && q != null && !seen[k]) { seen[k] = 1; round.push(q); n--; }
      };
      if (Q.make) for (var i = 0; i < 60 && n > 0; i++) add(Q.make(st, sg, s + i * 7919));
      if (n > 0) shuffle(Q.all(st, sg).slice(), s).forEach(add);
    }
    if (earlier) take(earlier[0], earlier[1], 2, seed + 500009);
    take(stop, stage, 6 - round.length, seed);
    return apart(shuffle(round, seed + 3), last);
  };
  function key(q) { return q && q.n !== undefined ? q.n : JSON.stringify(q); }
  // Reorder so that no number comes twice running (nor straight after `last`).
  function apart(pool, last) {
    var out = [], before = last ? key(last) : null;
    while (pool.length) {
      var best = -1, most = 0;
      pool.forEach(function (q, i) {
        var k = key(q), n = pool.filter(function (o) { return key(o) === k; }).length;
        if (k !== before && n > most) { most = n; best = i; }
      });
      var q = pool.splice(Math.max(0, best), 1)[0];
      out.push(q); before = key(q);
    }
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { makeRound: H.makeRound };
  if (typeof document === 'undefined') return;

  // Zero-weight selectors, so harbour.css wins wherever it says something.
  var CSS = ':where(html,body){margin:0;height:100%;overflow:hidden;font-family:Quicksand,system-ui,sans-serif;background:#cfeaf5;color:#173a4d}' +
    ':where(.hb-stage){position:fixed;inset:0;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
    '.hb-stage>.hb-play{display:flex;flex-direction:column}.hb-stage .hb-area,.hb-stage .hb-foot{pointer-events:none}.hb-area>*,.hb-foot>*{pointer-events:auto}' +
    ':where(.hb-back){position:absolute;inset:0}' +
    ':where(.hb-bar){position:relative;z-index:3;display:flex;align-items:center;gap:10px;padding:10px}' +
    ':where(.hb-dots){flex:1;display:flex;justify-content:center;gap:8px}' +
    ':where(.hb-dot){width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid #173a4d}' +
    ':where(.hb-dot.on){background:#f4c430}' +
    ':where(.hb-area){position:relative;z-index:1;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}' +
    ':where(.hb-foot){position:relative;z-index:1;min-height:104px;display:flex;justify-content:center;align-items:center;padding-bottom:env(safe-area-inset-bottom)}' +
    ':where(.hb-btn){box-sizing:border-box;min-width:64px;min-height:64px;padding:0 16px;border-radius:18px;border:3px solid #173a4d;background:#fff;color:inherit;font:700 1.2rem Quicksand,system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;cursor:pointer}' +
    ':where(.hb-stage button:focus-visible,.hb-stage a:focus-visible){outline:5px solid #e4572e;outline-offset:3px}' +
    ':where(.hb-bell){min-width:96px;min-height:96px;border:0;background:none;font-size:4rem;cursor:pointer}' +
    ':where(.hb-bell.is-wait){animation:hb-wig .5s ease 2}' +
    '.hb-stage .hb-bar .hb-btn{padding:0}.hb-stage .hb-bar .hb-btn svg{width:64%;height:64%;display:block}' +
    ':where(.hb-over){position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#fdf3dc;padding:12px;text-align:center}' +
    '.hb-over>:not(.hb-scene){position:relative;z-index:1}.hb-over>.hb-frame{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;overflow:hidden;pointer-events:none}' +
    '.hb-over.has-art{justify-content:space-between}.hb-over .hb-title{text-shadow:0 0 8px #fff,0 0 3px #fff}' +
    '.hb-over>.hb-top{position:absolute;z-index:3;top:0;left:0;right:0;justify-content:space-between;pointer-events:none}.hb-top>*{pointer-events:auto}' +
    '.hb-over.has-art .hb-title{padding:0 70px}' +
    '.hb-over.hb-story{justify-content:flex-end;align-items:flex-end}' +
    '@media (max-width:360px){.hb-stage .hb-bar{gap:6px;padding:6px}.hb-stage .hb-dots{gap:4px}.hb-stage .hb-dot{width:9px;height:9px}}' +
    '@media (max-height:600px),(max-width:360px){.hb-stage .hb-bar{padding:6px}.hb-stage .hb-bar .hb-btn{width:56px;height:56px;min-width:56px;min-height:56px;padding:0}.hb-stage .hb-foot{min-height:0}.hb-stage .hb-bell{width:76px;height:80px;min-width:76px;min-height:80px;padding:2px}}' +
    '@media (max-height:500px) and (min-aspect-ratio:1/1){.hb-stage .hb-foot{position:absolute;right:8px;bottom:4px}}' +
    ':where(.hb-row){display:flex;gap:16px;flex-wrap:wrap;justify-content:center}' +
    ':where(.hb-hand){position:fixed;z-index:8;pointer-events:none;width:56px;height:64px;margin:-4px 0 0 -18px;transition:left .7s,top .7s,transform .15s}' +
    ':where(.hb-hand.tap){transform:scale(.82)}' +
    '@keyframes hb-wig{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}' +
    '@media (prefers-reduced-motion:reduce){.hb-stage *,.hb-hand{animation:none!important;transition:none!important}}';
  var HAND = '<svg viewBox="0 0 56 64" width="56" height="64"><path d="M14 6c0-6 9-6 9 0v22l3-1c1-4 8-4 8 1 2-3 8-2 8 2 3-2 8 0 8 4v12c0 10-6 16-15 16h-7c-7 0-10-4-18-18-3-6 3-9 7-4l4 5z" fill="#fff" stroke="#173a4d" stroke-width="3" stroke-linejoin="round"/></svg>';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function button(cls, label, text, onTap) {
    var b = el('button', 'hb-btn ' + cls, text);
    b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', onTap);
    return b;
  }
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function after(ms, work) { return Promise.all([work, wait(ms)]); }
  // A game's own code may throw, reject or never finish: play carries on regardless.
  function safe(what, work, ms) {
    return new Promise(function (ok) {
      // ms 0: it is the child's own turn, so no limit while they are busy. Only after two minutes without a touch or key.
      var last = Date.now(), busy = function () { last = Date.now(); }, on = ms ? [] : ['pointerdown', 'pointermove', 'keydown'];
      var late = setInterval(function () { if (Date.now() - last >= (ms || 120000)) { console.error('HARBOUR: ' + what + ' took too long; carrying on'); done(); } }, 250);
      on.forEach(function (t) { window.addEventListener(t, busy, true); });
      function done() { clearInterval(late); on.forEach(function (t) { window.removeEventListener(t, busy, true); }); ok(); }
      function fail(e) { console.error('HARBOUR: ' + what + ' failed; carrying on', e); done(); }
      try { Promise.resolve(work()).then(done, fail); } catch (e) { fail(e); }
    });
  }
  function drawn(inner) { return '<svg viewBox="0 0 40 40" aria-hidden="true">' + inner + '</svg>'; }
  var INK = 'stroke="#2b2250" stroke-linecap="round" stroke-linejoin="round"';
  var HOME = drawn('<path d="M5,20 L20,6 L35,20 M10,17 V34 H30 V17 M17,34 V25 H23 V34" fill="none" stroke-width="4" ' + INK + '/>');
  var SHELL = drawn('<path d="M15,35 L5,21 C2,14 8,9 12,12 C12,5 19,3 20,8 C21,3 28,5 28,12 C32,9 38,14 35,21 L25,35 Z" fill="#ffb7a6" stroke-width="3.2" ' + INK + '/><path d="M18,33 L11,14 M20,33 V11 M22,33 L29,14" fill="none" stroke-width="2.6" ' + INK + '/>');
  function speaker(off) {
    return drawn('<path d="M5,15 h8 L22,7 V33 L13,25 H5 Z" fill="#2b2250" stroke-width="3" ' + INK + '/><path d="' +
      (off ? 'M28,15 L37,25 M37,15 L28,25' : 'M27,14 q5,6 0,12 M32,9 q9,11 0,22') + '" fill="none" stroke-width="4" ' + INK + '/>');
  }

  H.play = function (opt) {
    var game = opt.game, Q = opt.questions, mount = opt.mount || document.body;
    var hasBell = game.bell !== false;
    if (!document.getElementById('hb-css')) {
      var style = el('style', '', CSS); style.id = 'hb-css';
      document.head.insertBefore(style, document.head.firstChild);
    }

    // Which stop
    var stops = H.stops || [];
    var mine = stops.filter(function (s) { return s.slug === game.id; });
    var asked = +new URLSearchParams(location.search).get('stop');
    function count(s) { return (Q.stages && Q.stages(s.stop)) || s.stages || game.stages || 1; }
    function doneOf(n) { return H.store.get().done[n] || []; }
    var info = mine.filter(function (s) { return s.stop === asked; })[0] ||
      mine.filter(function (s) { return doneOf(s.stop).length < count(s); })[0] ||
      mine[0] || { stop: asked || 0, title: game.title };
    var stop = info.stop, stages = count(info);

    var state = 'cover', stage, round, index, view = null, q = null, slips, unaided, helped, repeats = 0;
    var idle = 0, hand = null, handRun = 0, serial = 0, storyEnd = null;

    document.documentElement.classList.add('hb-page');
    var wrap = el('div', 'hb-stage'), sea = el('div', 'hb-back'), layer = el('div', 'hb-play'), bar = el('div', 'hb-bar');
    var area = el('main', 'hb-area'), foot = el('div', 'hb-foot'), dots = el('div', 'hb-dots');
    var home = el('a', 'hb-btn hb-btn--round hb-home', HOME);
    home.href = '/maths/harbour/'; home.setAttribute('aria-label', 'Back to the harbour');
    var replay = button('hb-btn--round hb-replay', 'Watch the story again', SHELL, function () { if (state === 'ask' || state === 'mend') story(resume); });
    var mute = button('hb-btn--round hb-mute', 'Sound', '', function () { H.mute(!H.muted()); showMute(); });
    function showMute() {
      [mute].concat([].slice.call(wrap.querySelectorAll('.hb-over .hb-mute'))).forEach(function (m) {
        m.innerHTML = speaker(H.muted());
        m.setAttribute('aria-pressed', String(H.muted()));
        m.setAttribute('aria-label', H.muted() ? 'Sound is off' : 'Sound is on');
      });
    }
    showMute();
    var bell = button('', 'Ring the bell', H.bell ? H.bell() : '&#128276;', ring);
    bell.className = 'hb-bell';
    if (!hasBell) bell.hidden = true;
    bar.append(home, replay, dots, mute);
    foot.append(bell);
    layer.append(bar, area, foot);
    wrap.append(sea, layer);
    mount.append(wrap);
    // The scenery behind: the game's own place if it has one, else the harbour.
    function placeName(sg) { return (H.place && (typeof game.place === 'function' ? game.place(stop, sg) : game.place)) || null; }
    function backdrop(into, name) {
      var look = { time: game.time || 'day', weather: game.weather || 'clear' };
      try {
        if (name) return H.place(into, name, look);
        if (H.scene) return H.scene(into, look);
      } catch (e) { console.error(e); }
      return null;
    }
    var scene = null, behind;   // behind: the place name now up, null for the harbour, undefined before any
    function setting(sg) {
      var name = placeName(sg);
      if (name === behind) return;
      if (scene && scene.remove) scene.remove();
      behind = name; scene = backdrop(sea, name);
    }
    function startingStage() {
      var first = 1; while (first <= stages && doneOf(stop).indexOf(first) >= 0) first++;
      var chosen = +new URLSearchParams(location.search).get('stage');
      if (chosen >= 1 && chosen <= stages && chosen === Math.floor(chosen)) first = chosen;
      return first > stages ? 1 : first;
    }
    setting(startingStage());

    // Once an answer is in, the play area takes nothing more: a double tap counts once.
    ['pointerdown', 'pointerup', 'click', 'keydown'].forEach(function (t) {
      area.addEventListener(t, function (e) {
        if (state !== 'ask' && state !== 'mend') { e.stopPropagation(); e.preventDefault(); }
      }, true);
    });

    // Ghost hand
    function noHand() { handRun++; clearTimeout(idle); if (hand) hand.remove(); hand = null; }
    function ready() { bell.classList.toggle('is-ready', state === 'ask' && !!view && !!view.answer && view.answer() != null); }
    function rest() { ready(); noHand(); if (state === 'ask' || state === 'mend') idle = setTimeout(ghost, 8000); }
    function rightNow() { try { var a = view.answer ? view.answer() : null; return a != null && Q.isRight(q, a); } catch (e) { return false; } }
    function ghost() {
      noHand();
      if ((state !== 'ask' && state !== 'mend') || !view || !view.ghost) return;
      var targets = [], run = handRun;
      try { targets = [].concat(view.ghost() || []).filter(Boolean); } catch (e) { console.error(e); }
      // The hand shows how to move, never a wrong answer: it goes to the bell only on a stage's first
      // question, and only when the answer is right. After that the glowing bell is enough, so waiting tells the child nothing.
      if (state === 'ask') targets = targets.filter(function (t) { return t !== bell || (index === 0 && rightNow()); });
      if (!targets.length) return;
      hand = el('div', 'hb-hand', HAND); hand.setAttribute('aria-hidden', 'true');
      hand.style.left = innerWidth / 2 + 'px'; hand.style.top = innerHeight - 60 + 'px';
      document.body.append(hand);
      var chain = wait(50);
      targets.forEach(function (t) {
        chain = chain.then(function () {
          if (run !== handRun) return;
          var r = t.getBoundingClientRect();
          hand.style.left = r.left + r.width / 2 + 'px'; hand.style.top = r.top + r.height / 2 + 'px';
          return wait(800).then(function () { if (hand) hand.classList.add('tap'); return wait(300); })
            .then(function () { if (hand) hand.classList.remove('tap'); });
        });
      });
      chain.then(function () { return wait(400); }).then(function () { if (run === handRun) rest(); });
    }
    function touched(e) { if (e.isTrusted !== false && !e.repeat) rest(); }
    window.addEventListener('pointerdown', touched, true);
    window.addEventListener('keydown', touched, true);

    window.addEventListener('keydown', function (e) {
      if (e.repeat && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return; }
      var all = [].filter.call(wrap.querySelectorAll('button,a[href]'), function (b) { return !b.disabled && b.offsetParent !== null && b.tabIndex >= 0; });
      var over = wrap.querySelector('.hb-over');
      if (over) all = all.filter(function (b) { return over.contains(b); });
      if (/^Arrow/.test(e.key) && all.length) {
        var i = all.indexOf(document.activeElement), step = /Left|Up/.test(e.key) ? -1 : 1;
        all[i < 0 ? 0 : (i + step + all.length) % all.length].focus(); e.preventDefault(); return;
      }
      if (over || !view) return;
      if (e.key === 'b' || (e.key === 'Enter' && document.activeElement === document.body)) { if (hasBell) ring(); }
      else if (view.key && (state === 'ask' || state === 'mend')) view.key(e);
    });

    function overlay(cls, name) {
      var o = el('div', 'hb-over ' + cls); wrap.append(o);
      backdrop(o, name);
      // The way back and the sound button stay in reach on covers, stories and finishes.
      if (cls !== 'hb-between') {
        var top = el('div', 'hb-bar hb-top');
        top.append(home.cloneNode(true), button('hb-btn--round hb-mute', 'Sound', '', function () { H.mute(!H.muted()); showMute(); }));
        o.append(top); showMute();
      }
      return o;
    }
    function focusIn(b) { b.focus({ preventScroll: true }); }

    // Story: three scenes over the top of everything, skippable.
    function story(then) {
      var scenes = (typeof game.story === 'function' ? game.story(stop) : game.story) || [];
      if (storyEnd || !scenes.length) { if (!storyEnd) then(); return; }
      var was = state, o = overlay('hb-story', placeName(stage || startingStage())), box = el('div', 'hb-frame'), timer, i = 0;
      state = 'story'; noHand(); H.hush();
      storyEnd = function () {
        clearTimeout(timer); o.remove(); storyEnd = null; state = was; H.hush();
        H.store.set(function (d) { d.seen[stop] = 1; });
        then();
      };
      var skip = button('hb-skip', 'Skip the story', 'Skip &#9654;&#9654;', function () { if (storyEnd) storyEnd(); });
      o.append(box, skip); focusIn(skip);
      (function next() {
        if (i >= scenes.length) return storyEnd();
        var s = scenes[i++]; box.innerHTML = '';
        if (s.draw) s.draw(box, stop);
        if (s.noise) H.noise(s.noise);
        if (s.say) H.say(s.say);
        timer = setTimeout(next, s.ms || 5000);
      })();
    }
    // After a replay: carry on where we were.
    function resume() {
      if (state === 'ask' || state === 'mend') { speak(); rest(); }
      replay.blur();
    }

    function cover() {
      var o = overlay('hb-cover' + (game.cover ? ' has-art' : ''), placeName(startingStage())), h = el('h1', 'hb-title');
      h.textContent = game.title || info.title || '';
      var go = button('hb-btn--go hb-go', 'Play', 'Play &#9654;', function () {
        if (state !== 'cover') return;
        o.remove(); state = 'starting';
        var first = startingStage();
        var begin = function () { startStage(first); };
        if (H.store.get().seen[stop]) begin(); else story(begin);
      });
      var art = el('div', 'hb-frame');
      if (game.cover) o.append(art);
      o.append(h, go); if (game.cover) game.cover(art); focusIn(go);
    }

    function earlierOf(sg) {
      if (sg > 1) return [stop, sg - 1];
      var before = mine.filter(function (s) { return s.stop < stop; }).pop();
      return before ? [before.stop, count(before)] : null;
    }
    function startStage(sg) {
      stage = sg; index = 0; unaided = [];
      setting(sg);
      round = H.makeRound(Q, stop, sg, stages, Math.floor(Math.random() * 1e9), earlierOf(sg), q);
      if (!round.length) return finish();
      ask();
    }
    function speak() { if (game.prompt && q != null) H.say(game.prompt(q)); }
    function clear() { if (view && view.destroy) view.destroy(); view = null; area.innerHTML = ''; }

    function giveHelp(v) { if (v.help) { helped = true; safe('help', function () { return v.help(); }, 15000); } }
    function ask(anew) {
      clear(); if (!anew) { slips = 0; helped = false; } q = round[index]; serial++; state = 'ask';
      dots.innerHTML = '';
      round.forEach(function (_, i) { dots.append(el('span', 'hb-dot dot' + (i < index ? ' on' : ''))); });
      var n = serial;
      view = game.show(area, q, {
        stop: stop, stage: stage, scene: scene, place: behind ? scene : null,
        changed: function () { if (n === serial) rest(); },
        answer: function (a) { if (n === serial && !hasBell) judge(a); }
      }) || {};
      if ((repeats && index < 2) || slips >= 2) giveHelp(view);
      speak(); rest();
      if (index === 0 && !anew) idle = (clearTimeout(idle), setTimeout(ghost, 900));
    }

    function ring() {
      if (state !== 'ask' || !view || !view.answer) return;
      var a = view.answer();
      if (a == null) { wiggle('is-wait'); ghost(); return; }
      H.ding(); wiggle('is-ringing'); judge(a);
    }
    function wiggle(c) { bell.classList.remove('is-ready', 'is-ringing', 'is-wait'); void bell.offsetWidth; bell.classList.add(c); }

    function judge(a) {
      if (state !== 'ask') return;
      noHand();
      var n = serial;
      if (Q.isRight(q, a)) {
        state = 'won'; H.hush(); unaided.push(slips === 0 && !helped);
        var dot = dots.children[index]; if (dot) dot.classList.add('on');
        setTimeout(function () { H.splash(); }, hasBell ? 250 : 0);
        var w = view;
        after(1400, safe('right', function () { return w.right && w.right(); }, 15000)).then(function () { if (n === serial) next(); });
      } else {
        state = 'slip'; slips++; H.say('lets-look');
        setTimeout(function () { if (game.who) H.noise(game.who); }, hasBell ? 250 : 0);
        var v = view;
        after(900, safe('slip', function () { return v.slip && v.slip(a); }, 30000)).then(function () {
          if (n !== serial) return;
          if (slips >= 4) return showAnswer(v, n);
          if (slips >= 2) giveHelp(v);
          if (!v.mend) { state = 'ask'; speak(); rest(); return; }
          state = 'mend';
          var mended = safe('mend', function () { return v.mend(); }, 0);
          rest(); idle = (clearTimeout(idle), setTimeout(ghost, 500));
          mended.then(function () {
            if (n !== serial) return;
            state = 'mended'; noHand(); H.tick();
            setTimeout(function again() {
              if (n !== serial) return;
              if (state === 'story') return setTimeout(again, 500);
              ask(true);
            }, 1100);
          });
        });
      }
    }
    // Four slips: show it being done, kindly, and go on. It doesn't count as known yet.
    function showAnswer(v, n) {
      state = 'reveal'; noHand(); if (!v.reveal) giveHelp(v);
      after(2000, safe('reveal', function () { return v.reveal && v.reveal(); }, 15000)).then(function () {
        if (n !== serial) return;
        unaided.push(false); next();
      });
    }

    function next() {
      if (state === 'story') return setTimeout(next, 500);
      if (++index < round.length) return ask();
      // Done means four unaided in the last five. Otherwise the round again, with help; after two, move on.
      var good = unaided.slice(-5).filter(Boolean).length >= Math.min(4, unaided.length);
      if (!good && repeats < 2) { repeats++; return startStage(stage); }
      repeats = 0;
      var sg = stage;
      H.store.set(function (d) {
        // A stage once done stays done, however a later go turns out.
        if (!good && (d.done[stop] || []).indexOf(sg) >= 0) return;
        var put = good ? d.done : d.tried;
        put[stop] = put[stop] || [];
        if (put[stop].indexOf(sg) < 0) put[stop].push(sg);
        if (good && d.tried[stop]) d.tried[stop] = d.tried[stop].filter(function (x) { return x !== sg; });
      });
      if (sg < stages) between(sg + 1); else finish();
    }

    function between(sg) {
      clear(); noHand(); state = 'between'; serial++; H.cheer();
      if (scene) scene.still(false);
      var o = overlay('hb-between'), pic = el('div', 'hb-frame');
      o.append(pic);
      var ms = game.between ? game.between(pic, stop, sg) : 0;
      if (!game.between) o.append(el('h1', 'hb-title', 'Well done!'));
      setTimeout(function () { o.remove(); startStage(sg); }, ms || 1800);
    }

    function finish() {
      clear(); noHand(); if (scene) scene.still(false); q = null; state = 'finished'; serial++;
      var o = overlay('hb-finish' + (game.finish ? ' has-art' : '')), h = el('h1', 'hb-title', 'Well done!'), pic = el('div', 'hb-frame');
      var row = el('div', 'hb-row');
      // Always by way of the map: the boat is marked done there, and a bottle may be waiting.
      var url = game.nextUrl || '/maths/harbour/';
      var redo = button('hb-btn--sun hb-again', 'Play again', '&#8634; Again', function () {
        if (state !== 'finished') return;
        o.remove(); startStage(1);
      });
      var on = el('a', 'hb-btn hb-btn--go hb-next', 'Next &#9654;'); on.href = url;
      row.append(redo, on); o.append(h, row);
      if (game.finish) { o.insertBefore(pic, row); game.finish(pic, stop); }
      H.cheer(); H.say('brilliant');
      setTimeout(function () { if (o.isConnected) focusIn(on); }, 600);
    }

    function tap(e) { if (e) e.click(); }
    function answer(kind) {
      if (state !== 'ask' || !view || !view.test) return false;
      view.test[kind](); if (hasBell) tap(bell); return true;
    }
    window.HARBOUR_TEST = {
      start: function () { tap(wrap.querySelector('.hb-go')); },
      skip: function () { tap(wrap.querySelector('.hb-skip')); },
      ready: function () { return state === 'ask'; },
      state: function () { return { state: state, stop: stop, stage: stage, stages: stages, index: index, slips: slips, serial: serial }; },
      question: function () { return q; },
      answerRight: function () { return answer('right'); },
      answerWrong: function () { return answer('wrong'); },
      mend: function () { if (state !== 'mend' || !view.test.mend) return false; view.test.mend(); return true; }
    };
    cover();
    return window.HARBOUR_TEST;
  };
})(typeof window !== 'undefined' ? window : globalThis);
