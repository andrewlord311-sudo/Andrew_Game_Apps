// Nugget Check — shared test engine.
// One engine for every test: draws one variant per slot per attempt, shuffles
// question and answer order, gives gentle feedback, and builds the result screen
// and printable certificate. Data-driven: each test is a pool file (pool-check-one.js
// etc.) with 10 slots; the engine never hard-codes a question.
//
// Privacy: everything runs in memory in this page. No localStorage, no
// sessionStorage, no cookies, no accounts, nothing sent anywhere. Close the tab
// and the result is gone — that is the privacy feature. The only in-memory
// carry-over is the list of variants seen in the immediately previous attempt
// (so a retake is a genuinely different test); it resets if the page reloads.
//
// Sound: the Jingle Bells Trail pattern — lazy AudioContext, unlock on the first
// pointerdown, await resume before scheduling, real piano samples with a
// triangle-oscillator fallback, so the first tap is never silent.
window.TEST_ENGINE = (() => {
  "use strict";

  var SAMPLE_BASE = "/music/christmas/piano/";
  var lastVariantIds = []; // in-memory only, previous attempt in this page session

  // ---------- small helpers ----------
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB"; u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch (e) { /* speech is a nicety, never a blocker */ }
  }

  // ---------- audio ----------
  var ctx = null, buf = {};
  function unlock() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") return ctx.resume();
    return Promise.resolve();
  }
  function ensureAudio() { return unlock().then(loadSamples); }
  document.addEventListener("pointerdown", function () { unlock().then(loadSamples); }, { once: true });
  var sampleMidis = [];
  function loadSamples() {
    if (!ctx) return Promise.resolve();
    var missing = sampleMidis.filter(function (m) { return !buf[m]; });
    if (!missing.length) return Promise.resolve();
    return Promise.all(missing.map(function (m) {
      return fetch(SAMPLE_BASE + m + ".mp3").then(function (r) {
        if (!r.ok) throw new Error("sample " + m);
        return r.arrayBuffer();
      }).then(function (ab) { return ctx.decodeAudioData(ab); }).then(function (b) { buf[m] = b; }).catch(function () { /* oscillator fallback */ });
    }));
  }
  function midiFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function playNote(midi, when, dur) {
    if (!ctx) return;
    var at = when || ctx.currentTime, d = dur || 0.9;
    if (buf[midi]) {
      var s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf[midi];
      g.gain.setValueAtTime(0.9, at);
      g.gain.exponentialRampToValueAtTime(0.001, at + d);
      s.connect(g); g.connect(ctx.destination);
      s.start(at); s.stop(at + d + 0.1);
    } else {
      var o = ctx.createOscillator(), g2 = ctx.createGain();
      o.type = "triangle"; o.frequency.value = midiFreq(midi);
      g2.gain.setValueAtTime(0.25, at);
      g2.gain.exponentialRampToValueAtTime(0.001, at + d);
      o.connect(g2); g2.connect(ctx.destination);
      o.start(at); o.stop(at + d + 0.1);
    }
  }
  function playClick(when) {
    if (!ctx) return;
    var at = when || ctx.currentTime;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = 880;
    g.gain.setValueAtTime(0.4, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.09);
    o.connect(g); g.connect(ctx.destination);
    o.start(at); o.stop(at + 0.12);
  }
  function playPair(n1, n2) {
    ensureAudio().then(function () {
      var t = ctx.currentTime + 0.05;
      playNote(n1, t, 1.0);
      playNote(n2, t + 0.8, 1.0);
    });
  }
  // Play a 4-beat pattern on a loop. Returns a stop function.
  function playBeatLoop(pattern, tempo) {
    var beat = 60 / tempo, timer = null, step = 0;
    var intervals = pattern === "even" ? [1, 1, 1, 1] : [1, 0.7, 1.3, 0.9];
    function tick() {
      var now = ctx ? ctx.currentTime : 0;
      playClick(now + 0.03);
      var gap = beat * intervals[step % 4];
      step++;
      timer = setTimeout(tick, gap * 1000);
    }
    ensureAudio().then(function () { tick(); });
    return function () { if (timer) clearTimeout(timer); };
  }
  // Play a 4-beat pattern once (for the steady/wobbly question).
  function playBeatOnce(pattern, tempo) {
    var beat = 60 / tempo;
    var intervals = pattern === "even" ? [1, 1, 1, 1] : [1, 0.7, 1.3, 0.9];
    ensureAudio().then(function () {
      var t = ctx.currentTime + 0.08, at = t;
      for (var i = 0; i < 4; i++) { playClick(at); at += beat * intervals[i]; }
    });
  }

  // ---------- pictures (inline SVG, no files) ----------
  function picSVG(key) {
    if (key === "treble-clef") return window.STAVE ? window.STAVE.svg({ notes: [], clef: "treble", w: 140, sp: 15 }) : "";
    if (key === "bass-clef") return window.STAVE ? window.STAVE.svg({ notes: [], clef: "bass", w: 140, sp: 15 }) : "";
    if (key === "note") return window.STAVE ? window.STAVE.svg({ notes: [4], clef: "treble", w: 140, sp: 15 }) : "";
    if (key === "barline") return '<svg viewBox="0 0 60 100" width="60" height="100" role="img" aria-label="A bar line"><path d="M30 8V92" stroke="#2b2250" stroke-width="5" stroke-linecap="round"/></svg>';
    if (key === "dots-even" || key === "dots-uneven") {
      var xs = key === "dots-even" ? [30, 90, 150, 210] : [25, 70, 150, 215];
      var s = '<svg viewBox="0 0 240 50" width="100%" role="img" aria-label="A row of four dots">';
      xs.forEach(function (x) { s += '<circle cx="' + x + '" cy="25" r="13" fill="#2b2250"/>'; });
      return s + "</svg>";
    }
    return "";
  }
  function staveHTML(spec) {
    if (!window.STAVE) return "";
    return window.STAVE.svg({ notes: spec.notes || [], clef: spec.clef || "treble", hot: spec.hot || [], w: 360, sp: 19 });
  }
  function dotsHTML(dots) {
    var s = '<div class="beatdots" role="img" aria-label="A bar with ' + dots.filled + ' of ' + dots.total + ' beats filled">';
    for (var i = 0; i < dots.total; i++) {
      var filled = i < dots.filled;
      var missing = dots.missing === i;
      s += '<span class="bdot' + (filled ? " on" : "") + (missing ? " missing" : "") + '" data-i="' + i + '">' + (filled ? "●" : "○") + "</span>";
    }
    return s + "</div>";
  }

  // ---------- keyboard ----------
  var NOTE_NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  var WHITE_PC = { 0: 1, 2: 1, 4: 1, 5: 1, 7: 1, 9: 1, 11: 1 };
  function buildKeyboard(low, high, opts) {
    opts = opts || {};
    var wrap = el("div", "kb");
    var whites = [];
    for (var m = low; m <= high; m++) if (WHITE_PC[m % 12]) whites.push(m);
    var nW = whites.length, wPct = 100 / nW;
    whites.forEach(function (m, i) {
      var b = el("button", "wkey" + (i === whites.length - 1 ? " last" : ""), "<span>" + NOTE_NAMES[m % 12] + "</span>");
      b.type = "button";
      b.dataset.midi = m;
      b.setAttribute("aria-label", NOTE_NAMES[m % 12] + " key");
      b.style.left = (i * wPct) + "%";
      b.style.width = wPct + "%";
      if (opts.glow === m) b.classList.add("glow");
      wrap.appendChild(b);
    });
    for (var k = low; k <= high; k++) {
      if (WHITE_PC[k % 12]) continue;
      // black key sits between the white keys either side of it
      var after = whites.findIndex(function (w) { return w > k; });
      if (after < 0) continue;
      var b2 = el("button", "bkey", "");
      b2.type = "button";
      b2.dataset.midi = k;
      b2.setAttribute("aria-label", NOTE_NAMES[k % 12] + " key");
      b2.style.left = (after * wPct) + "%";
      b2.style.width = (wPct * 0.62) + "%";
      if (opts.glow === k) b2.classList.add("glow");
      wrap.appendChild(b2);
    }
    wrap.addEventListener("pointerdown", function (e) {
      var b = e.target.closest("button");
      if (!b || b.disabled) return;
      e.preventDefault();
      var midi = parseInt(b.dataset.midi, 10);
      ensureAudio().then(function () { playNote(midi, 0, 0.9); });
      if (opts.onTap) opts.onTap(midi, b);
    });
    return wrap;
  }
  function keyboardMidis(low, high) {
    var out = [];
    for (var m = low; m <= high; m++) out.push(m);
    return out;
  }

  // ---------- attempt assembly ----------
  // Resolve a variant: plain variants pass through; {ref:{from,slot,variant}}
  // pulls the canonical variant from another pool (cumulative slots).
  function resolveVariant(v, pools) {
    if (v.ref) {
      var src = pools[v.ref.from];
      if (!src) return null;
      var slot = src.slots.find(function (s) { return s.slot === v.ref.slot; });
      if (!slot) return null;
      var found = slot.variants.find(function (x) { return x.id === v.ref.variant; });
      if (!found) return null;
      var copy = Object.assign({}, found);
      copy.id = v.id; // this test's slot id, for the no-repeat list
      copy.slot = v.slot || slot.slot;
      return copy;
    }
    return v;
  }
  function drawAttempt(pool, pools) {
    var questions = [];
    pool.slots.forEach(function (slot) {
      var resolved = slot.variants.map(function (v) { return resolveVariant(v, pools); }).filter(Boolean);
      if (!resolved.length) return;
      // Never repeat a variant the child saw in the immediately previous
      // attempt in this page session (in-memory only).
      var fresh = resolved.filter(function (v) { return lastVariantIds.indexOf(v.id) === -1; });
      var pick = (fresh.length ? fresh : resolved)[Math.floor(Math.random() * (fresh.length ? fresh.length : resolved.length))];
      var q = Object.assign({}, pick);
      q.slot = slot.slot;
      q.skill = slot.skill;
      q.nugget = q.nugget || slot.nugget;
      q.nuggetTitle = q.nuggetTitle || slot.nuggetTitle;
      q.cumulative = !!slot.cumulative;
      questions.push(q);
    });
    return shuffle(questions);
  }

  // ---------- mount / flow ----------
  var S = null; // session state
  function mount(cfg) {
    S = {
      pool: cfg.pool, pools: cfg.pools || {}, nuggetLinks: cfg.nuggetLinks || {},
      hubUrl: cfg.hubUrl || "/music/tests/",
      passMark: cfg.passMark || 7,
      questions: [], index: 0, score: 0, results: [],
      intro: document.getElementById("intro"),
      startBtn: document.getElementById("start-btn"),
      test: document.getElementById("test"),
      result: document.getElementById("result"),
      qArea: document.getElementById("q-area"),
      progress: document.getElementById("progress"),
      feedback: document.getElementById("feedback"),
      nextBtn: document.getElementById("next-btn")
    };
    // Collect every MIDI the pool might play, so samples preload.
    var midis = {};
    cfg.pool.slots.forEach(function (slot) {
      slot.variants.forEach(function (v) {
        var r = resolveVariant(v, S.pools) || v;
        (r.notes || []).forEach(function (m) { midis[m] = 1; });
        if (r.kb) keyboardMidis(r.kb.low, r.kb.high).forEach(function (m) { midis[m] = 1; });
        if (r.accept) r.accept.forEach(function (m) { midis[m] = 1; });
        if (r.glow) midis[r.glow] = 1;
      });
    });
    sampleMidis = Object.keys(midis).map(Number);
    if (S.startBtn) S.startBtn.addEventListener("click", function () { startAttempt(); });
    if (S.nextBtn) S.nextBtn.addEventListener("click", function () { nextQuestion(); });
  }
  function startAttempt() {
    S.questions = drawAttempt(S.pool, S.pools);
    S.index = 0; S.score = 0; S.results = [];
    if (S.intro) S.intro.hidden = true;
    if (S.result) S.result.hidden = true;
    if (S.test) S.test.hidden = false;
    renderQuestion();
    window.scrollTo(0, 0);
  }
  function renderQuestion() {
    var q = S.questions[S.index];
    S.qArea.innerHTML = "";
    S.feedback.innerHTML = "";
    S.feedback.hidden = true;
    S.nextBtn.hidden = true;
    S.nextBtn.disabled = true;
    // Progress
    if (S.progress) {
      var dots = "";
      for (var i = 0; i < S.questions.length; i++) {
        dots += '<span class="pdot' + (i < S.index ? " done" : "") + (i === S.index ? " now" : "") + '"></span>';
      }
      S.progress.innerHTML = '<span class="ptext">Question ' + (S.index + 1) + " of " + S.questions.length + "</span>" + dots;
    }
    var title = el("h2", "q-text", esc(q.q));
    S.qArea.appendChild(title);
    // Hear the question (device speech, nothing sent anywhere)
    var hear = el("button", "btn hear", "🔊 Hear the question");
    hear.type = "button";
    hear.addEventListener("click", function () { speak(q.q); });
    S.qArea.appendChild(hear);
    var body = el("div", "q-body");
    S.qArea.appendChild(body);
    renderBody(q, body);
  }
  function renderBody(q, body) {
    switch (q.format) {
      case "mc": renderOptions(q, body, q.options); break;
      case "stave-choice":
        body.appendChild(el("div", "stave-box", staveHTML(q.stave)));
        renderOptions(q, body, q.options);
        break;
      case "stave-pick": renderStavePick(q, body); break;
      case "keyboard": renderKeyboardQ(q, body); break;
      case "listen": renderListen(q, body); break;
      case "beat": renderBeat(q, body); break;
      case "tap-beat": renderTapBeat(q, body); break;
      case "tap-dot": renderTapDot(q, body); break;
      case "matching": renderMatching(q, body); break;
      default: body.appendChild(el("p", "", "This question could not be shown. Tap Next to carry on.")); S.nextBtn.hidden = false; S.nextBtn.disabled = false;
    }
    // Dots display (bar-full questions)
    if (q.dots && q.format !== "tap-dot") {
      var d = el("div", "dots-wrap", dotsHTML(q.dots));
      body.insertBefore(d, body.firstChild);
    }
  }
  function optionButton(opt, onPick) {
    var b = el("button", "opt", "");
    b.type = "button";
    if (opt.pic) b.innerHTML = picSVG(opt.pic);
    else b.textContent = opt.t;
    b.addEventListener("click", function () { onPick(opt, b); });
    return b;
  }
  function renderOptions(q, body, options) {
    var opts = shuffle(options);
    var grid = el("div", "opts");
    var answered = false;
    opts.forEach(function (opt) {
      grid.appendChild(optionButton(opt, function (o, b) {
        if (answered) return;
        answered = true;
        grid.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        answer(!!o.correct, q, b, function () {
          // Highlight the right answer.
          Array.prototype.forEach.call(grid.querySelectorAll("button"), function (x, i) {
            if (opts[i] && opts[i].correct) x.classList.add("right");
          });
        });
      }));
    });
    body.appendChild(grid);
  }
  function renderStavePick(q, body) {
    var cards = shuffle(q.cards);
    var grid = el("div", "opts pick2");
    var answered = false;
    cards.forEach(function (card) {
      var b = el("button", "opt stave-card", staveHTML(card.stave));
      b.type = "button";
      b.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        grid.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        answer(!!card.correct, q, b, function () {
          Array.prototype.forEach.call(grid.querySelectorAll("button"), function (x, i) {
            if (cards[i].correct) x.classList.add("right");
          });
        });
      });
      grid.appendChild(b);
    });
    body.appendChild(grid);
  }
  function renderKeyboardQ(q, body) {
    var answered = false;
    var kb = buildKeyboard(q.kb.low, q.kb.high, {
      glow: q.glow,
      onTap: function (midi, b) {
        if (answered) return;
        var ok = false;
        if (q.answerLetter) ok = NOTE_NAMES[midi % 12] === q.answerLetter;
        else if (q.accept) ok = q.accept.indexOf(midi) !== -1;
        answered = true;
        var all = body.querySelectorAll(".kb button");
        all.forEach(function (x) { x.disabled = true; });
        answer(ok, q, b, function () {
          var good = [];
          if (q.answerLetter) {
            for (var m = q.kb.low; m <= q.kb.high; m++) if (NOTE_NAMES[m % 12] === q.answerLetter) good.push(m);
          } else if (q.accept) good = q.accept.slice();
          all.forEach(function (x) {
            if (good.indexOf(parseInt(x.dataset.midi, 10)) !== -1) x.classList.add("right");
          });
        });
      }
    });
    body.appendChild(kb);
    body.appendChild(el("p", "hint", "Tap a key on the piano. It will play its note."));
  }
  function renderListen(q, body) {
    var play = el("button", "btn big-play", "▶ Hear it");
    play.type = "button";
    play.addEventListener("click", function () { playPair(q.notes[0], q.notes[1] === undefined ? q.notes[0] : q.notes[1]); });
    body.appendChild(play);
    var again = el("button", "btn", "Hear it again");
    again.type = "button";
    again.addEventListener("click", function () { playPair(q.notes[0], q.notes[1] === undefined ? q.notes[0] : q.notes[1]); });
    body.appendChild(again);
    // Auto-play once, now the audio context is unlocked by the Start/Next tap.
    playPair(q.notes[0], q.notes[1] === undefined ? q.notes[0] : q.notes[1]);
    renderOptions(q, body, q.options);
    // Sound-off fallback: a skip that never counts as wrong.
    if (q.fallback) {
      var skip = el("button", "skip", "Can't hear it? Tap here for a question without sound.");
      skip.type = "button";
      skip.addEventListener("click", function () {
        var fb = Object.assign({}, q.fallback);
        fb.id = q.id; // keep the original variant id, so the no-repeat rule still applies
        fb.slot = q.slot; fb.skill = q.skill; fb.nugget = q.nugget; fb.nuggetTitle = q.nuggetTitle;
        S.questions[S.index] = fb;
        renderQuestion();
      });
      body.appendChild(skip);
    }
  }
  function renderBeat(q, body) {
    var play = el("button", "btn big-play", "▶ Hear the beat");
    play.type = "button";
    play.addEventListener("click", function () { playBeatOnce(q.pattern, q.tempo); });
    body.appendChild(play);
    playBeatOnce(q.pattern, q.tempo);
    renderOptions(q, body, q.options);
    if (q.fallback) {
      var skip = el("button", "skip", "Can't hear it? Tap here for a question without sound.");
      skip.type = "button";
      skip.addEventListener("click", function () {
        var fb = Object.assign({}, q.fallback);
        fb.id = q.id; // keep the original variant id, so the no-repeat rule still applies
        fb.slot = q.slot; fb.skill = q.skill; fb.nugget = q.nugget; fb.nuggetTitle = q.nuggetTitle;
        S.questions[S.index] = fb;
        renderQuestion();
      });
      body.appendChild(skip);
    }
  }
  function renderTapBeat(q, body) {
    var beat = 60 / q.tempo, taps = [], stopLoop = null, done = false;
    var count = el("p", "tap-count", "Tap the big button 4 times, in time with the beat.");
    body.appendChild(count);
    var tap = el("button", "btn tap-big", "👏 TAP");
    tap.type = "button";
    body.appendChild(tap);
    var again = el("button", "btn", "Play the beat again");
    again.type = "button";
    again.addEventListener("click", function () {
      if (done) return;
      taps = [];
      count.textContent = "Tap the big button 4 times, in time with the beat.";
      if (stopLoop) stopLoop();
      stopLoop = playBeatLoop("even", q.tempo);
    });
    body.appendChild(again);
    stopLoop = playBeatLoop("even", q.tempo);
    tap.addEventListener("click", function () {
      if (done) return;
      taps.push(performance.now());
      count.textContent = "Taps: " + taps.length + " of 4";
      if (taps.length >= q.beats) {
        done = true;
        if (stopLoop) stopLoop();
        var ok = true;
        for (var i = 1; i < taps.length; i++) {
          var gap = (taps[i] - taps[i - 1]) / 1000;
          if (Math.abs(gap - beat) > beat * 0.4) ok = false;
        }
        answer(ok, q, tap, null);
      }
    });
  }
  function renderTapDot(q, body) {
    var d = el("div", "dots-wrap", dotsHTML(q.dots));
    body.appendChild(d);
    var answered = false;
    d.querySelectorAll(".bdot").forEach(function (dot) {
      dot.style.cursor = "pointer";
      dot.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var ok = parseInt(dot.dataset.i, 10) === q.dots.missing;
        d.querySelectorAll(".bdot").forEach(function (x) { x.style.pointerEvents = "none"; });
        answer(ok, q, dot, function () {
          d.querySelectorAll(".bdot").forEach(function (x) {
            if (parseInt(x.dataset.i, 10) === q.dots.missing) x.classList.add("right");
          });
        });
      });
    });
    body.appendChild(el("p", "hint", "Tap the empty beat — the one that is missing."));
  }
  function renderMatching(q, body) {
    var left = q.pairs.map(function (p) { return p[0]; });
    var right = shuffle(q.pairs.map(function (p) { return p[1]; }));
    var matched = {}, wrong = 0, picked = null, done = 0;
    var grid = el("div", "match-grid");
    var colL = el("div", "match-col"), colR = el("div", "match-col");
    var leftBtns = {}, rightBtns = {};
    left.forEach(function (txt) {
      var b = el("button", "opt match", esc(txt));
      b.type = "button";
      b.addEventListener("click", function () {
        if (b.disabled) return;
        if (picked && picked.side === "L") picked.b.classList.remove("picked");
        Object.keys(leftBtns).forEach(function (k) { leftBtns[k].classList.remove("picked"); });
        b.classList.add("picked");
        picked = { side: "L", text: txt, b: b };
      });
      leftBtns[txt] = b;
      colL.appendChild(b);
    });
    right.forEach(function (txt) {
      var b = el("button", "opt match", esc(txt));
      b.type = "button";
      b.addEventListener("click", function () {
        if (b.disabled || !picked || picked.side !== "L") return;
        var want = q.pairs.find(function (p) { return p[0] === picked.text; })[1];
        if (txt === want) {
          picked.b.disabled = true; b.disabled = true;
          picked.b.classList.add("right"); b.classList.add("right");
          matched[picked.text] = true;
          done++;
          picked = null;
          if (done === q.pairs.length) {
            answer(wrong <= 1, q, null, null);
          }
        } else {
          wrong++;
          b.classList.add("shake");
          picked.b.classList.add("shake");
          setTimeout(function () {
            b.classList.remove("shake");
            if (picked) picked.b.classList.remove("shake");
            if (picked) picked.b.classList.remove("picked");
            picked = null;
          }, 450);
        }
      });
      rightBtns[txt] = b;
      colR.appendChild(b);
    });
    grid.appendChild(colL);
    grid.appendChild(colR);
    body.appendChild(grid);
    body.appendChild(el("p", "hint", "Tap a letter on the left, then tap its match on the right."));
  }

  // ---------- answering / feedback / result ----------
  function nuggetLink(n, title) {
    var l = S.nuggetLinks[n];
    if (!l) return esc(title || ("Nugget " + n));
    return '<a href="' + esc(l.url) + '">' + esc(title || l.title || ("Nugget " + n)) + "</a>";
  }
  function answer(correct, q, btn, reveal) {
    if (correct) {
      S.score++;
      ensureAudio().then(function () {
        var t = ctx.currentTime + 0.05;
        playNote(72, t, 0.5); playNote(76, t + 0.12, 0.7);
      });
    } else {
      ensureAudio().then(function () { playNote(60, 0, 0.6); });
    }
    S.results.push({ slot: q.slot, skill: q.skill, nugget: q.nugget, nuggetTitle: q.nuggetTitle, correct: correct });
    if (reveal) reveal();
    if (btn) btn.classList.add(correct ? "right" : "wrong");
    var f = S.feedback;
    f.hidden = false;
    var mascot = "";
    try {
      if (window.MASCOTS) mascot = window.MASCOTS.html(correct ? "melody" : "barnaby", "fb-mascot", { pose: correct ? "cheer" : "wave" });
    } catch (e) { /* mascots are a nicety */ }
    f.innerHTML = '<div class="fb-inner">' + mascot +
      (correct
        ? "<p><strong>Lovely!</strong> That is right. Melody is cheering.</p>"
        : "<p><strong>Good try!</strong> Have another look at " + nuggetLink(q.nugget, q.nuggetTitle) + " — then try again next time.</p>") +
      "</div>";
    S.nextBtn.hidden = false;
    S.nextBtn.disabled = false;
    S.nextBtn.textContent = S.index + 1 >= S.questions.length ? "See my result →" : "Next question →";
    S.nextBtn.focus();
  }
  function nextQuestion() {
    if (S.index + 1 >= S.questions.length) { showResult(); return; }
    S.index++;
    renderQuestion();
    window.scrollTo(0, 0);
  }
  function starsFor(score) {
    if (score >= 10) return 3;
    if (score === 9) return 2;
    if (score >= 7) return 1;
    return 0;
  }
  function showResult() {
    var score = S.score, total = S.questions.length, stars = starsFor(score);
    lastVariantIds = S.questions.map(function (q) { return q.id; });
    if (S.test) S.test.hidden = true;
    var r = S.result;
    r.hidden = false;
    r.innerHTML = "";
    var today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    var mascots = "";
    try {
      if (window.MASCOTS) mascots = window.MASCOTS.html("melody", "res-mascot", { pose: "cheer" }) + window.MASCOTS.html("barnaby", "res-mascot", { pose: "wave" });
    } catch (e) { /* mascots are a nicety */ }
    var head = el("div", "res-head", mascots +
      "<h2>" + (score >= S.passMark ? "You did it!" : "Nearly there!") + "</h2>" +
      "<p class=\"res-score\">You got <strong>" + score + " out of " + total + "</strong> right.</p>" +
      (stars ? '<p class="res-stars" aria-label="' + stars + " star" + (stars > 1 ? "s" : "") + '">' + "★".repeat(stars) + "☆".repeat(3 - stars) + "</p>" : ""));
    r.appendChild(head);
    if (score < S.passMark) {
      var missed = {};
      S.results.forEach(function (x) { if (!x.correct) missed[x.nugget] = x.nuggetTitle; });
      var box = el("div", "res-box", "<p>Have another go at these, then try the check again — it will be a different test next time.</p>");
      var ul = el("ul", "rewatch");
      Object.keys(missed).forEach(function (n) {
        var li = el("li", "", nuggetLink(parseInt(n, 10), missed[n]));
        ul.appendChild(li);
      });
      box.appendChild(ul);
      r.appendChild(box);
    }
    if (score >= S.passMark) {
      var cert = el("section", "certificate", "");
      cert.id = "certificate";
      cert.innerHTML =
        '<div class="cert-inner">' +
        '<p class="cert-kicker">Melody &amp; Barnaby&rsquo;s Music Nuggets</p>' +
        "<h3>" + esc(S.pool.title) + "</h3>" +
        "<p>I checked what I know after Nuggets " + esc(S.pool.nuggets) + ".</p>" +
        '<p class="cert-stars" aria-label="' + stars + " star" + (stars > 1 ? "s" : "") + '">' + "★".repeat(stars) + "☆".repeat(3 - stars) + "</p>" +
        '<p class="cert-score">' + score + " out of " + total + " right</p>" +
        '<p class="cert-name">Awarded to __________</p>' +
        '<p class="cert-date">' + esc(today) + "</p>" +
        '<p class="cert-foot">Well done! Ask a grown-up to write your name on the line.</p>' +
        "</div>";
      r.appendChild(cert);
      var printBtn = el("button", "btn", "🖨️ Print my certificate");
      printBtn.type = "button";
      printBtn.addEventListener("click", function () { window.print(); });
      r.appendChild(printBtn);
    }
    var again = el("button", "btn green", "↻ Try the check again");
    again.type = "button";
    again.addEventListener("click", function () { startAttempt(); });
    r.appendChild(again);
    var back = el("a", "btn link", "← Back to the music tests");
    back.href = S.hubUrl;
    r.appendChild(back);
    window.scrollTo(0, 0);
  }

  return { mount: mount, _draw: drawAttempt, _resolve: resolveVariant };
})();
