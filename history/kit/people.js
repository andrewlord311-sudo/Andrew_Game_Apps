/* History Detectives: people. Maya and Theo, and everyone they meet, drawn from one set of parts.
   HD.person({...look}, {x, y, sc, z}) -> an actor whose feet are at (x,y). A grown-up is 400 units tall at sc 1; Maya and Theo about 340 at the same sc, so use the same sc for all.
   HD.maya(place) / HD.theo(place) -> the children.
   Look: skin, hair (colour), do: 'short'|'long'|'bun'|'bunches'|'spiky'|'curly'|'bald'|'bob'|'wig'|'plait'; beard, tache, glasses, freckles;
         wear: 'tunic'|'dress'|'gown'|'coat'|'suit'|'shorts'|'toga'|'robe'|'apron'|'space'; c (main colour), c2 (second colour), legs (colour), apron, ruff, cloak, belt, sash, scarf (colours);
         hat: 'flat'|'top'|'bowler'|'tall'|'crown'|'bonnet'|'cap'|'nurse'|'soft'|'norman'|'roman'|'tin'|'peak'|'veil'|'head' ; hatc
         hold: function drawn at the right hand (0,0), key it with holdKey; back: function drawn behind.
   The actor: a.pose({lh:[x,y], rh:[x,y], mouth:'smile'|'grin'|'wow'|'oh'|'sad'|'flat', shut:true}) · a.walk(x, ms) -> promise · a.face(1|-1) · a.sayBubble(text|fn, ms)
   Hands are offsets from the feet: down is [-88,-150], out is [-120,-215], up is [-90,-390]. */
