/* Hello, World!: sounds, all made on the spot (no files). Silent until the first touch. HD.sound('pop'), HD.loop('fire') -> stop() */
(function () {
  var HD = window.HD, ac = null, out = null, noise = null, KEY = 'hello-world.v1', mem = null;
  // What is kept, on this device only: which places are finished, and whether the sound is off.
  var strs = function (a) { return Array.isArray(a) ? a.filter(function (s) { return typeof s === 'string'; }) : []; };
  HD.store = {
    get: function () { var d = mem; try { d = JSON.parse(localStorage.getItem(KEY)) || d; } catch (e) {} d = d && typeof d === 'object' ? d : {}; var h = Array.isArray(d.home) && isFinite(d.home[0]) && isFinite(d.home[1]) ? [+d.home[0], +d.home[1]] : null; return { done: strs(d.done), games: strs(d.games), home: h, mute: d.mute === true, still: d.still === true }; },
    set: function (fn) { var d = HD.store.get(); fn(d); mem = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  };
  var off = HD.store.get().mute;
  HD.muted = function () { return off; };
  HD.mute = function (v) { off = !!v; HD.store.set(function (d) { d.mute = off; }); if (out) out.gain.value = off ? 0 : .5; if (off) HD.hush(true); };
  function unlock() {
    HD.unlocked = true; var A = window.AudioContext || window.webkitAudioContext; if (!A || HD.fast) return;
    if (!ac) { ac = new A(); out = ac.createGain(); out.gain.value = off ? 0 : .5; out.connect(ac.destination); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); var d = noise.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    if (ac.state !== 'running') ac.resume().catch(function () {});
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function (k) { window.addEventListener(k, function (e) { if (e.isTrusted) unlock(); }, true); });
  function tone(f, at, len, v, type, to) { var t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len + .02); }
  function hiss(at, len, v, f, q, type, to) { var t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = type || 'bandpass'; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + len); b.Q.value = q || 1; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.03, len / 4)); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + len + .02); }
  var S = {
    pop: function () { tone(420, 0, .12, .25, 'sine', 760); }, snap: function () { tone(520, 0, .09, .25, 'triangle'); tone(780, .06, .16, .22, 'triangle'); }, nope: function () { tone(240, 0, .16, .16, 'sine', 190); },
    ding: function () { [880, 1320, 1760].forEach(function (f, i) { tone(f, i * .02, .9, .14 / (i + 1)); }); }, cheer: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .09, .5, .18, 'triangle'); }); },
    whoosh: function () { hiss(0, .7, .3, 300, .8, 'bandpass', 2400); }, magic: function () { for (var i = 0; i < 9; i++) tone(700 * Math.pow(1.12, i), i * .06, .4, .07, 'sine'); },
    step: function () { hiss(0, .06, .09, 500, 1); }, splash: function () { hiss(0, .45, .32, 1400, .7, 'bandpass', 500); }, sizzle: function () { hiss(0, .9, .16, 5200, .6, 'highpass'); }, crackle: function () { for (var i = 0; i < 5; i++) hiss(Math.random() * .4, .03, .25, 1800 + Math.random() * 2500, 2); },
    clunk: function () { tone(130, 0, .14, .4, 'square', 70); hiss(0, .07, .2, 900, 1); }, crash: function () { hiss(0, 1, .5, 700, .5, 'lowpass', 90); tone(80, 0, .5, .4, 'sine', 40); }, boom: function () { tone(90, 0, .9, .6, 'sine', 30); hiss(0, .7, .3, 300, .5, 'lowpass', 60); },
    scribble: function () { hiss(0, .07, .07, 2600, 1.4); }, paper: function () { hiss(0, .22, .14, 3600, .7); }, bell: function () { [660, 1580, 2210].forEach(function (f, i) { tone(f, 0, 1.4, .16 / (i + 1)); }); }, ring: function () { for (var i = 0; i < 8; i++) { tone(1250, i * .05, .05, .12, 'square'); } },
    chuff: function () { hiss(0, .24, .3, 420, .8); }, whistle: function () { tone(880, 0, .7, .12, 'triangle'); tone(1110, 0, .7, .1, 'triangle'); hiss(0, .7, .05, 3000, 1); }, engine: function () { for (var i = 0; i < 8; i++) tone(75, i * .05, .06, .2, 'square'); }, tick: function () { hiss(0, .02, .22, 3200, 3); },
    drum: function () { tone(150, 0, .2, .4, 'sine', 80); }, fanfare: function () { [392, 523, 523, 659, 784].forEach(function (f, i) { tone(f, i * .13, .32, .13, 'sawtooth'); }); }, pump: function () { hiss(0, .18, .2, 700, 1, 'bandpass', 1500); }, roar: function () { hiss(0, 2.6, .5, 160, .6, 'lowpass', 700); }
  };
  // One warm wooden note, for the rain drums and the globe. n = steps of a five-note scale.
  HD.note = function (n, v) { if (!ac || off || HD.fast || document.hidden) return; var f = 261.63 * Math.pow(2, [0, 2, 4, 7, 9][((n % 5) + 5) % 5] / 12 + Math.floor(n / 5)); tone(f, 0, .7, v || .3, 'sine'); tone(f * 4, 0, .12, (v || .3) * .25, 'sine'); };
  HD.sound = function (n) { if (!ac || off || HD.fast || document.hidden) return; try { S[n] && S[n](); } catch (e) {} };
  HD.loop = function (n, every) { var on = true, live = HD.alive(); (function go() { if (!on || !live()) return; HD.sound(n); setTimeout(go, every || 400); })(); return function () { on = false; }; };
})();
