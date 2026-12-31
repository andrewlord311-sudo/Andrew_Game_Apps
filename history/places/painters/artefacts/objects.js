/* Jump into a painting: an artist's palette, a hoop and stick, and an ice skate. No painting is copied. Facts: research/facts/painters.md */
(function () {
  var HD = window.HD, M = HD.make, S = HD.S, PI = Math.PI, TAU = PI * 2;
  function palette() {
    var out = []; for (var i = 0; i < 24; i++) { var a = i / 24 * TAU, r = 1 + .06 * Math.sin(a * 2 + 1) - .2 * Math.exp(-Math.pow((a - 5.3) / .35, 2)); out.push([Math.cos(a) * 1.35 * r, Math.sin(a) * r]); }
    var board = S.cut(S.slab(2, out, 0, .065, .03), S.drum(2, [.55, -.42, 0], .17, .2, .03));
    var cols = [[-.85, .28, '#ece8dc'], [-.45, .62, '#c23a22'], [.1, .7, '#c89a34'], [.66, .52, '#1d3660'], [.98, .08, '#151212']];
    var blobs = cols.map(function (c, k) { return S.join(S.ball([c[0], c[1], .07], .17, [1.1, .95, .62]), S.ball([c[0] + .09, c[1] - .08, .07], .1, [1, 1, .7])); });
    var parts = [{ sdf: board, box: [-1.45, -1.1, -.09, 1.45, 1.1, .09], mat: 'wood', colour: '#b07c46', paint: function (P, X, Y) { cols.forEach(function (c) { for (var i = 0; i < 16; i++) P.blob(X(c[0] + (P.r() - .3) * .45), Y(c[1] - P.r() * .45), 10 + P.r() * 45, 7 + P.r() * 22, HD.hex(c[2]).join(), .5); }); for (var i = 0; i < 40; i++) P.blob(X(-.3 + P.r() - .3), Y(-.25 + (P.r() - .5) * .5), 20 + P.r() * 60, 10 + P.r() * 30, ['150,148,150', '120,90,70', '190,150,120'][i % 3], .35); } }];
    cols.forEach(function (c, k) { parts.push({ sdf: function (x, y, z) { return blobs[k](x, y, z) + M.noise(x * 17, y * 17, z * 9) * .018; }, box: [c[0] - .22, c[1] - .22, 0, c[0] + .22, c[1] + .2, .2], mat: 'paint', colour: c[2], cell: .011, look: { rough: .18 } }); });
    return HD.model({ cell: .016, size: 3.2, parts: parts, spots: [
      [[-.45, .62, .18], [0, 0, 1], 'What are these shiny blobs?', 'Paint! The painter squeezes out a little of each colour.'],
      [[.55, -.42, .08], [0, 0, 1], 'Why is there a hole?', 'For the painter’s thumb, to hold the board while painting.'],
      [[.66, .52, .18], [0, 0, 1], 'How many colours can you count?', 'Five. Mr Lowry said he used only five: white, black, red, blue and yellow.'],
      [[-.3, -.3, .08], [0, 0, 1], 'What happened in the middle?', 'Colours were mixed there, to make new ones like grey, pink and brown.']
    ] });
  }
  function hoop() {
    var ring = S.torus(2, [-.15, 0, 0], 1.05, .085), band = S.torus(2, [-.15, 0, 0], 1.128, .026), stick = S.rod([.55, -1.15, .14], [1.45, .45, .14], .065, .05);
    return HD.model({ cell: .0155, size: 3.2, parts: [
      { sdf: function (x, y, z) { return ring(x, y, z) + M.noise(x * 8, y * 8, z * 8) * .008; }, box: [-1.3, -1.15, -.12, 1.0, 1.15, .12], mat: 'wood', colour: '#a87440', look: { wood: .25 } },
      { sdf: stick, box: [.45, -1.25, .05, 1.55, .55, .25], mat: 'wood', colour: '#8a5c32' },
      { sdf: S.join(S.box([.9, .0, 0], [.09, .05, .12], .03), S.ball([.9, 0, .12], .035)), box: [.78, -.1, -.14, 1.04, .1, .18], mat: 'iron', colour: '#4c4644', cell: .008 }
    ], spots: [
      [[-1.2, 0, .09], [-.2, 0, 1], 'What do you think this big ring is for?', 'It is a toy! You run along and roll it, and try not to let it fall.'],
      [[1.2, 0, .2], [0, 0, 1], 'What is the stick for?', 'To tap the hoop and keep it rolling.'],
      [[-.15, 1.1, .08], [0, .3, 1], 'What is it made of?', 'A thin strip of wood, bent round into a circle.'],
      [[.9, 0, .16], [0, 0, 1], 'What holds the ends together?', 'A little metal band, where the two ends of the wood meet.']
    ] });
  }
  function skate() {
    var sole = S.slab(1, [[-.34, -1.0], [.34, -1.0], [.3, 0], [.2, .85], [0, 1.05], [-.2, .85], [-.3, 0]].map(function (p) { return [p[0], p[1]]; }), 0, .11, .04);
    // lie the sole along x
    var plate = S.slab(1, [[-.34, -1.0], [-.34, .34], [.0, .3], [.34, .34], [.34, -1.0]], 0, .1, .04);
    var wood = S.slab(1, [[.32, -1.15], [-.32, -1.15], [-.3, 0], [-.19, .9], [0, 1.1], [.19, .9], [.3, 0]].map(function (p) { return [p[1], p[0]]; }), .1, .11, .045);
    var blade = S.join(S.slab(2, [[-1.05, -.02], [1.2, -.02], [1.45, .06], [1.55, .24], [1.46, .3], [1.38, .16], [1.15, -.3], [-1.05, -.3], [-1.12, -.16]], 0, .032, .012));
    var straps = S.join(S.both(S.shell(S.drum(0, [-.55, .18, 0], .36, .09, .02), .022), S.box([-.55, .42, 0], [.2, .25, .5])), S.both(S.shell(S.drum(0, [.45, .16, 0], .32, .09, .02), .022), S.box([.45, .38, 0], [.2, .23, .5])));
    return HD.model({ cell: .0135, size: 3.4, parts: [
      { sdf: wood, box: [-1.2, -.03, -.36, 1.14, .23, .36], mat: 'wood', colour: '#8f5f34' },
      { sdf: blade, box: [-1.15, -.32, -.05, 1.57, .32, .05], mat: 'iron', colour: '#8a8884', look: { rough: .35, metal: .85 } },
      { sdf: straps, box: [-.68, .15, -.4, .58, .58, .4], mat: 'leather', colour: '#5c3420', cell: .0095 }
    ], spots: [
      [[0, -.18, .04], [0, 0, 1], 'What is this long metal part?', 'A blade. It slides on the ice.'],
      [[-.55, .52, .12], [0, .6, 1], 'What are these straps for?', 'To tie the skate on over your ordinary shoe.'],
      [[1.5, .22, .04], [.3, .2, 1], 'Why does the front curl up?', 'So it rides over bumps in the ice and does not catch.'],
      [[-.9, .2, .2], [0, .8, .6], 'When would you wear this?', 'In a cold winter, when ponds froze. Mr Bruegel painted people out on the ice.']
    ] });
  }
  HD.door({ slug: 'painters', title: 'Old things from two painters', door: 'Jump into a painting', note: 'These are drawn things from the painters’ worlds; no painting is copied. The palette shows the five colours Lowry said he used.',
    objects: [{ id: 'palette', name: 'A painter’s palette', yaw: -.3, pitch: .25, make: palette }, { id: 'hoop', name: 'A hoop and stick', yaw: -.4, pitch: .15, make: hoop }, { id: 'skate', name: 'An ice skate', yaw: -.55, pitch: .28, make: skate }] });
})();
