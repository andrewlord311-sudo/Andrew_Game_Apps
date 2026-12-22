/* A place for each game, all round the same harbour. Needs harbour.css and scene.js.
 *
 *   const s = HARBOUR.place(el, 'picnic', {time:'dawn|day|dusk|night', weather:'clear|fog'})      use it exactly like HARBOUR.scene(el, ...)
 *     s.set({time, weather})  s.still(true|false)  s.surprise(name)  s.remove()  s.el             s.surprises  the names for this place
 *     s.surface  {x, y, w, h} in % of el: the calm part, for the things to count
 *     s.host     {x, y, w, h} in %: solid ground for the host, feet on the bottom edge           s.wall  market only: the plain wall, for charts
 *   All three follow the screen. When it changes shape, el gets a bubbling 'harbour:place' event: lay things out again then.
 *   HARBOUR.place.layout(name, width, height) -> {surface, host, wall} without drawing anything.
 *
 *   picnic   Fair Shares       gingham cloth          basket, butterflies, mole
 *   bakery   Cut the Cake      long wooden counter    window, bread, flour
 *   shop     Shell Shop        counter, shelves       till, hatbox, window
 *   slipway  Build a Boat      plain panel on a hull  porthole, toolbox, paint
 *   cove     Turn and Go       square of still water  turtle, starfish, clam          surface is always a true square
 *   lamproom Lighthouse Clock  the big round window   lamp, telescope, trapdoor       surface is always a true square; sky shows round it
 *   market   Catch of the Day  marble slab            ice, gull, scales
 *   deck     Two Ropes         water between masts    nest, lifebelt, barrel
 *   bay      Fill and Sail     open water             rock, pot        also s.moorings {x, y, w, h}: a strip for ten full boats, props.tenboat();
 *            All Aboard                                                s.moorings.at(i) -> {x, y, w, h} for boat i (0 to 9), in fives, as big as will fit
 */
