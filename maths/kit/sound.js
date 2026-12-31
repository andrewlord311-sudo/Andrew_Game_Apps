/* Tenpenny Harbour sounds: WebAudio only, silent until the first tap or key.
   HARBOUR.noise('dollop'|'twill'|'snick'|'fettle'|'bob'), tick(), ding() (the bell), cheer(), splash(),
   mute(true|false), muted(), audio() (the AudioContext, or null), store (the harbour.v1 save). */
(function () {
  var H = window.HARBOUR = window.HARBOUR || {};
  var KEY = 'harbour.v1', memory = null, ac = null, out = null, noiseBuf = null;

  H.store = H.store || {
    // Whatever is on the device, hand back a sound shape: a damaged save must never blank a game.
    get: function () {
      var d = memory;
      try { d = JSON.parse(localStorage.getItem(KEY)) || d; } catch (e) {}
      function object(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
      function stages(v) {
        var from = object(v), to = {};
        Object.keys(from).forEach(function (k) { if (Array.isArray(from[k])) to[k] = from[k].filter(Number.isInteger); });
        return to;
      }
      d = object(d);
      return { done: stages(d.done), tried: stages(d.tried), seen: object(d.seen), taught: object(d.taught), mute: d.mute === true };
    },
    set: function (change) {
      var d = H.store.get(); change(d); memory = d;
      try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    }
  };
  var quiet = !!H.store.get().mute;

  function unlock() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ac) {
      ac = new AC(); out = ac.createGain(); out.gain.value = quiet ? 0 : 0.6; out.connect(ac.destination);
    }
    if (ac.state !== 'running') ac.resume().catch(function () {});
  }
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(function (t) {
    window.addEventListener(t, function (e) { if (e.isTrusted) unlock(); }, true);
  });

  function env(at, len, vol) {
    var g = ac.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    g.connect(out); return g;
  }
  // tone: start delay, length, from Hz, to Hz, wave, volume, optional low-pass Hz
  function tone(t, len, from, to, type, vol, low) {
    var at = ac.currentTime + t, o = ac.createOscillator(), g = env(at, len, vol);
    o.type = type; o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(to, at + len);
    if (low) { var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = low; o.connect(f); f.connect(g); }
    else o.connect(g);
    o.start(at); o.stop(at + len + 0.02);
  }
  function hiss(t, len, from, to, vol, q) {
    if (!noiseBuf) {
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var at = ac.currentTime + t, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = env(at, len, vol);
    s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.Q.value = q || 1;
    f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + len);
    s.connect(f); f.connect(g); s.start(at); s.stop(at + len + 0.02);
  }

  var sounds = {
    dollop: function () { tone(0, 0.55, 165, 70, 'sawtooth', 0.5, 520); tone(0.5, 0.22, 90, 62, 'square', 0.3, 260); },
    twill: function () { [0, 0.34].forEach(function (t) { tone(t, 0.26, 330, 620, 'sawtooth', 0.14, 1400); }); },
    snick: function () { [0, 0.09, 0.18, 0.34].forEach(function (t) { hiss(t, 0.045, 2600, 2200, 0.9, 8); }); },
    fettle: function () {
      for (var i = 0; i < 9; i++) tone(i * 0.04, 0.038, 120 - i * 4, 80, 'sawtooth', 0.3, 700);
      [1900, 2500, 1600, 2900, 2100].forEach(function (f, i) { tone(0.4 + i * 0.055, 0.09, f, f * 0.97, 'triangle', 0.2); });
    },
    bob: function () { tone(0, 0.14, 520, 880, 'sine', 0.35); },
    tick: function () { tone(0, 0.06, 1100, 900, 'triangle', 0.25); },
    bell: function () { [[880, 0.4], [1760, 0.15], [2637, 0.08]].forEach(function (p) { tone(0, 1.1, p[0], p[0], 'sine', p[1]); }); },
    cheer: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(i * 0.11, i < 3 ? 0.18 : 0.5, f, f, 'triangle', 0.35); }); hiss(0.33, 0.6, 1800, 3200, 0.12); },
    splash: function () { hiss(0, 0.45, 2400, 350, 0.5); tone(0.05, 0.16, 420, 900, 'sine', 0.15); }
  };
  function play(name) { if (ac && !quiet && sounds[name]) sounds[name](); }

  H.noise = play;
  ['tick', 'cheer', 'splash'].forEach(function (n) { H[n] = function () { play(n); }; });
  H.ding = function () { play('bell'); }; // HARBOUR.bell() is the drawing, in characters.js
  H.audio = function () { return ac; };
  H.audioOut = function () { return out; };
  H.muted = function () { return quiet; };
  H.mute = function (on) {
    quiet = !!on;
    if (out) out.gain.value = quiet ? 0 : 0.6;
    if (quiet && H.hush) H.hush();
    H.store.set(function (d) { d.mute = quiet; });
  };
})();
