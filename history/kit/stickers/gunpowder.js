/* The gunpowder sticker: a barrel, and a firework above it. */
HD.sticker('gunpowder', function () {
  for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283; P(ln([46 + Math.cos(a) * 15, -56 + Math.sin(a) * 15], [46 + Math.cos(a) * 46, -56 + Math.sin(a) * 46]), { s: [C.red, C.orange, C.purple][i % 3], w: 10 }); } dot(46, -56, 8, C.gold);
  P(cr([[-72, -14], [-88, 40], [-70, 94], [34, 94], [52, 40], [36, -14], [-72, -14]]), { f: C.brown, s: C.timber, w: 8 }); [-44, -18, 8].forEach(function (x) { P(ln([x, -8], [x, 90]), { s: C.timber, w: 4 }); });
  P(ln([-80, 12], [44, 12]), { s: C.iron, w: 11 }); P(ln([-80, 68], [44, 68]), { s: C.iron, w: 11 }); P(ell(-18, -14, 54, 15), { f: '#c08a4a', s: C.timber, w: 7 });
});
