HD.sticker('words', function () {
  // A printed page, and a boxy computer showing the same word
  turn(-7, -44, 0, function () { P(poly([-104, -92], [10, -92], [10, 66], [-104, 66]), { f: '#fff6dc', s: C.brown, w: 7 }); P(ell(-47, -46, 19), { f: C.yellow, s: C.orange, w: 6 }); for (var i = 0; i < 8; i++) { var a = i * .785; P(ln([-47 + Math.cos(a) * 26, -46 + Math.sin(a) * 26], [-47 + Math.cos(a) * 37, -46 + Math.sin(a) * 37]), { s: C.orange, w: 5 }); } TX('SUN', -47, 36, { size: 46, c: C.ink }); });
  P(poly([-16, -26], [104, -26], [104, 72], [-16, 72]), { f: '#d9d3c2', w: 7 }); P(poly([-2, -12], [90, -12], [90, 54], [-2, 54]), { f: C.sky, w: 5 }); TX('SUN', 44, 36, { size: 42, c: '#1d4fb0' }); P(poly([22, 74], [66, 74], [76, 94], [12, 94]), { f: '#d9d3c2', w: 6 });
});
