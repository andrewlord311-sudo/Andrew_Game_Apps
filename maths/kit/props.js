/* The things of Tenpenny Harbour. Needs harbour.css; load after characters.js (it lends the hats).
 *
 *   HARBOUR.props.<name>(options)  ->  "<svg ...>" string. No ids, so use any number of each. The svg fills its box, so give the box
 *   the same proportions as the viewBox shown here [w x h]. Add label:'...' to any of them for a screen reader (never the answer).
 *   (.at lines give places to put things, in viewBox units.)
 *
 *   ALL     shell({kind:'scallop|spiral|auger|limpet|mussel'}) [80x80]
 *   HIDING  blanket({w:300, h:150, lumps:3, state:'still|wriggle|giggle', boots:0, colour}) [w x h]   Bobs sit 100 apart in a boat. lumps is only decoration: do not let it give the answer.
 *   ROPES   ropes({w:400, h:260, top:[left y, right y], foot:[left y, right y], level}) [w x h]       foot:null for one rope. level:true adds a gold glow and bows.
 *           ropes.at(options, t, 'top|foot')  -> {x, y, angle} for somebody standing t (0 to 1) of the way along
 *           teacup({spill, steam}) [90x80]
 *   SAIL    sign({wheels:[null|0-9.., tens, ones], glow:1}) [360x250]   any text fits a wheel, 13 too. sign.at(i, wheels) -> {x, y, w, h}. null leaves a wheel out.
 *           pontoon({pads:9, tip:0}) [580x260]   pontoon.at(i) -> {x, y}, the middle of a pad; rows of five, 100 apart, like a boat
 *           tenboat({colour}) [120x78]   a small, bold, full boat: one ten, still countable at 90 px wide. For HARBOUR.place 'bay' moorings.
 *   JETTY   plank({text | shell | shape, turn, state:'still|afloat|lit|gap'}) [100x140]   post() [50x170]   fog({w:400, h:160}) [w x h]
 *   SHARE   biscuit({bitten}) [70x70]   plate({w:220}) [w x w*0.7]   plate.at(i, n, w) -> {x, y, d}: middle and width for biscuit i of n, so none overlap (n to 12)
 *           tray({rows:2, cols:5, fill:10}) [cols*76+44 x rows*76+44]   tray.at(row, col) -> {x, y}
 *   CAKE    cake({shape:'circle|square|rectangle', parts:4, cut:'slices|strips|rows|grid|corners', apart:0, taken:[], gone:[], only, turn:0, plate:true}) [circle, square 260x280, rectangle 380x240]
 *             seen from above, so the parts are truly equal. taken = strawberries on top; gone = dotted space; only:i = that one part, in its place (to drag, or lay on another)
 *             circle: slices. square, rectangle: strips, rows, grid (4), corners (2 or 4, along the diagonals)
 *           ribbon({cm:12, unit:30, parts:1, apart:0, taken:[], gone:[], ticks:true}) [cm*unit+apart*(parts-1)+20 x 100]
 *   SHOP    coin(value | {value, fit}) [120x120]   value '1p 2p 5p 10p 20p 50p £1 £2'. Drawn in true proportion to each other; fit:true fills the box instead.
 *           note({value:'£5|£10|£20|£50'}) [240x130]   hat({kind:'bobble|rain|captain|party|bow', price, half}) [80x100]
 *           shop({part:'all|back|front'}) [440x360]   stand the shopkeeper between back and front. shop.at(i) -> {x, y}: the foot of hat i (0 to 4) on the shelf
 *   CLOCK   clock({h, m, hands:true, minutes}) [300x300]   the hour hand creeps with m. minutes:true writes 0 to 55 outside. Turn .hb-hand-h and .hb-hand-m with style.transform = 'rotate(..deg)', or drag
 *           hand({kind:'hour|minute', turn:0}) [300x300]: one hand on its own, to lay over clock({hands:false})     ferry({h, m}) [360x240]
 *   SHAPES  shape({kind, size:1, turn:0, colour, hole}) [200x200]   circle triangle square rectangle pentagon hexagon, right-triangle, odd-hexagon, semicircle
 *           shape.corners(kind, size, turn) -> [[x, y]...]            hole:true is the dotted gap it belongs in
 *           solid({kind:'cube|cuboid|pyramid|cylinder|sphere', view:0|1|2, hidden:true, corners}) [200x200]   corners:true puts a bead on each
 *           leak({kind}) [240x260]   snail({flag, turn}) [130x100]   flag({text}) [50x70]   print({kind}) [200x160]   any flat shape, or a solid: cube, cuboid, pyramid, cylinder show each different face they can leave
 *   STEER   rowboat({turn:0, fettle:true}) [180x180]   from above, bows up; red mitten on his right hand. .hb-rowhat can keep turning.
 *           buoy() [90x130]   chest({open}) [150x130]   card({move:'forward|back', n:1} | {turn:1-4, way:'clock|anti'} | {place:'above|below|left|right|between'}) [130x170]
 *   CATCH   fish({kind:'herring|plaice|puffer|angel', half}) [140x100]   boot() [140x100]   crate({w:160, h:130, fish}) [w x h]
 *           tally({n:7}) [300x120 up to 10, 300x210 up to 20]   trophy() [130x160]
 */
