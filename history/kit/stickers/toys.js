/* The toys sticker for the Big Timeline: a clockwork tin robot with its key. */
HD.sticker('toys', function () {
  [-1, 1].forEach(function (k) { P(poly([k * 10, 62], [k * 40, 62], [k * 40, 92], [k * 10, 92]), { f: C.tin, w: 6 }); P(poly([k * 6, 82], [k * 50, 82], [k * 54, 102], [k * 6, 102]), { f: C.red, w: 6 }); });
  P(poly([-54, -20], [54, -20], [50, 66], [-50, 66]), { f: C.blue, w: 7 }); P(ell(0, 22, 27), { f: '#fffaf0', w: 6 }); P(cr([[2, 22], [10, 16], [0, 8], [-14, 18], [-10, 36], [12, 40], [24, 24], [14, 4]]), { s: C.iron, w: 4 });
  [-1, 1].forEach(function (k) { P(ln([k * 54, -6], [k * 72, 14], [k * 70, 40]), { s: C.ink, w: 19 }); P(ln([k * 54, -6], [k * 72, 14], [k * 70, 40]), { s: C.tin, w: 11 }); });
  P(poly([-44, -86], [44, -86], [44, -26], [-44, -26]), { f: C.tin, w: 7 }); [-19, 19].forEach(function (x) { P(ell(x, -62, 12), { f: C.yellow, w: 5 }); dot(x, -62, 4); }); P(ln([-20, -40], [20, -40]), { w: 6 }); P(ln([0, -86], [0, -102]), { w: 6 }); P(ell(0, -108, 9), { f: C.red, w: 5 });
  P(ln([52, 28], [82, 28]), { s: C.iron, w: 9 }); [-1, 1].forEach(function (k) { P(ell(92, 28 + k * 15, 11, 14), { f: C.gold, s: '#8a6a10', w: 6 }); });
});
