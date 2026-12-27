/* The phones sticker: an old telephone with a dial. */
HD.sticker('phones', function () {
  P(cr([[-90, 74], [-70, -8], [-36, -30], [36, -30], [70, -8], [90, 74], [-90, 74]]), { f: C.red, s: '#8a1f15', w: 8 });
  P(ell(0, 28, 42), { f: C.cream, w: 6 }); for (var i = 0; i < 8; i++) { var a = i * .62 + 1.2; dot(Math.cos(a) * 27, 28 + Math.sin(a) * 27, 7); }
  P(cr([[-86, -46], [-52, -76], [0, -82], [52, -76], [86, -46]]), { s: C.ink, w: 22 }); P(ell(-86, -40, 24, 17), { f: C.ink, w: 5 }); P(ell(86, -40, 24, 17), { f: C.ink, w: 5 });
});
