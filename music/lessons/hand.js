// The hand from the Finger Number Fun game, shared by the lesson pages and print sheets. Seen from the back, as you see your own.
window.HANDS = (() => {
function handSvg(side, mode, w, line) {   // line = true: black-and-white outline for print sheets
  const LCOL = '#0d9488', RCOL = '#7c3aed';
  const skin = line ? '#fff' : '#f6cfac', edge = line ? '#2b2250' : '#7a4a2a', sw = line ? 2.6 : 3.2;
  const sleeve = line ? '#fff' : side === 'L' ? LCOL : RCOL, sleeveEdge = line ? '#2b2250' : side === 'L' ? '#115e59' : '#5b21b6';
  const parts = [];      // every piece of the hand; drawn twice (outline, then fill) so only the outer edge shows
  const marks = [];      // nail curves and joint dashes, drawn on top
  // a finger: base (bx,by), length L, width W, tilt a degrees (0 = straight up)
  const finger = (bx, by, L, W, a, joints = 2) => {
    const tr = `rotate(${a} ${bx} ${by})`;
    parts.push(`<rect x="${bx - W / 2}" y="${by - L}" width="${W}" height="${L + 30}" rx="${W / 2}" transform="${tr}"/>`);
    const tip = by - L;
    marks.push(`<path d="M${bx - W * 0.22},${tip + 13} q${W * 0.22},${5} ${W * 0.44},0" transform="${tr}"/>`);            // the nail: a small smile near the tip
    if (joints >= 1) marks.push(`<path d="M${bx - W * 0.2},${tip + L * 0.36} h${W * 0.4} M${bx - W * 0.14},${tip + L * 0.36 + 5} h${W * 0.28}" transform="${tr}"/>`);   // top joint
    if (joints >= 2) marks.push(`<path d="M${bx - W * 0.22},${tip + L * 0.66} h${W * 0.44} M${bx - W * 0.16},${tip + L * 0.66 + 5} h${W * 0.32}" transform="${tr}"/>`); // middle joint
  };
  if (mode === 'L') {
    finger(122, 132, 112, 22, 0);                                                                                  // index straight up
    parts.push(`<rect x="128" y="158" width="78" height="25" rx="12.5" transform="rotate(-6 134 170)"/>`);          // thumb straight out
    marks.push(`<path d="M196,163 q-5,6 0,12" transform="rotate(-6 134 170)"/><path d="M168,162 v8 M174,163 v7" transform="rotate(-6 134 170)"/>`);
    [[62, 104, 20], [82, 98, 21], [102, 96, 21]].forEach(([x, y, r]) => parts.push(`<rect x="${x - r / 2}" y="${y}" width="${r}" height="50" rx="${r / 2}"/>`));   // curled fingers
    marks.push(`<path d="M56,112 q6,4 12,0 M76,106 q6,4 12,0 M96,104 q6,4 12,0"/>`);
  } else {
    finger(58, 146, 70, 20, -24, 1);     // little finger
    finger(80, 132, 94, 21, -10);        // ring
    finger(102, 126, 102, 22, 2);        // middle
    finger(124, 132, 90, 21, 15);        // index
    // thumb: leaves the hand low down and angles in towards the other hand
    parts.push(`<rect x="117" y="118" width="26" height="96" rx="13" transform="rotate(44 130 206)"/>`);
    marks.push(`<path d="M124,128 q6,4 12,0" transform="rotate(44 130 206)"/><path d="M122,160 h12 M124,165 h8" transform="rotate(44 130 206)"/>`);
    parts.push(`<path d="M151,202 Q133,216 126,242 L108,242 L118,196 Z"/>`);   // the thumb sweeps smoothly down into the wrist
  }
  // the back of the hand, tapering to a narrow wrist
  parts.push(`<path d="M48,154 C44,132 62,120 82,118 L124,120 C132,123 135,133 133,148 C131,172 129,202 128,228 L78,228 C70,206 52,182 48,154 Z"/>`);
  parts.push(`<path d="M78,222 L128,222 L125,264 L81,264 Z"/>`);                                                            // wrist
  const P = parts.join('');
  let g = line ? "" : `<ellipse cx="102" cy="250" rx="70" ry="13" fill="rgba(0,0,0,.18)" filter="url(#bl)"/>`;
  g += `<rect x="58" y="256" width="90" height="50" rx="10" fill="${sleeve}" stroke="${sleeveEdge}" stroke-width="${sw}"/>`;    // sleeve
  g += `<g fill="${skin}" stroke="${edge}" stroke-width="${sw * 2}" stroke-linejoin="round">${P}</g>`;        // outline of the whole hand
  g += `<g fill="${skin}" stroke="none">${P}</g>`;                                                          // fill on top: only the outer edge remains
  g += `<g fill="none" stroke="${edge}" stroke-width="2.4" stroke-linecap="round">${marks.join('')}</g>`;
  const tr = side === 'R' ? ' transform="translate(204,0) scale(-1,1)"' : '';
  return `<svg viewBox="0 0 214 304" width="${w}" style="overflow:visible"><defs><filter id="bl" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs><g${tr}>${g}</g></svg>`;
}
// Fingertips in the 214 x 304 drawing, finger 1 (thumb) to 5 (little finger)
const TIPS = { R: [[13, 143], [57, 45], [98, 24], [140, 39], [175, 82]] };
TIPS.L = TIPS.R.map(([x, y]) => [204 - x, y]);
return { svg: handSvg, TIPS };
})();
