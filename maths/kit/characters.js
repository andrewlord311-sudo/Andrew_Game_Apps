/* The people of Tenpenny Harbour, drawn in code to stand beside Melody and Barnaby (music/mascots.js):
 * the same indigo ink outline, flat colour, one shadow tone, soft highlights and pink cheeks.
 *
 *   HARBOUR.who.dollop({pose, mood, look, flip})      walrus captain
 *   HARBOUR.who.twill(...)  .snick(...)  .fettle(...) heron, crab, otter            -> "<svg ...>" string
 *     pose  'idle' | 'happy' | 'oops' | 'point' | 'joke'
 *     mood  'calm' | 'happy' | 'oops' | 'proud'       the face only; each pose picks a sensible one
 *     look  'ahead' | 'left' | 'right' | 'up' | 'down'
 *     flip  true = mirrored, so 'point' points left (and swap look yourself: 'right' is always the way he points)
 *   HARBOUR.bob({look, hat, suitcase})
 *     look  the five above, or 'happy' | 'wow' | 'worried' | 'asleep'
 *     hat   'bobble' | 'rain' | 'captain' | 'party' | 'bow'
 *   HARBOUR.ghostBob({glow})   HARBOUR.bell()
 *   HARBOUR.still(el, true)    everything inside el holds still: use it whenever a child is counting
 *
 * No element ids anywhere, so any number fit on a page. Movement lives in harbour.css.
 */