(function () {
  var HD = window.HD, BOX = [-190, -500, 190, 30];
  function figure(o, p) {
    var kid = o.kid, H = kid ? 1 : 1, w = 7, skin = o.skin || HD.SKIN[0], c = o.c || C.red, legs = o.legs || (kid ? null : C.ink), st = p.step || 0;
    var head = kid ? [0, -268, 57] : [0, -336, 45], sh = kid ? -205 : -272, hip = kid ? -100 : -140;
    var lh = p.lh || (kid ? [-64, -112] : [-82, -152]), rh = p.rh || (kid ? [64, -112] : [82, -152]);
    if (o.back) o.back();
    if (o.cloak) P(poly([-34, sh - 6], [34, sh - 6], [82, -22], [-82, -22]), { f: o.cloak, w: 6 });
    // legs
    var sw = [0, 26, 0, -26][st], lift = [0, 8, 0, 8][st], lw = legs ? 19 : 8, long = /dress|gown|toga|robe/.test(o.wear || '');
    if (!long || kid) {
      [[-1, sw, st === 3 ? lift : 0], [1, -sw, st === 1 ? lift : 0]].forEach(function (k) {
        var x = 20 * k[0]; if (legs) P(ln([x, hip + 8], [x * 1.2 + k[1], -10 - k[2]]), { s: C.ink, w: lw + 7 });
        P(ln([x, hip + 4], [x * 1.2 + k[1], -10 - k[2]]), { s: legs || C.ink, w: lw });
        P(ln([x * 1.2 + k[1], -5 - k[2]], [x * 1.2 + k[1] + (kid && !legs ? 24 * k[0] : 20 * k[0]), -3 - k[2]]), { s: o.shoes || C.ink, w: legs ? 15 : 9 });
      });
    } else { P(ln([-20, -4], [-36, -3]), { s: o.shoes || C.ink, w: 14 }); P(ln([20, -4], [36, -3]), { s: o.shoes || C.ink, w: 14 }); }
    // arms behind the body when they reach down, so sleeves join neatly
    var sleeve = o.sleeve || c, aw = o.thin ? 8 : 17;
    function arm(sx, h) {
      var e = [(sx + h[0]) / 2 + (h[0] > sx ? 6 : -6), (sh + 14 + h[1]) / 2 + 10];
      if (aw > 8) { P(cr([[sx, sh + 14], e, h]), { s: C.ink, w: aw + 8 }); P(cr([[sx, sh + 14], e, h]), { s: sleeve, w: aw }); P(ell(h[0], h[1], 9), { f: skin, w: 4 }); }
      else { P(ln([sx, sh], h), { w: 8 }); }
    }
    var W = o.wear || 'tunic', s2 = kid ? 30 : 37;
    arm(-s2 + 6, lh);
    // body
    if (W === 'tunic' || W === 'shorts') P(poly([-s2, sh - 13], [s2, sh - 13], [s2 + (kid ? 18 : 16), hip + (W === 'shorts' ? -6 : 14)], [-s2 - (kid ? 18 : 16), hip + (W === 'shorts' ? -6 : 14)]), { f: c, w: w });
    if (W === 'shorts') P(poly([-s2 - 14, hip - 12], [s2 + 14, hip - 12], [s2 + 10, hip + 32], [4, hip + 34], [0, hip + 14], [-4, hip + 34], [-s2 - 10, hip + 32]), { f: o.c2 || C.dkgrey, w: 6 });
    if (W === 'suit' || W === 'coat') {
      var end = W === 'coat' ? hip + 72 : hip + 22;
      P(poly([-s2, sh - 13], [s2, sh - 13], [s2 + 14, end], [-s2 - 14, end]), { f: c, w: w }); P(poly([-13, sh - 12], [13, sh - 12], [0, sh + 40]), { f: o.c2 || C.white, w: 4 }); P(ln([0, sh + 40], [0, end]), { w: 5 });
      for (var i = 0; i < 3; i++) dot(10, sh + 58 + i * 26, 5, o.button || C.gold);
    }
    if (long) {
      var hem = -6, wide = W === 'gown' ? 104 : W === 'dress' ? 70 : 58;
      P(cr([[-s2, sh - 12], [-s2 + 4, hip - 52], [-wide * .8, hip + 40], [-wide, hem], [0, hem + 5], [wide, hem], [wide * .8, hip + 40], [s2 - 4, hip - 52], [s2, sh - 12], [0, sh - 15], [-s2, sh - 12]]), { f: c, w: w });
      if (o.c2) { if (W === 'gown') P(poly([-9, hip - 48], [9, hip - 48], [38, hem - 2], [-38, hem - 2]), { f: o.c2, w: 4 }); else if (W === 'toga') P(cr([[s2, sh - 8], [0, sh + 60], [-s2 - 10, hip + 10], [-s2 - 14, hip + 44], [10, hip - 10], [s2 + 2, sh + 40], [s2, sh - 8]]), { f: o.c2, w: 5 }); else P(ln([-wide + 6, hem - 16], [wide - 6, hem - 16]), { s: o.c2, w: 11 }); }
      if (o.belt) P(ln([-s2 + 4, hip - 50], [s2 - 4, hip - 50]), { s: o.belt, w: 10 });
    } else if (o.belt) P(ln([-s2 - 8, hip - 20], [s2 + 8, hip - 20]), { s: o.belt, w: 11 });
    if (W === 'space') {
      P(poly([-s2 - 12, sh - 14], [s2 + 12, sh - 14], [s2 + 18, hip + 24], [-s2 - 18, hip + 24]), { f: '#f2f4f7', w: w }); P(poly([-28, sh + 24], [28, sh + 24], [28, sh + 70], [-28, sh + 70]), { f: C.tin, w: 5 }); dot(-12, sh + 46, 6, C.red); dot(8, sh + 46, 6, C.blue);
    }
    if (o.apron) P(poly([-s2 + 8, sh + 46], [s2 - 8, sh + 46], [s2 + (long ? 22 : 8), long ? -24 : hip + 26], [-s2 - (long ? 22 : 8), long ? -24 : hip + 26]), { f: o.apron, w: 5 });
    if (o.sash) P(ln([-s2, sh - 6], [s2 + 8, hip]), { s: o.sash, w: 20 });
    if (o.badge) o.badge();
    if (o.who === 'theo') P(poly([10, -170], [34, -170], [34, -140], [10, -140]), { w: 4.5 });
    if (o.who === 'maya') P(ln([-36, -122], [36, -122]), { s: '#6a3a9a', w: 6 });
    arm(s2 - 6, rh);
    if (o.scarf) P(ln([-26, sh - 14], [0, sh - 4], [26, sh - 14]), { s: o.scarf, w: 17 });
    // hair behind, then head
    var hx = head[0], hy = head[1], r = head[2], hc = o.hair || C.brown, D = o.do || 'short';
    if (W === 'space') { P(ell(hx, hy, r + 24), { f: '#e9f4ff', w: 8 }); }
    if (D === 'long') P(cr([[hx - r, hy - 10], [hx - r - 12, hy + 40], [hx - r + 2, hy + 88], [hx, hy + 60], [hx + r - 2, hy + 88], [hx + r + 12, hy + 40], [hx + r, hy - 10], [hx, hy - r], [hx - r, hy - 10]]), { f: hc, s: hc, w: 7 });
    if (D === 'wig') P(cr([[hx - r, hy - 20], [hx - r - 22, hy + 30], [hx - r - 8, hy + 92], [hx - 20, hy + 76], [hx + 20, hy + 76], [hx + r + 8, hy + 92], [hx + r + 22, hy + 30], [hx + r, hy - 20], [hx, hy - r - 10], [hx - r, hy - 20]]), { f: hc, w: 6 });
    if (D === 'bun') P(ell(hx, hy - r - 14, 21), { f: hc, w: 6 });
    if (D === 'plait') { P(cr([[hx + r - 4, hy], [hx + r + 14, hy + 50], [hx + r + 2, hy + 100]]), { s: hc, w: 18 }); dot(hx + r + 2, hy + 104, 9, C.red); }
    if (o.hat === 'bonnet') P(ell(hx, hy - 6, r + 17, r + 19), { f: o.hatc || C.white, w: 6 });
    if (o.hat === 'veil') P(cr([[hx - r - 6, hy + 74], [hx - r - 14, hy - 12], [hx, hy - r - 16], [hx + r + 14, hy - 12], [hx + r + 6, hy + 74]]), { f: o.hatc || C.white, w: 6 });
    if (o.ruff) { P(bumpy(0, sh - 18, 52, 20, .16, 13), { f: o.ruff, w: 5 }); }
    P(ell(hx, hy, r), { f: skin, w: w });
    if (D === 'short' || D === 'long' || D === 'bun' || D === 'plait' || D === 'bob') P(cr([[hx - r + 1, hy - 12], [hx - r * .72, hy - r * .82], [hx, hy - r - 5], [hx + r * .72, hy - r * .82], [hx + r - 1, hy - 12]]), { s: hc, w: 19 });
    if (D === 'bob') { P(ln([hx - r + 1, hy - 12], [hx - r - 2, hy + 24]), { s: hc, w: 18 }); P(ln([hx + r - 1, hy - 12], [hx + r + 2, hy + 24]), { s: hc, w: 18 }); }
    if (D === 'wig') P(cr([[hx - r - 2, hy + 8], [hx - r * .66, hy - r * .66], [hx, hy - r - 2], [hx + r * .66, hy - r * .66], [hx + r + 2, hy + 8]]), { s: hc, w: 22 });
    if (D === 'curly') for (var q = 0; q < 7; q++) { var an = Math.PI * (1.02 + q * .16); P(ell(hx + Math.cos(an) * r, hy + Math.sin(an) * r, 15), { f: hc, s: hc, w: 5 }); }
    if (D === 'bunches') { P(cr([[hx - 54, hy - 17], [hx - 44, hy - 52], [hx - 18, hy - 68], [hx + 18, hy - 68], [hx + 44, hy - 52], [hx + 54, hy - 17]]), { s: hc, w: 19 }); [-1, 1].forEach(function (k) { P(ell(hx + 74 * k, hy - 22, 23), { f: hc, s: hc, w: 7 }); P(ln([hx + 53 * k, hy - 30], [hx + 61 * k, hy - 28]), { s: C.red, w: 11 }); }); }
    if (D === 'spiky') P(ln([hx - 48, hy - 30], [hx - 38, hy - 76], [hx - 22, hy - 42], [hx - 8, hy - 88], [hx + 6, hy - 44], [hx + 22, hy - 86], [hx + 34, hy - 42], [hx + 50, hy - 74], [hx + 48, hy - 28]), { s: C.orange, w: 14 });
    // face
    var ey = hy - 5, ex = kid ? 20 : 15, er = kid ? 6.4 : 5.4, lx = (p.look || 0) * 5;
    if (p.shut) [-1, 1].forEach(function (k) { P(cr([[hx + ex * k - 8, ey], [hx + ex * k, ey + 5], [hx + ex * k + 8, ey]]), { w: 4.5 }); }); else { dot(hx - ex + lx, ey, er); dot(hx + ex + lx, ey, er); }
    if (o.brow) [-1, 1].forEach(function (k) { P(ln([hx + (ex - 9) * k, ey - 15], [hx + (ex + 9) * k, ey - 18]), { s: hc, w: 5 }); });
    if (o.glasses) { P(ell(hx - ex, ey, 14), { w: 3.5 }); P(ell(hx + ex, ey, 14), { w: 3.5 }); P(ln([hx - 3, ey], [hx + 3, ey]), { w: 3.5 }); }
    if (kid || o.cheeks) { g2(hx - ex - 14, hy + 14); g2(hx + ex + 14, hy + 14); }
    if (o.beard) P(cr([[hx - r + 3, hy + 6], [hx - r * .8, hy + r * .85], [hx, hy + r + 24], [hx + r * .8, hy + r * .85], [hx + r - 3, hy + 6], [hx + 18, hy + 20], [hx, hy + 14], [hx - 18, hy + 20], [hx - r + 3, hy + 6]]), { f: o.beard, s: o.beard, w: 5 });
    var my = hy + (kid ? 25 : 18), m = p.mouth || 'smile', mw = kid ? 22 : 16;
    if (m === 'wow') P(ell(hx, my + 4, 11, 14), { f: '#7a2020', w: 5 }); else if (m === 'oh') P(ell(hx, my + 2, 8), { w: 5 });
    else if (m === 'grin') P(cr([[hx - mw - 2, my - 7], [hx, my + 16], [hx + mw + 2, my - 7], [hx, my - 3], [hx - mw - 2, my - 7]]), { f: '#7a2020', w: 5 });
    else if (m === 'sad') P(cr([[hx - mw, my + 9], [hx, my - 2], [hx + mw, my + 9]]), { w: 5.5 }); else if (m === 'flat') P(ln([hx - mw, my + 2], [hx + mw, my + 2]), { w: 5.5 }); else P(cr([[hx - mw, my - 6], [hx, my + 9], [hx + mw, my - 6]]), { w: 5.5 });
    if (o.tache) P(cr([[hx - 21, hy + 12], [hx - 9, hy + 5], [hx, hy + 9], [hx + 9, hy + 5], [hx + 21, hy + 12]]), { s: o.tache, w: 9 });
    hat(o.hat, o.hatc, hx, hy, r);
    if (W === 'space') { P(ell(hx, hy, r + 24), { w: 8 }); P(cr([[hx - 44, hy - 34], [hx - 26, hy - 52], [hx - 6, hy - 58]]), { s: C.white, w: 9 }); }
    if (o.hold) at(rh[0], rh[1], 1, o.hold); if (o.holdL) at(lh[0], lh[1], 1, o.holdL);
  }
  function g2(x, y) { P(ell(x, y, 5), { f: C.pink, w: 0, flat: true }); }
  function hat(h, c, x, y, r) {
    if (!h || h === 'veil') return; var t = y - r; c = c || C.dkgrey;
    if (h === 'flat') { P(cr([[x - r - 6, t + 20], [x - r + 4, t - 8], [x + 6, t - 16], [x + r + 4, t + 2], [x + r + 10, t + 20], [x - r - 6, t + 20]]), { f: c, w: 6 }); P(ln([x + 4, t + 21], [x + r + 24, t + 24]), { w: 9 }); }
    if (h === 'top') { P(poly([x - 33, t + 10], [x - 36, t - 66], [x + 36, t - 66], [x + 33, t + 10]), { f: c, w: 6 }); P(ln([x - r - 16, t + 12], [x + r + 16, t + 12]), { s: C.ink, w: 13 }); }
    if (h === 'bowler') { P(cr([[x - 38, t + 12], [x - 34, t - 26], [x, t - 40], [x + 34, t - 26], [x + 38, t + 12]]), { f: c, w: 6 }); P(ln([x - r - 14, t + 13], [x + r + 14, t + 13]), { s: C.ink, w: 12 }); }
    if (h === 'tall') { P(poly([x - 32, t + 8], [x - 22, t - 58], [x + 22, t - 58], [x + 32, t + 8]), { f: c, w: 6 }); P(ell(x, t + 12, r + 25, 11), { f: c, w: 6 }); P(ln([x - 30, t - 2], [x + 30, t - 2]), { s: C.straw, w: 8 }); }
    if (h === 'crown') { P(poly([x - 36, t + 14], [x - 42, t - 32], [x - 20, t - 10], [x, t - 42], [x + 20, t - 10], [x + 42, t - 32], [x + 36, t + 14]), { f: C.gold, s: '#9c7a10', w: 6 }); dot(x, t - 2, 6, C.red); dot(x - 20, t + 2, 5, C.blue); dot(x + 20, t + 2, 5, C.blue); }
    if (h === 'bonnet') P(cr([[x - r - 6, y - 4], [x - r * .8, t - 2], [x, t - 14], [x + r * .8, t - 2], [x + r + 6, y - 4]]), { s: c === C.dkgrey ? C.white : c, w: 15 });
    if (h === 'cap' || h === 'soft') { P(cr([[x - r - 4, t + 24], [x - r - 2, t - 4], [x, t - 26], [x + r + 2, t - 4], [x + r + 4, t + 24], [x, t + 14], [x - r - 4, t + 24]]), { f: c, w: 6 }); if (h === 'soft') P(cr([[x + 20, t - 6], [x + 52, t - 34], [x + 68, t - 14]]), { s: C.white, w: 9 }); }
    if (h === 'nurse') { P(poly([x - 32, t + 12], [x - 38, t - 24], [x + 38, t - 24], [x + 32, t + 12]), { f: C.white, w: 6 }); if (c !== C.dkgrey) P(ln([x - 30, t - 4], [x + 30, t - 4]), { s: c, w: 7 }); }
    if (h === 'norman') { P(cr([[x - r - 2, y - 8], [x - 30, t - 4], [x, t - 46], [x + 30, t - 4], [x + r + 2, y - 8], [x, y - 18], [x - r - 2, y - 8]]), { f: C.tin, w: 6 }); P(ln([x, y - 18], [x, y + 8]), { s: C.dkgrey, w: 9 }); }
    if (h === 'roman') { P(cr([[x - r - 5, y + 14], [x - r - 2, y - 24], [x, t - 14], [x + r + 2, y - 24], [x + r + 5, y + 14], [x + r - 8, y - 14], [x - r + 8, y - 14], [x - r - 5, y + 14]]), { f: C.gold, s: '#9c7a10', w: 6 }); P(cr([[x - 44, t - 6], [x - 26, t - 40], [x + 10, t - 48], [x + 44, t - 24], [x + 30, t - 6], [x, t - 14], [x - 44, t - 6]]), { f: C.red, w: 6 }); }
    if (h === 'tin') { P(cr([[x - r + 2, t + 14], [x - 26, t - 12], [x, t - 20], [x + 26, t - 12], [x + r - 2, t + 14]]), { f: '#7d8350', w: 6 }); P(ln([x - r - 20, t + 16], [x + r + 20, t + 16]), { s: '#5b6038', w: 13 }); }
    if (h === 'peak') { P(poly([x - 40, t + 14], [x - 46, t - 14], [x + 46, t - 14], [x + 40, t + 14]), { f: c, w: 6 }); P(cr([[x - 30, t + 18], [x, t + 28], [x + 34, t + 18]]), { s: C.ink, w: 11 }); dot(x, t, 6, C.gold); }
    if (h === 'head') { P(cr([[x - r - 5, y + 10], [x - r, t + 14], [x, t - 12], [x + r, t + 14], [x + r + 5, y + 10], [x + r * .6, t + 28], [x, t + 20], [x - r * .6, t + 28], [x - r - 5, y + 10]]), { f: c, w: 6 }); }
  }
  HD.figure = figure;

  var made = 0;
  HD.person = function (look, place) {
    var id = look.id || 'p' + (made++), arts = {};
    var a = HD.add({ x: place.x, y: place.y, z: place.z === undefined ? 20 : place.z, sx: (place.face || 1) * (place.sc || .6), sy: place.sc || .6, look: look, p: { mouth: place.mouth || 'smile', lh: place.lh, rh: place.rh }, step: 0, tapBox: look.kid ? [-85, -365, 85, 10] : [-90, -410, 90, 10] });
    var blinkAt = 1500 + Math.random() * 4000;
    a.art = function (me, t) {
      var shut = a.p.shut || (t % 5200 > blinkAt && t % 5200 < blinkAt + 130), p = a.p, k = [id, p.lh, p.rh, p.mouth, shut ? 1 : 0, a.step, p.look || 0, look.holdKey || (look.hold ? 1 : 0), look.v || 0].join('/');
      return arts[k] || (arts[k] = HD.art('fig-' + k, BOX, function () { figure(look, { lh: p.lh, rh: p.rh, mouth: p.mouth, shut: shut, step: me.step, look: p.look }); }, { frames: 2 }));
    };
    a.pose = function (p) { a.p = Object.assign({}, a.p, p); if ('lh' in p && !p.lh) a.p.lh = undefined; if ('rh' in p && !p.rh) a.p.rh = undefined; return a; };
    a.hold = function (fn, key) { look = a.look = Object.assign({}, look, { hold: fn, holdKey: key || 'h' + (made++) }); return a; };
    a.wear = function (o) { look = a.look = Object.assign({}, look, o, { v: ++made }); return a; };
    a.face = function (d) { a.sx = Math.abs(a.sx) * (d < 0 ? -1 : 1); return a; };
    a.walk = function (x, ms, y) {
      var d = Math.abs(x - a.x); if (d > 6) a.face(x < a.x ? -1 : 1); var on = true, c = 0; ms = ms || Math.max(280, d * 2.1);
      HD.every(function (dt) { if (!on) return true; c += dt; var s = Math.floor(c / 130) % 4; if (s !== a.step && s % 2) HD.sound('step'); a.step = s; });
      var to = { x: x }; if (y !== undefined) to.y = y;
      return HD.move(a, to, ms, 'line').then(function () { on = false; a.step = 0; return a; });
    };
    a.cheer = function () { a.pose({ mouth: 'grin', lh: look.kid ? [-80, -330] : [-96, -400], rh: look.kid ? [80, -330] : [96, -400] }); return HD.jump(a, 46 * a.sy / .6).then(function () { return HD.jump(a, 30 * a.sy / .6); }).then(function () { a.pose({ lh: null, rh: null, mouth: 'smile' }); }); };
    a.bubble = function (what, ms, o) { return HD.bubble(a, what, ms, o); };
    return a;
  };
  HD.MAYA = { id: 'maya', who: 'maya', kid: true, skin: HD.SKIN[2], hair: '#4a2c1a', do: 'bunches', c: C.purple, thin: true };
  HD.THEO = { id: 'theo', who: 'theo', kid: true, skin: HD.SKIN[0], hair: C.orange, do: 'spiky', c: C.green, thin: true };
  HD.maya = function (p) { return HD.person(HD.MAYA, p); };
  HD.theo = function (p) { return HD.person(HD.THEO, p); };

  // A thought or speech bubble holding a picture (a function) or a word or two. It stays above the head.
  HD.bubble = function (a, what, ms, o) {
    o = o || {}; var words = typeof what === 'string', w = o.w || (words ? Math.max(150, what.length * 27 + 60) : 210), h = o.h || (words ? 100 : 180), flip = o.side === 'left' ? -1 : 1;
    var art = HD.art('bub-' + (o.key || (words ? what : 'x' + made++)) + w + flip, [-w / 2 - 20, -h - 70, w / 2 + 20, 14], function () {
      P(poly([-w / 2, -h - 46], [w / 2, -h - 46], [w / 2, -46], [-w / 2, -46]), { f: '#ffffff', w: 6, flat: true });
      if (o.think) { P(ell(-10 * flip, -26, 13), { f: '#ffffff', w: 5, flat: true }); P(ell(-26 * flip, -4, 7), { f: '#ffffff', w: 4, flat: true }); } else { P(ln([-24, -46], [-30 * flip, 4], [22, -46]), { f: '#ffffff', w: 6, flat: true }); P(ln([-20, -50], [18, -50]), { s: '#ffffff', w: 9 }); }
      if (words) TX(what, 0, -h / 2 - 46 + 17, { size: 48, c: o.c || C.ink }); else at(0, -h / 2 - 46, 1, what);
    }, { frames: 2 });
    var top = (a.look && a.look.kid ? 350 : 415), b = HD.add({ art: art, x: a.x + 34 * flip, y: a.y - top * a.sy, z: 70, sx: o.sc || 1 });
    var hw = w / 2 * b.sx + 24; b.idle = function () { b.x = Math.max(hw + (HD.cam.x || 0), Math.min(1600 - hw + (HD.cam.x || 0), a.x + 34 * flip)); b.y = a.y - top * a.sy; };
    b.idle(); HD.pop(b, 260); if (ms) HD.wait(ms).then(function () { HD.remove(b); }); return b;
  };
})();
