/* Puddles: some water soaks away or runs off; the rest goes into the air as tiny bits too small to see,
 * gathers into clouds, and can fall again as rain. Sun and wind dry puddles faster. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;
  const park = (dull) => `<rect x="-600" y="-300" width="2200" height="900" fill="${dull ? '#b9c6d6' : 'url(#daySky)'}"/><rect x="-600" y="430" width="2200" height="700" fill="#b9b2a4"/><path d="M-600,430 H1600" stroke="${INK}" stroke-width="5"/>
    ${[[80, 640], [300, 470], [720, 660], [930, 500], [520, 690]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#9b9486"/>`).join('')}`;
  const blob = 'M-200,6 q-46,-44 50,-50 q42,-44 130,-22 q84,-28 136,8 q110,0 92,46 q18,50 -108,44 q-84,40 -172,10 q-130,22 -128,-36 Z';
  const puddle = (x, y, s, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}"><path d="${blob}" fill="#6fc0e6" ${o(5)}/><path d="M-130,-14 q50,-22 104,-14 M50,30 q50,8 90,-12" fill="none" stroke="#e6f7ff" stroke-width="9" stroke-linecap="round"/></g></g>`;
  const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="110" fill="url(#glowG)"/><circle r="56" fill="#ffd23f" ${o(4)}/></g>`;
  const cloud = (x, y, s, fill = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110,30 q-50,-8 -30,-46 q14,-24 46,-16 q6,-52 62,-52 q44,0 58,34 q44,-22 68,14 q42,-2 42,34 q0,32 -38,32 Z" fill="${fill}" ${o(5)}/></g>`;
  const boot = `<path d="M-30,-130 h54 v86 q48,4 52,34 v14 h-106 Z" fill="#ffd23f" ${o(4)}/><path d="M-30,4 h106" ${o(9)}/><path d="M-30,-106 h54" stroke="#e2a10a" stroke-width="12"/>`;

  function chalk() {
    const u = game.level(1, '0 0 1000 700', `${park()}<g class="rings"></g><g class="water"></g><path class="line" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><g class="splash"></g><g class="sky">${sun(110, 120)}</g><text class="time" x="500" y="150" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="56" fill="#1f2442"></text>`);
    let s = 1, visit = 0, draw = true, pts = [], swept = 0, last = null;
    const water = () => { u.q('.water').innerHTML = puddle(500, 550, s); };
    const ring = k => `<g transform="translate(500 550) scale(${k * 1.09})"><path d="${blob}" fill="none" stroke="#fff" stroke-width="${10 / k}" stroke-dasharray="${26 / k} ${8 / k}"/></g>`;
    water();
    u.words('Draw round the puddle.', 'Trace the edge with your finger.');
    u.drag(u.svg, {
      down: p => { if (!draw || u.won) return false; pts = [p]; swept = 0; last = Math.atan2((p.y - 550) * 2.6, p.x - 500); },
      move: p => {
        if (!draw) return; pts.push(p);
        const a = Math.atan2((p.y - 550) * 2.6, p.x - 500);
        swept += Math.atan2(Math.sin(a - last), Math.cos(a - last)); last = a;
        u.q('.line').setAttribute('d', 'M' + pts.map(q => `${q.x.toFixed(0)},${q.y.toFixed(0)}`).join(' L'));
        if (Math.abs(swept) > 5.2) ringed();
      },
    });
    function ringed() {
      draw = false; sfx.chime(); u.q('.line').setAttribute('d', ''); u.q('.rings').insertAdjacentHTML('beforeend', ring(s));
      if (++visit === 3) return u.win('It shrank!', 'Your chalk rings show it.');
      u.words('Good chalking!', 'Now wait. Tap “Later”.');
      u.button('Later ➜', b => {
        b.remove(); sfx.whirr(); const from = s, to = s - .26;
        u.q('.time').textContent = visit === 1 ? 'One hour later…' : 'After lunch…';
        u.loop((dt, t) => { s = from + (to - from) * Math.min(1, t / 1.6); water(); if (t < 1.6) return true; draw = true; u.q('.time').textContent = ''; u.words('Is it smaller?', 'Draw round it again.'); return false; });
      }, 'glow');
    }
  }

  function goes() {
    const u = game.level(2, '0 0 1000 700', `${park()}${sun(120, 110)}<g class="water"></g><g class="cloud"></g><g class="drops"></g>`);
    let up = 0, phase = 'up';
    const water = k => { u.q('.water').innerHTML = k > .03 ? puddle(500, 570, k) : ''; };
    const sky = () => { u.q('.cloud').innerHTML = up ? cloud(640, 160, .25 + up * .1, up >= 8 ? '#8b97a8' : '#fff') : ''; };
    water(1); u.words('Where does it go?', 'Tap the puddle.');
    const rise = () => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); u.q('.drops').appendChild(g);
      const x = 400 + (up * 83) % 240;
      g.innerHTML = [0, 1, 2, 3, 4].map(i => `<circle cx="${(i * 37) % 60 - 30}" cy="${(i * 23) % 40}" r="9" fill="#bfe9ff" stroke="#4a90e2" stroke-width="3"/>`).join('');
      let t = 0; u.loop(dt => { t += dt / 1.1; g.setAttribute('transform', `translate(${x + (640 - x) * t + Math.sin(t * 9) * 20} ${560 - 400 * t})`); g.setAttribute('opacity', 1 - t * .7); if (t < 1) return true; g.remove(); return false; });
    };
    u.svg.addEventListener('pointerdown', e => {
      const p = u.at(e);
      if (phase === 'up' && p.y > 440) {
        up++; sfx.pop(); rise(); water(1 - up / 8); u.later(sky, 1000);
        if (up === 3) u.words('Up, up, up!', 'Tiny bits of water, into the air.');
        if (up === 8) { phase = 'wait'; u.words('The puddle has gone!', ''); u.later(() => { phase = 'rain'; u.words('Look, a heavy cloud!', 'Tap the cloud.'); }, 1400); }
      } else if (phase === 'rain' && p.y < 300) {
        phase = 'done'; sfx.splash(); u.words('It’s raining!', '');
        u.q('.drops').innerHTML = Array.from({ length: 40 }, (_, i) => `<path class="raindrop" style="animation-delay:${(i % 13) * .11}s" d="M${420 + (i * 67) % 420},180 q10,16 0,20 q-10,-4 0,-20 Z" fill="#6fc0e6" stroke="#2f7fd6" stroke-width="2"/>`).join('');
        u.loop((dt, t) => { const k = Math.min(1, t / 3); water(k); if (Math.random() < .05) sfx.splash(); if (k < 1) return true; u.q('.drops').innerHTML = ''; up = 0; sky(); u.win('Round and round!', 'Up as tiny bits. Down as rain.'); return false; });
      }
    });
  }

  function race() {
    const u = game.level(3, '0 0 1000 700', `<g class="stage"></g>`);
    const ROUNDS = [
      { side: [['Sunny', sun(0, 0), 1], ['Shady', `<path d="M-130,10 q0,-110 130,-110 t130,110 Z" fill="#4f9444" ${o(5)}/><rect x="-14" y="10" width="28" height="90" fill="#7b4a2a" ${o(4)}/>`, .35]], why: 'The sun dries it faster!' },
      { side: [['Still', cloud(0, -10, .7), .35], ['Windy', `<path d="M-120,-40 h150 q50,0 40,-34 q-10,-24 -38,-8 M-110,0 h210 q44,0 36,30 q-8,24 -36,8 M-90,40 h100" fill="none" ${o(14)}/>`, 1]], why: 'Wind dries it faster!' },
    ];
    let r = 0;
    const round = () => {
      const R = ROUNDS[r];
      u.q('.stage').innerHTML = park(r === 1) + R.side.map(([name, art], i) => `<g class="choice" data-i="${i}"><g transform="translate(${250 + i * 500} 190)">${art}<text y="175" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="54" fill="#1f2442">${name}</text></g><g class="pd">${puddle(250 + i * 500, 550, .8)}</g><rect x="${20 + i * 500}" y="60" width="460" height="580" fill="transparent"/></g>`).join('');
      u.words('Which puddle dries first?', 'Tap your guess.');
      let picked = false;
      u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
        if (picked || u.won) return; picked = true; sfx.pop(); const g = +c.dataset.i, win = R.side[0][2] > R.side[1][2] ? 0 : 1;
        u.words('Watch…', '');
        u.loop((dt, t) => {
          u.qa('.pd').forEach((p, i) => { const k = Math.max(0, .8 - t * .27 * R.side[i][2]); p.innerHTML = k > .04 ? puddle(250 + i * 500, 550, k) : ''; });
          if (t < 3.2) return true;
          sfx.chime(); u.words(R.why, g === win ? 'You were right!' : 'Good guess. Now you know.');
          if (++r === 2) u.later(() => u.win('Puddle expert!', 'Sun and wind dry puddles fast.'), 1600);
          else u.button('Again ➜', b => { b.remove(); round(); }, 'glow');
          return false;
        });
      }));
    };
    round();
  }

  function weather() {
    const u = game.level(4, '0 0 1000 700', '<g class="stage"></g><g class="drops"></g><g class="boot"></g>');
    let rain = false, shine = true, size = .6;
    const draw = () => {
      const bow = rain && shine ? ['#e2453a', '#ff8a3d', '#ffd23f', '#4fae6b', '#4a90e2', '#5a63c8', '#9b6ad8'].map((c, i) => `<path d="M${90 + i * 22},440 A${410 - i * 22},${330 - i * 22} 0 0 1 ${910 - i * 22},440" fill="none" stroke="${c}" stroke-width="23"/>`).join('') : '';
      u.q('.stage').innerHTML = park(rain && !shine) + bow + (shine ? sun(120, 120) : '') + (rain ? cloud(760, 140, .9, '#aab5c6') : cloud(760, 140, .5)) + `<g class="water">${puddle(500, 580, size)}</g>`;
      u.q('.drops').innerHTML = rain ? Array.from({ length: 36 }, (_, i) => `<path class="raindrop" style="animation-delay:${(i % 11) * .13}s" d="M${540 + (i * 71) % 420},190 q10,16 0,20 q-10,-4 0,-20 Z" fill="#6fc0e6"/>`).join('') : '';
    };
    draw(); u.words('Make some weather!', 'Tap the buttons. Then splash!');
    u.button('Rain', b => { rain = !rain; b.classList.toggle('on', rain); if (rain) { size = Math.min(1.1, size + .25); sfx.splash(); } draw(); if (rain && shine) { sfx.tada(); u.words('A rainbow!', 'Sun and rain together.'); } }, 'pill');
    u.button('Sun', b => { shine = !shine; b.classList.toggle('on', shine); if (shine) size = Math.max(.35, size - .15); sfx.chime(); draw(); if (rain && shine) { sfx.tada(); u.words('A rainbow!', 'Sun and rain together.'); } }, 'pill on');
    u.button('Splash!', () => {
      sfx.splash(); u.q('.boot').innerHTML = `<g class="stomp" transform="translate(480 570)">${boot}</g>`;
      u.q('.boot').insertAdjacentHTML('beforeend', Array.from({ length: 14 }, (_, i) => `<g class="fly-up" style="--x:${(i - 7) * 34}px;--y:${-90 - (i % 4) * 40}px"><circle cx="500" cy="560" r="${8 + i % 4 * 3}" fill="#6fc0e6" ${o(2)}/></g>`).join(''));
      u.later(() => { u.q('.boot').innerHTML = ''; }, 900);
    }, 'pill');
  }

  const game = Den.gameShell({
    id: 'puddles', name: 'Puddles',
    levels: [
      { name: 'Chalk it', run: chalk, icon: () => Den.icon('-260 -110 520 220', `${puddle(0, 0, .8)}<path d="${blob}" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="30 14"/>`) },
      { name: 'Where to?', run: goes, icon: () => Den.icon('-160 -110 320 160', cloud(0, 0, 1)) },
      { name: 'Which dries?', run: race, icon: () => Den.icon('-120 -120 240 240', sun(0, 0)) },
      { name: 'Splash!', run: weather, icon: () => Den.icon('-70 -140 180 160', boot) },
    ],
    reward: { title: 'A rainbow in a jar!', sub: 'It glows in the den.', vb: '0 0 100 130', art: () => A.rainbow.draw() },
  });
})();
