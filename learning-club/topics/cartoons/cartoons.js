/* Cartoons: lots of still pictures, each a tiny bit different, shown very fast. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;
  const NS = 'http://www.w3.org/2000/svg';
  const room = `<rect x="-600" y="-300" width="2200" height="1300" fill="#4a2f55"/><rect x="-600" y="610" width="2200" height="500" fill="url(#woodG)"/>`;
  const fish = `<path d="M-90,0 C-50,-70 50,-60 80,0 C50,60 -50,70 -90,0 Z" fill="#ff8a3d" ${o(5)}/><path d="M76,0 L140,-48 Q126,0 140,48 Z" fill="#ff8a3d" ${o(5)}/><circle cx="-46" cy="-10" r="12" fill="#fff" ${o(3)}/><circle cx="-49" cy="-10" r="6" fill="${INK}"/><path d="M-84,14 q18,12 32,0 M-6,-34 q18,34 0,68" fill="none" ${o(4)}/>`;
  const bowl = `<path d="M-120,-130 H120 Q190,-70 180,20 Q164,140 0,142 Q-164,140 -180,20 Q-190,-70 -120,-130 Z" fill="#bfe9ff" fill-opacity=".65" ${o(6)}/><path d="M-158,-52 q40,-18 80,0 t80,0 t80,0 t76,0" fill="none" stroke="#2f7fd6" stroke-width="8"/><ellipse cy="-130" rx="122" ry="16" fill="none" ${o(6)}/><path d="M-60,120 q10,-34 0,-60 M-30,128 q-12,-28 4,-52" fill="none" stroke="#4f9444" stroke-width="10" stroke-linecap="round"/>`;

  function spinner() {
    const u = game.level(1, '0 0 1000 700', `${room}<path d="M500,470 V690" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M500,470 V690" stroke="#f2d06b" stroke-width="24" stroke-linecap="round" stroke-dasharray="34 22"/>
      <g transform="translate(500 290)"><g class="disc"><circle r="220" fill="#fff8e6" ${o(6)}/><g class="front">${fish}</g><g class="back">${bowl}</g></g></g>`);
    let speed = 0, angle = 0, last = null, held = 0;
    u.words('A fish and a bowl.', 'Rub side to side, fast, to spin it.');
    u.drag(u.svg, { down: p => { last = p; }, move: p => { speed = Math.min(26, speed + Math.abs(p.x - last.x) * .016); last = p; } });
    const disc = u.q('.disc'), front = u.q('.front'), back = u.q('.back');
    u.loop(dt => {
      angle += speed * dt; speed *= Math.pow(.62, dt);
      const fast = speed > 11;
      if (fast) { disc.setAttribute('transform', 'scale(1 1)'); front.style.opacity = back.style.opacity = 1; held += dt; }
      else {
        const c = Math.cos(angle); disc.setAttribute('transform', `scale(${Math.max(.03, Math.abs(c))} 1)`);
        front.style.opacity = c >= 0 ? 1 : 0; back.style.opacity = c >= 0 ? 0 : 1; held = Math.max(0, held - dt);
      }
      if (held > .8 && !u.won) u.win('The fish is in the bowl!', 'So fast that you see both.');
      return true;
    });
  }

  // one page of the flip book, the ball at height y (0 top .. 1 floor)
  const page = (x, y, ball, n) => `<g transform="translate(${x} ${y})"><rect x="-105" y="-200" width="210" height="400" rx="12" fill="#fff" ${o(4)}/><path d="M-90,168 H90" ${o(5)}/>${ball === null ? '' : `<circle cy="${-160 + ball * 290}" r="34" fill="#e2453a" ${o(4)}/>`}${n ? `<text y="-214" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="40" fill="#fff">${n}</text>` : ''}</g>`;
  function flip() {
    const u = game.level(2, '0 0 1000 700', `${room}<g class="stage"></g>`);
    const balls = [null, null, null, null], xs = [150, 383, 617, 850];
    let i = 0;
    const draw = () => { u.q('.stage').innerHTML = xs.map((x, k) => `<g class="pg${k === i ? ' next' : ''}" data-k="${k}">${page(x, 360, balls[k], k + 1)}</g>`).join(''); };
    draw(); u.words('Make the ball fall.', 'Tap page 1, near the top.');
    u.svg.addEventListener('pointerdown', e => {
      const p = u.at(e); if (i > 3 || u.won || Math.abs(p.x - xs[i]) > 115) return;
      const y = Math.max(0, Math.min(1, (p.y - 200) / 290));
      if (i && y < balls[i - 1] + .1) { sfx.no(); u.words('A little lower!', `Lower than page ${i}.`); return; }
      if (i < 3 && y > .7 + i * .1) { sfx.no(); u.words('Not so low yet!', 'It has further to fall.'); return; }
      balls[i++] = y; sfx.pop(); draw();
      if (i < 4) return u.words('Good!', `Page ${i + 1}: a bit lower.`);
      u.words('Now flip it!', '');
      u.button('Flip!', b => {
        b.remove(); let k = 0;
        const show = () => { u.q('.stage').innerHTML = `<g transform="translate(500 360) scale(1.3)">${page(0, 0, balls[k % 4])}</g>`; sfx.tick(); k++; if (k < 16) u.later(show, 130); else u.win('It moves!', 'Four still pictures, very fast.'); };
        show();
      }, 'glow');
    });
  }

  // a flower growing, in five still pictures
  const flower = k => `<path d="M-60,70 h120 l-14,60 h-92 Z" fill="#c9703f" ${o(4)}/>${k > 0 ? `<path d="M0,70 V${70 - k * 34}" stroke="#4f9444" stroke-width="11" stroke-linecap="round"/>` : `<ellipse cy="64" rx="14" ry="9" fill="#8a6a22" ${o(3)}/>`}${k > 1 ? `<ellipse cx="-22" cy="34" rx="22" ry="10" fill="#6cb356" ${o(3)} transform="rotate(25 -22 34)"/>` : ''}${k > 2 ? `<ellipse cx="22" cy="6" rx="22" ry="10" fill="#6cb356" ${o(3)} transform="rotate(-25 22 6)"/>` : ''}${k > 3 ? `${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-92" rx="17" ry="28" fill="#ff8fb0" ${o(3)} transform="rotate(${a} 0 -66)"/>`).join('')}<circle cy="-66" r="19" fill="#ffd23f" ${o(3)}/>` : ''}`;
  function order() {
    const u = game.level(3, '0 0 1000 700', `${room}<g class="stage"></g>`);
    const SPOTS = [[200, 250, 3], [500, 250, 0], [800, 250, 4], [340, 500, 2], [660, 500, 1]];
    u.q('.stage').innerHTML = SPOTS.map(([x, y, k]) => `<g class="choice" data-k="${k}" transform="translate(${x} ${y})"><rect x="-115" y="-120" width="230" height="240" rx="16" fill="#fff" ${o(4)}/><g transform="scale(.82) translate(0 -6)">${flower(k)}</g><g class="tag"></g></g>`).join('');
    let n = 0;
    u.words('Put them in order.', 'Start with the seed. Tap, tap, tap.');
    u.qa('.choice').forEach(c => c.addEventListener('pointerdown', () => {
      if (c.dataset.done || u.won) return;
      if (+c.dataset.k !== n) { sfx.no(); u.words('Not yet.', 'What comes next?'); return; }
      c.dataset.done = 1; n++; sfx.note(400 + n * 120, .2); c.querySelector('.tag').innerHTML = `<circle cx="-90" cy="-95" r="30" fill="#4fae6b" ${o(3)}/><text x="-90" y="-81" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="40" fill="#fff">${n}</text>`;
      u.words('Yes!', `${n} of 5`);
      if (n < 5) return;
      u.words('Now watch!', ''); let k = 0;
      u.later(() => {
        const show = () => { u.q('.stage').innerHTML = `<g transform="translate(500 370) scale(2)">${flower(k % 5)}</g>`; k++; if (k <= 15) u.later(show, k % 5 === 0 ? 600 : 170); else u.win('It grew!', 'Still pictures made it move.'); };
        show();
      }, 700);
    }));
  }

  // draw four pictures with a finger, then play them
  function draw() {
    const u = game.level(4, '0 0 1000 700', `${room}<rect x="180" y="30" width="640" height="560" rx="22" fill="#fff" ${o(6)}/><g class="ghost" opacity=".18"></g><g class="ink"></g><g class="dots"></g>`);
    const frames = [[], [], [], []]; let cur = 0, colour = '#1f2442', playing = false, line = null;
    const paths = f => f.map(s => `<path d="${s.d}" fill="none" stroke="${s.c}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const show = () => {
      u.q('.ink').innerHTML = paths(frames[cur]); u.q('.ghost').innerHTML = !playing && cur ? paths(frames[cur - 1]) : '';
      u.q('.dots').innerHTML = [0, 1, 2, 3].map(i => `<circle cx="${380 + i * 80}" cy="650" r="${i === cur ? 28 : 20}" fill="${i === cur ? '#ffc72c' : '#fff8e6'}" ${o(4)}/>`).join('');
    };
    const inside = p => ({ x: Math.max(190, Math.min(810, p.x)), y: Math.max(40, Math.min(580, p.y)) });
    u.drag(u.svg, {
      down: p => { if (playing) return false; const q = inside(p); line = { d: `M${q.x.toFixed(0)},${q.y.toFixed(0)} l1,1`, c: colour }; frames[cur].push(line); show(); },
      move: p => { const q = inside(p); line.d += ` L${q.x.toFixed(0)},${q.y.toFixed(0)}`; u.q('.ink').innerHTML = paths(frames[cur]); },
    });
    const words = () => u.words(`Picture ${cur + 1}`, cur ? 'Draw it again, moved a bit.' : 'Draw with your finger.');
    u.button('Next page', () => { if (playing) return; cur = (cur + 1) % 4; sfx.pop(); words(); show(); }, 'pill');
    u.button('Rub out', () => { if (playing) return; frames[cur].length = 0; sfx.splash(); show(); }, 'pill');
    u.button('Colour', () => { const C = ['#1f2442', '#e2453a', '#2f7fd6', '#3f9a4c', '#ff8a3d']; colour = C[(C.indexOf(colour) + 1) % C.length]; sfx.pop(); u.q('.sub').style.color = colour; }, 'pill');
    u.button('Play!', b => {
      playing = !playing; b.textContent = playing ? 'Stop' : 'Play!'; sfx.chime();
      if (!playing) { words(); show(); return; }
      u.words('Your cartoon!', '');
      const used = [0, 1, 2, 3].filter(i => frames[i].length); let k = 0;
      const step = () => { if (!playing) return; cur = used.length ? used[k++ % used.length] : 0; show(); u.later(step, 220); };
      step();
    }, 'glow');
    words(); show();
  }

  const game = Den.gameShell({
    id: 'cartoons', name: 'Cartoons',
    levels: [
      { name: 'Spinner', run: spinner, icon: () => Den.icon('-200 -160 400 320', `${bowl}<g transform="scale(.8)">${fish}</g>`) },
      { name: 'Flip book', run: flip, icon: () => Den.icon('-110 -205 220 410', page(0, 0, .5)) },
      { name: 'In order', run: order, icon: () => Den.icon('-90 -130 180 270', flower(4)) },
      { name: 'Draw one', run: draw, icon: () => Den.icon('-60 -60 120 120', `<path d="M-40,40 l8,-28 50,-50 20,20 -50,50 Z" fill="#ffc72c" ${o(5)}/><path d="M-40,40 l8,-28 20,20 Z" fill="#f2c89d" ${o(4)}/>`) },
    ],
    reward: { title: 'A film machine!', sub: 'It shows cartoons in the den.', vb: '0 0 130 130', art: () => A.projector.draw() },
  });
})();
