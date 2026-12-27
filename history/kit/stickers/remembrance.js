/* A single red poppy, on its stem. */
HD.sticker('remembrance', function () {
  P(cr([[2, 26], [-8, 66], [0, 106]]), { s: C.dkgreen, w: 12 }); P(cr([[-4, 84], [-30, 72], [-48, 44]]), { s: C.green, w: 12 }); P(cr([[-4, 92], [24, 80], [44, 56]]), { s: C.green, w: 12 });
  [[-34, -48], [34, -48], [-31, 2], [31, 2]].forEach(function (q) { P(bumpy(q[0], q[1], 50, 44, .07, 4), { f: C.red, s: '#a3231a', w: 8 }); });
  P(ell(0, -23, 22), { f: '#26262b', w: 6 });
});
