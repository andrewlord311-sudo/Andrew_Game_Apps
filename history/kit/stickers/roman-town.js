/* The roman-town sticker: the temple, burning. */
HD.sticker('roman-town', function () {
  at(0, -14, .62, function () { [-70, 74].forEach(function (x) { P(tear(x, -40, 38, 110), { f: C.red, s: C.red, w: 5 }); P(tear(x, -40, 23, 68), { f: C.orange, s: C.orange, w: 4 }); }); });
  P(poly([-98, -22], [0, -72], [98, -22]), { f: '#ffffff', w: 8 }); P(poly([-52, -31], [0, -57], [52, -31]), { f: C.red, s: C.red, w: 3 });
  [-70, -24, 24, 70].forEach(function (x) { P(poly([x - 11, 60], [x - 11, -18], [x + 11, -18], [x + 11, 60]), { f: '#ffffff', w: 7 }); });
  P(poly([-100, 92], [-100, 62], [100, 62], [100, 92]), { f: C.stone, w: 8 });
});
