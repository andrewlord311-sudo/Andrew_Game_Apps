/* The den itself: puts the drawn things in the room (three layouts, so it fits an iPad either way up and a phone),
 * and says what each one does when it is tapped. */
(function () {
  const { $, sfx, play, state, art: A } = Den;
  const stage = $('#stage');
  state.found = state.found || {};

  // where everything goes. [name, x, y, scale, extra] drawn back to front.
  const LAYOUTS = {
    wide: { w: 1600, h: 1100, floor: 862, items: [
      ['bunting', 40, 20, 1, 480], ['bunting', 1080, 14, .9, 480],
      ['sign', 610, -4, 1], ['window', 540, 118, 1], ['birds', 620, 190, 1],
      ['shelf', 40, 270, 1, 440], ['shelf', 40, 470, 1, 440], ['rice', 80, 100, 1], ['dino', 220, 92, 1],
      ['flasks', 66, 302, 1], ['firefly', 350, 302, 1],
      ['clock', 1110, 86, 1], ['board', 1285, 60, 1], ['gears', 1085, 372, .9],
      ['keyrack', 60, 540, 1], ['drawers', 1284, 570, 1], ['lamp', 1300, 408, 1], ['plant', 1420, 915, 1],
      ['rug', 430, 930, 1.05], ['door', 704, 730, 1], ['bench', 340, 660, 1, [660, 240]],
      ['zoetrope', 372, 500, 1], ['bridge', 556, 540, 1], ['globe', 844, 440, 1],
      ['telescope', 1020, 450, 1], ['chest', 40, 760, 1], ['lorry', 350, 920, 1], ['puddle', 640, 920, 1],
      ['football', 950, 940, 1], ['barnaby', 1112, 850, 2.2], ['melody', 1420, 432, 1.45], ['magnifier', 758, 576, .55],
    ] },
    tall: { w: 1100, h: 1600, floor: 1262, items: [
      ['bunting', 0, 20, 1, 360], ['bunting', 740, 20, 1, 360],
      ['sign', 360, -4, 1], ['window', 290, 120, 1], ['birds', 370, 192, 1],
      ['clock', 80, 120, 1], ['board', 828, 126, .9], ['keyrack', 14, 420, 1], ['gears', 860, 456, 1],
      ['shelf', 20, 790, 1, 450], ['shelf', 630, 790, 1, 450], ['rice', 50, 620, 1], ['dino', 190, 612, 1],
      ['flasks', 650, 622, 1], ['firefly', 930, 622, 1],
      ['telescope', 830, 826, 1], ['rug', 180, 1420, 1], ['door', 530, 1134, 1], ['bench', 20, 1060, 1, [820, 244]],
      ['zoetrope', 40, 900, 1], ['bridge', 236, 938, 1], ['globe', 532, 840, 1],
      ['drawers', 800, 1262, 1], ['lamp', 796, 1096, 1], ['chest', 20, 1262, 1], ['melody', 700, 916, 1.45],
      ['barnaby', 320, 1188, 2.1], ['lorry', 40, 1466, .9], ['puddle', 320, 1440, 1], ['football', 620, 1430, 1],
      ['magnifier', 440, 970, .6],
    ] },
    tower: { w: 1000, h: 2130, floor: 1740, items: [
      ['bunting', 0, 8, 1, 1000],
      ['sign', 160, 24, .82], ['clock', 690, 150, .85], ['window', 30, 222, 1.02], ['birds', 116, 296, 1.02], ['board', 634, 372, 1.22],
      ['shelf', 10, 920, 1, 980], ['rice', 40, 750, 1], ['dino', 180, 742, 1], ['flasks', 462, 752, 1], ['firefly', 790, 752, 1],
      ['keyrack', 20, 990, 1.12], ['gears', 350, 990, 1.05], ['shelf', 600, 1180, 1, 390], ['lamp', 616, 1012, 1], ['melody', 790, 992, 1.7],
      ['telescope', 770, 1292, 1], ['rug', 120, 1900, 1.1], ['door', 450, 1612, 1], ['bench', 10, 1500, 1, [790, 262]],
      ['zoetrope', 20, 1338, 1], ['bridge', 210, 1376, 1], ['globe', 520, 1280, 1],
      ['chest', 10, 1700, 1.05], ['drawers', 700, 1770, .98], ['barnaby', 332, 1728, 2.3],
      ['lorry', 20, 1950, 1.05], ['puddle', 320, 1958, 1], ['football', 580, 1970, 1.1],
      ['magnifier', 400, 1404, .65],
    ] },
  };
  // what appears once a topic has been found out: [topic, where in each layout]
  const REWARDS = [
    ['rice', { wide: ['bowl', 850, 784, .8], tall: ['bowl', 662, 1178, .8], tower: ['bowl', 580, 1654, .8] }],
    ['moon', { wide: ['rocket', 930, 742, .8], tall: ['rocket', 730, 1300, .85], tower: ['rocket', 640, 1740, .9] }],
    ['birds', { wide: ['nest', 1130, 26, .65], tall: ['nest', 100, 42, .7], tower: ['nest', 860, 254, .85] }],
    ['football', { wide: ['cup', 1500, 440, .9], tall: ['cup', 970, 1132, 1], tower: ['cup', 908, 1056, .9] }],
    ['bones', { wide: ['skeleton', 230, 738, .8], tall: ['skeleton', 690, 1290, .8], tower: ['skeleton', 250, 1760, .8] }],
    ['lorry', { wide: ['robot', 1230, 952, .9], tall: ['robot', 500, 1440, .8], tower: ['robot', 890, 1960, .9] }],
    ['bridges', { wide: ['train', 600, 620, .55], tall: ['train', 280, 1018, .55], tower: ['train', 254, 1456, .55] }],
    ['puddles', { wide: ['rainbow', 455, 372, .72], tall: ['rainbow', 330, 330, .7], tower: ['rainbow', 900, 1186, .8] }],
  ];
  // invisible ink: only the magnifying glass can see these
  const SECRETS = {
    wide: [[520, 620, 'paws'], [1180, 300, 'hello'], [770, 700, 'arrow'], [470, 130, 'fairy'], [1500, 480, 'star']],
    tall: [[120, 330, 'paws'], [950, 380, 'hello'], [590, 1100, 'arrow'], [520, 640, 'fairy'], [90, 1190, 'star']],
    tower: [[470, 1140, 'paws'], [560, 190, 'hello'], [510, 1580, 'arrow'], [960, 640, 'fairy'], [140, 1240, 'star']],
  };
  const INKS = {
    paws: () => [0, 1, 2, 3].map(i => `<g transform="translate(${i * 24 - 40} ${i % 2 * 18 - 10}) rotate(80)"><ellipse rx="7" ry="9"/><circle cx="-8" cy="-12" r="3.4"/><circle cy="-15" r="3.4"/><circle cx="8" cy="-12" r="3.4"/></g>`).join(''),
    hello: () => `<text text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="42">hello!</text><path d="M-24,14 q24,22 48,0" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`,
    arrow: () => `<path d="M-46,-34 q40,-8 46,50 m-16,-12 l16,14 l12,-18" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="-50" y="-44" font-family="'Fredoka One',Quicksand,sans-serif" font-size="30">shh…</text>`,
    fairy: () => `<ellipse cx="-16" cy="-8" rx="17" ry="10" transform="rotate(30 -16 -8)" opacity=".6"/><ellipse cx="16" cy="-8" rx="17" ry="10" transform="rotate(-30 16 -8)" opacity=".6"/><circle cy="-18" r="10"/><path d="M0,-8 L-13,28 H13 Z"/>`,
    star: () => A.star(0, 0, 34, 'currentColor', ''),
  };

  let layoutName, L, svg, pos = {};
  const pick = () => { const r = innerWidth / innerHeight; return r > 1.05 ? 'wide' : r > .6 ? 'tall' : 'tower'; };

  const item = ([name, x, y, s, extra]) => {
    if (name === 'melody' || name === 'barnaby') {
      const inner = MASCOTS[name]({ pose: name === 'melody' ? 'idle' : 'wave' });
      return `<g class="thing friend" data-id="${name}" transform="translate(${x} ${y}) scale(${s})" role="button" tabindex="0" aria-label="${name === 'melody' ? 'Melody' : 'Barnaby'}"><g class="bob">${inner.replace('<svg', '<svg width="100" height="116"')}</g></g>`;
    }
    const a = A[name];
    const body = Array.isArray(extra) ? a.draw(...extra) : a.draw(extra);
    if (name === 'shelf' || name === 'bunting' || name === 'rug' || name === 'bench') return `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
    pos[name] = { x, y, s, w: a.w, h: a.h };
    const t = Den.topics.find(t => t.thing === name);
    const label = t ? t.name : ({ sign: 'Learning club sign', window: 'Window', board: 'The finding board', clock: 'Clock', gears: 'Cogs', keyrack: 'Keys and padlocks', drawers: 'Drawers', lamp: 'Lamp', plant: 'Plant', door: 'Tiny door', globe: 'Globe', magnifier: 'Magnifying glass', bowl: 'Bowl of rice', rocket: 'Rocket', nest: 'Robin on a nest', cup: 'Gold cup', skeleton: 'Skeleton friend', robot: 'Box robot', train: 'Toy train', rainbow: 'Rainbow in a jar', projector: 'Film projector', flasks: 'Bubbling bottles', firefly: 'Jar of fireflies' })[name];
    return `<g class="thing t-${name}" data-id="${name}" transform="translate(${x} ${y}) scale(${s})" role="button" tabindex="0" aria-label="${label}">
      <rect class="hit" x="0" y="0" width="${a.w}" height="${a.h}" fill="transparent"/>${body}</g>`;
  };

  function draw() {
    layoutName = pick(); L = LAYOUTS[layoutName]; pos = {};
    const { w, h, floor } = L, X = -1200, W = w + 2400;
    let wall = `<rect x="${X}" y="-900" width="${W}" height="${floor + 900}" fill="url(#wallG)"/>`;
    for (let x = -720; x < w + 720; x += 80) wall += `<path d="M${x},-900 V${floor}" stroke="#fff" stroke-width="2" opacity=".06"/>`;
    for (let y = 60; y < floor - 80; y += 120) for (let x = -200 + (y % 240 ? 40 : 0); x < w + 200; x += 160) wall += A.star(x, y, 6, '#ffe9a8', 'opacity=".13"');
    let ground = `<rect x="${X}" y="${floor}" width="${W}" height="1400" fill="url(#floorG)"/><rect x="${X}" y="${floor - 16}" width="${W}" height="20" fill="#7a4a2a" stroke="#3a2418" stroke-width="3"/>`;
    for (let y = floor + 40, i = 0; y < h + 700; y += 46 + i * 5, i++) {
      ground += `<path d="M${X},${y} H${X + W}" stroke="#3a2012" stroke-width="2.5" opacity=".6"/>`;
      for (let x = -600 + (i * 137) % 300; x < w + 600; x += 330) ground += `<path d="M${x},${y} v${-(46 + i * 5)}" stroke="#3a2012" stroke-width="2.5" opacity=".45"/><path d="M${x + 40},${y - 20} q40,-6 90,0" fill="none" stroke="#3a2012" stroke-width="1.5" opacity=".35"/>`;
    }
    const glows = ['firefly', 'door', 'lamp', 'flasks'];
    stage.innerHTML = `<svg id="room" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">${A.defs}
      <g class="scenery">${wall}${ground}</g>
      <g id="things">${L.items.filter(i => i[0] !== 'magnifier').concat(REWARDS.filter(r => state.found[r[0]]).map(r => r[1][layoutName])).map(item).join('')}</g>
      <rect id="dim" x="${X}" y="-900" width="${W}" height="${h + 1800}" fill="url(#dimG)"/>
      <g id="glows"></g>
      <clipPath id="lensClip"><circle id="lensHole" cx="0" cy="0" r="10"/></clipPath>
      <g id="secrets" clip-path="url(#lensClip)">${SECRETS[layoutName].map(([x, y, k]) => `<g transform="translate(${x} ${y})" fill="currentColor"><circle r="58" fill="url(#glowG)"/>${INKS[k]()}</g>`).join('')}</g>
      ${item(L.items.find(i => i[0] === 'magnifier'))}
    </svg>`;
    svg = $('#room');
    $('#glows').innerHTML = glows.map(n => {
      const p = pos[n]; if (!p) return '';
      const cy = n === 'door' ? .9 : n === 'lamp' ? .4 : .6;
      return `<circle cx="${p.x + p.w * p.s / 2}" cy="${p.y + p.h * p.s * cy}" r="${n === 'lamp' ? 40 : 110}" fill="url(#glowG)" opacity="${n === 'lamp' ? 0 : .5}"/>`;
    }).join('');
    mood();
    lens(pos.magnifier.x, pos.magnifier.y);
    svg.addEventListener('pointerdown', down);
    svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.thing'); if (g) { e.preventDefault(); tap(g); } } });
    svg.addEventListener('click', e => { const g = e.target.closest('.thing'); if (g && g.dataset.id !== 'magnifier') tap(g, e); });
    nudge();
  }
  const mood = () => { svg.classList.toggle('night', !!state.night); svg.classList.toggle('dark', !!state.dark); };
  Den.refresh = () => { if (svg) draw(); };

  // ---------- the magnifying glass can be dragged anywhere
  function lens(x, y) {
    const g = svg.querySelector('[data-id="magnifier"]'), s = pos.magnifier.s;
    g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
    const c = $('#lensHole'); c.setAttribute('cx', x + 70 * s); c.setAttribute('cy', y + 70 * s); c.setAttribute('r', 60 * s);
    pos.magnifier.at = [x, y];
  }
  function down(e) {
    const g = e.target.closest('.thing[data-id="magnifier"]'); if (!g) return;
    e.preventDefault();
    const at = ev => { const m = svg.getScreenCTM().inverse(); return new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m); };
    const p0 = at(e);
    const s0 = pos.magnifier.s, k = layoutName === 'tower' ? 1.35 : 1.15, seen = new Set();
    let lifted = false;
    hush();
    const move = ev => {
      const p = at(ev);
      if (!lifted && Math.hypot(p.x - p0.x, p.y - p0.y) < 10) return;
      // lifted: it grows, and sits just above the finger so you can see through it
      if (!lifted) { lifted = true; pos.magnifier.s = k; sfx.pop(); }
      const x = p.x - 70 * k, y = p.y - 70 * k - 70;
      lens(x, y);
      SECRETS[layoutName].forEach(([sx, sy], i) => { if (!seen.has(i) && Math.hypot(sx - x - 70 * k, sy - y - 70 * k) < 40) { seen.add(i); sfx.chime(); } });
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      if (!lifted) { pos.magnifier.s = s0; sfx.pop(); say('magnifier', 'Drag me! I see secrets.'); }
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }

  // ---------- speech bubble
  let bubbleTimer;
  const hush = () => { $('#bubble').hidden = true; };
  function say(name, text, ms = 2800) {
    const b = $('#bubble'), g = svg.querySelector(`[data-id="${name}"]`); if (!g) return;
    b.textContent = text; b.hidden = false;
    const r = g.getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight;
    const x = Math.max(8, Math.min(innerWidth - bw - 8, r.left + r.width / 2 - bw / 2));
    const y = r.top - bh - 10 > 70 ? r.top - bh - 10 : Math.min(innerHeight - bh - 8, r.bottom + 10);
    b.style.left = x + 'px'; b.style.top = y + 'px';
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(hush, ms);
  }

  Den.say = say;

  // ---------- a topic that is not in the den yet
  function topicCard(t) {
    const icon = `<svg class="cardicon" viewBox="-30 -30 60 60" aria-hidden="true"><path d="${A.ICONS[t.id]}" fill="none" stroke="#1f2442" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    Den.open('card', `${icon}<h2>${t.name}</h2><p class="q">${t.q}</p><p class="soon">Coming soon!</p>
      ${t.pdfPage ? `<a class="btn" href="first-four-sessions.pdf#page=${t.pdfPage}" target="_blank" rel="noopener">Do it for real: print</a>` : ''}
      <button class="btn alt back">Back to the den</button>`, t.name).querySelector('.back').onclick = () => { sfx.pop(); Den.close(); };
  }

  // ---------- what happens when something is tapped
  const count = {};
  const turn = n => (count[n] = (count[n] || 0) + 1);
  const later = (fn, ms) => setTimeout(fn, ms);
  // a topic object does its little trick first, then shows its card
  const topical = (id, sound, ms = 1500) => (g) => {
    sfx[sound](); play(g, 'go', ms + 600);
    const t = Den.topics.find(t => t.thing === g.dataset.id);
    const n = g.dataset.id;
    later(() => { if (!document.querySelector('.panel') && svg.contains(g)) offer(n, t); }, ms);
  };
  // the offer is a small label beside the thing, so the child can carry on poking it
  function offer(name, t) {
    const b = $('#bubble'); say(name, '', 5000);
    b.innerHTML = '';
    const btn = Den.el('button', { class: 'chip' }, `<span>${t.name}</span> ➜`);
    btn.onclick = () => { sfx.pop(); hush(); topicCard(t); };
    b.appendChild(btn);
    const r = svg.querySelector(`[data-id="${name}"]`).getBoundingClientRect();
    const x = Math.max(8, Math.min(innerWidth - b.offsetWidth - 8, r.left + r.width / 2 - b.offsetWidth / 2));
    b.style.left = x + 'px'; b.style.top = Math.max(70, Math.min(innerHeight - 70, r.top - 30)) + 'px';
  }

  const openLocks = () => { sfx.chime(); hush(); Den.games.locks.open(); };
  // the object does its trick, then its game opens
  const playTopic = (id, sound, ms = 700) => g => {
    if (g.dataset.busy) return; g.dataset.busy = 1;
    sfx[sound](); play(g, 'go', ms + 600);
    later(() => { delete g.dataset.busy; if (!document.querySelector('.panel') && svg.contains(g)) { hush(); Den.games[id].open(); } }, ms);
  };
  const TIPS = ['Tap the little door.', 'Tap the telescope.', 'Who is at the window?', 'What is in the jar?', 'Drag the big glass!', 'Look in the drawers.', 'Open the treasure box!', 'Tap the window.'];
  const ON = {
    chest: (g) => { play(g, 'go', 500); openLocks(); },
    keyrack: (g) => { sfx.rattle(); play(g, 'go', 1600); later(openLocks, 650); },
    rice: playTopic('rice', 'rattle'),
    telescope: playTopic('moon', 'whirr', 1100),
    birds: playTopic('birds', 'chirp', 1100),
    football: playTopic('football', 'boing', 900),
    bowl: (g) => { play(g, 'go', 1400); sfx.pop(); say('bowl', 'Mmm! Rice.'); },
    rocket: (g) => { play(g, 'go', 3000); sfx.whirr(); later(sfx.tada, 500); },
    skeleton: (g) => { play(g, 'go', 1400); sfx.rattle(); },
    robot: (g) => { play(g, 'go', 1400); sfx.whirr(); say('robot', 'Beep! I was a box.'); },
    train: (g) => { play(g, 'go', 2600); sfx.horn(); later(sfx.whirr, 500); },
    rainbow: (g) => { play(g, 'go', 1200); sfx.tada(); },
    nest: (g) => { play(g, 'go', 900); sfx.chirp(); },
    cup: (g) => { play(g, 'go', 900); sfx.tada(); },
    dino: playTopic('bones', 'rattle', 900),
    lorry: playTopic('lorry', 'horn', 900),
    bridge: playTopic('bridges', 'whirr', 900),
    puddle: playTopic('puddles', 'splash', 900),
    zoetrope: topical('cartoons', 'whirr', 2600),
    window: () => { state.night = !state.night; Den.save(); mood(); state.night ? sfx.chime() : sfx.chirp(); },
    lamp: () => { state.dark = !state.dark; Den.save(); mood(); sfx.click(); if (state.dark) say('lamp', 'Ooh! Look what glows.'); },
    clock: (g) => { play(g, 'go', 2400); sfx.clock(); },
    gears: (g) => { play(g, 'go', 3000); sfx.whirr(); },
    globe: (g) => { play(g, 'go', 2400); sfx.whirr(); },
    flasks: (g) => { play(g, 'go', 2000); sfx.bubble(); },
    firefly: (g) => { play(g, 'go', 2600); sfx.chime(); },
    plant: (g) => { play(g, 'go', 2600); sfx.pop(); },
    sign: (g) => { play(g, 'go', 900); sfx.creak(); },
    drawers: (g, e) => {
      const d = (e && e.target.closest('.drawer')) || g.querySelectorAll('.drawer')[turn('d') % 6];
      const open = d.classList.toggle('open'); sfx.creak(); if (open) later(() => sfx.pop(), 250);
    },
    board: () => {
      const n = Object.keys(state.found).length; sfx.pop();
      say('board', n ? 'You found it out! More to come.' : 'Find things out. Hang them up!');
    },
    door: (g) => {
      if (state.door) { sfx.snore(); play(g, 'go', 1200); say('door', turn('dr') % 2 ? 'Hello! I am Pip.' : 'Zzz… warm in here.'); return; }
      if (!state.chest) { sfx.click(); play(g, 'go', 600); say('door', 'Locked! Where is the key?'); return; }
      state.door = true; state.found.locks = true; Den.save(); sfx.creak(); later(sfx.tada, 450); draw();
      later(meetPip, 1300);
    },
    melody: (g) => { sfx.chirp(); play(g, 'go', 900); say('melody', state.chest && !state.door ? 'Try your gold key!' : TIPS[turn('m') % TIPS.length]); },
    barnaby: (g) => { sfx.boing(); play(g, 'go', 900); say('barnaby', ['Hello, explorer!', 'What can you find?', 'Tap everything!', 'That tickles!'][turn('b') % 4]); },
    magnifier: () => say('magnifier', 'Drag me! I see secrets.'),   // keyboard only; touch is handled in down()
  };
  function tap(g, e) {
    hush();
    const f = ON[g.dataset.id]; if (f) f(g, e);
  }

  // the reward: a close look at who lives behind the tiny door
  function meetPip() {
    const s = Den.open('card pip', `<h2>A baby dragon!</h2><svg viewBox="-14 0 140 150" aria-hidden="true">${A.door.draw()}</svg>
      <p class="q">Hello, Pip!</p><p>You found out about locks and keys. Look on the yellow board!</p><button class="btn back">Back to the den</button>`, 'A baby dragon');
    s.querySelector('.back').onclick = () => { sfx.pop(); Den.close(); };
  }

  // after the chest, the tiny door calls to you
  function nudge() {
    const d = svg.querySelector('[data-id="door"]');
    d.classList.toggle('call', !!state.chest && !state.door);
  }

  // ---------- top buttons
  const sound = $('#soundBtn');
  const showSound = () => { sound.textContent = state.quiet ? '🔇' : '🔊'; sound.setAttribute('aria-label', state.quiet ? 'Turn sound on' : 'Turn sound off'); };
  sound.onclick = () => { state.quiet = !state.quiet; Den.save(); showSound(); if (!state.quiet) sfx.pop(); };
  $('#grownBtn').onclick = () => {
    const s = Den.open('card grown', $('#grownups').innerHTML, 'For grown-ups');
    const r = s.querySelector('.reset');
    r.onclick = () => { if (r.dataset.sure) Den.reset(); else { r.dataset.sure = 1; r.textContent = 'Tap again to empty the den'; } };
  };

  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { hush(); if (pick() !== layoutName) draw(); }, 150); });
  showSound();
  draw();
  if (!state.visited) { state.visited = true; Den.save(); later(() => say('barnaby', 'Welcome to the den! Tap things.', 4500), 700); }
})();
