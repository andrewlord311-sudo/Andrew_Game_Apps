/* Football: what makes a ball bounce is the squashed air inside, pushing back. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;
  const FLOOR = 600, R = 80, G = 2600;

  // a football of radius R at 0,0, squashed by sx, sy about its bottom
  const ballArt = (fill = '#fdfdfd', patch = '#2a2f45') => `<circle r="${R}" fill="${fill}" ${o(5)}/><path d="M0,-30 L29,-9 L18,26 H-18 L-29,-9 Z" fill="${patch}" ${o(3)}/><path d="M0,-30 V-72 M29,-9 L70,-30 M18,26 L45,62 M-18,26 L-45,62 M-29,-9 L-70,-30" stroke="${INK}" stroke-width="4" fill="none"/>
    <path d="M-20,-77 q20,-6 40,0 l-9,17 h-22 Z M66,-42 q12,16 13,36 l-18,-9 -3,-20 Z M-66,-42 q-12,16 -13,36 l18,-9 3,-20 Z M52,56 q-14,16 -32,22 l3,-18 17,-13 Z M-52,56 q14,16 32,22 l-3,-18 -17,-13 Z" fill="${patch}"/>
    <path d="M-52,-34 q12,-26 40,-36" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const beanbag = `<path d="M-90,40 Q-84,-34 -20,-30 Q70,-40 88,28 Q96,62 20,62 Q-92,68 -90,40 Z" fill="#9b6ad8" ${o(5)} transform="translate(0 18)"/><path d="M-50,30 q50,-26 100,4" stroke="#c9a8f0" stroke-width="6" fill="none" transform="translate(0 18)"/>`;
  // place a ball: (x, y of its centre when round), squash 0..1
  const put = (node, x, y, sq = 0) => node.setAttribute('transform', `translate(${x} ${y + R * sq}) scale(${1 + sq * .45} ${1 - sq})`);

  const park = (surface = 'floor') => `<rect x="-600" y="-300" width="2200" height="1000" fill="url(#daySky)"/><g class="ground">${ground(surface)}</g>`;
  function ground(k) {
    if (k === 'grass') return `<rect x="-600" y="${FLOOR + R}" width="2200" height="500" fill="#5f9c41"/>${Array.from({ length: 90 }, (_, i) => `<path d="M${-100 + i * 14},${FLOOR + R + 4} q4,-26 ${i % 2 ? 10 : -6},-34" stroke="#4a8a34" stroke-width="6" fill="none"/>`).join('')}`;
    if (k === 'pillow') return `<rect x="-600" y="${FLOOR + R}" width="2200" height="500" fill="#8a5530"/><path d="M150,${FLOOR + R} q-30,-54 60,-40 q290,-22 580,0 q90,-14 60,40 q30,40 -60,34 q-290,20 -580,0 q-90,14 -60,-34 Z" fill="#f29ac0" ${o(5)}/>`;
    return `<rect x="-600" y="${FLOOR + R}" width="2200" height="500" fill="url(#woodG)"/><path d="M-600,${FLOOR + R} H1600" stroke="${INK}" stroke-width="5"/>`;
  }

  // drop a ball from height h with bounciness e; calls onTop(height) after the first bounce
  function drop(u, node, x, h, e, onFirst, onRest, slow = 1) {
    let y = FLOOR - h, v = 0, bounces = 0, peak = 0, squash = 0;
    u.loop(dt => {
      dt *= slow;
      if (squash > 0) { squash -= dt; put(node, x, FLOOR, Math.sin(Math.max(0, squash) / .12 * Math.PI) * .28 * Math.min(1, peak / 1400)); if (squash > 0) return true; y = FLOOR; }
      v += G * dt; y += v * dt;
      if (y >= FLOOR && v > 0) {
        peak = v; y = FLOOR; bounces++; v = -v * e; squash = .12; if (Math.abs(v) > 120) sfx.boing(); else sfx.tick();
        if (Math.abs(v) < 130 || bounces > 4) { put(node, x, FLOOR); if (bounces === 1 && onFirst) onFirst(0); if (onRest) onRest(); return false; }
      }
      if (bounces === 1 && v >= 0 && onFirst) { onFirst(FLOOR - y); onFirst = null; }
      put(node, x, y); return true;
    });
  }

  function pumpIt() {
    const u = game.level(1, '0 0 1000 700', `${park()}
      <g class="star" transform="translate(360 300)">${A.star(0, 0, 46)}</g><path d="M210,300 H520" stroke="#e2574c" stroke-width="6" stroke-dasharray="14 14"/>
      <g class="ball">${ballArt()}<g class="air"></g></g>
      <g class="pump" transform="translate(780 ${FLOOR + R})"><path d="M-40,-10 Q-200,30 -340,-60" fill="none" stroke="${INK}" stroke-width="12"/><rect x="-50" y="-230" width="100" height="230" rx="16" fill="#4a90e2" ${o(5)}/><rect x="-80" y="-16" width="160" height="20" rx="8" fill="#4a5468" ${o(4)}/>
        <g class="handle"><rect x="-10" y="-330" width="20" height="110" fill="url(#steelG)" ${o(3)}/><rect x="-70" y="-356" width="140" height="34" rx="16" fill="#e2574c" ${o(4)}/></g><rect x="-100" y="-380" width="200" height="400" fill="transparent"/></g>`);
    let air = 0, busy = false;
    const ball = u.q('.ball');
    const flat = () => Math.max(0, 1 - air / 5) * .36;
    const show = () => {
      put(ball, 360, FLOOR, flat());
      u.q('.air').innerHTML = Array.from({ length: air * 7 }, (_, i) => { const a = i * 2.4, r = 14 + (i * 29) % 56; return `<circle class="mote" style="animation-delay:${i * .09}s" cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="7" fill="#6fc0e6" stroke="#fff" stroke-width="2"/>`; }).join('');
    };
    show(); u.words('Flat ball!', 'Drop it. Then pump it.');
    u.q('.pump').addEventListener('pointerdown', () => {
      if (busy || air >= 5 || u.won) return; air++; sfx.whirr(); Den.play(u.q('.handle'), 'pumping', 350); show();
      u.words(air < 5 ? 'More air!' : 'Full of air!', air < 5 ? 'The air gets squashed in.' : 'Now drop it.');
    });
    u.button('Drop it!', () => {
      if (busy || u.won) return; busy = true;
      u.q('.air').style.opacity = .5;
      const e = .2 + air * .13;
      const h = 460;
      drop(u, ball, 360, h, e, up => {
        if (air === 5 && up > 200) u.later(() => u.win('Boing!', 'Squashed air pushes back.'), 700);
        else u.words(air < 2 ? 'Flop!' : 'Nearly!', 'It did not reach the star. Pump more.');
      }, () => { busy = false; if (!u.won) { show(); u.q('.air').style.opacity = 1; } });
    });
  }

  function which() {
    const u = game.level(2, '0 0 1000 700', `${park()}<g class="stage"></g>`);
    const ROUNDS = [
      { ask: 'Which will bounce best?', tip: 'Tap your guess.', floor: 'floor', why: 'The one full of air!', win: 2,
        things: [[beanbag, .05, 'Beanbag'], [ballArt('#c9d0dc', '#5d6678'), .35, 'Flat ball'], [ballArt(), .82, 'Full ball']] },
      { ask: 'Now: which floor?', tip: 'Same ball. Tap your guess.', floor: null, why: 'Hard floors bounce best!', win: 0,
        things: [[ballArt(), .82, 'Wood'], [ballArt(), .56, 'Grass'], [ballArt(), .2, 'Pillow']] },
    ];
    let r = 0;
    const round = () => {
      const R_ = ROUNDS[r], xs = [180, 500, 820];
      u.q('.ground').innerHTML = ground('floor');
      u.q('.stage').innerHTML = (R_.floor ? '' : `<rect x="345" y="${FLOOR + R - 6}" width="310" height="46" rx="10" fill="#5f9c41" ${o(4)}/>${Array.from({ length: 20 }, (_, i) => `<path d="M${356 + i * 15},${FLOOR + R - 4} l${i % 2 ? 7 : -5},-22" stroke="#4a8a34" stroke-width="6"/>`).join('')}<path d="M680,${FLOOR + R} q-20,-40 40,-34 q100,-16 200,0 q60,-6 40,34 Z" fill="#f29ac0" ${o(4)}/>`) +
        R_.things.map(([art, e, name], i) => `<g class="choice" data-i="${i}"><g class="ball">${art}</g><text x="${xs[i]}" y="90" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="42" fill="#1f2442">${name}</text><rect x="${xs[i] - 120}" y="130" width="240" height="560" fill="transparent"/></g>`).join('');
      const balls = u.qa('.choice .ball');
      balls.forEach((b, i) => put(b, xs[i], 220));
      u.words(R_.ask, R_.tip);
      let picked = false;
      u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
        if (picked || u.won) return; picked = true; sfx.pop();
        const g = +c.dataset.i; c.classList.add('picked');
        u.words('Ready… drop!', '');
        let rest = 0;
        u.later(() => balls.forEach((b, i) => drop(u, b, xs[i], FLOOR - 220, R_.things[i][1], null, () => {
          if (++rest < 3) return;
          u.words(R_.why, g === R_.win ? 'You were right!' : 'Good guess. Now you know.');
          sfx.chime();
          if (++r === ROUNDS.length) u.later(() => u.win(R_.why, 'The air squashes, then pushes back.'), 1200);
          else u.button('Again ➜', () => { u.row(''); round(); }, 'glow');
        }, .8)), 600);
      }));
    };
    round();
  }

  function penalties() {
    const u = game.level(3, '0 0 1000 700', `<rect x="-600" y="-300" width="2200" height="700" fill="url(#daySky)"/><rect x="-600" y="390" width="2200" height="700" fill="#5f9c41"/>
      ${[0, 1, 2].map(i => `<rect x="-600" y="${430 + i * 100}" width="2200" height="50" fill="#6aa84a"/>`).join('')}
      <path d="M150,130 V420 M850,130 V420" stroke="#fff" stroke-width="18"/><path d="M141,130 H859" stroke="#fff" stroke-width="18"/>
      <path d="${Array.from({ length: 15 }, (_, i) => `M${150 + i * 50},130 V420`).join('')}${Array.from({ length: 7 }, (_, i) => `M150,${130 + i * 48} H850`).join('')}" stroke="#fff" stroke-width="2" opacity=".55" fill="none"/>
      <circle cx="500" cy="600" r="12" fill="#fff"/>
      <g class="keeper"><path d="M-22,60 v60 M22,60 v60" stroke="#2a2f45" stroke-width="26" stroke-linecap="round"/><rect x="-46" y="-40" width="92" height="110" rx="30" fill="#ffc72c" ${o(5)}/><path d="M-40,-10 L-96,-50 M40,-10 L96,-50" stroke="#ffc72c" stroke-width="26" stroke-linecap="round"/><circle cx="-104" cy="-56" r="22" fill="#e2574c" ${o(4)}/><circle cx="104" cy="-56" r="22" fill="#e2574c" ${o(4)}/><circle cy="-78" r="40" fill="#f2c89d" ${o(5)}/><circle cx="-13" cy="-82" r="5" fill="${INK}"/><circle cx="13" cy="-82" r="5" fill="${INK}"/><path d="M-14,-62 q14,12 28,0" stroke="${INK}" stroke-width="4" fill="none"/><path d="M-40,-92 q40,-48 80,0 q-40,-16 -80,0 Z" fill="#7b4a2a" ${o(3)}/></g>
      <g class="ball">${ballArt()}</g><g class="tally"></g>`);
    const keeper = u.q('.keeper'), ball = u.q('.ball');
    let kx = 500, t = 0, shot = null, goals = 0, shots = 0;
    const spot = () => ball.setAttribute('transform', 'translate(500 560) scale(.75)');
    const tally = () => { u.q('.tally').innerHTML = [0, 1, 2].map(i => `<g transform="translate(${60 + i * 70} 60) scale(.36)" opacity="${i < goals ? 1 : .25}">${ballArt()}</g>`).join(''); };
    spot(); tally(); u.words('Score 3 goals!', 'Tap where to kick.');
    u.loop(dt => {
      if (!shot) { t += dt; kx = 500 + Math.sin(t * 1.9) * 240; }
      else {
        shot.t = Math.min(1, shot.t + dt / .55);
        kx += Math.max(-170 * dt, Math.min(170 * dt, shot.x - kx));
        const k = shot.t;
        ball.setAttribute('transform', `translate(${500 + (shot.x - 500) * k} ${560 + (shot.y - 560) * k - Math.sin(k * Math.PI) * 60}) rotate(${k * 500}) scale(${.75 - k * .3})`);
        if (k === 1 && !shot.done) {
          shot.done = true; shots++;
          const saved = Math.abs(shot.x - kx) < 105 && shot.y > 170;
          if (saved) { sfx.no(); u.words('Saved!', 'Kick where the keeper is not.'); }
          else { goals++; tally(); sfx.tada(); u.words('GOAL!', `${goals} of 3`); }
          if (goals === 3) u.later(() => u.win('Three goals!', `You took ${shots} kicks.`), 800);
          else u.later(() => { shot = null; spot(); }, 1100);
        }
      }
      keeper.setAttribute('transform', `translate(${kx} 300)`); return true;
    });
    u.svg.addEventListener('pointerdown', e => {
      if (shot || u.won || goals >= 3) return;
      const p = u.at(e); if (p.y > 450) return;
      shot = { x: Math.max(190, Math.min(810, p.x)), y: Math.max(165, Math.min(390, p.y)), t: 0 };
      sfx.boing();
    });
  }

  function keepyUppy() {
    const u = game.level(4, '0 0 1000 700', `${park('grass')}<text class="num" x="500" y="200" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="180" fill="#fff" stroke="${INK}" stroke-width="6">0</text><g class="ball">${ballArt()}</g>`);
    const ball = u.q('.ball');
    let x = 500, y = FLOOR, vx = 0, vy = 0, spin = 0, n = 0, best = 0;
    u.words('Keep it up!', 'Tap the ball.');
    u.loop(dt => {
      if (y < FLOOR || vy < 0) {
        vy += 1100 * dt; x += vx * dt; y += vy * dt; spin += vx * dt * .5;
        if (y < 130 && vy < 0) vy = 0;   // stay on the screen
        if (x < 100 || x > 900) { vx = -vx; x = Math.max(100, Math.min(900, x)); }
        if (y >= FLOOR) { y = FLOOR; vy = 0; vx = 0; sfx.tick(); if (n) { u.words(`You did ${n}!`, `Best: ${best}`); n = 0; } }
      }
      ball.setAttribute('transform', `translate(${x} ${y}) rotate(${spin})`); return true;
    });
    u.svg.addEventListener('pointerdown', e => {
      const p = u.at(e); if (Math.hypot(p.x - x, p.y - y) > R + 60) return;
      vy = -800; vx = (x - p.x) * 3 + (Math.random() - .5) * 120; n++; best = Math.max(best, n); sfx.boing();
      u.q('.num').textContent = n; u.words('Keep it up!', 'Tap it again.');
    });
  }

  const game = Den.gameShell({
    id: 'football', name: 'Football',
    levels: [
      { name: 'Pump it', run: pumpIt, icon: () => Den.icon('-90 -90 180 180', ballArt()) },
      { name: 'Drop test', run: which, icon: () => Den.icon('-100 -90 200 180', `<g transform="translate(0 0)">${beanbag}</g>`) },
      { name: 'Penalties', run: penalties, icon: () => Den.icon('120 110 760 330', `<path d="M150,420 V130 H850 V420" fill="none" stroke="#1f2442" stroke-width="34"/><g transform="translate(560 320) scale(1.1)">${ballArt()}</g>`) },
      { name: 'Keepy-uppy', run: keepyUppy, icon: () => Den.icon('-90 -130 180 230', `${ballArt()}<path d="M-40,-106 l40,-20 40,20" fill="none" stroke="#1f2442" stroke-width="12"/>`) },
    ],
    reward: { title: 'A gold cup!', sub: 'For a ball expert.', vb: '0 0 120 140', art: () => A.cup.draw() },
  });
})();
