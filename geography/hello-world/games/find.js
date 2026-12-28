/* Find it: the seven continents, then the five oceans, on the spinning globe. */
(function () {
  var HD = window.HD, icon = HD.art('ic-find', [-100, -100, 100, 100], function () { P(ell(-12, -14, 58), { f: C.sea }); P(blob([[-40, -44], [-8, -56], [10, -34], [-8, -14], [0, 14], [-22, 20], [-34, -8]]), { f: C.lime, flat: 1 }); P(ell(-12, -14, 58), { s: C.ink, w: 11 }); P(ln([32, 30], [74, 74]), { s: C.ink, w: 20 }); });
  function sign(name) { return HD.art('sign-' + name, [-330, -60, 330, 60], function () { P(blob([[-300, -44], [0, -50], [300, -44], [304, 0], [300, 44], [0, 50], [-300, 44], [-304, 0]]), { f: C.white, lift: 10 }); TX(name, 0, 20, { size: 60, still: 1 }); }); }
  function round(set, ids, ocean) { return async function (ctx) {
    var s = ctx.scene({ sky: '#bfe6f5', clouds: 5, mel: { x: 190, y: 680, sc: 1 }, barn: { x: 1410, y: 680, sc: 1, flip: 1 } }), G = HD.globe({ x: 800, y: 500, r: 350, lon: 0, lat: 15 }), res = null, miss = 0, since = 0; G.setTap(function (lon, lat) { if (res) { var r = res; res = null; r([lon, lat]); } });
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i], o = set[id]; miss = 0; since = HD.now(); G.lit = null; ctx.say(id + '?');
      var seen = function () { return G.at(o.at[0], o.at[1]); }, move = function () { var p = seen(); if (p.z > .35) return { tap: [p.x, p.y] }; var d = ((o.at[0] - G.lon + 540) % 360 + 360) % 360 - 180, dy = Math.abs(d) < 55 ? (o.at[1] > G.lat ? 160 : -160) : 0, dx = dy ? 0 : d > 0 ? -190 : 190; return { path: [[800 - dx, 500 - dy], [800 + dx, 500 + dy]] }; };
      HD.bot = move; HD.hint(function () { return i === 0 && !ocean || miss > 1 || HD.now() - since > 16000 ? move() : null; });
      while (true) {
        var p = await new Promise(function (ok) { res = ok; }), k = ocean ? HD.landAt(p[0], p[1]) || HD.oceanAt(p[0], p[1]) || 'sea' : HD.landAt(p[0], p[1], 3.5) || HD.oceanAt(p[0], p[1]) || 'sea';
        if (k === id) break; miss++; HD.sound('nope'); G.lit = HD.LAND[k] ? k : null; ctx.say(k); HD.wait(2600).then(function () { if (G.lit === k) G.lit = null; });
      }
      HD.hint(function () { return null; }); HD.bot = null; if (!ocean) G.lit = id; HD.note(i, .35); HD.good(800, 300); s.cheer(); var sg = HD.add({ art: sign(o.n), x: 800, y: 118, z: 60 }); HD.pop(sg); G.go(o.at[0], Math.max(-60, Math.min(60, o.at[1])), 800); ctx.say(id + '!'); await HD.wait(2300); HD.remove(sg);
    }
    HD.cheer(); await ctx.say(ocean ? 'barn:five' : 'mel:seven'); await ctx.next();
  }; }
  var L = { seven: 'You found all seven continents!', five: 'You found all five oceans! They all join up.' };
  for (var k in HD.LAND) { L[k + '?'] = 'Where is ' + HD.LAND[k].n + '? Spin the world and tap it.'; L[k + '!'] = HD.LAND[k].n + '!'; L[k] = 'That is ' + HD.LAND[k].n + '. Keep looking.'; }
  for (k in HD.OCEAN) { L[k + '?'] = 'Where is the ' + HD.OCEAN[k].n + '?'; L[k + '!'] = 'The ' + HD.OCEAN[k].n + '!'; L[k] = 'That is the ' + HD.OCEAN[k].n + '. Keep looking.'; } L.sea = 'That is a smaller sea. Keep looking.';
  HD.game({ id: 'find', name: 'Find it', icon: icon, L: L, steps: [round(HD.LAND, ['af', 'eu', 'as', 'oc', 'na', 'sa', 'an']), round(HD.OCEAN, ['atlantic', 'pacific', 'indian', 'southern', 'arctic'], true)] });
})();