(function () {
  const HARBOUR = window.HARBOUR = window.HARBOUR || {};
  const INK = "#2b2250";
  const line = (w = 2.3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const o = line();
  const LOOK = { ahead: [0, 0], left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
  let turn = 0;                                          // so that a crowd doesn't blink in step

  // A bendy limb: ink underneath, colour on top, so there is never a seam at a joint.
  const limb = (d, w, fill) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 4.6}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  function eye(x, y, r, mood, look, lid) {
    const [lx, ly] = LOOK[look] || LOOK.ahead;
    if (mood === "happy") return `<path d="M${x - r * 1.1},${y + r * .5} Q${x},${y - r * 1.3} ${x + r * 1.1},${y + r * .5}" fill="none" ${line(2.8)}/>`;
    if (mood === "oops") {
      const R = r * 1.5;
      return `<g class="hb-blink"><ellipse cx="${x}" cy="${y}" rx="${R}" ry="${R * 1.12}" fill="#fff" ${line(2)}/>
        <circle cx="${x + lx * R * .4}" cy="${y + ly * R * .42}" r="${r * .72}" fill="#1c1535"/><circle cx="${x + lx * R * .4 + r * .24}" cy="${y + ly * R * .42 - r * .26}" r="${r * .25}" fill="#fff"/></g>`;
    }
    const px = x + lx * r * .42, py = y + ly * r * .4;
    return `<g class="hb-blink"><ellipse cx="${px}" cy="${py}" rx="${r}" ry="${r * 1.14}" fill="#1c1535"/>
      <circle cx="${px + r * .32 + lx * r * .12}" cy="${py - r * .4 + ly * r * .2}" r="${r * .42}" fill="#fff"/><circle cx="${px - r * .35}" cy="${py + r * .42}" r="${r * .2}" fill="#fff" opacity=".9"/></g>` +
      (mood === "proud" ? `<path d="M${x - r * 1.5},${y - r * .25} Q${x},${y - r * .7} ${x + r * 1.5},${y - r * .25} L${x + r * 1.5},${y - r * 1.6} L${x - r * 1.5},${y - r * 1.6} Z" fill="${lid}"/><path d="M${x - r * 1.4},${y - r * .25} Q${x},${y - r * .7} ${x + r * 1.4},${y - r * .25}" fill="none" ${line(2.2)}/>` : "");
  }
  const cheek = (x, y, r = 5.4) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .7}" fill="#ff7f9d" opacity=".6"/>`;
  const drop = (x, y) => `<path class="hb-drop" d="M${x},${y} q6,8 0,11 q-6,-3 0,-11 Z" fill="#a9e4ff" ${line(1.6)}/>`;
  const stars = pts => `<g class="hb-stars">${pts.map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0,-6 L1.8,-1.8 6,0 1.8,1.8 0,6 -1.8,1.8 -6,0 -1.8,-1.8 Z" fill="#ffe27a" ${line(1.6)}/>`).join("")}</g>`;
  const MOOD = { idle: "calm", happy: "happy", oops: "oops", point: "calm", joke: "proud" };
  const LOOKS = { idle: "ahead", happy: "ahead", oops: "down", point: "right", joke: "ahead" };
  const settle = p => { const pose = MOOD[p.pose] ? p.pose : "idle"; return { pose, mood: p.mood || MOOD[pose], look: p.look || LOOKS[pose] }; };

  function svg(name, label, w, h, pose, inner, flip) {
    turn = (turn + 1) % 7;
    return `<svg class="hb-char hb-${name} hb-is-${pose}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="--d:-${(turn * .83).toFixed(2)}s" overflow="visible" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="${w / 2}" cy="${h - 6}" rx="${w * .36}" ry="5" fill="${INK}" opacity=".16"/>
      <g${flip ? ` transform="translate(${w} 0) scale(-1 1)"` : ""}>${inner}</g></svg>`;
  }

  // ============================================================ DOLLOP, walrus captain
  function dollop(p = {}) {
    const { pose, mood, look } = settle(p);
    const rust = "#c4683c", dark = "#8f4125", light = "#f3bd92", cream = "#ffe6cc", hat = "#ffc02e", hatD = "#e0901a", back = pose === "joke";
    const A = { idle: [14, -14], happy: [128, -128], oops: [20, -150], point: [14, -94], joke: [112, -112] }[pose];
    const flipper = (s, a) => { const x = 80 + s * (back ? 50 : 41), y = back ? 98 : 80; return `<g transform="rotate(${a} ${x} ${y})"><g class="hb-arm ${s < 0 ? "hb-arm-l" : "hb-arm-r"}" style="transform-origin:${x}px ${y}px">
      <path d="M${x - s * 7},${y - 6} C${x + s * 10},${y - 10} ${x + s * 19},${y + 8} ${x + s * 17},${y + 25} C${x + s * 16},${y + 36} ${x + s * 6},${y + 37} ${x + s * 1},${y + 29} C${x - s * 4},${y + 19} ${x - s * 9},${y + 8} ${x - s * 7},${y - 6} Z" fill="${rust}" ${o}/>
      <path d="M${x + s * 4},${y + 24} l${s * 1.5},7 M${x + s * 10},${y + 23} l${s},7" fill="none" stroke="${dark}" stroke-width="1.8" stroke-linecap="round"/></g></g>`; };
    const f = back ? 25 : 0;                             // looking over his shoulder: the face slides round
    const X = x => x + f;
    const mouth = mood === "happy" ? `<path d="M${X(71)},74 Q${X(80)},72 ${X(89)},74 Q${X(90)},91 ${X(80)},92 Q${X(70)},91 ${X(71)},74 Z" fill="#6e1f3a" ${line(1.9)}/><ellipse cx="${X(80)}" cy="87" rx="5" ry="3.4" fill="#ff8fa0"/>`
      : mood === "oops" ? `<ellipse cx="${X(80)}" cy="80" rx="5" ry="5.6" fill="#6e1f3a" ${line(1.9)}/>` : `<path d="M${X(73)},76 Q${X(80)},83 ${X(87)},76" fill="${light}" ${line(2)}/>`;
    const tusk = s => `<path d="M${X(80 + s * 7)},71 L${X(80 + s * 20)},71 C${X(80 + s * 20)},84 ${X(80 + s * 17)},94 ${X(80 + s * 12)},100 C${X(80 + s * 8)},94 ${X(80 + s * 6)},84 ${X(80 + s * 7)},71 Z" fill="#fffaf0" ${o}/><path d="M${X(80 + s * 16.5)},78 q${-s * .6},8 ${-s * 3},13" fill="none" stroke="#dcc9b4" stroke-width="2" stroke-linecap="round"/>`;
    const puff = s => `<path d="M${X(80)},58 C${X(80 + s * 10)},49 ${X(80 + s * 33)},54 ${X(80 + s * 32)},67 C${X(80 + s * 31)},79 ${X(80 + s * 8)},82 ${X(80)},70 Z" fill="${cream}" ${o}/>
      <g fill="${dark}"><circle cx="${X(80 + s * 13)}" cy="64" r="1.4"/><circle cx="${X(80 + s * 20)}" cy="62" r="1.4"/><circle cx="${X(80 + s * 17)}" cy="70" r="1.4"/></g>
      <path d="M${X(80 + s * 27)},63 l${s * 11},-3 M${X(80 + s * 27)},68 l${s * 12},1 M${X(80 + s * 25)},73 l${s * 10},5" fill="none" ${line(1.5)}/>`;
    const hatArt = `<g ${mood === "oops" ? 'transform="translate(5 5) rotate(15 80 30)"' : back ? 'transform="translate(5 0) rotate(4 80 30)"' : ""}>
      <path d="M48,31 C46,4 62,-4 80,-4 C98,-4 114,4 112,31 Q80,17 48,31 Z" fill="${hat}" ${o}/>
      <path d="M99,3 C108,9 111,18 110,29 Q103,25 96,24 Q101,13 99,3 Z" fill="${hatD}" opacity=".55"/>
      <path d="M58,17 Q61,5 72,2" fill="none" stroke="#fff3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M30,38 C36,24 58,18 80,18 C102,18 124,24 130,38 C134,47 124,48 116,42 C104,34 94,31 80,31 C66,31 56,34 44,42 C36,48 26,47 30,38 Z" fill="${hat}" ${o}/>
      <path d="M36,39 C48,28 62,24.5 80,24.5 C98,24.5 112,28 124,39" fill="none" stroke="${hatD}" stroke-width="1.8" stroke-dasharray="4 4" stroke-linecap="round"/>
      <circle cx="80" cy="10" r="7.6" fill="#2f5fb3" ${line(1.8)}/><path d="M80,6 v8 M77,8.5 h6 M76,11.5 q4,5.5 8,0" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></g>`;
    const head = `<g class="hb-head"><ellipse cx="80" cy="54" rx="41" ry="33" fill="${rust}" ${o}/>
      <path d="M86,86 C112,84 122,66 119,48 C116,66 104,78 82,81 Z" fill="${dark}" opacity=".45"/>
      ${cheek(X(47), 60)}${back ? "" : cheek(X(113), 60)}
      ${eye(X(62), 46, 5.6, mood, look, rust)}${eye(X(98), 46, 5.6, mood, look, rust)}
      ${mouth}${tusk(-1)}${tusk(1)}${puff(-1)}${puff(1)}
      <path d="M${X(72)},55 Q${X(80)},49 ${X(88)},55 Q${X(87)},63 ${X(80)},64 Q${X(73)},63 ${X(72)},55 Z" fill="${INK}"/><ellipse cx="${X(77)}" cy="55.5" rx="2.6" ry="1.4" fill="#fff" opacity=".75"/>${hatArt}</g>`;
    const body = back
      ? `<path d="M70,80 C112,74 134,82 145,102 C154,120 144,130 116,130 L44,130 C16,130 6,120 14,102 C24,84 44,78 70,80 Z" fill="${rust}" ${o}/>
         <path d="M118,128 C146,128 150,114 140,96 C142,112 130,120 104,122 Z" fill="${dark}" opacity=".45"/>
         <path d="M80,112 C78,118 79,123 80,129 M80,129 C64,133 44,131 34,121 M80,129 C96,133 116,131 126,121" fill="none" stroke="${dark}" stroke-width="2.6" stroke-linecap="round"/>
         <ellipse cx="36" cy="98" rx="13" ry="5" fill="#fff" opacity=".25" transform="rotate(-24 36 98)"/>
         <g transform="translate(0 4)"><g class="hb-tail"><path d="M80,112 C70,112 52,104 54,95 C60,89 72,94 80,102 C88,94 100,89 106,95 C108,104 90,112 80,112 Z" fill="${dark}" ${o}/></g></g>`
      : `<path class="hb-tail" d="M118,114 C130,96 142,90 151,93 C156,99 151,104 145,107 C154,107 158,113 153,119 C143,127 128,126 114,122 Z" fill="${dark}" ${o}/>
         <path d="M80,56 C114,56 128,76 135,97 C142,118 132,129 110,129 L50,129 C28,129 18,118 25,97 C32,76 46,56 80,56 Z" fill="${rust}" ${o}/>
         <path d="M106,127 C136,128 137,112 130,92 C132,110 122,119 96,122 Z" fill="${dark}" opacity=".45"/>
         <path d="M80,84 C104,84 114,98 113,111 C112,123 98,127 80,127 C62,127 48,123 47,111 C46,98 56,84 80,84 Z" fill="${light}"/>
         <path d="M58,108 q22,8 44,0 M63,117 q17,6 34,0" fill="none" stroke="${dark}" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>`;
    const bench = back ? `<g><path d="M4,126 Q80,140 156,126 L156,134 Q80,149 4,134 Z" fill="#e8b063" ${o}/><path d="M14,132 q30,6 56,7" fill="none" stroke="#b9782f" stroke-width="1.8" stroke-linecap="round"/></g>` : "";
    const squash = back ? `<g transform="translate(-17 90) scale(.68) rotate(-14 30 40)">${bobBody("wow")}</g>` : "";
    return svg("dollop", "Dollop the walrus", back ? 196 : 160, back ? 146 : 136, pose, `<g${back ? ' transform="translate(20 0)"' : ""}>${squash}<g class="hb-breathe">${back ? flipper(-1, A[0]) + flipper(1, A[1]) + head + body : body}${back ? "" : pose === "oops" ? flipper(-1, A[0]) : flipper(-1, A[0]) + flipper(1, A[1])}${back ? "" : head}${pose === "oops" ? flipper(1, A[1]) + drop(36, 30) : ""}</g>${bench}${pose === "happy" ? stars([[12, 30, 1.3], [148, 24, 1.6], [140, 60, .9]]) : ""}</g>`, p.flip);
  }

  // ============================================================ TWILL, heron
  function twill(p = {}) {
    const { pose, mood, look } = settle(p);
    const pale = "#dfe8f4", mid = "#a9bcd8", dark = "#6f86ad", white = "#fbfdff", leg = "#f4a13c", red = "#ec4040", redD = "#b72435", bill = "#ffb13d", billD = "#e07c1c";
    const wing = (x, y, rot, s = 1) => `<g transform="rotate(${rot} ${x} ${y})"><g class="hb-arm hb-wing" style="transform-origin:${x}px ${y}px">
      <path transform="translate(${x} ${y}) scale(${s} 1)" d="M-8,6 C-14,-10 -12,-30 -6,-46 Q-1,-52 3,-44 Q8,-50 11,-41 Q17,-44 18,-34 Q24,-34 22,-24 C20,-10 14,4 6,9 Q-2,13 -8,6 Z" fill="${mid}" ${o}/>
      <path transform="translate(${x} ${y}) scale(${s} 1)" d="M-3,-8 Q-3,-24 1,-36 M4,-7 Q6,-20 10,-31 M10,-6 Q14,-14 17,-23" fill="none" stroke="${dark}" stroke-width="2" stroke-linecap="round"/></g></g>`;
    const folded = `<path d="M70,98 C58,86 38,92 28,106 C20,117 10,124 4,136 C16,137 22,134 27,132 C27,137 34,138 40,133 C44,138 52,136 56,130 C68,124 78,112 70,98 Z" fill="${mid}" ${o}/>
      <path d="M58,105 Q42,110 32,124 M62,113 Q52,117 46,126 M44,101 Q34,106 28,114" fill="none" stroke="${dark}" stroke-width="2" stroke-linecap="round"/>`;
    const open = mood === "happy";
    const beak = open
      ? `<path d="M73,42 L108,56 Q92,62 74,52 Z" fill="${billD}" ${o}/><path d="M74,46 L94,53 L76,51 Z" fill="#6e1f3a"/><path d="M70,33 C84,31 102,36 119,42 Q98,49 73,46 Z" fill="${bill}" ${o}/>`
      : mood === "oops" ? `<path d="M72,44 L112,58 Q94,60 74,51 Z" fill="${billD}" ${o}/><path d="M70,35 C84,34 100,42 116,54 Q96,53 73,47 Z" fill="${bill}" ${o}/>`
      : `<path d="M70,36 C86,34 104,41 123,51 Q96,54 73,49 Z" fill="${bill}" ${o}/><path d="M75,44.5 Q95,45 113,49.6" fill="none" ${line(1.7)}/><path d="M78,39 Q88,39 97,42" fill="none" stroke="#ffe0a3" stroke-width="2" stroke-linecap="round"/>`;
    const fish = `<g class="hb-fish" style="transform-origin:58px 16px"><path d="M30,9 C40,-5 66,-7 80,8 C68,20 42,20 30,9 Z" fill="#48b8f0" ${o}/><path d="M33,9 L19,-1 Q23,9 18,18 Z" fill="#2486cf" ${o}/><path d="M50,-1 Q56,-11 64,-1.5 Z" fill="#2486cf" ${line(1.9)}/>
      <path d="M38,11 C48,18 64,17 76,9 C66,20 46,20 38,11 Z" fill="#d6f3ff"/><path d="M64,2 q-4,6 0,12" fill="none" ${line(1.7)}/><circle cx="71" cy="5.6" r="3.1" fill="#fff" ${line(1.5)}/><circle cx="71.6" cy="5.8" r="1.5" fill="${INK}"/><path d="M46,3 q3,3 0,6 M54,2 q3,4 0,8" fill="none" stroke="#2486cf" stroke-width="1.8" stroke-linecap="round"/></g>`;
    const crest = `<path class="hb-crest" d="M52,22 C40,10 24,10 8,20 C20,20 26,24 32,28 C24,28 18,31 14,36 C28,34 40,36 48,34 Z" fill="#46587f" ${o}/>`;
    const head = `<g class="hb-head">${crest}<circle cx="59" cy="37" r="19.5" fill="${white}" ${o}/>
      <path d="M44,27 C48,17 66,14 75,26 C64,24 54,24 44,27 Z" fill="${pale}"/><path d="M46,49 C56,59 72,56 77,42 C70,51 58,52 46,49 Z" fill="${mid}" opacity=".55"/>
      ${eye(55, 35, 4.8, mood, look, white)}${eye(70, 33.5, 4.6, mood, look, white)}${cheek(53, 46, 4.6)}${beak}
      ${pose === "joke" ? `${fish}<path class="hb-drop" d="M44,20 q5,7 0,9.5 q-5,-2.5 0,-9.5 Z" fill="#a9e4ff" ${line(1.5)}/>` : ""}</g>`;
    const foot = (x, y) => `<path d="M${x},${y} L${x - 13},${y + 5} M${x},${y} L${x + 3},${y + 6} M${x},${y} L${x + 16},${y + 4}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${x},${y - 6} L${x},${y} L${x - 13},${y + 5} M${x},${y} L${x + 3},${y + 6} M${x},${y} L${x + 16},${y + 4}" fill="none" stroke="${leg}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const bucket = `<path d="M40,158 L46,190 Q58,196 70,190 L76,158 Z" fill="#8fd0dd" ${o}/><path d="M66,161 L63,191 Q68,191 70,190 L76,158 Z" fill="#4b98ad" opacity=".7"/><ellipse cx="58" cy="158" rx="18" ry="5" fill="#33788d" ${o}/><path d="M58,140 V159" stroke="${INK}" stroke-width="8.4"/><path d="M58,138 V159" stroke="${leg}" stroke-width="3.8"/><path d="M41,162 C34,178 50,184 58,176" fill="none" ${line(2)}/><path d="M34,152 l-6,-6 M82,152 l6,-6 M28,162 h-7" ${line(2)}/>`;
    const legs = pose === "oops"
      ? `${limb("M54,132 L58,158", 3.8, leg)}${limb("M66,130 L84,140 L78,156", 3.8, leg)}${foot(78, 158)}${bucket}`
      : `${limb("M66,130 L82,143 L62,151", 3.8, leg)}<path d="M62,151 l-9,-3 M62,151 l-8,5 M62,151 l-3,8" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M64,150.4 L62,151 l-9,-3 M62,151 l-8,5 M62,151 l-3,8" fill="none" stroke="${leg}" stroke-width="3" stroke-linecap="round"/>
         ${limb("M53,132 L55,186", 3.8, leg)}<circle cx="54" cy="160" r="4.6" fill="${leg}" ${line(2)}/>${foot(55, 187)}`;
    const scarf = `<path class="hb-scarf" style="transform-origin:44px 76px" d="M46,72 C34,66 24,74 10,68 L6,79 C14,82 16,80 20,84 C30,84 36,80 46,82 Z" fill="${red}" ${o}/>
      <path d="M36,70 C44,77 56,78 66,72 Q71,77 67,83 C56,90 42,88 33,81 Q31,74 36,70 Z" fill="${red}" ${o}/><path d="M38,82 C48,87 58,87 66,82" fill="none" stroke="${redD}" stroke-width="2.6" stroke-linecap="round"/><path d="M44,75.6 l-2,7 M53,77 l0,8 M61,75.4 l2,7" stroke="#ffd4c9" stroke-width="2.4" stroke-linecap="round"/>`;
    const tailTip = pose === "idle" || pose === "joke" ? "" : `<path d="M31,97 C28,112 14,124 6,140 Q18,141 25,136 Q30,142 38,135 Q46,139 52,131 C60,122 58,104 48,98 Q38,92 31,97 Z" fill="${mid}" ${o}/><path d="M36,106 Q32,120 24,129 M46,110 Q43,121 37,129" fill="none" stroke="${dark}" stroke-width="2" stroke-linecap="round"/>`;
    const body = `<path d="M50,80 C68,76 88,90 87,110 C86,128 70,137 52,135 C34,135 18,138 6,140 C12,126 22,116 28,102 C32,90 40,82 50,80 Z" fill="${pale}" ${o}/>
      <path d="M72,88 C84,96 87,118 70,130 C80,116 78,100 66,90 Z" fill="${white}"/><path d="M70,102 q4,3 7,0 M68,111 q4,3 8,0 M64,120 q4,3 8,0" fill="none" stroke="${mid}" stroke-width="1.8" stroke-linecap="round"/>`;
    return svg("twill", "Twill the heron", 126, 200, pose, `${pose === "happy" ? "" : legs}<g class="hb-breathe">${pose === "happy" ? legs + wing(38, 96, -52, -1) : ""}
      ${limb("M57,48 C62,62 46,68 50,92", 12.6, white)}${body}${tailTip}<path d="M44,86 h12" stroke="${pale}" stroke-width="6"/>${scarf}${head}
      ${pose === "happy" ? wing(76, 96, 52) : pose === "point" ? wing(70, 98, 84) : pose === "oops" ? wing(74, 98, 14) : folded}</g>${pose === "oops" ? drop(33, 40) : ""}${pose === "happy" ? stars([[14, 58, 1.2], [112, 20, 1.5], [104, 128, 1]]) : ""}`, p.flip);
  }

  // ============================================================ SNICK, crab
  function snick(p = {}) {
    const { pose, mood, look } = settle(p), joke = pose === "joke";
    const coral = "#ff7657", dark = "#cf4135", light = "#ffc9ae", bx = joke ? 72 : 90;
    const legs = [-1, 1].map(s => [0, 1, 2].map(i => limb(`M${bx + s * (30 + i * 5)},${96 - i * 5} L${bx + s * (47 + i * 9)},${92 - i * 5} L${bx + s * (50 + i * 11)},${116 - i * 2}`, 4.6, dark)).join("")).join("");
    const claw = (s, x, y, rot, wide) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s} 1)"><g class="hb-arm hb-claw">
      <path d="M-3,17 C-20,14 -22,-12 -8,-22 C-4,-23 -2,-19 -3,-14 C-3,-9 0,-5 3,-3 L6,3 C10,12 4,18 -3,17 Z" fill="${coral}" ${o}/>
      <path transform="rotate(${wide ? 20 : 6} 2 6)" d="M-1,8 C1,-1 3,-8 7,-17 C10,-21 14,-19 15,-14 C18,-2 14,10 4,15 Z" fill="${coral}" ${o}/>
      <path d="M-13,-3 Q-13,-11 -9,-15" fill="none" stroke="#ffd9c8" stroke-width="3" stroke-linecap="round"/><path d="M-4,13 C-10,12 -13,8 -14,4 C-8,9 0,10 6,8 C5,12 1,14 -4,13 Z" fill="${dark}" opacity=".5"/></g></g>`;
    // [elbow x, elbow y, claw x, claw y, turn] for the left, then the right
    const C = { idle: [[34, 74, 26, 42, -8], [146, 74, 154, 42, 8]], happy: [[30, 66, 22, 27, -20], [150, 66, 158, 27, 20]], oops: [[32, 80, 26, 56, -30], [146, 74, 127, 45, -26]],
      point: [[34, 74, 26, 42, -8], [148, 78, 162, 58, 62]], joke: [[24, 104, 50, 105, 24], [120, 104, 94, 105, -24]] }[pose];
    const arm = (c, s) => limb(`M${bx + s * 40},80 Q${c[0]},${c[1] + 8} ${c[2] - s * 1},${c[3] + 13}`, 6.4, coral) + claw(s, c[2], c[3], c[4], pose === "happy");
    const EY = joke ? [[116, 45], [146, 34]] : pose === "oops" ? [[70, 27], [106, 20]] : pose === "happy" ? [[72, 16], [108, 16]] : pose === "point" ? [[80, 21], [114, 25]] : [[73, 21], [107, 21]];
    const ball = ([x, y], i) => {
      if (mood === "happy") return `<circle cx="${x}" cy="${y}" r="12" fill="${coral}" ${o}/><path d="M${x - 6.4},${y + 3} Q${x},${y - 7} ${x + 6.4},${y + 3}" fill="none" ${line(2.8)}/>`;
      const [lx, ly] = joke ? [.8, .75] : pose === "oops" ? [i ? -.75 : .75, .5] : LOOK[look] || [0, 0], r = mood === "oops" ? 5 : 6.8;
      return `<g class="hb-blink"><circle cx="${x}" cy="${y}" r="12" fill="#fff" ${o}/><circle cx="${x + lx * 4.4}" cy="${y + ly * 4.4}" r="${r}" fill="#1c1535"/><circle cx="${x + lx * 4.4 + 2.2}" cy="${y + ly * 4.4 - 2.6}" r="2.6" fill="#fff"/><circle cx="${x + lx * 4.4 - 2.4}" cy="${y + ly * 4.4 + 2.8}" r="1.2" fill="#fff"/></g>`;
    };
    const stalks = EY.map(([x, y], i) => { const b = bx + (i ? 15 : -15); return limb(joke ? `M${b},66 C${b - 4},${i ? 20 : 26} ${x - 34},${y - 26} ${x - 6},${y - 4}` : `M${b},64 Q${b},44 ${x},${y + 6}`, 5.4, coral); }).join("");
    const mouth = mood === "happy" ? `<path d="M${bx - 12},84 Q${bx},82 ${bx + 12},84 Q${bx + 9},99 ${bx},99 Q${bx - 9},99 ${bx - 12},84 Z" fill="#6e1f3a" ${line(2)}/><ellipse cx="${bx}" cy="94.5" rx="5.5" ry="3" fill="#ff8fa0"/>`
      : mood === "oops" ? `<path d="M${bx - 11},90 q3.7,-6 7.4,0 t7.4,0 t7.4,0" fill="none" ${line(2.4)}/>`
      : joke ? `<ellipse cx="${bx}" cy="79" rx="5" ry="5.6" fill="#6e1f3a" ${line(2)}/><path d="M${bx + 3},84 q4,7 .5,10 q-4,-2 -.5,-10" fill="#a9e4ff" ${line(1.4)}/>` : `<path d="M${bx - 10},85 Q${bx},95 ${bx + 10},85" fill="none" ${line(2.4)}/>`;
    const biscuit = joke ? `<g><ellipse cx="156" cy="113" rx="24" ry="7" fill="#eaf4ff" ${o}/><ellipse cx="156" cy="111" rx="15" ry="3.6" fill="#b8d2ee"/><path d="M142,103 q0,-5 4,-6 q2,-5 8,-4 q5,-3 8,1 q6,0 7,5 q3,4 0,7 q-3,5 -13,5 q-13,0 -14,-8 Z" fill="#e9ab59" ${o}/><g fill="#6b3a21"><circle cx="150" cy="101" r="1.9"/><circle cx="157" cy="98" r="1.9"/><circle cx="163" cy="103" r="1.9"/><circle cx="155" cy="106" r="1.7"/></g></g>` : "";
    return svg("snick", "Snick the crab", 180, 128, pose, `${pose === "happy" ? "" : legs}${biscuit}<g class="hb-breathe">${pose === "happy" ? legs : ""}${joke ? "" : arm(C[0], -1) + arm(C[1], 1)}<g ${joke ? 'class="hb-stretch"' : ""}>${stalks}${EY.map(ball).join("")}</g>
      <path d="M${bx - 54},84 C${bx - 54},62 ${bx - 28},54 ${bx},54 C${bx + 28},54 ${bx + 54},62 ${bx + 54},84 C${bx + 54},104 ${bx + 30},113 ${bx},113 C${bx - 30},113 ${bx - 54},104 ${bx - 54},84 Z" fill="${coral}" ${o}/>
      <path d="M${bx + 8},111 C${bx + 40},110 ${bx + 54},98 ${bx + 51},80 C${bx + 46},96 ${bx + 30},104 ${bx},104 C${bx - 16},104 ${bx - 34},100 ${bx - 44},94 C${bx - 34},107 ${bx - 14},112 ${bx + 8},111 Z" fill="${dark}" opacity=".5"/>
      <ellipse cx="${bx - 27}" cy="66" rx="12" ry="4.4" fill="#fff" opacity=".4" transform="rotate(-20 ${bx - 27} 66)"/><g fill="${light}"><circle cx="${bx + 24}" cy="64" r="3"/><circle cx="${bx + 33}" cy="69" r="2.1"/><circle cx="${bx + 14}" cy="61" r="1.8"/></g>
      ${cheek(bx - 27, 84, 6.6)}${cheek(bx + 27, 84, 6.6)}${mouth}${joke ? arm(C[0], -1) + arm(C[1], 1) : ""}</g>${pose === "oops" ? drop(48, 24) : ""}${pose === "happy" ? stars([[48, 12, 1.2], [132, 10, 1.4], [90, 40, .9]]) : ""}`, p.flip);
  }

  // ============================================================ FETTLE, otter builder
  function fettle(p = {}) {
    const { pose, look } = settle(p), mood = p.mood || (pose === "joke" ? "calm" : MOOD[pose]);
    const fur = "#7d4f38", dark = "#523021", cream = "#ffe9cf", lime = "#b9e23f", limeD = "#7fae1f", red = "#ec4040";
    const A = { idle: [16, -16], happy: [142, -142], oops: [22, -158], point: [16, -96], joke: [104, -138] }[pose];
    const arm = (s, a) => { const x = 66 + s * 21, y = 84, m = s < 0; return `<g transform="rotate(${a} ${x} ${y})"><g class="hb-arm ${s < 0 ? "hb-arm-l" : "hb-arm-r"}" style="transform-origin:${x}px ${y}px">
      <path d="M${x - s * 7},${y - 5} C${x + s * 5},${y - 11} ${x + s * 12},${y} ${x + s * 12},${y + 14} L${x + s * 11},${y + 24} Q${x + s * 9},${y + 34} ${x + s * 2},${y + 31} Q${x - s * 3},${y + 29} ${x - s * 2},${y + 21} C${x - s * 3},${y + 12} ${x - s * 8},${y + 6} ${x - s * 7},${y - 5} Z" fill="${fur}" ${o}/>
      ${m ? `<path d="M${x + 4},${y + 17} L${x - 14},${y + 17} Q${x - 18},${y + 34} ${x - 8},${y + 39} Q${x + 2},${y + 40} ${x + 3},${y + 29} Q${x + 10},${y + 29} ${x + 9},${y + 22} Q${x + 7},${y + 18} ${x + 3},${y + 22} Z" fill="${red}" ${o}/><path d="M${x + 5},${y + 16} L${x - 15},${y + 16}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${x + 5},${y + 16} L${x - 15},${y + 16}" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/>`
        : `<ellipse cx="${x + s * 5}" cy="${y + 26}" rx="4" ry="3.4" fill="${cream}" opacity=".8"/>`}</g></g>`; };
    const mouth = mood === "happy" ? `<path d="M54,57 Q66,54 78,57 Q76,72 66,72.5 Q56,72 54,57 Z" fill="#6e1f3a" ${line(1.9)}/><ellipse cx="66" cy="68.6" rx="5.6" ry="3" fill="#ff8fa0"/><path d="M61.6,56.4 h8.8 v5 q-2.2,1.6 -4.4,0 q-2.2,1.6 -4.4,0 Z" fill="#fff" ${line(1.5)}/>`
      : mood === "oops" ? `<path d="M57,62 q4.5,-5 9,0 t9,0" fill="none" ${line(2.3)}/>`
      : `<path d="M61.8,59 h8.4 v5.4 q-2.1,1.6 -4.2,0 q-2.1,1.6 -4.2,0 Z" fill="#fff" ${line(1.5)}/><path d="M66,54 v3 M66,57 Q60,63 54,58.5 M66,57 Q72,63 78,58.5" fill="none" ${line(2.2)}/>`;
    const head = `<g class="hb-head"><circle cx="39" cy="24" r="8.6" fill="${fur}" ${o}/><circle cx="39" cy="25" r="4" fill="#f2a58e"/><circle cx="93" cy="24" r="8.6" fill="${fur}" ${o}/><circle cx="93" cy="25" r="4" fill="#f2a58e"/>
      <path d="M66,9 C88,9 101,24 101,43 C101,64 86,75 66,75 C46,75 31,64 31,43 C31,24 44,9 66,9 Z" fill="${fur}" ${o}/>
      <path d="M58,9 Q60,0 66,5 Q70,-3 75,10" fill="${fur}" ${line(2.1)}/>
      <path d="M70,73.6 C90,72 100,60 99.6,42 C97,58 86,67 64,68 Z" fill="${dark}" opacity=".5"/><ellipse cx="49" cy="21" rx="9" ry="4" fill="#fff" opacity=".22" transform="rotate(-24 49 21)"/>
      <path d="M66,43 C76,37 94,44 92,57 C90,69 78,73 66,73 C54,73 42,69 40,57 C38,44 56,37 66,43 Z" fill="${cream}" ${line(1.8)}/>
      ${cheek(41, 50, 5)}${cheek(91, 50, 5)}
      ${eye(52, 36, 5.6, mood, look, fur)}${eye(80, 36, 5.6, mood, look, fur)}<path d="M44,26 Q50,21 57,25 M88,26 Q82,21 75,25" fill="none" ${line(2)}/>
      ${mouth}<path d="M58,47 Q66,41.5 74,47 Q72,54 66,54.6 Q60,54 58,47 Z" fill="${INK}"/><ellipse cx="63" cy="46.8" rx="2.4" ry="1.3" fill="#fff" opacity=".75"/>
      <path d="M46,54 l-14,-3 M46,59 l-14,2 M86,54 l14,-3 M86,59 l14,2" fill="none" ${line(1.4)}/>
      <g class="${pose === "joke" ? "hb-spare" : ""}" style="transform-origin:97px 14px"><path d="M89,25 L96,-3 L114,17 Z" fill="#ffd27a" ${o}/><path d="M95.6,16 L98.6,6 L105,13.4 Z" fill="#fff0c4"/></g><path d="M86,27 Q93,20 101,28" fill="${fur}" ${o}/>
      ${pose === "joke" ? `<path d="M114,0 l6,-6 M118,12 h9 M103,-9 l1,-8" ${line(2.2)}/>` : ""}</g>`;
    const body = `<path class="hb-tail" style="transform-origin:86px 146px" d="M76,154 C108,160 130,142 126,108 C124,96 111,96 110,108 C110,122 100,130 80,126 Z" fill="${fur}" ${o}/><path d="M98,152 C118,146 127,130 124,108 C120,128 110,142 88,146 Z" fill="${dark}" opacity=".5"/>
      <path d="M46,156 q-18,1 -18,8 q10,5 32,2 l2,-10 Z" fill="${dark}" ${o}/><path d="M80,156 q20,1 20,8 q-10,5 -32,2 l-2,-10 Z" fill="${dark}" ${o}/>
      <path d="M46,66 C42,82 34,100 35,124 C36,148 46,160 66,160 C86,160 97,148 97,124 C97,104 89,84 86,66 Z" fill="${fur}" ${o}/><path d="M52,70 C50,88 56,98 66,98 C78,98 82,86 80,70 Z" fill="${cream}"/>
      <path d="M47,92 L85,92 C86,102 90,108 96.4,113 C99,146 90,160 66,160 C42,160 33,146 35.6,113 C42,108 46,102 47,92 Z" fill="${lime}" ${o}/>
      <path d="M72,158.6 C92,157 98,142 95.4,116 C93,138 84,150 60,152 Z" fill="${limeD}" opacity=".6"/>
      <path d="M49,94 C46,86 44,80 45,74 M83,94 C86,86 88,80 87,74" fill="none" stroke="${INK}" stroke-width="9.4" stroke-linecap="round"/><path d="M49,94 C46,86 44,80 45,74 M83,94 C86,86 88,80 87,74" fill="none" stroke="${lime}" stroke-width="4.8" stroke-linecap="round"/>
      <circle cx="50.5" cy="96" r="3.4" fill="#ffd34d" ${line(1.6)}/><circle cx="81.5" cy="96" r="3.4" fill="#ffd34d" ${line(1.6)}/>
      <path d="M74,109 l0,-13 q-5,-3 -3,-9 l3.6,3.4 l3.6,-3.4 q2,6 -2,9 l0,13" fill="#c9d3e6" ${line(1.6)}/>
      <path d="M54,107 h26 v11 q0,9 -13,9 q-13,0 -13,-9 Z" fill="${lime}" ${line(2)}/><path d="M57.4,110.4 h19" stroke="${limeD}" stroke-width="1.8" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M66,134 V156" stroke="${limeD}" stroke-width="2" stroke-linecap="round"/>`;
    // what he has built: the hole is exactly the shape of the piece behind his ear
    const plank = pose === "joke" ? `<g transform="translate(3 6) rotate(-9 2 82)"><path d="M-25,58 h46 v46 h-46 Z" fill="#ffd27a" ${o}/><path d="M-20,66 h12 M-19,98 h34 M5,64 h11" stroke="#d99a3a" stroke-width="2" stroke-linecap="round"/><path d="M-14,93 L-2,69 L10,93 Z" fill="#fff" ${o}/><path d="M-14,93 L-2,69 L1,75 L-7,93 Z" fill="#a9682f"/></g>` : "";
    return svg("fettle", "Fettle the otter", pose === "joke" ? 164 : 132, 172, pose, `<g${pose === "joke" ? ' transform="translate(29 0)"' : ""}><g class="hb-breathe">${body}${plank}${arm(-1, A[0])}${pose === "oops" || pose === "joke" ? head + arm(1, A[1]) : arm(1, A[1]) + head}</g>${pose === "oops" ? drop(24, 28) : ""}${pose === "happy" ? stars([[12, 62, 1.3], [120, 62, 1.4], [20, 8, 1]]) : ""}</g>`, p.flip);
  }

  // ============================================================ THE BOBS: the things to count. Bold and simple, for 40 pixels.
  const BOB = "#ffd02e";
  function bobBody(look = "ahead") {
    const [lx, ly] = LOOK[look] || [0, 0], ex = lx * 3.4, ey = ly * 3;
    const e = x => look === "happy" ? `<path d="M${x - 4.6},29 Q${x},21 ${x + 4.6},29" fill="none" ${line(3)}/>`
      : look === "asleep" ? `<path d="M${x - 4.6},27 Q${x},32 ${x + 4.6},27" fill="none" ${line(2.8)}/>`
      : `<g class="hb-blink"><ellipse cx="${x + ex}" cy="${27 + ey}" rx="${look === "wow" ? 5.4 : 4.7}" ry="${look === "wow" ? 6.4 : 5.6}" fill="#1c1535"/><circle cx="${x + ex + 1.5}" cy="${24.6 + ey}" r="2" fill="#fff"/></g>`;
    const m = look === "happy" ? `<path d="M23,35 Q30,34 37,35 Q36,44 30,44 Q24,44 23,35 Z" fill="#8c2440" ${line(2)}/>`
      : look === "wow" ? `<ellipse cx="30" cy="41" rx="3.6" ry="4.2" fill="#8c2440" ${line(2)}/>` : look === "worried" ? `<path d="M25,42 Q30,36.5 35,42" fill="none" ${line(2.6)}/>`
      : look === "asleep" ? `<ellipse cx="30" cy="39" rx="2.4" ry="2.8" fill="#8c2440" ${line(1.6)}/>` : `<path d="M${24.5 + ex * .6},${37 + ey * .5} Q${30 + ex * .6},${43.5 + ey * .5} ${35.5 + ex * .6},${37 + ey * .5}" fill="none" ${line(2.6)}/>`;
    const boot = s => `<path d="M${30 + s * 4},48 h${s * 11} v5 q${s * 7},1 ${s * 7},6 q0,3 ${-s * 4},3 h${-s * 14} Z" fill="#fff" ${line(2.8)}/>`;
    return `${boot(-1)}${boot(1)}<circle cx="30" cy="29" r="23.5" fill="${BOB}" ${line(3)}/>
      <path d="M31,51 C46,51 53,38 51,24 C48,38 40,45 22,46 C25,49 28,51 31,51 Z" fill="#f39a12" opacity=".62"/><ellipse cx="19.5" cy="15.5" rx="6.4" ry="3.6" fill="#fff" opacity=".75" transform="rotate(-34 19.5 15.5)"/>
      <ellipse cx="${15 + ex * .5}" cy="35" rx="4" ry="2.8" fill="#ff7f6b" opacity=".65"/><ellipse cx="${45 + ex * .5}" cy="35" rx="4" ry="2.8" fill="#ff7f6b" opacity=".65"/>${e(21.5)}${e(38.5)}${m}`;
  }
  const HATS = {
    bobble: `<path d="M12,14 Q14,-6 30,-6 Q46,-6 48,14 Z" fill="#3b7be0" ${line(2.8)}/><path d="M19,6 q3,-6 8,-7" fill="none" stroke="#a9ccff" stroke-width="3" stroke-linecap="round"/><rect x="9" y="8" width="42" height="9" rx="4.5" fill="#fff" ${line(2.8)}/><circle cx="30" cy="-9" r="6" fill="#fff" ${line(2.8)}/>`,
    rain: `<path d="M14,11 Q14,-8 30,-8 Q46,-8 46,11 Z" fill="#ff8a3d" ${line(2.8)}/><path d="M4,16 Q8,6 30,5 Q52,6 56,16 Q44,12 30,12 Q16,12 4,16 Z" fill="#ff8a3d" ${line(2.8)}/>`,
    captain: `<path d="M10,8 Q8,-8 30,-8 Q52,-8 50,8 Z" fill="#fff" ${line(2.8)}/><path d="M12,6 H48 V13 Q30,9 12,13 Z" fill="#28417f" ${line(2.8)}/><circle cx="30" cy="2" r="3.4" fill="#ffc02e" ${line(1.8)}/>`,
    party: `<path d="M17,11 L30,-18 L43,11 Q30,5 17,11 Z" fill="#ff6fa8" ${line(2.8)}/><path d="M23.4,-2 L36,1 M21,5 L30,7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="-19" r="4.4" fill="#7ee0d2" ${line(2.4)}/>`,
    bow: `<path d="M30,5 L15,-4 Q11,5 16,13 Z M30,5 L45,-4 Q49,5 44,13 Z" fill="#ff5d8f" ${line(2.8)}/><circle cx="30" cy="5" r="4.6" fill="#d93a70" ${line(2.4)}/>`
  };
  HARBOUR.bob = ({ look = "ahead", hat, suitcase } = {}) => {
    turn = (turn + 1) % 7;
    return `<svg class="hb-bob hb-bob-${look}" viewBox="0 0 60 64" aria-hidden="true" style="--d:-${(turn * .83).toFixed(2)}s" overflow="visible" xmlns="http://www.w3.org/2000/svg"><g class="hb-bob-in">${bobBody(look)}${HATS[hat] || ""}</g>
      ${suitcase ? `<path d="M52,45 v-4 q0,-3 3,-3 h6 q3,0 3,3 v4" fill="none" ${line(2.8)}/><rect x="46" y="45" width="24" height="17" rx="3.4" fill="#b8602f" ${line(2.8)}/><path d="M52,46 v15 M64,46 v15" stroke="#ffd27a" stroke-width="3"/>` : ""}</svg>`;
  };
  HARBOUR.ghostBob = ({ glow } = {}) => `<svg class="hb-bob hb-ghost${glow ? " hb-glow" : ""}" viewBox="0 0 60 64" aria-hidden="true" overflow="visible" xmlns="http://www.w3.org/2000/svg">
    ${glow ? `<circle cx="30" cy="31" r="33" fill="#fff6b8" opacity=".55"/>` : ""}<g fill="#fff" fill-opacity=".5" stroke="${INK}" stroke-width="2.6" stroke-dasharray="5 5" stroke-linecap="round" stroke-linejoin="round"><path d="M26,51 V62 H12 q-4,0 -4,-3 q0,-4 7,-5 v-3"/><path d="M34,51 V62 H48 q4,0 4,-3 q0,-4 -7,-5 v-3"/><circle cx="30" cy="29" r="23.5"/></g></svg>`;

  // The brass bell that says "I've finished".
  HARBOUR.bell = () => `<svg class="hb-bell-art" viewBox="0 0 100 104" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M22,12 Q50,-2 78,12" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M22,12 Q50,-2 78,12" fill="none" stroke="#a9622c" stroke-width="6.6" stroke-linecap="round"/>
    <g class="hb-bell-swing"><path d="M50,6 V20" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><g class="hb-clapper"><path d="M50,60 V84" stroke="${INK}" stroke-width="6"/><circle cx="50" cy="87" r="8.6" fill="#c0791b" ${line(3)}/></g>
    <path d="M50,15 C70,15 74,33 76,53 C77,66 82,70 89,76 Q91,83 82,83 L18,83 Q9,83 11,76 C18,70 23,66 24,53 C26,33 30,15 50,15 Z" fill="#ffc737" ${line(3.2)}/>
    <path d="M62,19 C72,28 71,45 74,57 C76,67 80,71 87,77 L66,77 C64,58 68,36 62,19 Z" fill="#dc8a1c" opacity=".75"/><path d="M35,57 C36,42 37,31 44,24" fill="none" stroke="#fff4bd" stroke-width="6" stroke-linecap="round"/><path d="M20,75 H80" stroke="#b46a14" stroke-width="2.8" stroke-linecap="round"/></g></svg>`;

  HARBOUR.still = (el, on = true) => {
    el.classList.toggle("hb-still", on);
    if (on) [el, ...el.querySelectorAll(".hb-scene")].forEach(s => s.classList.remove("is-cloud", "is-lighthouse", "is-whale", "is-barrel"));   // put any surprise away at once
  };
  HARBOUR.who = { dollop, twill, snick, fettle };
  HARBOUR.INK = INK; HARBOUR.hats = HATS;
})();
