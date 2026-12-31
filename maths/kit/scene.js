/* The harbour itself, and its ten-seat boats. Needs harbour.css; characters.js is not required.
 *
 *   const s = HARBOUR.scene(el, {time:'dawn|day|dusk|night', weather:'clear|fog'})
 *     el is a full-screen .hb-stage; the scenery slips in behind whatever is already there.
 *     s.set({time, weather})   s.still(true|false)   s.surprise('cloud'|'lighthouse'|'whale'|'barrel')   s.remove()
 *     Tapping the scenery sends a bubbling 'harbour:surprise' event, detail.name, so sounds can join in.
 *     The middle of the sea (about 46% to 78% down) and the middle of the quay are left quiet for counting.
 *
 *   const b = HARBOUR.boat({seats:10, flag:'7', glow:[9], colour:'#e8503f'})
 *     b.svg            the drawing (also what you get if you use b as a string)
 *     b.seat(i)        {x, y, w, h}: where Bob number i (0 to 9) goes, in % of the boat's box. Top row first, left to right.
 *     b.ratio          width / height of the box. b.flagAt  the flag's place, in %.
 *     seats:1 gives a dinghy.
 */
(function () {
  const HARBOUR = window.HARBOUR = window.HARBOUR || {};
  const INK = "#2b2250", SOFT = "#4c4378";
  const line = (w = 2.4, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const pic = (w, h, inner, fit = "xMidYMid meet") => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  let n = 0;
  // Dawn, dusk and night recolour the drawings themselves. CSS filters would be slower on an old iPad, and night should be blue, not brown.
  const LIGHT = { dawn: [1, .92, .96], dusk: [.88, .7, .84], night: [.36, .45, .9] };
  const tint = (art, time) => { const k = LIGHT[time]; return !k ? art : art.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (_, h) => "#" + (h.length === 3 ? h.replace(/./g, "$&$&") : h).match(/../g).map((c, i) => Math.round(parseInt(c, 16) * k[i]).toString(16).padStart(2, "0")).join("")); };

  // ------------------------------------------------------------ the town across the water
  function town() {
    const lit = [], o = line(2, SOFT);
    const win = (x, y, w = 9, h = 11) => { lit.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#5f83b8" ${line(1.5, SOFT)}/><path d="M${x + 1.8},${y + 4.6} l3,-3" stroke="#d9f0ff" stroke-width="1.7" stroke-linecap="round"/>`; };
    const house = (x, y, w, h, wall, roof, kind) => {
      const t = y - h, rh = w * .5, top = kind === "gable" ? `M${x - 4},${t + 2} L${x + w / 2},${t - rh} L${x + w + 4},${t + 2} Z` : `M${x - 4},${t + 2} L${x + 7},${t - rh * .62} L${x + w - 7},${t - rh * .62} L${x + w + 4},${t + 2} Z`;
      let s = `<rect x="${x + w * .68}" y="${t - rh * .9}" width="7" height="${rh * .7}" fill="#d9775c" ${o}/><rect x="${x}" y="${t}" width="${w}" height="${h}" fill="${wall}" ${o}/><path d="M${x + w - 7},${t} h7 v${h} h-7 Z" fill="${SOFT}" opacity=".16"/><path d="${top}" fill="${roof}" ${o}/>`;
      if (kind === "gable") s += `<circle cx="${x + w / 2}" cy="${t - rh * .32}" r="3.6" fill="#fff4d6" ${line(1.4, SOFT)}/>`;
      const cols = w > 40 ? 3 : 2, gap = w / cols;
      for (let r = 0; r * 20 + 24 < h + 6; r++) for (let c = 0; c < cols; c++) if (!(r * 20 + 40 > h && c === cols - 1)) s += win(x + gap * (c + .5) - 4.5, t + 8 + r * 20);
      return s + `<path d="M${x + w - gap * .5 - 5},${y} v-13 q5,-5 10,0 v13 Z" fill="${roof}" ${line(1.5, SOFT)}/>`;
    };
    const tree = (x, y, r) => `<path d="M${x},${y} v-${r}" ${line(3, "#6b4a45")}/><circle cx="${x}" cy="${y - r * 1.7}" r="${r}" fill="#6db26c" ${o}/><circle cx="${x - r * .3}" cy="${y - r * 2}" r="${r * .42}" fill="#a5d782" opacity=".8"/>`;
    const art = `<path d="M-20,262 V120 C40,70 100,66 160,40 C220,18 270,40 320,88 C390,128 450,140 510,186 C560,214 590,236 640,250 V262 Z" fill="#8fcf80" ${o}/>
      <path d="M-20,150 C60,110 130,120 200,92 C270,90 330,150 420,170 C480,190 540,230 600,250 L-20,262 Z" fill="#74b873" opacity=".75"/>
      <path d="M64,92 q12,-8 26,-10 M244,58 q14,6 26,18" fill="none" stroke="#c9ec9e" stroke-width="4" stroke-linecap="round"/>
      ${tree(24, 128, 13)}${tree(110, 88, 12)}${tree(278, 86, 13)}${tree(440, 168, 12)}${tree(476, 184, 10)}
      <g><path d="M170,100 V34 h30 v66 Z" fill="#fff1d8" ${o}/><path d="M193,34 h7 v66 h-7 Z" fill="${SOFT}" opacity=".16"/><path d="M165,36 L185,-8 L205,36 Z" fill="#5f7fc0" ${o}/><path d="M185,-8 v-12 M185,-20 l12,4 -12,4" fill="#ffc02e" ${o}/><circle cx="185" cy="52" r="8.6" fill="#fff" ${o}/><path d="M185,52 v-5.4 M185,52 l4,2" ${line(1.8, SOFT)}/>${win(180.5, 72, 9, 14)}</g>
      ${house(38, 156, 44, 38, "#ffd59a", "#c9604a", "wide")}${house(92, 140, 36, 42, "#ffb7a6", "#7a6bb0", "gable")}${house(212, 138, 38, 44, "#b9e3d5", "#c9604a", "gable")}${house(262, 150, 46, 36, "#fff0d2", "#5f7fc0", "wide")}${house(136, 152, 40, 46, "#c4d0fa", "#c9604a", "wide")}
      ${house(-10, 204, 42, 52, "#ff9c8c", "#5f7fc0", "gable")}${house(40, 202, 36, 40, "#fff3dc", "#c9604a", "wide")}${house(84, 200, 38, 54, "#f8df82", "#7a6bb0", "gable")}${house(130, 202, 46, 42, "#a5dccf", "#c9604a", "wide")}${house(184, 200, 36, 56, "#ffc4d6", "#5f7fc0", "gable")}${house(228, 202, 44, 44, "#ffe2b5", "#c9604a", "wide")}${house(280, 204, 36, 48, "#b8cbf6", "#7a6bb0", "gable")}${house(324, 206, 42, 38, "#ff9c8c", "#5f7fc0", "wide")}${house(376, 212, 34, 40, "#fff3dc", "#c9604a", "gable")}
      ${house(10, 244, 48, 36, "#b8cbf6", "#c9604a", "wide")}${house(66, 244, 36, 48, "#fff3dc", "#d1507a", "gable")}${house(110, 244, 44, 38, "#ff9c8c", "#7a6bb0", "wide")}${house(162, 244, 36, 44, "#a5dccf", "#c9604a", "gable")}${house(206, 244, 46, 36, "#f8df82", "#5f7fc0", "wide")}${house(262, 244, 36, 46, "#ffc4d6", "#c9604a", "gable")}${house(306, 244, 46, 34, "#fff3dc", "#7a6bb0", "wide")}${house(362, 244, 34, 42, "#ffd59a", "#5f7fc0", "gable")}${house(408, 245, 44, 32, "#a5dccf", "#c9604a", "wide")}${house(464, 246, 32, 34, "#ff9c8c", "#7a6bb0", "gable")}
      <path d="M-20,242 H520 Q548,244 560,262 H-20 Z" fill="#d9c7b4" ${o}/><path d="M0,252 h26 M44,250 h20 M90,253 h30 M150,250 h22 M200,253 h28 M262,250 h20 M310,253 h30 M372,250 h24 M424,253 h26 M480,251 h18" stroke="#a48f8c" stroke-width="2" stroke-linecap="round"/>
      <g ${line(1.8, SOFT)}><path d="M140,250 h44 l-7,12 h-30 Z" fill="#e8503f"/><path d="M160,250 v-32 l17,26 h-17" fill="#fff"/><path d="M330,250 h40 l-6,12 h-28 Z" fill="#2f9e8f"/><path d="M348,250 v-28 l-15,22 h15" fill="#ffe9a8"/></g>`;
    return [art, `<g fill="#ffd45e" stroke="#ffb13d" stroke-width="1.4">${lit.join("")}</g><g fill="#ffd45e" opacity=".22">${lit.filter((_, i) => i % 3 === 0).map(r => r.replace(/x="([-\d.]+)" y="([-\d.]+)".*rx="2"/, (_, x, y) => `x="${x - 7}" y="${y - 7}" width="23" height="25" rx="11"`)).join("")}</g>`];
  }

  // ------------------------------------------------------------ the lighthouse, and the puffin who lives in it
  const o = line();
  const puffin = `<g class="hb-puffin hb-pop"><path d="M66,196 C44,198 36,180 40,164 C42,150 54,144 66,146 Z" fill="${INK}" ${o}/><path d="M41,160 C44,150 60,150 66,160 V178 C56,182 44,178 41,168 Z" fill="#fff"/><path d="M44,160 q4,-7 9,0" fill="none" ${line(3)}/><ellipse cx="55" cy="169" rx="4.6" ry="3.2" fill="#ff8fae"/><path d="M45,163 C34,162 28,168 26,175 C36,180 44,178 48,171 Z" fill="#ff8a3d" ${o}/><path d="M37,164.6 L38,177" stroke="#ffd34d" stroke-width="3.4"/><path d="M44,186 C32,182 26,172 22,164 C20,176 28,190 42,193 Z" fill="${INK}" ${o}/></g>`;
  const lighthouse = `${puffin}
    <path d="M132,276 V236 h50 v40 Z" fill="#fff6e4" ${o}/><path d="M172,236 h10 v40 h-10 Z" fill="${INK}" opacity=".14"/><path d="M124,240 L138,216 H178 L192,240 Z" fill="#4f78bd" ${o}/><rect x="164" y="208" width="9" height="15" fill="#d9775c" ${o}/><rect x="152" y="248" width="14" height="14" rx="2" fill="#5f83b8" ${line(2)}/><path d="M159,248 v14 M152,255 h14" ${line(1.6)}/>
    <path d="M62,282 L76,94 H124 L138,282 Z" fill="#fffaf0" ${o}/>
    <path d="M73.6,126 H126.4 L129.4,166 H70.6 Z M67.4,208 H132.6 L135.6,248 H64.4 Z" fill="#ec4b42" ${o}/>
    <path d="M108,95 H124 L138,281 H112 Z" fill="${INK}" opacity=".15"/><path d="M83,104 L74,262" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>
    <path d="M88,282 v-20 q12,-16 24,0 v20 Z" fill="#3f6db5" ${o}/><circle cx="107" cy="271" r="1.8" fill="#ffc737"/><path d="M93,196 v-10 q7,-10 14,0 v10 Z M93,152 v-9 q7,-10 14,0 v9 Z" fill="#5f83b8" ${o}/>
    <rect x="80" y="56" width="40" height="34" fill="#bfe8f5" ${o}/><circle cx="100" cy="74" r="9" fill="#ffe27a" ${line(2)}/><path d="M92,56 v34 M108,56 v34" ${line(2)}/>
    <path d="M74,58 C78,40 90,32 100,30 C110,32 122,40 126,58 Z" fill="#ec4b42" ${o}/><path d="M112,38 C120,44 124,50 125,57 H114 Q116,46 112,38 Z" fill="${INK}" opacity=".18"/><path d="M83,51 q3,-9 11,-13" fill="none" stroke="#ffb3a6" stroke-width="3.6" stroke-linecap="round"/><path d="M100,30 V18" ${line(3)}/><circle cx="100" cy="17" r="4.4" fill="#ffc737" ${o}/>
    <path d="M64,90 H136 L130,101 H70 Z" fill="#46587f" ${o}/><path d="M66,90 V78 M80,90 V78 M120,90 V78 M134,90 V78 M64,78 H80 M120,78 H136" ${line(2)}/>
    <path d="M18,322 C20,302 34,300 42,290 C50,276 66,284 78,279 C98,272 118,284 134,277 C152,270 168,278 178,274 C194,270 206,282 214,322 Z" fill="#8d86a3" ${o}/><path d="M42,290 q12,8 28,4 M90,296 q14,-8 28,2 M140,290 q14,8 30,2" fill="none" ${line(2)} opacity=".5"/><path d="M34,304 C50,312 90,306 120,312 C150,306 180,312 208,304 L214,322 H18 Z" fill="${INK}" opacity=".2"/>
    <path d="M52,284 q-5,-9 -10,-9 M55,283 q0,-10 4,-13 M58,284 q5,-7 9,-7 M168,276 q-4,-9 -8,-9 M171,275 q1,-9 5,-11 M174,276 q5,-7 9,-6" fill="none" ${line(3, "#4f9a5b")}/>
    <path d="M8,320 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 q9,-9 18,0 v6 H8 Z" fill="#fff" opacity=".85"/>`;
  const lighthouseLit = `<defs><radialGradient id="GLOW"><stop offset="0" stop-color="#fff6b0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffee95" stop-opacity=".5"/><stop offset="1" stop-color="#ffee95" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="74" r="72" fill="url(#GLOW)"/><circle cx="100" cy="74" r="12" fill="#fffbe0"/><path d="M93,196 v-10 q7,-10 14,0 v10 Z M93,152 v-9 q7,-10 14,0 v9 Z" fill="#ffd45e" ${line(2)}/><rect x="152" y="248" width="14" height="14" rx="2" fill="#ffd45e" ${line(2)}/>`;

  // ------------------------------------------------------------ clouds, whale, quay and what stands on it
  const cloud = face => `<path d="M34,82 C10,84 4,58 26,52 C24,30 50,20 64,34 C74,8 116,8 124,34 C144,22 170,36 164,56 C188,58 188,84 164,83 Z" fill="var(--cloud)"/><path d="M34,82 C22,83 14,77 13,69 C40,78 60,70 78,74 C104,80 126,68 146,72 C160,74 172,70 178,64 C182,74 176,83 164,83 Z" fill="var(--cloud2)"/>` + (!face ? "" : `
    <g class="hb-rain hb-pop" fill="#8fd6ff" ${line(1.8)}>${[44, 72, 100, 128, 154].map((x, i) => `<path d="M${x},${80 + i % 2 * 9} q7,9 0,13 q-7,-4 0,-13 Z"/>`).join("")}</g>
    <path d="M34,82 C22,83 14,77 13,69 C40,78 60,70 78,74 C104,80 126,68 146,72 C160,74 172,70 178,64 C182,74 176,83 164,83 Z" fill="var(--cloud2)"/>
    <ellipse cx="70" cy="62" rx="6" ry="4" fill="#ff8fae" opacity=".55"/><ellipse cx="118" cy="62" rx="6" ry="4" fill="#ff8fae" opacity=".55"/>
    <g class="hb-cloud-face-a" fill="none" ${line(2.8)}><path d="M76,53 q5,5 10,0 M102,53 q5,5 10,0 M89,62 q5,4 10,0"/></g><g class="hb-cloud-face-b"><circle cx="81" cy="52" r="4.6" fill="${INK}"/><circle cx="107" cy="52" r="4.6" fill="${INK}"/><circle cx="82.6" cy="50.2" r="1.7" fill="#fff"/><circle cx="108.6" cy="50.2" r="1.7" fill="#fff"/><ellipse cx="94" cy="63" rx="4" ry="5" fill="#8c2440" ${line(2)}/></g>`);
  const whale = `<g class="hb-spout hb-pop" fill="none"><path d="M112,54 C112,36 108,22 94,20 C84,19 80,26 82,32 M112,54 C112,36 116,22 130,20 C140,19 144,26 142,32 M112,54 V22" ${line(11)}/><path d="M112,54 C112,36 108,22 94,20 C84,19 80,26 82,32 M112,54 C112,36 116,22 130,20 C140,19 144,26 142,32 M112,54 V22" stroke="#bdeeff" stroke-width="6" stroke-linecap="round"/></g>
    <path d="M18,58 C10,46 -2,50 -2,40 C10,34 22,38 27,48 C30,36 42,32 52,38 C50,48 38,48 34,60 C40,76 46,82 58,84 L50,122 C30,112 20,88 18,58 Z" fill="#4f86d9" ${o}/>
    <path d="M44,124 C44,78 72,52 112,52 C156,52 184,80 186,124 Z" fill="#5b95e8" ${o}/><path d="M72,124 C84,104 150,100 185,112 L186,124 Z" fill="#e6f4ff"/><path d="M96,108 v14 M116,105 v17 M136,104 v18 M156,105 v17" ${line(1.8, "#9dbde6")}/><path d="M70,78 q12,-16 32,-18" fill="none" stroke="#b5d6ff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="148" cy="84" r="6.6" fill="${INK}"/><circle cx="150.4" cy="81.4" r="2.6" fill="#fff"/><ellipse cx="138" cy="96" rx="7" ry="4.4" fill="#ff8fae" opacity=".7"/><path d="M156,97 q12,5 22,-4" fill="none" ${line(2.6)}/>`;
  const shade = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="8" fill="${INK}" opacity=".2"/>`;
  const barrel = `${shade(80, 217, 54)}${shade(188, 214, 40)}<path d="M150,206 a34,12 0 1,0 68,0 a34,12 0 1,0 -68,0" fill="#e9c27c" ${o}/><path d="M150,196 a34,12 0 1,0 68,0 a34,12 0 1,0 -68,0" fill="#f2d08e" ${o}/><path d="M152,186 a32,11 0 1,0 64,0 a32,11 0 1,0 -64,0" fill="#e9c27c" ${o}/><ellipse cx="184" cy="185" rx="15" ry="4.6" fill="#9a6a34" ${o}/><path d="M158,199 q8,5 14,6 M196,205 q12,-2 16,-6 M162,190 q6,4 12,5" fill="none" ${line(1.6)} opacity=".6"/>
    <ellipse cx="74" cy="112" rx="42" ry="12" fill="#3b241d" ${o}/>
    <g class="hb-lid hb-pop"><ellipse cx="74" cy="110" rx="44" ry="13" fill="#c98645" ${o}/><ellipse cx="74" cy="106" rx="44" ry="13" fill="#e2a55d" ${o}/><path d="M38,103 q36,-8 72,0 M34,109 q40,8 80,0" fill="none" stroke="#a9682f" stroke-width="2"/><circle cx="74" cy="104" r="5" fill="#a9682f" ${line(2)}/></g>
    <g class="hb-kitten hb-pop"><path d="M42,120 C40,96 56,92 74,92 C92,92 108,96 106,120 L104,150 H44 Z" fill="#ffa552" ${o}/><path d="M44,58 L40,30 L62,44 Z M104,58 L108,30 L86,44 Z" fill="#ffa552" ${o}/><path d="M46,50 L45,38 L55,45 Z M102,50 L103,38 L93,45 Z" fill="#ff9bb5"/><ellipse cx="74" cy="70" rx="35" ry="29" fill="#ffa552" ${o}/><path d="M74,42 v11 M64,43.6 l2,9 M84,43.6 l-2,9" ${line(4, "#d96f22")}/><path d="M80,98 C100,96 109,84 107,68 C103,84 92,91 76,92 Z" fill="#d96f22" opacity=".5"/>
      <ellipse cx="60" cy="68" rx="5.6" ry="6.6" fill="#1c1535"/><ellipse cx="88" cy="68" rx="5.6" ry="6.6" fill="#1c1535"/><circle cx="62" cy="65.4" r="2.3" fill="#fff"/><circle cx="90" cy="65.4" r="2.3" fill="#fff"/><ellipse cx="51" cy="79" rx="5" ry="3.4" fill="#ff7f9d" opacity=".7"/><ellipse cx="97" cy="79" rx="5" ry="3.4" fill="#ff7f9d" opacity=".7"/><path d="M70.6,76 h6.8 l-3.4,3.8 Z" fill="#e0457f" ${line(1.5)}/><path d="M74,80 q-5,6 -9,2 M74,80 q5,6 9,2" fill="none" ${line(2)}/><path d="M44,74 l-14,-3 M44,80 l-13,3 M104,74 l14,-3 M104,80 l13,3" ${line(1.5)}/>
      <ellipse cx="54" cy="113" rx="9" ry="8" fill="#ffd9b0" ${o}/><ellipse cx="94" cy="113" rx="9" ry="8" fill="#ffd9b0" ${o}/></g>
    <path d="M32,112 C36,126 112,126 116,112 C124,142 122,180 112,212 C104,222 44,222 36,212 C26,180 24,142 32,112 Z" fill="#d8954e" ${o}/><path d="M102,120 L116,113 C124,142 122,180 112,212 L98,218 C108,186 108,150 102,120 Z" fill="#9c5a2a" opacity=".5"/><path d="M54,122 C49,150 49,184 56,217 M76,123 C75,150 75,190 76,219 M96,121 C100,150 100,186 95,217" fill="none" stroke="#9c5a2a" stroke-width="2.4" stroke-linecap="round"/><path d="M27,140 C48,150 100,150 121,140 L121.6,151 C100,161 48,161 26.6,151 Z M28.4,182 C50,192 98,192 119.4,182 L117,193 C98,202 50,202 31,193 Z" fill="#7f8db0" ${o}/><path d="M38,128 q-4,20 -3,40" fill="none" stroke="#ffd9a0" stroke-width="4.6" stroke-linecap="round" opacity=".8"/>`;
  const crates = `${shade(152, 214, 68)}${shade(58, 215, 34)}<g><path d="M96,106 L200,106 L200,214 L96,214 Z" fill="#dda35a" ${o}/><path d="M96,142 H200 M96,178 H200" ${line(2)}/><path d="M96,106 h14 v108 h-14 Z M186,106 h14 v108 h-14 Z" fill="#f0bd76" ${o}/><path d="M112,212 L184,108" stroke="${INK}" stroke-width="15"/><path d="M112,212 L184,108" stroke="#f0bd76" stroke-width="10.4"/><path d="M200,106 l12,-8 v108 l-12,8 Z" fill="#a9682f" ${o}/><path d="M96,106 l12,-8 h104 l-12,8 Z" fill="#ffd694" ${o}/></g>
    <g><path d="M128,98 V66 h58 V98 Z" fill="#e2764f" ${o}/><path d="M124,56 h66 v13 h-66 Z" fill="#f28d63" ${o}/><path d="M176,69 h10 V98 h-10 Z" fill="${INK}" opacity=".18"/>
      <path d="M140,56 C136,40 134,34 136,24 M157,56 V18 M174,56 C178,42 180,36 178,26" fill="none" ${line(6.4)}/><path d="M140,56 C136,40 134,34 136,24 M157,56 V18 M174,56 C178,42 180,36 178,26" fill="none" ${line(3, "#5fae5b")}/><path d="M146,52 q-14,-2 -20,-14 q14,0 20,14 Z M168,52 q14,-2 22,-14 q-14,-1 -22,14 Z" fill="#6dbd64" ${line(2)}/>
      ${[[136, 20, "#ff6f91"], [157, 9, "#ffd34d"], [178, 21, "#fff"]].map(([x, y, c]) => `<g fill="${c}" ${line(2)}>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 7}" rx="5.4" ry="7" transform="rotate(${a} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="4.6" fill="${c === "#ffd34d" ? "#e2764f" : "#ffc02e"}"/></g>`).join("")}</g>
    <g><path d="M40,214 V170 q0,-6 -6,-8 q-4,-14 22,-14 q26,0 22,14 q-6,2 -6,8 V214 Z" fill="#46587f" ${o}/><path d="M62,214 V172 q0,-6 8,-10 q4,-4 0,-8 q12,3 8,8 q-6,2 -6,8 V214 Z" fill="${INK}" opacity=".35"/><path d="M42,158 q6,-5 14,-5" fill="none" stroke="#a9bcd8" stroke-width="4" stroke-linecap="round"/><path d="M36,184 q20,10 40,0 M36,194 q20,10 40,0" fill="none" ${line(10)}/><path d="M36,184 q20,10 40,0 M36,194 q20,10 40,0" fill="none" ${line(5.4, "#f2d08e")}/><path d="M36,214 q20,8 42,0" fill="none" ${line(2.4)}/></g>`;
  const deck = time => {
    // boards lying across, wider as they come nearer, so it reads as a floor and not a fence
    let s = "";
    [[18, 24, "#d99b58", [90, 250]], [42, 32, "#e2a964", [20, 190]], [74, 40, "#e9b574", [130, 300]], [114, 50, "#efbf80", [60, 225]]].forEach(([y, h, c, joints], i) => {
      s += `<rect y="${y}" width="320" height="${h}" fill="${c}"/><path d="M0,${y + h} H320" stroke="#7c4a2c" stroke-width="${2 + i * .5}"/><path d="M0,${y + 3.4} H320" stroke="#ffe3b2" stroke-width="2" opacity=".6"/>`;
      joints.forEach((x, k) => { s += `<path d="M${x},${y} v${h}" stroke="#7c4a2c" stroke-width="${2 + i * .4}"/><circle cx="${x - 8}" cy="${y + h / 2}" r="${1.6 + i * .3}" fill="#7c4a2c"/><circle cx="${x + 8}" cy="${y + h / 2}" r="${1.6 + i * .3}" fill="#7c4a2c"/><path d="M${(x + 34) % 250},${y + h * .55} q18,${k ? -5 : 5} 40,0 M${(x + 78) % 240},${y + h * .74} h${22 + i * 6}" fill="none" stroke="#bd8145" stroke-width="2" stroke-linecap="round"/>`; });
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" width="320" height="160">${s}<rect y="18" width="320" height="10" fill="${INK}" opacity=".16"/><rect x="-6" y="1.5" width="332" height="17" fill="#f3c588" stroke="${INK}" stroke-width="3"/><path d="M0,6 H320" stroke="#fff0cf" stroke-width="3"/><path d="M60,12 h40 M190,13 h54" stroke="#c98d4e" stroke-width="2" stroke-linecap="round"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(tint(svg, time))}")`;
  };

  const wave = (i, id) => {
    const step = [60, 100, 150, 240][i - 1], amp = [5, 9, 11, 13][i - 1]; let d = `M0,20`;
    for (let x = 0; x < 1200; x += step) d += ` c${step * .28},${-amp} ${step * .4},${-amp} ${step * .5},${-amp * .2} s${step * .3},${amp} ${step * .5},${amp * .2}`;
    return `<div class="hb-wave hb-wave-${i} hb-art">${pic(1200, 100, `<defs><linearGradient id="${id}w${i}" x1="0" y1="0" x2="0" y2="1"><stop offset=".42" style="stop-color:var(--w${i + 1})"/><stop offset="1" style="stop-color:var(--w${i + 1});stop-opacity:0"/></linearGradient></defs><path d="${d} V100 H0 Z" fill="url(#${id}w${i})"/><path d="${d}" fill="none" stroke="var(--glint)" stroke-opacity="${.3 + i * .08}" stroke-width="${1.2 + i * .7}" vector-effect="non-scaling-stroke"/>`, "none")}</div>`;
  };
  const NAMES = { cloud: "A sleepy cloud", lighthouse: "The lighthouse", whale: "The sea", barrel: "A barrel" };

  HARBOUR.scene = function (el, { time = "day", weather = "clear" } = {}) {
    const id = "hbs" + (++n), [t, lit] = town(), box = document.createElement("div");
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const sky = Array.from({ length: 46 }, () => `<circle cx="${(rnd() * 1000) | 0}" cy="${(rnd() * 300) | 0}" r="${(1 + rnd() * 2.2).toFixed(1)}" opacity="${(.5 + rnd() * .5).toFixed(2)}"/>`).join("") + [[130, 190], [420, 60], [800, 130]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0,-11 L2.6,-2.6 11,0 2.6,2.6 0,11 -2.6,2.6 -11,0 -2.6,-2.6 Z"/>`).join("");
    const glints = Array.from({ length: 34 }, (_, i) => { const y = i * 7 + 4, w = (12 + rnd() * 30) * (.5 + y / 190), x = 200 + (rnd() - .5) * (70 + y * 1.05); return `<ellipse cx="${x | 0}" cy="${y}" rx="${w | 0}" ry="${(1.4 + y / 90).toFixed(1)}" opacity="${(.85 - y / 420).toFixed(2)}"/>`; }).join("");
    box.className = "hb-scene";
    box.innerHTML = `
      <div class="hb-stars-sky hb-art">${pic(1000, 300, `<g fill="#fffbe6">${sky}</g>`, "xMidYMid slice")}</div>
      <div class="hb-orb hb-art"><div class="hb-crater">${pic(100, 100, `<g fill="#d9d2b8" opacity=".75"><circle cx="42" cy="43" r="4.4"/><circle cx="57" cy="55" r="5.6"/><circle cx="55" cy="38" r="2.6"/><circle cx="43" cy="59" r="2.8"/></g>`)}</div></div>
      <div class="hb-cloud hb-cloud-c hb-art">${pic(200, 100, cloud())}</div><div class="hb-cloud hb-cloud-b hb-art">${pic(200, 100, cloud())}</div>
      <div class="hb-far hb-art">${pic(1000, 100, `<path d="M0,100 V60 C120,20 200,30 300,56 C420,20 520,10 640,50 C740,30 860,14 1000,46 V100 Z" fill="var(--hill1)"/><path d="M380,100 C480,60 560,58 660,76 C760,46 880,44 1000,70 V100 Z" fill="var(--hill2)" opacity=".8"/>`, "none")}</div>
      <div class="hb-rainbow hb-art">${pic(400, 200, `<g fill="none" stroke-width="13">${["#ff6b6b", "#ffa94d", "#ffe066", "#69db7c", "#4dabf7", "#9775fa"].map((c, i) => `<path d="M${12 + i * 12},210 A${188 - i * 12},${188 - i * 12} 0 0 1 ${388 - i * 12},210" stroke="${c}"/>`).join("")}</g>`, "none")}</div>
      <div class="hb-cloud hb-cloud-a hb-art">${pic(200, 100, cloud(true))}</div>
      <div class="hb-sea hb-art"></div><div class="hb-glints hb-art">${pic(400, 240, `<g fill="var(--glint)">${glints}</g>`, "none")}</div>${wave(1, id)}
      <div class="hb-town hb-art" data-art="town"></div><div class="hb-town hb-town-lit hb-art">${pic(620, 260, lit, "xMinYMax meet")}</div>
      <div class="hb-light hb-art" data-art="light"></div><div class="hb-light hb-light-lit hb-art">${pic(200, 320, lighthouseLit.replace(/GLOW/g, id + "g"))}</div>
      <div class="hb-whale hb-art"><div class="hb-whale-in">${pic(200, 120, whale, "xMidYMax meet")}</div><div class="hb-splash hb-pop">${pic(200, 20, `<path d="M12,20 q-4,-12 9,-10 q5,-11 16,-3 q9,-9 18,0 q9,-9 18,0 q9,-8 18,0 q9,-9 18,0 q9,-8 18,0 q9,-9 18,0 q9,-8 18,0 q12,-5 13,3 q12,-1 6,10 Z" fill="#fff"/>`, "xMidYMax meet")}</div></div>
      ${wave(2, id)}${wave(3, id)}${wave(4, id)}<div class="hb-fog hb-fog-3"></div><div class="hb-fog hb-fog-1"></div><div class="hb-fog hb-fog-2"></div>
      <div class="hb-lamp hb-art"><div class="hb-beam"></div></div>
      <div class="hb-quay hb-art"></div><div class="hb-props-l hb-art" data-art="barrel"></div><div class="hb-props-r hb-art" data-art="crates"></div>
      ${Object.keys(NAMES).map(k => `<button type="button" tabindex="-1" class="hb-tap hb-tap-${k}" data-name="${k}" aria-label="${NAMES[k]}"></button>`).join("")}`;
    const ART = { town: pic(620, 260, t, "xMinYMax meet"), light: pic(200, 320, lighthouse), barrel: pic(222, 222, barrel, "xMinYMax meet"), crates: pic(222, 222, crates, "xMaxYMax meet") };
    const paint = time => { Object.keys(ART).forEach(k => { box.querySelector(`[data-art=${k}]`).innerHTML = tint(ART[k], time); }); box.querySelector(".hb-quay").style.backgroundImage = deck(time); };
    el.insertBefore(box, el.firstChild);
    const timers = {};
    const api = {
      el: box,
      set(p) { if (p.time && p.time !== box.dataset.time) { box.dataset.time = p.time; paint(p.time); } if (p.weather) box.dataset.weather = p.weather; return api; },
      still(on = true) { box.classList.toggle("hb-still", on); if (on) Object.keys(NAMES).forEach(k => box.classList.remove("is-" + k)); return api; },
      surprise(name) {
        if (!NAMES[name] || box.closest(".hb-still")) return api;       // nothing stirs while a child is counting
        box.classList.add("is-" + name); clearTimeout(timers[name]);
        timers[name] = setTimeout(() => box.classList.remove("is-" + name), 3600);
        box.dispatchEvent(new CustomEvent("harbour:surprise", { bubbles: true, detail: { name } }));
        return api;
      },
      remove() { Object.values(timers).forEach(clearTimeout); box.remove(); }
    };
    box.addEventListener("click", e => { const b = e.target.closest(".hb-tap"); if (b) api.surprise(b.dataset.name); });
    return api.set({ time, weather });
  };

  // ------------------------------------------------------------ the boat: two rows of five, every time
  HARBOUR.boat = function ({ seats = 10, flag, glow = [], colour = "#e8503f" } = {}) {
    const small = seats === 1, W = small ? 200 : 680, H = small ? 250 : 440, w = line(4);
    const at = i => small ? { cx: 100, cy: 150 } : { cx: 120 + (i % 5) * 100, cy: i < 5 ? 206 : 306 };
    const BW = 84, BH = 89.6;                                  // a Bob is 60 x 64
    const seat = i => { const { cx, cy } = at(i); return { x: (cx - BW / 2) / W * 100, y: (cy + 13 - BH) / H * 100, w: BW / W * 100, h: BH / H * 100 }; };
    const cushions = Array.from({ length: Math.min(10, Math.max(1, seats)) }, (_, i) => { const { cx, cy } = at(i), g = glow.includes(i); return `<g>${g ? `<ellipse class="hb-glow" cx="${cx}" cy="${cy - 6}" rx="52" ry="38" fill="#fff27a"/>` : ""}
      <path d="M${cx - 41},${cy} v9 q0,17 41,17 q41,0 41,-17 v-9 Z" fill="${g ? "#d98f00" : "#28488f"}" ${line(3.4)}/><ellipse cx="${cx}" cy="${cy}" rx="41" ry="16" fill="${g ? "#ffc737" : "#4f86e6"}" ${line(3.4)}/><path d="M${cx - 27},${cy - 5} q12,-6 28,-6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"/></g>`; }).join("");
    const foam = (x0, x1, y) => { let d = `M${x0},${y}`; for (let x = x0; x < x1; x += 40) d += " q10,-13 20,-3 t20,3"; return `<path d="${d} V${y + 14} Q${(x0 + x1) / 2},${y + 30} ${x0},${y + 14} Z" fill="#fff" opacity=".9"/><path d="M${x0 + 16},${y + 15} h50 M${x1 - 90},${y + 16} h60" stroke="#bfe8f5" stroke-width="5" stroke-linecap="round"/>`; };
    const flagArt = (mx, my, dir) => flag == null ? "" : `<g><path d="M${mx},${my + 96} V${my - 6}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M${mx},${my + 96} V${my - 6}" stroke="#d9a25a" stroke-width="5.4" stroke-linecap="round"/><path d="M${mx},${my} q${dir * 26},-9 ${dir * 52},0 t${dir * 50},0 V${my + 66} q${-dir * 26},9 ${-dir * 50},0 t${-dir * 52},0 Z" fill="#fffdf2" ${w}/><text x="${mx + dir * 51}" y="${my + 53}" text-anchor="middle" font-family="'Fredoka One',sans-serif" font-size="56" fill="${INK}">${String(flag).replace(/[<&]/g, "")}</text></g>`;
    const svg = small ? `<svg class="hb-boat" viewBox="0 0 ${W} ${H}" aria-hidden="true" overflow="visible" xmlns="http://www.w3.org/2000/svg">${flagArt(172, 14, -1)}
        <path d="M10,104 Q100,86 190,104 C192,150 172,206 146,226 H54 C28,206 8,150 10,104 Z" fill="${colour}" ${w}/><path d="M26,116 Q100,102 174,116 C174,146 166,172 156,186 H44 C34,172 26,146 26,116 Z" fill="#fbe3b4" ${w}/>${cushions}<path d="M38,206 Q100,216 162,206" fill="none" stroke="#fff3dc" stroke-width="7" stroke-linecap="round"/>${foam(20, 180, 222)}</svg>`
      : `<svg class="hb-boat" viewBox="0 0 ${W} ${H}" aria-hidden="true" overflow="visible" xmlns="http://www.w3.org/2000/svg">
        <g><path d="M66,110 V34 h62 V110 Z" fill="#fff3dc" ${w}/><path d="M66,50 h62 v22 h-62 Z" fill="${colour}" ${w}/><path d="M112,34 h16 V110 h-16 Z" fill="${INK}" opacity=".16"/><ellipse cx="97" cy="34" rx="35" ry="9" fill="#46587f" ${w}/><ellipse cx="97" cy="33" rx="23" ry="4" fill="${INK}"/></g>${flagArt(476, 10, 1)}
        <path d="M22,118 C20,102 34,98 50,100 L560,100 C606,100 630,78 640,58 C654,44 676,54 670,76 C666,190 640,330 574,404 Q564,414 546,414 L124,414 Q104,414 90,400 C46,350 26,232 22,118 Z" fill="${colour}" ${w}/>
        <path d="M670,76 C666,190 640,330 574,404 Q564,414 546,414 L420,414 C540,398 622,260 636,88 C644,70 660,60 670,76 Z" fill="${INK}" opacity=".17"/>
        <path d="M46,336 C180,352 480,352 634,322 L622,346 C480,374 180,374 56,358 Z" fill="#fff3dc" ${line(3)}/><path d="M66,372 C190,392 480,392 606,360 L574,404 Q564,414 546,414 L124,414 Q104,414 90,400 Z" fill="#28488f" ${line(3)}/>
        <path d="M52,116 L588,116 Q610,116 608,138 C606,210 600,270 590,320 Q587,334 570,334 L92,334 Q74,334 71,320 C58,264 48,206 44,136 Q42,116 52,116 Z" fill="#fbe3b4" ${w}/>
        <path d="M52,119 L588,119 Q606,119 605,138 L604,146 H47 L46,136 Q44,119 52,119 Z" fill="#c98d4e" opacity=".55"/><path d="M54,234 H600" stroke="#dcb478" stroke-width="7" stroke-linecap="round"/><path d="M54,230 H600" stroke="#fff6de" stroke-width="3" stroke-linecap="round"/>
        <path d="M32,112 C70,107 520,109 562,109 C606,109 636,92 648,64" fill="none" ${line(15)}/><path d="M32,112 C70,107 520,109 562,109 C606,109 636,92 648,64" fill="none" ${line(8.4, "#f0b565")}/>
        <circle cx="654" cy="62" r="13" fill="#ffc737" ${w}/><path d="M649,57 q3,-4 7,-4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
        ${cushions}<path d="M48,206 q-6,-40 -8,-70" fill="none" stroke="#ffb3a6" stroke-width="5" stroke-linecap="round" opacity=".7"/>${foam(60, 620, 408)}</svg>`;
    return { svg, seat, seats: Array.from({ length: seats }, (_, i) => seat(i)), ratio: W / H, flagAt: small ? { x: 35, y: 6, w: 51, h: 27 } : { x: 70, y: 2, w: 15, h: 15 }, toString: () => svg };
  };
})();
