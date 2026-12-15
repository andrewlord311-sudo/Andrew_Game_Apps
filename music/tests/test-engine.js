// Nugget Check — shared test engine.
// One engine for every test: draws one variant per slot per attempt, shuffles
// question and answer order, gives gentle feedback, and builds the result screen
// and printable certificate. Data-driven: each test is a pool file (pool-check-one.js
// etc.) with 10 slots; the engine never hard-codes a question.
//
// Privacy: everything runs in memory in this page. No cookies, no accounts, no
// answers or names sent anywhere. Close the tab and the result is gone — that is
// the privacy feature. The only thing sent is a bare count (see countEvent below):
// that a check was started, finished and whether it was passed, so Andrew can see
// whether the checks are used. It is the same anonymous counter as every other page. The only in-memory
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

  // ---------- counting (anonymous; same counter as music/hit-counter.js) ----------
  // Sends only a name such as p_check_one_start: no answers, no score, no ids, no cookies.
  // Not counted on Andrew's own devices (?nocount=1 on any page) or when testing locally.
  function countEvent(what) {
    try {
      if (localStorage.getItem("tga_no_count") === "1") return;
      if (["andrewlord311-sudo.github.io", "melodyandbarnaby.com", "www.melodyandbarnaby.com"].indexOf(location.hostname) < 0) return;
      var name = ("p_" + String((S.pool && S.pool.id) || "check") + "_" + what).replace(/[^a-z0-9_]/gi, "_").toLowerCase().slice(0, 38);
      var u = "https://nuggets-hits.laura-work1306.workers.dev/hit?g=" + name + "&v=0";
      if (navigator.sendBeacon) navigator.sendBeacon(u);
      else fetch(u, { method: "POST", mode: "no-cors", keepalive: true });
    } catch (e) { /* counting must never break a check */ }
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
  // Recorded piano notes cover MIDI 55-79. Very low and very high questions play the nearest recorded
  // note, speeded down or up, so "low" and "high" can be properly obvious.
  function baseOf(m) { return Math.max(55, Math.min(79, m)); }
  function midiFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function playNote(midi, when, dur) {
    if (!ctx) return;
    var at = when || ctx.currentTime, d = dur || 0.9;
    var base = baseOf(midi);
    if (buf[base]) {
      var s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf[base];
      s.playbackRate.value = Math.pow(2, (midi - base) / 12);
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
  function playPair(n1, n2, gap) {
    ensureAudio().then(function () {
      var t = ctx.currentTime + 0.05;
      playNote(n1, t, 1.0);
      playNote(n2, t + (gap || 0.8), 1.0);
    });
  }
  // Play all the notes at once, like a chord (melody vs harmony, C major chord).
  function playTogether(notes) {
    ensureAudio().then(function () {
      var t = ctx.currentTime + 0.05;
      notes.forEach(function (m) { playNote(m, t, 1.2); });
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

  // ---------- clefs ----------
  // The clefs are drawn from fixed outlines (taken from the Noto Music font), not as text, so they are the
  // same size and in the same place on every phone and browser, whether or not a music font is installed.
  // Glyph units: 1000 per em, y up; 1 staff space = 250 units.
  var CLEF_TREBLE = "M314 801Q300 854 291.0 906.0Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341.0 1252.5Q362 1288 385.5 1311.0Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524.0 1156.0Q534 1106 534 1049Q534 978 515.0 907.5Q496 837 459.5 775.0Q423 713 372 666L407 498Q422 500 432.0 501.0Q442 502 447 502Q508 502 556.0 467.5Q604 433 632.5 377.0Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541.0 -164.5Q544 -182 545.0 -195.0Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376.0Q414 -398 363 -398Q311 -398 271.0 -378.5Q231 -359 208.0 -324.5Q185 -290 185 -245Q185 -197 211.5 -165.0Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357.0 -299.0Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472.0 -320.0Q511 -275 511 -205Q511 -188 507.0 -159.5Q503 -131 493 -91Q483 -51 477.5 -25.0Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96.0 184.0Q50 266 50 361Q50 451 91 530Q132 609 192.5 675.0Q253 741 314 801ZM341 826Q364 838 390.0 870.5Q416 903 440.0 945.0Q464 987 479.0 1029.5Q494 1072 494 1106Q494 1142 483.0 1163.0Q472 1184 445 1184Q421 1184 398.5 1162.0Q376 1140 358.5 1103.5Q341 1067 331.0 1022.0Q321 977 321 930Q321 898 327.5 872.0Q334 846 341 826ZM398 379Q371 373 347.0 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307.0 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151.0Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370.0Q271 410 302.5 442.0Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154.0 156.0Q188 100 247.0 65.5Q306 31 380 31Q400 31 420.5 35.0Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571.0 305.5Q549 341 512.0 362.0Q475 383 429 383Z";
  var CLEF_BASS = "M50 123Q216 231 288 301Q336 348 373.0 408.5Q410 469 431.5 536.0Q453 603 453 669Q453 728 435.0 773.5Q417 819 383.0 845.0Q349 871 302 871Q284 871 264.5 867.0Q245 863 224 855Q181 839 158.0 813.5Q135 788 135 765Q135 756 143.0 752.0Q151 748 158 748Q168 748 183 752Q190 754 196.5 755.0Q203 756 210 756Q248 756 272.0 733.5Q296 711 296 674Q296 638 266.0 612.0Q236 586 195 586Q146 586 111.0 617.0Q76 648 76 697Q76 756 109.0 802.0Q142 848 198.5 874.0Q255 900 324 900Q400 900 460.0 867.0Q520 834 555.5 776.5Q591 719 591 646Q591 551 538 464Q511 419 476.5 379.0Q442 339 389.0 297.5Q336 256 256.0 208.0Q176 160 57 101ZM687 809Q710 809 726.0 793.0Q742 777 742 754Q742 731 726.0 715.5Q710 700 687 700Q664 700 648.0 715.5Q632 731 632 754Q632 777 648.0 793.0Q664 809 687 809ZM687 589Q710 589 726.0 573.0Q742 557 742 534Q742 511 726.0 495.5Q710 480 687 480Q664 480 648.0 495.5Q632 511 632 534Q632 557 648.0 573.0Q664 589 687 589Z";
  var INK = "#2b2250";
  function clefPath(clef, sp) {
    var bottom = sp * 7.2, k = sp / 250;
    if (clef === "bass") {
      // glyph spans y 101..900: top of the clef on the top line, its two dots either side of the F line
      return '<path transform="translate(' + (sp * 0.45 - 50 * k) + " " + (bottom - sp * 0.4) + ") scale(" + k + " " + (-k) + ')" d="' + CLEF_BASS + '" fill="' + INK + '"/>';
    }
    // treble: glyph spans y -398..1334, origin on the bottom line, curl round the G line
    return '<path transform="translate(' + (sp * 0.45 - 50 * k) + " " + bottom + ") scale(" + k + " " + (-k) + ')" d="' + CLEF_TREBLE + '" fill="' + INK + '"/>';
  }
  // A stave from the shared drawing code, with its font-text clef swapped for the fixed clef shape.
  function stave(opts) {
    if (!window.STAVE) return "";
    var svg = window.STAVE.svg(opts);
    return svg.replace(/<text[^>]*Noto Music[^>]*>[^<]*<\/text>/, clefPath(opts.clef || "treble", opts.sp));
  }

  // ---------- pictures (inline SVG, no files) ----------
  function picSVG(key) {
    if (key === "treble-clef" || key === "bass-clef" || key === "note") {
      // cropped to the stave (the full drawing has lots of empty space) and kept to a sensible size
      var sp = 15, o = { notes: key === "note" ? [4] : [], clef: key === "bass-clef" ? "bass" : "treble", w: 140, sp: sp };
      return stave(o).replace(/viewBox="0 0 (\d+) [\d.]+"/, 'viewBox="0 ' + sp * 1.2 + ' $1 ' + sp * 8 + '"').replace('width="100%"', 'width="100%" style="display:block;max-width:190px;margin:0 auto"');
    }
    if (key === "barline") return '<svg viewBox="0 0 60 100" width="60" height="100" role="img" aria-label="A bar line"><path d="M30 8V92" stroke="#2b2250" stroke-width="5" stroke-linecap="round"/></svg>';
    if (key === "dots-even" || key === "dots-uneven") {
      var xs = key === "dots-even" ? [30, 90, 150, 210] : [25, 70, 150, 215];
      var s = '<svg viewBox="0 0 240 50" width="100%" role="img" aria-label="A row of four dots">';
      xs.forEach(function (x) { s += '<circle cx="' + x + '" cy="25" r="13" fill="#2b2250"/>'; });
      return s + "</svg>";
    }
    // Note values, drawn as plain shapes (no music font): a crotchet has a
    // filled head and a stem; a minim has an open head and a stem; a
    // semibreve is an open head with no stem; quavers are two filled heads
    // joined by a beam.
    if (key === "crotchet" || key === "minim" || key === "semibreve" || key === "quaver") {
      var INK2 = "#2b2250";
      // Kept small like the clef pictures: a nearly square viewBox at width
      // 100% would fill the whole option button (seen in the 14 Dec WebKit
      // screenshots — each note was ~700px tall).
      var SZ = 'width="100%" style="display:block;max-width:140px;margin:0 auto"';
      if (key === "crotchet") return '<svg viewBox="0 0 120 100" ' + SZ + ' role="img" aria-label="A crotchet"><ellipse cx="45" cy="62" rx="16" ry="11" fill="' + INK2 + '" transform="rotate(-20 45 62)"/><rect x="57" y="8" width="5" height="56" fill="' + INK2 + '"/></svg>';
      if (key === "minim") return '<svg viewBox="0 0 120 100" ' + SZ + ' role="img" aria-label="A minim"><ellipse cx="45" cy="62" rx="16" ry="11" fill="#fff" stroke="' + INK2 + '" stroke-width="5" transform="rotate(-20 45 62)"/><rect x="57" y="8" width="5" height="56" fill="' + INK2 + '"/></svg>';
      if (key === "semibreve") return '<svg viewBox="0 0 120 100" ' + SZ + ' role="img" aria-label="A semibreve"><ellipse cx="60" cy="55" rx="24" ry="16" fill="#fff" stroke="' + INK2 + '" stroke-width="6" transform="rotate(-12 60 55)"/></svg>';
      return '<svg viewBox="0 0 120 100" ' + SZ + ' role="img" aria-label="Two quavers joined by a beam"><ellipse cx="32" cy="68" rx="15" ry="10" fill="' + INK2 + '" transform="rotate(-20 32 68)"/><ellipse cx="82" cy="68" rx="15" ry="10" fill="' + INK2 + '" transform="rotate(-20 82 68)"/><rect x="44" y="14" width="5" height="56" fill="' + INK2 + '"/><rect x="94" y="14" width="5" height="56" fill="' + INK2 + '"/><rect x="44" y="12" width="55" height="12" fill="' + INK2 + '"/></svg>';
    }
    return "";
  }
  function staveHTML(spec) {
    return stave({ notes: spec.notes || [], clef: spec.clef || "treble", hot: spec.hot || [], label: !!spec.label, w: 360, sp: 19 });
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
        (r.notes || []).forEach(function (m) { midis[baseOf(m)] = 1; });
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
    countEvent("start");
    if (S.intro) S.intro.hidden = true;
    // The long "for grown-ups" note belongs on the start screen only.
    var grown = document.querySelector(".grownups");
    if (grown) grown.hidden = true;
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
        // Optional: hear the notes as well as see them (give the question a notes list)
        if (q.notes && q.notes.length) {
          var hearNotes = el("button", "btn", "▶ Hear it");
          hearNotes.type = "button";
          hearNotes.addEventListener("click", function () { playPair(q.notes[0], q.notes[1] === undefined ? q.notes[0] : q.notes[1], q.gap); });
          body.appendChild(hearNotes);
        }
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
    // How the notes sound: together (a chord) or one after another, with an
    // optional gap — quavers are quick, two sounds in one beat (gap 0.3).
    function playQ() {
      if (q.together) { playTogether(q.notes); return; }
      // "once": a single sound (for "how many sounds?"), not the note twice
      if (q.once) { ensureAudio().then(function () { playNote(q.notes[0], ctx.currentTime + 0.05, 1.0); }); return; }
      playPair(q.notes[0], q.notes[1] === undefined ? q.notes[0] : q.notes[1], q.gap);
    }
    var play = el("button", "btn big-play", "▶ Hear it");
    play.type = "button";
    play.addEventListener("click", playQ);
    body.appendChild(play);
    var again = el("button", "btn", "Hear it again");
    again.type = "button";
    again.addEventListener("click", playQ);
    body.appendChild(again);
    // Auto-play once, now the audio context is unlocked by the Start/Next tap.
    playQ();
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
    var NS = "http://www.w3.org/2000/svg";
    var left = q.pairs.map(function (p) { return p[0]; });
    var right = shuffle(q.pairs.map(function (p) { return p[1]; }));
    var wrong = 0, picked = null, done = 0;
    var grid = el("div", "match-grid");
    grid.style.position = "relative";
    grid.style.columnGap = "clamp(56px, 22vw, 110px)";
    var colL = el("div", "match-col"), colR = el("div", "match-col");
    var lines = [];                       // joined pairs: { l: button, r: button }
    var temp = null;                      // a wrong try, shown briefly in red
    var overlay = document.createElementNS(NS, "svg");
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible";
    var leftBtns = [], rightBtns = [];

    function pt(b, side) {
      var g = grid.getBoundingClientRect(), r = b.getBoundingClientRect();
      return { x: (side === "L" ? r.right : r.left) - g.left, y: r.top + r.height / 2 - g.top };
    }
    function add(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      overlay.appendChild(n);
      return n;
    }
    function redraw() {
      while (overlay.firstChild) overlay.removeChild(overlay.firstChild);
      // a small dot on the inside edge of every button: where a line starts and ends
      leftBtns.concat(rightBtns).forEach(function (b) {
        var side = b.dataset.side, p = pt(b, side);
        var cls = b.classList.contains("right") ? "#1f9d6b" : (b.classList.contains("picked") ? "#e8a100" : "#2b2250");
        add("circle", { cx: p.x, cy: p.y, r: 7, fill: cls });
      });
      lines.forEach(function (ln) {
        var a = pt(ln.l, "L"), c = pt(ln.r, "R");
        add("line", { x1: a.x, y1: a.y, x2: c.x, y2: c.y, stroke: "#1f9d6b", "stroke-width": 6, "stroke-linecap": "round" });
      });
      if (temp) {
        var a2 = pt(temp.l, "L"), c2 = pt(temp.r, "R");
        add("line", { x1: a2.x, y1: a2.y, x2: c2.x, y2: c2.y, stroke: "#c8102e", "stroke-width": 5, "stroke-dasharray": "2 10", "stroke-linecap": "round" });
      }
    }
    function clearPick() {
      leftBtns.concat(rightBtns).forEach(function (x) { x.classList.remove("picked"); });
      picked = null;
    }
    function choose(b, side, txt) {
      if (b.disabled) return;
      if (!picked || picked.side === side) {            // first pick, or change your mind on the same side
        clearPick();
        b.classList.add("picked");
        picked = { side: side, text: txt, b: b };
        redraw();
        return;
      }
      var l = side === "R" ? picked : { text: txt, b: b };
      var r = side === "R" ? { text: txt, b: b } : picked;
      var want = q.pairs.find(function (p) { return p[0] === l.text; })[1];
      if (r.text === want) {
        l.b.disabled = true; r.b.disabled = true;
        clearPick();
        l.b.classList.add("right"); r.b.classList.add("right");
        lines.push({ l: l.b, r: r.b });
        done++;
        redraw();
        if (done === q.pairs.length) answer(wrong <= 1, q, null, null);
      } else {
        wrong++;
        var pair = { l: l.b, r: r.b };
        temp = pair;
        l.b.classList.add("shake"); r.b.classList.add("shake");
        clearPick();
        redraw();
        setTimeout(function () {
          l.b.classList.remove("shake"); r.b.classList.remove("shake");
          if (temp === pair) temp = null;
          redraw();
        }, 600);
      }
    }
    left.forEach(function (txt) {
      var b = el("button", "opt match", esc(txt));
      b.type = "button"; b.dataset.side = "L";
      b.addEventListener("click", function () { choose(b, "L", txt); });
      leftBtns.push(b); colL.appendChild(b);
    });
    right.forEach(function (txt) {
      var b = el("button", "opt match", esc(txt));
      b.type = "button"; b.dataset.side = "R";
      b.addEventListener("click", function () { choose(b, "R", txt); });
      rightBtns.push(b); colR.appendChild(b);
    });
    grid.appendChild(colL);
    grid.appendChild(colR);
    grid.appendChild(overlay);
    body.appendChild(grid);
    body.appendChild(el("p", "hint", "Tap a letter on the left, then the letter that goes with it on the right. A line joins each pair."));
    var onResize = function () { if (grid.isConnected) redraw(); else window.removeEventListener("resize", onResize); };
    window.addEventListener("resize", onResize);
    requestAnimationFrame(redraw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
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
    countEvent("done");
    if (score >= S.passMark) countEvent("pass");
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
