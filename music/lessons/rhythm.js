// Draws rhythm bars on one line, as inline SVG. Shared by the lesson pages and print sheets.
// A beat is one of: "ta" (crotchet / quarter note), "titi" (two quavers / eighth notes, beamed), "flag" (one quaver with a flag), "rest" (crotchet rest).
window.RHYTHM = (() => {
  const INK = "#2b2250";
  // opts: beats [..], slots (minimum number of beat boxes, for a blank bar), w, labels (ta / ti-ti under each beat),
  // number (a beat number shown under the first beat, or numbers:true to number every beat), hot (index of a beat to highlight), bar (draw start and end barlines, default true)
  function svg({ beats = [], slots = 0, w = 440, labels = false, numbers = false, number = null, hot = -1, bar = true, dash = false, blanks = false } = {}) {
    const n = Math.max(slots, beats.length, 1), pad = bar ? 16 : 6, cw = (w - pad * 2) / n;
    const line = 70, top = 14, extra = (labels ? 34 : 0) + (numbers || number ? 30 : 0) + (blanks ? 50 : 0), H = line + 34 + extra;
    const label = { ta: "ta", titi: "ti-ti", flag: "ti", rest: "shh" };
    let s = `<svg viewBox="0 0 ${w} ${H}" width="100%" role="img" aria-label="A rhythm of ${beats.length || n} beat${(beats.length || n) === 1 ? "" : "s"}" style="display:block">`;
    if (hot >= 0) s += `<rect x="${pad + hot * cw}" y="2" width="${cw}" height="${line + 30}" rx="10" fill="#ff9a4d" opacity=".28"/>`;
    s += `<path d="M${bar ? pad : 0} ${line}H${bar ? w - pad : w}" stroke="${INK}" stroke-width="3"/>`;
    if (bar) s += `<path d="M${pad} ${line - 24}V${line + 24}M${w - pad} ${line - 24}V${line + 24}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    if (dash) for (let i = 1; i < n; i++) s += `<path d="M${pad + i * cw} ${line - 24}V${line + 24}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 5" opacity=".6"/>`;
    const head = cx => `<ellipse cx="${cx}" cy="${line}" rx="13" ry="9.5" transform="rotate(-18 ${cx} ${line})" fill="${INK}"/>`;
    const stem = cx => `<path d="M${cx + 12} ${line - 2}V${top}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
    beats.forEach((b, i) => {
      const x = pad + i * cw, c = x + cw / 2;
      if (b === "ta") s += head(c) + stem(c);
      else if (b === "titi") {
        const c1 = x + cw * .3, c2 = x + cw * .7;
        s += head(c1) + head(c2) + stem(c1) + stem(c2) + `<path d="M${c1 + 12 - 1.8} ${top + 2}H${c2 + 12 + 1.8}" stroke="${INK}" stroke-width="9" stroke-linecap="butt"/>`;
      } else if (b === "flag") {
        s += head(c) + stem(c) + `<path d="M${c + 12} ${top} c0 14 20 20 18 40" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
      } else if (b === "rest") {
        s += `<path d="M${c - 6} ${line - 22}l12 12-10 12 12 12c-8 0-12 4-8 12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      let y = line + 34;
      if (blanks) s += `<path d="M${x + 14} ${line + 56}H${x + cw - 14}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      if (numbers || (number && i === 0)) { s += `<text x="${c}" y="${y + 4}" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="21" fill="${INK}" opacity=".6">${numbers ? i + 1 : number}</text>`; y += 28; }
      if (labels) s += `<text x="${c}" y="${y + 4}" text-anchor="middle" font-family="Fredoka One,sans-serif" font-size="26" fill="${INK}">${label[b] || ""}</text>`;
    });
    return s + "</svg>";
  }
  return { svg };
})();
