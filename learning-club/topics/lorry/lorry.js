/* The bin lorry: sort the rubbish, squash it so more fits, and follow where it goes.
 * Councils differ, so the game says to check your own list. Batteries never go in a bin. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;
  const text = (x, y, t, s = 34, fill = '#1f2442') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="${s}" fill="${fill}">${t}</text>`;

  // rubbish, each drawn about its middle
  const ITEM = {
    paper: `<path d="M-44,-52 h70 l20,20 v84 h-90 Z" fill="#f4f1e6" ${o(3.5)}/><path d="M-30,-24 h56 M-30,-6 h56 M-30,12 h56 M-30,30 h36" stroke="#8b97a8" stroke-width="6"/>`,
    bottle: `<path d="M-12,-66 h24 v18 q22,12 22,36 v66 q0,10 -10,10 h-48 q-10,0 -10,-10 v-66 q0,-24 22,-36 Z" fill="#bfe9ff" ${o(3.5)}/><rect x="-14" y="-78" width="28" height="14" rx="3" fill="#e2574c" ${o(3)}/><rect x="-34" y="-2" width="68" height="28" fill="#4a90e2" ${o(2.5)}/>`,
    cereal: `<path d="M-40,-60 h80 v118 h-80 Z" fill="#ffc72c" ${o(3.5)}/><circle cy="14" r="26" fill="#fff" ${o(2.5)}/><path d="M-22,14 q22,30 44,0" fill="#d99a4a" ${o(2)}/><path d="M-26,-40 h52" stroke="#e23a2e" stroke-width="12" stroke-linecap="round"/>`,
    banana: `<path d="M-6,-20 Q-70,-6 -54,48 Q-30,30 -8,6 Q-12,50 10,60 Q28,30 14,4 Q40,34 62,36 Q56,-22 6,-20 Z" fill="#ffe16b" ${o(3.5)}/><path d="M-6,-20 q-2,-22 12,-30 l8,8 q-8,10 -8,22" fill="#8a6a22" ${o(3)}/>`,
    core: `<path d="M-30,-44 q30,16 60,0 q-28,44 0,88 q-30,-16 -60,0 q28,-44 0,-88 Z" fill="#fdf1c4" ${o(3.5)}/><path d="M-30,-44 q30,16 60,0 M-30,44 q30,-16 60,0" fill="none" stroke="#e2453a" stroke-width="13" stroke-linecap="round"/><path d="M0,-40 q0,-16 12,-22" fill="none" ${o(5)}/><ellipse cx="-6" cy="0" rx="4" ry="8" fill="#5a3a1a"/><ellipse cx="7" cy="4" rx="4" ry="8" fill="#5a3a1a"/>`,
    crisps: `<path d="M-44,-58 l11,9 11,-9 11,9 11,-9 11,9 11,-9 11,9 11,-9 q-14,58 0,116 l-11,-9 -11,9 -11,-9 -11,9 -11,-9 -11,9 -11,-9 -11,9 q14,-58 0,-116 Z" fill="#9b6ad8" ${o(3.5)}/><ellipse rx="22" ry="16" fill="#ffd26b" ${o(2.5)}/>`,
    battery: `<rect x="-26" y="-48" width="52" height="102" rx="9" fill="#3fae6b" ${o(3.5)}/><rect x="-11" y="-62" width="22" height="16" rx="3" fill="url(#steelG)" ${o(3)}/><rect x="-26" y="-48" width="52" height="30" fill="#2a2f45"/><path d="M-12,14 h24 M0,2 v24" stroke="#fff" stroke-width="7"/>`,
  };
  const binArt = (col, label) => `<path d="M-95,-95 h190 l-18,190 h-154 Z" fill="${col}" ${o(5)}/><rect x="-108" y="-122" width="216" height="32" rx="10" fill="${col}" ${o(5)}/>${text(0, 14, label, 34, '#fff')}`;
  const street = `<rect x="-600" y="-300" width="2200" height="900" fill="url(#daySky)"/><rect x="-600" y="560" width="2200" height="600" fill="#8b97a8"/><path d="M-600,560 H1600" stroke="${INK}" stroke-width="5"/>`;

  function sort() {
    const BINS = { recycle: [125, '#3d72b8', 'Recycle'], food: [375, '#4f9444', 'Food'], rest: [625, '#5d6678', 'Other'], batt: [875, '#c9483c', 'Batteries'] };
    const u = game.level(1, '0 0 1000 700', `${street}${Object.entries(BINS).map(([k, [x, c, l]]) => `<g class="bin-${k}" transform="translate(${x} 545)">${binArt(c, l)}</g>`).join('')}<g class="now"></g>`);
    const ORDER = [['paper', 'recycle', 'Paper'], ['banana', 'food', 'Banana skin'], ['bottle', 'recycle', 'Bottle'], ['crisps', 'rest', 'Crisp packet'], ['core', 'food', 'Apple core'], ['cereal', 'recycle', 'Cereal box'], ['battery', 'batt', 'Battery']];
    let n = 0;
    const next = () => {
      const [k, bin, name] = ORDER[n];
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'grab pop-in'); g.dataset.k = k;
      g.innerHTML = `<g transform="scale(1.5)">${ITEM[k]}</g><circle r="100" fill="transparent"/>`;
      u.q('.now').appendChild(g);
      u.words(name + '?', k === 'battery' ? 'Careful! It is not for the bin.' : 'Drag it to its bin.');
      let gone = false;
      const piece = u.piece(g, 500, 210, {
        can: () => !gone,
        up: at => {
          const hit = Object.entries(BINS).find(([, [x]]) => Math.abs(at.x - x) < 125 && at.y > 330);
          if (!hit) return piece.set(500, 210);
          if (hit[0] !== bin) { sfx.no(); piece.set(500, 210); u.words('Not that one.', k === 'battery' ? 'Batteries can start fires. Special box!' : 'Try another bin.'); return; }
          gone = true; g.remove(); sfx.pop(); sfx.click(); Den.play(u.q('.bin-' + bin).firstElementChild, 'gulp', 400);
          if (++n === ORDER.length) return u.win('All sorted!', 'Check your own council’s list, too.');
          next();
        },
      });
    };
    next();
  }

  const box = (s = 1) => `<g transform="scale(${s})"><path d="M-55,-45 h110 v90 h-110 Z" fill="#c9924f" ${o(3.5)}/><path d="M-55,-45 l20,-18 h110 l-20,18 M55,45 l20,-18 v-90" fill="#a87236" ${o(3.5)}/><path d="M-10,-45 h20 v34 h-20 Z" fill="#e6c48a" ${o(2.5)}/></g>`;
  function squash() {
    const u = game.level(2, '0 0 1000 700', `${street}
      <g><rect x="120" y="240" width="520" height="290" rx="30" fill="#3fae6b" ${o(5)}/><rect x="150" y="270" width="460" height="230" rx="10" fill="#1f5a38" ${o(3)}/><path d="M660,530 V330 h110 l90,110 v90 Z" fill="#f4b23c" ${o(5)}/><path d="M690,360 h62 l52,66 h-114 Z" fill="#cdeeff" ${o(3)}/>
        <rect x="100" y="520" width="780" height="34" rx="12" fill="#4a5468" ${o(3)}/>${[230, 500, 780].map(x => `<circle cx="${x}" cy="565" r="55" fill="#2a2f45" ${o(3)}/><circle cx="${x}" cy="565" r="22" fill="url(#steelG)" ${o(3)}/>`).join('')}</g>
      <g class="load"></g><g class="ram"><rect x="150" y="270" width="34" height="230" fill="url(#steelG)" ${o(3)}/></g><text class="count" x="380" y="190" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="80" fill="#1f2442"></text>`);
    let inNow = 0, flat = 0, total = 0, busy = false;
    const paint = () => {
      let s = ''; for (let i = 0; i < flat; i++) s += `<rect x="${600 - (i + 1) * 30}" y="285" width="22" height="200" rx="4" fill="#c9924f" ${o(2.5)}/>`;
      for (let i = 0; i < inNow; i++) s += `<g class="pop" transform="translate(${250 + i * 130} 445)">${box(1)}</g>`;
      u.q('.load').innerHTML = s; u.q('.count').textContent = total || '';
    };
    u.words('Load the boxes.', 'Tap “Box”.');
    u.button('Box', () => {
      if (busy || u.won) return;
      if (inNow === 3 - Math.floor(flat / 6)) { sfx.no(); u.words('It is full!', flat >= 12 ? 'Very full!' : 'Now squash it.'); return; }
      inNow++; total++; sfx.pop(); paint();
      if (total >= 9) u.win('Nine boxes!', 'Squashing makes room for more.');
      else if (inNow === 3) u.words('Full!', 'Now tap “Squash”.');
      else u.words('In it goes.', '');
    }, 'pill');
    u.button('Squash', () => {
      if (busy || u.won || !inNow) return; busy = true; sfx.creak(); sfx.roar();
      u.q('.ram').classList.add('push');
      u.later(() => { flat += inNow * 2; inNow = 0; paint(); }, 600);
      u.later(() => { u.q('.ram').classList.remove('push'); busy = false; u.words('Flat! More room.', 'Load some more.'); }, 1300);
    }, 'pill');
  }

  const PLACE = {
    sort: ['New things', `<path d="M-90,60 V-30 l45,30 V-30 l45,30 V-30 l45,30 V-60 h45 V60 Z" fill="#d9d2c0" ${o(4)}/><path d="M-60,20 h24 v24 h-24 Z M-10,20 h24 v24 h-24 Z M40,20 h24 v24 h-24 Z" fill="#4a90e2" ${o(2.5)}/>`],
    compost: ['Compost', `<path d="M-90,60 Q-60,-40 0,-44 Q70,-40 90,60 Z" fill="#6b4530" ${o(4)}/><path d="M0,-40 v-44 M0,-70 q-30,-24 -40,0 q20,18 40,0 M0,-78 q26,-28 42,-6 q-18,22 -42,6" fill="#6cb356" ${o(4)}/>`],
    power: ['Electricity', `<path d="M-30,-20 a42,42 0 1 1 60,0 q-12,14 -10,34 h-40 q2,-20 -10,-34 Z" fill="#ffe16b" ${o(4)}/><path d="M-18,24 h36 M-16,40 h32 M-8,56 h16" ${o(8)}/><path d="M-70,-50 l-24,-10 M70,-50 l24,-10 M0,-108 v-24" ${o(7)}/>`],
  };
  function goes() {
    const u = game.level(3, '0 0 1000 700', `<rect x="-600" y="-300" width="2200" height="1300" fill="#d8f0d0"/><g class="load"></g>${Object.entries(PLACE).map(([k, [l, art]], i) => `<g class="place" data-k="${k}" transform="translate(${180 + i * 320} 480)"><rect x="-140" y="-160" width="280" height="330" rx="30" fill="#fff8e6" ${o(4)}/>${art}${text(0, 135, l, 36)}</g>`).join('')}`);
    const ASK = [
      [`<g transform="translate(-60 0)">${ITEM.paper}</g><g transform="translate(60 0)">${ITEM.bottle}</g>`, 'sort', 'Recycling goes where?', 'It is made into new things!'],
      [`<g transform="translate(-55 0)">${ITEM.banana}</g><g transform="translate(60 0)">${ITEM.core}</g>`, 'compost', 'Food waste goes where?', 'It can turn into compost!'],
      [`<path d="M-70,50 Q-100,-10 -30,-24 L-44,-50 H30 L18,-24 Q94,-8 70,50 Q0,70 -70,50 Z" fill="#2a2f45" ${o(4)}/>`, 'power', 'And everything else?', 'Much of it is burned to make electricity.'],
    ];
    let n = 0, wait = false;
    const ask = () => { u.q('.load').innerHTML = `<g class="pop" transform="translate(500 170) scale(1.4)">${ASK[n][0]}</g>`; u.words(ASK[n][2], 'Tap the place.'); wait = false; };
    u.qa('.place').forEach(p => p.addEventListener('pointerdown', () => {
      if (wait || u.won) return;
      if (p.dataset.k !== ASK[n][1]) { sfx.no(); return; }
      wait = true; sfx.chime(); u.words(ASK[n][3], ''); Den.play(p.lastElementChild, 'gulp', 400);
      u.q('.load').innerHTML = '';
      if (++n === 3) return u.later(() => u.win('You followed it!', 'Rubbish does not just vanish.'), 1800);
      u.later(ask, 2600);
    }));
    ask();
  }

  function round() {
    const u = game.level(4, '0 0 1000 700', `${street}${[0, 1, 2].map(i => `<g transform="translate(${180 + i * 320} 300)"><path d="M-110,200 V20 L0,-70 L110,20 V200 Z" fill="${['#f08a5d', '#f2d06b', '#8fc7e8'][i]}" ${o(4)}/><path d="M-30,200 v-90 h60 v90 Z" fill="#7b4a2a" ${o(3)}/><path d="M-80,50 h46 v40 h-46 Z M34,50 h46 v40 h-46 Z" fill="#fff" ${o(3)}/></g>`).join('')}
      ${[0, 1, 2].map(i => `<g class="wbin" data-i="${i}" transform="translate(${270 + i * 320} 530)"><g class="tipper"><path d="M-34,-60 h68 l-8,100 h-52 Z" fill="#3f7a33" ${o(3.5)}/><rect x="-42" y="-74" width="84" height="18" rx="6" fill="#2c6e43" ${o(3)}/></g><rect x="-60" y="-100" width="120" height="160" fill="transparent"/></g>`).join('')}
      <g class="truck" style="transform:translateX(-30px)"><g transform="translate(0 500) scale(.9)">${A.lorry.draw()}</g></g>`);
    let done = 0, busy = false;
    u.words('It’s bin day!', 'Tap a bin.');
    u.qa('.wbin').forEach(b => b.addEventListener('pointerdown', () => {
      if (busy || b.dataset.done) return; busy = true; sfx.horn();
      u.q('.truck').style.transform = `translateX(${+b.dataset.i * 320 + 20}px)`;
      u.later(() => { Den.play(b.firstElementChild, 'emptying', 900); sfx.rattle(); }, 900);
      u.later(() => {
        b.dataset.done = 1; busy = false; b.style.opacity = .55;
        if (++done === 3) { u.words('All empty! Beep beep!', ''); sfx.tada(); u.later(() => { done = 0; u.qa('.wbin').forEach(x => { delete x.dataset.done; x.style.opacity = 1; }); u.words('Full again!', 'Tap a bin.'); }, 2600); }
      }, 1900);
    }));
  }

  const game = Den.gameShell({
    id: 'lorry', name: 'The bin lorry',
    levels: [
      { name: 'Sort it', run: sort, icon: () => Den.icon('-120 -135 240 240', binArt('#3d72b8', '♻')) },
      { name: 'Squash it', run: squash, icon: () => Den.icon('-70 -75 160 130', box()) },
      { name: 'Where to?', run: goes, icon: () => Den.icon('-100 -135 200 200', PLACE.power[1]) },
      { name: 'Bin day', run: round, icon: () => Den.icon('0 0 270 150', A.lorry.draw()) },
    ],
    reward: { title: 'A box robot!', sub: 'Made from recycling.', vb: '0 0 110 150', art: () => A.robot.draw() },
  });
})();
