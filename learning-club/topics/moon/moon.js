/* The Moon: it has no light of its own. The Sun lights half of it, and as it goes round us we see
 * more or less of the lit half. Craters stay, and so do footprints: there is no wind or rain. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK, TAU = Math.PI * 2;

  // the Moon as we see it (northern half of the world). e = how far round from the Sun, 0 new, PI full.
  function phase(r, e) {
    e = ((e % TAU) + TAU) % TAU;
    const waxing = e <= Math.PI, k = Math.cos(e);
    const lit = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${Math.abs(k) * r},${r} 0 0 ${k > 0 ? 0 : 1} 0,${-r} Z`;
    const spots = [[-.3, -.4, .2], [.35, .05, .16], [-.15, .45, .12], [.3, -.45, .09], [-.5, .1, .1]];
    return `<circle r="${r}" fill="#2b3360" ${o(3)}/><g${waxing ? '' : ' transform="scale(-1 1)"'}><path d="${lit}" fill="#f6f1d5"/></g>
      <g fill="#8d8a7a" opacity=".3">${spots.map(([x, y, s]) => `<circle cx="${x * r}" cy="${y * r}" r="${s * r}"/>`).join('')}</g><circle r="${r}" fill="none" ${o(3)}/>`;
  }
  const sky = () => `<rect x="-600" y="-300" width="2200" height="1300" fill="url(#nightSky)"/>${Array.from({ length: 60 }, (_, i) => `<g class="twinkle" style="animation-delay:${(i % 9) * .3}s">${A.star(-300 + (i * 233) % 1600, -100 + (i * 149) % 850, i % 7 ? 4 : 8, '#fff6c4', '')}</g>`).join('')}`;
  const earth = r => `<circle r="${r}" fill="#4fa3dd" ${o(3)}/><path d="M${-r * .7},${-r * .3} q${r * .4},${-r * .5} ${r * .7},${-r * .2} q0,${r * .3} ${-r * .2},${r * .4} q${r * .1},${r * .4} ${-r * .2},${r * .5} q${-r * .3},${-r * .2} ${-r * .3},${-r * .7} Z M${r * .3},${r * .1} q${r * .4},${-r * .2} ${r * .5},${r * .1} q${-r * .1},${r * .4} ${-r * .4},${r * .4} Z" fill="#7fc466" ${o(2)}/>`;

  function shapes() {
    const u = game.level(1, '0 0 1000 700', `${sky()}
      <g transform="translate(-60 390)"><circle r="190" fill="url(#glowG)"/><circle r="120" fill="#ffd23f" ${o(4)}/></g>
      ${[250, 330, 390, 450, 530].map(y => `<path d="M80,${y} h90 m-22,-12 l22,12 -22,12" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round" opacity=".8"/>`).join('')}
      <circle cx="430" cy="390" r="215" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 16" opacity=".55"/>
      <g transform="translate(430 390)">${earth(70)}<circle cy="-4" r="17" fill="#f2c89d" ${o(2)}/><circle cx="-6" cy="-7" r="2.5" fill="${INK}"/><circle cx="6" cy="-7" r="2.5" fill="${INK}"/></g>
      <g class="moonball"><circle r="80" fill="transparent"/><circle r="46" fill="#2b3360" ${o(3)}/><path d="M0,-46 A46,46 0 0 0 0,46 Z" fill="#f6f1d5"/><circle r="46" fill="none" ${o(3)}/></g>
      <g transform="translate(830 180)"><circle r="140" fill="#1b2355" stroke="#fdf1d0" stroke-width="8"/><g class="seen"></g><text y="190" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="42" fill="#fff">you see</text></g>`);
    const TASKS = [
      ['Make a full Moon.', f => f > .96, 'A full Moon!'],
      ['Now make half a Moon.', f => f > .4 && f < .6, 'Half a Moon!'],
      ['Now make a banana Moon.', f => f > .07 && f < .27, 'A banana Moon!'],
    ];
    let e = .02, task = 0, waiting = false;
    const moon = u.q('.moonball');
    const paint = () => {
      const a = Math.PI + e;
      moon.setAttribute('transform', `translate(${430 + 215 * Math.cos(a)} ${390 - 215 * Math.sin(a)})`);
      u.q('.seen').innerHTML = phase(95, e);
    };
    paint(); u.words(TASKS[0][0], 'Drag the Moon round the Earth.'); moon.classList.add('nudge');
    u.drag(u.svg, {
      move: p => { const was = Math.round(e * 4); e = ((Math.atan2(390 - p.y, p.x - 430) - Math.PI) % TAU + TAU) % TAU; if (Math.round(e * 4) !== was) sfx.tick(); moon.classList.remove('nudge'); paint(); },
      up: () => {
        if (waiting || task > 2 || !TASKS[task][1]((1 - Math.cos(e)) / 2)) return;
        waiting = true; sfx.chime(); u.words(TASKS[task][2], 'The Sun lights one side.');
        if (++task === 3) return u.win('You made the shapes!', 'We see more or less of the lit side.');
        u.later(() => { waiting = false; u.words(TASKS[task][0], 'Drag the Moon.'); }, 1700);
      },
    });
  }

  const ground = () => `<path d="M-600,330 Q-100,290 300,325 T1100,315 T1600,330 V1000 H-600 Z" fill="#b9bdc9" ${o(4)}/>${[[90, 620, 70], [900, 420, 50], [640, 660, 40], [260, 400, 30]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .35}" fill="#9ba0af" opacity=".6"/>`).join('')}`;
  const crater = (x, y, r) => `<g class="pop"><ellipse cx="${x}" cy="${y}" rx="${r * 1.35}" ry="${r * .55}" fill="#d6d9e2" ${o(3)}/><ellipse cx="${x}" cy="${y + r * .07}" rx="${r}" ry="${r * .36}" fill="#6f7488" ${o(2)}/><ellipse cx="${x}" cy="${y + r * .17}" rx="${r * .7}" ry="${r * .2}" fill="#8b90a3"/></g>`;

  function craters() {
    const u = game.level(2, '0 0 1000 700', `${sky()}${ground()}<g class="holes"></g><g class="falling"></g>`);
    const SIZE = { Small: 34, Middle: 58, Big: 95 };
    let size = 'Small', count = 0; const used = new Set();
    u.words('Drop some rocks!', 'Pick a rock. Tap the ground.');
    Object.keys(SIZE).forEach(n => u.button(n, b => { size = n; sfx.pop(); u.qa('.row .btn').forEach(x => x.classList.toggle('on', x === b)); }, 'pill' + (n === size ? ' on' : '')));
    u.svg.addEventListener('pointerdown', e => {
      const p = u.at(e); if (p.y < 350 || u.won) return;
      const r = SIZE[size], mine = size, fall = u.q('.falling');
      const rock = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      rock.innerHTML = `<path d="M${-r * .5},${-r * .1} l${r * .2},${-r * .4} l${r * .5},${-r * .05} l${r * .3},${r * .35} l${-r * .15},${r * .35} l${-r * .55},${r * .1} Z" fill="#7a6458" ${o(3)}/>`;
      fall.appendChild(rock);
      let t = 0;
      u.loop(dt => {
        t += dt / .7; rock.setAttribute('transform', `translate(${p.x} ${-80 + (p.y + 80) * t * t}) rotate(${t * 200})`);
        if (t < 1) return true;
        rock.remove(); u.q('.holes').insertAdjacentHTML('beforeend', crater(p.x, p.y, r));
        sfx.splash(); if (mine === 'Big') sfx.roar();
        used.add(mine); count++;
        if (count >= 6 && used.size === 3) u.win('Craters!', 'Big rock, big hole.');
        else if (count >= 3 && used.size < 3) u.words('Try all three rocks.', 'Which makes the biggest hole?');
        return false;
      });
    });
  }

  const astro = `<g class="astro"><ellipse cy="4" rx="46" ry="10" fill="#000" opacity=".2"/><g class="body"><rect x="-44" y="-108" width="26" height="60" rx="8" fill="#8b97a8" ${o(3)}/>
    <path d="M-30,-40 h24 v40 h-30 Z M6,-40 h24 l6,40 h-30 Z" fill="#eef1f7" ${o(3)}/><rect x="-32" y="-104" width="64" height="70" rx="24" fill="#fff" ${o(3)}/><rect x="-16" y="-78" width="32" height="20" rx="5" fill="#e2574c" ${o(2)}/>
    <circle cy="-132" r="40" fill="#fff" ${o(3)}/><ellipse cx="7" cy="-132" rx="27" ry="24" fill="#4a63ad" ${o(3)}/><path d="M-6,-146 q10,-8 22,-2" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
  const print = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse cx="-16" rx="12" ry="7" fill="#7d8296"/><ellipse cx="16" cy="9" rx="12" ry="7" fill="#7d8296"/></g>`;

  function walk() {
    const u = game.level(3, '0 0 1000 700', `${sky()}<g transform="translate(850 130)">${earth(70)}</g>${ground()}<g class="prints"></g>
      <g transform="translate(850 470)"><path d="M0,0 V-170" stroke="${INK}" stroke-width="9"/><path d="M0,-170 h100 v64 h-100 Z" fill="#e2574c" ${o(3)}/>${A.star(48, -138, 22)}</g><g class="walker">${astro}</g>`);
    let at = { x: 150, y: 560 }, busy = false, there = false, f = 1;
    const who = u.q('.walker');
    const place = (x, y, up) => { who.setAttribute('transform', `translate(${x} ${y})`); who.querySelector('.body').setAttribute('transform', `translate(0 ${-up})`); };
    place(at.x, at.y, 0);
    u.words('Walk to the flag.', 'Tap the ground to hop.');
    const hop = (to, high, time, done) => {
      busy = true; sfx.boing(); let t = 0; const from = at;
      u.loop(dt => {
        t = Math.min(1, t + dt / time);
        place(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t, high * 4 * t * (1 - t));
        if (t < 1) return true;
        at = to; busy = false; sfx.tick(); done(); return false;
      });
    };
    u.svg.addEventListener('pointerdown', e => {
      const p = u.at(e); if (busy || p.y < 340 || u.won) return;
      const dx = p.x - at.x, dy = p.y - at.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, 190 / d);
      f = dx < 0 ? -1 : 1;
      hop({ x: at.x + dx * k, y: Math.max(360, at.y + dy * k) }, 120, 1.1, () => {
        u.q('.prints').insertAdjacentHTML('beforeend', print(at.x, at.y + 4, f));
        if (!there && Math.abs(at.x - 850) < 130 && Math.abs(at.y - 480) < 150) {
          there = true; u.words('You got there!', 'Now try to blow your footprints away.');
          u.button('Blow!', () => { sfx.whirr(); u.words('No wind on the Moon!', 'The footprints stay.'); u.later(() => u.win('Footprints stay!', 'No wind. No rain.'), 1500); }, 'glow');
        }
      });
    });
    u.button('Big jump!', () => { if (!busy) { hop(at, 330, 2.4, () => {}); u.words('So high!', 'You are lighter on the Moon.'); } });
  }

  function month() {
    const u = game.level(4, '0 0 1000 700', `${sky()}<g class="big" transform="translate(500 340)"></g><text class="day" x="500" y="670" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="52" fill="#fff"></text>`);
    const show = d => {
      const f = (1 - Math.cos(d / 29.5 * TAU)) / 2;
      u.q('.big').innerHTML = `<circle r="330" fill="url(#glowG)" opacity="${f}"/>${phase(240, d / 29.5 * TAU)}`;
      u.q('.day').textContent = 'day ' + d;
      u.words(f < .03 ? 'New Moon' : f < .35 ? 'Banana Moon' : f < .65 ? 'Half Moon' : f < .97 ? 'Nearly full' : 'Full Moon!', 'Slide through a month.');
    };
    u.row('<input class="slider" type="range" min="0" max="29" value="3" aria-label="Day of the month">');
    u.q('.slider').oninput = e => { sfx.tick(); show(+e.target.value); };
    show(3);
  }

  const game = Den.gameShell({
    id: 'moon', name: 'The Moon',
    levels: [
      { name: 'Shapes', run: shapes, icon: () => Den.icon('-60 -60 120 120', phase(52, 1.0)) },
      { name: 'Craters', run: craters, icon: () => Den.icon('-140 -80 280 160', crater(0, 0, 95)) },
      { name: 'Moon walk', run: walk, icon: () => Den.icon('-70 -180 140 195', astro) },
      { name: 'A month', run: month, icon: () => Den.icon('-190 -60 380 120', [1.1, Math.PI, 5.2].map((e, i) => `<g transform="translate(${(i - 1) * 120} 0)">${phase(50, e)}</g>`).join('')) },
    ],
    reward: { title: 'A rocket!', sub: 'Tap it in the den to blast off.', vb: '0 0 110 190', art: () => A.rocket.draw() },
  });
})();
