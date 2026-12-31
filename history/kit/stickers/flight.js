/* The Wright Flyer: two cloth wings, one above the other, flying over the sand. */
HD.sticker('flight', function () {
  P(cr([[-104, 92], [-50, 74], [20, 88], [104, 70], [104, 104], [-104, 106], [-104, 92]]), { f: C.straw, s: C.bronze, w: 6 });
  [-78, -28, 28, 78].forEach(function (x) { P(ln([x, -52], [x, 34]), { s: C.brown, w: 8 }); });
  P(ln([-78, -50], [-28, 32]), { s: C.grey, w: 3 }); P(ln([78, -50], [28, 32]), { s: C.grey, w: 3 });
  [-53, 53].forEach(function (x) { P(ell(x, -10, 13, 34), { f: '#ffffff', s: C.tin, w: 4 }); P(ln([x - 3, -40], [x + 3, 20]), { s: C.timber, w: 10 }); });
  P(poly([-102, -72], [102, -72], [96, -44], [-96, -44]), { f: C.cream, s: C.timber, w: 8 });
  P(poly([-102, 26], [102, 26], [96, 54], [-96, 54]), { f: C.cream, s: C.timber, w: 8 });
  P(ln([-16, 18], [24, 14]), { s: C.ink, w: 26 }); P(ln([-16, 18], [22, 14]), { s: C.blue, w: 18 }); P(ell(8, -10, 17), { f: C.skin, w: 6 }); dot(3, -12, 3); dot(14, -12, 3);
});
