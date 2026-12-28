/* The fairness sticker: the suffragettes' banner. (Rosa's bus joins it at 1955 from the place itself.) */
HD.sticker('fairness', function () {
  [-86, 86].forEach(function (x) { P(ln([x, 104], [x, -92]), { s: C.timber, w: 13 }); dot(x, -98, 9, C.gold); });
  P(poly([-82, -80], [82, -80], [82, -36], [-82, -36]), { f: '#7a3fb0', w: 0 }); P(poly([-82, -36], [82, -36], [82, 10], [-82, 10]), { f: '#ffffff', w: 0, flat: true }); P(poly([-82, 10], [82, 10], [82, 54], [-82, 54]), { f: C.dkgreen, w: 0 });
  P(poly([-82, -80], [82, -80], [82, 54], [-82, 54]), { w: 8 }); TX('VOTES', 0, 4, { size: 45 });
});
