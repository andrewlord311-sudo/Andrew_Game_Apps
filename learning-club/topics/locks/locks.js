/* Locks and keys, played inside the den: a pin lock cut open.
 * Real idea: each chamber holds a bottom pin (different lengths) and a top pin pushed down by a spring.
 * Only the key whose bumps lift every join exactly to "the line" lets the middle of the lock turn. */
(function () {
  const { sfx, state, art: A } = Den;
  const o = A.o, INK = A.INK;

  const LINE = 250, REST = 450, TIP_IN = 760, TIP_OUT = 345;
  const PINS = { 3: [455, 570, 685], 4: [440, 525, 610, 695] };
  const keyTop = L => 420 - L * 28;                  // height of a bump of size L (0 to 3)
  const pinLen = L => keyTop(L) - LINE;              // the bottom pin that a bump of size L puts exactly on the line
  const COLOURS = { brass: '#eab62f', red: '#e2574c', blue: '#4a90e2', green: '#4fae6b', pink: '#f07fb0', purple: '#9b6ad8' };

  // the blade's top edge as points [distance back from the tip, height]
  function profile(h) {
    const px = PINS[h.length], pts = [[0, 448], [28, 420]];
    px.map((x, i) => [TIP_IN - x, keyTop(h[i])]).sort((a, b) => a[0] - b[0]).forEach(([d, y]) => pts.push([d - 17, y], [d + 17, y]));
    pts.push([372, 420], [430, 420]);
    return pts;
  }
  function heightAt(h, d) {
    if (d < 0 || d > 430) return REST;
    const p = profile(h);
    for (let i = 1; i < p.length; i++) if (d <= p[i][0]) {
      const [a, ya] = p[i - 1], [b, yb] = p[i];
      return Math.min(REST, ya + (yb - ya) * (d - a) / (b - a || 1));
    }
    return REST;
  }
  // the key, drawn with its tip at x = 0, pointing right
  function keyArt(h, colour, bow = 'round') {
    const d = 'M' + profile(h).map(([x, y]) => `${-x},${y}`).join(' L') + ' L-430,466 L-24,466 Z';
    const head = {
      round: `<circle cx="-502" cy="440" r="78" fill="${colour}" ${o(4)}/><circle cx="-522" cy="440" r="26" fill="#fff8e6" ${o(4)}/>`,
      star: A.star(-500, 440, 96, colour, o(4)) + `<circle cx="-500" cy="440" r="20" fill="#fff8e6" ${o(4)}/>`,
      heart: `<path d="M-430,440 C-470,330 -590,350 -576,420 C-590,500 -500,520 -470,520 C-450,500 -440,470 -430,440 Z" fill="${colour}" ${o(4)}/><circle cx="-520" cy="430" r="20" fill="#fff8e6" ${o(4)}/>`,
    }[bow];
    return `<path d="${d}" fill="${colour}" ${o(4)}/>${head}<path d="M-420,448 H-60" stroke="#000" opacity=".18" stroke-width="6" stroke-linecap="round"/><path d="M-550,400 q24,-24 56,-18" stroke="#fff" opacity=".7" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  }
  const keyIcon = (k) => `<svg viewBox="-600 290 620 240" aria-hidden="true">${keyArt(k.h, k.colour, k.bow)}</svg>`;

  // ---------- the cut-open lock
  function lockArt(target, bodyCol) {
    const px = PINS[target.length];
    let s = `<g class="shackle"><path d="M470,80 V20 A145,110 0 0 1 760,20 V80" fill="none" stroke="${INK}" stroke-width="56"/><path d="M470,80 V20 A145,110 0 0 1 760,20 V80" fill="none" stroke="#c3ccda" stroke-width="46"/><path d="M462,40 V16 A150,112 0 0 1 560,-78" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/></g>
      <rect x="318" y="62" width="600" height="452" rx="44" fill="${bodyCol}" ${o(5)}/>
      <rect x="340" y="80" width="556" height="416" rx="28" fill="url(#brassG)" ${o(3)}/>
      <rect x="318" y="352" width="562" height="124" fill="#4a2b14" ${o(3)}/>`;
    px.forEach(x => { s += `<rect x="${x - 29}" y="86" width="58" height="268" rx="8" fill="#5a3514" ${o(3)}/>`; });
    px.forEach((x, i) => { s += `<g data-pin="${i}"><path class="spring" fill="none" stroke="#e8eef6" stroke-width="5" stroke-linejoin="round"/>
      <rect class="top" x="${x - 23}" width="46" height="70" rx="7" fill="url(#steelG)" ${o(3)}/>
      <path class="low" ${o(3)}/></g>`; });
    s += `<g class="theline"><path d="M330,${LINE} H906" stroke="#1f2442" stroke-width="9" opacity=".55"/><path d="M330,${LINE} H906" stroke="#fff" stroke-width="5" stroke-dasharray="16 12"/>
      <rect x="920" y="${LINE - 30}" width="150" height="60" rx="30" fill="#fff" ${o(4)}/><text x="995" y="${LINE + 12}" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="700" font-size="34" fill="#1f2442">line</text></g>`;
    return s;
  }
  function frontView() {
    return `<g class="front" transform="translate(618 285)"><circle r="180" fill="url(#brassG)" ${o(6)}/><circle r="138" fill="none" ${o(3)}/>
      <g class="rotor"><circle r="112" fill="url(#steelG)" ${o(5)}/><path d="M-16,-78 h32 v52 l-14,14 14,14 v70 h-32 v-66 l12,-14 -12,-18 Z" fill="#3a2418"/><path d="M-70,-58 q26,-30 62,-34" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></g></g>`;
  }

  // ---------- one lock on the screen
  let sheet, cur;
  const q = s => sheet.querySelector(s);
  const words = (main, sub = '') => { q('.say').textContent = main; q('.sub').textContent = sub; };

  function setPins(showOk) {
    const { target, key, tip } = cur, px = PINS[target.length];
    let all = true, sig = '';
    px.forEach((x, i) => {
      const bottom = key ? heightAt(key.h, tip - x) : REST;
      const top = bottom - pinLen(target[i]), ok = Math.abs(top - LINE) < 3;
      all = all && ok; sig += Math.round(bottom / 14) + ',';
      const g = q(`[data-pin="${i}"]`);
      g.querySelector('.top').setAttribute('y', top - 70);
      const low = g.querySelector('.low');
      low.setAttribute('d', `M${x - 23},${top + 6} q0,-6 6,-6 h34 q6,0 6,6 V${bottom - 15} L${x},${bottom} L${x - 23},${bottom - 15} Z`);
      low.setAttribute('fill', showOk ? (ok ? '#4fd17a' : '#ff6f61') : '#ffcf4a');
      const y0 = 90, y1 = top - 70, n = 7;
      let d = `M${x},${y0}`;
      for (let j = 0; j < n; j++) d += ` L${x + (j % 2 ? -18 : 18)},${(y0 + (y1 - y0) * (j + .5) / n).toFixed(1)}`;
      g.querySelector('.spring').setAttribute('d', d + ` L${x},${y1}`);
    });
    return { all, sig };
  }

  const isIn = () => cur.key && cur.tip > TIP_IN - 3;
  function paint(noise = true) {
    const now = performance.now();
    const k = q('.keyg');
    k.setAttribute('transform', `translate(${cur.tip} 0)`);
    const { all, sig } = setPins(cur.build || (isIn() && cur.judged));
    if (noise && sig !== cur.sig && now - cur.last > 55) { sfx.tick(); cur.last = now; }
    cur.sig = sig; cur.all = all;
    q('.turn').hidden = !(isIn() && !cur.open && !cur.make && (!cur.build || all));
    q('.turn').classList.toggle('glow', !!(cur.build && all));
  }

  let raf = 0;
  function slide(to, ms, done) {
    cancelAnimationFrame(raf);
    const from = cur.tip, t0 = performance.now(), mine = cur;
    const step = now => {
      if (mine !== cur || !sheet.isConnected) return;
      const t = Math.min(1, (now - t0) / ms);
      cur.tip = from + (to - from) * t; paint();
      if (t < 1) raf = requestAnimationFrame(step); else if (done) done();
    };
    raf = requestAnimationFrame(step);
  }

  function useKey(k) {
    if (cur.open) return;
    cur.key = k; cur.judged = false; cur.tip = TIP_OUT;
    q('.keyg').innerHTML = keyArt(k.h, k.colour, k.bow);
    words('In it goes…', 'Watch the pins.');
    paint(false);
    slide(TIP_IN, 1300, arrived);
  }
  function arrived() {
    if (cur.build) return;
    sfx.click(); paint(false);
    words('Now turn it!');
  }

  function turnIt() {
    cur.judged = true; paint(false);
    if (!cur.all) {
      sfx.no(); Den.play(q('.lockg'), 'jam', 600);
      words(cur.build ? 'Still stuck!' : 'Stuck! Wrong key.', 'Green pins are on the line.');
      return;
    }
    cur.open = true; q('.turn').hidden = true;
    sfx.click(); words('It fits!', 'All the pins are on the line.');
    const svg = q('.locksvg');
    const mine = cur;
    setTimeout(() => { if (mine === cur) { svg.classList.add('front-on'); sfx.creak(); } }, 1100);
    setTimeout(() => { if (mine === cur) svg.classList.add('turned'); }, 1600);
    setTimeout(() => { if (mine === cur) { svg.classList.remove('front-on'); svg.classList.add('unlocked'); sfx.tada(); words('Open!'); mine.done(); } }, 2900);
  }

  // drag the key in and out; on a building lock, drag each bump up and down
  function wire() {
    const svg = q('.locksvg');
    const at = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    svg.addEventListener('pointerdown', e => {
      if (!cur.key || cur.open) return;
      e.preventDefault(); cancelAnimationFrame(raf);
      const p0 = at(e), tip0 = cur.tip, px = PINS[cur.target.length];
      let col = -1, lvl0 = 0, moved = false;
      if (cur.build) {
        px.forEach((x, i) => { if (Math.abs(p0.x - x) < 45) col = i; });
        if (col < 0) return;
        lvl0 = cur.key.h[col];
      }
      const bump = L => {
        L = Math.max(0, Math.min(3, L));
        if (L === cur.key.h[col]) return;
        cur.key.h[col] = L; cur.judged = false;
        if (cur.make) cur.target = cur.key.h.slice();
        q('.keyg').innerHTML = keyArt(cur.key.h, cur.key.colour, cur.key.bow);
        sfx.click(); paint(false); built();
      };
      const move = ev => {
        const p = at(ev);
        if (Math.hypot(p.x - p0.x, p.y - p0.y) > 12) moved = true;
        if (cur.build) { if (moved) bump(lvl0 + Math.round((p0.y - p.y) / 30)); return; }
        cur.judged = false; cur.tip = Math.max(TIP_OUT, Math.min(TIP_IN, tip0 + p.x - p0.x)); paint();
      };
      const up = ev => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        if (cur.build) { if (!moved && ev.type === 'pointerup') bump((lvl0 + 1) % 4); return; }
        if (cur.tip > TIP_IN - 70) slide(TIP_IN, 200, arrived); else words('Push the key in.');
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  }
  function built() {
    if (cur.make) words('Make your key.', 'Tap a pin to change a bump.');
    else if (cur.all) words('All on the line!', 'Now turn it.');
    else words('Make the pins reach the line.', 'Tap a pin, or slide it up.');
  }

  // ---------- screens
  function frame(body, label) {
    cur = null; cancelAnimationFrame(raf);
    sheet = Den.open('gamepanel', body, label || 'Locks and keys');
    return sheet;
  }
  const back = () => `<button type="button" class="round back" aria-label="All the locks">◂</button>`;

  function lockScreen(opt) {
    frame(`${back()}<h2 class="say" aria-live="polite"></h2><p class="sub"></p>
      <svg class="locksvg" viewBox="140 -180 950 710" preserveAspectRatio="xMidYMid meet">${A.defs}
        <g class="lockg">${lockArt(opt.target, opt.body)}<g class="keyg"></g></g>${frontView()}</svg>
      <div class="row"><div class="choices"></div><button type="button" class="turn btn" hidden>Turn it! ↻</button></div>`);
    cur = Object.assign({ tip: TIP_OUT, key: null, last: 0, sig: '' }, opt);
    q('.back').onclick = () => { sfx.pop(); menu(); };
    q('.turn').onclick = turnIt;
    const box = q('.choices');
    (opt.keys || []).forEach((k, i) => {
      const b = Den.el('button', { type: 'button', class: 'keybtn', 'aria-label': 'Key ' + (i + 1) }, keyIcon(k));
      b.onclick = () => { box.querySelectorAll('.keybtn').forEach(x => x.classList.toggle('on', x === b)); useKey(k); };
      box.appendChild(b);
    });
    wire();
    if (cur.build) {
      cur.key = opt.start; cur.tip = TIP_IN;
      q('.keyg').innerHTML = keyArt(cur.key.h, cur.key.colour, cur.key.bow);
      paint(false); built();
    } else { setPins(false); words(opt.title, opt.sub); }
  }

  const after = (label, fn) => {
    const b = Den.el('button', { type: 'button', class: 'btn glow' }, label);
    b.onclick = () => { sfx.pop(); fn(); };
    q('.choices').innerHTML = ''; q('.choices').appendChild(b);
  };
  const tick = n => { state.locks = state.locks || {}; state.locks[n] = 1; Den.save(); };

  const LEVELS = [
    () => lockScreen({
      target: [1, 3, 0], body: COLOURS.red, title: 'Which key opens it?', sub: 'Tap a key. Or drag it in.',
      keys: [{ h: [3, 0, 2], colour: COLOURS.blue }, { h: [1, 3, 0], colour: COLOURS.green }, { h: [0, 2, 3], colour: COLOURS.pink }],
      done() { tick(1); after('Next: a big lock ➜', LEVELS[1]); },
    }),
    () => lockScreen({
      target: [2, 0, 3, 1], body: COLOURS.blue, title: 'Four pins now!', sub: 'Look hard. Keys can trick you.',
      keys: [{ h: [2, 0, 1, 3], colour: COLOURS.brass }, { h: [0, 2, 3, 1], colour: COLOURS.red }, { h: [3, 0, 2, 1], colour: COLOURS.purple }, { h: [2, 0, 3, 1], colour: COLOURS.green }],
      done() { tick(2); after('Next: the treasure box ➜', LEVELS[2]); },
    }),
    () => lockScreen({
      target: [3, 1, 0, 2], body: '#8a5530', build: true, start: { h: [0, 0, 0, 0], colour: COLOURS.brass },
      done() { tick(3); state.chest = true; Den.save(); setTimeout(treasure, 900); },
    }),
  ];

  function treasure() {
    frame(`<h2 class="say">Treasure!</h2><p class="sub">${state.door ? 'You have the gold key.' : 'A tiny gold key. What does it open?'}</p>
      <svg class="loot" viewBox="0 -40 280 290">${A.defs}${A.chest.draw()}<g class="rise"><g transform="translate(140 70)">${A.key(-22, 0, 1.7)}</g></g></svg>
      <div class="row"><button type="button" class="btn glow take">${state.door ? 'Back to the den' : 'Take the key!'}</button></div>`);
    sfx.tada();
    q('.take').onclick = () => {
      sfx.pop(); Den.close();
      if (!state.door) setTimeout(() => Den.say && Den.say('door', 'Psst… try the tiny door!', 5000), 400);
    };
  }

  // ---------- make your own key, then try it in your own lock
  function make() {
    const mine = state.myKey ? JSON.parse(JSON.stringify(state.myKey)) : { h: [1, 2, 0, 3], colour: COLOURS.red, bow: 'star' };
    lockScreen({ target: mine.h.slice(), body: '#2f9e8f', build: true, make: true, start: mine, done() {} });
    // here the lock is cut to match the key while the child designs it
    q('.choices').innerHTML = `<div class="paints">${Object.entries(COLOURS).map(([n, c]) => `<button type="button" class="dot" data-c="${c}" style="background:${c}" aria-label="${n}"></button>`).join('')}
      ${[['round', '●'], ['star', '★'], ['heart', '♥']].map(([b, ch]) => `<button type="button" class="dot shape" data-b="${b}" aria-label="${b} handle">${ch}</button>`).join('')}</div>
      <button type="button" class="btn save">That's my key!</button>`;
    const redraw = () => { q('.keyg').innerHTML = keyArt(cur.key.h, cur.key.colour, cur.key.bow); };
    q('.choices').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.c) cur.key.colour = b.dataset.c;
      if (b.dataset.b) cur.key.bow = b.dataset.b;
      if (b.classList.contains('dot')) { sfx.pop(); redraw(); }
      if (b.classList.contains('save')) { state.myKey = cur.key; Den.save(); sfx.tada(); testMine(); }
    });
  }
  function testMine() {
    const k = state.myKey;
    const others = [1, 2].map(n => ({ h: k.h.map((v, i) => (v + n + (i % 2)) % 4), colour: n === 1 ? COLOURS.blue : COLOURS.brass }));
    const keys = [others[0], k, others[1]];
    lockScreen({
      target: k.h.slice(), body: k.colour, title: 'Your lock!', sub: 'Only your key opens it. Try them.', keys,
      done() { tick(4); after('Make a new key', make); },
    });
  }

  function menu() {
    const done = state.locks || {};
    const items = [
      [1, 'Look inside', keyIcon({ h: [1, 3, 0], colour: COLOURS.green }), LEVELS[0]],
      [2, 'Big lock', keyIcon({ h: [2, 0, 3, 1], colour: COLOURS.blue }), LEVELS[1]],
      [3, 'Treasure box', `<svg viewBox="0 20 280 210" aria-hidden="true">${A.chest.draw()}</svg>`, state.chest ? treasure : LEVELS[2]],
      [4, 'Make a key', keyIcon(state.myKey || { h: [0, 3, 1, 2], colour: COLOURS.pink, bow: 'heart' }), make],
    ];
    frame(`<h2 class="say">How does a lock know its key?</h2>
      <div class="menu">${items.map(([n, name, icon]) => `<button type="button" class="pick" data-n="${n}">${icon}<b>${name}</b>${done[n] ? '<i aria-label="done">✓</i>' : ''}</button>`).join('')}</div>
      <p class="sub"><a class="btn alt" href="first-four-sessions.pdf#page=1" target="_blank" rel="noopener">Do it for real: print</a></p>`);
    sheet.querySelector('.menu').addEventListener('click', e => {
      const b = e.target.closest('.pick'); if (!b) return;
      sfx.pop(); items[b.dataset.n - 1][3]();
    });
  }

  Den.games.locks = { open: menu };
})();
