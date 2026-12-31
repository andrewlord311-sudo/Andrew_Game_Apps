/* Shared bits for the Learning club den and every topic inside it: SVG helpers, sounds, saving, pop-up panels.
 * Nothing is sent anywhere. What the child has found is kept on this device only. */
(function () {
  const Den = window.Den = { topics: [], games: {} };
  const KEY = 'mb-den-v1';

  // ---------- saving
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* private mode: play still works */ }
  Den.state = state;
  Den.save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  Den.reset = () => { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };

  // ---------- sounds, all made here (no recordings)
  let ac = null, out = null;
  const audio = () => {
    if (state.quiet) return null;
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      ac = new C(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  function tone(f, t = 0, dur = .18, type = 'sine', vol = .25, to) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), at = a.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, at);
    if (to) o.frequency.exponentialRampToValueAtTime(to, at + dur);
    g.gain.setValueAtTime(.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + .012);
    g.gain.exponentialRampToValueAtTime(.0001, at + dur);
    o.connect(g); g.connect(out); o.start(at); o.stop(at + dur + .02);
  }
  function noise(t = 0, dur = .12, freq = 1200, vol = .25, q = 1) {
    const a = audio(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(out); s.start(a.currentTime + t);
  }
  const chime = (notes, gap = .09) => notes.forEach((f, i) => { tone(f, i * gap, .5, 'triangle', .2); tone(f * 2, i * gap, .3, 'sine', .06); });
  Den.sfx = {
    note: (f, dur = .12) => tone(f, 0, dur, 'sine', .16, f * 1.12),
    pop: () => tone(420, 0, .12, 'sine', .25, 820),
    tick: () => noise(0, .035, 3200, .5, 3),
    click: () => { noise(0, .03, 2400, .6, 4); tone(1500, 0, .05, 'square', .05); },
    boing: () => { tone(180, 0, .35, 'sine', .3, 520); tone(520, .12, .25, 'sine', .12, 200); },
    creak: () => tone(140, 0, .45, 'sawtooth', .07, 260),
    splash: () => { noise(0, .3, 900, .35); tone(700, .05, .15, 'sine', .15, 300); },
    bubble: () => { for (let i = 0; i < 6; i++) tone(300 + Math.random() * 500, i * .09, .09, 'sine', .14, 1100); },
    whirr: () => { for (let i = 0; i < 16; i++) noise(i * .05, .03, 1800, .25, 5); },
    chirp: () => { [0, .16, .42].forEach(t => tone(2300, t, .1, 'sine', .14, 3400)); },
    horn: () => { tone(330, 0, .18, 'square', .07); tone(330, .25, .28, 'square', .07); },
    roar: () => { tone(190, 0, .5, 'sawtooth', .1, 90); noise(0, .45, 400, .15); },
    rattle: () => { for (let i = 0; i < 8; i++) noise(i * .06, .03, 1400 + (i % 3) * 500, .5, 6); },
    chime: () => chime([784, 988, 1175]),
    tada: () => chime([523, 659, 784, 1047, 1319], .12),
    no: () => { tone(260, 0, .16, 'triangle', .2); tone(200, .16, .26, 'triangle', .2); },
    clock: () => chime([659, 523, 587, 392], .32),
    snore: () => tone(95, 0, .6, 'triangle', .18, 70),
  };

  // ---------- small helpers
  Den.$ = (s, r = document) => r.querySelector(s);
  Den.el = (tag, attrs = {}, html = '') => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    e.innerHTML = html; return e;
  };
  // restart a CSS animation class
  Den.play = (node, cls, ms) => {
    if (!node) return;
    node.classList.remove(cls); void node.getBoundingClientRect(); node.classList.add(cls);
    if (ms) { clearTimeout(node['_t' + cls]); node['_t' + cls] = setTimeout(() => node.classList.remove(cls), ms); }
  };

  // ---------- a full-screen panel (used for topic games and the cards)
  Den.open = (cls, html, label) => {
    Den.close();
    const p = Den.el('div', { class: 'panel ' + cls, role: 'dialog', 'aria-modal': 'true', 'aria-label': label || 'Panel' },
      '<div class="sheet"><button class="round shut" aria-label="Back to the den">✕</button>' + html + '</div>');
    document.body.appendChild(p);
    p.querySelector('.shut').onclick = () => { Den.sfx.pop(); Den.close(); };
    p.addEventListener('click', e => { if (e.target === p) Den.close(); });
    document.body.classList.add('busy');
    return p.querySelector('.sheet');
  };
  Den.close = () => {
    const p = document.querySelector('.panel'); if (!p) return;
    p.remove(); document.body.classList.remove('busy');
    if (Den.refresh) Den.refresh();
  };
  addEventListener('keydown', e => { if (e.key === 'Escape') Den.close(); });
})();
