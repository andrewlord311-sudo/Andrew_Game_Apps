HD.sticker('explorers', function () {
  // The Moon, and a rocket on its way there
  P(ell(58, -58, 46), { f: '#d7d9de', s: C.dkgrey, w: 6 }); P(ell(76, -76, 11, 9), { s: C.grey, w: 5 }); P(ell(80, -40, 8, 7), { s: C.grey, w: 5 });
  at(-34, -52, .84, function () { turn(68, 0, -30, function () { turn(180, 0, 20, function () { P(tear(0, 14, 13, 36), { f: C.orange, s: C.red, w: 5 }); }); P(cr([[-19, 12], [-21, -40], [0, -86], [21, -40], [19, 12], [-19, 12]]), { f: '#ffffff', w: 7 }); P(ell(0, -36, 9), { f: C.sky, w: 5 }); P(poly([-20, -10], [-38, 18], [-19, 12]), { f: C.red, w: 5 }); P(poly([20, -10], [38, 18], [19, 12]), { f: C.red, w: 5 }); }); });
  // The wooden ship below
  at(0, 28, .78, function () { P(ln([0, 44], [0, -50]), { s: C.timber, w: 10 }); P(cr([[-50, -40], [44, -40], [60, -4], [46, 28], [-50, 28], [-36, -4], [-50, -40]]), { f: '#ffffff', w: 7 });
    P(cr([[-96, 26], [-74, 76], [60, 76], [100, 30], [0, 44], [-96, 26]]), { f: C.brown, s: C.timber, w: 8 }); });
  P(cr([[-104, 92], [-78, 80], [-52, 92], [-26, 80], [0, 92], [26, 80], [52, 92], [78, 80], [104, 92]]), { s: C.blue, w: 11 });
});
