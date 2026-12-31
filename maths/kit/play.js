/* HARBOUR.play({ game, questions, mount }): runs one stop. Needs sound.js, voice.js, stops.js;
   uses harbour.css, characters.js, scene.js and places.js when the page has them.
   questions (questions.js, also runs in Node):
     make(stop, stage, seed) -> one question | all(stop, stage) -> every question
     isRight(q, answer)      | stages(stop) -> how many stages (else stops.js, else game.stages)
   game:
     id (slug as in stops.js), title, who ('dollop'...), bell (default true)
     task(q) -> name of the kind of turn this is (default q.kind). The first time a child meets a task
                in this game, the character does one whole turn (WATCH ME), the child does that same turn with
                the hand showing each move (YOUR TURN), and only then does the round go on.
     sample(q, stop, stage) -> the small, clear question for that show (default: a low one of the same task)
     prompt(q) -> voice id or [ids]
     show(el, q, ctx) -> view. Draw the question into el with real <button>s.
     place: 'picnic' or (stop, stage) -> name: HARBOUR.place behind question and cover (else scene)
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
     goal()    -> element(s) that say what is wanted: lit up first in WATCH ME, and again beside match() at the end
     match()   -> element(s) the child has made, that should agree with the goal
     tally()   -> the count so far, shown big beside match() and said, after each move while showing and helping
     tallyAt() -> an element: the count sits at its right edge instead (when match() is spread out)
     step()    -> the next single move towards the right answer: an element to tap, or
                  { el, to, act, ms }: the hand goes to el (and on to `to`, for a drag) while act() does it.
                  null: nothing left but the bell. false: busy, ask again. Works from any half-done state.
     (show's ctx has watching: true in the show, helping: true in the child's practice turn)
     key(e)    -> extra keys (Tab, arrows, Enter and Space already work)
     test: { right(), wrong(), mend() }  press the real controls
   game.cover(el), game.finish(el, stop): full-screen pictures for the first and last screens.
   game.between(el, stop, nextStage) -> ms: the short celebration before a new stage.
   HARBOUR.makeRound(questions, stop, stage, stages, seed, earlier, last) -> 6 questions (pure).
   window.HARBOUR_TEST: start() skip() ready() state() question() answerRight() answerWrong() mend()
   ?stop=N&stage=M picks both (&task=name puts that task first). A stage is done with 4 unaided in the last 5; else the round repeats with
   help on two (twice over), then moves on as tried. Helped answers never count. A mended question is
   shown again from new. slip (30 s), right, help, mend, reveal (15 s) can fail without freezing play.
   Saves to localStorage harbour.v1: {done:{stop:[stages]}, tried, seen, taught:{'slug:task':1}, mute}. */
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
    '@media (max-width:360px){.hb-stage .hb-bar{gap:6px;padding:6px}.hb-stage .hb-dots{gap:4px}.hb-stage .hb-dot{width:9px;height:9px}}' +
    '@media (max-height:600px),(max-width:360px){.hb-stage .hb-bar{padding:6px}.hb-stage .hb-bar .hb-btn{width:56px;height:56px;min-width:56px;min-height:56px;padding:0}.hb-stage .hb-foot{min-height:0}.hb-stage .hb-bell{width:76px;height:80px;min-width:76px;min-height:80px;padding:2px}}' +
    '@media (max-height:500px) and (min-aspect-ratio:1/1){.hb-stage .hb-foot{position:absolute;right:8px;bottom:4px}}' +
    ':where(.hb-row){display:flex;gap:16px;flex-wrap:wrap;justify-content:center}' +
    ':where(.hb-hand){position:fixed;z-index:8;pointer-events:none;width:56px;height:64px;margin:-4px 0 0 -18px;transition:left .7s,top .7s,transform .15s}' +
    '.hb-hand.is-big{width:92px;height:105px;margin:-6px 0 0 -30px;filter:drop-shadow(0 5px 0 rgba(23,58,77,.35))}.hb-hand.is-big svg{width:100%;height:100%}' +
    '.hb-hand.is-quick{transition-duration:.25s,.25s,.1s}' +
    '.hb-ripple{position:fixed;z-index:7;pointer-events:none;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;border:7px solid #ffc02e;animation:hb-ripple .5s ease-out both}@keyframes hb-ripple{from{transform:scale(.3);opacity:1}to{transform:scale(1.25);opacity:0}}' +
    '.hb-ring{position:fixed;z-index:6;pointer-events:none;box-sizing:border-box;border:7px solid #ffc02e;border-radius:24px;box-shadow:0 0 0 4px #2b2250,0 0 26px 10px rgba(255,192,46,.75);animation:hb-halo .6s ease-in-out infinite alternate}@keyframes hb-halo{from{transform:scale(1)}to{transform:scale(1.05)}}' +
    '.hb-turn{display:none;align-items:center;gap:8px;padding:4px 18px 4px 10px;border-radius:999px;border:4px solid #2b2250;background:#2b2250;color:#fff;font:700 1.35rem Quicksand,system-ui,sans-serif;white-space:nowrap}.hb-turn svg{width:46px;height:44px;display:block}.is-watch .hb-turn svg{width:92px}' +
    '.hb-tally{position:fixed;z-index:7;pointer-events:none;min-width:1.5em;box-sizing:border-box;padding:0 .3em;text-align:center;transform:translate(-50%,-50%);border:5px solid #2b2250;border-radius:999px;background:#ffc02e;color:#2b2250;font:400 3rem/1.35 "Fredoka One",Quicksand,sans-serif;animation:hb-pop .35s ease-out}@keyframes hb-pop{from{scale:.7}60%{scale:1.2}to{scale:1}}' +
    '.is-watch .hb-turn,.is-try .hb-turn{display:inline-flex}.is-try .hb-turn{background:#ffc02e;color:#2b2250;animation:hb-halo .6s ease-in-out 6 alternate}' +
    '.is-watch .hb-dot,.is-try .hb-dot,.is-watch .hb-replay{display:none}.hb-stage .hb-bar .hb-skip{display:none;padding:0 14px}.is-watch .hb-bar .hb-skip{display:inline-flex;width:auto!important;white-space:nowrap}' +
    '.hb-stage.is-watch::after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;border:12px solid #2b2250;border-radius:26px;box-shadow:0 0 0 40px #2b2250}.is-watch .hb-bar{padding:18px 22px 4px}' +
    '@media (max-width:600px){.hb-turn{font-size:1rem;gap:4px;padding:2px 10px 2px 6px}.hb-turn svg,.is-watch .hb-turn svg{width:30px;height:28px}.is-watch .hb-turn svg{width:56px}.is-watch .hb-bar .hb-home{display:none}.hb-stage.is-watch::after{border-width:7px}.is-watch .hb-bar{padding:12px 12px 2px}.hb-hand.is-big{width:72px;height:82px;margin:-5px 0 0 -23px}}' +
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
  // Show me again: an eye with a turning arrow.
  var EYE = '<path d="M3,20 Q20,3 37,20 Q20,37 3,20 Z" fill="#fff" stroke-width="3" ' + INK + '/><circle cx="20" cy="20" r="7.5" fill="#2b2250"/><circle cx="22.5" cy="17.5" r="2.4" fill="#fff"/>';
  var AGAIN = drawn('<path d="M33,12 A15,15 0 1 0 35,22" fill="none" stroke-width="3.6" ' + INK + '/><path d="M35,4 V13 H26" fill="none" stroke-width="3.6" ' + INK + '/><path d="M10,20 Q20,10 30,20 Q20,30 10,20 Z" fill="#fff" stroke-width="2.4" ' + INK + '/><circle cx="20" cy="20" r="4" fill="#2b2250"/>');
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
    var idle = 0, hand = null, handRun = 0, serial = 0, skipShow = null, practice = null, fresh = false;

    document.documentElement.classList.add('hb-page');
    var wrap = el('div', 'hb-stage'), sea = el('div', 'hb-back'), layer = el('div', 'hb-play'), bar = el('div', 'hb-bar');
    var area = el('main', 'hb-area'), foot = el('div', 'hb-foot'), dots = el('div', 'hb-dots');
    var home = el('a', 'hb-btn hb-btn--round hb-home', HOME);
    home.href = '/maths/harbour/'; home.setAttribute('aria-label', 'Back to the harbour');
    var replay = button('hb-btn--round hb-replay', 'Show me again', AGAIN, function () { if (state === 'ask' || state === 'mend') showMe(); });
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
    var sign = el('span', 'hb-turn'), skip = button('hb-skip', 'Skip: let me play', 'Skip &#9654;&#9654;', function () { if (skipShow) skipShow(); });
    dots.append(sign);
    bar.append(home, replay, dots, skip, mute);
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
        if (state === 'watch' && e.isTrusted === false) return;   // the character's own taps
        if (state !== 'ask' && state !== 'mend') { e.stopPropagation(); e.preventDefault(); }
      }, true);
    });

    // Ghost hand
    function noHand() { handRun++; clearTimeout(idle); if (hand) hand.remove(); hand = null; [].forEach.call(document.querySelectorAll('.hb-ring.is-next'), function (e) { e.remove(); }); }
    function ready() { bell.classList.toggle('is-ready', state === 'ask' && !!view && !!view.answer && view.answer() != null); }
    function rest() { ready(); noHand(); if (state === 'ask' || state === 'mend') idle = setTimeout(ghost, practice && state === 'ask' ? 1100 : 8000); }
    function rightNow() { try { var a = view.answer ? view.answer() : null; return a != null && Q.isRight(q, a); } catch (e) { return false; } }
    function ghost() {
      noHand();
      if ((state !== 'ask' && state !== 'mend') || !view || !(view.ghost || view.step)) return;
      var targets = [], run = handRun, guided = practice && state === 'ask' && view.step;
      try {
        if (guided) { var m = rightNow() ? null : view.step(); if (m === false) return rest(); targets = m ? [m.el || m, m.to].filter(Boolean) : [bell]; }
        else targets = [].concat(view.ghost ? view.ghost() || [] : []).filter(Boolean);
      } catch (e) { console.error(e); }
      // The hand shows how to move, never a wrong answer: it goes to the bell only on a stage's first
      // question, and only when the answer is right. After that the glowing bell is enough, so waiting tells the child nothing.
      if (state === 'ask') targets = targets.filter(function (t) { return t !== bell || ((practice || index === 0) && rightNow()); });
      if (!targets.length) return;
      hand = el('div', 'hb-hand' + (guided ? ' is-big' : ''), HAND); hand.setAttribute('aria-hidden', 'true');
      hand.style.left = innerWidth / 2 + 'px'; hand.style.top = innerHeight - 60 + 'px';
      if (guided) {
        // Helping: the thing to touch glows, and the hand stays by it until it is touched.
        var at = targets[0].getBoundingClientRect(), glow = ringRound([targets[0]]); if (glow) glow.classList.add('is-next');
        hand.style.left = at.left + at.width / 2 + 50 + 'px'; hand.style.top = Math.min(innerHeight - 60, at.top + at.height / 2 + 90) + 'px';
      }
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
      chain.then(function () { return wait(400); }).then(function () { if (run === handRun) { if (guided) ghost(); else rest(); } });
    }
    function touched(e) { if (state !== 'watch' && e.isTrusted !== false && !e.repeat) rest(); }      // the show keeps its own hand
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
      // The way back and the sound button stay in reach on covers and finishes.
      if (cls !== 'hb-between') {
        var top = el('div', 'hb-bar hb-top');
        top.append(home.cloneNode(true), button('hb-btn--round hb-mute', 'Sound', '', function () { H.mute(!H.muted()); showMute(); }));
        o.append(top); showMute();
      }
      return o;
    }
    function focusIn(b) { b.focus({ preventScroll: true }); }

    // WATCH ME: the character does one whole turn on the real screen: what is wanted, each move, the bell, the cheer.
    function task(x) { return String((game.task ? game.task(x, stop, stage) : x && x.kind) || 'turn'); }
    var toldNow = {};      // also kept here, in case this device cannot save
    function known(t) { var k = game.id + ':' + t; return toldNow[k] || (H.store.get().taught || {})[k]; }
    function taughtKey(x) { return game.id + ':' + task(x); }   // once shown, not shown again at a later stop
    function sample(x) {
      var s = null, kind = task(x);
      try { s = game.sample && game.sample(x, stop, stage); } catch (e) { console.error(e); }
      if (s) return s;
      // Else a low one of the same task: small numbers, but never an answer of nothing.
      var pool = []; for (var i = 0; Q.make && i < 40; i++) pool.push(Q.make(stop, stage, 101 + i * 7919));
      if (!Q.make) pool = Q.all(stop, stage).slice(0, 200);
      function size(o) { return (JSON.stringify(o).match(/\d+/g) || []).reduce(function (t, n) { return t + (+n < 2 ? 9 : +n); }, 0); }
      return pool.filter(function (o) { return o && task(o) === kind; }).sort(function (a, b) { return size(a) - size(b); })[0] || x;
    }
    function turnSign(kind) {
      wrap.classList.toggle('is-watch', kind === 'watch'); wrap.classList.toggle('is-try', kind === 'try');
      sign.innerHTML = kind === 'watch' ? '<svg viewBox="0 0 84 40" aria-hidden="true">' + EYE + '<g transform="translate(43 0)">' + EYE + '</g></svg>Watch me' : kind === 'try' ? HAND + 'Your turn' : '';
    }
    function boxOf(list) {
      var r = null;
      [].concat(list || []).filter(Boolean).forEach(function (e) {
        var b = e.getBoundingClientRect(); if (!b.width) return;
        r = r ? { l: Math.min(r.l, b.left), t: Math.min(r.t, b.top), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom };
      });
      return r;
    }
    function ringRound(list) {
      var b = boxOf(list); if (!b) return null;
      var o = el('div', 'hb-ring'), p = 10, l = Math.max(8, b.l - p), t = Math.max(8, b.t - p);
      o.style.cssText = 'left:' + l + 'px;top:' + t + 'px;width:' + (Math.min(innerWidth - 8, b.r + p) - l) + 'px;height:' + (Math.min(innerHeight - 8, b.b + p) - t) + 'px';
      wrap.append(o); return o;
    }
    // The count so far, while the character shows and while the hand helps.
    var lastTally = null;
    function noTally() { lastTally = null; [].forEach.call(document.querySelectorAll('.hb-tally'), function (e) { e.remove(); }); }
    function tally(v) {
      var n = null; try { n = v && v.tally ? v.tally() : null; } catch (e) { console.error(e); }
      if (n === lastTally) return;
      noTally(); lastTally = n; if (!n) return;
      if (typeof n === 'number') H.sayNumber(n);
      setTimeout(function () {
        var b = lastTally === n && v === view && v.match && boxOf(v.match()); if (!b) return;
        var o = el('div', 'hb-tally', String(n)); wrap.append(o);
        var half = o.offsetHeight / 2, over = b.t - half - 14 > 70;
        var inside = !over && b.b - b.t > 160;    // a big spread: in its last corner, off the buttons
        if (v.tallyAt) { var at = v.tallyAt().getBoundingClientRect(); o.style.left = at.right + 'px'; o.style.top = at.top + at.height / 2 + 'px'; return; }
        o.style.left = Math.min(innerWidth - 50, Math.max(50, inside ? b.r - o.offsetWidth / 2 : (b.l + b.r) / 2)) + 'px';
        o.style.top = (over ? b.t - half - 14 : inside ? b.b - half : Math.min(innerHeight - half - 8, b.b + half + 14)) + 'px';
      }, 420);
    }
    // The spoken "what to do" for this task, if one has been recorded (H.howClips in voice.js).
    function howLine(x) { return (H.howClips || {})[game.id + ':' + task(x)] || null; }
    // Resolves true when seen to the end, false when skipped.
    function watch(x) {
      clear(); noHand(); H.hush(); serial++; q = x; state = 'watch'; turnSign('watch');
      var over = false, end, from = serial, n = function () { return !over && serial === from; };
      var gone = new Promise(function (ok) { end = ok; });
      function tidy() { over = true; skipShow = null; [].forEach.call(document.querySelectorAll('.hb-ring,.hb-ripple'), function (e) { e.remove(); }); noHand(); noTally(); clear(); H.hush(); turnSign(''); }
      skipShow = function () { if (n()) { tidy(); end(false); } };
      view = game.show(area, x, { stop: stop, stage: stage, scene: scene, place: behind ? scene : null, watching: true, changed: function () {}, answer: function () {} }) || {};
      var v = view, paw = hand = el('div', 'hb-hand is-big', HAND), lastEl = null, same = 0;
      paw.style.left = innerWidth / 2 + 'px'; paw.style.top = innerHeight + 20 + 'px'; paw.setAttribute('aria-hidden', 'true');
      function go(e) { var r = e.getBoundingClientRect(); paw.style.left = r.left + r.width / 2 + 'px'; paw.style.top = r.top + r.height / 2 + 'px'; return r; }
      // At what is wanted, not on top of it.
      function pointAt(list) { var b = boxOf(list); if (b) { paw.style.left = (b.l + b.r) / 2 + 'px'; paw.style.top = Math.min(innerHeight - 70, b.b + 4) + 'px'; } }
      function pause(ms) { return wait(ms).then(function () { if (!n()) throw 'over'; }); }
      function press(e, act, to, ms) {
        same = e === lastEl ? same + 1 : 0; lastEl = e; var quick = same > 1, fast = same > 4; paw.classList.toggle('is-quick', quick);
        go(e);
        return pause(fast ? 130 : quick ? 280 : 950).then(function () {
          paw.classList.add('tap'); var r = e.getBoundingClientRect(), t = el('div', 'hb-ripple');
          t.style.left = r.left + r.width / 2 + 'px'; t.style.top = r.top + r.height / 2 + 'px'; wrap.append(t); setTimeout(function () { t.remove(); }, 600);
          if (to) { act(); go(to); return pause(ms || 900).then(function () { tally(v); }); }
          return pause(fast ? 80 : 140).then(function () { if (act) act(); else e.click(); tally(v); });
        }).then(function () { paw.classList.remove('tap'); return pause(to ? 300 : ms || (fast ? 130 : quick ? 260 : 620)); }).then(function () { tally(v); });
      }
      var moves = 0, idleFor = 0;
      function turn() {
        var a = v.answer ? v.answer() : null;
        if (a != null && Q.isRight(x, a)) return;
        if (moves > 60 || idleFor > 40) throw 'stuck';
        var m = v.step ? v.step() : null;
        if (!m) { idleFor++; return pause(200).then(turn); }
        moves++; idleFor = 0;
        return press(m.el || m, m.act, m.to, m.ms).then(turn);
      }
      var goal = function () { return v.goal ? v.goal() : null; }, rings = [], spoken = null;
      pause(500).then(function () {
        spoken = H.say(howLine(x) ? ['lets-look', howLine(x)] : ['lets-look'].concat(game.prompt ? game.prompt(x) : []));
        document.body.append(paw);
        var g = goal(); if (!g) return pause(1200);
        rings = [ringRound(g)]; paw.getBoundingClientRect(); pointAt(g);
        // A recorded line is heard out before anything moves.
        return Promise.all([pause(2600), howLine(x) ? Promise.race([spoken, wait(7000)]) : null]).then(function () { if (!n()) throw 'over'; if (rings[0]) rings[0].remove(); });
      }).then(turn).then(function () {
        // What was wanted, and what has been made: the same.
        var g = goal(), made = v.match && v.match();
        if (!g || !made) return pause(500);
        rings = [ringRound(g), ringRound(made)]; pointAt(made);
        return pause(1900).then(function () { rings.forEach(function (r) { if (r) r.remove(); }); });
      }).then(function () {
        if (!hasBell) return;
        bell.classList.add('is-ready'); rings = [ringRound([bell])];
        return press(bell, function () { rings.forEach(function (r) { if (r) r.remove(); }); H.ding(); wiggle('is-ringing'); }, null, 500);
      }).then(function () {
        paw.style.top = innerHeight + 60 + 'px'; H.splash();
        return after(1500, safe('right', function () { return v.right && v.right(); }, 12000));
      }).catch(function (e) { if (e !== 'over') console.error('HARBOUR: watch me stopped', stop, stage, task(x), e); }).then(function () {
        if (n()) { tidy(); end(true); }
      });
      return gone;
    }
    // The show, then the same turn with the hand to help, then the round.
    function teach(x, then) {
      var s = sample(x), k = taughtKey(x);
      function told() { practice = null; toldNow[k] = 1; turnSign(''); H.store.set(function (d) { d.seen[stop] = 1; (d.taught = d.taught || {})[k] = 1; }); fresh = true; round[index] = likeIt(s, round[index]); then(); }
      watch(s).then(function (seen) {
        if (!seen) return told();
        practice = { q: s, then: told }; ask();
      });
    }
    // The first turn alone looks like the turn just shown: a question of the same kind, close in size, with
    // another answer. Never the odd one out (nothing hidden, one biscuit for two) that the round may open with.
    function likeIt(s, was) {
      function flat(v, out) { if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { flat(v[k], out); }); else out.push(v); return out; }
      var a = flat(s, []), ans = function (x) { try { return JSON.stringify(Q.answer(x)); } catch (e) { return ''; } };
      var used = round.map(function (x) { return JSON.stringify(x); }), mine = JSON.stringify(s), right = ans(s), pool = [];
      for (var i = 0; i < 300; i++) { if (Q.make) pool.push(Q.make(stop, stage, i * 7919)); }
      if (!Q.make) pool = Q.all(stop, stage).slice();
      var near = [], had = {};
      pool.forEach(function (x) {
        var k = JSON.stringify(x);
        if (!x || had[k] || k === mine || task(x) !== task(s) || (used.indexOf(k) >= 0 && k !== JSON.stringify(was))) return;
        had[k] = 1;
        var b = flat(x, []), far = Math.abs(a.length - b.length) * 3;
        a.forEach(function (v, i) {
          var w = b[i];
          if (typeof v === 'number' && typeof w === 'number') far += Math.abs(v - w) / (1 + Math.abs(v)) + (w === 0 && v !== 0 ? 4 : w === 1 && v > 1 ? 1.5 : 0);
          else if (v !== w) far += 2;
        });
        near.push({ q: x, far: far + (ans(x) === right ? 1.5 : 0) });
      });
      near.sort(function (m, n) { return m.far - n.far; });
      near = near.slice(0, Math.min(5, Math.ceil(near.length / 3)));
      return near.length ? near[Math.floor(Math.random() * near.length)].q : was;
    }
    // The button: the show again, then back to the same question.
    function showMe() {
      var back = q, s = sample(q), trying = practice; practice = null; replay.blur();
      watch(s).then(function () {
        if (trying) { practice = trying; return ask(); }
        q = back; if (JSON.stringify(s) === JSON.stringify(back)) helped = true;
        ask(true);
      });
    }

    function cover() {
      var o = overlay('hb-cover' + (game.cover ? ' has-art' : ''), placeName(startingStage())), h = el('h1', 'hb-title');
      h.textContent = game.title || info.title || '';
      var go = button('hb-btn--go hb-go', 'Play', 'Play &#9654;', function () {
        if (state !== 'cover') return;
        o.remove(); state = 'starting';
        var first = startingStage();
        startStage(first);
      });
      var art = el('div', 'hb-frame');
      if (game.cover) o.append(art);
      o.append(h, go); if (game.cover) game.cover(art); focusIn(go);
    }

    function earlierOf(sg) {
      // Only what this child has really met: a look back must never be somebody's first sight of a task.
      var d = H.store.get();
      function met(st, g) { return [d.done[st], d.tried[st]].some(function (l) { return l && l.indexOf(g) >= 0; }); }
      if (sg > 1) return met(stop, sg - 1) ? [stop, sg - 1] : null;
      var before = mine.filter(function (s) { return s.stop < stop; }).pop();
      return before && met(before.stop, count(before)) ? [before.stop, count(before)] : null;
    }
    function startStage(sg) {
      stage = sg; index = 0; unaided = [];
      setting(sg);
      round = H.makeRound(Q, stop, sg, stages, Math.floor(Math.random() * 1e9), earlierOf(sg), q);
      // ?task=name puts a question of that task first (for testing its show).
      var want = new URLSearchParams(location.search).get('task');
      for (var i = 0; want && i < 400; i++) { var t = Q.make ? Q.make(stop, sg, i * 7919) : Q.all(stop, sg)[i]; if (t && task(t) === want) { round[0] = t; break; } }
      if (!round.length) return finish();
      // A second way is never taught before the first (game.after: { task: the one it follows }).
      round.slice().forEach(function (x, i) {
        var first = !want && (game.after || {})[task(x)], is = function (y) { return y && task(y) === first; };
        if (!first || round.slice(0, i).some(is)) return;
        var plain = round.slice(i).filter(is)[0], j = round.indexOf(plain);
        if (!plain) { if (known(first)) return; plain = (Q.all ? Q.all(stop, sg) : []).filter(is)[0]; }
        if (!plain) return;
        if (j >= 0) round[j] = x;
        round[i] = plain;
      });
      ask();
    }
    function speak() { if (game.prompt && q != null) H.say(game.prompt(q)); }
    function clear() { if (view && view.destroy) view.destroy(); view = null; area.innerHTML = ''; bell.classList.remove('is-ready'); noTally(); }

    function giveHelp(v) { if (v.help) { helped = true; safe('help', function () { return v.help(); }, 15000); } }
    function ask(anew) {
      var next = practice ? practice.q : round[index];
      if (!practice && !anew && !known(task(next))) return teach(next, ask);
      clear(); if (!anew) { slips = 0; helped = false; } q = next; serial++; state = 'ask';
      turnSign(practice ? 'try' : '');
      dots.innerHTML = ''; dots.append(sign);
      round.forEach(function (_, i) { dots.append(el('span', 'hb-dot dot' + (i < index ? ' on' : ''))); });
      var n = serial;
      view = game.show(area, q, {
        stop: stop, stage: stage, scene: scene, place: behind ? scene : null, helping: !!practice, index: index,
        changed: function () { if (n === serial) { rest(); if (practice && state === 'ask') tally(view); } },
        answer: function (a) { if (n === serial && !hasBell) judge(a); }
      }) || {};
      if (!practice && ((repeats && index < 2) || slips >= 2)) giveHelp(view);
      if (practice && !anew) H.say(['your-turn'].concat(howLine(q) || (game.prompt ? game.prompt(q) : []))); else speak();
      rest();
      var alone = fresh && !practice; if (alone) fresh = false;
      // Straight after the show and the helped turn the hand stays away: the child has seen what to do.
      if (practice || (index === 0 && !anew && !alone)) idle = (clearTimeout(idle), setTimeout(ghost, 900));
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
        state = 'won'; H.hush(); if (!practice) unaided.push(slips === 0 && !helped);
        var dot = !practice && dots.querySelectorAll('.hb-dot')[index]; if (dot) dot.classList.add('on');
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
            setTimeout(function () {
              if (n !== serial) return;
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
        if (!practice) unaided.push(false); next();
      });
    }

    function next() {
      if (practice) return practice.then();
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
      skip: function () { if (skipShow) skipShow(); },
      ready: function () { return state === 'ask'; },
      state: function () { return { state: state, practice: !!practice, stop: stop, stage: stage, stages: stages, index: index, slips: slips, serial: serial }; },
      question: function () { return q; },
      // The kinds of task in a stage of this stop, so a test can film every show.
      tasks: function (sg) {
        var was = stage, out = {}; stage = sg;
        for (var i = 0; i < 300; i++) { var x = Q.make ? Q.make(stop, sg, i * 7919) : Q.all(stop, sg)[i]; if (x) out[task(x)] = 1; }
        stage = was; return Object.keys(out);
      },
      answerRight: function () { return answer('right'); },
      answerWrong: function () { return answer('wrong'); },
      mend: function () { if (state !== 'mend' || !view.test.mend) return false; view.test.mend(); return true; }
    };
    cover();
    return window.HARBOUR_TEST;
  };
})(typeof window !== 'undefined' ? window : globalThis);
