/* Rice: plant it in a flooded field, get the grain out of its coat, cook it and watch it swell.
 * Then shape a rice ball. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK;

  const grain = (x, y, s, fill, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * .42}" fill="${fill}" ${o(1.6)} transform="rotate(${rot} ${x} ${y})"/>`;
  // one rice plant: stage 0 seedling, 1 taller, 2 tall with heads, 3 golden and bowing
  function plant(x, y, stage) {
    const h = [34, 80, 130, 134][stage], col = stage === 3 ? '#d9a825' : '#4f9a3c';
    let s = '';
    [-2, -1, 0, 1, 2].forEach(i => { s += `<path d="M${x + i * 3},${y} q${i * 4},${-h * .6} ${i * h * .2},${-h + Math.abs(i) * h * .12}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`; });
    if (stage >= 2) [-1, 1].forEach(k => {
      const bx = x + k * h * .2, by = y - h * .86, drop = stage === 3 ? 34 : 6;
      s += `<path d="M${bx},${by} q${k * 22},-20 ${k * 36},${drop}" fill="none" stroke="${col}" stroke-width="3"/>`;
      for (let j = 1; j <= 5; j++) { const t = j / 5; s += grain(bx + k * 36 * t, by - 40 * t * (1 - t) + drop * t * t, 7, stage === 3 ? '#f2c94c' : '#bcd97a', k * 70); }
    });
    return `<g class="stalk">${s}</g>`;
  }
  const SPOTS = [[170, 500], [330, 540], [500, 505], [665, 545], [830, 500], [245, 625], [500, 635], [745, 620]];

  const field = () => `
    <rect x="-600" y="-300" width="2200" height="640" fill="url(#daySky)"/>
    <path d="M-600,330 Q-100,210 180,300 Q420,190 660,300 Q850,230 1600,320 V360 H-600 Z" fill="#7fbb55" ${o(3)}/>
    <rect x="-600" y="340" width="2200" height="700" fill="#8a5a33"/>
    ${[380, 430, 500, 580, 660].map((y, i) => `<path d="M-600,${y} q300,${i % 2 ? 14 : -14} 600,0 t600,0 t600,0 t600,0" fill="none" stroke="#6e4526" stroke-width="7" opacity=".55"/>`).join('')}
    <rect class="water" x="-600" y="345" width="2200" height="700" fill="#6fc0e6" opacity="0"/>
    <g class="shine" opacity="0">${[[90, 420], [420, 580], [760, 450], [900, 650], [250, 500]].map(([x, y]) => `<path d="M${x},${y} h60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;

  function plantIt() {
    const u = game.level(1, '0 0 1000 700', `${field()}
      <g class="plants"></g><g class="holes">${SPOTS.map(([x, y], i) => `<g class="hole" data-i="${i}"><ellipse cx="${x}" cy="${y}" rx="48" ry="20" fill="#4a2b14" ${o(2)}/><circle cx="${x}" cy="${y}" r="56" fill="transparent"/></g>`).join('')}</g>
      <g class="gate" opacity="0"><rect x="0" y="300" width="96" height="130" rx="10" fill="url(#darkWoodG)" ${o(3)}/><path class="lid" d="M14,316 h68 v100 h-68 Z" fill="url(#woodG)" ${o(3)}/><circle cx="48" cy="366" r="13" fill="url(#brassG)" ${o(2)}/></g>
      <g class="sunbtn" transform="translate(860 110)"><circle r="120" fill="url(#glowG)"/><circle r="62" fill="#ffd23f" ${o(3)}/><circle cx="-20" cy="-8" r="6" fill="${INK}"/><circle cx="20" cy="-8" r="6" fill="${INK}"/><path d="M-24,16 q24,24 48,0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`);
    const stages = Array(8).fill(-1);
    let phase = 'plant', grow = 0;
    const paint = () => { u.q('.plants').innerHTML = SPOTS.map(([x, y], i) => stages[i] < 0 ? '' : plant(x, y, stages[i])).join(''); };
    u.words('Plant the rice.', 'Tap each muddy hole.');
    u.qa('.hole').forEach(h => h.addEventListener('pointerdown', () => {
      if (phase !== 'plant') return;
      const i = +h.dataset.i; if (stages[i] >= 0) return;
      stages[i] = 0; sfx.splash(); h.style.opacity = .5; paint();
      if (stages.every(s => s >= 0)) {
        phase = 'flood'; u.q('.holes').style.display = 'none';
        u.words('Now flood the field!', 'Tap the little gate.'); u.q('.gate').setAttribute('opacity', 1); u.q('.gate').classList.add('nudge');
      }
    }));
    u.q('.gate').addEventListener('pointerdown', () => {
      if (phase !== 'flood') return; phase = 'filling';
      u.q('.gate').classList.remove('nudge'); u.q('.lid').setAttribute('transform', 'translate(0 -70)'); sfx.creak(); sfx.splash();
      u.later(() => sfx.splash(), 500);
      u.q('.water').classList.add('full'); u.q('.shine').classList.add('full');
      u.words('Rice likes wet feet.', 'Weeds do not. Tap the Sun!');
      u.later(() => { phase = 'grow'; u.q('.sunbtn').classList.add('nudge'); }, 900);
    });
    u.q('.sunbtn').addEventListener('pointerdown', () => {
      if (phase !== 'grow') return;
      grow++; sfx.chime(); stages.fill(grow); paint(); Den.play(u.q('.plants'), 'sprout', 600);
      if (grow === 1) u.words('It grows!', 'More sun!');
      if (grow === 2) u.words('Look, little grains!', 'More sun!');
      if (grow === 3) { phase = 'done'; u.q('.sunbtn').classList.remove('nudge'); u.win('Golden rice!', 'Rice is a grass. We eat its seeds.'); }
    });
  }

  function getGrain() {
    const u = game.level(2, '0 0 1000 700', `
      <rect x="-600" y="-300" width="2200" height="1300" fill="#f6e3b4"/><rect x="-600" y="560" width="2200" height="500" fill="url(#floorG)"/>
      <g class="stage"></g>`);
    const stage = u.q('.stage');
    // 1: cut the golden plants
    let cut = 0;
    const xs = [150, 300, 450, 600, 750, 880];
    stage.innerHTML = xs.map((x, i) => `<g class="crop" data-i="${i}">${plant(x, 565, 3)}<rect x="${x - 60}" y="400" width="120" height="170" fill="transparent"/></g>`).join('');
    u.words('Cut the rice!', 'Swipe across the plants.');
    const slice = p => u.qa('.crop:not(.cut)').forEach(c => {
      if (Math.abs(p.x - xs[c.dataset.i]) < 55 && p.y > 380 && p.y < 600) { c.classList.add('cut'); sfx.tick(); sfx.pop(); if (++cut === xs.length) u.later(thresh, 900); }
    });
    // a quick swipe jumps a long way between events, so cut everything along the path too
    let from = null;
    u.drag(u.svg, {
      down: p => { from = p; slice(p); },
      move: p => { for (let k = 1; k <= 12; k++) slice({ x: from.x + (p.x - from.x) * k / 12, y: from.y + (p.y - from.y) * k / 12 }); from = p; },
    });

    // 2: knock the grains out
    function thresh() {
      u.svg.replaceWith(u.svg = u.svg.cloneNode(true));
      const st = u.q('.stage'); let hits = 0;
      st.innerHTML = `<g class="bundle"><g transform="translate(500 420)">${[-30, 0, 30].map(r => `<g transform="rotate(${r})">${plant(0, 40, 3)}</g>`).join('')}<path d="M-26,8 h52" stroke="#c9483c" stroke-width="18" stroke-linecap="round"/></g><circle cx="500" cy="330" r="160" fill="transparent"/></g>
        <path d="M300,540 h400 l-50,130 h-300 Z" fill="url(#woodG)" ${o(4)}/><path d="M330,580 h340 M345,625 h310" stroke="#7a4a26" stroke-width="5"/><g class="heap"></g>`;
      u.words('Shake out the grains!', 'Tap the bundle.');
      st.querySelector('.bundle').addEventListener('pointerdown', () => {
        if (hits >= 6) return; hits++; sfx.rattle(); Den.play(st.querySelector('.bundle'), 'shaking', 400);
        let g = ''; for (let i = 0; i < 9; i++) g += `<g class="fall" style="animation-delay:${i * .04}s">${grain(360 + (i * 71 + hits * 37) % 280, 556 - hits * 5 + (i % 3) * 7, 13, '#f2c94c', (i * 47) % 180)}</g>`;
        st.querySelector('.heap').insertAdjacentHTML('beforeend', g);
        if (hits === 6) u.later(husk, 1000);
      });
    }
    // 3: rub off the coats
    function husk() {
      let rub = 0, last = null, was = 0;
      u.svg.replaceWith(u.svg = u.svg.cloneNode(true));   // drops the earlier swipe handlers
      const tray = u.q('.stage');
      tray.innerHTML = `<ellipse cx="500" cy="440" rx="300" ry="200" fill="url(#darkWoodG)" ${o(5)}/><ellipse cx="500" cy="430" rx="262" ry="165" fill="#e8c890" ${o(3)}/><g class="grains"></g>`;
      const draw = () => {
        let g = ''; for (let i = 0; i < 36; i++) g += grain(330 + (i % 9) * 42 + (i * 13) % 17, 345 + Math.floor(i / 9) * 56 + (i * 29) % 23, was ? 24 : 29, ['#f2c94c', '#c89a5c', '#fffdf2'][was], (i * 47) % 180);
        tray.querySelector('.grains').innerHTML = g;
      };
      draw(); u.words('Rub off the coats!', 'Scrub your finger round and round.');
      u.drag(u.svg, {
        down: p => { last = p; },
        move: p => {
          if (was === 2) return;
          rub += Math.min(60, Math.hypot(p.x - last.x, p.y - last.y)); last = p;
          const n = rub < 1800 ? 0 : rub < 4200 ? 1 : 2;
          if (n !== was) { was = n; draw(); sfx.chime(); if (n === 1) u.words('Brown rice!', 'Rub more.'); if (n === 2) u.win('White rice!', 'Now the coats are off.'); }
          else if (Math.random() < .12) sfx.tick();
        },
      });
    }
  }

  const cupArt = (x, y, full, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50,-60 h100 l-12,120 h-76 Z" fill="url(#glassG)" ${o(3)}/>${full ? `<path d="M-45,-38 q45,-26 90,0 l-9,92 h-72 Z" fill="#fffdf2" ${o(2)}/>` : ''}<path d="M50,-40 q34,4 20,40 q-8,16 -26,14" fill="none" stroke="${INK}" stroke-width="7"/></g>`;

  function cookIt() {
    const u = game.level(3, '0 0 1000 700', `
      <rect x="-600" y="-300" width="2200" height="1300" fill="#d8ecec"/>
      ${[0, 1, 2].map(r => [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(c => `<rect x="${c * 130}" y="${r * 130 - 30}" width="122" height="122" rx="10" fill="#e9f7f7"/>`).join('')).join('')}
      <rect x="-600" y="540" width="2200" height="500" fill="url(#woodG)"/><path d="M-600,540 H1600" stroke="${INK}" stroke-width="5"/>
      <g class="stage"></g>`);
    const st = u.q('.stage');
    st.innerHTML = cupArt(500, 420, true, 1.7);
    u.words('One cup of rice.', 'How many cups when it is cooked?');
    let guess = 0;
    [1, 2, 3].forEach(n => u.button(`${n} cup${n > 1 ? 's' : ''}`, () => { guess = n; sfx.pop(); pot(); }, 'guess'));

    function pot() {
      u.row('');
      let step = 0;
      st.innerHTML = `<g transform="translate(0 0)"><rect x="300" y="540" width="400" height="44" rx="14" fill="#4a5468" ${o(3)}/><g class="flames" opacity="0">${[370, 430, 500, 570, 630].map(x => `<path class="flame" d="M${x},545 q-30,-34 0,-70 q30,36 0,70 Z" fill="#ff9d3c" ${o(2)}/>`).join('')}</g>
        <path d="M320,300 h360 v200 q0,40 -40,40 h-280 q-40,0 -40,-40 Z" fill="url(#steelG)" ${o(5)}/><path d="M320,350 h-46 M680,350 h46" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
        <rect x="345" y="325" width="310" height="190" rx="26" fill="#35566a" ${o(3)}/>
        <rect class="pwater" x="348" y="512" width="304" height="0" fill="#6fc0e6"/><path class="price" d="M348,512 q152,-6 304,0 v2 h-304 Z" fill="#fffdf2"/>
        <g class="steam" opacity="0">${[400, 500, 600].map((x, i) => `<path class="puff" style="animation-delay:${i * .4}s" d="M${x},285 q-30,-30 0,-60 t0,-70" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`).join('')}</g></g>
        <g class="jug" transform="translate(830 400)"><path d="M-60,-90 h120 l-10,180 h-100 Z" fill="url(#glassG)" ${o(4)}/><path d="M-54,-40 h108 l-8,124 h-92 Z" fill="#6fc0e6"/><path d="M-60,-90 l-30,-10 24,40" fill="url(#glassG)" ${o(4)}/><path d="M60,-60 q50,10 6,90" fill="none" stroke="${INK}" stroke-width="10"/></g>
        <g class="knob" transform="translate(180 600)"><circle r="56" fill="#c9483c" ${o(4)}/><path class="mark" d="M0,0 V-44" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>`;
      const rice = (top, h) => st.querySelector('.price').setAttribute('d', `M348,${top} q152,-18 304,0 v${h} h-304 Z`);
      rice(470, 42); sfx.rattle();
      u.words('Add some water.', 'Tap the jug.');
      st.querySelector('.jug').classList.add('nudge');
      st.querySelector('.jug').addEventListener('pointerdown', () => {
        if (step !== 0) return; step = 1; sfx.splash();
        const jug = st.querySelector('.jug'); jug.classList.remove('nudge'); jug.setAttribute('transform', 'translate(720 250) rotate(-65)');
        u.loop((dt, t) => { const h = Math.min(130, t * 100); const w = st.querySelector('.pwater'); w.setAttribute('y', 512 - h); w.setAttribute('height', h); return h < 130; });
        u.later(() => { jug.setAttribute('transform', 'translate(830 400)'); step = 2; u.words('Now cook it.', 'Hot! A grown-up cooks. Tap the red knob.'); st.querySelector('.knob').classList.add('nudge'); }, 1500);
      });
      st.querySelector('.knob').addEventListener('pointerdown', () => {
        if (step !== 2) return; step = 3; sfx.click(); sfx.bubble();
        const k = st.querySelector('.knob'); k.classList.remove('nudge'); k.querySelector('.mark').setAttribute('transform', 'rotate(130)');
        st.querySelector('.flames').setAttribute('opacity', 1); st.querySelector('.steam').setAttribute('opacity', 1);
        u.words('Bubble, bubble…', 'The rice drinks the water.');
        u.loop((dt, t) => {
          const k = Math.min(1, t / 4);
          rice(470 - 84 * k, 42 + 84 * k);
          const w = st.querySelector('.pwater'); w.setAttribute('y', 512 - 130 * (1 - k)); w.setAttribute('height', 130 * (1 - k));
          if (Math.random() < .03) sfx.bubble();
          if (k < 1) return true;
          u.later(measure, 500); return false;
        });
      });
    }
    function measure() {
      st.innerHTML = [260, 500, 740].map((x, i) => `<g class="pop" style="animation-delay:${i * .45}s">${cupArt(x, 420, true, 1.35)}<text x="${x}" y="300" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="70" fill="#1f2442">${i + 1}</text></g>`).join('');
      [0, 1, 2].forEach(i => u.later(() => sfx.pop(), i * 450));
      u.later(() => u.win('About three cups!', guess === 3 ? 'You guessed it!' : `You said ${guess}. It grew a lot!`), 1500);
    }
  }

  // free play: shape a rice ball and fill it
  function riceBall() {
    const u = game.level(4, '0 0 1000 700', `
      <rect x="-600" y="-300" width="2200" height="1300" fill="#f7d9c9"/><ellipse cx="500" cy="520" rx="360" ry="120" fill="#4a90e2" ${o(5)}/><ellipse cx="500" cy="505" rx="300" ry="90" fill="#eaf4ff" ${o(3)}/>
      <g class="ball"></g><g class="bits"></g>`);
    let shape = 0, pats = 0;
    const SHAPES = [
      'M500,190 C640,190 720,280 700,400 C690,500 620,540 500,540 C380,540 310,500 300,400 C280,280 360,190 500,190 Z',
      'M500,160 C560,160 720,450 700,500 C680,545 320,545 300,500 C280,450 440,160 500,160 Z',
    ];
    const draw = () => {
      const lumpy = Math.max(0, 6 - pats);
      let g = `<path d="${SHAPES[shape]}" fill="#fffdf2" ${o(5)}/>`;
      for (let i = 0; i < 40 + lumpy * 6; i++) {
        const a = i * 2.4, r = 30 + (i * 37) % 150;
        const out = i >= 40;
        g += grain(500 + Math.cos(a) * r * (out ? 1.45 : .95), 385 + Math.sin(a) * r * (out ? 1.2 : .7), 13, '#fffdf2', (i * 53) % 180);
      }
      u.q('.ball').innerHTML = g;
    };
    draw(); u.words('Make a rice ball.', 'Pat it with your finger.');
    u.q('.ball').addEventListener('pointerdown', () => { pats++; sfx.tick(); draw(); Den.play(u.q('.ball'), 'squish', 300); if (pats === 6) u.words('Lovely!', 'Now put things on it.'); });
    const face = `<circle cx="440" cy="350" r="17" fill="${INK}"/><circle cx="560" cy="350" r="17" fill="${INK}"/><path d="M455,395 q45,45 90,0" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
    const ON = {
      Wrap: `<path d="M420,430 h160 v112 q-80,8 -160,0 Z" fill="#22422e" ${o(4)}/>`,
      Face: face,
      Cucumber: [[380, 290], [610, 300], [500, 240]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="#c8ec9a" stroke="#3f7a33" stroke-width="10"/><circle cx="${x}" cy="${y}" r="7" fill="#f4ffe0"/>`).join(''),
      Carrot: [[360, 440], [640, 450], [650, 340], [345, 350]].map(([x, y]) => `<rect x="${x - 16}" y="${y - 16}" width="32" height="32" rx="6" fill="#ff8a3d" ${o(3)}/>`).join(''),
    };
    Object.keys(ON).forEach(n => u.button(n, b => {
      sfx.pop(); const had = u.q(`.bits [data-b="${n}"]`);
      if (had) had.remove(); else u.q('.bits').insertAdjacentHTML('beforeend', `<g data-b="${n}" class="pop" style="pointer-events:none">${ON[n]}</g>`);
    }));
    u.button('Shape', () => { shape = 1 - shape; sfx.boing(); draw(); });
    u.button('Eat it!', () => {
      sfx.boing(); u.q('.ball').innerHTML = ''; u.q('.bits').innerHTML = '';
      u.words('Yum!', 'Pip ate it all.'); u.later(() => { pats = 0; draw(); u.words('Make another!', 'Pat it with your finger.'); }, 1600);
    });
  }

  const game = Den.gameShell({
    id: 'rice', name: 'Rice',
    levels: [
      { name: 'Grow it', run: plantIt, icon: () => Den.icon('110 360 120 150', plant(170, 500, 3)) },
      { name: 'Get the grain', run: getGrain, icon: () => Den.icon('0 0 120 90', grain(36, 50, 26, '#f2c94c', -30) + grain(70, 34, 26, '#c89a5c', 20) + grain(84, 64, 26, '#fffdf2', -10)) },
      { name: 'Cook it', run: cookIt, icon: () => Den.icon('-80 -80 180 160', cupArt(0, 0, true)) },
      { name: 'Rice ball', run: riceBall, icon: () => Den.icon('270 130 460 440', `<path d="M500,160 C560,160 720,450 700,500 C680,545 320,545 300,500 C280,450 440,160 500,160 Z" fill="#fffdf2" ${o(14)}/><path d="M420,430 h160 v112 q-80,8 -160,0 Z" fill="#22422e" ${o(10)}/><circle cx="450" cy="340" r="20" fill="${INK}"/><circle cx="550" cy="340" r="20" fill="${INK}"/>`) },
    ],
    reward: {
      title: 'A bowl of rice!', sub: 'For a hungry baby dragon.', vb: '0 0 150 120', art: () => A.bowl.draw(),
    },
  });
})();
