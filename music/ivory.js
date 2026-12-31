/* Ivory the panda, for games 31 to 34. Copied from the band.js mock-up, which was never committed, so the games broke on the live site. */
(function () {
  const INK = "#2b2250", o = `stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"`;
  const eye = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="#1c1535"/><circle cx="${x + .8 + r * .3}" cy="${y - r * .42}" r="${r * .42}" fill="#fff"/><circle cx="${x - r * .35}" cy="${y + r * .38}" r="${r * .2}" fill="#fff"/>`;
  const cheek = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.8" ry="3.4" fill="#ff7f9d" opacity=".55"/>`;
  const smile = (y) => `<path d="M43,${y} Q46.5,${y + 4} 50,${y} Q53.5,${y + 4} 57,${y}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  const feet = (c) => `<ellipse cx="36" cy="103" rx="11" ry="6" fill="${c}" ${o}/><ellipse cx="64" cy="103" rx="11" ry="6" fill="${c}" ${o}/>`;
  const arms = (c, up) => [-1, 1].map(s => { const x = 50 + s * 25, y = 74; return `<g transform="rotate(${up ? -s * 135 : -s * 8} ${x} ${y})"><path d="M${x - s * 4},${y - 6} Q${x + s * 12},${y - 3} ${x + s * 11},${y + 14} Q${x + s * 9},${y + 23} ${x + s * 2},${y + 21} Q${x - s * 4},${y + 12} ${x - s * 4},${y - 6} Z" fill="${c}" ${o}/></g>`; }).join("");
  const body = (c, belly) => `<ellipse cx="50" cy="81" rx="27" ry="23" fill="${c}" ${o}/><ellipse cx="50" cy="84" rx="17" ry="15.5" fill="${belly}"/>`;
  const head = (c) => `<ellipse cx="50" cy="39" rx="29" ry="26" fill="${c}" ${o}/><ellipse cx="37" cy="22" rx="9" ry="4" fill="#fff" opacity=".28" transform="rotate(-22 37 22)"/>`;
  const wrap = (inner, bust) => `<svg viewBox="${bust ? "8 -9 84 85" : "0 -9 100 123"}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const panda = ({ up, bust } = {}) => wrap(
    feet("#2f2a4a") + body("#fff", "#eef6ff") + `<path d="M23,77 Q50,60 77,77 L77,70 Q50,55 23,70 Z" fill="#2f2a4a"/>`
    + `<g ${o} stroke-width="1.5"><rect x="33" y="78" width="34" height="17" rx="2" fill="#fff"/><path d="M37.9,78 v17 M42.7,78 v17 M47.6,78 v17 M52.4,78 v17 M57.3,78 v17 M62.1,78 v17" fill="none"/></g><g fill="${INK}"><path d="M36,78 h3.6 v10 h-3.6 Z M40.9,78 h3.6 v10 h-3.6 Z M50.6,78 h3.6 v10 h-3.6 Z M55.5,78 h3.6 v10 h-3.6 Z M60.3,78 h3.6 v10 h-3.6 Z"/></g>`
    + arms("#2f2a4a", up)
    + `<circle cx="23" cy="15" r="14.5" fill="#2f2a4a" ${o}/><circle cx="77" cy="15" r="14.5" fill="#2f2a4a" ${o}/>`
    + head("#fff")
    + `<ellipse cx="37" cy="38" rx="10" ry="11.500" fill="#2f2a4a" transform="rotate(28 37 38)"/><ellipse cx="63" cy="38" rx="10" ry="11.500" fill="#2f2a4a" transform="rotate(-28 63 38)"/>`
    + `<circle cx="38.500" cy="37" r="6.2" fill="#fff"/><circle cx="61.500" cy="37" r="6.2" fill="#fff"/>` + eye(39, 37.500, 4) + eye(61, 37.500, 4)
    + cheek(27, 51) + cheek(73, 51) + `<ellipse cx="50" cy="48" rx="5.5" ry="3.8" fill="${INK}"/>` + smile(55)
    + `<path d="M38,63 Q50,70 62,63 L60,68 Q50,74 40,68 Z" fill="#0ea5e9" ${o} stroke-width="1.8"/>`, bust);

  window.BAND = { keys: { name: "Ivory", draw: panda } };
})();
