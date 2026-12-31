/* Bridges: the same paper gets strong when it is folded; real bridges get their strength from their shape. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;
  const room = `<rect x="-600" y="-300" width="2200" height="1300" fill="#e7f0f7"/><rect x="-600" y="600" width="2200" height="500" fill="url(#woodG)"/><path d="M-600,600 H1600" stroke="${INK}" stroke-width="5"/>`;
  const books = x => [['#c9483c', 560], ['#3d72b8', 520], ['#4f9444', 480], ['#eab62f', 440]].map(([c, y], i) => `<rect x="${x - 110 + (i % 2) * 14}" y="${y}" width="210" height="40" rx="6" fill="${c}" ${o(4)}/><path d="M${x - 96 + (i % 2) * 14},${y + 10} h180 M${x - 96 + (i % 2) * 14},${y + 30} h180" stroke="#fdf1d0" stroke-width="4"/>`).join('');
  const coin = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="11" fill="url(#brassG)" ${o(2.5)}/><ellipse cx="${x}" cy="${y - 2}" rx="20" ry="5" fill="none" stroke="#a87413" stroke-width="2"/>`;
  // a paper across the gap, sagging by s in the middle
  const paper = (s, folded) => {
    if (!folded) return `<path d="M170,436 Q500,${436 + s * 2} 830,436" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M170,436 Q500,${436 + s * 2} 830,436" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
    let top = 'M170,436'; for (let i = 1; i <= 22; i++) { const x = 170 + i * 30, t = i / 22; top += ` L${x},${436 - (i % 2 ? 34 : 0) + 4 * s * t * (1 - t)}`; }
    return `<path d="${top}" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="${top}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
  };

  function fold() {
    const u = game.level(1, '0 0 1000 700', `${room}${books(170)}${books(830)}<g class="deck"></g><g class="coins"></g><text class="num" x="500" y="180" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="120" fill="#1f2442"></text>`);
    let folded = false, n = 0, down = false;
    const draw = () => {
      const s = down ? 190 : folded ? n * 1.6 : n * 34;
      u.q('.deck').innerHTML = paper(down ? 165 : s, folded);
      let c = ''; for (let i = 0; i < n; i++) {
        const x = down ? 400 + (i * 97) % 220 : 500 + ((i % 3) - 1) * 62;
        const y = down ? 586 - (i % 2) * 10 : (folded ? 396 : 424) + s * .9 - Math.floor(i / 3) * 20;
        c += coin(x, y);
      }
      u.q('.coins').innerHTML = c; u.q('.num').textContent = n || '';
    };
    draw(); u.words('Will the paper hold coins?', 'Tap “Coin”.');
    u.button('Coin', () => {
      if (down || u.won) return; n++; sfx.click(); draw();
      if (!folded && n === 3) { down = true; u.later(() => { draw(); sfx.splash(); sfx.no(); u.words('It fell!', 'How can we make it strong? Tap “Fold”.'); }, 350); }
      else if (folded && n === 15) u.win('Fifteen coins!', 'Same paper. Folding made it strong.');
      else if (folded) u.words(n > 8 ? 'So strong!' : 'It holds!', 'More coins.');
    }, 'pill');
    u.button('Fold', b => {
      if (folded) return; folded = true; down = false; n = 0; b.classList.add('on'); sfx.rattle(); draw();
      u.words('Zig, zag, zig!', 'Now try the coins.');
    }, 'pill');
  }

  // a cardboard strip, cut open to show what is inside
  const card = (kind, w = 260) => {
    const top = `<rect x="${-w / 2}" y="-34" width="${w}" height="12" fill="#c9924f" ${o(3)}/>`, bot = `<rect x="${-w / 2}" y="22" width="${w}" height="12" fill="#c9924f" ${o(3)}/>`;
    if (kind === 'flat') return `<rect x="${-w / 2}" y="-6" width="${w}" height="12" fill="#c9924f" ${o(3)}/>`;
    if (kind === 'empty') return top + bot;
    let d = `M${-w / 2},22`; for (let i = 0; i < 8; i++) d += ` q${w / 16},-88 ${w / 8},0`;
    return `${top}${bot}<path d="${d}" fill="none" stroke="#8a5a22" stroke-width="9"/>`;
  };
  function inside() {
    const u = game.level(2, '0 0 1000 700', `${room}<g class="stage"></g>`);
    const st = u.q('.stage');
    st.innerHTML = `<g class="box" transform="translate(500 380)"><rect x="-230" y="-60" width="460" height="120" rx="8" fill="#c9924f" ${o(5)}/><path class="tear" d="M40,-60 l-14,24 20,24 -18,26 16,22 -10,24" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="10 9"/><rect x="-240" y="-90" width="480" height="180" fill="transparent"/></g>`;
    u.words('What is inside cardboard?', 'Tap to tear it.');
    st.querySelector('.box').addEventListener('pointerdown', () => {
      sfx.splash(); sfx.rattle();
      st.innerHTML = `<g transform="translate(500 370) scale(2.4)"><g class="pop">${card('wiggle', 280)}</g></g>`;
      u.words('A wiggly layer!', 'Lots of little arches.');
      u.button('Next ➜', b => { b.remove(); guess(); }, 'glow');
    });
    function guess() {
      const KINDS = [['flat', 'Thin'], ['wiggle', 'Wiggly'], ['empty', 'Two flat']];
      st.innerHTML = KINDS.map(([k, name], i) => `<g class="choice" data-k="${k}" transform="translate(500 ${150 + i * 170})"><g class="bendy">${card(k, 420)}</g><text x="-340" y="12" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="40" fill="#1f2442">${name}</text><rect x="-440" y="-70" width="700" height="140" fill="transparent"/></g>`).join('');
      u.words('Which is hardest to bend?', 'Tap your guess.');
      let picked = false;
      u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
        if (picked) return; picked = true; sfx.pop(); const g = c.dataset.k;
        u.words('Let’s push…', '');
        u.later(() => { sfx.creak(); u.qa('.choice').forEach(x => x.querySelector('.bendy').classList.add(x.dataset.k === 'wiggle' ? 'bend-no' : x.dataset.k === 'flat' ? 'bend-lots' : 'bend-some')); }, 600);
        u.later(() => u.win('The wiggly one!', g === 'wiggle' ? 'You were right!' : 'Good guess. The wiggle holds it firm.'), 2400);
      }));
    }
  }

  const banks = `<rect x="-600" y="-300" width="2200" height="1300" fill="url(#daySky)"/><rect x="-600" y="540" width="2200" height="500" fill="#4fa3dd"/>${[580, 630, 680].map(y => `<path d="M-600,${y} q60,-18 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0" fill="none" stroke="#bfe6ff" stroke-width="7"/>`).join('')}
    <path d="M-600,380 H200 L170,1000 H-600 Z M1600,380 H800 L830,1000 H1600 Z" fill="#8a5a33" ${o(5)}/><path d="M-600,380 H200 v26 H-600 Z M800,380 H1600 v26 H800 Z" fill="#5f9c41" ${o(4)}/>`;
  const VEHICLE = {
    car: `<path d="M-60,-20 v-26 q0,-8 10,-8 l14,-26 h56 l20,26 q22,2 22,18 v16 Z" fill="#e2574c" ${o(4)}/><path d="M-30,-56 l9,-18 h18 v18 Z M6,-56 v-18 h16 l13,18 Z" fill="#dff3ff" ${o(2.5)}/><circle cx="-32" cy="-18" r="18" fill="${INK}"/><circle cx="34" cy="-18" r="18" fill="${INK}"/>`,
    bus: `<rect x="-90" y="-110" width="180" height="92" rx="14" fill="#c9483c" ${o(4)}/>${[-70, -32, 6, 44].map(x => `<rect x="${x}" y="-96" width="28" height="30" rx="4" fill="#dff3ff" ${o(2.5)}/>`).join('')}<circle cx="-52" cy="-18" r="20" fill="${INK}"/><circle cx="52" cy="-18" r="20" fill="${INK}"/>`,
    elephant: `<ellipse cx="-10" cy="-78" rx="78" ry="54" fill="#9aa5b8" ${o(4)}/><circle cx="58" cy="-104" r="40" fill="#9aa5b8" ${o(4)}/><ellipse cx="40" cy="-104" rx="24" ry="34" fill="#8792a6" ${o(3)}/><path d="M90,-104 q30,20 16,62 q-4,12 8,12" fill="none" stroke="#9aa5b8" stroke-width="17" stroke-linecap="round"/><circle cx="72" cy="-112" r="5" fill="${INK}"/>${[-64, -30, 12, 44].map(x => `<rect x="${x - 12}" y="-44" width="24" height="44" rx="8" fill="#9aa5b8" ${o(3.5)}/>`).join('')}`,
  };
  const deck = sag => `<path d="M180,380 Q500,${380 + sag * 2} 820,380" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M180,380 Q500,${380 + sag * 2} 820,380" fill="none" stroke="url(#woodG)" stroke-width="22" stroke-linecap="round"/><path d="M180,380 Q500,${380 + sag * 2} 820,380" fill="none" stroke="#c98a4a" stroke-width="20" stroke-linecap="round"/>`;
  const PILLAR = x => `<rect x="${x - 26}" y="392" width="52" height="300" fill="#b9bdc9" ${o(4)}/><rect x="${x - 36}" y="386" width="72" height="24" rx="5" fill="#d6d9e2" ${o(4)}/>`;
  const ARCH = `<path d="M170,640 Q500,240 830,640" fill="none" stroke="${INK}" stroke-width="54"/><path d="M170,640 Q500,240 830,640" fill="none" stroke="#e59a62" stroke-width="44" stroke-dasharray="40 5"/>${[300, 400, 600, 700].map(x => `<rect x="${x - 12}" y="394" width="24" height="${x === 400 || x === 600 ? 60 : 120}" fill="#e59a62" ${o(3)}/>`).join('')}`;

  // drive something across; bend(x) is how far the deck dips under it
  function cross(u, who, supports, done) {
    const g = u.q('.rider'), heavy = { car: 1, bus: 2, elephant: 3 }[who];
    const strength = supports === 'arch' ? 4 : supports.length >= 2 ? 3 : supports.length ? 2 : 0;
    const fails = heavy > strength;
    let t = 0;
    sfx.whirr();
    u.loop(dt => {
      t += dt / 3.4;
      const x = 60 + t * 880, mid = Math.max(0, 1 - Math.abs(x - 500) / 330);
      const sag = mid * (fails ? 110 : 34 / (1 + strength * 3));
      u.q('.deck').innerHTML = deck(supports === 'arch' || supports.length ? sag * .25 : sag);
      if (fails && x > 420) {
        let d = 0; sfx.splash(); sfx.roar();
        u.loop(dt2 => { d += dt2; g.setAttribute('transform', `translate(${x} ${380 + d * d * 500}) rotate(${d * 40})`); u.q('.deck').innerHTML = deck(Math.min(170, 60 + d * 300)); if (d < .8) return true; done(false); return false; });
        return false;
      }
      g.setAttribute('transform', `translate(${x} ${366 + (x > 180 && x < 820 ? (supports.length || supports === 'arch' ? sag * .25 : sag) : 0)})`);
      if (t < 1) return true;
      done(true); return false;
    });
  }

  function build(free) {
    const u = game.level(free ? 4 : 3, '0 0 1000 700', `${banks}<g class="under"></g><g class="deck">${deck(0)}</g><g class="rider"></g>`);
    let supports = [], busy = false, at = 0;
    const ORDER = ['car', 'bus', 'elephant'];
    const under = () => { u.q('.under').innerHTML = supports === 'arch' ? ARCH : supports.map(PILLAR).join(''); };
    const park = who => { u.q('.rider').innerHTML = VEHICLE[who]; u.q('.rider').setAttribute('transform', 'translate(70 366)'); u.q('.deck').innerHTML = deck(0); };
    u.button('Pillar', () => {
      if (busy) return; sfx.click(); if (supports === 'arch') supports = [];
      supports = supports.length === 0 ? [500] : supports.length === 1 ? [390, 610] : []; under();
      u.words(supports.length ? (supports.length === 1 ? 'One pillar.' : 'Two pillars.') : 'No pillars.', 'Now try it.');
    }, 'pill');
    u.button('Arch', () => { if (busy) return; sfx.click(); supports = supports === 'arch' ? [] : 'arch'; under(); u.words(supports === 'arch' ? 'An arch!' : 'No arch.', 'Now try it.'); }, 'pill');
    const go = who => {
      if (busy || u.won) return; busy = true; park(who);
      cross(u, who, supports, ok => {
        busy = false;
        if (!ok) { u.words('Splash!', 'Make the bridge stronger.'); u.later(() => park(who), 700); return; }
        sfx.chime();
        if (free) { u.words('Made it across!', 'Try another one.'); return; }
        if (++at === 3) return u.win('All across!', 'The shape of a bridge makes it strong.');
        u.words('Made it!', `Now the ${ORDER[at]}. It is heavier.`); u.later(() => park(ORDER[at]), 900);
      });
    };
    if (free) {
      ['car', 'bus', 'elephant'].forEach(w => u.button(w[0].toUpperCase() + w.slice(1), () => go(w), 'pill'));
      park('car'); u.words('Who will cross?', 'Build, then send one over.');
    } else {
      u.button('Go!', () => go(ORDER[at]), 'glow');
      park('car'); u.words('Get the car across.', 'Add pillars or an arch. Then “Go!”');
    }
  }

  const game = Den.gameShell({
    id: 'bridges', name: 'Bridges',
    levels: [
      { name: 'Fold it', run: fold, icon: () => Den.icon('160 370 690 110', paper(0, true)) },
      { name: 'Look inside', run: inside, icon: () => Den.icon('-150 -60 300 120', card('wiggle', 280)) },
      { name: 'Build one', run: () => build(false), icon: () => Den.icon('150 360 700 300', ARCH + deck(0)) },
      { name: 'Traffic', run: () => build(true), icon: () => Den.icon('-90 -150 220 160', VEHICLE.elephant) },
    ],
    reward: { title: 'A toy train!', sub: 'It runs over the den’s bridge.', vb: '0 0 170 80', art: () => A.train.draw() },
  });
})();
