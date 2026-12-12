// Draws a treble stave with a few notes, as inline SVG. Shared by the lesson pages and print sheets.
// A note is a position: 0 = bottom line (E), 1 = first space (F), 2 = second line (G) ... 8 = top line (F).
window.STAVE = (() => {
  const INK = "#2b2250", NAME = ["E", "F", "G", "A", "B", "C", "D", "E", "F"];
  // opts: notes [pos...], w (width), sp (line gap), hot [index...] (notes drawn in a highlight colour), ghost (position to draw as an empty dashed note)
  function svg({ notes = [], w = 300, sp = 16, hot = [], hotColor = "#ff9a4d", ghost = null, label = false } = {}) {
    const top = sp * 3.2, bottom = top + 4 * sp, h = bottom + sp * 3.4, x0 = sp * 3.6;
    const y = p => bottom - p * sp / 2, gap = (w - x0 - sp * 1.5) / Math.max(1, notes.length + (ghost == null ? 0 : 1));
    let s = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="A stave with ${notes.length} note${notes.length === 1 ? "" : "s"}" style="display:block">`;
    for (let i = 0; i < 5; i++) s += `<path d="M2 ${bottom - i * sp}H${w - 2}" stroke="${INK}" stroke-width="${Math.max(1.5, sp / 8)}"/>`;
    s += `<path d="M2 ${bottom}V${top}" stroke="${INK}" stroke-width="${Math.max(1.5, sp / 8)}"/>`;
    s += `<text x="${sp * 0.5}" y="${bottom}" font-family="Noto Music,serif" font-size="${sp * 4}" fill="${INK}">\u{1D11E}</text>`;
    const head = (cx, cy, fill, dash) => `<ellipse cx="${cx}" cy="${cy}" rx="${sp * .68}" ry="${sp * .48}" transform="rotate(-18 ${cx} ${cy})" fill="${dash ? "#fff" : fill}" stroke="${INK}" stroke-width="${sp / 7}" ${dash ? `stroke-dasharray="${sp / 4} ${sp / 5}"` : ""}/>`;
    const stem = (cx, cy, p) => p < 4 ? `<path d="M${cx + sp * .62} ${cy}V${cy - sp * 3.1}" stroke="${INK}" stroke-width="${sp / 7}" stroke-linecap="round"/>` : `<path d="M${cx - sp * .62} ${cy}V${cy + sp * 3.1}" stroke="${INK}" stroke-width="${sp / 7}" stroke-linecap="round"/>`;
    notes.forEach((p, i) => {
      const cx = x0 + gap * (i + .5), cy = y(p);
      if (p <= -2) for (let q = -2; q >= p; q -= 2) s += `<path d="M${cx - sp * 1.1} ${y(q)}H${cx + sp * 1.1}" stroke="${INK}" stroke-width="${Math.max(1.5, sp / 8)}"/>`;
      s += head(cx, cy, hot.includes(i) ? hotColor : INK) + stem(cx, cy, p);
      if (label) s += `<text x="${cx}" y="${h - 2}" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="${sp * 1.1}" fill="${INK}">${NAME2(p)}</text>`;
    });
    if (ghost != null) { const cx = x0 + gap * (notes.length + .5), cy = y(ghost); s += head(cx, cy, "#fff", true); }
    return s + "</svg>";
  }

  // chord: notes stacked on one stem, as in a written chord. Positions as above (-2 = Middle C on its own short line).
  // opts: notes [pos...] lowest first, w, sp, ghost (a position to draw as an empty dashed note on top), label (note names under)
  function chord({ notes = [], w = 130, sp = 16, ghost = null, label = false, hotColor = "#ff9a4d", hot = false } = {}) {
    const top = sp * 3.2, bottom = top + 4 * sp, h = bottom + sp * 4.4, x0 = sp * 3.6;
    const y = p => bottom - p * sp / 2, cx = Math.min(w - sp * 2, x0 + sp * 1.6);
    let s = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="A stave with ${notes.length} notes stacked as a chord" style="display:block">`;
    for (let i = 0; i < 5; i++) s += `<path d="M2 ${bottom - i * sp}H${w - 2}" stroke="${INK}" stroke-width="${Math.max(1.5, sp / 8)}"/>`;
    s += `<path d="M2 ${bottom}V${top}" stroke="${INK}" stroke-width="${Math.max(1.5, sp / 8)}"/>`;
    s += `<text x="${sp * 0.5}" y="${bottom}" font-family="Noto Music,serif" font-size="${sp * 4}" fill="${INK}">\u{1D11E}</text>`;
    const all = notes.concat(ghost == null ? [] : [ghost]);
    all.forEach(p => { if (p <= -2) for (let q = -2; q >= p; q -= 2) s += `<path d="M${cx - sp * 1.1} ${y(q)}H${cx + sp * 1.1}" stroke="${INK}" stroke-width="${Math.max(1.5, sp / 8)}"/>`; });
    const head = (py, dash) => `<ellipse cx="${cx}" cy="${py}" rx="${sp * .68}" ry="${sp * .48}" transform="rotate(-18 ${cx} ${py})" fill="${dash ? "#fff" : (hot ? hotColor : INK)}" stroke="${INK}" stroke-width="${sp / 7}" ${dash ? `stroke-dasharray="${sp / 4} ${sp / 5}"` : ""}/>`;
    notes.forEach(p => s += head(y(p), false));
    if (ghost != null) s += head(y(ghost), true);
    const hi = Math.max(...notes), lo = Math.min(...notes);
    if (notes.length) s += `<path d="M${cx + sp * .62} ${y(lo)}V${y(hi) - sp * 3}" stroke="${INK}" stroke-width="${sp / 7}" stroke-linecap="round"/>`;
    if (label) notes.forEach(p => s += `<text x="${cx + sp * 1.7}" y="${y(p) + sp * .35}" font-family="Fredoka One,sans-serif" font-size="${sp * 1.05}" fill="${INK}">${NAME2(p)}</text>`);
    return s + "</svg>";
  }
  const LET = "CDEFGAB";
  function NAME2(p) { return LET[(((p + 2) % 7) + 7) % 7]; }
  return { svg, chord, NAME };
})();
