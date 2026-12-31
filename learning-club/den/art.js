/* Everything in the den, drawn by hand in SVG. Each thing has its own box (w × h) starting at 0,0,
 * so a layout only has to say where to put it. Light comes from the top left. */
(function () {
  const INK = '#3a2418';
  const o = (w = 2.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const R = (x, y, w, h, fill, r = 0, extra = o()) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const C = (x, y, r, fill, extra = o()) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const E = (x, y, rx, ry, fill, extra = o()) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const P = (d, fill, extra = o()) => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const L = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const none = 'stroke="none"';
  const shadow = (cx, cy, rx, ry = rx * .18) => E(cx, cy, rx, ry, '#2a1408', 'opacity=".25"');
  const shine = (d, w = 5, op = .5) => L(d, '#fff', w, `opacity="${op}"`);
  // fine wood grain along a plank
  const grain = (x, y, w, h, n = 4, col = '#7a4a26') => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const gy = y + h * (i + .7) / (n + .4), a = x + 8 + (i * 67) % (w * .3), b = x + w - 8 - (i * 41) % (w * .25), m = (a + b) / 2;
      s += L(`M${a},${gy} q${(m - a) / 2},${i % 2 ? 4 : -4} ${m - a},0 t${b - m},0`, col, 1.3, 'opacity=".55"');
    }
    return s + L(`M${x + w * .72},${y + h * .42} q14,-7 26,0 q-12,7 -26,0`, col, 1.3, 'opacity=".55"');
  };
  const wood = (x, y, w, h, r = 6, fill = 'url(#woodG)') => R(x, y, w, h, fill, r) + grain(x, y, w, h, Math.max(2, Math.round(h / 22)));
  const screw = (x, y) => C(x, y, 5, 'url(#brassG)', o(1.3)) + L(`M${x - 3},${y + 2} L${x + 3},${y - 2}`, INK, 1.3);
  const star = (x, y, r, fill = '#ffe27a', extra = o(1.5)) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r;
      d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1);
    }
    return P(d + 'Z', fill, extra);
  };
  const key = (x, y, s, fill = 'url(#brassG)', rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    ${P('M14,-4 L62,-4 L66,0 L62,4 L56,4 L56,13 L50,13 L50,8 L44,8 L44,16 L37,16 L37,4 L14,4 Z', fill, o(2))}
    ${C(0, 0, 17, fill, o(2))}${C(-3, 0, 6.5, '#6b3f22', o(2))}${shine('M-10,-8 q6,-7 14,-5', 2.5, .7)}</g>`;

  const defs = `<defs>
    <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f4a52"/><stop offset=".55" stop-color="#2f6b6c"/><stop offset="1" stop-color="#3d7f77"/></linearGradient>
    <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5530"/><stop offset="1" stop-color="#5a331c"/></linearGradient>
    <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79a5b"/><stop offset=".5" stop-color="#bd7d42"/><stop offset="1" stop-color="#96592c"/></linearGradient>
    <linearGradient id="darkWoodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6338"/><stop offset="1" stop-color="#6b3f22"/></linearGradient>
    <linearGradient id="brassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#eab62f"/><stop offset="1" stop-color="#a87413"/></linearGradient>
    <linearGradient id="steelG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f7fb"/><stop offset=".5" stop-color="#b5c0cf"/><stop offset="1" stop-color="#6f7c90"/></linearGradient>
    <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dff7ff" stop-opacity=".75"/><stop offset=".3" stop-color="#bfe9f5" stop-opacity=".3"/><stop offset=".8" stop-color="#bfe9f5" stop-opacity=".25"/><stop offset="1" stop-color="#e8fbff" stop-opacity=".7"/></linearGradient>
    <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbcf0"/><stop offset="1" stop-color="#dcf3ff"/></linearGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1240"/><stop offset="1" stop-color="#34407f"/></linearGradient>
    <radialGradient id="glowG"><stop offset="0" stop-color="#fff3a8" stop-opacity=".95"/><stop offset=".4" stop-color="#ffd35c" stop-opacity=".45"/><stop offset="1" stop-color="#ffd35c" stop-opacity="0"/></radialGradient>
    <radialGradient id="dimG" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#0a0f33" stop-opacity=".45"/><stop offset="1" stop-color="#05081f" stop-opacity=".75"/></radialGradient>
  </defs>`;

  const A = {};

  A.sign = { w: 380, h: 120, draw: () => `
    ${L('M70,0 L90,34 M310,0 L290,34', '#caa66a', 5)}
    ${P('M22,32 Q190,18 358,32 L366,104 Q190,118 14,104 Z', 'url(#woodG)', o(3))}
    ${grain(20, 34, 340, 70, 4)}
    ${P('M34,44 Q190,32 346,44 L352,92 Q190,104 28,92 Z', '#fdf1d0', o(2))}
    <text x="190" y="82" text-anchor="middle" font-family="'Fredoka One',Quicksand,sans-serif" font-size="40" fill="#1f2442">Learning club</text>
    ${screw(40, 36)}${screw(340, 36)}` };

  // ---------- window with the garden outside; the sky changes from day to night
  A.window = { w: 520, h: 430, draw: () => `
    <clipPath id="winClip"><path d="M30,190 Q30,30 260,30 Q490,30 490,190 L490,380 L30,380 Z"/></clipPath>
    ${P('M6,192 Q6,4 260,4 Q514,4 514,192 L514,402 L6,402 Z', 'url(#woodG)', o(3.5))}
    <g clip-path="url(#winClip)">
      <rect class="sky-day" x="0" y="0" width="520" height="400" fill="url(#daySky)"/>
      <g class="sky-night"><rect x="0" y="0" width="520" height="400" fill="url(#nightSky)"/>
        ${[[80, 90], [140, 60], [210, 120], [300, 66], [430, 100], [395, 190], [110, 180], [250, 180], [340, 150], [190, 52]].map(([x, y], i) => `<g class="twinkle" style="animation-delay:${i * .37}s">${star(x, y, i % 3 ? 6 : 9, '#fff6c4', none)}</g>`).join('')}
      </g>
      <g class="sun">${C(120, 110, 56, 'url(#glowG)', none)}${C(120, 110, 30, '#ffd23f', o(2))}</g>
      <g class="moon">${C(385, 112, 62, 'url(#glowG)', 'opacity=".55"')}${P('M385,76 a36,36 0 1 0 30,56 a30,30 0 0 1 -30,-56 Z', '#f6f1d5', o(2))}${C(372, 108, 6, '#d9d2ac', none)}${C(384, 130, 4, '#d9d2ac', none)}</g>
      <g class="cloud drift">${P('M250,120 q4,-30 36,-24 q14,-26 44,-12 q28,-4 30,20 q26,2 22,20 l-130,2 q-18,-2 -2,-6 Z', '#fff', 'opacity=".92"')}</g>
      ${P('M0,300 Q90,230 200,286 Q330,220 520,290 L520,400 L0,400 Z', '#7fbb55', o(2))}
      ${P('M0,340 Q150,290 280,336 Q400,366 520,322 L520,400 L0,400 Z', '#5f9c41', o(2))}
      ${L('M32,338 v-52 M60,344 v-52 M88,346 v-52 M18,305 h88', '#e9dcc0', 7)}
      <g class="tree">${R(424, 226, 20, 130, '#7b4a2a', 8)}${L('M434,268 q-30,-10 -52,-42', '#7b4a2a', 10)}
        ${C(436, 208, 48, '#4f9444')}${C(396, 232, 32, '#5aa44a')}${C(472, 242, 34, '#468a3d')}${C(424, 196, 5, '#d84b3c', o(1.2))}${C(458, 224, 5, '#d84b3c', o(1.2))}${C(398, 228, 5, '#d84b3c', o(1.2))}</g>
      ${[[150, 350], [186, 366], [330, 368], [368, 352]].map(([x, y]) => `${L(`M${x},${y} v18`, '#3f7a33', 3)}${C(x, y, 7, '#ff8fb0', o(1.3))}${C(x, y, 2.5, '#ffe27a', none)}`).join('')}
    </g>
    ${L('M30,190 Q30,30 260,30 Q490,30 490,190 L490,380 L30,380 Z', INK, 3.5)}
    ${L('M260,32 V380 M32,196 H488', '#a56a36', 12)}${L('M260,32 V380 M32,196 H488', '#d79a5b', 6)}
    ${wood(0, 384, 520, 34, 8)}
    <g>${P('M2,30 q-2,200 14,340 q22,-10 44,0 q-30,-90 -6,-170 q-30,-40 -6,-150 Z', '#d9584f')}${L('M20,60 q-6,120 6,280 M36,70 q-14,60 -2,110', '#a9332f', 3, 'opacity=".7"')}${P('M518,30 q2,200 -14,340 q-22,-10 -44,0 q30,-90 6,-170 q30,-40 6,-150 Z', '#d9584f')}${L('M500,60 q6,120 -6,280 M484,70 q14,60 2,110', '#a9332f', 3, 'opacity=".7"')}
    ${R(-6, 16, 532, 14, 'url(#brassG)', 7)}${C(-6, 23, 11, 'url(#brassG)')}${C(526, 23, 11, 'url(#brassG)')}</g>` };

  // the bird feeder that hangs in the window (its own tap target)
  A.birds = { w: 170, h: 190, draw: () => `
    ${L('M85,0 V44', '#7a5a3a', 4)}
    <g class="feeder">${P('M38,66 L85,34 L132,66 Z', '#c9483c')}${L('M62,56 L85,42 L106,56', '#f08d7d', 3)}
      ${R(56, 66, 58, 66, 'url(#glassG)', 4, o(2))}${P('M58,92 q28,-12 54,0 L112,130 L58,130 Z', '#d8a54a', o(1.5))}
      ${[[68, 102], [80, 96], [96, 104], [86, 114], [70, 120], [102, 120]].map(([x, y]) => E(x, y, 4, 2.4, '#8a5a22', none)).join('')}
      ${R(40, 130, 90, 14, 'url(#woodG)', 6)}${L('M40,144 h-12 M130,144 h12', '#96592c', 5)}</g>
    <g class="bird bird1">${E(36, 120, 24, 19, '#9a6b45')}${E(42, 126, 15, 13, '#ee6a35', none)}${C(50, 104, 14, '#9a6b45')}${E(53, 108, 9, 8, '#ee6a35', none)}${C(54, 101, 3, INK, none)}${P('M62,103 L74,106 L62,110 Z', '#f2b43a', o(1.5))}${P('M14,116 L-6,106 L14,128 Z', '#7a5134', o(1.8))}${L('M32,138 v8 M44,138 v8', INK, 2)}</g>
    <g class="bird bird2">${E(134, 118, 21, 17, '#5b9bd8')}${E(128, 124, 13, 11, '#ffe16b', none)}${C(120, 104, 13, '#ffffff')}${P('M108,101 q12,-18 25,0 Z', '#3d72b8', o(1.8))}${L('M108,104 h24', '#2b3c66', 3)}${C(115, 104, 2.6, INK, none)}${P('M108,106 L97,110 L109,113 Z', '#5d5d66', o(1.5))}${P('M152,112 L174,102 L156,126 Z', '#3d72b8', o(1.8))}</g>` };

  A.shelf = { w: 420, h: 62, draw: (w = 420) => `
    ${P(`M40,20 q2,34 -2,40 q26,-6 34,-40 Z`, '#6b3f22')}${P(`M${w - 40},20 q-2,34 2,40 q-26,-6 -34,-40 Z`, '#6b3f22')}
    ${R(6, 24, w - 12, 12, '#1d0f05', 6, 'opacity=".25"')}${wood(0, 0, w, 26, 6)}${screw(16, 13)}${screw(w - 16, 13)}` };

  A.rice = { w: 130, h: 172, draw: () => `
    ${shadow(65, 168, 58, 7)}
    <g class="jar">${P('M18,44 Q4,60 8,92 L10,150 Q12,168 34,168 L96,168 Q118,168 120,150 L122,92 Q126,60 112,44 Z', 'url(#glassG)', o(2.5))}
    ${P('M14,92 Q40,80 66,92 T116,90 L114,150 Q112,162 96,162 L34,162 Q18,162 16,150 Z', '#fbf5df', o(1.5))}
    <g class="grains">${Array.from({ length: 46 }, (_, i) => E(24 + (i * 37) % 84, 96 + (i * 23) % 62, 4.6, 1.9, '#fffdf2', `stroke="#c9b98a" stroke-width="1" transform="rotate(${(i * 53) % 180} ${24 + (i * 37) % 84} ${96 + (i * 23) % 62})"`)).join('')}</g>
    ${R(22, 24, 86, 22, 'url(#glassG)', 6, o(2))}<g class="lid">${R(16, 6, 98, 24, '#c9483c', 8)}${L('M28,13 h60', '#f49a8a', 4)}</g>
    ${R(34, 110, 62, 30, '#fdf1d0', 6, o(1.8))}<text x="65" y="132" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="700" font-size="21" fill="#1f2442">rice</text>
    ${shine('M20,60 q-6,40 0,86')}</g>` };

  // a little dinosaur skeleton on a stand
  A.dino = { w: 260, h: 180, draw: () => `
    ${shadow(140, 176, 100, 7)}
    ${wood(46, 156, 190, 20, 6, 'url(#darkWoodG)')}${L('M118,156 V100 M168,156 V104', '#8b97a8', 4)}
    <g class="bones">
      ${L('M62,62 Q92,40 130,70 Q170,92 204,88 Q232,90 254,120', '#4a3423', 17)}${L('M62,62 Q92,40 130,70 Q170,92 204,88 Q232,90 254,120', '#f6ecd2', 12, 'stroke-dasharray="10 3"')}
      ${[[112, 62, 50], [128, 72, 56], [146, 82, 54], [164, 88, 44]].map(([x, y, h]) => L(`M${x},${y} q-20,${h * .5} 4,${h}`, '#4a3423', 8) + L(`M${x},${y} q-20,${h * .5} 4,${h}`, '#f6ecd2', 4.5)).join('')}
      ${[['M186,92 q16,26 -6,40 l4,26 h-18'], ['M140,110 q-10,18 4,30 l-6,16 h-18']].map(([d]) => L(d, '#4a3423', 13) + L(d, '#f6ecd2', 8)).join('')}
      ${L('M118,92 l-18,16 l-12,-2', '#4a3423', 8)}${L('M118,92 l-18,16 l-12,-2', '#f6ecd2', 4.5)}
      <g class="skull">${P('M76,42 Q72,16 42,18 L12,30 Q2,36 6,46 L44,50 Q50,66 70,66 Q82,58 76,42 Z', '#f6ecd2')}${C(52, 34, 8, '#4a3423', none)}${C(54, 32, 2.5, '#fff', none)}${C(20, 36, 2.5, '#4a3423', none)}
      <g class="jaw">${P('M12,54 L46,58 Q56,70 66,68 Q52,84 36,72 L14,64 Z', '#efe2c0', o(2))}</g>${L('M14,47 l4,7 l4,-7 l4,7 l4,-6 l4,7 l4,-6 l4,6', '#4a3423', 1.6)}</g></g>` };

  A.flasks = { w: 260, h: 170, draw: () => `
    ${shadow(130, 166, 122, 7)}
    <g class="flask f1">${P('M40,24 h30 v46 L104,140 Q112,164 88,164 L22,164 Q-2,164 6,140 L40,70 Z', 'url(#glassG)')}${P('M27,100 q28,-12 56,0 L100,140 Q106,158 88,158 L22,158 Q4,158 11,140 Z', '#4fd1a5', o(1.5))}${R(34, 14, 42, 14, '#d9a066', 4)}${shine('M28,110 L14,144')}
      <g class="bubbles">${C(38, 130, 5, '#d9fff0', none)}${C(60, 142, 7, '#d9fff0', none)}${C(72, 122, 4, '#d9fff0', none)}${C(52, 112, 3, '#d9fff0', none)}</g></g>
    <g class="flask f2">${R(122, 40, 34, 50, 'url(#glassG)', 3)}${C(139, 122, 42, 'url(#glassG)')}${P('M99,120 q40,-14 80,0 a40,40 0 0 1 -80,0 Z', '#c07ae8', o(1.5))}${R(116, 30, 46, 12, 'url(#brassG)', 4)}${shine('M110,108 q-6,20 6,36')}
      <g class="bubbles">${C(126, 134, 5, '#f2dcff', none)}${C(148, 142, 7, '#f2dcff', none)}${C(160, 128, 4, '#f2dcff', none)}</g></g>
    <g class="flask f3">${P('M196,50 h50 v94 q0,20 -25,20 q-25,0 -25,-20 Z', 'url(#glassG)')}${P('M200,104 q21,-8 42,0 v40 q0,16 -21,16 q-21,0 -21,-16 Z', '#ffa94d', o(1.5))}${L('M190,50 h62', INK, 5)}${[68, 86, 104, 122].map(y => L(`M232,${y} h12`, INK, 2)).join('')}${shine('M204,62 v80')}
      <g class="bubbles">${C(214, 140, 5, '#ffe8c8', none)}${C(230, 126, 4, '#ffe8c8', none)}${C(220, 112, 3, '#ffe8c8', none)}</g></g>
    <g class="puffs">${C(55, 4, 14, '#d9fff0', 'opacity=".9"')}${C(139, 16, 16, '#f2dcff', 'opacity=".9"')}${C(221, 30, 12, '#ffe8c8', 'opacity=".9"')}</g>` };

  A.firefly = { w: 120, h: 170, draw: () => `
    ${shadow(60, 166, 52, 6)}
    ${P('M16,40 Q4,52 8,76 L10,146 Q12,166 32,166 L88,166 Q108,166 110,146 L112,76 Q116,52 104,40 Z', '#20384a', 'opacity=".55"')}
    ${P('M20,148 q22,-30 42,-6 q20,-16 36,4 L96,160 L26,160 Z', '#4d7c3a', o(1.5))}${L('M34,150 q-4,-40 18,-62', '#6f9c4a', 3)}${E(56, 88, 13, 6, '#7fb055', o(1.3))}
    <g class="flies">${[[40, 70], [78, 90], [58, 118], [84, 58], [34, 108]].map(([x, y], i) => `<g class="fly" style="animation-delay:${-i * .7}s">${C(x, y, 14, 'url(#glowG)', none)}${C(x, y, 4, '#fff7a0', none)}</g>`).join('')}</g>
    ${P('M16,40 Q4,52 8,76 L10,146 Q12,166 32,166 L88,166 Q108,166 110,146 L112,76 Q116,52 104,40 Z', 'url(#glassG)')}
    ${R(20, 14, 80, 30, 'url(#steelG)', 7)}${[34, 50, 66, 82].map(x => C(x, 24, 3, INK, none)).join('')}${shine('M20,66 q-4,40 0,76')}` };

  // the ten painted outlines: what has been found out hangs here
  const ICONS = {
    locks: 'M-6,-18 a10,10 0 1 1 -.1,0 M-6,0 V20 M-6,10 h9 M-6,18 h7',
    rice: 'M-18,-2 h36 q-2,18 -18,20 q-16,-2 -18,-20 Z M-14,-2 q4,-14 14,-14 t14,14',
    moon: 'M4,-19 a19,19 0 1 0 14,30 a15,15 0 0 1 -14,-30 Z',
    birds: 'M-18,2 q4,-18 20,-14 q4,-8 12,-2 l8,3 l-7,4 q0,20 -20,19 q-10,0 -13,-10 Z',
    football: 'M0,-19 a19,19 0 1 0 .1,0 M0,-7 l8,6 -3,9 h-10 l-3,-9 Z',
    bones: 'M-12,-6 a6,6 0 1 1 4,-9 L12,6 a6,6 0 1 1 -4,9 Z',
    lorry: 'M-20,8 v-16 h8 l4,-6 h28 v22 Z M-10,8 a4,4 0 1 0 .1,0 M12,8 a4,4 0 1 0 .1,0',
    bridges: 'M-20,-6 h40 M-20,14 v-20 M20,14 v-20 M-20,14 q20,-32 40,0',
    puddles: 'M0,-19 q16,22 12,30 q-4,10 -12,9 q-12,0 -12,-10 q1,-10 12,-29 Z',
    cartoons: 'M-16,-18 h30 v36 h-30 Z M-11,-18 v36 M-2,6 a6,6 0 1 0 .1,0',
  };
  A.board = { w: 280, h: 340, draw: () => {
    const done = window.Den.state.found || {};
    let s = `${shadow(146, 334, 130, 8)}${R(0, 14, 280, 320, 'url(#woodG)', 16, o(3))}${R(14, 28, 252, 292, '#ffc72c', 8, o(2))}
      ${screw(9, 23)}${screw(271, 23)}${screw(9, 325)}${screw(271, 325)}`;
    for (let y = 46; y < 310; y += 26) for (let x = 30; x < 260; x += 26) s += C(x, y, 2.2, '#d99a00', none);
    window.Den.topics.forEach((t, i) => {
      const x = i === 9 ? 140 : 62 + (i % 3) * 78, y = 68 + Math.floor(i / 3) * 72;
      const d = ICONS[t.id] || 'M-10,-10 q10,-12 20,0 q0,8 -10,12 v6 M0,18 v1';
      s += `<g transform="translate(${x} ${y})">${C(0, -28, 4.5, '#e23a2e', o(1.3))}${done[t.id]
        ? C(0, 2, 30, 'url(#glowG)', none) + `<g class="hung">${L(d, INK, 10)}${L(d, t.id === 'locks' ? '#fff3c0' : '#fff', 4.5)}</g>`
        : L(d, '#d99a00', 7)}</g>`;
    });
    return s;
  } };

  A.clock = { w: 130, h: 260, draw: () => `
    ${P('M14,60 Q14,6 65,6 Q116,6 116,60 L116,200 Q65,224 14,200 Z', 'url(#darkWoodG)', o(3))}${C(65, 6, 9, 'url(#brassG)')}
    ${C(65, 66, 46, 'url(#brassG)')}${C(65, 66, 38, '#fdf6e0', o(2))}
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return C(65 + 31 * Math.sin(a), 66 - 31 * Math.cos(a), i % 3 ? 1.4 : 3, INK, none); }).join('')}
    <g class="hand hour" style="transform-origin:65px 66px">${L('M65,66 L48,52', INK, 6)}</g><g class="hand minute" style="transform-origin:65px 66px">${L('M65,66 L76,36', INK, 4)}</g>${C(65, 66, 5, '#c9483c', o(1.5))}
    ${R(36, 122, 58, 76, '#2b1a10', 26, o(2))}
    <g class="pendulum" style="transform-origin:65px 124px">${L('M65,124 V172', '#eab62f', 4)}${C(65, 176, 15, 'url(#brassG)', o(2))}${shine('M57,170 q4,-7 11,-6', 3)}</g>
    <g class="cuckoo">${C(65, 122, 17, '#f2c14e')}${C(60, 118, 3, INK, none)}${C(72, 118, 3, INK, none)}${P('M60,126 L65,136 L71,126 Z', '#ee6a35', o(1.5))}${L('M62,106 q2,-9 8,-6', '#c9483c', 4)}</g>` };

  const gear = (cx, cy, r, n, fill) => {
    let d = '';
    for (let i = 0; i < n * 4; i++) {
      const a = i * Math.PI / (n * 2), q = (i % 4 < 2) ? r : r * .8;
      d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1);
    }
    return `<g class="gear" style="transform-origin:${cx}px ${cy}px">${P(d + 'Z', fill)}${C(cx, cy, r * .5, 'none', `stroke="${INK}" stroke-width="1.5" opacity=".6"`)}${[0, 1, 2, 3].map(i => C(cx + r * .34 * Math.cos(i * 1.57), cy + r * .34 * Math.sin(i * 1.57), r * .1, '#6b3f22', o(1.3))).join('')}${C(cx, cy, r * .14, 'url(#steelG)')}</g>`;
  };
  A.gears = { w: 200, h: 170, draw: () => `${R(4, 8, 192, 154, 'url(#darkWoodG)', 14)}${grain(4, 8, 192, 154, 5, '#3f2210')}
    ${gear(62, 72, 52, 11, 'url(#brassG)')}${gear(139, 62, 36, 8, 'url(#steelG)')}${gear(124, 123, 33, 7, '#d9704f')}
    ${screw(15, 19)}${screw(185, 19)}${screw(15, 151)}${screw(185, 151)}` };

  A.keyrack = { w: 260, h: 170, draw: () => {
    const mine = window.Den.state.myKey;
    return `${wood(0, 8, 260, 34, 10)}
    ${[36, 100, 164, 224].map(x => L(`M${x},28 q0,20 10,14`, '#5f6b7d', 5)).join('')}
    <g class="swing" style="transform-origin:40px 40px">${L('M40,42 v16', '#8b97a8', 3)}${key(40, 74, 1, 'url(#steelG)', 90)}</g>
    <g class="swing s2" style="transform-origin:104px 40px">${L('M104,42 v22', '#8b97a8', 3)}
      ${L('M86,96 v-14 a18,18 0 0 1 36,0 v14', INK, 12)}${L('M86,96 v-14 a18,18 0 0 1 36,0 v14', '#c7d0dd', 7)}${R(74, 94, 60, 52, '#e2574c', 12)}${C(104, 114, 7, INK, none)}${R(101, 116, 6, 16, INK, 2, none)}${shine('M82,104 v30', 4)}</g>
    <g class="swing s3" style="transform-origin:168px 40px">${L('M168,42 v12', '#8b97a8', 3)}${key(168, 70, 1.15, 'url(#brassG)', 90)}</g>
    <g class="swing s2" style="transform-origin:228px 40px">${L('M228,42 v14', '#8b97a8', 3)}${mine ? key(228, 72, 1.15, mine.colour, 90) + star(248, 62, 9) : L('M228,58 a12,12 0 1 0 .1,0 M228,82 v46 h9 M228,116 h7', '#1d0f05', 4, 'opacity=".3" stroke-dasharray="5 6"')}</g>`;
  } };

  // the treasure chest
  A.chest = { w: 280, h: 230, draw: () => {
    const open = window.Den.state.chest;
    return `${shadow(140, 222, 136, 10)}
    ${open ? `${C(140, 92, 120, 'url(#glowG)', none)}${P('M34,100 Q30,22 140,18 Q250,22 246,100 L232,100 Q226,42 140,40 Q54,42 48,100 Z', 'url(#woodG)', o(3))}
      ${E(100, 104, 30, 13, 'url(#brassG)')}${E(150, 98, 38, 16, 'url(#brassG)')}${E(188, 106, 28, 12, 'url(#brassG)')}${C(124, 92, 10, '#e2574c')}${C(176, 90, 8, '#4fd1a5')}${star(212, 82, 11)}` : ''}
    <g class="chestbody">
    ${open ? '' : `<g class="lid">${P('M24,104 Q24,34 140,34 Q256,34 256,104 Z', 'url(#woodG)', o(3))}${L('M40,86 Q140,62 240,86 M60,62 Q140,44 220,62', '#7a4a26', 2.5)}${P('M58,104 Q58,52 78,42 L96,38 Q80,56 80,104 Z', 'url(#brassG)', o(2))}${P('M222,104 Q222,52 202,42 L184,38 Q200,56 200,104 Z', 'url(#brassG)', o(2))}</g>`}
    ${R(20, 102, 240, 112, 'url(#woodG)', 10, o(3))}${L('M26,138 H254 M26,176 H254', '#6b3f22', 2.5)}${grain(20, 102, 240, 112, 5)}
    ${R(52, 102, 30, 112, 'url(#brassG)', 3)}${R(198, 102, 30, 112, 'url(#brassG)', 3)}${[115, 158, 200].map(y => screw(67, y) + screw(213, y)).join('')}
    ${P('M112,100 h56 v40 q-4,22 -28,28 q-24,-6 -28,-28 Z', 'url(#brassG)', o(2.5))}${C(140, 126, 9, INK, none)}${P('M135,130 h10 l4,22 h-18 Z', INK, none)}
    </g>
    <g class="sparks">${star(42, 46, 12)}${star(240, 36, 15)}${star(140, 8, 10)}</g>`;
  } };

  A.zoetrope = { w: 180, h: 170, draw: () => `
    ${shadow(90, 166, 66, 7)}${E(90, 154, 44, 11, 'url(#darkWoodG)')}${R(82, 112, 16, 42, 'url(#steelG)', 3)}
    ${E(90, 40, 80, 17, '#4a2b1a')}
    <clipPath id="zoeClip"><path d="M10,40 q80,34 160,0 v62 q-80,34 -160,0 Z"/></clipPath>
    ${P('M10,40 q80,34 160,0 v62 q-80,34 -160,0 Z', '#c9483c')}
    <g clip-path="url(#zoeClip)"><g class="strip">${Array.from({ length: 16 }, (_, i) => {
      const x = -160 + i * 32, f = i % 4, legs = ['M0,8 l-8,14 M0,8 l8,14', 'M0,8 l-3,15 M0,8 l5,14', 'M0,8 l0,15 M0,8 l1,15', 'M0,8 l5,14 M0,8 l-6,13'][f];
      return `<g transform="translate(${x + 16} ${72 - (f % 2) * 4})">${R(-13, -24, 26, 52, '#fdf1d0', 4, o(1.3))}${C(0, -12, 7, INK, none)}${L('M0,-5 v13 M-8,' + (f < 2 ? 6 : -4) + ' L0,0 L8,' + (f < 2 ? -4 : 6), INK, 3)}${L(legs, INK, 3)}</g>`;
    }).join('')}</g></g>
    ${L('M10,40 q80,34 160,0 M10,102 q80,34 160,0 M10,40 v62 M170,40 v62', INK, 3)}${L('M16,108 q74,28 148,0', '#f6c453', 4)}` };

  A.bridge = { w: 280, h: 130, draw: () => `
    ${shadow(140, 126, 138, 6)}
    ${P('M6,56 h268 v18 H6 Z', 'url(#steelG)')}${P('M22,124 V74 h236 v50 h-22 q-8,-40 -48,-40 t-48,40 q-8,-40 -48,-40 t-48,40 Z', '#e59a62')}
    ${[[34, 92], [128, 90], [140, 106], [222, 92], [234, 110], [30, 110], [110, 80], [200, 80], [58, 80]].map(([x, y]) => R(x, y, 18, 8, '#c4723f', 2, o(1.2))).join('')}
    ${L('M14,56 V36 M62,56 V36 M110,56 V36 M170,56 V36 M218,56 V36 M266,56 V36 M10,36 H270', '#c9483c', 4)}
    <g class="car">${P('M14,50 v-14 q0,-5 6,-5 l8,-14 h24 l10,14 q8,1 8,9 v10 Z', '#4a90e2')}${P('M30,29 l5,-8 h7 v8 Z M46,29 v-8 h5 l5,8 Z', '#dff3ff', o(1.3))}${C(27, 51, 8, INK, none)}${C(27, 51, 3, '#c7d0dd', none)}${C(58, 51, 8, INK, none)}${C(58, 51, 3, '#c7d0dd', none)}</g>` };

  A.globe = { w: 170, h: 230, draw: () => `
    ${shadow(85, 226, 66, 7)}${E(85, 216, 50, 12, 'url(#darkWoodG)')}${L('M85,216 V188', '#eab62f', 10)}
    ${L('M122,16 A90,90 0 0 1 85,188', INK, 12)}${L('M122,16 A90,90 0 0 1 85,188', '#eab62f', 7)}
    <clipPath id="globeClip"><circle cx="80" cy="98" r="72"/></clipPath>
    ${C(80, 98, 72, '#4fa3dd', o(3))}
    <g clip-path="url(#globeClip)"><g class="lands">${[0, 200].map(dx => `<g transform="translate(${dx - 100} 0)">
      ${P('M112,52 q20,-14 36,-4 q4,14 -10,20 q10,10 -2,18 q-6,18 -14,22 q-12,-6 -8,-22 q-14,-8 -2,-34 Z M172,44 q22,-10 40,4 q18,2 16,18 q-16,4 -22,16 q-6,30 -20,36 q-12,-14 -10,-30 q-14,-16 -4,-44 Z M240,120 q18,-8 28,6 q-4,18 -22,14 Z M140,142 q12,-4 14,8 q-8,14 -16,6 Z', '#7fc466', o(1.8))}</g>`).join('')}</g>
      ${C(112, 130, 80, '#0d2f57', 'opacity=".18"')}</g>
    ${C(80, 98, 72, 'none', o(3))}${shine('M38,62 q14,-24 42,-28', 8, .45)}${C(122, 16, 7, 'url(#brassG)')}${C(85, 188, 7, 'url(#brassG)')}` };

  A.magnifier = { w: 190, h: 190, draw: () => `
    <g>${L('M122,122 L170,170', INK, 30)}${L('M122,122 L170,170', '#8a4b2a', 23)}${L('M128,122 L170,164', '#c47c4a', 5)}
    ${L('M112,112 L128,128', 'url(#brassG)', 22)}
    ${C(70, 70, 62, '#cdefff', 'fill-opacity=".14" stroke="none"')}
    ${C(70, 70, 64, 'none', `stroke="${INK}" stroke-width="17"`)}${C(70, 70, 64, 'none', 'stroke="#eab62f" stroke-width="11"')}
    ${shine('M32,48 q12,-20 34,-24', 8, .6)}</g>` };

  A.lamp = { w: 130, h: 170, draw: () => `
    <g class="lampglow">${C(65, 60, 110, 'url(#glowG)', none)}</g>
    ${shadow(65, 166, 48, 6)}${E(65, 158, 40, 10, 'url(#brassG)')}${L('M65,156 q-20,-34 0,-60 V70', '#eab62f', 9)}
    ${P('M28,18 h74 l24,62 H4 Z', '#f08a5d', o(2.5))}${L('M40,28 l-18,44 M65,26 v48 M90,28 l18,44', '#ffd0b5', 3, 'opacity=".8"')}${E(65, 80, 61, 9, '#fff3a8', o(2))}${C(65, 14, 6, 'url(#brassG)')}
    ${L('M96,84 v34', INK, 2)}${C(96, 122, 6, '#c9483c', o(1.5))}` };

  A.plant = { w: 120, h: 160, draw: () => `
    ${shadow(60, 156, 44, 6)}
    <g class="leaves" style="transform-origin:60px 104px">${L('M60,104 q-6,-50 -34,-70 M60,104 q4,-56 6,-86 M60,104 q14,-40 40,-56', '#3f7a33', 5)}
    ${E(24, 34, 20, 11, '#5aa44a', o(1.8) + ' transform="rotate(35 24 34)"')}${E(68, 18, 12, 22, '#6cb356', o(1.8))}${E(100, 48, 20, 11, '#4f9444', o(1.8) + ' transform="rotate(-32 100 48)"')}${E(34, 74, 18, 9, '#4f9444', o(1.8) + ' transform="rotate(20 34 74)"')}${E(88, 82, 17, 9, '#6cb356', o(1.8) + ' transform="rotate(-20 88 82)"')}
    <g class="bloom" style="transform-origin:68px 18px">${[0, 72, 144, 216, 288].map(a => E(68, 6, 8, 13, '#ff8fb0', o(1.5) + ` transform="rotate(${a} 68 20)"`)).join('')}${C(68, 20, 8, '#ffd23f', o(1.5))}</g></g>
    ${P('M28,108 h64 l-8,48 h-48 Z', '#c9703f')}${R(22, 100, 76, 16, '#dd8a55', 5)}${L('M40,126 q20,8 40,0', '#f0b285', 3)}` };

  A.bench = { w: 700, h: 280, draw: (w = 700, h = 280) => `
    ${R(20, 40, w - 40, 30, '#000', 4, 'opacity=".2"')}
    ${[34, w - 70].map(x => wood(x, 40, 36, h - 40, 5, 'url(#darkWoodG)')).join('')}
    ${wood(40, 68, w - 80, 34, 4, 'url(#darkWoodG)')}
    ${[w * .3, w * .7].map(x => R(x - 40, 75, 80, 20, '#a56a36', 4, o(1.8)) + C(x, 85, 5, 'url(#brassG)', o(1.3))).join('')}
    ${wood(0, 4, w, 42, 9)}${L(`M10,11 H${w - 10}`, '#f3c58c', 3, 'opacity=".7"')}${[14, w - 14].map(x => screw(x, 30)).join('')}` };

  // a small mysterious door with light coming from underneath
  A.door = { w: 120, h: 132, draw: () => {
    const open = window.Den.state.door;
    return `${P('M4,130 V56 Q4,2 60,2 Q116,2 116,56 V130 Z', '#9aa3ad', o(3))}
    ${L('M8,62 h14 M98,62 h14 M8,96 h14 M98,96 h14 M28,14 l8,12 M92,14 l-8,12 M60,4 v12', INK, 1.8, 'opacity=".5"')}
    ${P('M18,128 V58 Q18,16 60,16 Q102,16 102,58 V128 Z', '#2a1630', o(2))}
    ${open ? `${C(60, 90, 62, 'url(#glowG)', none)}
      <g class="dragon">${E(62, 104, 30, 22, '#7fd07a')}${E(62, 112, 17, 13, '#ffe9a8', none)}${P('M84,104 q26,2 16,-20 q-2,14 -16,10 Z', '#7fd07a', o(2))}${P('M38,92 q-22,-8 -16,-28 q6,14 20,10 Z M86,92 q22,-8 16,-28 q-6,14 -20,10 Z', '#f29ac0', o(2))}
      ${P('M42,56 l-4,-17 l15,11 Z M78,56 l5,-17 l-16,11 Z', '#ffd23f', o(2))}${C(60, 72, 27, '#8fdd88')}${C(49, 68, 8, '#fff', o(1.5))}${C(71, 68, 8, '#fff', o(1.5))}${C(50, 69, 4.5, INK, none)}${C(70, 69, 4.5, INK, none)}${C(52, 67, 1.5, '#fff', none)}${C(72, 67, 1.5, '#fff', none)}
      ${L('M50,86 q10,8 20,0', INK, 2.5)}${C(55, 80, 1.6, INK, none)}${C(65, 80, 1.6, INK, none)}${E(40, 82, 5, 3, '#ff8fa0', none)}${E(80, 82, 5, 3, '#ff8fa0', none)}</g>
      ${P('M18,128 V58 L-10,44 V136 Z', 'url(#darkWoodG)', o(2.5))}${C(-2, 92, 5, 'url(#brassG)', o(1.5))}`
      : `<g class="doorleaf">${P('M18,128 V58 Q18,16 60,16 Q102,16 102,58 V128 Z', 'url(#darkWoodG)', o(2.5))}${L('M39,22 V127 M60,17 V127 M81,22 V127', '#4a2b1a', 2)}
        ${L('M20,56 h44 M20,108 h44', '#5f6b7d', 7)}${C(26, 56, 3, INK, none)}${C(26, 108, 3, INK, none)}
        ${C(82, 82, 13, 'url(#brassG)')}${C(82, 79, 4, INK, none)}${P('M80,80 h4 l3,11 h-10 Z', INK, none)}</g>
      <g class="underglow">${E(60, 130, 52, 9, 'url(#glowG)', none)}</g>`}`;
  } };

  A.football = { w: 120, h: 128, draw: () => `
    ${shadow(60, 122, 46, 7)}
    <g class="ball">${C(60, 64, 56, '#fdfdfd', o(3))}${P('M60,42 L81,57 L73,82 H47 L39,57 Z', '#2a2f45', o(2))}
    ${L('M60,42 V10 M81,57 L112,47 M73,82 L92,108 M47,82 L28,108 M39,57 L8,47', INK, 2.5)}
    ${P('M46,10 q14,-4 28,0 l-6,12 h-16 Z M110,40 q8,12 6,28 l-12,-8 -2,-14 Z M96,106 q-10,10 -24,13 l2,-14 12,-8 Z M24,106 q10,10 24,13 l-2,-14 -12,-8 Z M10,40 q-8,12 -6,28 l12,-8 2,-14 Z', '#2a2f45', o(1.5))}
    ${C(70, 74, 48, '#1b2450', 'opacity=".08"')}${shine('M24,44 q10,-20 30,-26', 6, .8)}</g>` };

  A.lorry = { w: 260, h: 150, draw: () => `
    ${shadow(130, 144, 122, 8)}
    <g class="truck">
      <g class="binarm">${L('M226,104 L244,104', '#5f6b7d', 7)}<g class="bin">${P('M232,72 h30 l-4,44 h-22 Z', '#3e8f5a', o(2))}${R(228, 66, 38, 9, '#2c6e43', 4, o(2))}</g></g>
      ${P('M84,30 H206 q22,4 22,30 v60 H84 Z', '#3fae6b', o(3))}${L('M106,40 v70 M132,40 v70 M158,40 v70 M184,40 v70', '#2c8450', 4)}${C(155, 75, 20, '#fdfdfd', o(2))}${L('M147,80 l8,-15 8,15 Z', '#2c8450', 3.5)}
      ${P('M10,118 V80 l18,-38 q3,-5 10,-5 h40 v81 Z', '#f4b23c', o(3))}${P('M24,78 l12,-28 h32 v28 Z', '#cdeeff', o(2))}${C(52, 70, 9, '#f2c89d', o(1.5))}${P('M42,62 q10,-10 20,0 Z', '#e2574c', o(1.3))}
      ${R(6, 112, 222, 14, '#4a5468', 5, o(2))}${R(10, 90, 10, 12, '#fff3a8', 3, o(1.5))}${C(48, 22, 7, '#ffd23f', o(1.5))}${R(44, 26, 8, 10, '#4a5468', 1, o(1.2))}
      ${[46, 140, 190].map(x => `<g class="wheel" style="transform-origin:${x}px 124px">${C(x, 124, 20, '#2a2f45', o(2))}${C(x, 124, 9, 'url(#steelG)', o(1.5))}${L(`M${x - 6},124 h12 M${x},118 v12`, INK, 1.5)}</g>`).join('')}
    </g>` };

  A.puddle = { w: 280, h: 160, draw: () => `
    <g class="pool">${P('M26,132 q-22,-18 22,-24 q18,-22 60,-10 q40,-14 66,4 q52,0 44,22 q8,24 -52,20 q-40,20 -82,4 q-62,10 -58,-16 Z', '#7cc7f0', o(2.5))}
    ${L('M54,124 q24,-10 52,-6 M140,140 q26,4 44,-6', '#e6f7ff', 4)}
    <g class="ripples">${E(110, 126, 30, 9, 'none', 'stroke="#fff" stroke-width="3"')}${E(110, 126, 54, 17, 'none', 'stroke="#fff" stroke-width="2"')}</g></g>
    <g class="can" style="transform-origin:218px 80px">${L('M236,42 q34,6 14,50', INK, 13)}${L('M236,42 q34,6 14,50', '#e2574c', 8)}${P('M184,46 h58 l-6,70 h-46 Z', '#e2574c', o(2.5))}${P('M188,70 L140,46 L134,58 L186,96 Z', '#e2574c', o(2.5))}${E(137, 52, 8, 13, '#b93a32', o(2) + ' transform="rotate(28 137 52)"')}${E(213, 46, 29, 8, '#f58075', o(2))}${shine('M196,62 v40', 4)}</g>
    <g class="drops">${[[128, 66], [118, 80], [132, 92], [112, 96], [124, 108]].map(([x, y], i) => `<path class="drop" style="animation-delay:${i * .11}s" d="M${x},${y} q7,10 0,13 q-7,-3 0,-13 Z" fill="#7cc7f0" ${o(1.3)}/>`).join('')}</g>` };

  A.telescope = { w: 250, h: 450, draw: () => `
    ${shadow(125, 442, 104, 9)}
    ${L('M128,188 L46,440 M128,188 L210,440 M128,188 L136,420', INK, 17)}${L('M128,188 L46,440 M128,188 L210,440 M128,188 L136,420', '#a56a36', 11)}${L('M76,350 L134,330 L180,348', '#eab62f', 5)}
    <g class="tube" style="transform-origin:128px 180px">
      <g transform="rotate(-38 128 170)">${R(30, 144, 82, 56, 'url(#steelG)', 6, 'stroke="none"')}${R(28, 140, 92, 62, '#3b4f8f', 8)}${R(112, 147, 92, 48, '#4a63ad', 6)}${R(196, 155, 34, 32, '#3b4f8f', 4)}${R(228, 158, 16, 26, '#2a2f45', 4)}
      ${[36, 108, 196].map(x => R(x, 138, 11, x === 196 ? 40 : 66, 'url(#brassG)', 3)).join('')}${E(28, 171, 9, 31, '#bfe9ff', o(2))}${shine('M54,150 h50 M126,155 h56', 4)}</g>
      ${star(82, 190, 8, '#ffe27a', none)}</g>
    ${C(128, 188, 17, 'url(#brassG)')}${C(128, 188, 6, '#6b3f22', o(1.5))}
    <g class="peek">${C(70, 70, 46, '#1b2460', o(3))}${P('M70,42 a28,28 0 1 0 22,44 a23,23 0 0 1 -22,-44 Z', '#f6f1d5', o(1.5))}${star(96, 50, 7, '#fff6c4', none)}${star(46, 92, 5, '#fff6c4', none)}</g>` };

  A.drawers = { w: 290, h: 330, draw: () => {
    const finds = [
      `${E(0, 4, 26, 17, '#b9b3b8')}${C(-14, -12, 11, '#b9b3b8')}${C(14, -12, 11, '#b9b3b8')}${C(-14, -12, 5, '#ffb6c4', none)}${C(14, -12, 5, '#ffb6c4', none)}${C(-8, 0, 3, INK, none)}${C(8, 0, 3, INK, none)}${C(0, 9, 4, '#ff8fa0', o(1.3))}`,
      `${C(0, -2, 22, '#d9704f')}${L('M-16,-14 q18,6 30,26 M-21,-2 q18,2 26,22 M-4,-23 q18,8 24,26', '#f6b49a', 3)}${L('M20,8 q18,10 6,22', '#d9704f', 4)}`,
      `${P('M-28,6 q14,-34 28,-8 q14,-26 28,8 q-16,-10 -28,6 q-12,-16 -28,-6 Z', '#f29ac0')}${L('M0,-2 v18 M-2,-6 q-4,-10 -10,-12 M2,-6 q4,-10 10,-12', INK, 2.5)}`,
      `${R(-30, -20, 60, 40, '#f3e2b3', 4, o(2))}${L('M-20,8 q12,-24 22,-6 t18,-10', '#c9483c', 3, 'stroke-dasharray="5 5"')}${L('M14,-12 l10,8 M24,-12 l-10,8', INK, 3)}`,
      `${L('M-18,12 l36,-6 -36,-6 36,-6 -36,-6 34,-4', INK, 7)}${L('M-18,12 l36,-6 -36,-6 36,-6 -36,-6 34,-4', '#c7d0dd', 3.5)}`,
      `${P('M-22,-8 l10,-14 h24 l10,14 -22,30 Z', '#6fe3e8')}${L('M-22,-8 h44 M-12,-22 l12,44 12,-44', '#fff', 2)}${star(20, -20, 8)}`,
    ];
    let s = `${shadow(145, 326, 140, 8)}${R(0, 0, 290, 316, 'url(#darkWoodG)', 10, o(3))}${wood(-6, -4, 302, 24, 8)}${R(14, 318, 26, 12, '#4a2b1a', 3)}${R(250, 318, 26, 12, '#4a2b1a', 3)}`;
    for (let i = 0; i < 6; i++) {
      const x = 14 + (i % 2) * 134, y = 34 + Math.floor(i / 2) * 92;
      s += `<g class="drawer" data-d="${i}">${R(x, y, 128, 82, '#2b1608', 6, o(2))}
        <g class="find"><g transform="translate(${x + 64} ${y + 14})">${finds[i]}</g></g>
        <g class="front">${R(x, y, 128, 82, 'url(#woodG)', 6, o(2.5))}${grain(x, y, 128, 82, 3)}${R(x + 40, y + 16, 48, 18, '#fdf1d0', 3, o(1.5))}${L(`M${x + 48},${y + 25} h${20 + (i * 7) % 14}`, INK, 2, 'opacity=".6"')}${C(x + 64, y + 56, 11, 'url(#brassG)', o(2))}</g></g>`;
    }
    return s;
  } };

  A.rug = { w: 700, h: 150, draw: () => `
    ${E(350, 75, 345, 70, '#a9332f', o(3))}${E(350, 75, 300, 55, '#e7b04a', o(2))}${E(350, 75, 262, 44, '#2f6b8c', o(2))}
    ${L('M120,75 l20,-14 20,14 -20,14 Z M540,75 l20,-14 20,14 -20,14 Z M330,75 l20,-14 20,14 -20,14 Z', '#f3e2b3', 4)}
    ${Array.from({ length: 18 }, (_, i) => L(`M${8 + i},${52 + i * 2.6} l-14,${i - 9}`, '#f3e2b3', 3) + L(`M${692 - i},${52 + i * 2.6} l14,${i - 9}`, '#f3e2b3', 3)).join('')}` };

  A.bunting = { w: 600, h: 70, draw: (w = 600) => {
    const cols = ['#e2574c', '#ffc72c', '#4a90e2', '#7fc466', '#f29ac0'];
    let s = L(`M0,6 Q${w / 2},60 ${w},6`, '#caa66a', 3);
    for (let i = 1; i < 12; i++) {
      const t = i / 12, x = w * t, y = 6 + 2 * t * (1 - t) * 54;
      s += P(`M${x - 17},${y} L${x + 17},${y + 1} L${x},${y + 34} Z`, cols[i % 5], o(1.8));
    }
    return s;
  } };

  // ---------- things won by finding out
  A.bowl = { w: 150, h: 120, draw: () => `
    ${shadow(75, 116, 58, 6)}<g class="steam">${[50, 78, 104].map((x, i) => L(`M${x},46 q-12,-14 0,-24 t0,-22`, '#fff', 5, `opacity="${.7 - i * .12}"`)).join('')}</g>
    ${P('M20,66 q55,-44 110,0 Z', '#fffdf2')}${P('M8,66 H142 Q136,108 100,112 L50,112 Q14,108 8,66 Z', '#4a90e2')}${L('M28,84 q47,14 94,0', '#dff0ff', 5)}
    ${L('M96,56 L140,12 M108,60 L148,24', '#a56a36', 6)}` };
  A.rocket = { w: 110, h: 190, draw: () => `
    ${shadow(55, 186, 42, 6)}<g class="ship">
    <g class="fire">${P('M38,154 q17,54 34,0 Z', '#ffb03a', o(1.8))}${P('M46,154 q9,30 18,0 Z', '#ffe27a', none)}</g>
    ${P('M26,108 L4,166 L32,154 Z M84,108 L106,166 L78,154 Z', '#c9483c')}${P('M55,6 C92,44 94,112 76,156 H34 C16,112 18,44 55,6 Z', 'url(#steelG)')}${P('M55,6 C68,20 76,32 80,46 H30 C34,32 42,20 55,6 Z', '#e2574c')}
    ${C(55, 82, 18, '#4a63ad')}${C(55, 82, 11, '#bfe9ff', o(1.5))}${L('M36,70 q-4,36 4,66', '#fff', 5, 'opacity=".7"')}</g>` };
  A.nest = { w: 120, h: 110, draw: () => `
    <g class="robin">${E(58, 58, 34, 26, '#9a6b45')}${E(68, 66, 21, 18, '#ee6a35', none)}${C(76, 36, 20, '#9a6b45')}${E(80, 44, 14, 12, '#ee6a35', none)}${C(82, 32, 4, INK, none)}${C(83, 31, 1.4, '#fff', none)}${P('M94,35 L112,39 L95,45 Z', '#f2b43a', o(1.8))}${P('M28,52 L4,36 L26,68 Z', '#7a5134', o(2))}</g>
    ${P('M6,70 Q60,92 114,70 Q108,108 60,108 Q12,108 6,70 Z', '#a56a36')}${L('M12,78 q30,18 96,0 M18,90 q36,14 78,-4 M10,72 l24,22 M104,74 l-28,24 M40,82 l30,20', '#d9a066', 3)}` };
  A.cup = { w: 120, h: 140, draw: () => `
    ${shadow(60, 136, 40, 5)}${R(30, 118, 60, 16, 'url(#darkWoodG)', 4)}${R(50, 86, 20, 34, 'url(#brassG)', 3)}
    ${L('M28,26 q-30,0 -18,28 q8,16 30,14 M92,26 q30,0 18,28 q-8,16 -30,14', '#eab62f', 9)}${P('M24,16 H96 Q96,86 60,92 Q24,86 24,16 Z', 'url(#brassG)')}${E(60, 16, 37, 8, '#fff0b0')}
    ${star(60, 46, 16, '#fff6c4')}<g class="glint">${star(32, 8, 9)}${star(100, 10, 7)}</g>` };

  A.skeleton = { w: 110, h: 190, draw: () => `${shadow(55, 186, 36, 5)}<g class="dance" transform="translate(-55 -6) scale(.22 .27)">${window.Den.boneArt ? window.Den.boneArt() : ''}</g>` };

  A.robot = { w: 110, h: 150, draw: () => `${shadow(55, 146, 40, 5)}
    ${R(30, 118, 18, 28, 'url(#steelG)', 4)}${R(62, 118, 18, 28, 'url(#steelG)', 4)}${L('M22,78 q-20,8 -16,32 M88,78 q18,-4 16,-32', '#8b97a8', 9)}
    ${R(22, 66, 66, 56, '#c9924f', 5)}${R(40, 80, 30, 22, '#ffc72c', 4, o(1.8))}${L('M22,66 h66', '#8a5a22', 3)}
    <g class="head">${R(28, 18, 54, 46, '#d8a262', 6)}${C(44, 40, 9, '#bfe9ff', o(2))}${C(68, 40, 9, '#bfe9ff', o(2))}${C(45, 41, 3.5, INK, none)}${C(67, 41, 3.5, INK, none)}${L('M44,55 q11,7 22,0', INK, 2.5)}${L('M55,18 v-10', '#8b97a8', 4)}${C(55, 7, 6, '#e2574c', o(1.8))}</g>` };

  A.train = { w: 170, h: 80, draw: () => `${shadow(85, 76, 80, 4)}<g class="loco">
    ${R(4, 34, 46, 28, '#4a90e2', 5)}${R(56, 34, 46, 28, '#eab62f', 5)}${R(108, 14, 30, 48, '#c9483c', 5)}${R(136, 32, 30, 30, '#c9483c', 8)}${R(146, 14, 11, 20, '#2a2f45', 2)}${R(114, 22, 18, 16, '#dff3ff', 3, o(1.5))}
    ${[16, 40, 68, 92, 122, 150].map(x => C(x, 66, 10, '#2a2f45', o(1.8)) + C(x, 66, 3, 'url(#steelG)', none)).join('')}<g class="smoke">${C(152, 8, 7, '#fff', 'opacity=".9"')}${C(140, 2, 5, '#fff', 'opacity=".7"')}</g></g>` };

  A.rainbow = { w: 100, h: 130, draw: () => `${shadow(50, 126, 40, 5)}<g class="bow">${C(50, 76, 50, 'url(#glowG)', none)}
    ${['#e2453a', '#ff8a3d', '#ffd23f', '#4fae6b', '#4a90e2', '#9b6ad8'].map((c, i) => L(`M${18 + i * 5},112 A${32 - i * 5},${62 - i * 9} 0 0 1 ${82 - i * 5},112`, c, 5.5)).join('')}</g>
    ${P('M14,36 Q4,46 6,66 L8,108 Q10,124 28,124 L72,124 Q90,124 92,108 L94,66 Q96,46 86,36 Z', 'url(#glassG)')}${R(18, 14, 64, 24, 'url(#brassG)', 6)}${shine('M16,58 q-3,28 0,52', 4)}` };

  A.projector = { w: 130, h: 130, draw: () => `${shadow(62, 126, 50, 5)}
    ${L('M34,100 L22,124 M84,100 L98,124', '#5f6b7d', 7)}${R(20, 62, 82, 44, '#4a5468', 9)}${R(100, 72, 22, 24, 'url(#brassG)', 4)}${E(122, 84, 5, 12, '#bfe9ff', o(1.8))}
    <g class="reel r1">${C(42, 38, 26, 'url(#steelG)')}${[0, 1, 2].map(i => C(42 + 13 * Math.cos(i * 2.1), 38 + 13 * Math.sin(i * 2.1), 6, '#2a2f45', none)).join('')}</g>
    <g class="reel r2">${C(88, 44, 18, 'url(#steelG)')}${[0, 1, 2].map(i => C(88 + 9 * Math.cos(i * 2.1), 44 + 9 * Math.sin(i * 2.1), 4, '#2a2f45', none)).join('')}</g>
    ${C(40, 84, 9, '#ffc72c', o(1.8))}<g class="beam">${P('M126,84 L170,52 V116 Z', '#fff3a8', 'stroke="none" opacity=".55"')}</g>` };

  A.ICONS = ICONS; A.defs = defs; A.key = key; A.star = star; A.o = o; A.INK = INK;
  window.Den.art = A;
})();
