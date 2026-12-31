// Learning the diagonal in small steps: hop, slide, spot, then turn a corner.
// X = bishop, A = apple. Painted paths show the diagonal until the child no longer needs them.
const L = (kind, say, map, extra = {}) => ({kind, say, map: map.split('/'), ...extra});
const LEVELS = [
  L('hop',   "Hop from corner to corner. Follow the yellow path!", '..A/.A./X..', {paint:true}),
  L('hop',   "Now the path goes the other way.", 'A../.A./..X', {paint:true}),
  L('hop',   "Zig, zag, zig! One corner hop at a time.", '.A../A.../.A../X...', {paint:true}),
  L('slide', "Whee! The bishop can slide all the way. Slide to the apple.", '...A/..../..../X...', {paint:true}),
  L('slide', "Slide to one end, then all the way to the other.", 'A..../...../..X../...../....A', {paint:true}),
  L('slide', "An X has four ends. Get all four apples!", 'A...A/...../..X../...../A...A', {paint:true}),
  L('spot',  "Only one apple is on a slanty line. Which one? Tap it!", '..../..../..../....'),
  L('spot',  "Which apple can the bishop reach? Point along the slant first.", '...../...../...../...../.....'),
  L('spot',  "A bigger board. Find the slanty apple.", '....../....../....../....../....../......'),
  L('turn',  "Two slides! Where the yellow path meets the pink path, turn there.", '...../...../...../...../X...A', {paint:true}),
  L('turn',  "Two slides again. Picture both paths. Press Show me if you like.", '....../....../....../....../....../X...A.'),
  L('turn',  "The big board! Three apples.", '......../...A..../......../......../......A./......../....A.../.X......', {plain:true})
];
const DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]];
// The squares along the four diagonals from `from`, as four lists. An apple ends a list.
function arms(n, from, apples){
  return DIAG.map(([dr,dc]) => {
    const out = [];
    for (let r=Math.floor(from/n)+dr, c=from%n+dc; r>=0 && r<n && c>=0 && c<n; r+=dr, c+=dc){
      out.push(r*n+c);
      if (apples.has(r*n+c)) break;
    }
    return out;
  }).filter(a => a.length);
}
const reach = (kind, n, from, apples) => arms(n, from, apples).flatMap(a => kind === 'hop' ? a.slice(0,1) : a);
// Fewest moves that eat every apple, as a list of squares.
function route(kind, n, from, apples){
  let queue = [[from, apples, []]]; const seen = new Set();
  while (queue.length){
    const [at, left, path] = queue.shift();
    if (!left.size) return path;
    for (const to of reach(kind, n, at, left)){
      const rest = new Set(left); rest.delete(to);
      const key = to + ':' + [...rest];
      if (!seen.has(key)){ seen.add(key); queue.push([to, rest, [...path, to]]); }
    }
  }
  return null;
}

