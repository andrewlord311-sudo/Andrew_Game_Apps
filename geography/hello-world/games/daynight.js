/* Day and night: the sun stays still; the child turns the Earth. */
(function () {
  var HD = window.HD, icon = HD.art('ic-dn', [-100, -100, 100, 100], function () { P(ell(0, -10, 66), { f: C.yellow }); P('M0,-76A66,66 0 0 0 0,56Z', { f: C.night, flat: 1 }); P(HD.starPath(-32, -30, 11), { f: C.yellow, flat: 1 }); P(HD.starPath(-22, 14, 8), { f: C.yellow, flat: 1 }); });
  function hut(k, night) { return HD.art('dn-' + k + night, [-80, -170, 80, 12], function () { var c = { kenya: C.red, rice: C.purple, london: C.blue, amazon: C.dkgreen }[k]; P(poly([-44, 0], [-44, -62], [44, -62], [44, 0]), { f: night ? '#8a86b8' : C.white }); P(poly([-62, -56], [0, -112], [62, -56]), { f: c }); P(poly([-30, -44], [-6, -44], [-6, -20], [-30, -20]), { f: night ? C.yellow : '#9bdcf2', flat: 1 }); P(poly([10, 0], [10, -40], [32, -40], [32, 0]), { f: c, flat: 1 }); if (night) { TX('z', 30, -112, { size: 40, c: C.white, still: 1 }); TX('z', 54, -140, { size: 30, c: C.white, still: 1 }); } }); }
  var sun = HD.art('dn-sun', [-230, -230, 230, 230], function () { for (var i = 0; i < 16; i++) turn(i * 22.5, 0, 0, function () { P(poly([-18, -152], [0, -214], [18, -152]), { f: C.orange, lift: 4 }); }); P(ell(0, 0, 144), { f: C.yellow }); P(ell(0, 0, 112), { f: '#ffdc6e', flat: 1 }); });
  async function play(ctx) {
    ctx.scene({ sky: '#2a2f6b' }); for (var i = 0; i < 46; i++) HD.add({ art: HD.art('dn-star' + i % 2, [-12, -12, 12, 12], function () { P(HD.starPath(0, 0, 8), { f: '#fff3c9', flat: 1 }); }), x: (i * 397) % 1900 - 150, y: (i * 211) % 860, z: 1, sx: .5 + (i % 4) * .25 });
    var su = HD.add({ art: sun, x: 1370, y: 470, z: 4, sx: .92 }); su.idle = function (a, t) { a.rot = HD.calm ? 0 : t / 9000; }; HD.mel({ x: 150, y: 820, sc: .9 });
    var G = HD.globe({ x: 700, y: 470, r: 340, lon: 80, lat: 12, flat: true, scenery: false, label: 'The Earth. Drag it, or press the right arrow key, to turn it.' }); G.night = 1;
    var W = { kenya: [36.5, -1.4], rice: [121, 15], london: [-0.1, 51.5], amazon: [-63, -4] }, H = {}; Object.keys(W).forEach(function (k) { var a = G.pin({ art: function () { return hut(k, a && a.x < G.x - 10 ? 1 : 0); }, lon: W[k][0], lat: W[k][1], s: .92 }); H[k] = a; });
    // The target's place round the ball: 0 is the middle (sunrise), + is day, - is night
    function ang(k) { return ((W[k][0] - G.lon + 540) % 360 + 360) % 360 - 180; }
    async function until(k, day) { // turning the real way round, left to right
      var t = H[k]; t.big = 1.35; var ok = function () { var a = ang(k); return day ? a > 14 && a < 66 : a < -14 && a > -66; }; HD.hint(function () { return G.held || ok() ? null : { path: [[560, 520], [860, 520]] }; }); HD.bot = null;
      await new Promise(function (done) { var held = 0; HD.every(function (dt) { held = ok() && Math.abs(G.vx) < 1.2 ? held + dt : 0; if (held > 260) { done(); return true; } }); }); HD.hint(function () { return null; }); G.vx = 0; HD.sound(day ? 'cheer' : 'magic'); HD.puff('star', t.x, t.y - 90, { n: 7, up: 150, life: 1000, z: 90 }); t.big = 1;
    }
    G.lon = 36.5 + 55; ctx.say('turn'); await until('kenya', true); await ctx.say('morning'); ctx.say('rice'); await until('rice', true); await ctx.say('look'); ctx.say('bed'); await until('london', false); await ctx.say('night'); ctx.say('brazil'); await until('amazon', true); HD.cheer(); await ctx.say('mel:day'); await ctx.next();
  }
  HD.game({ id: 'daynight', name: 'Day and night', icon: icon, steps: [play], L: { turn: 'It is dark in Kenya. Turn the Earth to bring the big red house into the sun.', morning: 'Good morning, Kenya!', rice: 'Now make it morning in the Philippines. It is the purple house.', look: 'When it is day on one side, it is night on the other.', bed: 'London is the blue house. Keep turning, until it is bedtime in London.', night: 'Good night, London!', brazil: 'One more. Wake up the green house in the rainforest.', day: 'The sun stays still. The Earth turns. One turn is one whole day!' } });
})();
