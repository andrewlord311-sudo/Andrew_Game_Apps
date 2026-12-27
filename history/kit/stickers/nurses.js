/* The nurses sticker: Florence's folding lantern beside Mary's bag of medicines, the same size as each other. */
HD.sticker('nurses', function () {
  P(cr([[-76, -72], [-52, -106], [-28, -72]]), { s: C.dkgrey, w: 7 }); P(poly([-84, -72], [-20, -72], [-26, -54], [-78, -54]), { f: C.gold, w: 6 });
  P(cr([[-78, -54], [-98, -6], [-92, 40], [-78, 70], [-26, 70], [-12, 40], [-6, -6], [-26, -54]]) + 'Z', { f: '#ffe9a6', w: 7 }); [-30, -6, 18, 44].forEach(function (y) { P(cr([[-92, y], [-52, y + 9], [-12, y]]), { s: C.bronze, w: 5 }); }); P(tear(-52, 30, 12, 40), { f: C.orange, s: C.orange, w: 3 }); P(poly([-84, 70], [-20, 70], [-14, 90], [-90, 90]), { f: C.gold, w: 6 });
  P(cr([[28, 0], [56, -44], [84, 0]]), { s: C.timber, w: 9 }); P(poly([8, 4], [102, 4], [106, 90], [4, 90]), { f: C.blue, w: 8 }); P(poly([8, 4], [102, 4], [92, 40], [18, 40]), { f: C.yellow, w: 6 }); dot(55, 40, 8, C.red);
  P(poly([22, 4], [22, -34], [44, -34], [44, 4]), { f: C.green, w: 5 }); P(ln([27, -40], [39, -40]), { s: C.brown, w: 9 });
});
