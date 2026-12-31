/* The my-street sticker: a post box seen with a magnifying glass. */
HD.sticker('my-street', function () {
  P(poly([-70, -44], [34, -44], [34, 78], [-70, 78]), { f: C.red, s: '#8a1f15', w: 8 }); P(cr([[-80, -44], [-62, -76], [-18, -88], [26, -76], [44, -44], [-80, -44]]), { f: C.red, s: '#8a1f15', w: 8 });
  P(poly([-78, 78], [42, 78], [42, 96], [-78, 96]), { f: C.ink, w: 5 }); P(poly([-46, -30], [10, -30], [10, -16], [-46, -16]), { f: C.ink, w: 4 });
  at(34, 20, .78, function () { HD.drawMagnifier(1); });
});
