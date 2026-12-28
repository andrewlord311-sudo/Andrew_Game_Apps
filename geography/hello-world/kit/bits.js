/* Hello, World!: small helpers shared by the newer places.
     HD.bg(key, fn) a whole background   HD.ground(y, colour, wave, lift) one layer of land, inside a drawing   HD.spot(x,y,w,h) an empty place to drop things
     HD.ghost(key, box, fn) a pale dashed outline of a shape   HD.q(key, fn) a picture for a question card   HD.lerp(a,b,u) */
(function () {
  var HD = window.HD;
  HD.bg = function (key, fn) { return HD.art(key, [-520, 0, 2120, 1060], fn); };
  HD.ground = function (y, c, wave, lift) { wave = wave || 0; P(blob([[-520, y], [-100, y - wave], [350, y + wave], [800, y - wave * .7], [1250, y + wave * .8], [1700, y - wave], [2120, y], [2120, 1055], [-520, 1055]]), { f: c, lift: lift === undefined ? 12 : lift }); };
  HD.spot = function (x, y, w, h) { return HD.add({ x: x - w / 2, y: y - h / 2, w: w, h: h, z: 2 }); };
  HD.q = function (key, fn) { return HD.art('q-' + key, [-120, -120, 120, 120], fn); };
  HD.lerp = function (a, b, u) { return a + (b - a) * u; };
  HD.peaks = function (list, c, snow) { list.forEach(function (m) { var x = m[0], y = m[1], w = m[2], h = m[3]; P(poly([x - w, y], [x - w * .3, y - h * .72], [x, y - h], [x + w * .34, y - h * .66], [x + w, y]), { f: m[4] || c, lift: 6 }); if (snow) P(poly([x - w * .2, y - h * .81], [x, y - h], [x + w * .22, y - h * .78], [x + w * .08, y - h * .72], [x, y - h * .8], [x - w * .1, y - h * .71]), { f: C.white, flat: 1 }); }); };
  // A rain cloud and a cold cloud, used in several places
  HD.rainCloud = HD.art('rain-cloud', [-190, -110, 190, 90], function () { P(blob([[-160, 40], [-150, -10], [-90, -26], [-50, -76], [40, -84], [84, -36], [146, -28], [164, 36], [0, 52]]), { f: '#7f93b8', lift: 16 }); P(blob([[-120, 26], [-60, -20], [10, -44], [70, -12], [110, 26], [0, 38]]), { f: '#9fb1d0', flat: 1 }); });
  HD.bigSun = HD.art('big-sun', [-110, -110, 110, 110], function () { for (var i = 0; i < 10; i++) turn(i * 36, 0, 0, function () { P(poly([-13, -72], [0, -104], [13, -72]), { f: C.orange, lift: 3 }); }); P(ell(0, 0, 66), { f: C.yellow }); });
  // It rains under (x,y) until the returned function is called
  HD.rainOn = function (get, wide, kind) { var on = true; HD.every(function () { if (!on) return true; if (Math.random() < .5) { var p = get(); HD.puff(kind || 'drop', p[0] + (Math.random() - .5) * wide, p[1], { n: 1, spread: 10, push: 10, up: -260, fall: 500, life: 620 }); } }); return function () { on = false; }; };
})();