(function () {
  const HARBOUR = window.HARBOUR = window.HARBOUR || {}, P = HARBOUR.props = {};
  const INK = "#2b2250", FONT = `font-family="'Fredoka One','Arial Rounded MT Bold',sans-serif"`;
  const line = (w = 3, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const o = line(), none = `fill="none"`;
  const esc = s => String(s).replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]);
  const r1 = n => Math.round(n * 10) / 10, rad = d => d * Math.PI / 180;
  const pic = (name, w, h, inner, p = {}) => `<svg class="hb-prop hb-p-${name}" viewBox="0 0 ${r1(w)} ${r1(h)}" ${p && p.label ? `role="img" aria-label="${esc(p.label)}"` : 'aria-hidden="true"'} overflow="visible" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const text = (x, y, size, s, more = `fill="${INK}"`) => `<text x="${r1(x)}" y="${r1(y + size * .35)}" text-anchor="middle" ${FONT} font-size="${size}" ${more}>${esc(s)}</text>`;
  const poly = pts => "M" + pts.map(p => r1(p[0]) + "," + r1(p[1])).join(" L") + " Z";
  const shine = (d, w = 4, a = .7) => `<path d="${d}" ${none} stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${a}"/>`;
  const shade = (d, a = .15) => `<path d="${d}" fill="${INK}" opacity="${a}"/>`;
  // a stroke with an ink edge: rope, pole, handle
  const tube = (d, w, c, ink = 6) => `<path d="${d}" ${none} ${line(w + ink)}/><path d="${d}" ${none} ${line(w, c)}/>`;
  const dash = `fill="#fff" fill-opacity=".35" ${line(3.4)} stroke-dasharray="9 8"`;
  // Round off the corners of a polygon a little, as if cut from painted wood
  function soft(pts, r = 5) {
    return pts.map((p, i) => {
      const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
      const to = q => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(r / d, .5); return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k].map(r1).join(","); };
      return `${i ? "L" : "M"}${to(a)} Q${r1(p[0])},${r1(p[1])} ${to(b)}`;
    }).join(" ") + " Z";
  }
  const area = pts => pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const mid = pts => [0, 1].map(k => pts.reduce((s, p) => s + p[k], 0) / pts.length);

  // ============================================================ SHELLS: five outlines nobody could muddle
  const SHELL = {
    scallop: `<path d="M30,62 L24,72 H56 L50,62 Z" fill="#f0708c" ${o}/><path d="M40,68 C16,62 4,42 10,28 Q16,18 23,20 Q27,9 40,10 Q53,9 57,20 Q64,18 70,28 C76,42 64,62 40,68 Z" fill="#ff9aa9" ${o}/><path d="M40,64 V20 M36,63 Q24,46 24,28 M44,63 Q56,46 56,28 M32,61 Q16,50 14,36 M48,61 Q64,50 66,36" ${none} ${line(2.6, "#d9486b")}/>${shine("M18,28 q3,-3 5,-2 M31,16 q5,-2 9,-2")}`,
    spiral: `<path d="M8,58 C0,30 18,8 42,8 C66,8 78,28 72,48 C68,64 52,70 34,69 L10,70 Q4,68 8,58 Z" fill="#ffc861" ${o}/><path d="M12,66 C30,62 58,62 60,42 C61,26 46,20 36,25 C26,30 27,44 37,46 C46,47 48,37 41,35" ${none} ${line(3.4, "#b4611f")}/><path d="M22,20 l6,7 M43,9 l-1,9 M62,19 l-6,6 M72,38 l-9,1" ${line(2.6, "#e2933a")}/>${shine("M14,38 q4,-12 12,-18")}`,
    auger: `<path d="M40,3 C46,18 60,46 60,60 C60,72 50,77 40,77 C28,77 20,72 20,60 C20,46 34,18 40,3 Z" fill="#b99bf0" ${o}/><path d="M34,19 Q42,23 47,18 M29,32 Q42,39 52,30 M24,45 Q40,55 57,44" ${none} ${line(3, "#6c49b5")}/><path d="M34,75 Q31,60 45,58 Q57,57 58,64" fill="#6c49b5" ${line(2.4)}/>${shine("M31,40 l3,-8 M26,55 l1,-4")}`,
    limpet: `<path d="M40,12 Q48,12 52,22 L75,58 Q78,66 70,66 q-5,7 -10,1 q-5,7 -10,1 q-5,7 -10,1 q-5,6 -10,-1 q-5,6 -10,-1 q-5,6 -10,-1 Q2,66 5,58 L28,22 Q32,12 40,12 Z" fill="#8fdc9d" ${o}/><path d="M29,24 Q40,31 51,24 M20,38 Q40,49 60,38 M12,51 Q40,64 68,51" ${none} ${line(4.6, "#2f9e6f")}/>${shine("M20,47 l11,-20")}`,
    mussel: `<path d="M66,8 C74,26 66,56 40,70 C24,78 8,72 7,58 C6,40 38,14 66,8 Z" fill="#4c7fd6" ${o}/><path d="M64,12 C58,34 40,56 12,64 M65,11 C46,24 24,40 14,54" ${none} ${line(2.8, "#274a99")}/><path d="M66,8 C74,26 66,56 40,70 C58,50 64,30 66,8 Z" fill="${INK}" opacity=".22"/>${shine("M16,48 Q28,32 42,23", 4.6)}`
  };
  P.shells = Object.keys(SHELL);
  P.shell = ({ kind = "scallop", ...p } = {}) => pic("shell", 80, 80, SHELL[kind] || SHELL.scallop, p);

  // ============================================================ WHO'S HIDING
  P.blanket = ({ w = 300, h = 150, lumps = 3, state = "still", boots = 0, colour = "#e8568a", ...p } = {}) => {
    const n = Math.max(1, lumps), s = (w - 24) / n, top = 34, low = h - 20, rise = i => (i * 7) % 3 * 6;
    let d = `M12,${top + 26}`;
    for (let i = 0; i < n; i++) { const x = 12 + i * s, y = 12 + rise(i), end = i === n - 1; d += ` C${r1(x + s * .12)},${y - 6} ${r1(x + s * .88)},${y - 8} ${r1(x + s)},${end ? top + 26 : top + 10}`; }
    const waves = Math.max(3, Math.round(w / 46)), ws = (w - 8) / waves;
    d += ` C${w - 8},${h * .6} ${w - 6},${h * .75} ${w - 4},${low}`;
    for (let i = 0; i < waves; i++) d += ` q${r1(-ws / 2)},${i % 2 ? 20 : 26} ${r1(-ws)},0`;
    d += ` C6,${h * .75} 8,${h * .6} 12,${top + 26} Z`;
    // patches sit well inside the edge, tilted like a hand-made quilt
    const cols = Math.max(2, Math.round(w / 62)), cw = (w - 40) / cols, rows = Math.max(1, Math.round((h - 70) / 48)), ch = (h - 78) / rows, C = ["#ffd45e", "#7fd8cc", "#ffb0c8", "#8fb8ff"];
    let patches = "";
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if ((r + c) % 2 || (state === "giggle" && Math.abs(20 + (c + .5) * cw - w / 2) < 60)) continue; const x = 20 + c * cw + 5, y = 50 + r * ch + 3; patches += `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(cw - 10)}" height="${r1(ch - 6)}" rx="8" fill="${C[(r * 3 + c) % 4]}" ${line(2.2)} transform="rotate(${(c * 5 + r * 3) % 7 - 3} ${r1(x + cw / 2)} ${r1(y + ch / 2)})"/><path d="M${r1(x + cw / 2 - 11)},${r1(y + ch / 2 - 3)} l12,0 M${r1(x + cw / 2 - 5)},${r1(y + ch / 2 - 9)} v12" ${line(2.4, "#fff")} opacity=".9"/>`; }
    const folds = Array.from({ length: n - 1 }, (_, i) => `M${r1(12 + (i + 1) * s)},${top + 12} q${i % 2 ? 5 : -5},14 ${i % 2 ? -2 : 3},24`).join(" ");
    const shoe = i => { const x = w * (i + .7) / (boots + .4); return `<g ${line()}><path d="M${r1(x - 9)},${h - 24} v18 h-9 q-8,1 -8,10 q0,5 6,5 h23 v-33 Z" fill="#fff"/><path d="M${r1(x - 26)},${h + 5} h32" ${line(4)}/></g>`; };
    const face = state === "giggle" ? `<g><ellipse cx="${w / 2}" cy="${h * .5}" rx="50" ry="30" fill="${colour}"/><path d="M${w / 2 - 29},${h * .47} q9,-13 18,0 M${w / 2 + 11},${h * .47} q9,-13 18,0" ${none} ${line(4)}/><path d="M${w / 2 - 12},${h * .54} q12,-3 24,0 q-1,16 -12,16 q-11,0 -12,-16 Z" fill="#8c2440" ${o}/><ellipse cx="${w / 2 - 34}" cy="${h * .57}" rx="8" ry="5" fill="#ffd0dc" opacity=".8"/><ellipse cx="${w / 2 + 34}" cy="${h * .57}" rx="8" ry="5" fill="#ffd0dc" opacity=".8"/></g>` : "";
    const giggles = state === "giggle" ? `<path d="M${w * .2},-2 l-7,-13 M${w * .31},-8 l-2,-13 M${w * .8},-2 l7,-13 M${w * .69},-8 l2,-13" ${line(4)}/>` : "";
    return pic("blanket", w, h, `${Array.from({ length: boots }, (_, i) => shoe(i)).join("")}<g class="hb-quilt hb-quilt-${state}"><path d="${d}" fill="${colour}" ${line(4)}/>${patches}<path d="${folds}" ${none} ${line(3.4, "#a82f63")}/>${shine(Array.from({ length: n }, (_, i) => `M${r1(12 + i * s + s * .26)},${33 + rise(i)} q${r1(s * .1)},-7 ${r1(s * .22)},-8`).filter((_, i) => state !== "giggle" || n < 3 || Math.abs(i - (n - 1) / 2) > .6).join(" "), 5, .65)}<path d="M14,${low - 9} Q${w / 2},${low - 1} ${w - 14},${low - 9}" ${none} ${line(3, "#ffe3ec")} stroke-dasharray="9 9"/>${face}</g>${giggles}`, p);
  };

  // ============================================================ TWO ROPES
  function rope(x1, y1, x2, y2, glow) {
    const len = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, n = Math.round(len / 15);
    let twist = ""; for (let i = 1; i < n; i++) twist += `M${r1(len * i / n - 4)},5 q3,-2 8,-10 `;
    return `<g transform="translate(${r1(x1)} ${r1(y1)}) rotate(${r1(a)})">${glow ? `<path d="M0,0 H${r1(len)}" stroke="#fff27a" stroke-width="36" stroke-linecap="round" opacity=".95"/>` : ""}<path d="M0,0 H${r1(len)}" ${line(17)}/><path d="M0,0 H${r1(len)}" ${line(11, "#e9b66c")}/><path d="${twist}" ${none} ${line(2.6, "#8f5a2a")}/><path d="M2,-3.500 H${r1(len - 2)}" stroke="#fff3cf" stroke-width="2" opacity=".7"/></g>`;
  }
  const knot = (x, y) => `<g transform="translate(${x} ${r1(y)})"><path d="M-3,8 q-8,14 -4,24 M4,8 q6,12 2,22" ${none} ${line(9)}/><path d="M-3,8 q-8,14 -4,24 M4,8 q6,12 2,22" ${none} ${line(4.400, "#e9b66c")}/><circle r="13" fill="#e9b66c" ${o}/><path d="M-8,-4 q8,-5 15,3 M-7,5 q8,-4 13,3" ${none} ${line(2.6, "#8f5a2a")}/></g>`;
  const bow = (x, y) => `<g transform="translate(${r1(x)} ${r1(y)})"><path d="M0,0 L-19,-11 Q-24,0 -18,11 Z M0,0 L19,-11 Q24,0 18,11 Z" fill="#ff5d8f" ${o}/><circle r="6" fill="#d93a70" ${line(2.6)}/></g>`;
  const ends = ({ w = 400, h = 260, top = [40, 40], foot }) => ({ w, h, top, foot: foot === undefined ? [h - 40, h - 40] : foot });
  P.ropes = (p = {}) => { const { w, h, top, foot } = ends(p), all = [top, foot].filter(Boolean); return pic("ropes", w, h, all.map(([a, b]) => rope(16, a, w - 16, b, p.level) + knot(16, a) + knot(w - 16, b)).join("") + (p.level ? bow(w / 2, top[0] + 4) : ""), p); };
  P.ropes.at = (p, t, which = "top") => { const e = ends(p), [a, b] = e[which]; return { x: 16 + (e.w - 32) * t, y: a + (b - a) * t - 8, angle: Math.atan2(b - a, e.w - 32) * 180 / Math.PI }; };
  P.teacup = ({ spill, steam = true, ...p } = {}) => pic("teacup", 90, 80, `${steam && !spill ? `<path class="hb-steam" d="M34,20 q-6,-8 0,-15 M50,20 q-6,-8 0,-15" ${none} ${line(4, "#fff")} opacity=".9"/>` : ""}<g ${spill ? 'transform="rotate(-38 45 50)"' : ""}><ellipse cx="42" cy="70" rx="36" ry="7" fill="#e6f0ff" ${o}/>${tube("M66,36 q17,-3 15,10 q-3,12 -19,12", 5, "#fffdf4")}<path d="M12,28 H72 C72,52 62,68 50,69 H34 C22,68 12,52 12,28 Z" fill="#fffdf4" ${o}/>${shade("M62,30 H72 C72,52 62,68 50,69 H42 C56,62 62,48 62,30 Z")}<ellipse cx="42" cy="28" rx="30" ry="7" fill="#a4602f" ${o}/><path d="M24,46 q5,6 10,0 t10,0 t10,0" ${none} ${line(3.4, "#3f8fdc")}/></g>${spill ? `<path d="M8,48 q-9,14 0,18 q9,-4 0,-18 Z M22,58 q-6,10 0,13 q6,-3 0,-13 Z" fill="#a4602f" ${line(2.400)}/>` : ""}`, p);

  // ============================================================ FILL AND SAIL
  const wheelX = wheels => { const on = wheels.map((v, i) => [v, i]).filter(a => a[0] != null), gap = 100; return on.map(([v, i], k) => ({ v, i, x: 180 + (k - (on.length - 1) / 2) * gap })); };
  P.sign = ({ wheels = [null, 0, 0], glow, ...p } = {}) => {
    const kinds = [["#8a63d2", "#efe6ff"], ["#e8503f", "#fff0e6"], ["#e09a00", "#fffbe0"]];
    // little pictures over the wheels: a hundred is a stack of boats, a ten is a boat, a one is a Bob
    const boat = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-24,-5 H24 L17,10 H-17 Z" fill="#e8503f" ${line(3 / k)}/><g fill="#ffd02e" stroke="${INK}" stroke-width="${1.6 / k}">${[0, 1, 2, 3, 4].map(i => `<circle cx="${-15 + i * 7.5}" cy="-8" r="4"/>`).join("")}</g></g>`;
    const icon = (i, x) => i === 2 ? `<circle cx="${x}" cy="47" r="12" fill="#ffd02e" ${o}/><path d="M${x - 5},46 v1 M${x + 5},46 v1" ${line(4)}/><path d="M${x - 4},52 q4,3 8,0" ${none} ${line(2.4)}/>` : i === 1 ? boat(x, 49) : boat(x, 40, .62) + boat(x - 15, 55, .62) + boat(x + 15, 55, .62);
    return pic("sign", 360, 250, `${tube("M60,60 V246 M300,60 V246", 15, "#b9793f")}<path d="M20,34 Q18,18 34,18 Q180,8 326,18 Q342,18 340,34 L344,196 Q344,212 328,212 Q180,220 32,212 Q16,212 17,196 Z" fill="#d99a55" ${line(4)}/><path d="M34,206 Q180,213 328,206 Q338,205 338,196 L337,182 Q180,196 23,182 L23,196 Q23,205 34,206 Z" fill="${INK}" opacity=".15"/><path d="M40,30 Q90,25 130,25 M34,120 q3,20 0,40 M328,100 q-4,24 0,40" ${none} ${line(3, "#f6cd92")}/>
      ${wheelX(wheels).map(({ v, i, x }) => { const [c, pale] = kinds[i], s = String(v), num = s !== "" && !isNaN(v), up = num ? (+v + 1) % 10 : "", dn = num ? (+v + 9) % 10 : "", big = s.length > 1 ? 54 : 74;
        return `<g class="hb-wheel" data-wheel="${i}">${icon(i, x)}${glow === i ? `<rect x="${x - 50}" y="62" width="100" height="142" rx="26" fill="#fff27a" class="hb-glow"/>` : ""}<rect x="${x - 42}" y="70" width="84" height="126" rx="20" fill="${c}" ${line(4)}/><rect x="${x - 34}" y="80" width="68" height="106" rx="12" fill="${pale}" ${o}/>
          <svg x="${x - 32.5}" y="82" width="65" height="102" viewBox="0 0 65 102">${+v < 10 && num ? text(32.5, 0, 36, up, `fill="${INK}" opacity=".28"`) + text(32.5, 102, 36, dn, `fill="${INK}" opacity=".28"`) : ""}<path d="M0,0 H65 V7 H0 Z M0,95 H65 V102 H0 Z" fill="${INK}" opacity=".12"/></svg>${text(x, 133, big, s)}</g>`; }).join("")}
      <circle cx="34" cy="32" r="4" fill="#8f5a2a"/><circle cx="326" cy="32" r="4" fill="#8f5a2a"/><circle cx="31" cy="200" r="4" fill="#8f5a2a"/><circle cx="329" cy="200" r="4" fill="#8f5a2a"/>`, p);
  };
  P.sign.at = (i, wheels = [null, 0, 0]) => { const f = wheelX(wheels).find(a => a.i === i); return f && { x: f.x - 42, y: 70, w: 84, h: 126 }; };
  P.pontoon = ({ pads = 9, tip = 0, ...p } = {}) => {
    const rows = Math.ceil(pads / 5), H = 60 + rows * 100, pad = i => { const { x, y } = P.pontoon.at(i); return `<ellipse cx="${x}" cy="${y + 7}" rx="41" ry="19" fill="#1d7168" ${line(3.4)}/><ellipse cx="${x}" cy="${y}" rx="41" ry="18" fill="#4fc2ae" ${line(3.4)}/>${shine(`M${x - 26},${y - 6} q12,-6 27,-6`)}`; };
    const float = x => `<path d="M${x},${H - 34} h64 v10 q0,18 -18,18 h-28 q-18,0 -18,-18 Z" fill="#3f8fdc" ${line(3.4)}/>${shine(`M${x + 11},${H - 26} v7`)}`;
    return pic("pontoon", 580, H, `<g ${tip ? `transform="rotate(${tip} 290 ${H - 20})"` : ""}>${float(50)}${float(258)}${float(466)}<path d="M20,${H - 56} H560 V${H - 34} q0,8 -8,8 H28 q-8,0 -8,-8 Z" fill="#a9682f" ${line(4)}/><path d="M44,22 H536 L562,${H - 58} H18 Z" fill="#f0c07a" ${line(4)}/><path d="M${Array.from({ length: rows * 2 - 1 }, (_, i) => { const k = (i + 1) / (rows * 2), y = 22 + (H - 80) * k; return `${r1(48 - 26 * k)},${r1(y)} H${r1(532 + 26 * k)}`; }).join(" M")}" ${line(2.6, "#c98d4e")}/>${Array.from({ length: pads }, (_, i) => pad(i)).join("")}</g><path d="M10,${H - 5} q14,-13 28,-3 t28,3 M250,${H - 3} q14,-13 28,-3 t28,3 M510,${H - 5} q14,-13 28,-3 t28,3" ${none} ${line(6, "#fff")}/>`, p);
  };
  P.pontoon.at = i => ({ x: 90 + (i % 5) * 100, y: 66 + Math.floor(i / 5) * 88 });

  // ============================================================ FLAT SHAPES. One table of corners serves the pieces, holes, leaks, planks and the snail.
  const ring = (n, r = 78, a0 = -90) => Array.from({ length: n }, (_, i) => [100 + r * Math.cos(rad(a0 + i * 360 / n)), 100 + r * Math.sin(rad(a0 + i * 360 / n))]);
  const SHAPE = {
    circle: ring(48), triangle: ring(3, 84).map(([x, y]) => [x, y + 18]), square: [[34, 34], [166, 34], [166, 166], [34, 166]], rectangle: [[16, 56], [184, 56], [184, 144], [16, 144]],
    pentagon: ring(5, 82).map(([x, y]) => [x, y + 6]), hexagon: ring(6, 82, 0), "right-triangle": [[34, 34], [166, 166], [34, 166]],
    "odd-hexagon": [[40, 30], [128, 44], [178, 90], [150, 164], [74, 146], [18, 104]], semicircle: Array.from({ length: 25 }, (_, i) => [100 + 80 * Math.cos(Math.PI + i * Math.PI / 24), 138 + 80 * Math.sin(Math.PI + i * Math.PI / 24)])
  };
  const TINT = { circle: "#ff8fc0", triangle: "#ff8a5c", square: "#5aa9f0", rectangle: "#ffd34d", pentagon: "#b99bf0", hexagon: "#5cc9a7", "right-triangle": "#ff8a5c", "odd-hexagon": "#5cc9a7", semicircle: "#ff8fc0" };
  const round = k => k === "circle" || k === "semicircle";
  const spin = (pts, a, s = 1, [cx, cy] = [100, 100]) => { const c = Math.cos(rad(a)) * s, n = Math.sin(rad(a)) * s; return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * n, cy + (x - cx) * n + (y - cy) * c]); };
  const pathOf = (kind, turn, size) => { const pts = spin(SHAPE[kind] || SHAPE.square, turn, size); return round(kind) ? poly(pts) : soft(pts, 3); };
  P.shapes = Object.keys(SHAPE);
  P.shape = ({ kind = "square", size = 1, turn = 0, colour, hole, ...p } = {}) => {
    const d = pathOf(kind, turn, size), pts = spin(SHAPE[kind] || SHAPE.square, turn, size), [cx, cy] = mid(pts), inset = pts.map(([x, y]) => [cx + (x - cx) * .8, cy + (y - cy) * .8]);
    // the gleam runs along whichever edge faces the light, so it still looks right when the piece is turned
    let best = 0, top = 1e9; inset.forEach((q, i) => { const n = inset[(i + 1) % inset.length], v = q[0] + n[0] + (q[1] + n[1]) * 1.4; if (v < top && Math.hypot(q[0] - n[0], q[1] - n[1]) > 40) { top = v; best = i; } });
    const a = inset[best], b = inset[(best + 1) % inset.length], at = t => `${r1(a[0] + (b[0] - a[0]) * t)},${r1(a[1] + (b[1] - a[1]) * t)}`;
    return pic("shape", 200, 200, hole ? `<path d="${d}" ${dash}/>` : `<path d="${d}" transform="translate(0 7)" fill="${INK}" ${line(5)}/><path d="${d}" fill="${colour || TINT[kind]}" ${line(5)}/>${round(kind) ? shine("M" + inset.slice(...(kind === "circle" ? [37, 45] : [4, 12])).map(q => q.map(r1).join(",")).join(" L"), 8) : shine(`M${at(.12)} L${at(.62)} M${at(.8)} L${at(.86)}`, 7)}`, p);
  };
  P.shape.corners = (kind, size = 1, turn = 0) => round(kind) ? [] : spin(SHAPE[kind], turn, size);

  P.tenboat = ({ colour = "#e8503f", ...p } = {}) => pic("tenboat", 120, 78, `<path d="M3,10 Q1,4 8,4 H112 Q119,4 117,11 C115,40 108,60 100,70 Q97,74 91,74 H29 Q23,74 20,70 C12,60 5,40 3,10 Z" fill="${colour}" ${line(3)}/><path d="M19,63 H101 L97,69 Q95,72 90,72 H30 Q25,72 23,69 Z" fill="#fff3dc"/>
    <path d="M9,9 H111 C110,30 106,44 102,53 Q101,56 97,56 H23 Q19,56 18,53 C14,44 10,30 9,9 Z" fill="#28488f" ${line(2)}/>${Array.from({ length: 10 }, (_, i) => { const x = i < 5 ? 20 + i * 20 : 25 + (i - 5) * 17.5, y = i < 5 ? 20.5 : 43, r = i < 5 ? 8.8 : 8; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd02e" ${line(1.8)}/><path d="M${x - 3},${y - 2} v1.6 M${x + 3},${y - 2} v1.6" ${line(2.3)}/><path d="M${x - 2.8},${y + 3} q2.8,2.600 5.600,0" ${none} ${line(1.500)}/>`; }).join("")}<path d="M6,74 q7.700,-6 15.400,0 t15.400,0 t15.400,0 t15.400,0 t15.400,0 t15.400,0 t15.400,0" ${none} ${line(3.4, "#fff")}/>`, p);

  // ============================================================ MEND THE JETTY
  P.plank = ({ text: t, shell, shape, turn = 0, state = "still", ...p } = {}) => {
    if (state === "gap") return pic("plank", 100, 140, `<rect x="7" y="8" width="86" height="118" rx="10" ${dash}/>`, p);
    const s = t == null ? "" : String(t), wood = state === "lit" ? "#ffe08a" : "#efbd78", mark = s ? text(50, 64, s.length > 2 ? 42 : 54, s) : shell ? `<g transform="translate(13 27) scale(.93)">${SHELL[shell] || ""}</g>` : shape ? `<g transform="translate(9 23) scale(.41)"><path d="${pathOf(shape, turn, .95)}" fill="${TINT[shape]}" ${line(8)}/></g>` : "";
    return pic("plank", 100, 140, `<g class="hb-plank-${state}">${state === "lit" ? `<rect x="-3" y="-2" width="106" height="138" rx="18" fill="#fff27a" class="hb-glow"/>` : ""}<path d="M7,18 Q7,8 17,8 L84,6 Q94,6 93,16 L94,122 Q94,132 84,132 L16,133 Q6,133 7,123 Z" fill="#9c6231" ${line(4)}/><path d="M7,18 Q7,8 17,8 L84,6 Q94,6 93,16 L94,110 Q94,119 84,119 L16,120 Q6,120 7,110 Z" fill="${wood}" ${line(4)}/><path d="M18,102 q26,-5 40,0 t26,-1 M17,110 q14,-3 28,0 M64,24 q12,-3 20,0" ${none} ${line(2.6, "#c98d4e")}/>${shine("M17,88 V22 q0,-5 6,-5 h14", 4, .6)}<g fill="#7a4a26"><circle cx="84" cy="15" r="3"/><circle cx="84" cy="110" r="3"/></g>${mark}</g>
      ${state === "afloat" ? `<path d="M-6,128 q14,-14 28,-2 q14,-12 28,0 q14,-12 28,0 q14,-12 28,2 q-6,13 -56,13 q-50,0 -56,-13 Z" fill="#dff5fb" stroke="#2b9fc4" stroke-width="2.5"/><path d="M12,132 h20 M62,133 h24" ${line(3, "#7cc9dd")}/>` : ""}`, p);
  };
  P.post = (p = {}) => pic("post", 50, 170, `<path d="M11,18 V158 Q25,166 39,158 V18 Z" fill="#a9682f" ${line(4)}/>${shade("M29,20 H39 V158 Q34,162 29,162 Z", .2)}<ellipse cx="25" cy="18" rx="14" ry="7" fill="#efbd78" ${line(4)}/><path d="M20,18 q5,-3 10,0" ${none} ${line(2.4, "#a9682f")}/><path d="M9,56 H41 V65 H9 Z M9,68 H41 V77 H9 Z" fill="#fff3dc" ${o}/><path d="M17,92 V126" ${none} ${line(3.4, "#d99a55")}/><path d="M11,140 q6,-9 11,0 q6,-7 17,-1 V158 Q25,166 11,158 Z" fill="#4da05a" ${line(2.6)}/>`, p);
  P.fog = ({ w = 400, h = 160, ...p } = {}) => {
    const n = Math.max(3, Math.round(w / 90)), s = w / n, puffs = (y, r, off) => Array.from({ length: n + (off ? 0 : 1) }, (_, i) => `<ellipse cx="${r1(s * .62 + (i + off) * (w - s * 1.24) / n)}" cy="${r1(y + (i % 2) * 7)}" rx="${r1(s * .6)}" ry="${r1(r + (i * 5) % 9)}"/>`).join("");
    // three flat layers of mist: the top row is outlined softly, so it reads as a cloud lying on the water and not as a hole in the page
    return pic("fog", w, h, `<g class="hb-mist"><g fill="#a8bed0" transform="translate(0 -3)">${puffs(h * .42, h * .3, .5)}</g><g fill="#e6eff5">${puffs(h * .44, h * .3, .5)}</g><g fill="#c3d5e2" transform="translate(0 -3)">${puffs(h * .7, h * .28, 0)}</g><g fill="#fafdff">${puffs(h * .73, h * .28, 0)}</g></g><path d="M${w * .16},${h * .7} q14,-10 28,0 t28,0 M${w * .6},${h * .58} q14,-10 28,0 t28,0" ${none} ${line(4, "#b5cad9")}/>`, p);
  };

  // ============================================================ FAIR SHARES
  const biscuitArt = `<path d="M35,4 q7,-2 12,3 q8,0 11,7 q7,4 6,12 q4,7 -1,13 q0,8 -7,12 q-3,8 -11,8 q-6,5 -13,2 q-8,2 -12,-4 q-8,-2 -10,-9 q-6,-5 -4,-12 q-3,-8 3,-13 q1,-9 9,-11 q6,-8 17,-8 Z"/>`;
  P.biscuit = ({ bitten, ...p } = {}) => {
    const chips = `<g fill="#6b3a21"><circle cx="24" cy="23" r="4.2"/><circle cx="41" cy="18" r="3.6"/><circle cx="35" cy="35" r="4.6"/><circle cx="21" cy="42" r="3.6"/><circle cx="44" cy="49" r="4"/>${bitten ? "" : `<circle cx="53" cy="32" r="3.8"/>`}</g>`;
    return pic("biscuit", 70, 70, bitten ? `<path d="M35,4 q5,-1 9,1 q-3,9 6,12 q-6,8 3,13 q-3,8 10,9 q0,8 -7,12 q-3,8 -11,8 q-6,5 -13,2 q-8,2 -12,-4 q-8,-2 -10,-9 q-6,-5 -4,-12 q-3,-8 3,-13 q1,-9 9,-11 q6,-8 17,-8 Z" fill="#eaae5e" ${line(3.4)}/>${chips}${shine("M14,30 q1,-10 9,-14")}<path d="M60,14 l4,-3 M62,26 l5,1" ${line(4, "#c98236")}/>` : `<g fill="#eaae5e" ${line(3.4)}>${biscuitArt}</g><path d="M60,36 q0,13 -10,18 q-14,9 -28,2 q22,2 30,-9 q5,-6 8,-11 Z" fill="#b9702c" opacity=".5"/>${chips}${shine("M14,30 q1,-10 9,-14")}`, p);
  };
  P.plate = ({ w = 220, ...p } = {}) => pic("plate", w, w * .7, `<g transform="scale(${w / 220})"><path d="M58,134 h104 v8 q-52,13 -104,0 Z" fill="#8fb3dc" ${o}/><ellipse cx="110" cy="76" rx="106" ry="69" fill="#fffdf6" ${line(4)}/><path d="M5,82 C16,124 60,143 110,143 S204,124 215,82 C200,118 158,135 110,135 S20,118 5,82 Z" fill="#b8d0ee"/><ellipse cx="110" cy="75" rx="97" ry="60" ${none} stroke="#3f8fdc" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/><ellipse cx="110" cy="74" rx="87" ry="51" fill="#eaf2fc" stroke="#a9c1e2" stroke-width="2.6"/>${shine("M17,56 Q34,28 66,17", 5)}</g>`, p);
  P.plate.at = (i, n, w = 220) => { const k = w / 220, a = Math.floor(n / 2), rows = n <= 3 ? [n] : n <= 10 ? [a, n - a] : [4, n - 8, 4], d = n <= 3 ? 48 : n <= 6 ? 46 : 36; let r = 0, c = i; while (c >= rows[r]) c -= rows[r++]; return { x: (110 + (c - (rows[r] - 1) / 2) * (d + 3)) * k, y: (74 + (r - (rows.length - 1) / 2) * (d + 3)) * k, d: d * k }; };
  P.tray = ({ rows = 2, cols = 5, fill = 0, ...p } = {}) => {
    const w = cols * 76 + 44, h = rows * 76 + 44, b = P.biscuit();
    return pic("tray", w, h, `<rect x="4" y="10" width="${w - 8}" height="${h - 12}" rx="26" fill="#35639f" ${line(4)}/><rect x="4" y="4" width="${w - 8}" height="${h - 14}" rx="26" fill="#7db4ea" ${line(4)}/><rect x="16" y="15" width="${w - 32}" height="${h - 36}" rx="17" fill="#d8ebfb" ${o}/>${Array.from({ length: rows * cols }, (_, i) => { const { x, y } = P.tray.at(Math.floor(i / cols), i % cols); return `<circle cx="${x}" cy="${y}" r="33" fill="#b7d7f2"/><path d="M${x - 29},${y - 14} A33,33 0 0 1 ${x + 29},${y - 14}" ${none} stroke="#8ab6de" stroke-width="3"/>${i < fill ? b.replace("<svg ", `<svg x="${x - 31}" y="${y - 31}" width="62" height="62" `) : ""}`; }).join("")}${shine(`M14,${h * .42} V30 Q14,14 32,13`, 4)}`, p);
  };
  P.tray.at = (row, col) => ({ x: 60 + col * 76, y: 56 + row * 76 });

  // ============================================================ CUT THE CAKE. Every part is worked out as a real outline, so equal parts really are equal.
  const CAKE = { circle: [260, 280, 104], square: [260, 280, 192, 192], rectangle: [380, 240, 312, 156] }, DEEP = 22;
  function cakeParts(shape, n, cut) {
    const [W, , a, b] = CAKE[shape], cx = W / 2, cy = shape === "rectangle" ? 108 : 126;
    if (shape === "circle") return Array.from({ length: n }, (_, i) => { const step = 360 / n, k = Math.max(3, Math.ceil(step / 6)), arc = Array.from({ length: n === 1 ? k : k + 1 }, (_, j) => [cx + a * Math.cos(rad(-90 + step * (i + j / k))), cy + a * Math.sin(rad(-90 + step * (i + j / k)))]); return n === 1 ? arc : [[cx, cy], ...arc]; });
    const x = cx - a / 2, y = cy - b / 2, box = (l, t, w, h) => [[l, t], [l + w, t], [l + w, t + h], [l, t + h]], q = box(x, y, a, b);
    if (cut === "corners" && n === 2) return [[q[0], q[1], q[2]], [q[0], q[2], q[3]]];
    if (cut === "corners" && n === 4) return q.map((p, i) => [[cx, cy], p, q[(i + 1) % 4]]);
    if (cut === "grid" && n === 4) return [0, 1, 2, 3].map(i => box(x + (i % 2) * a / 2, y + (i >> 1) * b / 2, a / 2, b / 2));
    if (cut === "rows") return Array.from({ length: n }, (_, i) => box(x, y + i * b / n, a, b / n));
    return Array.from({ length: n }, (_, i) => box(x + i * a / n, y, a / n, b));
  }
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  function hull(pts) {
    const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = list => { const h = []; for (const p of list) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
    return half(s).concat(half(s.reverse()));
  }
  const drop = (pts, d) => hull(pts.concat(pts.map(([x, y]) => [x, y + d])));
  const edgeGap = (p, pts) => Math.min(...pts.map((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return Math.abs(cross(a, b, p)) / L; }));
  const inside = (p, pts) => { const s = Math.sign(area(pts)); return pts.every((a, i) => cross(a, pts[(i + 1) % pts.length], p) * s >= 0); };
  const berry = (x, y) => `<g transform="translate(${r1(x)} ${r1(y)})"><path d="M0,15 C-14,8 -16,-5 -9,-9 Q0,-13 9,-9 C16,-5 14,8 0,15 Z" fill="#ec3f4e" ${line(2.8)}/><path d="M-10,-9 L-3,-8 L0,-15 L3,-8 L10,-9 L4,-3 H-4 Z" fill="#4da05a" ${line(2)}/><path d="M-5,1 v2 M4,0 v2 M0,7 v2" ${line(2.4, "#ffe08a")}/></g>`;
  P.cake = ({ shape = "circle", parts = 1, cut = "strips", apart = 0, taken = [], gone = [], only, turn = 0, plate = true, ...p } = {}) => {
    if (!CAKE[shape]) shape = "circle";
    const [W, H] = CAKE[shape], cx = W / 2, cy = shape === "rectangle" ? 108 : 126;
    const all = cakeParts(shape, parts, cut).map(pts => spin(pts, turn, 1, [cx, cy])).map((pts, i) => { const m = parts === 1 ? [cx, cy] : mid(pts), dx = m[0] - cx, dy = m[1] - cy, L = Math.hypot(dx, dy) || 1; return { i, pts: apart && L > 1 ? pts.map(([x, y]) => [x + dx / L * apart, y + dy / L * apart]) : pts, m: apart && L > 1 ? [m[0] + dx / L * apart, m[1] + dy / L * apart] : m }; });
    const show = all.filter(a => (only == null || a.i === only) && !gone.includes(a.i)).sort((a, b) => a.m[1] - b.m[1]);
    const sprinkle = ["#ff5d8f", "#3f8fdc", "#ffb020", "#3fae8f"], dots = [];
    for (let k = 0; k < 90; k++) { const x = cx + ((k * 67.3) % (W - 60)) - (W - 60) / 2, y = cy + ((k * 41.7) % (H - 70)) - (H - 70) / 2; dots.push([x, y, k]); }
    const under = ({ pts }) => `<path d="${poly(drop(pts, DEEP))}" fill="#e9ab59" ${line(4.4)}/><path d="${poly(drop(pts, 14))}" fill="#d9486b"/><path d="${poly(drop(pts, 9.500))}" fill="#fff3dc"/>`;
    const over = ({ pts, i, m }) => {
      const [gx, gy] = mid(pts), ins = pts.map(([x, y]) => [gx + (x - gx) * .84, gy + (y - gy) * .84]), yes = taken.includes(i), dot = dots.filter(q => inside(q, pts) && edgeGap(q, pts) > 11 && !(yes && Math.hypot(q[0] - gx, q[1] - gy) < 24));
      return `<path d="${poly(pts)}" fill="${yes ? "#ff9fc0" : "#ffd3e2"}" ${line(3.6)}/>${edgeGap([gx, gy], pts) > 16 ? `<path d="${poly(ins)}" fill="${yes ? "#ffb7d0" : "#ffe6ee"}"/>` : ""}${dot.map(([x, y, k]) => `<path d="M${r1(x)},${r1(y)} l${[5, 3, -4][k % 3]},${[2, 5, 4][k % 3]}" stroke="${sprinkle[k % 4]}" stroke-width="3.4" stroke-linecap="round"/>`).join("")}${yes ? berry(gx, gy) : ""}`;
    };
    const dish = !plate || only != null ? "" : shape === "circle" ? `<ellipse cx="${cx}" cy="${cy + 21}" rx="${126 + apart * .5}" ry="${122 + apart * .5}" fill="#8fb3dc" ${line(4)}/><ellipse cx="${cx}" cy="${cy + 13}" rx="${126 + apart * .5}" ry="${122 + apart * .5}" fill="#fffdf6" ${line(4)}/>` : [["#8fb3dc", 22], ["#fffdf6", 14]].map(([c, d]) => { const g = 14 + apart * .7, [, , a, b] = CAKE[shape]; return `<path d="${soft(spin([[cx - a / 2 - g, cy - b / 2 - g - 11], [cx + a / 2 + g, cy - b / 2 - g - 11], [cx + a / 2 + g, cy + b / 2 + g], [cx - a / 2 - g, cy + b / 2 + g]].map(([x, y]) => [x, y + d]), turn, 1, [cx, cy + d]), 18)}" fill="${c}" ${line(4)}/>`; }).join("");
    return pic("cake", W, H, `${dish}${only == null ? all.filter(a => gone.includes(a.i)).map(a => `<path d="${poly(a.pts.map(([x, y]) => [x, y + DEEP * .7]))}" fill="#e8eef8" ${line(3)} stroke-dasharray="8 8"/>`).join("") : ""}${show.map(under).join("")}${show.map(over).join("")}`, p);
  };
  P.ribbon = ({ cm = 12, unit = 30, parts = 1, apart = 0, taken = [], gone = [], ticks = true, ...p } = {}) => {
    const L = cm * unit / parts;
    return pic("ribbon", cm * unit + apart * (parts - 1) + 20, 100, Array.from({ length: parts }, (_, i) => {
      const x = 10 + i * (L + apart), yes = taken.includes(i); if (gone.includes(i)) return `<rect x="${r1(x)}" y="22" width="${r1(L)}" height="52" ${dash}/>`;
      const from = i * cm / parts, marks = []; for (let c = Math.ceil(from); c <= from + cm / parts + .001; c++) if (c > from + .01 && c < from + cm / parts - .01) marks.push(`M${r1(x + (c - from) * unit)},74 v-${c % 5 ? 11 : 18}`);
      const stars = Array.from({ length: Math.max(1, Math.floor(L / 60)) }, (_, k, a) => `<path transform="translate(${r1(x + L * (k + .5) / Math.max(1, Math.floor(L / 60)))} 43)" d="M0,-10 L3,-3.500 L10,-3 L5,2 L6,9 L0,5.500 L-6,9 L-5,2 L-10,-3 L-3,-3.500 Z" fill="#ffd34d" ${line(2)}/>`).join("");
      return `<path d="M${r1(x)},30 h${r1(L)} v52 h${r1(-L)} Z" fill="${INK}" opacity=".16"/><path d="M${r1(x)},22 h${r1(L)} v52 h${r1(-L)} Z" fill="${yes ? "#ff8fb4" : "#7fd8cc"}" ${line(4)}/><path d="M${r1(x + 4)},29 h${r1(L - 8)}" stroke="#fff" stroke-width="4" opacity=".7"/>${ticks && marks.length ? `<path d="${marks.join(" ")}" ${line(2.8)}/>` : ""}${yes ? stars : ""}`;
    }).join(""), p);
  };

  // ============================================================ SHELL SHOP. Real outlines and real proportions (diameters in mm); the pictures are our own.
  const COIN = {
    "1p": [20.3, "copper"], "2p": [25.9, "copper"], "5p": [18, "silver"], "10p": [24.5, "silver"], "20p": [21.4, "silver", 7], "50p": [27.3, "silver", 7], "£1": [23.4, "gold", 12, "silver"], "£2": [28.4, "silver", 0, "gold"]
  }, METAL = { copper: ["#e08a4f", "#a9512a", "#ffc79b"], silver: ["#d5deea", "#8595b3", "#ffffff"], gold: ["#ffcb45", "#c98312", "#fff0ad"] };
  const EMBLEM = {                                       // tiny, and always below the value
    "1p": `<path d="M0,8 C-10,5 -12,-3 -8,-6 Q0,-11 8,-6 C12,-3 10,5 0,8 Z M0,7 V-7 M-1,7 L-6,-5 M1,7 L6,-5"/>`, "2p": `<path d="M-13,2 Q-6,-7 5,-1 L12,-6 V7 L5,3 Q-6,9 -13,2 Z"/>`, "5p": `<path d="M0,-7 V8 M-5,-3 H5 M-8,2 Q-7,8 0,8 Q7,8 8,2"/>`,
    "10p": `<path d="M-13,2 H13 L8,9 H-8 Z M0,2 V-10 L10,-1 H0"/>`, "20p": `<path d="M-14,1 q5,-7 9,0 t9,0 t9,0 M-9,8 q5,-6 9,0 t9,0"/>`, "50p": `<path d="M-5,10 L-3,-5 H3 L5,10 Z M-4,-5 L0,-11 L4,-5 M8,-6 l7,-3 M-8,-6 l-7,-3 M8,-3 l7,2 M-8,-3 l-7,2"/>`
  };
  function coinEdge(R, sides) {
    if (!sides) return `M${60 - R},60 a${R},${R} 0 1 1 ${2 * R},0 a${R},${R} 0 1 1 ${-2 * R},0 Z`;
    if (sides === 7) { const v = Array.from({ length: 7 }, (_, i) => [60 + R * Math.sin(i * 2 * Math.PI / 7), 60 - R * Math.cos(i * 2 * Math.PI / 7)].map(n => Math.round(n * 100) / 100)), w = r1(2 * R * Math.cos(Math.PI / 14)); return `M${v[0]} ` + v.slice(1).concat([v[0]]).map(q => `A${w},${w} 0 0 1 ${q}`).join(" ") + " Z"; }
    return soft(ring(12, R, -75).map(([x, y]) => [x - 40, y - 40]), R * .09);
  }
  P.coins = Object.keys(COIN); P.notes = ["£5", "£10", "£20", "£50"];
  P.coin = (a = {}, more = {}) => {
    const p = typeof a === "object" ? a : { ...more, value: a }, v = COIN[p.value] ? p.value : "1p", [mm, metal, sides, heart] = COIN[v], R = p.fit ? 54 : mm / 28.4 * 55, [c, dk, lt] = METAL[metal], [ic, idk, ilt] = METAL[heart || metal];
    const size = heart ? R * (v === "£1" ? .8 : .74) : v.length > 2 ? R * .82 : R * .98, up = heart ? 0 : R * .25, rim = coinEdge(R * .84, sides), inner = R * .66;
    const beads = !heart ? `<path d="${rim}" ${none} stroke="${dk}" stroke-width="${r1(R * .045)}" stroke-dasharray=".1 ${r1(R * .13)}" stroke-linecap="round"/>` : `<g fill="${dk}">${Array.from({ length: 12 }, (_, i) => { const t = rad(i * 30), q = [60 + R * .81 * Math.sin(t), 60 - R * .81 * Math.cos(t)]; return i % 2 ? `<circle cx="${r1(q[0])}" cy="${r1(q[1])}" r="${r1(R * .035)}"/>` : `<path transform="translate(${r1(q[0])} ${r1(q[1])}) scale(${r1(R * .9) / 100})" d="M0,-10 L3,-3 L10,0 L3,3 L0,10 L-3,3 L-10,0 L-3,-3 Z"/>`; }).join("")}</g>`;
    return pic("coin", 120, 120, `<path d="${coinEdge(R, sides)}" transform="translate(0 4)" fill="${dk}" ${line(3.4)}/><path d="${coinEdge(R, sides)}" fill="${c}" ${line(3.4)}/>${beads}${heart ? `<circle cx="60" cy="60" r="${r1(inner)}" fill="${ic}" stroke="${idk}" stroke-width="3"/>` : ""}<path d="M${r1(60 - R * .72)},${r1(60 - R * .28)} Q${r1(60 - R * .58)},${r1(60 - R * .62)} ${r1(60 - R * .26)},${r1(60 - R * .74)}" ${none} stroke="${lt}" stroke-width="${r1(R * .1)}" stroke-linecap="round" opacity=".9"/>${text(60, 60 - up, r1(size), v)}${EMBLEM[v] ? `<g transform="translate(60 ${r1(60 + R * .57)}) scale(${r1(R * .17) / 10})" ${none} ${line(2.4, dk)}>${EMBLEM[v]}</g>` : ""}`, p);
  };
  const NOTE = { "£5": ["#7fd8cc", "#1f8f86", .82, "scallop"], "£10": ["#ffb877", "#c9601c", .88, "auger"], "£20": ["#c9b0f5", "#6c49b5", .94, "mussel"], "£50": ["#ff9d9d", "#c0393f", 1, "spiral"] };
  P.note = ({ value = "£5", ...p } = {}) => {
    const [c, dk, k, sh] = NOTE[value] || NOTE["£5"];
    return pic("note", 240, 130, `<g transform="translate(${120 * (1 - k)} ${65 * (1 - k)}) scale(${k})"><rect x="4" y="9" width="232" height="117" rx="12" fill="${dk}" ${line(4)}/><rect x="4" y="4" width="232" height="117" rx="12" fill="${c}" ${line(4)}/><rect x="14" y="14" width="212" height="97" rx="7" ${none} stroke="${dk}" stroke-width="3"/><path d="M20,96 q12,-10 24,0 t24,0 t24,0 t24,0 t24,0" ${none} ${line(3.4, dk)} opacity=".55"/><circle cx="187" cy="62" r="33" fill="#fffdf4" stroke="${dk}" stroke-width="3"/><g transform="translate(163 38) scale(.6)">${SHELL[sh]}</g>${text(84, 57, value.length > 2 ? 64 : 70, value)}</g>`, p);
  };
  const tag = (x, y, s) => `<g><path d="M${x},${y - 20} V${y - 9}" ${line(2.6)}/><path d="M${x - 21},${y - 9} H${x + 21} Q${x + 25},${y - 9} ${x + 25},${y - 5} V${y + 13} Q${x + 25},${y + 17} ${x + 21},${y + 17} H${x - 21} Q${x - 25},${y + 17} ${x - 25},${y + 13} V${y - 5} Q${x - 25},${y - 9} ${x - 21},${y - 9} Z" fill="#fffdf2" ${line(2.8)}/>${text(x, y + 4, String(s).length > 3 ? 17 : 21, s)}</g>`;
  P.hats = ["bobble", "rain", "captain", "party", "bow"];
  P.hat = ({ kind = "bobble", price, half, ...p } = {}) => {
    const art = (HARBOUR.hats || {})[kind] || "", g = `<g transform="translate(5 38) scale(1.170)">${art}</g>`;
    return pic("hat", 80, 100, `<ellipse cx="40" cy="60" rx="30" ry="5" fill="${INK}" opacity=".16"/>${half ? `<svg x="-6" y="0" width="47" height="66" viewBox="-6 0 47 66">${g}</svg><path d="M41,${{ bobble: 20, rain: 28, captain: 28, party: 12, bow: 34 }[kind] || 28} L38,34 L43,40 L38,46 L42,54" ${none} ${line(3.4)}/>` : g}${price != null ? tag(40, 78, price) : ""}`, p);
  };
  P.shop = ({ part = "all", ...p } = {}) => {
    const stripes = Array.from({ length: 10 }, (_, i) => `<path d="M${r1(38 + i * 36.4)},24 h36.400 L${r1(12 + (i + 1) * 41.6)},74 v6 a20.800,17 0 0 1 -41.600,0 v-6 Z" fill="${i % 2 ? "#fffdf4" : "#ff6f61"}" ${line(3.4)}/>`).join("");
    const back = `<path d="M26,60 H414 V346 H26 Z" fill="#ffe9c0" ${line(4)}/><path d="M26,92 H414 V108 H26 Z" fill="${INK}" opacity=".13"/><path d="M52,226 h14 M190,232 h16 M150,214 h12 M268,226 h14" ${line(4, "#eccb8f")}/>
      <path d="M40,190 H300 V202 H40 Z" fill="#c98d4e" ${line(3.4)}/><path d="M66,202 v14 q0,5 8,-14 M266,202 v14 q0,5 8,-14" fill="#a9682f" ${o}/>
      <path d="M322,346 V150 q0,-26 39,-26 q39,0 39,26 V346 Z" fill="#a9682f" ${line(4)}/><path d="M331,346 V154 q0,-20 30,-20 q30,0 30,20 V346 Z" fill="#3fae9f" ${line(3.4)}/><circle cx="361" cy="180" r="19" fill="#cdeefc" ${line(3.4)}/><path d="M351,177 l8,-8" ${line(4, "#fff")}/><circle cx="381" cy="252" r="5" fill="#ffc737" ${o}/><path d="M342,222 v96 M361,222 v96" ${line(3, "#2b8578")}/>${stripes}<path d="M34,14 H406 V28 H34 Z" fill="#c98d4e" ${line(4)}/>`;
    const front = `<path d="M22,280 H312 V350 H22 Z" fill="#5aa9f0" ${line(4)}/><path d="M34,294 H300 V338 H34 Z" fill="#7dbff7" ${o}/><path d="M12,262 H322 Q328,262 328,268 V278 Q328,284 322,284 H12 Q6,284 6,278 V268 Q6,262 12,262 Z" fill="#efbd78" ${line(4)}/>${shine("M18,269 H120")}${["scallop", "spiral", "mussel"].map((k, i) => `<g transform="translate(${66 + i * 78} 294) scale(.54)">${SHELL[k]}</g>`).join("")}`;
    return pic("shop", 440, 360, part === "back" ? back : part === "front" ? front : back + front, p);
  };
  P.shop.at = i => ({ x: 66 + i * 52, y: 188 });

  // ============================================================ LIGHTHOUSE CLOCK. Short and fat, long and thin: the hands differ in length, width, shape and colour.
  const HAND = {
    hour: `<path d="M139,158 L141,130 H127 L150,101 L173,130 H159 L161,158 Q150,168 139,158 Z" fill="#2f6fd0" ${line(4)}/><path d="M149,124 V146" stroke="#a9d0ff" stroke-width="4" stroke-linecap="round"/>`,
    minute: `<path d="M145.500,170 L146.500,98 L141.500,98 L150,77 L158.500,98 L153.500,98 L154.500,170 Q150,176 145.500,170 Z" fill="#ec4b42" ${line(3.6)}/>`
  };
  const swing = (k, a) => `<g class="hb-hand-${k[0]}" style="transform-origin:150px 150px;transform:rotate(${r1(a)}deg)">${HAND[k]}</g>`;
  const pin = `<circle cx="150" cy="150" r="9" fill="#ffc737" ${line(3.4)}/>`;
  const angles = (h, m) => [(h % 12) * 30 + m / 2, m * 6];
  P.clock = ({ h = 12, m = 0, hands = true, minutes, ...p } = {}) => {
    const at = (R, i, n) => [150 + R * Math.sin(2 * Math.PI * i / n), 150 - R * Math.cos(2 * Math.PI * i / n)].map(r1), [ah, am] = angles(h, m);
    return pic("clock", 300, 300, `<circle cx="150" cy="154" r="143" fill="#a9661a" ${line(5)}/><circle cx="150" cy="149" r="143" fill="#ffc737" ${line(5)}/>${shine("M24,116 Q42,56 96,31", 7, .75)}<circle cx="150" cy="150" r="114" fill="#fffdf4" ${line(4)}/><path d="${Array.from({ length: 60 }, (_, i) => i % 5 ? `M${at(110, i, 60)} L${at(106, i, 60)}` : "").join(" ")}" ${line(2.4, "#8a86a8")}/><path d="${Array.from({ length: 12 }, (_, i) => `M${at(110, i, 12)} L${at(102.5, i, 12)}`).join(" ")}" ${line(5)}/>
      ${Array.from({ length: 12 }, (_, i) => { const q = at(88.5, i + 1, 12); return text(q[0], q[1], 23, i + 1); }).join("")}${minutes ? Array.from({ length: 12 }, (_, i) => { const q = at(128.5, i, 12); return text(q[0], q[1], 16.5, i * 5); }).join("") : Array.from({ length: 12 }, (_, i) => { const q = at(128.5, i, 12); return `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="#a9661a"/>`; }).join("")}${hands ? swing("hour", ah) + swing("minute", am) : ""}${pin}`, p);
  };
  P.hand = ({ kind = "hour", turn = 0, ...p } = {}) => pic("hand", 300, 300, swing(HAND[kind] ? kind : "hour", turn) + pin, p);
  P.ferry = ({ h, m = 0, ...p } = {}) => {
    const face = h == null ? `<circle cx="196" cy="84" r="17" fill="#8fd6f5" ${line(3.4)}/>${shine("M188,82 l7,-7")}` : `<circle cx="196" cy="84" r="47" fill="#ffc737" ${line(4)}/><circle cx="196" cy="84" r="38" fill="#fffdf4" ${o}/><path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const t = i * Math.PI / 6; return `M${r1(196 + 34 * Math.sin(t))},${r1(84 - 34 * Math.cos(t))} L${r1(196 + 29 * Math.sin(t))},${r1(84 - 29 * Math.cos(t))}`; }).join(" ")}" ${line(3.4)}/><g transform="translate(196 84)"><path d="M-5,4 L-5,-9 H-9 L0,-20 L9,-9 H5 V4 Z" transform="rotate(${angles(h, m)[0]})" fill="#2f6fd0" ${line(2.4)}/><path d="M-2,5 L-1.600,-28 H1.600 L2,5 Z" transform="rotate(${angles(h, m)[1]})" fill="#ec4b42" ${line(2)}/><circle r="3.600" fill="${INK}"/></g>`;
    return pic("ferry", 360, 240, `<path d="M66,70 V26 h40 V70 Z" fill="#ffc02e" ${line(4)}/><path d="M66,38 h40 v12 h-40 Z" fill="#2f5fb3" ${o}/><ellipse cx="86" cy="26" rx="20" ry="6" fill="#46587f" ${line(3.4)}/><path d="M50,124 V76 Q50,66 60,66 H276 Q288,66 292,76 L304,124 Z" fill="#fffdf6" ${line(4)}/><path d="M28,166 V126 H320 L330,166 Z" fill="#fff3dc" ${line(4)}/><g fill="#8fd6f5" ${line(3)}><rect x="64" y="82" width="26" height="24" rx="5"/><rect x="104" y="82" width="26" height="24" rx="5"/><path d="M256,82 h18 q5,0 7,6 l6,18 h-31 Z"/></g><g fill="#35639f" ${line(3)}><circle cx="66" cy="146" r="9"/><circle cx="106" cy="146" r="9"/><circle cx="146" cy="146" r="9"/><circle cx="246" cy="146" r="9"/><circle cx="286" cy="146" r="9"/></g>${face}
      <path d="M8,160 H346 Q354,160 351,168 L330,212 Q326,222 314,222 H44 Q30,222 25,212 L6,170 Q3,160 8,160 Z" fill="#ec4b42" ${line(4)}/><path d="M12,178 H346 L340,190 H17 Z" fill="#fffdf6" ${o}/>${shade("M300,162 H352 L330,212 Q326,222 314,222 H262 Q292,206 300,162 Z")}<path d="M322,126 V92 M322,92 l20,8 l-20,8" fill="#ffd34d" ${o}/><path d="M0,222 q15,-14 30,-3 t30,3 t30,-3 t30,3 t30,-3 t30,3 t30,-3 t30,3 t30,-3 t30,3 t30,-3 t30,3 v5 q-180,14 -360,0 Z" fill="#fff" stroke="#bfe8f5" stroke-width="2.6"/>`, p);
  };

  // ============================================================ SOLIDS. Turned with real arithmetic, then drawn flat. Edges at the back are dashed.
  function solidOf(kind) {
    const box = (a, b, c) => ({ v: [[-a, -b, -c], [a, -b, -c], [a, b, -c], [-a, b, -c], [-a, -b, c], [a, -b, c], [a, b, c], [-a, b, c]], f: [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]] });
    if (kind === "cuboid") return box(1.35, .72, .78);
    if (kind === "pyramid") return { v: [[-1, -.7, -1], [1, -.7, -1], [1, -.7, 1], [-1, -.7, 1], [0, 1.05, 0]], f: [[0, 1, 2, 3], [3, 2, 4], [2, 1, 4], [1, 0, 4], [0, 3, 4]] };
    if (kind === "cylinder") { const n = 40, v = []; for (const y of [-1.1, 1.1]) for (let i = 0; i < n; i++) v.push([.78 * Math.cos(2 * Math.PI * i / n), y, .78 * Math.sin(2 * Math.PI * i / n)]); return { smooth: true, v, f: [Array.from({ length: n }, (_, i) => i), Array.from({ length: n }, (_, i) => n * 2 - 1 - i), ...Array.from({ length: n }, (_, i) => [i, n + i, n + (i + 1) % n, (i + 1) % n])] }; }
    return box(.92, .92, .92);
  }
  // [roll, yaw, pitch] in degrees: standing, swung round and seen from higher up, tipped over
  const VIEW = { cube: [[0, 28, 22], [0, -40, 38], [24, 32, 24]], cuboid: [[0, 28, 24], [0, -48, 30], [90, 34, 22]], pyramid: [[0, 24, 16], [0, -34, 42], [122, -28, 26]], cylinder: [[0, 0, 22], [90, 32, 18], [58, 40, 24]] };
  const PAINT = { cube: [90, 169, 240], cuboid: [255, 200, 69], pyramid: [255, 138, 92], cylinder: [92, 201, 167] };
  P.solids = ["cube", "cuboid", "pyramid", "cylinder", "sphere"];
  P.solid = ({ kind = "cube", view = 0, hidden = true, corners, ...p } = {}) => {
    if (kind === "sphere") { const a = [-14, 24, 68][view] || 0; return pic("solid", 200, 200, `<circle cx="100" cy="100" r="74" fill="#ff8fc0" ${line(5)}/>${shade("M163,62 A74,74 0 1 1 42,146 A84,84 0 0 0 163,62 Z", .16)}<g transform="rotate(${a} 100 100)">${hidden ? `<path d="M26,100 A74,22 0 0 1 174,100" ${none} ${line(3.4)} stroke-dasharray="7 8" opacity=".6"/>` : ""}<path d="M26,100 A74,22 0 0 0 174,100" ${none} ${line(3.6)}/></g>${shine("M50,78 Q58,50 84,42", 10, .8)}`, p); }
    const S = solidOf(kind), [ro, ya, pi] = (VIEW[kind] || VIEW.cube)[view] || VIEW.cube[0], rot = (x, y, a) => [x * Math.cos(rad(a)) - y * Math.sin(rad(a)), x * Math.sin(rad(a)) + y * Math.cos(rad(a))];
    const q = S.v.map(([x, y, z]) => { [x, y] = rot(x, y, ro); [x, z] = rot(x, z, ya); [y, z] = rot(y, z, pi); return [x, -y, z]; });
    const xs = q.map(a => a[0]), ys = q.map(a => a[1]), ox = (Math.min(...xs) + Math.max(...xs)) / 2, oy = (Math.min(...ys) + Math.max(...ys)) / 2, k = 58, s = q.map(([x, y]) => [100 + (x - ox) * k, 100 + (y - oy) * k]);
    const heart = mid(q.map(a => [a[0], a[1]])).concat(q.reduce((t, a) => t + a[2], 0) / q.length);
    const faces = S.f.map(f => { const [a, b, c] = [f[0], f[1], f[2]].map(i => q[i]), u = [0, 1, 2].map(i => b[i] - a[i]), w = [0, 1, 2].map(i => c[i] - b[i]); let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const L = Math.hypot(...n), out = n.reduce((t, v, i) => t + v * (a[i] - heart[i]), 0) < 0 ? -1 : 1; n = n.map(v => v / L * out); return { f, n, seen: n[2] > .001 }; });
    const tone = n => { const l = Math.max(0, -.42 * n[0] - .72 * n[1] + .5 * n[2]), t = .74 + l * .36; return `rgb(${(PAINT[kind] || PAINT.cube).map(c => Math.min(255, Math.round(t > 1 ? c + (255 - c) * (t - 1) * 3 : c * t + 24 * (1 - t)))).join(",")})`; };
    const pairs = {}; faces.forEach(F => F.f.forEach((a, i) => { const b = F.f[(i + 1) % F.f.length], key = Math.min(a, b) + "-" + Math.max(a, b); (pairs[key] = pairs[key] || { a, b, F: [] }).F.push(F); }));
    const solid = [], back = []; Object.values(pairs).forEach(({ a, b, F: [A, B] }) => { if (!A.seen && !B.seen) { if (!S.smooth || A.n.reduce((t, v, i) => t + v * B.n[i], 0) < .9) back.push([a, b]); } else if (A.seen !== B.seen || A.n.reduce((t, v, i) => t + v * B.n[i], 0) < .9) solid.push([a, b]); });
    const chain = es => { es = es.slice(); const out = []; while (es.length) { const c = es.pop(); for (let more = S.smooth; more;) { more = false; for (let i = 0; i < es.length; i++) { const [a, b] = es[i], z = c[c.length - 1]; if (a === z || b === z) { c.push(a === z ? b : a); } else if (a === c[0] || b === c[0]) { c.unshift(a === c[0] ? b : a); } else continue; es.splice(i, 1); more = true; break; } } out.push("M" + c.map(i => s[i].map(r1).join(",")).join(" L")); } return out.join(" "); };
    const used = new Set(solid.flat()), beads = corners && !S.smooth ? s.map(([x, y], i) => used.has(i) ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" fill="#ffe25a" ${line(3)}/>` : `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" fill="#ffe25a" fill-opacity=".55" ${line(2.6)} stroke-dasharray="4 4"/>`).join("") : "";
    return pic("solid", 200, 200, `${faces.filter(F => F.seen).map(F => `<path d="${poly(F.f.map(i => s[i]))}" fill="${tone(F.n)}" stroke="${tone(F.n)}" stroke-width="1"/>`).join("")}${hidden && back.length ? `<path d="${chain(back)}" ${none} ${line(3.4)} stroke-dasharray="7 8" opacity=".62"/>` : ""}<path d="${chain(solid)}" ${none} ${line(5)}/>${beads}`, p);
  };
  P.leak = ({ kind = "triangle", ...p } = {}) => {
    // the jet is the hole itself, swept along a curve, so what comes out is the shape of what is missing
    const n = 9, slice = i => { const t = i / n; return spin(SHAPE[kind] || SHAPE.triangle, 0, .3 + .13 * t).map(([x, y]) => [x + 20 + 34 * t, y - 4 + 92 * t * t - 22 * t]); }, body = Array.from({ length: n }, (_, i) => poly(hull(slice(i).concat(slice(i + 1))))).join(" "), end = poly(slice(n));
    return pic("leak", 240, 260, `<rect x="6" y="6" width="228" height="206" rx="20" fill="#e8503f" ${line(4)}/><path d="M8,74 H232 M8,144 H232" ${line(3.4, "#a83227")}/>${shine("M20,60 V30 Q20,20 30,20 H70", 5, .5)}<g fill="#ffd9a0" ${line(2)}><circle cx="24" cy="92" r="4"/><circle cx="216" cy="92" r="4"/><circle cx="24" cy="162" r="4"/><circle cx="216" cy="162" r="4"/><circle cx="216" cy="26" r="4"/></g><path transform="translate(120 96) scale(.44) translate(-100 -100)" d="${pathOf(kind, 0, 1)}" fill="#7a241c" ${line(9)}/>
      <g class="hb-jet"><path d="${body}" fill="${INK}" ${line(7)}/><path d="${body}" fill="#4fb7e8"/><path d="${end}" fill="#c9f0ff" ${line(3.4)}/><path d="M118,92 Q136,92 146,120" ${none} ${line(4, "#d6f5ff")}/></g><path d="M66,232 q18,-22 44,-10 q12,-16 36,-9 q24,-12 40,4 q26,-6 34,14 q4,20 -76,20 q-78,0 -78,-19 Z" fill="#8edbf5" ${line(3.4)}/><path d="M92,234 q12,-7 24,0 M152,232 q14,-7 28,0" ${none} ${line(4, "#fff")}/><path d="M212,196 q7,10 0,14 q-7,-4 0,-14 Z M92,204 q-6,9 0,12 q6,-3 0,-12 Z" fill="#8edbf5" ${line(2.600)}/>`, p);
  };
  const flagArt = (x, y, s) => `<path d="M${x},${y} V${y - 52}" ${line(8)}/><path d="M${x},${y} V${y - 52}" ${line(3.4, "#d9a25a")}/><path d="M${x + 1},${y - 53} q10,-5 20,0 t18,0 v25 q-9,5 -18,0 t-20,0 Z" fill="#fffdf2" ${o}/>${s == null ? "" : text(x + 20, y - 40, String(s).length > 1 ? 18 : 21, s)}`;
  P.flag = ({ text: s, ...p } = {}) => pic("flag", 50, 70, `<ellipse cx="7" cy="63" rx="7" ry="3" fill="${INK}" opacity=".2"/>${flagArt(6, 62, s)}`, p);
  P.snail = ({ flag, turn = 0, ...p } = {}) => pic("snail", 130, 100, `<g ${turn ? `transform="rotate(${turn} 65 92)"` : ""}>${flag != null ? flagArt(52, 32, flag) : ""}<path d="M8,92 C18,80 30,80 42,82 L86,82 C92,70 90,58 96,48 Q103,38 114,42 Q126,48 122,62 C118,80 112,92 96,93 Z" fill="#ffc9a3" ${line(3.4)}/><path d="M101,45 Q98,32 92,26 M113,43 Q115,30 121,25" ${none} ${line(8)}/><path d="M101,45 Q98,32 92,26 M113,43 Q115,30 121,25" ${none} ${line(3.4, "#ffc9a3")}/><circle cx="91" cy="23" r="6.500" fill="#fff" ${line(2.6)}/><circle cx="122" cy="22" r="6.500" fill="#fff" ${line(2.6)}/><circle cx="93" cy="24" r="3" fill="${INK}"/><circle cx="124" cy="23" r="3" fill="${INK}"/><path d="M106,62 q6,5 12,-1" ${none} ${line(2.8)}/><ellipse cx="101" cy="60" rx="5" ry="3.500" fill="#ff7f9d" opacity=".6"/>
    <circle cx="52" cy="56" r="31" fill="#ff8a5c" ${line(3.4)}/>${shade("M80,43 A31,31 0 0 1 28,76 A38,38 0 0 0 80,43 Z", .2)}<path d="M80,66 C66,84 34,78 34,56 C34,40 58,36 62,52 C64,64 48,66 49,55" ${none} ${line(4, "#b4431f")}/>${shine("M29,48 Q33,35 45,31")}</g>`, p);
  P.print = ({ kind = "square", ...p } = {}) => {
    const marks = { cube: ["square"], cuboid: ["rectangle"], pyramid: ["square", "triangle"], cylinder: ["circle", "rectangle"] }[kind] || [kind];
    const dent = (k, x, s) => `<g transform="translate(${x} 82) scale(${s}) translate(-100 -100)"><path d="${pathOf(k, 0, 1)}" fill="#fff2c4" stroke="#fff2c4" stroke-width="16" stroke-linejoin="round" transform="translate(3 7)"/><path d="${pathOf(k, 0, 1)}" fill="#a9742f" ${line(5 / s, "#7d5220")}/><path d="${pathOf(k, 0, .93)}" fill="#d09d54" transform="translate(3 9)"/></g>`;
    return pic("print", 200, 160, `<path d="M14,92 C4,52 34,18 78,14 C118,2 176,14 188,56 C202,96 184,140 132,146 C84,158 24,142 14,92 Z" fill="#f3cf87" ${line(4)}/>${shade("M188,64 C200,104 180,140 132,146 C84,158 32,142 18,106 C48,136 96,140 128,132 C164,126 186,102 188,64 Z", .1)}<g fill="#c99650"><circle cx="40" cy="60" r="2.500"/><circle cx="58" cy="130" r="2.500"/><circle cx="160" cy="118" r="2.500"/><circle cx="150" cy="28" r="2.500"/><circle cx="84" cy="24" r="2.500"/><circle cx="174" cy="84" r="2.500"/></g>${marks.length > 1 ? dent(marks[0], 62, .4) + dent(marks[1], 139, .4) : dent(marks[0], 101, .58)}`, p);
  };

  // ============================================================ TURN AND GO: seen from above
  P.rowboat = ({ turn = 0, fettle = true, ...p } = {}) => {
    const fur = "#8a5638", oar = s => `<g>${tube(`M${90 + s * 22},96 L${90 + s * 74},84`, 5, "#e9b66c", 5)}<path d="M${90 + s * 62},79 L${90 + s * 83},73 Q${90 + s * 90},78 ${90 + s * 85},86 L${90 + s * 64},93 Z" fill="#ffd34d" ${o}/></g>`;
    const him = `${tube("M90,124 Q86,142 94,152", 11, "#6b3f28")}<ellipse cx="90" cy="106" rx="24" ry="19" fill="#a8d83a" ${o}/><path d="M80,120 V96 M100,120 V96" ${line(4, "#6ca01e")}/>${tube("M70,102 Q58,102 57,93", 10, fur)}${tube("M110,102 Q122,102 123,93", 10, fur)}<circle cx="57" cy="91" r="7.500" fill="${fur}" ${o}/><g><circle cx="123" cy="91" r="10" fill="#ec2f3c" ${o}/><path d="M115,87 l-5,-6" ${line(9)}/><path d="M115,87 l-5,-6" ${line(4, "#ec2f3c")}/></g><circle cx="73" cy="87" r="6" fill="${fur}" ${o}/><circle cx="107" cy="87" r="6" fill="${fur}" ${o}/><ellipse cx="90" cy="84" rx="20" ry="19" fill="${fur}" ${o}/><ellipse cx="90" cy="68" rx="12" ry="8.500" fill="#f3d3ae" ${o}/><ellipse cx="90" cy="62.500" rx="5" ry="3.600" fill="${INK}"/><path d="M79,69 l-10,-4 M79,73 l-11,1 M101,69 l10,-4 M101,73 l11,1" ${line(2)}/>
      <g class="hb-rowhat" style="transform-origin:90px 88px"><path d="M90,72 Q103,80 103,88 Q103,97 90,105 Q77,97 77,88 Q77,80 90,72 Z" fill="#fff3dc" ${o}/><path d="M90,74 V103" ${line(2.6)}/><path d="M84,83 v9 M96,83 v9" ${line(2.4, "#3f8fdc")}/></g>`;
    return pic("rowboat", 180, 180, `<g class="hb-turns" style="transform-origin:90px 90px;transform:rotate(${turn}deg)"><path d="M90,5 C120,30 134,68 132,108 C131,136 126,156 118,168 Q90,176 62,168 C54,156 49,136 48,108 C46,68 60,30 90,5 Z" fill="#ec7044" ${line(4)}/><path d="M90,24 C112,44 122,74 121,108 C120,132 116,148 111,157 Q90,163 69,157 C64,148 60,132 59,108 C58,74 68,44 90,24 Z" fill="#f0c07a" ${o}/><path d="M62,126 H118 V140 H64 Z M66,58 Q90,50 114,58 L118,70 Q90,62 62,70 Z" fill="#c98d4e" ${line(2.6)}/><path d="M90,5 L79,19 Q90,26 101,19 Z" fill="#ffc737" ${o}/>${oar(-1)}${oar(1)}${fettle ? him : ""}</g>`, p);
  };
  P.buoy = (p = {}) => pic("buoy", 90, 130, `<path d="M45,30 V12" ${line(9)}/><path d="M45,30 V12" ${line(4, "#b9793f")}/><circle cx="45" cy="12" r="9" fill="#ffe27a" ${line(3.4)}/><path d="M34,30 H56 L70,92 H20 Z" fill="#ec4b42" ${line(4)}/><path d="M30.500,48 H59.500 L64,68 H26 Z" fill="#fffdf6" ${line(3.4)}/>${shade("M48,30 H56 L70,92 H56 Z")}${shine("M36,37 l-1.500,7 M29,76 l-1.500,8")}<path d="M10,92 Q45,84 80,92 V102 Q76,116 45,116 Q14,116 10,102 Z" fill="#ffb13d" ${line(4)}/><path d="M-2,113 q12,-12 23,-2 q12,-10 24,0 q12,-10 24,0 q12,-10 23,2 q-6,13 -47,13 q-41,0 -47,-13 Z" fill="#fff" stroke="#9fd8ea" stroke-width="2.600"/>`, p);
  P.chest = ({ open, ...p } = {}) => pic("chest", 150, 130, `<ellipse cx="75" cy="121" rx="66" ry="6" fill="${INK}" opacity=".16"/>${open ? `<g class="hb-treasure"><path d="M75,54 L20,-4 M75,54 L48,-16 M75,54 V-20 M75,54 L102,-16 M75,54 L130,-4" stroke="#fff2a0" stroke-width="12" stroke-linecap="round" opacity=".7"/></g><path d="M16,56 L10,24 Q12,4 34,4 H116 Q138,4 140,24 L134,56 Z" fill="#7a4524" ${line(4)}/><path d="M24,54 L20,28 Q22,14 36,14 H114 Q128,14 130,28 L126,54 Z" fill="#4e2a18"/><path d="M20,66 Q26,46 42,50 Q52,34 68,44 Q84,32 96,45 Q114,38 118,52 Q132,52 132,68 Z" fill="#ffc737" ${line(3.4)}/><g fill="#ffe27a" ${line(2.6)}><circle cx="46" cy="58" r="8"/><circle cx="76" cy="53" r="8"/><circle cx="106" cy="59" r="8"/></g><path d="M60,58 l-8,-9 l5,-6 h10 l5,6 Z" transform="translate(30 4)" fill="#ff6fa8" ${line(2.6)}/>` : `<path d="M12,66 V44 Q14,14 42,14 H108 Q136,14 138,44 V66 Z" fill="#b9703a" ${line(4)}/><path d="M26,44 Q28,26 44,25" ${none} ${line(4.6, "#e0a468")}/>`}
    <path d="M12,64 H138 V112 Q138,119 131,119 H19 Q12,119 12,112 Z" fill="#a9602f" ${line(4)}/><path d="M14,92 H136" ${line(3, "#7a4524")}/><path d="M26,${open ? 64 : 17} H42 V119 H26 Z M108,${open ? 64 : 17} H124 V119 H108 Z" fill="#ffc737" ${line(3.4)}/><rect x="61" y="${open ? 66 : 56}" width="28" height="30" rx="7" fill="#ffc737" ${line(3.4)}/><circle cx="75" cy="${open ? 78 : 68}" r="4.500" fill="${INK}"/><path d="M75,${open ? 78 : 68} v9" ${line(4)}/>`, p);
  P.card = ({ move, n = 1, turn, way = "clock", place, ...p } = {}) => {
    const paper = c => `<rect x="5" y="10" width="120" height="156" rx="20" fill="${c}" ${line(4)}/><rect x="5" y="5" width="120" height="154" rx="20" fill="#fffdf2" ${line(4)}/>`, tiny = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0,-24 C10,-14 14,0 12,20 Q0,25 -12,20 C-14,0 -10,-14 0,-24 Z M0,-11 C5,-4 7,6 6,14 H-6 C-7,6 -5,-4 0,-11 Z" fill="#ec7044" fill-rule="evenodd" ${line(3)}/>`;
    if (turn) {
      const s = way === "anti" ? -1 : 1, R = 37, end = turn === 4 ? 338 : turn * 90, q = a => [65 + s * R * Math.sin(rad(a)), 61 - R * Math.cos(rad(a))].map(r1), tip = q(end), arc = `M${q(0)} A${R},${R} 0 ${end > 180 ? 1 : 0} ${s > 0 ? 1 : 0} ${q(end - 8)}`, c = s > 0 ? "#3fae8f" : "#8a63d2";
      return pic("card", 130, 170, `${paper(c)}<circle cx="65" cy="61" r="${R}" ${none} stroke="#d5d8ea" stroke-width="6" stroke-dasharray="3 9" stroke-linecap="round"/>${tiny(65, 61, .78)}${tube(arc, 9, c, 7)}<path transform="translate(${tip}) rotate(${s * end + (s > 0 ? 0 : 180)})" d="M-5,-16 L17,0 L-5,16 Z" fill="${c}" ${line(3.6)}/>${Array.from({ length: turn }, (_, i) => { const x = 65 + (i - (turn - 1) / 2) * 27 - 10; return `<path d="M${x},138 h9 v9" fill="#ffe27a" ${line(2.2)}/><path d="M${x},124 V147 H${x + 21}" ${none} ${line(4)}/>`; }).join("")}`, p);
    }
    if (place) {
      const b = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#ec4b42" ${line(3.4)}/><path d="M${x - 13},${y} h26" ${line(6, "#fffdf6")}/><circle cx="${x}" cy="${y}" r="14" ${none} ${line(3.4)}/>`, [bx, by, tx, ty] = { above: [65, 104, 65, 40], below: [65, 60, 65, 122], left: [86, 82, 34, 82], right: [44, 82, 96, 82], between: [0, 0, 65, 82] }[place] || [65, 104, 65, 40];
      return pic("card", 130, 170, `${paper("#ffb13d")}${place === "between" ? tiny(28, 82, .8) + tiny(102, 82, .8) : tiny(bx, by, 1.15)}${b(tx, ty)}`, p);
    }
    const bk = move === "back", c = bk ? "#ff8a5c" : "#3f8fdc";
    return pic("card", 130, 170, `${paper(c)}<path ${bk ? 'transform="rotate(180 65 69)"' : ""} d="M65,17 L108,62 H87 V120 H43 V62 H22 Z" fill="${c}" ${line(4)}/>${text(65, bk ? 60 : 78, 42, n, `fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`)}${Array.from({ length: n }, (_, i) => `<rect x="${r1(65 + (i - (n - 1) / 2) * 21 - 8)}" y="${131}" width="16" height="16" rx="4" fill="#8edbf5" ${line(2.6)}/>`).join("")}`, p);
  };

  // ============================================================ CATCH OF THE DAY. Four fish with four quite different outlines, all the same width so stacks are fair.
  const peep = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${line(2.6)}/><circle cx="${x - 1}" cy="${y + .5}" r="${r * .52}" fill="#1c1535"/><circle cx="${x}" cy="${y - 1.4}" r="${r * .2}" fill="#fff"/>`;
  const FISH = {
    herring: `<path d="M104,50 L134,26 Q128,50 134,76 Z" fill="#2486cf" ${line(3.4)}/><path d="M60,34 Q72,16 86,34 Z M66,66 Q76,80 86,64 Z" fill="#2486cf" ${line(3)}/><path d="M6,52 C22,26 76,22 112,50 C76,78 24,78 6,52 Z" fill="#48b8f0" ${line(3.4)}/><path d="M12,56 C36,66 80,64 108,51 C76,78 28,76 12,56 Z" fill="#d6f3ff"/><path d="M56,40 l8,8 l-8,8 M70,39 l8,9 l-8,8 M84,42 l6,7 l-6,6" ${none} ${line(3.4, "#1c6cae")}/><path d="M42,35 q9,16 0,33" ${none} ${line(3)}/>${peep(27, 46)}<path d="M10,56 q7,4 13,0" ${none} ${line(2.6)}/>`,
    plaice: `<path d="M106,50 L132,34 Q138,50 132,66 Z" fill="#8f5a2a" ${line(3.4)}/><path d="M10,50 L42,10 Q66,2 88,14 L118,50 L88,87 Q66,98 42,90 Z" fill="#8f5a2a" ${line(3.4)}/><path d="M14,50 C28,18 84,16 110,50 C84,84 28,82 14,50 Z" fill="#c98d4e" ${line(3)}/><path d="M46,14 l3,8 M62,9 v8 M78,14 l-3,8 M46,86 l3,-8 M62,91 v-8 M78,86 l-3,-8" ${line(2.6)}/><g fill="#ff8a3d" ${line(2)}><circle cx="60" cy="38" r="6"/><circle cx="82" cy="50" r="6.500"/><circle cx="60" cy="63" r="6"/></g>${peep(33, 39, 6.5)}${peep(43, 51, 6)}<path d="M19,56 q6,5 12,3" ${none} ${line(2.6)}/>`,
    puffer: `<path d="M104,50 L130,34 Q126,50 130,66 Z" fill="#e08a12" ${line(3.4)}/><path d="${Array.from({ length: 28 }, (_, i) => { const t = 2 * Math.PI * i / 28, R = i % 2 ? 37 : 47; return `${i ? "L" : "M"}${r1(62 + R * 1.08 * Math.cos(t))},${r1(50 + R * Math.sin(t))}`; }).join(" ")} Z" fill="#ffc737" ${line(3.4)}/><path d="M27,62 Q62,74 97,62 Q88,87 62,87 Q36,87 27,62 Z" fill="#fff6d8"/><path d="M78,46 q17,-4 17,8 q-7,9 -18,3 Z" fill="#e08a12" ${line(3)}/>${peep(38, 40, 8.5)}${peep(61, 40, 8.5)}<ellipse cx="48" cy="60" rx="5" ry="5.500" fill="#8c2440" ${line(2.6)}/><ellipse cx="31" cy="54" rx="5" ry="3.500" fill="#ff7f6b" opacity=".65"/><ellipse cx="68" cy="56" rx="5" ry="3.500" fill="#ff7f6b" opacity=".65"/>`,
    angel: `<path d="M98,50 L132,18 Q116,50 132,82 Z" fill="#6c49b5" ${line(3.4)}/><path d="M36,34 Q60,14 100,2 Q88,24 92,42 Z M36,66 Q60,86 100,98 Q88,76 92,58 Z" fill="#6c49b5" ${line(3.4)}/><path d="M8,50 Q32,18 66,18 Q90,24 106,50 Q90,76 66,82 Q32,82 8,50 Z" fill="#b99bf0" ${line(3.4)}/><path d="M48,21 Q58,50 48,79 L62,82 Q72,50 62,18 Z M78,22 Q87,50 78,78 L88,71 Q95,50 88,29 Z" fill="#fff6d8" ${line(2.6)}/>${peep(32, 45)}<path d="M14,55 q6,3 11,0" ${none} ${line(2.6)}/>`
  };
  P.fishes = Object.keys(FISH);
  P.fish = ({ kind = "herring", half, ...p } = {}) => pic("fish", 140, 100, half ? `<svg x="0" y="0" width="70" height="100" viewBox="0 0 70 100">${FISH[kind] || FISH.herring}</svg><path d="M70,8 V92" ${none} ${line(3.4)} stroke-dasharray="7 7"/>` : FISH[kind] || FISH.herring, p);
  P.boot = (p = {}) => pic("boot", 140, 100, `<path d="M58,12 H100 L103,60 Q104,86 98,88 H26 Q14,88 16,74 Q18,60 40,58 Q58,54 58,36 Z" fill="#4da05a" ${line(3.4)}/>${shade("M88,14 H100 L103,60 Q104,84 98,88 H70 Q90,76 88,14 Z", .18)}<path d="M53,10 H105 V24 H53 Z" fill="#7dcb7a" ${line(3.4)}/><path d="M14,82 H102 V94 H18 Q12,94 14,82 Z" fill="#2f6e4c" ${line(3.4)}/>${shine("M26,72 q4,-6 15,-7 M66,32 v12")}<path d="M100,40 q14,-8 20,4 q10,14 -4,20 M110,52 q12,4 8,16" ${none} ${line(4, "#3f8f6a")}/>`, p);
  P.crate = ({ w = 160, h = 130, fish, ...p } = {}) => {
    const s = Math.min((w - 48) / 140, (h - 42) / 100), k = FISH[fish] ? FISH[fish] : fish === "boot" ? P.boot().replace(/^<svg[^>]*>|<\/svg>$/g, "") : "";
    return pic("crate", w, h, `<rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="9" fill="#a9682f" ${line(4)}/><rect x="4" y="4" width="${w - 8}" height="${h - 14}" rx="9" fill="#e9b66c" ${line(4)}/><rect x="19" y="15" width="${w - 38}" height="${h - 36}" rx="7" fill="#fff6e0" ${o}/><path d="M19,${h * .5} H8 M${w - 19},${h * .5} H${w - 8}" ${line(3, "#a9682f")}/><g fill="#8f5a2a"><circle cx="12" cy="13" r="2.800"/><circle cx="${w - 12}" cy="13" r="2.800"/><circle cx="12" cy="${h - 19}" r="2.800"/><circle cx="${w - 12}" cy="${h - 19}" r="2.800"/></g>${k ? `<g transform="translate(${r1(w / 2 - 70 * s)} ${r1(h / 2 - 3 - 50 * s)}) scale(${r1(s * 100) / 100})">${k}</g>` : ""}`, p);
  };
  P.tally = ({ n = 5, ...p } = {}) => {
    const H = n > 10 ? 210 : 120, wob = i => [0, 2, -2, 1][i % 4];
    return pic("tally", 300, H, `<rect x="5" y="12" width="290" height="${H - 16}" rx="16" fill="#3fae9f" ${line(4)}/><rect x="5" y="6" width="290" height="${H - 17}" rx="16" fill="#fffdf2" ${line(4)}/><circle cx="150" cy="8" r="7" fill="#ec4b42" ${o}/>${Array.from({ length: Math.min(20, n) }, (_, i) => { const g = Math.floor(i / 5), k = i % 5, x = 43 + (g % 2) * 134, y = 27 + (g >> 1) * 86; return k < 4 ? `<path d="M${x + k * 23 + wob(i)},${y} L${x + k * 23 - wob(i + 1)},${y + 64}" ${line(8)}/>` : `<path d="M${x - 17},${y + 52} L${x + 86},${y + 12}" ${line(8, "#d8432f")}/>`; }).join("")}`, p);
  };
  P.trophy = (p = {}) => pic("trophy", 130, 160, `<ellipse cx="65" cy="152" rx="44" ry="6" fill="${INK}" opacity=".16"/>${tube("M32,34 C6,30 8,70 40,74 M98,34 C124,30 122,70 90,74", 7, "#ffc737")}<path d="M56,92 H74 L78,122 H52 Z" fill="#dc8a1c" ${line(4)}/><path d="M28,16 H102 C104,58 92,96 65,98 C38,96 26,58 28,16 Z" fill="#ffc737" ${line(4)}/>${shade("M86,18 H102 C104,58 92,96 65,98 C82,86 90,58 86,18 Z", .18)}<ellipse cx="65" cy="17" rx="37" ry="8" fill="#fff0ad" ${line(4)}/>${shine("M38,36 Q39,56 47,70", 6, .85)}<path d="M50,52 q14,-15 27,0 l9,-8 v18 l-9,-7 q-13,14 -27,-3 Z" fill="#4f86e6" ${o}/><circle cx="58" cy="51" r="2.400" fill="${INK}"/><path d="M34,122 H96 V148 H34 Z" fill="#8a63d2" ${line(4)}/><path d="M48,135 H82" ${line(6, "#ffe27a")}/>`, p);
})();
