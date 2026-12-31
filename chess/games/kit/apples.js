// The apple games. Map letters: X = your piece, A = apple, # = rock or puddle,
// r b = black rook or bishop standing guard. An apple is captured like a chess piece.
const ORTH = [[1,0],[-1,0],[0,1],[0,-1]], DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]];
const JUMPS = [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const DIRS = {R:ORTH, B:DIAG, Q:[...ORTH,...DIAG], K:[...ORTH,...DIAG], N:JUMPS};
const SLIDES = {R:true, B:true, Q:true};

function parse(map){
  const s = {heroes:[], apples:new Set(), rocks:new Set(), guards:new Map()};
  map.join('').split('').forEach((c,i) => {
    if (c==='X') s.heroes.push(i);
    if (c==='A') s.apples.add(i);
    if (c==='#') s.rocks.add(i);
    if (c==='r' || c==='b') s.guards.set(i, c.toUpperCase());
  });
  return s;
}
// Where a piece on `from` looks. `blocked` stops it before a square; `taken` stops it on one.
function lines(type, from, blocked, taken){
  const out = [];
  for (const [dr,dc] of DIRS[type])
    for (let r=(from>>3)+dr, c=(from&7)+dc; r>=0 && r<8 && c>=0 && c<8; r+=dr, c+=dc){
      const i = r*8+c;
      if (blocked(i)) break;
      out.push(i);
      if (!SLIDES[type] || taken(i)) break;
    }
  return out;
}
// Squares the black guards attack or defend. Your piece does not block them (it is the one moving).
function watched(s){
  const out = new Set();
  for (const [at,type] of s.guards)
    lines(type, at, i => s.rocks.has(i), i => s.apples.has(i) || s.guards.has(i)).forEach(i => out.add(i));
  return out;
}
function reach(type, s, hero){
  const from = s.heroes[hero];
  const out = lines(type, from, i => s.rocks.has(i) || s.heroes.includes(i), i => s.apples.has(i) || s.guards.has(i));
  if (type !== 'K') return out;
  const danger = watched(s);   // a king can never step into check
  return out.filter(i => !danger.has(i));
}
function after(s, hero, to){
  const n = {heroes:[...s.heroes], apples:new Set(s.apples), rocks:s.rocks, guards:new Map(s.guards)};
  n.heroes[hero] = to; n.apples.delete(to); n.guards.delete(to);
  return n;
}
// Fewest moves that collect every apple (breadth-first search). Returns the moves, or null.
function solve(type, start){
  const key = s => s.heroes + '|' + [...s.apples] + '|' + [...s.guards.keys()];
  let queue = [[start, []]]; const seen = new Set([key(start)]);
  while (queue.length){
    const next = [];
    for (const [s,path] of queue){
      if (!s.apples.size) return path;
      s.heroes.forEach((_,h) => reach(type, s, h).forEach(to => {
        const n = after(s, h, to), k = key(n);
        if (!seen.has(k)){ seen.add(k); next.push([n, [...path, [h,to]]]); }
      }));
    }
    queue = next;
  }
  return null;
}

function appleGame(game){
  const {piece:type, levels, key} = game, say = $('say'), PRAISE = ["Yum!","Crunch!","Lovely!","Got it!"];
  let level = savedLevel(key+'.level', levels.length), state, els = [], sel, moves, done, shown;
  const cells = makeBoard(tap);
  const block = game.block === 'puddle' ? {art:PUDDLE, name:'puddle'} : {art:ROCK, name:'rock'};

  function draw(){
    const lit = !done && (levels[level].hints || shown) ? new Set(reach(type, state, sel)) : new Set();
    const danger = type === 'K' && lit.size ? watched(state) : new Set();
    cells.forEach((b,i) => {
      const h = state.heroes.indexOf(i), g = state.guards.get(i);
      const what = h >= 0 ? 'your ' + NAMES[type] : state.apples.has(i) ? 'apple' : state.rocks.has(i) ? block.name : g ? 'black ' + NAMES[g] : '';
      b.className = 'sq ' + (isDark(i) ? 'dark' : 'light') + (lit.has(i) ? ' can' : '') + (state.apples.has(i) || g ? ' has' : '')
        + (danger.has(i) ? ' watched' : '') + (h === sel && state.heroes.length > 1 ? ' sel' : '');
      b.innerHTML = state.apples.has(i) ? APPLE : state.rocks.has(i) ? block.art : g ? pieceSvg(g, true) : '';
      b.setAttribute('aria-label', squareName(i) + (what ? ', ' + what : '') + (lit.has(i) ? ', can move here' : '') + (danger.has(i) ? ', danger' : ''));
    });
    state.heroes.forEach((i,h) => place(els[h], i));
    $('info').textContent = `Level ${level+1} of ${levels.length} · Apples left: ${state.apples.size} · Moves: ${moves}`;
    $('next').hidden = !done;
    $('show').hidden = done || levels[level].hints;
  }
  function start(){
    state = parse(levels[level].map); sel = 0; moves = 0; done = false; shown = false;
    els.forEach(e => e.remove()); els = state.heroes.map(() => makePiece(type));
    say.textContent = levels[level].say;
    $('next').textContent = level === levels.length-1 ? 'Play from the start' : 'Next';
    draw();
  }
  function tap(to){
    if (done) return;
    const mine = state.heroes.indexOf(to);
    if (mine >= 0){ sel = mine; tone([330]); draw(); return; }
    if (!reach(type, state, sel).includes(to)){
      // Never a telling-off: the piece wobbles and shows where it can go.
      shown = true; draw(); wobble(els[sel]);
      say.textContent = type === 'K' && watched(state).has(to) ? "Danger! A king can never step onto a red square." : game.wrong;
      tone([220]); return;
    }
    state = after(state, sel, to); moves++; shown = false;
    const ate = els.length && cells[to].classList.contains('has');
    if (ate){ say.textContent = PRAISE[moves % PRAISE.length]; tone([660,880]); } else tone([440]);
    if (!state.apples.size){
      done = true;
      const best = solve(type, parse(levels[level].map)).length;
      const star = moves <= best ? " A star: that was the fewest moves!" : ` Can you do it in ${best} moves?`;
      if (level === levels.length-1){ say.textContent = game.win + " 🏆" + star; keep(key+'.done','yes'); }
      else { say.textContent = "All the apples!" + star; keep(key+'.level', level+1); }
      tone([523,659,784,1047]);
    }
    draw();
  }
  $('next').onclick = () => { level = (level+1) % levels.length; keep(key+'.level', level); start(); };
  $('again').onclick = start;
  $('show').onclick = () => { shown = true; draw(); };
  soundButton(); start();
  window.chessTest = () => solve(type, parse(levels[level].map));   // used by the automated check
}
