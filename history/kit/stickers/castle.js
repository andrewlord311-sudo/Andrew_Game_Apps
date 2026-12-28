/* The castle sticker: the wide Norman keep, with stripes of Roman brick. */
HD.sticker('castle', function () {
  var st = '#d8c6a0', ed = '#6e6047';
  P(poly([-74, 88], [-74, -48], [74, -48], [74, 88]), { f: st, s: ed, w: 8 });
  [-78, 78].forEach(function (x) { P(poly([x - 24, 92], [x - 24, -78], [x + 24, -78], [x + 24, 92]), { f: st, s: ed, w: 8 }); [-40, 12, 62].forEach(function (y) { P(ln([x - 18, y], [x + 18, y]), { s: '#c9592f', w: 10 }); }); });
  [-14, 30].forEach(function (y) { P(ln([-46, y], [46, y]), { s: '#c9592f', w: 10 }); }); [-26, 26].forEach(function (x) { P(ln([x, -6], [x, 14]), { w: 10 }); });
  P(cr([[-19, 90], [-19, 58], [0, 42], [19, 58], [19, 90]]), { f: C.ink, w: 6 });
});
