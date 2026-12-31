/* Garden birds: five to know, what to feed them (never nuts here, and not bread), and how to count them. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;

  // five birds, each facing right and standing at 0,0
  const LOOK = {
    robin:     { name: 'Robin', spot: 'Orange face and chest.', body: '#9a6b45', wing: '#7a5134', tail: '#7a5134', beak: '#5a4636', tweet: [2600, 3300, 2900, 3700] },
    blackbird: { name: 'Blackbird', spot: 'Black, with an orange beak.', body: '#2b2a31', wing: '#17161c', tail: '#17161c', beak: '#ff9d1c', tweet: [1500, 1900, 1700] },
    bluetit:   { name: 'Blue tit', spot: 'Blue cap, yellow tummy.', body: '#5f9e6a', wing: '#4a86c8', tail: '#4a86c8', beak: '#5d5d66', tweet: [4200, 4200, 3200, 3000] },
    pigeon:    { name: 'Woodpigeon', spot: 'Big and grey. White on its neck.', body: '#9aa5b8', wing: '#7c879c', tail: '#5d6678', beak: '#f2b43a', tweet: [520, 450, 500] },
    sparrow:   { name: 'Sparrow', spot: 'Small and brown.', body: '#b08a62', wing: '#7b5232', tail: '#6b4a30', beak: '#5a4636', tweet: [3200, 3200] },
  };
  function bird(k, s = 1) {
    const b = LOOK[k];
    const extra = {
      robin: `<path d="M8,-96 q52,4 48,40 q-8,34 -40,34 q-26,-30 -8,-74 Z" fill="#ee6a35"/>`,
      blackbird: `<circle cx="34" cy="-80" r="11" fill="none" stroke="#ff9d1c" stroke-width="4"/>`,
      bluetit: `<path d="M-30,-44 q10,32 50,30 q30,-4 34,-34 q-40,-10 -84,4 Z" fill="#ffe16b"/><circle cx="32" cy="-78" r="22" fill="#fff"/><path d="M6,-94 q22,-30 50,-4 q-26,-8 -50,4 Z" fill="#3d72b8" ${o(2)}/><path d="M10,-80 h48" stroke="#2b3c66" stroke-width="6"/>`,
      pigeon: `<path d="M-6,-58 q20,-16 36,-6 q-14,12 -36,6 Z" fill="#fff" ${o(2)}/><path d="M0,-40 q30,26 50,-6 q-24,4 -50,6 Z" fill="#c99bb0"/>`,
      sparrow: `<path d="M6,-98 q24,-18 46,6 q-24,-6 -46,-6 Z" fill="#7b5232"/><path d="M28,-66 q22,4 18,26 q-16,0 -18,-26 Z" fill="#3a2418"/><path d="M-20,-30 q30,20 56,0 q-24,6 -56,0 Z" fill="#e8dcc8"/>`,
    }[k];
    return `<g transform="scale(${s})"><path d="M-10,-16 v18 m-10,0 h16 M16,-16 v18 m-6,0 h16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M-40,-46 L-92,-78 L-84,-30 L-42,-24 Z" fill="${b.tail}" ${o(3)}/><ellipse cx="0" cy="-48" rx="54" ry="38" fill="${b.body}" ${o(3)}/><circle cx="30" cy="-74" r="30" fill="${b.body}" ${o(3)}/>
      ${extra}<path d="M-34,-60 q40,-18 54,14 q-26,28 -54,-14 Z" fill="${b.wing}" ${o(2.5)}/><path d="M56,-78 L84,-70 L57,-62 Z" fill="${b.beak}" ${o(2.5)}/>
      <circle cx="38" cy="-80" r="6.5" fill="${INK}"/><circle cx="40" cy="-82" r="2.2" fill="#fff"/></g>`;
  }
  const at = (k, x, y, s = 1, cls = '', flip = false, data = '') => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}" ${data}><g class="${cls}">${bird(k, s)}</g></g>`;
  const tweet = k => LOOK[k].tweet.forEach((f, i) => setTimeout(() => Den.sfx.note(f, k === 'pigeon' ? .3 : .11), i * (k === 'pigeon' ? 340 : 140)));

  const garden = (snow) => `<rect x="-600" y="-300" width="2200" height="900" fill="url(#daySky)"/>
    <path d="M-600,420 Q0,330 500,400 T1600,390 V1000 H-600 Z" fill="${snow ? '#eef6ff' : '#7fbb55'}" ${o(3)}/><path d="M-600,540 Q200,480 600,540 T1600,520 V1000 H-600 Z" fill="${snow ? '#fff' : '#5f9c41'}" ${o(3)}/>
    ${[-40, 60, 940, 1040].map(x => `<circle cx="${x}" cy="520" r="90" fill="${snow ? '#cfe0e8' : '#3f7a33'}" ${o(3)}/>`).join('')}`;
  const branch = (x, y, w) => `<path d="M${x},${y} q${w / 2},16 ${w},-4" fill="none" stroke="#7b4a2a" stroke-width="22" stroke-linecap="round"/><ellipse cx="${x + w - 14}" cy="${y - 24}" rx="24" ry="12" fill="#5aa44a" ${o(2)} transform="rotate(-30 ${x + w - 14} ${y - 24})"/>`;

  function who() {
    const u = game.level(1, '0 0 1000 700', `${garden()}<g class="stage"></g>`);
    const order = ['robin', 'blackbird', 'bluetit', 'pigeon', 'sparrow'];
    let n = 0, wait = false;
    const round = () => {
      const want = order[n], others = order.filter(k => k !== want);
      const three = [others[n % 4], others[(n + 2) % 4]]; three.splice((n * 2 + 1) % 3, 0, want);
      u.q('.stage').innerHTML = three.map((k, i) => { const x = 180 + i * 320, y = i === 1 ? 330 : 470; return `<g class="choice" data-k="${k}">${branch(x - 125, y + 8, 250)}${at(k, x, y, 1.45, 'land', i === 2)}<rect x="${x - 140}" y="${y - 160}" width="280" height="200" fill="transparent"/></g>`; }).join('');
      u.words(`Find the ${LOOK[want].name.toLowerCase()}.`, LOOK[want].spot);
      u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
        if (wait) return;
        const k = c.dataset.k; tweet(k);
        if (k !== want) { sfx.no(); u.words(`That is the ${LOOK[k].name.toLowerCase()}.`, `Find: ${LOOK[want].spot}`); return; }
        wait = true; Den.play(c, 'hop', 700); sfx.chime(); u.words(`Yes! ${LOOK[want].name}!`, `${n + 1} of 5`);
        if (++n === 5) return u.win('You know five birds!', 'Can you spot them outside?');
        u.later(() => { wait = false; round(); }, 1500);
      }));
    };
    round();
  }

  const apple = `<path d="M0,0 c-34,-20 -62,10 -46,44 c12,28 30,30 46,20 c16,10 34,8 46,-20 c16,-34 -12,-64 -46,-44 Z" fill="#e2453a" ${o(3)}/><path d="M0,0 q2,-18 14,-24" fill="none" stroke="#5a3a1a" stroke-width="6"/><path d="M-30,18 q4,-16 18,-16" stroke="#ff9d90" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const worms = (x, y) => [0, 1, 2, 3, 4].map(i => `<path d="M${x + i * 24 - 60},${y + (i % 2) * 8} q10,-14 20,0 t20,-2" fill="none" stroke="#c98a4a" stroke-width="10" stroke-linecap="round"/>`).join('');
  const seeds = (x, y) => Array.from({ length: 24 }, (_, i) => `<ellipse cx="${x - 40 + (i * 17) % 80}" cy="${y - (i * 11) % 34}" rx="7" ry="4" fill="#4a3423" transform="rotate(${i * 47} ${x - 40 + (i * 17) % 80} ${y - (i * 11) % 34})"/>`).join('');

  function feed() {
    const u = game.level(2, '0 0 1000 700', `${garden()}
      <path d="M-20,60 Q200,110 420,80" fill="none" stroke="#7b4a2a" stroke-width="30" stroke-linecap="round"/><path d="M180,95 V220" stroke="#e9dcc0" stroke-width="6"/>
      <g><path d="M460,560 v-110" stroke="#7b4a2a" stroke-width="26"/><rect x="350" y="430" width="220" height="30" rx="10" fill="url(#woodG)" ${o(3)}/></g>
      <g><path d="M800,620 V300" stroke="#5d6678" stroke-width="16"/><path d="M720,230 l80,-60 80,60 Z" fill="#c9483c" ${o(3)}/><rect x="742" y="230" width="116" height="130" fill="url(#glassG)" ${o(3)}/><rect x="710" y="360" width="180" height="24" rx="10" fill="url(#woodG)" ${o(3)}/></g>
      <g class="food"></g><g class="guests"></g>`);
    const out = new Set();
    u.words('Put out some food.', 'Tap a food. See who comes.');
    const FOOD = {
      Apple: () => [`<g transform="translate(180 220)">${apple}</g>`, at('blackbird', 275, 290, 1.1, 'land', true), 'A blackbird!', 'blackbird'],
      Worms: () => [worms(455, 424), at('robin', 540, 430, 1.1, 'land', true), 'A robin!', 'robin'],
      Seeds: () => [seeds(800, 354), at('sparrow', 735, 362, .9, 'land') + at('bluetit', 868, 362, .9, 'land', true), 'A sparrow and a blue tit!', 'sparrow'],
    };
    ['Apple', 'Worms', 'Bread', 'Seeds'].forEach(n => u.button(n, b => {
      if (n === 'Bread') { sfx.no(); u.words('Not bread.', 'It fills them up. It is not good food.'); return; }
      if (out.has(n) || u.won) return; out.add(n); b.classList.add('on'); sfx.pop();
      const [food, guest, say, k] = FOOD[n]();
      u.q('.food').insertAdjacentHTML('beforeend', `<g class="pop">${food}</g>`);
      u.words('Shh… wait.', '');
      u.later(() => {
        u.q('.guests').insertAdjacentHTML('beforeend', guest); tweet(k); u.words(say, n === 'Seeds' ? 'They love seeds.' : n === 'Apple' ? 'An apple on a string.' : 'Robins love worms.');
        if (out.size === 3) u.later(() => u.win('Everyone is fed!', 'Apple, worms and seeds.'), 1400);
      }, 900);
    }, 'pill'));
  }

  function count() {
    const u = game.level(3, '0 0 1000 700', `${garden()}<g class="stage"></g><text class="num" x="500" y="150" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="140" fill="#fff" stroke="${INK}" stroke-width="5"></text>`);
    const ROUNDS = [['robin', 3], ['bluetit', 4], ['sparrow', 5]];
    const PLACES = [[120, 330], [330, 250], [540, 320], [760, 240], [910, 360], [200, 480], [430, 450], [650, 490], [860, 540], [90, 620], [320, 610], [540, 640], [740, 640]];
    let r = 0;
    const round = () => {
      const [want, n] = ROUNDS[r];
      const rest = ['blackbird', 'pigeon', 'robin', 'bluetit', 'sparrow'].filter(k => k !== want);
      const kinds = PLACES.map((_, i) => ((i * 5 + r * 3) % 13) < n ? want : rest[(i + r) % 4]);
      u.q('.stage').innerHTML = PLACES.map(([x, y], i) => `<g class="choice" data-k="${kinds[i]}">${branch(x - 70, y + 6, 140)}${at(kinds[i], x, y, .82, '', i % 3 === 2)}<circle cx="${x}" cy="${y - 45}" r="68" fill="transparent"/></g>`).join('');
      u.q('.num').textContent = '';
      const many = LOOK[want].name.toLowerCase() + 's';
      u.words(`Count the ${many}.`, `Tap each one.`);
      let got = 0;
      u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
        if (got >= n || c.dataset.got) return;
        if (c.dataset.k !== want) { sfx.no(); return; }
        c.dataset.got = 1; got++; tweet(want); Den.play(c, 'hop', 700); c.classList.add('counted'); u.q('.num').textContent = got;
        if (got < n) return;
        u.words(`${n} ${many}!`, 'Great counting.');
        if (++r === 3) return u.win(`${n} ${many}!`, 'You are a bird counter.');
        u.later(round, 1700);
      }));
    };
    round();
  }

  function sing() {
    const u = game.level(4, '0 0 1000 700', '<g class="stage"></g>');
    let snow = false;
    const draw = () => {
      u.q('.stage').innerHTML = `${garden(snow)}<path d="M-600,330 Q500,400 1600,330" fill="none" stroke="#3a2418" stroke-width="8"/>` +
        ['blackbird', 'bluetit', 'robin', 'sparrow', 'pigeon'].map((k, i) => { const x = 110 + i * 195, t = (x + 600) / 2200, y = 330 + 140 * t * (1 - t); return `<g class="choice" data-k="${k}">${at(k, x, y, 1.05)}<rect x="${x - 95}" y="${y - 160}" width="190" height="200" fill="transparent"/></g>`; }).join('') +
        (snow ? Array.from({ length: 50 }, (_, i) => `<circle class="flake" style="animation-delay:${-(i % 20) * .4}s" cx="${(i * 137) % 1100 - 50}" cy="${(i * 61) % 300 - 80}" r="${4 + i % 4}" fill="#fff"/>`).join('') : '');
      u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
        const k = c.dataset.k; tweet(k); Den.play(c, 'hop', 700);
        u.words(LOOK[k].name, snow && k === 'robin' ? 'Robins sing in winter too!' : LOOK[k].spot);
      }));
    };
    draw(); u.words('Tap a bird!', 'They all sound different.');
    u.button('Winter', b => { snow = !snow; b.textContent = snow ? 'Summer' : 'Winter'; sfx.chime(); draw(); });
  }

  const game = Den.gameShell({
    id: 'birds', name: 'Garden birds',
    levels: [
      { name: 'Who is it?', run: who, icon: () => Den.icon('-100 -115 195 125', bird('robin')) },
      { name: 'Feed them', run: feed, icon: () => Den.icon('-60 -30 120 110', apple) },
      { name: 'Count', run: count, icon: () => Den.icon('-100 -115 195 125', bird('bluetit')) },
      { name: 'Tweet!', run: sing, icon: () => Den.icon('-100 -115 195 125', bird('blackbird')) },
    ],
    reward: { title: 'A robin moves in!', sub: 'It has a nest in the den.', vb: '0 0 120 110', art: () => A.nest.draw() },
  });
})();
