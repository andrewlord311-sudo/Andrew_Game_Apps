/* The cavell sticker: Edith in her nurse's cap, with her dog Jack. */
HD.sticker('cavell', function () {
  P(poly([-104, -100], [104, -100], [104, 100], [-104, 100]), { f: C.night, s: C.ink, w: 8 }); P(ell(70, -66, 17), { f: '#fdf3b4', s: C.gold, w: 4 });
  at(-34, 276, .92, function () { HD.figure({ wear: 'dress', c: '#5b7a99', hair: '#7a5a40', hat: 'cap', hatc: '#ffffff', scarf: C.white, apron: '#f7f3e8' }, {}); });
  P(cr([[14, 104], [22, 44], [50, 22], [84, 44], [98, 104]]), { f: C.grey, w: 7 }); P(ell(54, 24, 29, 26), { f: C.grey, w: 6 }); P(poly([28, 8], [24, -30], [46, -2]), { f: C.dkgrey, w: 5 }); P(poly([62, -2], [84, -30], [80, 10]), { f: C.dkgrey, w: 5 }); P(ell(54, 36, 16, 12), { f: C.straw, w: 4 }); dot(54, 30, 6); dot(43, 18, 4.5); dot(65, 18, 4.5);
  P(poly([-104, -100], [104, -100], [104, 100], [-104, 100]), { w: 9 });
});
