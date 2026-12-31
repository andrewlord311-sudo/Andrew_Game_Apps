/* On-screen puzzles shared by the three worlds. Data: window.PLAY (built by channel/projects/activities/tools/build_play.cjs). Makers: make.js.
   Nothing is saved and nothing is scored against the child. A wrong answer says something helpful, and they try again. */
(function () {
  var D = window.PLAY, app = document.getElementById('app'), quiet = /quiet/.test(location.search), sound = !quiet, seed = Math.floor(Math.random() * 1e6), R = MAKE.rng(seed), line = '';
  function el(t, c, h, p) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; if (t === 'button') e.type = 'button'; if (p) p.appendChild(e); return e; }
  function pic(k, m) { var a = D.art[k]; return '<svg class="p" aria-hidden="true" viewBox="' + a.vb + '">' + (a[m || 'c'] || a.c || a.l) + '</svg>'; }
  var voice; function speak(t) { if (!sound || !window.speechSynthesis) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .9; voice = voice || speechSynthesis.getVoices().filter(function (v) { return /en[-_]GB/.test(v.lang); })[0]; if (voice) u.voice = voice; speechSynthesis.speak(u); }
  var ac; function ding(n) { if (!sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.value = 392 * Math.pow(2, [0, 2, 4, 7, 9, 12][(n || 0) % 6] / 12); o.type = 'triangle'; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .5); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .55); } catch (e) {} }
  var IC = { back: '<path d="M19 5L9 15l10 10" fill="none" stroke="#24304a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', on: '<path d="M4 11v8h5l7 6V5l-7 6z" fill="#24304a"/><path d="M20 10q4 5 0 10M23 6q8 9 0 18" fill="none" stroke="#24304a" stroke-width="2.6" stroke-linecap="round"/>', off: '<path d="M4 11v8h5l7 6V5l-7 6z" fill="#24304a"/><path d="M20 11l7 8M27 11l-7 8" stroke="#24304a" stroke-width="3" stroke-linecap="round"/>' };
  function ic(k) { return '<svg viewBox="0 0 30 30" aria-hidden="true">' + IC[k] + '</svg>'; }
  var sayEl, main;
  function page(title, back) {
    app.innerHTML = ''; document.title = title + ' | ' + D.name; var t = el('header', 'top', '', app), b;
    b = el('a', 'ic b', ic('back'), t); b.href = back ? '#' : '../'; b.setAttribute('aria-label', back ? 'Back to all the puzzles' : 'Back');
    el('h1', '', title, t); var s = el('button', 'ic', ic(sound ? 'on' : 'off'), t); s.setAttribute('aria-label', sound ? 'Turn the voice off' : 'Turn the voice on');
    s.onclick = function () { sound = !sound; s.innerHTML = ic(sound ? 'on' : 'off'); s.setAttribute('aria-label', sound ? 'Turn the voice off' : 'Turn the voice on'); if (sound) speak(line); else if (window.speechSynthesis) speechSynthesis.cancel(); };
    var w = el('main', 'wrap', '', app); sayEl = el('div', 'say', '', w); sayEl.setAttribute('role', 'status'); main = el('div', '', '', w); window.scrollTo(0, 0); return main;
  }
  function say(t) { line = t; sayEl.textContent = t; speak(t); }
  function pills(list, cur, go) { var p = el('div', 'pills', '', main); list.forEach(function (n, i) { var b = el('button', 'pill', n, p); b.setAttribute('aria-pressed', i === cur); b.onclick = function () { go(i); }; }); }
  function again(t, f) { var b = el('button', 'big pop', t, main); b.onclick = f; b.scrollIntoView({ block: 'nearest' }); return b; }
  var YES = ['Yes!', 'That is it!', 'You found it!', 'Well spotted!'], yi = 0; function yes() { return YES[yi++ % YES.length]; }

  var G = {};
  // ---- colouring
  G.colour = { t: 'Colouring', go: function (i) {
    page('Colouring', 1); if (i == null) { say('Choose a picture to colour.'); var m = el('div', 'menu', '', main); D.colour.forEach(function (c, j) { var b = el('button', 'tile', pic(c[0], 'l') + c[1], m); b.onclick = function () { G.colour.go(j); }; }); return; }
    var c = D.colour[i], a = D.art[c[0]], cols = [['Red', '#e8453c'], ['Orange', '#f7923a'], ['Yellow', '#ffd23f'], ['Light green', '#8fd06a'], ['Green', '#2f9e57'], ['Light blue', '#7cc8f2'], ['Blue', '#2f6fd6'], ['Purple', '#8a5cc9'], ['Pink', '#f58fb8'], ['Brown', '#9a6236'], ['Grey', '#a7afbd'], ['White', '#ffffff']], cur = 0, hist = [];
    say('Pick a colour. Then tap the picture.'); var g = el('div', 'col', '', main), p = el('div', 'paper', '<svg role="img" aria-label="' + c[1] + '" viewBox="' + a.vb + '">' + a.l + '</svg>', g), side = el('div', '', '', g), pal = el('div', 'pal', '', side);
    cols.forEach(function (q, j) { var b = el('button', 'sw', '', pal); b.style.background = q[1]; b.setAttribute('aria-label', q[0]); b.setAttribute('aria-pressed', !j); b.onclick = function () { cur = j; [].forEach.call(pal.children, function (x, n) { x.setAttribute('aria-pressed', n === j); }); speak(q[0]); }; });
    function put(e, v) { var s = e.classList.contains('s') && !e.classList.contains('r') ? 'stroke' : 'fill', o = [e, s, e.getAttribute(s)]; e.setAttribute(s, v); e.style[s] = v; return o; }
    p.firstChild.addEventListener('click', function (ev) { var e = ev.target.closest('.r,.s'); if (!e) return; hist.push(put(e, cols[cur][1])); });
    var ps = el('div', 'pills', '', side); ps.style.marginTop = '16px';
    el('button', 'pill', 'Undo', ps).onclick = function () { var o = hist.pop(); if (o) { o[0].setAttribute(o[1], o[2]); o[0].style[o[1]] = o[2]; } };
    el('button', 'pill', 'Print', ps).onclick = function () { window.print(); }; el('button', 'pill', 'Another', ps).onclick = function () { G.colour.go(); };
  } };
  // ---- pairs
  G.pairs = { t: 'Find the pairs', go: function (lv) {
    lv = lv || 0; page('Find the pairs', 1); pills(['6 cards', '12 cards', '20 cards'], lv, G.pairs.go); say('Turn over two cards. Can you find two the same?');
    var n = [3, 6, 10][lv], ks = MAKE.shuffle(D.pairs, R).slice(0, n), deck = MAKE.shuffle(ks.concat(ks), R), g = el('div', 'cards', '', main), up = [], left = n, wide = innerWidth > 700, cn = [3, wide ? 4 : 3, wide ? 5 : 4][lv], rows = Math.ceil(n * 2 / cn); g.style.gridTemplateColumns = 'repeat(' + cn + ',1fr)'; g.style.width = 'min(100%, calc((100dvh - 230px) * ' + (cn / rows).toFixed(3) + '))';
    deck.forEach(function (c, i) { var b = el('button', 'crd', pic(c[0]), g); b.setAttribute('aria-label', 'Card ' + (i + 1)); b.dataset.k = c[0]; b.onclick = function () {
      if (up.length === 2 && up.indexOf(b) >= 0) { var o = up[1 - up.indexOf(b)]; o.classList.remove('up'); up = [b]; say(c[1] + '.'); return; } if (b.classList.contains('up')) return; if (up.length === 2) { up.forEach(function (x) { x.classList.remove('up'); x.setAttribute('aria-label', 'Card ' + ([].indexOf.call(g.children, x) + 1)); }); up = []; }
      b.classList.add('up'); b.setAttribute('aria-label', c[1]); up.push(b); if (up.length < 2) { say(c[1] + '.'); return; }
      if (up[0].dataset.k === up[1].dataset.k) { up.forEach(function (x) { x.classList.add('ok', 'pop'); }); up = []; left--; ding(n - left); if (left) say('Two the same! ' + c[1] + '.'); else { say('You found every pair!'); again('Play again', function () { G.pairs.go(lv); }); } } else say(c[1] + '. Not the same. Remember where they are!');
    }; });
  } };
  // ---- jigsaw: tap two pieces to swap them
  G.jigsaw = { t: 'Swap jigsaw', go: function (lv, pi) {
    lv = lv || 0; pi = pi == null ? Math.floor(R() * D.jig.length) : pi % D.jig.length; page('Swap jigsaw', 1); pills(['4 pieces', '9 pieces', '16 pieces'], lv, function (l) { G.jigsaw.go(l, pi); }); say('Tap two pieces to swap them. Can you mend the picture?');
    var n = lv + 2, q = D.jig[pi], a = D.art[q[0]], v = a.vb.split(' ').map(Number), S = Math.max(v[2], v[3]) * 1.12, x0 = v[0] + v[2] / 2 - S / 2, y0 = v[1] + v[3] / 2 - S / 2, order = [], i; for (i = 0; i < n * n; i++) order.push(i); do order = MAKE.shuffle(order, R); while (order.some(function (o, i) { return n > 2 ? false : o === i; }) || order.every(function (o, i) { return o === i; }));
    var bg = ''; for (i = 0; i < 12; i++) bg += '<rect x="' + (x0 - 1) + '" y="' + (y0 + S * i / 12) + '" width="' + (S + 2) + '" height="' + (S / 12 + 1) + '" fill="hsl(' + (200 - i * 9) + ',70%,' + (72 + i * 1.6) + '%)"/>'; for (i = 0; i < 5; i++) bg += '<circle cx="' + (x0 + S * (.08 + i * .21)) + '" cy="' + (y0 + S * (.07 + (i * 37 % 10) * .012)) + '" r="' + S * (.02 + i * .006) + '" fill="#fff"/>';
    var g = el('div', 'jig', '', main), on = null, done = false; g.style.gridTemplateColumns = g.style.gridTemplateRows = 'repeat(' + n + ',1fr)';
    function draw() { g.innerHTML = ''; order.forEach(function (o, i) { var b = el('button', on === i ? 'on' : '', '<svg aria-hidden="true" preserveAspectRatio="none" viewBox="' + [x0 + (o % n) * S / n, y0 + Math.floor(o / n) * S / n, S / n, S / n].join(' ') + '">' + bg + a.c + '</svg>', g); b.dataset.o = o; b.setAttribute('aria-label', 'Piece ' + (i + 1)); b.onclick = function () { if (done) return; if (on === null) on = i; else { var t = order[on]; order[on] = order[i]; order[i] = t; on = null; ding(1); } var ok = order.every(function (o, i) { return o === i; }); draw(); if (g.children[i]) g.children[i].focus({ preventScroll: true }); if (ok) { done = true; g.classList.add('done'); ding(5); say('You mended it! ' + q[1] + '.'); again('Another picture', function () { G.jigsaw.go(lv, pi + 1); }); } }; }); }
    draw();
  } };
  // ---- word search: tap the first and last letters, or slide
  G.words = { t: 'Word search', go: function (lv) {
    lv = lv || 0; page('Word search', 1); pills(['Easier', 'Trickier'], lv, G.words.go); say(lv ? 'Slide along each word. Look across, down and slanting.' : 'Slide along each word. Look across and down.');
    var n = lv ? 11 : 8, s = G.words.make(D.words[lv ? 'hard' : 'easy'], n, lv ? 7 : 5, lv), ws = s.at.map(function (a) { return a.w; }), g = el('div', 'ws', '', main), li = el('div', 'words', '', main), from = null, left = ws.length, drag = false; g.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
    s.grid.forEach(function (r, y) { r.forEach(function (c, x) { var b = el('button', '', c, g); b.dataset.x = x; b.dataset.y = y; b.setAttribute('aria-label', c + ', row ' + (y + 1) + ', column ' + (x + 1)); }); }); ws.forEach(function (w) { el('span', '', w, li).dataset.w = w; });
    function cell(x, y) { return g.children[y * n + x]; } function path(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.max(Math.abs(dx), Math.abs(dy)); if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return [a]; var o = []; for (var i = 0; i <= l; i++) o.push([a[0] + Math.sign(dx) * i, a[1] + Math.sign(dy) * i]); return o; }
    function light(p) { [].forEach.call(g.children, function (c) { c.classList.remove('on'); }); p.forEach(function (q) { cell(q[0], q[1]).classList.add('on'); }); }
    function test(a, b) { var p = path(a, b), w = p.map(function (q) { return s.grid[q[1]][q[0]]; }).join(''), rev = w.split('').reverse().join(''), hit = ws.filter(function (x) { return x === w || x === rev; })[0], tag = hit && li.querySelector('[data-w="' + hit + '"]:not(.ok)'); light([]); if (tag) { p.forEach(function (q) { cell(q[0], q[1]).classList.add('ok'); }); tag.classList.add('ok'); left--; ding(ws.length - left); if (left) say(yes() + ' ' + hit.toLowerCase() + '.'); else { say('You found every word!'); again('New word search', function () { G.words.go(lv); }); } return true; } if (p.length > 1) say('Have another look. Start at the first letter of a word.'); return false; }
    function at(ev) { var e = document.elementFromPoint(ev.clientX, ev.clientY); return e && e.parentNode === g ? [+e.dataset.x, +e.dataset.y] : null; } var start = null, last = null;
    g.addEventListener('pointerdown', function (ev) { var c = at(ev); if (!c) return; ev.preventDefault(); drag = true; start = last = c; light(from ? path(from, c) : [c]); });
    window.onpointermove = function (ev) { if (!drag || !g.isConnected) return; var c = at(ev); if (c) { last = c; light(path(from && last + '' === start + '' ? from : start, c)); } };
    window.onpointerup = window.onpointercancel = function () { if (!drag) return; drag = false; if (last + '' !== start + '') { from = null; test(start, last); } else if (from && from + '' !== start + '') { var f = from; from = null; test(f, start); } else { from = start; light([start]); } };
    g.addEventListener('keydown', function (ev) { var e = ev.target; if (e.dataset.x == null) return; var x = +e.dataset.x, y = +e.dataset.y, d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (d) { ev.preventDefault(); var t = x + d[0] >= 0 && x + d[0] < n && cell(x + d[0], y + d[1]); if (t) t.focus(); } if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); if (from) { var f = from; from = null; test(f, [x, y]); } else { from = [x, y]; light([from]); } } });
    G.words.test = s;
  } };
  // some handfuls of long words will not fit: pick another handful
  G.words.make = function (all, n, k, hard) { for (;;) { try { return MAKE.wordsearch(MAKE.shuffle(all, R).slice(0, k), n, 1 + Math.floor(R() * 5000), !!hard, 25); } catch (e) {} } };
  // ---- quiz
  G.quiz = { t: 'Quiz', go: function (lv) {
    lv = lv || 0; page('Quiz', 1); pills(D.levels || ['Easy', 'Middle', 'Tricky'], lv, G.quiz.go); var Q = MAKE.shuffle(D.quiz[['easy', 'middle', 'tricky'][lv]], R).slice(0, 10), i = 0, box = el('div', '', '', main);
    function ask() { box.innerHTML = ''; var q = Q[i], o = MAKE.shuffle([0, 1, 2], R), left = 1; el('p', 'q', q.q, box); sayEl.textContent = 'Question ' + (i + 1) + ' of ' + Q.length; line = q.q; speak(q.q + ' ' + (q.a[0] === q.a[1] ? '' : o.map(function (k) { return q.a[k]; }).join('? Or ') + '?')); var a = el('div', 'ans' + (q.p ? ' pics' : ''), '', box);
      o.forEach(function (k, n) { var b = el('button', 'tile', (q.p ? pic(q.p[k]) : '') + (q.a[0] === q.a[1] ? '' : q.a[k]), a); if (q.a[0] === q.a[1]) b.setAttribute('aria-label', 'Picture ' + (n + 1)); b.dataset.ok = k ? '' : '1'; b.onclick = function () { if (!left) return; if (k) { b.classList.add('no'); b.disabled = true; say('Not that one. Have another look.'); return; } left = 0; b.classList.add('yes', 'pop'); ding(i); say(yes() + ' ' + q.why); var nx = el('button', 'big pop', i + 1 < Q.length ? 'Next' : 'Finish', box); nx.onclick = function () { if (++i < Q.length) ask(); else { box.innerHTML = ''; say('You did the whole quiz! What was the most interesting thing?'); again('Play again', function () { G.quiz.go(lv); }); } }; nx.scrollIntoView({ block: 'nearest' }); }; }); }
    ask();
  } };
  // ---- put in order
  G.order = { t: 'Put in order', go: function (si) {
    si = (si == null ? Math.floor(R() * D.order.length) : si) % D.order.length; var s = D.order[si]; page('Put in order', 1); say(s.ask); var g = el('div', 'row', '', main), next = 0;
    var mix = s.items.map(function (_, i) { return i; }), o; do o = MAKE.shuffle(mix, R); while (o.every(function (v, i) { return v === i; }));
    o.forEach(function (k) { var it = s.items[k], b = el('button', 'tile', (it[0] ? pic(it[0]) : '') + (it[0] ? it[1] : '<span style="font:400 44px/1.6 \'Fredoka One\'">' + it[1] + '</span>'), g); b.dataset.i = k; b.onclick = function () { if (k < next) return; if (k !== next) { say(s.no); return; } next++; b.classList.add('yes', 'pop'); el('span', 'num', next, b); ding(next); if (next < s.items.length) say((it[2] || it[1]) + '. What comes next?'); else { say((it[2] || it[1]) + '. You put them all in order!'); again('Another one', function () { G.order.go(si + 1); }); } }; });
  } };
  // ---- maze
  G.maze = { t: 'Maze', go: function (lv) {
    lv = lv || 0; page('Maze', 1); pills(['Small', 'Middle', 'Big'], lv, G.maze.go); say(D.maze[2]); var wide = innerWidth > innerHeight, A = [[5, 5], [9, 7], [14, 10]][lv], W = wide ? A[0] : A[1], H = wide ? A[1] : A[0], m = MAKE.maze(W, H, 1 + Math.floor(R() * 1e6)), s = 60, me = [0, 0], trail = [[0, 0]], done = false, a = D.art[D.maze[0]], b = D.art[D.maze[1]];
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'board'); sv.setAttribute('viewBox', '-8 -8 ' + (W * s + 16) + ' ' + (H * s + 16)); sv.setAttribute('tabindex', '0'); sv.setAttribute('role', 'application'); sv.setAttribute('aria-label', 'Maze. Use the arrow keys, or slide along the path.'); main.appendChild(sv);
    function im(q, x, y) { return '<svg x="' + (x * s + 7) + '" y="' + (y * s + 7) + '" width="' + (s - 14) + '" height="' + (s - 14) + '" viewBox="' + q.vb + '" overflow="visible">' + q.c + '</svg>'; }
    sv.innerHTML = '<polyline fill="none" stroke="#ffd95c" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="' + MAKE.mazePath(m, s) + '" fill="none" stroke="#24304a" stroke-width="7" stroke-linecap="round"/>' + im(b, W - 1, H - 1) + '<g>' + im(a, 0, 0) + '</g>'; var pl = sv.firstChild, mv = sv.lastChild;
    function step(c) { if (done || !MAKE.open(m, me, c)) return false; me = c; var p = trail.length > 1 && trail[trail.length - 2] + '' === c + ''; if (p) trail.pop(); else trail.push(c); pl.setAttribute('points', trail.map(function (q) { return (q[0] + .5) * s + ',' + (q[1] + .5) * s; }).join(' ')); mv.setAttribute('transform', 'translate(' + c[0] * s + ' ' + c[1] * s + ')'); if (c[0] === W - 1 && c[1] === H - 1) { done = true; ding(5); say('You got there!'); again('New maze', function () { G.maze.go(lv); }); } return true; }
    function at(ev) { var r = sv.getScreenCTM().inverse(), p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(r); return [Math.floor(p.x / s), Math.floor(p.y / s)]; }
    function toward(c) { for (var i = 0; i < 40 && !done; i++) { var dx = Math.sign(c[0] - me[0]), dy = Math.sign(c[1] - me[1]), t = []; if (!dx && !dy) return; if (Math.abs(c[0] - me[0]) >= Math.abs(c[1] - me[1])) t = [[dx, 0], [0, dy]]; else t = [[0, dy], [dx, 0]]; if (!t.some(function (d) { return (d[0] || d[1]) && step([me[0] + d[0], me[1] + d[1]]); })) return; } }
    var on = false; sv.addEventListener('pointerdown', function (e) { e.preventDefault(); on = true; try { sv.setPointerCapture(e.pointerId); } catch (_) {} toward(at(e)); sv.focus({ preventScroll: true }); }); sv.addEventListener('pointermove', function (e) { if (on) toward(at(e)); }); sv.addEventListener('pointerup', function () { on = false; }); sv.addEventListener('pointercancel', function () { on = false; });
    sv.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); step([me[0] + d[0], me[1] + d[1]]); } }); G.maze.test = m;
  } };
  // ---- dot to dot
  G.dots = { t: 'Join the dots', go: function (i) {
    i = (i || 0) % D.dots.length; var d = D.dots[i], st = d.step || 1, n = d.pts.length, k = 0; page('Join the dots', 1); pills(D.dots.map(function (q, j) { return q.step > 1 ? 'In ' + q.step + 's' : 'Picture ' + (j + 1); }), i, G.dots.go); say(st > 1 ? 'Count in ' + st + 's. Start at ' + st + '.' : 'Start at 1. Tap the dots in order.');
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'board'); sv.setAttribute('viewBox', '-6 -4 194 212'); main.appendChild(sv); sv.innerHTML = '<path id="fl" fill="none" stroke="#24304a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><g>' + d.extra + '</g>' + d.lab.map(function (l, j) { return '<g data-i="' + j + '" role="button" tabindex="0" aria-label="' + (j + 1) * st + '" style="cursor:pointer"><circle cx="' + l[0] + '" cy="' + l[1] + '" r="' + l[4] + '" fill="transparent"/><circle class="d" cx="' + l[0] + '" cy="' + l[1] + '" r="2.4" fill="#e8453c"/><text x="' + l[2] + '" y="' + l[3] + '" font-size="7" font-family="Quicksand" font-weight="700" text-anchor="middle">' + (j + 1) * st + '</text></g>'; }).join('');
    var fl = sv.firstChild; function tap(e) { var g = e.target.closest('[data-i]'); if (!g || k >= n) return; var j = +g.dataset.i; if (j < k) return; if (j !== k) { say('Look for ' + (k + 1) * st + '.'); return; } k++; g.querySelector('.d').setAttribute('fill', '#3f9a3c'); if (k < n) speak(String(k * st)); ding(k % 6); fl.setAttribute('d', 'M' + d.pts.slice(0, k).map(function (p) { return p[0] + ',' + p[1]; }).join('L') + (k === n ? 'Z' : '')); if (k === n) { fl.setAttribute('fill', d.col || '#ffd95c'); [].forEach.call(sv.querySelectorAll('[data-i]'), function (q) { q.remove(); }); say('It is ' + d.name + '!'); again('Another one', function () { G.dots.go(i + 1); }); } }
    sv.addEventListener('click', tap); sv.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e); } });
  } };
  // ---- picture sudoku
  G.sudoku = { t: 'Picture sudoku', go: function (lv) {
    lv = lv || 0; page('Picture sudoku', 1); pills(['4 gaps', '6 gaps', '8 gaps'], lv, G.sudoku.go); say('Every row, column and block has one of each. Tap a yellow gap.');
    var ks = MAKE.shuffle(D.pairs, R).slice(0, 4), p = MAKE.shuffle([0, 1, 2, 3], R), base = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]], sol = [], h, on = null; base.forEach(function (r) { r.forEach(function (v) { sol.push(p[v]); }); });
    function ways(hs) { var g = sol.slice(), n = 0; hs.forEach(function (x) { g[x] = -1; }); (function go(i) { if (n > 1) return; if (i === hs.length) { n++; return; } for (var v = 0; v < 4; v++) if (!clash(g, hs[i], v)) { g[hs[i]] = v; go(i + 1); g[hs[i]] = -1; } })(0); return n; }
    function clash(g, at, v) { var y = at >> 2, x = at % 4; for (var q = 0; q < 4; q++) { if (g[y * 4 + q] === v) return 'row'; if (g[q * 4 + x] === v) return 'column'; if (g[((y >> 1) * 2 + (q >> 1)) * 4 + (x >> 1) * 2 + q % 2] === v) return 'block'; } return ''; }
    do h = MAKE.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], R).slice(0, [4, 6, 8][lv]); while (ways(h) !== 1); var g = sol.slice(); h.forEach(function (x) { g[x] = -1; });
    var b = el('div', 'sud', '', main), pk = el('div', 'pick', '', main), left = h.length; g.forEach(function (v, i) { var c = el('button', v < 0 ? 'gap' : '', v < 0 ? '' : pic(ks[v][0]), b); c.setAttribute('aria-label', v < 0 ? 'Empty square' : ks[v][1]); if (v >= 0) c.tabIndex = -1; c.dataset.v = sol[i]; c.onclick = function () { if (g[i] >= 0) return; on = i; [].forEach.call(b.children, function (q) { q.classList.remove('on'); }); c.classList.add('on'); say('Which picture is missing here?'); }; });
    ks.forEach(function (k, v) { var t = el('button', 'tile', pic(k[0]), pk); t.setAttribute('aria-label', k[1]); t.dataset.v = v; t.onclick = function () { if (on === null) { say('Tap a yellow gap first.'); return; } if (v !== sol[on]) { var w = clash(g, on, v); say(w ? 'There is already one of those in this ' + w + '.' : 'Not that one here. Try a different gap first.'); return; } g[on] = v; var c = b.children[on]; c.innerHTML = pic(k[0]); c.className = 'pop'; c.setAttribute('aria-label', k[1]); on = null; left--; ding(h.length - left); if (left) say(yes()); else { say('You solved it!'); again('New puzzle', function () { G.sudoku.go(lv); }); } }; });
  } };

  var MENU = [['colour', 0], ['pairs', 1], ['jigsaw', 2], ['quiz', 3], ['words', 4], ['order', 5], ['maze', 6], ['dots', 7], ['sudoku', 8]];
  function home() { page(D.name + ' puzzles', 0); say('What would you like to play?'); var m = el('div', 'menu', '', main); MENU.forEach(function (k, i) { var a = el('a', 'tile b', pic(D.icons[i]) + G[k[0]].t, m); a.href = '#' + k[0]; }); }
  function route() { window.onpointermove = window.onpointerup = window.onpointercancel = null; var k = location.hash.slice(1); if (G[k]) G[k].go(); else home(); }
  window.addEventListener('hashchange', route); window.PLAYTEST = G; route();
})();