function bishopGame(){
  const say = $('say'), board = $('board'), pick = a => a[Math.floor(Math.random()*a.length)];
  const PRAISE = ["Yum!", "Crunch!", "Lovely slide!", "Got it!"];
  let level = savedLevel('bishopSteps.level', LEVELS.length), L_, n, at, apples, cells, piece, done, hint, round, busy, timer, moves;

  // Two different apples make a spot-it round: one on a diagonal, the rest not.
  function deal(){
    const all = Array.from({length:n*n}, (_,i) => i);
    const lines = i => arms(n, i, new Set()).flat();
    at = pick(all.filter(i => lines(i).length >= n-1));
    const good = pick(lines(at)), on = new Set(lines(at));
    const off = all.filter(i => i !== at && !on.has(i));
    // Favour straight-line apples: telling straight from slanty is the point.
    const straight = off.filter(i => Math.floor(i/n) === Math.floor(at/n) || i%n === at%n);
    const wrong = new Set([pick(straight)]);
    while (wrong.size < 2) wrong.add(pick(off));
    apples = new Set([good, ...wrong]);
  }
  const target = () => [...apples].find(a => arms(n, at, new Set()).flat().includes(a));

  const centre = i => `${i%n + .5},${Math.floor(i/n) + .5}`;
  function strokes(from, colour){
    return arms(n, from, new Set()).map(a => `<polyline points="${centre(from)} ${centre(a[a.length-1])}" stroke="${colour}"/>`).join('');
  }
  function draw(){
    const show = L_.paint || hint;
    const dests = new Set(!done && !busy && show && L_.kind !== 'spot' ? reach(L_.kind, n, at, apples) : []);
    const parity = (Math.floor(at/n) + at%n) % 2;
    cells.forEach((b,i) => {
      const r = Math.floor(i/n), c = i%n;
      b.className = 'sq ' + ((r+c+n)%2 ? 'light' : 'dark') + (!L_.plain && (r+c)%2 !== parity && L_.kind !== 'spot' ? ' dim' : '')
        + (dests.has(i) ? ' can' : '') + (apples.has(i) ? ' has' : '');
      b.innerHTML = apples.has(i) ? APPLE : '';
      b.setAttribute('aria-label', 'abcdefgh'[c] + (n-r) + (i === at ? ', your bishop' : apples.has(i) ? ', apple' : '') + (dests.has(i) ? ', can move here' : ''));
    });
    let paths = '';
    if (show && !done){
      if (L_.kind === 'hop'){
        const p = route('hop', n, at, apples);
        if (p) paths = `<polyline points="${[at, ...p].map(centre).join(' ')}" stroke="#ffd23f"/>`;
      } else {
        paths = strokes(at, '#ffd23f');
        if (L_.kind === 'turn') paths += strokes([...apples][0], '#ff8fb8');
      }
    }
    $('paths').innerHTML = paths;
    place(piece, at);
    piece.style.transform = `translate(${(at%n)*100}%,${Math.floor(at/n)*100}%)`;
    $('info').textContent = `Level ${level+1} of ${LEVELS.length}` + (L_.kind === 'spot' ? ` · Found: ${round} of 3` : ` · Apples left: ${apples.size}`);
    $('next').hidden = !done;
    $('show').hidden = done;
  }
  function start(){
    clearTimeout(timer);
    L_ = LEVELS[level]; n = L_.map.length; done = hint = busy = false; round = 0; moves = 0;
    board.innerHTML = '<svg id="paths" viewBox="0 0 ' + n + ' ' + n + '" aria-hidden="true"></svg>';
    board.style.setProperty('--cols', n); board.style.setProperty('--rows', n);
    cells = Array.from({length:n*n}, (_,i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.onclick = () => tap(i); board.appendChild(b); return b;
    });
    piece = makePiece('B');
    if (L_.kind === 'spot') deal();
    else {
      apples = new Set();
      L_.map.join('').split('').forEach((ch,i) => { if (ch === 'X') at = i; if (ch === 'A') apples.add(i); });
    }
    say.textContent = L_.say;
    $('next').textContent = level === LEVELS.length-1 ? 'Play from the start' : 'Next';
    $('level').value = level;
    draw();
  }
  function win(){
    done = true; keep('bishopSteps.level', Math.min(level+1, LEVELS.length-1));
    say.textContent = level === LEVELS.length-1 ? "You are a diagonal champion! 🏆" : "You did it!";
    tone([523,659,784,1047]);
  }
  function tap(i){
    if (done || busy || i === at) return;
    const ok = L_.kind === 'spot' ? i === target() : reach(L_.kind, n, at, apples).includes(i);
    if (!ok){
      // Show the slanty lines instead of saying no.
      hint = true; draw(); wobble(piece); tone([220]);
      say.textContent = L_.kind === 'hop' ? "Hop to the square touching your corner." : "Slide along a yellow line, corner to corner.";
      return;
    }
    at = i; moves++;
    const ate = apples.delete(i);
    tone(ate ? [660,880] : [440]);
    if (ate) say.textContent = PRAISE[moves % PRAISE.length];
    if (L_.kind === 'spot'){
      round++; hint = false;
      if (round === 3) win();
      else { busy = true; timer = setTimeout(() => { busy = false; deal(); say.textContent = "Here is another one."; draw(); }, 900); }
    } else if (!apples.size) win();
    else if (L_.kind !== 'hop') hint = false;
    draw();
  }
  $('level').innerHTML = LEVELS.map((_,i) => `<option value="${i}">Level ${i+1}</option>`).join('');
  $('level').onchange = () => { level = +$('level').value; keep('bishopSteps.level', level); start(); };
  $('next').onclick = () => { level = (level+1) % LEVELS.length; keep('bishopSteps.level', level); start(); };
  $('again').onclick = start;
  $('show').onclick = () => { hint = true; draw(); };
  soundButton(); start();
  // used by the automated check
  window.chessTest = () => ({done, busy, next: done || busy ? null : L_.kind === 'spot' ? target() : route(L_.kind, n, at, apples)?.[0] ?? null,
    wrong: cells.findIndex((_,i) => i !== at && !apples.has(i) && !reach(L_.kind, n, at, apples).includes(i))});
}
