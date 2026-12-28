/* The homes sticker for the Big Timeline: a mangle squeezing a wet shirt. */
HD.sticker('homes', function () {
  [-62, 62].forEach(function (x) { P(ln([x, -64], [x, 54], [x * 1.3, 100]), { s: C.iron, w: 17 }); }); P(ln([-62, -66], [62, -66]), { s: C.iron, w: 13 });
  P(poly([-38, -84], [34, -84], [52, -44], [-54, -42]), { f: C.sky, w: 6 });
  [-42, -6].forEach(function (y) { P(poly([-68, y], [64, y], [64, y + 32], [-68, y + 32]), { f: '#d29b5f', s: C.timber, w: 7 }); });
  P(poly([-38, 28], [34, 28], [38, 82], [-42, 82]), { f: C.sky, w: 6 });
  P(ell(90, -10, 26), { s: C.iron, w: 10 }); P(ln([64, -10], [116, -10]), { s: C.iron, w: 5 }); P(ell(90, -36, 10), { f: C.red, w: 5 });
  [[-20, 98], [18, 102]].forEach(function (d) { P(tear(d[0], d[1], 7, 18), { f: C.sky, s: C.blue, w: 4 }); });
});