(function () {
  const HARBOUR = window.HARBOUR = window.HARBOUR || {}, INK = "#2b2250", none = 'fill="none"';
  const LIGHT = { dawn: [1, .92, .96], dusk: [.88, .7, .84], night: [.36, .45, .9] }, LAMP = { dawn: [1, .96, .95], dusk: [.97, .86, .84], night: [.92, .8, .77] };   // out of doors; indoors by lamplight
  const tint = (art, k) => !k ? art : art.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (_, h) => "#" + (h.length === 3 ? h.replace(/./g, "$&$&") : h).match(/../g).map((c, i) => Math.round(parseInt(c, 16) * k[i]).toString(16).padStart(2, "0")).join(""));
  const r1 = n => Math.round(n * 10) / 10, line = (w = 3, c = INK) => `stroke="${c}" stroke-width="${r1(w)}" stroke-linejoin="round" stroke-linecap="round"`, o = line();
  const box = (x, y, w, h, fill, more = "", rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" rx="${r1(rx)}" fill="${fill}" ${more}/>`;
  const way = (d, fill, more = "") => `<path d="${d.replace(/-?\d+\.\d{2,}/g, n => r1(+n))}" fill="${fill}" ${more}/>`;
  const put = (x, y, k, art, more = "") => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${Math.round(k * 1000) / 1000})" ${more}>${art}</g>`;
  // Something that hides until its surprise. from = where it hides, in the drawing's own units.
  const hide = (name, from, art) => `<g class="hb-s hb-pop" data-s="${name}" style="--from:${from}">${art}</g>`;
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const eyes = (x, y, gap, r = 6) => [x - gap, x + gap].map(a => `<ellipse cx="${a}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#1c1535"/><circle cx="${a + r * .3}" cy="${y - r * .4}" r="${r * .4}" fill="#fff"/>`).join("");
  const cheeks = (x, y, gap) => [x - gap, x + gap].map(a => `<ellipse cx="${a}" cy="${y}" rx="7" ry="4.6" fill="#ff7f9d" opacity=".65"/>`).join("");
  const smile = (x, y, w = 7) => `<path d="M${x - w},${y} q${w},${w} ${w * 2},0" ${none} ${line(2.6)}/>`;

  // Little visitors. Each stands on (0,0) and is about 100 tall.
  const WHO = {
    duck: `<path d="M-34,0 C-44,-34 -26,-52 0,-52 C26,-52 44,-34 34,0 Z" fill="#ffd34d" ${o}/><circle cx="0" cy="-66" r="30" fill="#ffd34d" ${o}/><path d="M-4,-95 q-2,-13 8,-15 q-2,7 3,14" fill="#ffd34d" ${o}/>${eyes(0, -72, 12, 5.5)}${cheeks(0, -60, 20)}<path d="M-15,-62 Q0,-70 15,-62 Q0,-46 -15,-62 Z" fill="#ff8a3d" ${o}/>`,
    mouse: `<circle cx="-27" cy="-80" r="18" fill="#b9bfd6" ${o}/><circle cx="27" cy="-80" r="18" fill="#b9bfd6" ${o}/><circle cx="-27" cy="-80" r="9" fill="#ff9bb5"/><circle cx="27" cy="-80" r="9" fill="#ff9bb5"/><path d="M-30,0 C-36,-24 -34,-36 0,-36 C34,-36 36,-24 30,0 Z" fill="#b9bfd6" ${o}/><ellipse cx="0" cy="-56" rx="34" ry="29" fill="#cfd4e6" ${o}/>${eyes(0, -61, 13)}${cheeks(0, -48, 23)}<ellipse cx="0" cy="-49" rx="5.500" ry="4" fill="#e0457f" ${line(2)}/>${smile(0, -42, 6)}`,
    mole: `<path d="M-40,0 C-44,-60 -26,-82 0,-82 C26,-82 44,-60 40,0 Z" fill="#6d5a86" ${o}/>${eyes(0, -56, 13, 4.500)}<ellipse cx="0" cy="-42" rx="13" ry="9" fill="#ff9bb5" ${o}/>${smile(0, -29, 8)}${cheeks(0, -40, 26)}<path d="M-46,-4 q-4,-19 10,-19 q14,0 12,19 Z M46,-4 q4,-19 -10,-19 q-14,0 -12,19 Z" fill="#ff9bb5" ${o}/><path d="M-34,-10 v5 M34,-10 v5" ${line(2.400)}/>`,
    gull: `<path d="M-32,0 C-42,-30 -30,-50 0,-50 C30,-50 42,-30 32,0 Z" fill="#fff" ${o}/><path d="M-32,-32 C-60,-44 -68,-62 -70,-74 C-50,-72 -34,-60 -22,-44 Z M32,-32 C60,-44 68,-62 70,-74 C50,-72 34,-60 22,-44 Z" fill="#a9bcd8" ${o}/><circle cx="0" cy="-66" r="27" fill="#fff" ${o}/>${eyes(0, -71, 11, 5)}${cheeks(0, -60, 18)}<path d="M-13,-62 Q0,-70 13,-62 L0,-46 Z" fill="#ffb13d" ${o}/>`,
    octopus: `<path d="M-30,-34 C-62,-30 -64,-2 -48,2 C-40,4 -40,-8 -34,-10 C-34,8 -14,8 -12,-6 C-8,8 8,8 12,-6 C14,8 34,8 34,-10 C40,-8 40,4 48,2 C64,-2 62,-30 30,-34 Z" fill="#a87be0" ${o}/><path d="M0,-98 C-34,-98 -42,-72 -36,-50 Q-30,-28 0,-28 Q30,-28 36,-50 C42,-72 34,-98 0,-98 Z" fill="#b99bf0" ${o}/>${eyes(0, -58, 14, 7)}${cheeks(0, -44, 25)}${smile(0, -44)}<path d="M-24,-78 q4,-9 13,-11" ${none} ${line(5, "#fff")} opacity=".7"/>`,
    rabbit: `<path d="M-24,-78 C-40,-124 -14,-130 -7,-86 Z M24,-78 C40,-124 14,-130 7,-86 Z" fill="#fff" ${o}/><path d="M-19,-86 C-26,-112 -15,-112 -12,-88 Z M19,-86 C26,-112 15,-112 12,-88 Z" fill="#ff9bb5"/><path d="M-28,0 C-36,-26 -30,-38 0,-38 C30,-38 36,-26 28,0 Z" fill="#fff" ${o}/><ellipse cx="0" cy="-60" rx="32" ry="29" fill="#fff" ${o}/>${eyes(0, -64, 12)}${cheeks(0, -52, 21)}<path d="M-4,-55 h8 l-4,5 Z" fill="#e0457f" ${line(1.800)}/>${smile(0, -47, 5)}`,
    fish: `<path d="M-26,-30 L-26,0 H26 L26,-30 Z" fill="#48b8f0" ${o}/><path d="M0,-92 C-34,-88 -38,-50 -30,-24 H30 C38,-50 34,-88 0,-92 Z" fill="#48b8f0" ${o}/><path d="M-32,-40 l-24,-12 l6,24 Z M32,-40 l24,-12 l-6,24 Z M-10,-90 q10,-20 20,0 Z" fill="#2486cf" ${o}/>${eyes(0, -60, 13)}${cheeks(0, -46, 21)}<ellipse cx="0" cy="-42" rx="6" ry="5" fill="#8c2440" ${line(2.4)}/>`
  };
  const visitor = k => WHO[k];
  const sparkle = pts => pts.map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" fill="#ffe27a" ${line(2.4)}/>`).join("");
  const flower = (x, y, k, c) => put(x, y, k, `<path d="M0,0 V-26 M0,-8 q-13,0 -15,-11 q12,-1 15,11" fill="#6dbd64" ${line(3, "#3f8f4a")}/><g fill="${c}" ${line(2.4)}>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-41" rx="6.500" ry="8.500" transform="rotate(${a} 0 -32)"/>`).join("")}<circle cx="0" cy="-32" r="5.500" fill="#ffc02e"/></g>`);
  const tuft = (x, y, k) => put(x, y, k, `<path d="M-12,0 q0,-12 -8,-18 M-2,0 q0,-16 2,-24 M8,0 q2,-12 10,-16" ${none} ${line(4, "#4f9a50")}/>`);

  // Borrow the town, the lighthouse and the clouds from the big scene, already lit for the time of day
  const borrowed = {};
  function lend(time) {
    if (borrowed[time]) return borrowed[time];
    const d = document.createElement("div"); HARBOUR.scene(d, { time });
    const art = s => { const e = d.querySelector(s); return e ? e.innerHTML : ""; };
    return borrowed[time] = { town: art(".hb-town"), townLit: art(".hb-town-lit"), light: art(".hb-light"), lightLit: art(".hb-light-lit"), cloudA: art(".hb-cloud-a"), cloudB: art(".hb-cloud-b") };
  }
  const nest = (svg, x, y, w, h, more = "") => svg.replace("<svg ", `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" ${more} `);

  // c = {W, H, u: 1% of the shorter side, tall: portrait, lw: the ink line}
  const hostAt = (c, bottom = .965) => { const w = Math.min(c.W * .26, c.u * 26), h = Math.min(c.H * .2, c.u * 24); return { x: Math.max(c.W * .02, c.u * 2), y: c.H * bottom - h, w, h }; };
  // Things that indoor places share: a counter from edge to edge, with the floor in front of it
  const COUNTER = { top: .4, edge: .755, floor: .895 };
  const counterAt = c => ({ surface: { x: c.W * .05, y: c.H * (COUNTER.top + .025), w: c.W * .9, h: c.H * (COUNTER.edge - COUNTER.top - .04) }, host: hostAt(c) });
  function counter(c, top, grain, front, panel, boards) {
    const { W, H, lw } = c, y0 = H * COUNTER.top, y1 = H * COUNTER.edge, lip = H * .035, y2 = y1 + lip, y3 = H * COUNTER.floor, n = Math.max(3, Math.round(W / (c.u * 32))), pw = W / n;
    return `${box(-9, y3 - 2, W + 18, H - y3 + 12, boards, line(lw))}${way(times(3, i => `M0,${y3 + (H - y3) * (i + 1) / 3.4} H${W} `), "none", line(lw * .7) + ' opacity=".35"')}
      ${box(-9, y2, W + 18, y3 - y2, front, line(lw))}${times(n, i => box(i * pw + pw * .1, y2 + (y3 - y2) * .24, pw * .8, (y3 - y2) * .54, panel, line(lw * .8), c.u))}${box(-9, y2, W + 18, (y3 - y2) * .15, INK, 'opacity=".16"')}
      ${box(-9, y0, W + 18, y1 - y0, top, line(lw))}${box(-9, y0 + lw / 2, W + 18, H * .014, "#ffffff", 'opacity=".45"')}
      ${way([.2, .47, .76].map((t, i) => { const y = y0 + (y1 - y0) * t, x = W * [.06, .5, .2][i], l = W * [.26, .34, .3][i]; return `M${x},${y} q${l / 4},${c.u * .7} ${l / 2},0 t${l / 2},0`; }).join(" "), "none", line(lw * .7, grain) + ' opacity=".55"')}
      ${box(-9, y1, W + 18, lip, grain, line(lw))}${box(-9, y1 + lw, W + 18, lip * .22, "#ffffff", 'opacity=".5"')}`;
  }
  // A window with the harbour outside. The wall is drawn round it, so what is behind really is behind.
  const frame = (c, x, y, w, h, wood = "#c98d4e", bars = true) => { const t = c.u * 1.7, { lw } = c; return `<path d="M${x - t},${y - t} h${w + 2 * t} v${h + 2 * t} h${-w - 2 * t} Z M${x},${y} v${h} h${w} v${-h} Z" fill="${wood}" fill-rule="evenodd" ${line(lw)}/>${bars ? box(x + w / 2 - t * .35, y, t * .7, h, wood, line(lw * .7)) + box(x, y + h * .42, w, t * .7, wood, line(lw * .7)) : ""}${box(x - t * 2, y + h + t * .5, w + t * 4, t * 1.5, "#e9b66c", line(lw), t * .4)}`; };
  const hole = (x, y, w, h) => `M${r1(x)},${r1(y)} v${r1(h)} h${r1(w)} v${r1(-h)} Z`;
  const shelf = (c, x, y, w) => `${way(`M${x + w * .12},${y} v${c.u * 3} l${c.u * 2},${-c.u * 3} Z M${x + w * .88},${y} v${c.u * 3} l${-c.u * 2},${-c.u * 3} Z`, "#a9682f", line(c.lw * .8))}${box(x, y - c.u * .5, w, c.u * 1.6, "#c98d4e", line(c.lw * .9), c.u * .3)}`;

  const PLACE = {};

  // ============================================================ PICNIC
  PLACE.picnic = {
    names: { basket: "The picnic basket", butterflies: "Some flowers", mole: "A molehill" }, hz: .25, orb: .7,
    layout(c) { const { W, H } = c, m = W * (c.tall ? .035 : .1), lean = W * .055, y0 = H * .41, y1 = H * .775; return { cloth: [m, lean, y0, y1], surface: { x: m + lean, y: y0 + H * .012, w: W - 2 * (m + lean), h: y1 - y0 - H * .03 }, host: hostAt(c) }; },
    draw(c, { cloth: [m, lean, y0, y1] }) {
      const { W, H, u, lw } = c, crest = H * .345, k = u / 9;
      // each point of the cloth, across (0-1) and down (0-1): rows widen towards us
      const at = (a, d) => { const t = d * (1 + .22 * d) / 1.22, l = m + lean * (1 - t); return `${r1(l + (W - 2 * l) * a)},${r1(y0 + (y1 - y0) * t)}`; };
      let nc = Math.round((W - 2 * m) / (u * 7)); nc += 1 - nc % 2; let nr = Math.round((y1 - y0) / ((W - 2 * m) / nc)); nr += 1 - nr % 2;
      const red = 'fill="#f27d86" opacity=".34"', stripes = times((nc + 1) / 2, i => `<path d="M${at(2 * i / nc, 0)} L${at((2 * i + 1) / nc, 0)} L${at((2 * i + 1) / nc, 1)} L${at(2 * i / nc, 1)} Z" ${red}/>`) + times((nr + 1) / 2, i => `<path d="M${at(0, 2 * i / nr)} L${at(1, 2 * i / nr)} L${at(1, (2 * i + 1) / nr)} L${at(0, (2 * i + 1) / nr)} Z" ${red}/>`);
      const edge = `M${at(0, 0)} L${at(1, 0)} L${at(1, 1)} L${at(0, 1)} Z`, bx = W * (c.tall ? .2 : .17), fx = W * (c.tall ? .9 : .945), mx = W * (c.tall ? .52 : .56), my = H * .935;
      const fly = (x, y, s, col) => put(x, y, s, `<path d="M0,0 C-10,-26 -34,-22 -26,-2 C-34,12 -14,20 0,4 C14,20 34,12 26,-2 C34,-22 10,-26 0,0 Z" fill="${col}" ${o}/><path d="M0,-8 V10" ${line(5)}/>`);
      return { art: `${way(`M-9,${crest + H * .03} C${W * .2},${crest - H * .03} ${W * .42},${crest + H * .005} ${W * .6},${crest + H * .012} S${W * .9},${crest - H * .025} ${W + 9},${crest + H * .02} V${H + 9} H-9 Z`, "#8fd07a", line(lw))}
        ${way(`M-9,${H * .47} C${W * .1},${H * .43} ${W * .9},${H * .43} ${W + 9},${H * .47} V${H + 9} H-9 Z`, "#a3db86")}${way(`M-9,${H * .86} Q${W * .5},${H * .8} ${W + 9},${H * .87} V${H + 9} H-9 Z`, "#7cc46d")}
        ${put(bx, y0 + u * .6, k, `${hide("basket", "translate(0px, 62px)", `<g transform="translate(0 -44)">${visitor("duck")}<path d="M20,-26 l34,-14 l4,18 Z" fill="#ffe0a3" ${o}/><path d="M24,-24 l32,-9" ${line(5, "#4da05a")}/></g>`)}<path d="M-46,-50 C-40,-104 40,-104 46,-50" ${none} ${line(13)}/><path d="M-46,-50 C-40,-104 40,-104 46,-50" ${none} ${line(7, "#d99a55")}/><path d="M-58,-52 H58 L48,0 H-48 Z" fill="#d99a55" ${o}/><path d="M-54,-34 H54 M-51,-17 H51 M-36,-50 L-30,-2 M-12,-50 V-2 M12,-50 V-2 M36,-50 L30,-2" ${line(3, "#a9682f")}/><path d="M-62,-58 H62 V-44 H-62 Z" fill="#efbd78" ${o}/><path d="M18,-58 h36 l-5,28 l-13,-9 l-13,9 Z" fill="#fffdf4" ${o}/>`)}
        ${way(`M${m - u},${y1 + u * 1.5} H${W - m + u} L${W - m - u},${y1 - u} H${m + u} Z`, INK, 'opacity=".2"')}<path d="${edge}" fill="#fffaf0"/>${stripes}<path d="${edge}" ${none} ${line(lw * 1.2)}/>
        ${times(nc, i => { const [x, y] = at((i + .5) / nc, 1).split(",").map(Number), w = (W - 2 * m) / nc / 2; return way(`M${x - w},${y} v${u * .9} q${w},${u * 1.5} ${w * 2},0 v${-u * .9} Z`, i % 2 ? "#fffaf0" : "#f9b5b8", line(lw)); })}
        ${tuft(W * .07, H * .39, k)}${tuft(W * .47, H * .375, k * .9)}${tuft(W * .36, H * .93, k * 1.1)}${tuft(W * .72, H * .9, k * 1.2)}
        ${flower(fx - u * 7, H * .375, k * .85, "#ff8fc0")}${flower(fx - u * 1.5, H * .39, k * 1.05, "#ffd34d")}${flower(fx + u * 2.4, H * .372, k * .8, "#fff")}
        ${hide("butterflies", `translate(0px, ${r1(u * 9)}px)`, fly(fx - u * 7, H * .28, k * .8, "#ff9fd0") + fly(fx - u * 1, H * .23, k, "#7fd8ff") + fly(fx - u * 12, H * .22, k * .7, "#ffd34d"))}
        ${put(mx, my, k * .95, `<path d="M-58,4 q58,14 116,0 q-10,-20 -58,-20 q-48,0 -58,20 Z" fill="#5b3a2a" ${o}/>${hide("mole", "translate(0px, 70px)", visitor("mole"))}<path class="hb-front" d="M-66,14 C-62,-14 -40,-8 -30,-12 Q0,2 30,-12 C42,-8 62,-14 66,14 Q0,28 -66,14 Z" fill="#9a6a45" ${o}/><path d="M-34,6 h8 M4,10 h9 M34,3 h7" ${line(4, "#6e4530")}/>`, 'class="hb-clipped"')}`,
        taps: { basket: [bx - u * 7, y0 - u * 9, u * 14, u * 12], butterflies: [fx - u * 9, H * .29, u * 14, u * 11], mole: [mx - u * 7, my - u * 6, u * 14, u * 10] } };
    }
  };

  // ============================================================ BAKERY
  const loaf = (x, y, k, c = "#d99042") => put(x, y, k, `<path d="M-40,0 C-52,-34 -30,-46 0,-46 C30,-46 52,-34 40,0 Z" fill="${c}" ${o}/><path d="M-20,-40 q8,9 2,20 M0,-43 q8,9 2,20 M20,-40 q8,9 2,20" ${none} ${line(5, "#ffe0a3")}/>`);
  PLACE.bakery = {
    names: { window: "The window", bread: "Warm bread", flour: "A sack of flour" }, inside: true, hz: .29, orb: .58,
    layout: counterAt,
    draw(c) {
      const { W, H, u, lw } = c, y0 = H * COUNTER.top, ww = Math.min(W * .4, u * 58), wh = H * .215, wx = W / 2 - ww / 2, wy = H * .125, sw = W * .24, k = Math.min(u / 7, sw / 165), lx = W * .025, rx = W - lx - sw, sy = H * .335;
      return { art: `<path d="M-9,-9 H${W + 9} V${y0 + 9} H-9 Z ${hole(wx, wy, ww, wh)}" fill="#ffdcb8" fill-rule="evenodd" ${line(lw)}/>${times(Math.ceil(W / (u * 12)), i => box(i * u * 12, 0, u * 3.5, y0, "#ffd0a3", `opacity=".${i * u * 12 > wx - u * 5 && i * u * 12 < wx + ww + u * 2 ? 0 : 6}"`))}
        ${hide("window", `translate(0px, ${r1(u * 16)}px)`, put(W / 2 + ww * .2, wy + wh, u / 8.5, visitor("gull") + `<ellipse cx="0" cy="-42" rx="19" ry="9" fill="#d99042" ${o}/>`))}${box(wx - u * 2, wy + wh, ww + u * 4, u * 9, "#ffdcb8")}${frame(c, wx, wy, ww, wh, "#fff3dc")}
        ${way(`M${wx - u * 3},${wy - u * 2.5} H${wx + ww + u * 3} v${u * 3} ${times(8, () => `q${-(ww + u * 6) / 16},${u * 3.6} ${-(ww + u * 6) / 8},0 `)} Z`, "#ff8f7a", line(lw))}
        ${shelf(c, lx, sy, sw)}<g class="hb-swap" data-s="bread">${loaf(lx + sw * .28, sy - u * .5, k * .8)}</g>${hide("bread", "scale(.92)", put(lx + sw * .28, sy - u * .5, k * 1.1, loaf(0, 0, 1) + `<path d="M-16,-20 q5,-7 10,0 M6,-20 q5,-7 10,0" ${none} ${line(3)}/>${smile(0, -13, 6)}<path d="M-18,-56 q-7,-9 0,-18 M2,-58 q-7,-9 0,-18 M22,-56 q-7,-9 0,-18" ${none} ${line(5, "#fff")}/>`))}${loaf(lx + sw * .72, sy - u * .5, k * .72, "#b9702c")}
        ${shelf(c, rx, sy, sw)}${put(rx + sw * .3, sy - u * .5, k, `${hide("flour", "translate(0px, 46px)", `<g transform="translate(0 -34) scale(.8)">${visitor("mouse")}</g>`)}<path d="M-32,0 C-42,-30 -30,-44 -26,-56 H26 C30,-44 42,-30 32,0 Z" fill="#fffaf0" ${o}/><path d="M-28,-56 q28,11 56,0 q0,-10 -8,-11 q-20,7 -40,0 q-8,1 -8,11 Z" fill="#e9dcc4" ${o}/><path d="M0,-12 V-38 M0,-18 q-12,-2 -11,-12 q10,1 11,12 M0,-18 q12,-2 11,-12 q-10,1 -11,12" fill="#ffc737" ${line(2.6)}/>${hide("flour", "scale(.6)", `<g fill="#fff" ${line(2, "#c9bfae")}><circle cx="-44" cy="-70" r="11"/><circle cx="46" cy="-66" r="13"/><circle cx="-36" cy="-98" r="8"/><circle cx="40" cy="-100" r="9"/></g>`)}`)}
        ${put(rx + sw * .76, sy - u * .5, k * .9, `<path d="M-20,0 V-44 H20 V0 Q0,6 -20,0 Z" fill="#cdeefc" ${o}/><path d="M-15,-4 V-28 H15 V-4 Q0,0 -15,-4 Z" fill="#d99a55"/><path d="M-24,-44 h48 v-11 h-48 Z" fill="#ff8f7a" ${o}/><path d="M-13,-34 v14" ${line(4, "#fff")}/>`)}
        ${counter(c, "#f6d6a2", "#c98d4e", "#e58a6f", "#f2a58a", "#b98a63")}`,
        taps: { window: [wx, wy, ww, wh], bread: [lx, sy - u * 9, sw * .52, u * 11], flour: [rx, sy - u * 9, sw * .55, u * 11] } };
    }
  };

  // ============================================================ SHOP
  PLACE.shop = {
    names: { till: "The till", hatbox: "A hat box", window: "The window" }, inside: true, hz: .3, orb: .8,
    layout: counterAt,
    draw(c) {
      const { W, H, u, lw } = c, y0 = H * COUNTER.top, gap = W * .025, ww = W * .25, wh = H * .2, wx = W - gap * 1.6 - ww, wy = H * .135, sx = gap, sw = wx - gap * 3, s1 = H * .225, s2 = H * .36, k = Math.min(u / 7.6, sw / 430), hats = HARBOUR.hats || {}, tx = sx + sw * .84;
      const hat = (h, f, y) => put(sx + sw * f - 30 * k * 1.15, y - u * .5 - 16.5 * k * 1.15, k * 1.15, hats[h] || ""), jar = (f, y, col, dots) => put(sx + sw * f, y - u * .5, k * .86, `<path d="M-23,0 V-44 Q-23,-52 -14,-52 H14 Q23,-52 23,-44 V0 Q0,6 -23,0 Z" fill="#dff3fb" ${o}/><g fill="${col}" ${line(2)}>${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("")}</g><path d="M-19,-52 h38 v-11 h-38 Z" fill="#a9682f" ${o}/><path d="M-15,-42 v16" ${line(4, "#fff")}/>`), sweets = [[-11, -8], [9, -8], [-2, -21], [12, -27], [-13, -30]];
      return { art: `<path d="M-9,-9 H${W + 9} V${y0 + 9} H-9 Z ${hole(wx, wy, ww, wh)}" fill="#bfe6dc" fill-rule="evenodd" ${line(lw)}/>
        ${hide("window", `translate(0px, ${r1(u * 16)}px)`, put(wx + ww * .32, wy + wh, Math.min(u / 9, ww / 160), visitor("octopus")))}${box(wx - u * 2, wy + wh, ww + u * 4, y0 - wy - wh, "#bfe6dc")}${frame(c, wx, wy, ww, wh, "#fff3dc")}
        ${box(sx, H * .1, sw, y0 - H * .1, "#9ed3c6", line(lw), u)}${shelf(c, sx, s1, sw)}${shelf(c, sx, s2, sw)}
        ${hat("captain", .13, s1)}${jar(.33, s1, "#ff8fc0", sweets)}${hat("bobble", .53, s1)}${jar(.72, s1, "#ffd34d", sweets)}${hat("rain", .89, s1)}
        ${put(sx + sw * .19, s2 - u * .5, k, `${hide("hatbox", "translate(0px, 58px)", `<g transform="translate(0 -20) scale(.72)">${visitor("rabbit")}</g>`)}<g class="hb-swap" data-s="hatbox"><path d="M-44,-44 h88 v-13 h-88 Z" fill="#ff8fb4" ${o}/><path d="M0,-57 q-24,-22 -26,-4 q4,7 26,4 q22,3 26,-4 q-2,-18 -26,4 Z" fill="#ffd34d" ${o}/></g><path d="M-39,-44 H39 V0 Q0,9 -39,0 Z" fill="#ffc4d6" ${o}/><path d="M-7,-44 h14 V4 h-14 Z" fill="#ffd34d" ${line(2.4)}/>`)}
        ${jar(.42, s2, "#7fb8ff", sweets)}${hat("party", .59, s2)}
        ${put(tx, s2 - u * .5, k * .95, `${hide("till", "translate(0px, 40px)", sparkle([[-34, -88, 1.3], [0, -102, 1.7], [36, -86, 1.2]]))}<path d="M-42,-26 L-32,-60 H32 L42,-26 Z" fill="#5aa9f0" ${o}/><path d="M-27,-78 H27 V-58 H-27 Z" fill="#fff8dc" ${o}/><path d="M-14,-68 h28" ${line(5, "#ffc737")}/><g fill="#fffdf4" ${line(2)}>${[-20, 0, 20].map(x => `<circle cx="${x}" cy="-48" r="5"/><circle cx="${x * 1.2}" cy="-35" r="5"/>`).join("")}</g><path d="M-48,-26 H48 V0 H-48 Z" fill="#3f7fc9" ${o}/>${hide("till", "translate(0px, -14px)", `<path d="M-46,-14 H46 L52,8 H-52 Z" fill="#ffd34d" ${o}/><g fill="#ffb020" ${line(2)}><circle cx="-26" cy="-3" r="7"/><circle cx="0" cy="-3" r="7"/><circle cx="26" cy="-3" r="7"/></g>`)}<circle cx="0" cy="-13" r="4" fill="${INK}"/>`)}
        ${counter(c, "#fbe6c4", "#d2a064", "#5aa9f0", "#85c2f8", "#c79a70")}`,
        taps: { till: [tx - u * 6, s2 - u * 9, u * 12, u * 10], hatbox: [sx + sw * .19 - u * 6, s2 - u * 8, u * 12, u * 9.5], window: [wx, wy, ww, wh] } };
    }
  };

  // ============================================================ SLIPWAY
  PLACE.slipway = {
    names: { porthole: "The porthole", toolbox: "The toolbox", paint: "A pot of paint" }, hz: .24, orb: .7,
    layout(c) { const { W, H } = c, w = W * (c.tall ? .66 : .6), x = W * (c.tall ? .18 : .185), y = H * .335, h = H * .4; return { panel: [x, y, w, h], surface: { x: x + w * .025, y: y + h * .03, w: w * .95, h: h * .94 }, host: hostAt(c) }; },
    draw(c, { panel: [px, py, pw, ph] }) {
      const { W, H, u, lw } = c, k = u / 9.5, top = py - H * .035, low = py + ph + H * .035, bow = W * .025, stern = W * .975, cut = px + pw + W * .025, tx = W * (c.tall ? .56 : .6), bx = tx + u * 21, gy = H * .945, hx = W * (c.tall ? .112 : .117), hy = py + ph * .22, hr = Math.min(u * 5.5, W * (c.tall ? .047 : .05));
      // left: planked and painted. right: still only ribs, with the harbour showing through
      const right = y => stern - (y - top) / (low - top) * W * .06;
      return { art: `${way(`M-9,${H * .43} C${W * .3},${H * .4} ${W * .7},${H * .42} ${W + 9},${H * .4} V${H + 9} H-9 Z`, "#d9c7b4", line(lw))}${box(-9, H * .845, W + 18, H * .17, "#c9a987", line(lw))}${way(times(9, i => `M${W * (i + .5) / 9},${H * .845} l${(i - 4) * u * 1.6},${H * .17} `), "none", line(lw * .7, "#96765c"))}
        ${times(3, i => { const x = W * [.17, .5, .8][i]; return way(`M${x - u * 4},${H * .86} L${x - u * 1.5},${low - u * 3} H${x + u * 1.5} L${x + u * 4},${H * .86} Z`, "#a9682f", line(lw)); })}
        ${way(`M${cut},${low - u * 2.5} L${right(low)},${low - u * 2.5} L${right(low)},${low} H${cut} Z M${cut},${top} H${stern} V${top + u * 2.6} H${cut} Z`, "#c98d4e", line(lw))}${times(3, i => { const x = cut + (stern - cut) * (.2 + i * .3); return way(`M${x},${top + u} Q${x + u * .5},${(top + low) / 2} ${x - W * .02 * (.3 + i * .3)},${low - u}`, "none", line(u * 2 + lw * 2)) + way(`M${x},${top + u} Q${x + u * .5},${(top + low) / 2} ${x - W * .02 * (.3 + i * .3)},${low - u}`, "none", line(u * 2, "#efbd78")); })}
        ${way(`M${bow},${top - u * 2} Q${bow + W * .02},${top} ${bow + W * .07},${top} H${cut} V${low} H${px + pw * .04} C${px - W * .06},${low - H * .02} ${bow + W * .01},${py + ph * .5} ${bow},${top - u * 2} Z`, "#3fae9f", line(lw * 1.2))}
        ${way(`M${bow + W * .04},${py + ph * .46} H${px} M${bow + W * .07},${py + ph * .66} H${px} M${bow + W * .115},${py + ph * .85} H${px}`, "none", line(lw * .8, "#24796e"))}
        ${way(`M${bow},${top - u * 2} Q${bow + W * .02},${top} ${bow + W * .07},${top} H${cut} v${u * 2} H${bow + W * .07} Q${bow + W * .02},${top + u * 2} ${bow + u * .6},${top + u} Z`, "#ffc737", line(lw))}
        ${box(px, py, pw, ph, "#fff0d2", line(lw * 1.2), u)}${way(`M${px + u * 1.2},${py + ph - u * 3} V${py + u * 2.5} Q${px + u * 1.2},${py + u * 1.2} ${px + u * 2.5},${py + u * 1.2} H${px + pw * .3}`, "none", line(lw, "#ffffff"))}<g fill="#c98d4e" ${line(lw * .6)}>${[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => `<circle cx="${r1(px + u * 1.5 + a * (pw - u * 3))}" cy="${r1(py + u * 1.5 + b * (ph - u * 3))}" r="${r1(u * .55)}"/>`).join("")}</g>
        ${put(hx, hy, hr / 40, `<circle r="40" fill="#28506f" ${line(4)}/>${hide("porthole", "translate(0px, 18px) scale(.7)", `<g transform="translate(0 30) scale(.62)">${visitor("octopus")}</g>`)}<circle r="40" ${none} ${line(17)}/><circle r="40" ${none} ${line(10, "#ffc737")}/><path d="M-20,-14 q5,-9 13,-11" ${none} ${line(5, "#fff")} opacity=".7"/>`)}
        ${put(tx, gy, k, `${hide("toolbox", "translate(0px, 58px)", `<g transform="translate(0 -26) scale(.85)">${visitor("mouse")}<path d="M42,-14 L58,-58" ${line(11)}/><path d="M42,-14 L58,-58" ${line(5, "#d99a55")}/><path d="M44,-70 l34,12 l-6,16 l-34,-12 Z" fill="#8595b3" ${o}/></g>`)}<path d="M-20,-48 V-62 H20 V-48" ${none} ${line(7)}/><path d="M-54,-48 H54 V0 H-54 Z" fill="#ec4b42" ${o}/><path d="M-58,-50 H58 V-34 H-58 Z" fill="#ff7a6b" ${o}/><path d="M-9,-40 h18 v14 h-18 Z" fill="#ffc737" ${o}/>`)}
        ${put(bx, gy, k * .95, `${hide("paint", "scale(.5) translate(0px, 20px)", `<g ${none} stroke-width="8">${["#ff6b6b", "#ffd34d", "#69db7c", "#4dabf7"].map((q, i) => `<path d="M${-52 + i * 8},-44 A${52 - i * 8},${52 - i * 8} 0 0 1 ${52 - i * 8},-44" stroke="${q}"/>`).join("")}</g>`)}<path d="M-27,-46 V0 Q0,9 27,0 V-46 Z" fill="#dfe8f4" ${o}/><ellipse cx="0" cy="-46" rx="27" ry="8" fill="#ff8fc0" ${o}/><path d="M-27,-44 v18 q6,9 11,-2 v-10 q5,-5 9,1 v18 q6,8 10,-1 V-36" fill="#ff8fc0" ${o}/><path d="M12,-46 L30,-82" ${line(10)}/><path d="M12,-46 L30,-82" ${line(4.500, "#d99a55")}/>`)}`,
        taps: { porthole: [hx - u * 5, hy - u * 5, u * 10, u * 10], toolbox: [tx - u * 6.5, gy - u * 8, u * 12.5, u * 10], paint: [bx - u * 5, gy - u * 8, u * 10, u * 10] } };
    }
  };

  // ============================================================ COVE: straight down from above
  PLACE.cove = {
    names: { turtle: "Something in the water", starfish: "A starfish", clam: "A big shell" }, hz: 0, orb: null,
    layout(c) { const { W, H, u } = c, s = Math.min(W * .84, H * .665), x = (W - s) / 2, y = Math.max(H * .115, H * .45 - s / 2); return { surface: { x, y, w: s, h: s }, host: hostAt(c) }; },
    draw(c, { surface: q }) {
      const { W, H, u, lw } = c, k = u / 9, m = u * 2.6, l = Math.max(-u * 2, q.x - (c.tall ? m : u * 5)), r = W - l, b = q.y + q.h + m, tall = c.tall;
      // one shoreline, drawn at different sizes: wet sand, shallows, still water
      const shore = (g) => `M${l - g},-20 C${l - g - u},${b * .3} ${l - g + u},${b * .55} ${l - g},${b * .82} Q${l - g},${b + g} ${l + u * 11},${b + g} C${W * .38},${b + g + u * .8} ${W * .62},${b + g - u * .6} ${r - u * 11},${b + g} Q${r + g},${b + g} ${r + g},${b * .82} C${r + g - u},${b * .55} ${r + g + u},${b * .3} ${r + g},-20 Z`;
      const sx = tall ? W * .87 : W * .93, sy = tall ? H * .845 : H * .5, cx = W * (tall ? .56 : .6), cy = H * .94, tx = tall ? W * .85 : l + u * 7, ty = Math.max(H * .055, u * 5);
      const palm = (x, y, s, a) => put(x, y, s, `<g transform="rotate(${a})">${[0, 51, 103, 154, 206, 257, 308].map(d => `<g transform="rotate(${d})"><path d="M0,0 C18,-16 52,-18 84,2 C52,14 20,14 0,0 Z" fill="#5fb562" ${o}/><path d="M8,0 H66" ${line(2.6, "#2f7d49")}/></g>`).join("")}<circle cx="-7" cy="4" r="9" fill="#8f5a2a" ${o}/><circle cx="9" cy="2" r="9" fill="#a9682f" ${o}/></g>`);
      return { art: `${box(-9, -9, W + 18, H + 18, "#f6d794")}${times(26, i => `<circle cx="${r1((i * 137.5) % W)}" cy="${r1((i * 211.7) % H)}" r="${r1(u * .3)}" fill="#d9ab5c"/>`)}
        ${way(shore(u * 2.6), "#e2b970")}${way(shore(u * .9), "#ffffff", line(lw))}${way(shore(-u * .4), "#8fe0e2")}${way(shore(-u * 1.500), "#a9e8ea")}
        ${way(`M${l + u * 2},${H * .045} q${u * 3},${-u * 1.6} ${u * 6},0 t${u * 6},0 M${r - u * 16},${H * .03} q${u * 3},${-u * 1.6} ${u * 6},0 t${u * 6},0`, "none", line(lw, "#ffffff"))}
        ${palm(-u * .5, tall ? H * .8 : H * .2, k * (tall ? .9 : 1.5), 12)}${tall ? "" : palm(W + u, H * .72, k * 1.35, 40)}
        ${put(tx, ty, k * .8, hide("turtle", `translate(-60px, -90px) rotate(-30deg)`, `<g transform="rotate(24)"><g fill="#8fd07a" ${o}><ellipse cx="-30" cy="-26" rx="21" ry="10" transform="rotate(32 -30 -26)"/><ellipse cx="30" cy="-26" rx="21" ry="10" transform="rotate(-32 30 -26)"/><ellipse cx="-26" cy="28" rx="14" ry="8" transform="rotate(-36 -26 28)"/><ellipse cx="26" cy="28" rx="14" ry="8" transform="rotate(36 26 28)"/><circle cx="0" cy="-46" r="17"/></g><path d="M-8,-50 v2 M8,-50 v2" ${line(6)}/><ellipse rx="33" ry="37" fill="#3f9e6a" ${o}/><path d="M0,-18 L16,-8 V11 L0,20 L-16,11 V-8 Z M0,-18 V-36 M16,-8 L30,-16 M16,11 L29,19 M0,20 V36 M-16,11 L-29,19 M-16,-8 L-30,-16" fill="#6dc488" ${line(3)}/></g>`))}
        ${put(sx, sy, k * (tall ? .7 : .85), `<g class="hb-swap" data-s="starfish">${star(false)}</g>${hide("starfish", "rotate(-60deg)", `<g transform="scale(1.18) rotate(20)">${star(true)}</g>`)}`)}
        ${put(cx, cy, k * .9, `${hide("clam", "translate(0px, 14px) scale(.8)", `<path d="M-46,-14 C-52,-62 -24,-82 0,-82 C24,-82 52,-62 46,-14 Z" fill="#c9b0f5" ${o}/><path d="M0,-18 V-74 M-14,-18 L-26,-68 M14,-18 L26,-68" ${line(3, "#8a63d2")}/><path d="M-42,-14 Q0,-34 42,-14 Z" fill="#6e1f3a"/><circle cx="0" cy="-24" r="14" fill="#fffdf6" ${o}/><circle cx="-4" cy="-28" r="4" fill="#fff"/>${sparkle([[-54, -66, 1], [56, -58, 1.2]])}`)}<g class="hb-swap" data-s="clam"><path d="M-46,-14 C-46,-46 -22,-58 0,-58 C22,-58 46,-46 46,-14 Z" fill="#c9b0f5" ${o}/><path d="M0,-18 V-50 M-14,-18 L-25,-46 M14,-18 L25,-46" ${line(3, "#8a63d2")}/></g><path d="M-48,-14 Q0,-2 48,-14 Q44,12 0,14 Q-44,12 -48,-14 Z" fill="#b99bf0" ${o}/>`)}
        ${put(W * (tall ? .4 : .42), H * .955, k * .6, `<path d="M-26,0 Q-30,-26 0,-30 Q32,-28 30,0 Q0,10 -26,0 Z" fill="#a9b3c9" ${o}/><path d="M-14,-16 q6,-7 14,-8" ${none} ${line(4, "#fff")} opacity=".7"/>`)}`,
        taps: { turtle: [tx - u * 6, ty - u * 5, u * 12, u * 10], starfish: [sx - u * 5, sy - u * 5, u * 10, u * 10], clam: [cx - u * 5, cy - u * 6, u * 10, u * 9] } };
    }
  };
  const star = awake => `<path d="M0,-46 Q10,-46 13,-18 Q40,-22 44,-13 Q46,-5 21,8 Q34,32 27,38 Q19,42 0,22 Q-19,42 -27,38 Q-34,32 -21,8 Q-46,-5 -44,-13 Q-40,-22 -13,-18 Q-10,-46 0,-46 Z" fill="#ff8a5c" ${o}/><g fill="#ffd0a8"><circle cx="0" cy="-32" r="3"/><circle cx="31" cy="-10" r="3"/><circle cx="-31" cy="-10" r="3"/><circle cx="19" cy="27" r="3"/><circle cx="-19" cy="27" r="3"/></g>${awake ? eyes(0, -5, 8, 4) : `<path d="M-12,-5 q4,5 8,0 M4,-5 q4,5 8,0" ${none} ${line(2.6)}/>`}${smile(0, 5, 5)}`;

  // ============================================================ LAMP ROOM
  PLACE.lamproom = {
    names: { lamp: "The great lamp", telescope: "The telescope", trapdoor: "The trapdoor" }, inside: true, hz: .62, orb: null,
    layout(c) { const { W, H } = c, R = Math.min(W * .435, H * .355), x = W / 2, y = H * .465, s = R * 1.64; return { win: [x, y, R], surface: { x: x - s / 2, y: y - s / 2, w: s, h: s }, host: hostAt(c) }; },
    draw(c, { win: [x, y, R] }) {
      const { W, H, u, lw } = c, tall = c.tall, k = u / 11, fl = H * .855, t = u * 2.4, side = !tall && (W - 2 * R) / 2 > u * 26, lx = tall ? W * .15 : W * .1, ly = tall ? H * .165 : H * .6, lk = tall ? k * .5 : Math.min(k * 1.6, W * .17 / 130), sx = tall ? W * .84 : W * .9, tx = W * .62, ty = H * .945, tk = tall ? k : k * 1.4;
      const lamp = `<path d="M-46,0 L-34,-34 H34 L46,0 Z" fill="#46587f" ${o}/><path d="M-13,-34 h26 v-22 h-26 Z" fill="#ffc737" ${o}/>${hide("lamp", "scale(.5) translate(0px, -80px)", `<circle cx="0" cy="-112" r="92" fill="#fff2a0" opacity=".55"/><path d="M-66,-112 h-34 M66,-112 h34 M-50,-164 l-22,-22 M50,-164 l22,-22" ${line(9, "#ffd34d")}/>`)}<path d="M-46,-62 C-64,-94 -64,-130 -46,-162 H46 C64,-130 64,-94 46,-62 Z" fill="#cdeefc" ${line(4)}/><path d="M-52,-88 H52 M-56,-112 H56 M-52,-136 H52" ${line(3, "#6fa6c9")}/><g class="hb-swap" data-s="lamp"><circle cx="0" cy="-112" r="17" fill="#ffe9a0" ${o}/></g>${hide("lamp", "scale(.8) translate(0px, -20px)", `<circle cx="0" cy="-112" r="30" fill="#ffd34d" ${o}/><path d="M-13,-114 q4,-6 8,0 M5,-114 q4,-6 8,0" ${none} ${line(3)}/>${smile(0, -105, 7)}`)}<path d="M-52,-162 H52 L30,-184 H-30 Z" fill="#ffc737" ${o}/><path d="M-52,-62 H52 V-50 H-52 Z" fill="#ffc737" ${o}/><path d="M-38,-148 q-9,18 -9,34" ${none} ${line(6, "#fff")} opacity=".8"/>`;
      const scope = `<path d="M0,-70 L-34,0 M0,-70 L34,0 M0,-70 V0" ${line(13)}/><path d="M0,-70 L-34,0 M0,-70 L34,0 M0,-70 V0" ${line(7, "#a9682f")}/><g transform="rotate(24 0 -78)"><path d="M-66,-90 H-20 V-64 H-66 Z" fill="#ffc737" ${o}/><path d="M-20,-95 H34 V-59 H-20 Z" fill="#4f86e6" ${o}/><path d="M34,-90 H64 V-64 H34 Z" fill="#ffc737" ${o}/><path d="M-76,-95 h12 v36 h-12 Z" fill="#ffe08a" ${o}/><path d="M-12,-86 h36" ${line(5, "#a9ccff")}/></g>`;
      const shoot = tall ? [x - R * .45, y - R * .68] : [x - R * .45, y - R * .72];
      return { art: `<path d="M-9,-9 H${W + 9} V${H + 9} H-9 Z M${x - R},${y} a${R},${R} 0 1 0 ${2 * R},0 a${R},${R} 0 1 0 ${-2 * R},0 Z" fill="#ffeccb" fill-rule="evenodd"/>
        ${way([.14, .33, .52, .71].map((q, i) => `M0,${H * q} H${Math.max(0, x - R - t * 1.6 - (i % 2 ? u * 5 : 0))} M${W},${H * q} H${Math.min(W, x + R + t * 1.6 + (i % 2 ? 0 : u * 5))}`).join(" "), "none", line(lw * .8, "#e2c391"))}
        ${hide("telescope", `translate(${r1(-u * 14)}px, ${r1(-u * 8)}px)`, `<path d="M${r1(shoot[0] - u * 13)},${r1(shoot[1] - u * 2)} L${r1(shoot[0])},${r1(shoot[1])}" ${line(u * .9, "#fff6c8")} opacity=".8"/>${put(shoot[0], shoot[1], k * .8, sparkle([[0, 0, 1.8]]))}`)}
        <circle cx="${x}" cy="${y}" r="${r1(R + t / 2)}" ${none} stroke="${INK}" stroke-width="${r1(t + lw * 2)}"/><circle cx="${x}" cy="${y}" r="${r1(R + t / 2)}" ${none} stroke="#ffc737" stroke-width="${r1(t)}"/>${times(12, i => `<circle cx="${r1(x + (R + t / 2) * Math.sin(i * Math.PI / 6))}" cy="${r1(y - (R + t / 2) * Math.cos(i * Math.PI / 6))}" r="${r1(u * .5)}" fill="#a9661a"/>`)}
        ${box(-9, fl, W + 18, H - fl + 12, "#c98d4e", line(lw))}${box(-9, fl - u * 2, W + 18, u * 2, "#a9682f", line(lw))}${way(`M0,${fl + (H - fl) * .36} H${W} M0,${fl + (H - fl) * .72} H${W} M${W * .3},${fl} v${(H - fl) * .36} M${W * .78},${fl + (H - fl) * .36} v${(H - fl) * .36}`, "none", line(lw * .7, "#8f5a2a"))}
        ${tall ? shelf(c, W * .03, ly, W * .24) + shelf(c, W * .73, ly, W * .24) : shelf(c, W * .015, ly, W * .17)}${put(lx, ly - u * .5, lk, lamp)}${put(sx, tall ? ly - u * .5 : fl + H * .02, tall ? k * .72 : Math.min(k * 1.7, W * .19 / 140), scope)}
        ${put(tx, ty, tk, `<path d="M-56,8 L-46,-18 H46 L56,8 Z" fill="#3b241d" ${o}/>${hide("trapdoor", "translate(0px, 74px)", `<g transform="translate(0 -2) scale(.86)">${visitor("mouse")}<path d="M-31,-78 Q-20,-116 22,-104 L50,-86 Q26,-88 31,-74 Q0,-92 -31,-78 Z" fill="#7db4ea" ${o}/><circle cx="52" cy="-84" r="8" fill="#fff" ${o}/></g>`)}<path d="M-60,8 H60 V24 H-60 Z" fill="#c98d4e"/><path d="M-60,8 H60" ${line(3)}/><g class="hb-swap" data-s="trapdoor"><path d="M-56,8 L-46,-18 H46 L56,8 Z" fill="#a9682f" ${o}/><path d="M-51,-5 H51" ${line(2.600, "#7a4524")}/><ellipse cx="0" cy="1" rx="11" ry="4" ${none} ${line(3.4, "#ffc737")}/></g>`, 'class="hb-clipped"')}`,
        taps: { lamp: [lx - u * (tall ? 7 : 8), tall ? ly - u * 11 : ly - u * 25, u * (tall ? 14 : 16), u * (tall ? 12 : 26)], telescope: [sx - u * 7, (tall ? ly : fl) - u * 12, u * 14, u * 13], trapdoor: [tx - u * 6.5, ty - u * 5, u * 13, u * 9] } };
    }
  };

  // ============================================================ MARKET
  PLACE.market = {
    names: { ice: "A bucket of ice", gull: "The awning", scales: "The scales" }, hz: .33, orb: .06,
    layout(c) { const { W, H } = c, e = c.tall ? .045 : .12, x = W * e, w = W * (1 - 2 * e); return { wallBox: [x, w], wall: { x: x + W * .025, y: H * .185, w: w - W * .05, h: H * .34 }, surface: { x: x + W * .01, y: H * .55, w: w - W * .02, h: H * .195 }, host: hostAt(c) }; },
    draw(c, { wallBox: [x, w] }) {
      const { W, H, u, lw } = c, k = u / 8.6, y0 = H * .535, y1 = H * .765, y2 = H * .8, y3 = H * .9, n = Math.max(6, Math.round(W / (u * 12))), sw = W / n, ay = H * .1, ah = H * .055, gx = W * .8, bx = W * (c.tall ? .56 : .6), sx = bx + u * 22, by = H * .955;
      return { art: `${box(-9, H * .47, W + 18, H * .55, "#d9c7b4", line(lw))}${box(x, ay, w, y0 - ay + 9, "#fdf3dc", line(lw))}${box(x, H * .155, w, H * .02, INK, 'opacity=".1"')}
        ${[x - u * 1.2, x + w - u * 1.2].map(q => box(q, ay, u * 2.4, y3 - ay, "#3f8fdc", line(lw)) + box(q + u * .5, ay, u * .5, y3 - ay, "#a9d0ff")).join("")}
        ${put(gx, ay + ah * .3, k * .95, hide("gull", "translate(0px, 74px)", visitor("gull") + `<path d="M-20,-52 q20,-13 40,0 q-20,13 -40,0 Z M20,-52 l13,-9 v18 Z" fill="#48b8f0" ${o}/>`))}
        ${times(n, i => way(`M${i * sw},${ay} h${sw} v${ah} a${sw / 2},${sw * .3} 0 0 1 ${-sw},0 Z`, i % 2 ? "#fffdf4" : "#3fae9f", line(lw)))}${box(-9, ay - H * .02, W + 18, H * .025, "#2b8578", line(lw))}
        ${box(-9, y2, W + 18, y3 - y2, "#5f86b8", line(lw))}${times(Math.round(W / (u * 16)), (i, m = Math.round(W / (u * 16))) => box(i * W / m + W / m * .08, y2 + (y3 - y2) * .28, W / m * .84, (y3 - y2) * .5, "#83a8d6", line(lw * .7), u * .7))}${box(-9, y2, W + 18, H * .014, INK, 'opacity=".2"')}
        ${way(`M${W * .02},${y0} H${W * .98} L${W + 9},${y1} H-9 Z`, "#eef4fa", line(lw * 1.1))}${way(`M${W * .1},${y0 + H * .06} q${u * 8},${u * 3} ${u * 15},${u} M${W * .55},${y0 + H * .15} q${u * 9},${-u * 3} ${u * 18},0 M${W * .7},${y0 + H * .04} q${u * 5},${u * 2} ${u * 11},0`, "none", line(lw * .8, "#cfdcea"))}${box(-9, y1, W + 18, y2 - y1, "#c3d2e4", line(lw))}${box(-9, y1 + lw, W + 18, H * .007, "#ffffff", 'opacity=".8"')}
        ${put(bx, by, k, `${hide("ice", "translate(0px, 62px)", `<g transform="translate(0 -30) scale(.85)">${visitor("fish")}</g>`)}<g fill="#dff5ff" ${o}><path d="M-34,-60 l20,-9 l8,17 l-20,9 Z M4,-56 l17,-11 l13,16 l-18,11 Z M-14,-50 l16,-8 l11,14 l-18,8 Z"/></g><path d="M-42,-50 H42 L33,0 Q0,9 -33,0 Z" fill="#8fd0dd" ${o}/><path d="M-39,-34 H39 M-36,-16 H36" ${line(3, "#4b98ad")}/><path d="M-46,-54 H46 V-44 H-46 Z" fill="#b9e6ee" ${o}/>`)}
        ${put(sx, by, k, `<g class="hb-swap" data-s="scales"><path d="M-40,-70 H40 L30,-56 H-30 Z" fill="#dfe8f4" ${o}/></g>${hide("scales", "translate(0px, -14px)", `<path d="M-40,-60 H40 L30,-48 H-30 Z" fill="#dfe8f4" ${o}/><g transform="translate(0 -60) scale(.6)">${visitor("duck")}</g>`)}<path d="M-6,-58 h12 v16 h-12 Z" fill="#8595b3" ${o}/><path d="M-36,0 L-28,-44 H28 L36,0 Z" fill="#ec4b42" ${o}/><circle cx="0" cy="-21" r="16" fill="#fffdf4" ${o}/><path d="M0,-21 L7,-30" ${line(3.4)}/>`)}`,
        taps: { ice: [bx - u * 6, by - u * 8, u * 12, u * 10], gull: [gx - u * 8, H * .075, u * 16, u * 11], scales: [sx - u * 5.5, by - u * 8, u * 11, u * 10] } };
    }
  };

  // ============================================================ DECK
  PLACE.deck = {
    names: { nest: "The crow's nest", lifebelt: "The lifebelt", barrel: "A barrel" }, hz: .235, orb: .62,
    layout(c) { const { W, H } = c, e = c.tall ? .11 : .13; return { mast: e, surface: { x: W * (e + .035), y: H * .265, w: W * (1 - 2 * e - .07), h: H * .52 }, host: hostAt(c) }; },
    draw(c, { mast: e }) {
      const { W, H, u, lw } = c, k = u / 9, dy = H * .825, mw = Math.min(u * 3.6, W * .055), a = W * e - mw / 2, b = W * (1 - e) - mw / 2, ny = H * .2, bx = W * (c.tall ? .56 : .6), by = H * .955, lx = b + mw / 2, ly = H * .7;
      const net = (x, s) => { const f = x - s * W * (c.tall ? .14 : .13), y0 = H * .22; return way(times(4, i => `M${x},${y0} L${x + (f - x) * (.35 + i * .25)},${dy} `) + times(7, i => { const t = (i + 1) / 8; return `M${x + (f - x) * .35 * t},${y0 + (dy - y0) * t} L${x + (f - x) * 1.1 * t},${y0 + (dy - y0) * t} `; }), "none", line(lw * .9, "#8f5a2a")); };
      const mast = x => `${box(x, -20, mw, dy + H * .04 + 20, "#d99a55", line(lw))}${box(x + mw * .66, -20, mw * .34, dy + H * .04 + 20, INK, 'opacity=".16"')}${[.33, .52, .66].map(t => box(x - lw, H * t, mw + lw * 2, u * 1.1, "#fff3dc", line(lw * .8), u * .3)).join("")}${way(`M${x - mw * .7},${dy + H * .045} L${x - mw * .3},${dy - H * .005} H${x + mw * 1.3} L${x + mw * 1.7},${dy + H * .045} Z`, "#a9682f", line(lw))}`;
      return { art: `${way(`M${W * .24},${H * .8} q${u * 3},${-u} ${u * 6},0 t${u * 6},0 M${W * .62},${H * .8} q${u * 3},${-u} ${u * 6},0 t${u * 6},0`, "none", line(lw * .8, "#ffffff") + ' opacity=".5"')}${net(a, 1)}${net(b + mw, -1)}
        ${box(-9, dy, W + 18, H - dy + 12, "#e2a964", line(lw))}${way(times(13, i => `M${W * (i + .5) / 13},${dy} L${W / 2 + (W * (i + .5) / 13 - W / 2) * 1.35},${H + 9} `), "none", line(lw * .7, "#a9682f"))}${box(-9, dy - H * .012, W + 18, H * .026, "#a9682f", line(lw))}${box(-9, dy - H * .012 + lw, W + 18, H * .005, "#efbd78")}
        ${mast(a)}${mast(b)}${put(a + mw / 2, ny - u * 3.5, k * .78, hide("nest", "translate(0px, 66px)", visitor("gull") + `<path d="M-27,-82 Q-20,-108 0,-108 Q20,-108 27,-82 Q0,-92 -27,-82 Z" fill="#ec4b42" ${o}/>`))}
        ${way(`M${a + mw / 2 - u * 6},${ny - u * 6} h${u * 12} l${-u * 1.6},${u * 7} h${-u * 8.8} Z`, "#c98d4e", line(lw))}${way(`M${a + mw / 2 - u * 5.5},${ny - u * 3.7} h${u * 11} M${a + mw / 2 - u * 2},${ny - u * 6} v${u * 7} M${a + mw / 2 + u * 2},${ny - u * 6} v${u * 7}`, "none", line(lw * .8, "#8f5a2a"))}
        ${put(lx, ly, k * .85, `<circle r="30" ${none} ${line(28)}/><circle r="30" ${none} stroke="#fffdf6" stroke-width="22"/><circle r="30" ${none} stroke="#ec4b42" stroke-width="22" stroke-dasharray="23.560 23.560" stroke-dashoffset="11"/>${hide("lifebelt", "scale(.4)", `<g transform="translate(0 32) scale(.62)">${visitor("octopus")}</g>`)}`)}
        ${put(bx, by, k, `${hide("barrel", "translate(0px, 66px)", `<g transform="translate(0 -44) scale(.8)">${visitor("mole")}<path d="M-34,-70 H34 V-58 H-34 Z" fill="#ec4b42" ${o}/><path d="M34,-64 l18,-8 v16 Z" fill="#ec4b42" ${o}/></g>`)}<path d="M-34,-70 C-44,-44 -42,-22 -32,0 Q0,9 32,0 C42,-22 44,-44 34,-70 Q0,-60 -34,-70 Z" fill="#d8954e" ${o}/><path d="M-39,-52 Q0,-42 39,-52 V-43 Q0,-32 -40,-43 Z M-39,-22 Q0,-12 39,-22 L36,-12 Q0,-2 -36,-12 Z" fill="#7f8db0" ${line(2.6)}/>`)}
        ${put(bx + u * 17, by - u * .3, k * .9, `<path d="M-38,-6 a38,13 0 1,0 76,0 a38,13 0 1,0 -76,0" fill="#e9c27c" ${o}/><path d="M-36,-18 a36,12 0 1,0 72,0 a36,12 0 1,0 -72,0" fill="#f2d08e" ${o}/><ellipse cx="0" cy="-19" rx="17" ry="5" fill="#9a6a34" ${o}/>`)}`,
        taps: { nest: [a + mw / 2 - u * 7, ny - u * 12, u * 14, u * 14], lifebelt: [lx - u * 5, ly - u * 5, u * 10, u * 10], barrel: [bx - u * 5.5, by - u * 9, u * 11, u * 11] } };
    }
  };

  // ============================================================ BAY: the harbour from higher up, mostly calm water
  PLACE.bay = {
    names: { rock: "A little rock", pot: "A lobster pot" }, hz: .2, orb: .62, far: .68,
    layout(c) {
      const { W, H, u } = c, R = 120 / 78, pad = W * .03, y = H * .235, gx = u * 1.4, gy = u * 1.6, five = u * 4, room = W - pad * 2;
      const two = Math.min((room - gx * 4) / 5, (H * .25 - gy) / 2 * R), one = Math.min((room - gx * 8 - five) / 10, H * .25 * R), rows = one > two ? 1 : 2, w = Math.max(one, two), h = w / R;
      const sw = rows === 1 ? w * 10 + gx * 8 + five : w * 5 + gx * 4, sh = h * rows + gy * (rows - 1), x = (W - sw) / 2, top = y + sh + H * .025;
      return { moorings: { x, y, w: sw, h: sh }, berth: i => rows === 1 ? { x: x + i * (w + gx) + (i > 4 ? five - gx : 0), y, w, h } : { x: x + (i % 5) * (w + gx), y: y + Math.floor(i / 5) * (h + gy), w, h }, surface: { x: W * .04, y: top, w: W * .92, h: H * .81 - top }, host: { ...hostAt(c), y: H * .975 - Math.min(H * .155, u * 24), h: Math.min(H * .155, u * 24) } };
    },
    draw(c) {
      const { W, H, u, lw } = c, qy = H * .83, d = H - qy, k = Math.min(u / 11, d / 95), rx = W * .53, ry = H * .2 + u * 1.2, px = W * .56, py = H * .982;
      return { art: `${hide("rock", `translate(0px, ${r1(u * 5)}px)`, put(rx, ry - u * 2.4, u / 17, visitor("octopus")))}
        ${way(`M${rx - u * 7},${ry} q${u},${-u * 4.4} ${u * 4.4},${-u * 3.4} q${u * 2.2},${-u * 2.2} ${u * 4.4},0 q${u * 4},${-u * .6} ${u * 5.2},${u * 3.4} Z`, "#8f86b0", line(lw * .8))}${way(`M${rx - u * 8},${ry + u * .3} q${u * 2},${-u} ${u * 4},0 t${u * 4},0 t${u * 4},0 t${u * 4},0`, "none", line(lw, "#ffffff"))}
        ${box(-9, qy, W + 18, d + 12, "#e2a964", line(lw))}${way([.36, .66].map(t => `M0,${qy + d * t} H${W} `).join("") + times(6, i => `M${W * (i + .4) / 6},${qy + d * .1} V${qy + d * .36} M${W * (i + .85) / 6},${qy + d * .36} V${qy + d * .66} `), "none", line(lw * .7, "#b57c42"))}${box(-9, qy, W + 18, Math.max(u * 1.4, d * .1), "#f3c588", line(lw))}
        ${put(px, py, k, `${hide("pot", "translate(0px, 40px)", `<g transform="translate(0 -26) scale(.72)">${visitor("fish")}</g>`)}<path d="M-40,0 V-24 C-40,-58 40,-58 40,-24 V0 Z" fill="#a9682f" fill-opacity=".9" ${o}/><path d="M-26,-2 V-42 M-9,-2 V-49 M9,-2 V-49 M26,-2 V-42 M-38,-16 H38 M-37,-31 H37" ${line(3, "#f0c07a")}/><path d="M-44,-4 H44 V5 H-44 Z" fill="#c98d4e" ${o}/>`)}`,
        taps: { rock: [rx - u * 7, ry - u * 7, u * 14, u * 9], pot: [px - u * 5, py - 60 * k, u * 10, 64 * k] } };
    }
  };

  // ============================================================ putting a place on the page
  const measure = (W, H) => { const u = Math.min(W, H) / 100; return { W, H, u, tall: H > W, lw: Math.max(2, u * .4) }; };
  const share = (q, W, H) => q && { x: r1(q.x / W * 100), y: r1(q.y / H * 100), w: r1(q.w / W * 100), h: r1(q.h / H * 100) };
  const layout = (name, W, H) => { const l = PLACE[name].layout(measure(W, H)); return { moorings: l.moorings && { ...share(l.moorings, W, H), at: i => share(l.berth(i), W, H) }, surface: share(l.surface, W, H), host: share(l.host, W, H), wall: share(l.wall, W, H) }; };
  let n = 0;

  HARBOUR.place = function (el, name, { time = "day", weather = "clear" } = {}) {
    if (!PLACE[name]) return HARBOUR.scene(el, { time, weather });
    const P = PLACE[name], id = "hbp" + (++n), root = document.createElement("div"), timers = {}; let W = 0, H = 0, now;
    root.className = "hb-scene hb-place hb-place-" + name;
    root.innerHTML = `<div class="hb-place-far hb-art"></div><div class="hb-orb hb-art"></div><div class="hb-cloud hb-cloud-a hb-art"></div><div class="hb-cloud hb-cloud-b hb-art"></div><div class="hb-place-land hb-art"></div><div class="hb-fog hb-fog-3"></div><div class="hb-fog hb-fog-1"></div><div class="hb-place-art hb-art"></div>${Object.keys(P.names).map(k => `<button type="button" tabindex="-1" class="hb-tap" data-name="${k}" aria-label="${P.names[k]}"></button>`).join("")}`;
    const $ = s => root.querySelector(s), svg = art => `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
    function draw() {
      const c = measure(W, H), time = root.dataset.time, { u } = c, hz = H * P.hz, l = P.layout(c), art = P.draw(c, l), k = P.inside ? LAMP[time] : LIGHT[time];
      now = layout(name, W, H);
      if (P.hz) {
        const lent = lend(time), far = P.far || 1, th = Math.min(u * 19, W * .2) * far, lh = u * 24 * far, indoor = P.inside;
        const stars = times(26, i => `<circle cx="${r1((i * 173.3) % W)}" cy="${r1((i * 61.7) % (hz * .85))}" r="${r1(u * (.14 + (i % 3) * .08))}"/>`);
        $(".hb-place-far").innerHTML = svg(`<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--s1)"/><stop offset=".6" style="stop-color:var(--s2)"/><stop offset="1" style="stop-color:var(--s3)"/></linearGradient><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--w1)"/><stop offset=".2" style="stop-color:var(--w2)"/><stop offset=".75" style="stop-color:var(--w3)"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}s)"/><g class="hb-place-stars" fill="#fffbe6">${stars}</g>`);
        const wv = (y, w, a) => { let d = `M${-w},${y}`; for (let q = -w; q < W + w; q += w) d += ` q${w / 4},${-a} ${w / 2},0 t${w / 2},0`; return `<path d="${d}" ${none} stroke="var(--glint)" stroke-opacity=".5" stroke-width="${r1(c.lw * .7)}" stroke-linecap="round"/>`; };
        $(".hb-place-land").innerHTML = svg(`<path d="M0,${r1(hz)} V${r1(hz - u * 3)} Q${r1(W * .2)},${r1(hz - u * 7)} ${r1(W * .42)},${r1(hz - u * 3)} T${r1(W * .8)},${r1(hz - u * 4)} T${W},${r1(hz - u * 3)} V${r1(hz)} Z" fill="var(--hill1)"/><rect y="${r1(hz)}" width="${W}" height="${r1(H - hz)}" fill="url(#${id}w)"/>${name === "lamproom" || indoor ? "" : nest(lent.town, 0, hz - th * .93, th * 2.4, th) + nest(lent.townLit, 0, hz - th * .93, th * 2.4, th, 'opacity="0" class="hb-place-lit"') + nest(lent.light, W - lh * .62, hz - lh * .86, lh * .625, lh) + nest(lent.lightLit, W - lh * .62, hz - lh * .86, lh * .625, lh, 'opacity="0" class="hb-place-lit"')}
          ${indoor ? nest(lent.light, name === "shop" ? W * .84 : name === "bakery" ? W / 2 + Math.min(W * .4, u * 58) * .22 : W, hz - u * 13, u * 9.4, u * 15) : ""}<g class="hb-place-ripple">${wv(hz + u * 2.2, u * 9, u * .5)}${P.far ? "" : wv(hz + u * 5, u * 13, u * .7)}</g>`);
        $(".hb-cloud-a").innerHTML = lent.cloudA; $(".hb-cloud-b").innerHTML = lent.cloudB;
      }
      const orb = $(".hb-orb"), low = time === "dawn" || time === "dusk", ox = P.orb == null ? l.win ? l.win[0] + l.win[2] * .62 : 0 : W * P.orb, oy = l.win ? low ? hz - u * 6 : l.win[1] - l.win[2] * .62 : low ? hz - u * 4 : Math.max(H * .09, hz - u * 14);
      orb.style.display = P.hz ? "" : "none"; orb.style.left = r1(ox) + "px"; orb.style.top = r1(oy) + "px";
      $(".hb-place-art").innerHTML = svg(tint(art.art, k));
      Object.keys(art.taps).forEach(q => { let [x, y, w, h] = art.taps[q]; const b = $(`[data-name=${q}]`).style, ww = Math.max(64, w), hh = Math.max(64, h); x = Math.max(0, Math.min(W - ww, x + w / 2 - ww / 2)); y = Math.max(0, Math.min(H - hh, y + h / 2 - hh / 2)); b.left = r1(x) + "px"; b.top = r1(y) + "px"; b.width = r1(ww) + "px"; b.height = r1(hh) + "px"; });
    }
    const flip = (q, on) => { root.classList.toggle("is-" + q, on); root.querySelectorAll(`[data-s="${q}"]`).forEach(g => g.classList.toggle("is-on", on)); };
    const hush = () => Object.keys(P.names).forEach(q => { clearTimeout(timers[q]); flip(q, false); });
    function fit() {
      const w = Math.round(el.clientWidth || innerWidth), h = Math.round(el.clientHeight || innerHeight); if (w === W && h === H || !w || !h) return;
      const first = !W; W = w; H = h; hush(); draw(); if (!first) root.dispatchEvent(new CustomEvent("harbour:place", { bubbles: true, detail: { name, ...now } }));
    }
    const api = {
      el: root, surprises: Object.keys(P.names),
      get surface() { fit(); return now.surface; }, get host() { fit(); return now.host; }, get wall() { fit(); return now.wall; }, get moorings() { fit(); return now.moorings; },
      set(p) { if (p.weather) root.dataset.weather = p.weather; if (p.time && p.time !== root.dataset.time) { root.dataset.time = p.time; if (W) { hush(); draw(); } } return api; },
      still(on = true) { root.classList.toggle("hb-still", on); if (on) hush(); return api; },
      surprise(q) {
        if (!P.names[q] || root.closest(".hb-still")) return api;          // nothing stirs while a child is counting
        flip(q, true); clearTimeout(timers[q]); timers[q] = setTimeout(() => flip(q, false), 3600);
        root.dispatchEvent(new CustomEvent("harbour:surprise", { bubbles: true, detail: { name: q, place: name } })); return api;
      },
      remove() { hush(); if (watch) watch.disconnect(); removeEventListener("resize", fit); root.remove(); }
    };
    root.addEventListener("click", e => { const b = e.target.closest(".hb-tap"); if (b) api.surprise(b.dataset.name); });
    el.insertBefore(root, el.firstChild); api.set({ time, weather }); fit();
    const watch = window.ResizeObserver ? new ResizeObserver(fit) : null; if (watch) watch.observe(el); addEventListener("resize", fit);
    return api;
  };
  HARBOUR.place.layout = layout; HARBOUR.place.names = Object.keys(PLACE);
})();
