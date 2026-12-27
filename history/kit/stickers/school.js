/* The school sticker for the Big Timeline: a white inkwell with a dip pen, and a blot. */
HD.sticker('school', function () {
  P(bumpy(64, 84, 26, 14, .25, 7), { f: '#28407a', s: '#28407a', w: 4 });
  P(ln([6, 2], [66, -92]), { s: C.timber, w: 25 }); P(ln([6, 2], [66, -92]), { s: C.red, w: 16 });
  P(cr([[-78, 6], [-74, 72], [-46, 96], [30, 96], [58, 72], [62, 6]]), { f: C.white, w: 8 }); P(ell(-8, 4, 72, 28), { f: C.white, w: 8 }); P(ell(-8, 4, 44, 16), { f: '#28407a', w: 6 });
  P(ln([6, 2], [18, -17]), { s: C.red, w: 16 }); P(cr([[-52, 44], [-46, 66], [-32, 76]]), { s: C.sky, w: 8 });
});
