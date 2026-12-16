/* Piano kit: an on-screen piano (several fingers, sliding) with the recorded piano notes. Shared by The Concert Hall and future games.
 *   PIANO.build(el, { low: 55, high: 79, names: true, onPlay: midi => {} })  ->  { glow(midi), mark(midi), press(midi) }
 *   PIANO.play(midi, seconds)          PIANO.unlock()  (call from a tap) */
window.PIANO = (() => {
  const COL = { C: "#ff6f6f", D: "#ffa14a", E: "#ffd23f", F: "#58d68d", G: "#45b7f5", A: "#8c8ffb", B: "#f78ac4" };
  const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const name = m => NAMES[m % 12];
  let ctx, out, loading;
  const buf = {};
  function unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return Promise.resolve();
      // Lets an iPhone or iPad play even with the silent switch on (Safari 17 and later)
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
      ctx = new AC({ latencyHint: "interactive" });
      out = ctx.createDynamicsCompressor(); out.connect(ctx.destination);
    }
    if (ctx.state !== "running") ctx.resume();
    if (!loading) loading = Promise.all(Array.from({ length: 25 }, (_, i) => 55 + i).map(m =>
      fetch(`/music/christmas/piano/${m}.mp3`).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => { buf[m] = b; }).catch(() => {})));
    return loading;
  }
  function play(midi, secs = 1.4) {
    unlock(); if (!ctx) return;
    const at = ctx.currentTime, g = ctx.createGain(); let src;
    // outside the recordings (G3 to G5), play the nearest one a little slower or faster
    const near = buf[midi] ? midi : midi < 55 && buf[55] ? 55 : midi > 79 && buf[79] ? 79 : null;
    if (near !== null) { src = ctx.createBufferSource(); src.buffer = buf[near]; src.playbackRate.value = Math.pow(2, (midi - near) / 12); g.gain.setValueAtTime(.9, at); }
    else { src = ctx.createOscillator(); src.type = "triangle"; src.frequency.value = 440 * Math.pow(2, (midi - 69) / 12); g.gain.setValueAtTime(.25, at); }
    g.gain.exponentialRampToValueAtTime(.001, at + secs);
    src.connect(g); g.connect(out); src.start(at); src.stop(at + secs + .05);
  }
  // a warm round of applause, made on the spot (lots of tiny noise claps)
  function applause(secs = 3) {
    unlock(); if (!ctx) return;
    const n = Math.floor(ctx.sampleRate * secs), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), len = Math.floor(ctx.sampleRate * .012);
    for (let c = 0; c < secs * 90; c++) {
      const start = Math.floor(Math.random() * (n - len)), t = start / n, loud = Math.min(1, t * 6) * Math.min(1, (1 - t) * 2) * (.3 + Math.random() * .7);
      for (let i = 0; i < len; i++) d[start + i] += (Math.random() * 2 - 1) * loud * Math.exp(-i / (len / 4));
    }
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = b; f.type = "bandpass"; f.frequency.value = 1700; f.Q.value = .6; g.gain.value = .35;
    src.connect(f); f.connect(g); g.connect(out); src.start();
  }
  function build(el, { low = 55, high = 79, names = true, onPlay } = {}) {
    const white = [], black = [];
    for (let m = low; m <= high; m++) (name(m).length === 1 ? white : black).push(m);
    const w = 100 / white.length, keys = {};
    el.classList.add("piano"); el.classList.toggle("nonames", !names); el.innerHTML = "";
    const add = (m, cls, left, width) => {
      const k = document.createElement("button"); k.type = "button"; k.className = "key " + cls; k.dataset.m = m;
      k.style.left = left + "%"; k.style.width = width + "%"; k.setAttribute("aria-label", name(m).replace("#", " sharp") + (m === 60 ? ", Middle C" : ""));
      if (cls === "white") k.innerHTML = `<span style="background:${COL[name(m)]}">${name(m)}</span>` + (m === 60 ? "<i>Middle C</i>" : "");
      el.appendChild(k); keys[m] = k;
    };
    white.forEach((m, i) => add(m, "white", i * w, w));
    black.forEach(m => add(m, "black", (white.filter(x => x < m).length - .31) * w, w * .62));
    const held = new Map();                                  // pointer -> key it is on
    const down = m => { keys[m].classList.add("down"); play(m); onPlay && onPlay(m); };
    const up = m => { if (![...held.values()].includes(m)) keys[m].classList.remove("down"); };
    const at = e => { const k = document.elementFromPoint(e.clientX, e.clientY); return k && k.closest && k.closest(".key") && el.contains(k) ? +k.closest(".key").dataset.m : null; };
    el.onpointerdown = e => { e.preventDefault(); const m = at(e); if (m == null) return; try { e.target.releasePointerCapture(e.pointerId); } catch (x) {} held.set(e.pointerId, m); down(m); };
    el.onpointermove = e => { if (!held.has(e.pointerId)) return; const m = at(e), was = held.get(e.pointerId); if (m === was) return; held.set(e.pointerId, m); if (was != null) up(was); if (m != null) down(m); };
    const end = e => { if (!held.has(e.pointerId)) return; const m = held.get(e.pointerId); held.delete(e.pointerId); if (m != null) up(m); };
    el._end && ["pointerup", "pointercancel"].forEach(t => window.removeEventListener(t, el._end));
    el._end = end; ["pointerup", "pointercancel"].forEach(t => window.addEventListener(t, end));
    el.oncontextmenu = e => e.preventDefault();
    el.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && !e.repeat && e.target.dataset.m) { e.preventDefault(); const m = +e.target.dataset.m; down(m); setTimeout(() => up(m), 200); } };
    return {
      glow(m) { el.querySelectorAll(".glow").forEach(k => k.classList.remove("glow")); if (m != null && keys[m]) keys[m].classList.add("glow"); },
      press(m, ms = 250) { if (!keys[m]) return; keys[m].classList.add("down"); setTimeout(() => keys[m].classList.remove("down"), ms); },
    };
  }
  return { build, play, applause, unlock, name, COL };
})();
