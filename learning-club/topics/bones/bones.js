/* Bones: they hold you up, look after the soft parts and, with muscles, let you move.
 * A baby has about 300 bones, a grown-up 206, because many join together. */
(function () {
  const { sfx, art: A } = Den;
  const o = A.o, INK = A.INK, IVORY = '#f8eed2';

  // a long bone from (0,0) down to (0,len)
  const bone = (len, w = 18) => `<path d="M0,0 V${len}" stroke="${INK}" stroke-width="${w + 7}" stroke-linecap="round"/>${[[-w * .45, 0], [w * .45, 0], [-w * .45, len], [w * .45, len]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${w * .62}" fill="${IVORY}" ${o(3.5)}/>`).join('')}<path d="M0,0 V${len}" stroke="${IVORY}" stroke-width="${w}" stroke-linecap="round"/>`;
  // the pieces of a child's skeleton, each drawn about its own middle
  const PART = {
    skull: `<path d="M-62,-10 C-66,-84 66,-84 62,-10 C60,20 40,22 38,34 L-38,34 C-40,22 -60,20 -62,-10 Z" fill="${IVORY}" ${o(4)}/><circle cx="-24" cy="-12" r="17" fill="${INK}"/><circle cx="24" cy="-12" r="17" fill="${INK}"/><circle cx="-19" cy="-17" r="5" fill="#fff"/><circle cx="29" cy="-17" r="5" fill="#fff"/><path d="M0,6 l-8,13 h16 Z" fill="${INK}"/><path d="M-30,34 q30,28 60,0 M-18,34 v13 M0,34 v15 M18,34 v13" fill="none" ${o(4)}/>`,
    ribs: `<path d="M0,-82 V96" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M0,-82 V96" stroke="${IVORY}" stroke-width="15" stroke-linecap="round" stroke-dasharray="14 5"/>${[-52, -20, 12, 42].map((y, i) => [-1, 1].map(k => `<path d="M0,${y} C${k * (70 - i * 4)},${y - 26} ${k * (88 - i * 7)},${y + 24} ${k * 16},${y + 30}" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M0,${y} C${k * (70 - i * 4)},${y - 26} ${k * (88 - i * 7)},${y + 24} ${k * 16},${y + 30}" fill="none" stroke="${IVORY}" stroke-width="9" stroke-linecap="round"/>`).join('')).join('')}<path d="M-92,-74 H92" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M-92,-74 H92" stroke="${IVORY}" stroke-width="10" stroke-linecap="round"/>`,
    hips: `<path d="M-64,-26 Q-46,-44 -14,-18 L0,-30 L14,-18 Q46,-44 64,-26 Q62,18 32,30 Q14,8 0,30 Q-14,8 -32,30 Q-62,18 -64,-26 Z" fill="${IVORY}" ${o(4)}/><circle cx="-34" cy="2" r="10" fill="${INK}"/><circle cx="34" cy="2" r="10" fill="${INK}"/>`,
    arm: `<g transform="translate(0 -92)">${bone(78, 17)}<g transform="translate(0 92)">${bone(66, 13)}<g transform="translate(0 80)">${[-16, -6, 5, 16].map(x => `<path d="M${x * .4},0 L${x},30" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M${x * .4},0 L${x},30" stroke="${IVORY}" stroke-width="6" stroke-linecap="round"/>`).join('')}</g></g></g>`,
    leg: `<g transform="translate(0 -110)">${bone(104, 24)}<g transform="translate(0 122)">${bone(84, 18)}<path d="M-12,96 h40 q14,6 2,18 h-46 Z" fill="${IVORY}" ${o(4)}/></g></g>`,
  };
  // where each piece belongs, standing at x 500
  const HOME = { skull: [500, 110], ribs: [500, 265], hips: [500, 392], armL: [375, 295], armR: [625, 295], legL: [460, 535], legR: [540, 535] };
  const art = k => PART[k.replace(/[LR]$/, '')];
  const whole = (skip = '') => Object.entries(HOME).map(([k, [x, y]]) => `<g class="b-${k}" transform="translate(${x} ${y})">${skip.includes(k) ? '' : art(k)}</g>`).join('');
  const night = `<rect x="-600" y="-300" width="2200" height="1300" fill="#23315e"/>${Array.from({ length: 30 }, (_, i) => A.star(-200 + (i * 241) % 1400, -40 + (i * 157) % 760, 5, '#4a5a94', '')).join('')}`;

  function build() {
    const u = game.level(1, '0 0 1000 700', `${night}<g opacity=".22">${whole()}</g><g class="pieces"></g>`);
    const START = { skull: [120, 130], legL: [110, 480], ribs: [860, 150], armL: [210, 390], hips: [130, 280], legR: [890, 490], armR: [790, 390] };
    let left = 7;
    u.words('Build the skeleton.', 'Drag each bone to its shadow.');
    Object.entries(START).forEach(([k, [x, y]]) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'grab'); g.dataset.k = k;
      g.innerHTML = `<g transform="scale(1)">${art(k)}</g><circle r="70" fill="transparent"/>`;
      u.q('.pieces').appendChild(g);
      let done = false;
      const p = u.piece(g, x, y, {
        can: () => !done,
        up: at => {
          // arms and legs may go to either side
          const side = k.slice(0, -1);
          const spots = /[LR]$/.test(k) ? [side + 'L', side + 'R'] : [k];
          const spot = spots.find(s => !u.filled[s] && Math.hypot(at.x - HOME[s][0], at.y - HOME[s][1]) < 90);
          if (!spot) return;
          u.filled[spot] = 1; done = true; p.set(...HOME[spot]); g.classList.remove('grab'); sfx.click(); sfx.pop();
          const NAMES = { skull: 'Your skull!', ribs: 'Your ribs!', hips: 'Your hips!', armL: 'An arm!', armR: 'An arm!', legL: 'A leg!', legR: 'A leg!' };
          u.words(NAMES[spot], `${7 - --left} of 7`);
          if (!left) u.win('A whole skeleton!', 'Bones hold you up.');
        },
      });
    });
    u.filled = {};
  }

  function what() {
    const u = game.level(2, '0 0 1000 700', `${night}${whole()}<g class="spots">${Object.entries({ skull: [500, 105, 80], ribs: [500, 260, 85], hips: [500, 395, 55], armL: [375, 300, 60], armR: [625, 300, 60], legL: [460, 470, 45], legR: [540, 470, 45] }).map(([k, [x, y, r]]) => `<circle class="spot" data-k="${k}" cx="${x}" cy="${y}" r="${r}" fill="transparent"/>`).join('')}</g><g class="extra"></g>`);
    const ASK = [
      ['Which bone looks after your brain?', ['skull'], 'Your skull!', 'It is a hard hat for your brain.'],
      ['Which bones look after your heart?', ['ribs'], 'Your ribs!', 'They are a cage for your heart and lungs.'],
      ['Find your longest bone.', ['legL', 'legR'], 'Your thigh bone!', 'It is at the top of your leg.'],
      ['Which bones can wave hello?', ['armL', 'armR'], 'Your arm bones!', 'Muscles pull them to move.'],
    ];
    let n = 0, wait = false;
    const ask = () => { u.words(ASK[n][0], 'Tap it.'); wait = false; };
    u.qa('.spot').forEach(s => s.addEventListener('pointerdown', () => {
      if (wait || u.won) return;
      if (!ASK[n][1].includes(s.dataset.k)) { sfx.no(); u.words('Not that one.', ASK[n][0]); return; }
      wait = true; sfx.chime();
      const g = u.q('.b-' + s.dataset.k); Den.play(g.firstElementChild || g, 'wiggle', 900);
      u.words(ASK[n][2], ASK[n][3]);
      if (++n === ASK.length) return u.later(() => u.win('Bone expert!', 'A baby has about 300. A grown-up has 206.'), 1600);
      u.later(ask, 2400);
    }));
    ask();
  }

  // a dinosaur skeleton in tappable parts
  const long = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${IVORY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const DINO = {
    skull: `<path d="M300,190 Q300,110 220,108 L120,130 Q96,142 100,176 L200,184 Q210,236 262,240 Q304,230 300,190 Z" fill="${IVORY}" ${o(4)}/><circle cx="240" cy="162" r="17" fill="${INK}"/><circle cx="245" cy="157" r="5" fill="#fff"/><circle cx="128" cy="150" r="5" fill="${INK}"/><path d="M110,176 l12,20 l12,-20 l12,20 l12,-20 l12,20 l12,-18 l12,18 l12,-16" fill="none" ${o(3.5)}/>`,
    ribs: [360, 405, 450, 495].map((x, i) => long(`M${x},${270 + i * 10} q-46,${70 - i * 6} 6,${138 - i * 8}`, 11)).join('') + long('M285,225 Q330,235 360,262 Q450,310 560,318', 24),
    legs: long('M545,330 q60,60 -2,120 l26,100 h-66', 24) + long('M430,390 q-44,56 6,92 l-20,68 h-52', 20),
    tail: long('M560,320 Q690,300 760,360 Q830,430 940,440', 22) + [620, 680, 735, 790, 850].map((x, i) => long(`M${x},${318 + i * i * 6 + i * 4} l-4,${34 - i * 4}`, 7)).join(''),
  };

  function dino() {
    const u = game.level(3, '0 0 1000 700', `<rect x="-600" y="-300" width="2200" height="1300" fill="#5b3f6e"/><rect x="-600" y="575" width="2200" height="500" fill="#8a5a33"/>${Object.entries(DINO).map(([k, v]) => `<g class="dpart" data-k="${k}">${v}</g>`).join('')}<circle cx="820" cy="120" r="66" fill="#f6f1d5"/>`);
    const ASK = [
      ['skull', 'Find the dinosaur’s skull.', 'You have a skull too!'],
      ['ribs', 'Find its ribs.', 'You have ribs too!'],
      ['legs', 'Find its leg bones.', 'You have leg bones too!'],
      ['tail', 'What has it got that you haven’t?', 'A long tail of bones!'],
    ];
    let n = 0, wait = false;
    const ask = () => { u.words(ASK[n][1], 'Tap it.'); wait = false; };
    u.qa('.dpart').forEach(s => s.addEventListener('pointerdown', () => {
      if (wait || u.won) return;
      if (s.dataset.k !== ASK[n][0]) { sfx.no(); return; }
      wait = true; sfx.roar(); s.classList.add('lit'); u.words(ASK[n][2], `${n + 1} of 4`);
      if (++n === 4) return u.later(() => u.win('Dino bones!', 'Lots of them match yours.'), 1400);
      u.later(() => { s.classList.remove('lit'); ask(); }, 1600);
    }));
    ask();
  }

  function dance() {
    const u = game.level(4, '0 0 1000 700', `${night}<rect x="-600" y="640" width="2200" height="400" fill="#8a5530"/><g class="dancer">${whole()}</g><g class="jelly" style="display:none"><path d="M330,640 Q300,560 400,540 Q420,470 500,478 Q590,470 600,540 Q710,560 670,640 Z" fill="#f2c89d" ${o(5)}/><circle cx="460" cy="560" r="14" fill="${INK}"/><circle cx="540" cy="560" r="14" fill="${INK}"/><path d="M462,604 q38,-22 76,0" fill="none" ${o(6)}/></g>`);
    u.words('Dance, bones!', 'Tap a move.');
    const moves = { Wave: 'd-wave', Jump: 'd-jump', Wiggle: 'd-wiggle' };
    let off = false;
    Object.entries(moves).forEach(([n, cls]) => u.button(n, () => { if (off) return; sfx.rattle(); const d = u.q('.dancer'); Object.values(moves).forEach(c => d.classList.remove(c)); Den.play(d, cls, 1800); }, 'pill'));
    u.button('No bones!', b => {
      off = !off; u.q('.dancer').style.display = off ? 'none' : ''; u.q('.jelly').style.display = off ? '' : 'none'; b.textContent = off ? 'Bones back!' : 'No bones!';
      off ? sfx.splash() : sfx.tada(); u.words(off ? 'Flop!' : 'Dance, bones!', off ? 'No bones. You would be like jelly.' : 'Tap a move.');
    });
  }

  const game = Den.gameShell({
    id: 'bones', name: 'Bones',
    levels: [
      { name: 'Build one', run: build, icon: () => Den.icon('-100 -90 200 160', PART.skull) },
      { name: 'What for?', run: what, icon: () => Den.icon('-110 -100 220 210', PART.ribs) },
      { name: 'Dino', run: dino, icon: () => Den.icon('80 90 240 170', DINO.skull) },
      { name: 'Dance', run: dance, icon: () => Den.icon('380 30 240 650', whole()) },
    ],
    reward: { title: 'A bony friend!', sub: 'He wants to dance in the den.', vb: '0 0 110 190', art: () => A.skeleton.draw() },
  });
  Den.boneArt = whole;
})();
