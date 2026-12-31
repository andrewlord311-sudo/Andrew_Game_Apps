// Chess on any size of board, for the small-board ladder. White (the child) moves up the screen.
// Modes: race (pawn games), first (first capture wins), pawns (one piece against pawns),
// king (checkmate wins), solo (one-player capture puzzle). No castling, en passant or two-square pawn move.
const Mini = (() => {
  const ORTH = [[1,0],[-1,0],[0,1],[0,-1]], DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]];
  const DIRS = {r:ORTH, b:DIAG, q:[...ORTH,...DIAG], k:[...ORTH,...DIAG], n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]};
  const VALUE = {p:1, n:3, b:3, r:5, q:9, k:0};
  const colour = p => !p ? '' : p === p.toUpperCase() ? 'w' : 'b';
  const other = t => t === 'w' ? 'b' : 'w';
  const make = (rows, mode, turn = 'w') => ({w:rows[0].length, h:rows.length, mode, turn, quiet:0, ply:0, took:false,
    b:rows.join('').split('').map(c => c === '.' ? '' : c)});

  // Squares the piece on `from` can move to, ignoring whether it leaves its king in check.
  function targets(s, from){
    const p = s.b[from], side = colour(p), t = p.toLowerCase(), r = Math.floor(from/s.w), c = from % s.w, out = [];
    const on = (y,x) => y >= 0 && y < s.h && x >= 0 && x < s.w;
    if (t === 'p'){
      const d = side === 'w' ? -1 : 1;
      if (on(r+d,c) && !s.b[(r+d)*s.w+c]) out.push((r+d)*s.w+c);
      for (const dc of [-1,1]) if (on(r+d,c+dc) && colour(s.b[(r+d)*s.w+c+dc]) === other(side)) out.push((r+d)*s.w+c+dc);
      return out;
    }
    for (const [dr,dc] of DIRS[t])
      for (let y=r+dr, x=c+dc; on(y,x); y+=dr, x+=dc){
        const i = y*s.w+x;
        if (colour(s.b[i]) !== side) out.push(i);
        if (s.b[i] || t === 'n' || t === 'k') break;
      }
    return out;
  }
  const attacked = (s, at, by) => s.b.some((p,i) => colour(p) === by &&
    (p.toLowerCase() === 'p'
      ? Math.floor(at/s.w) === Math.floor(i/s.w) + (by === 'w' ? -1 : 1) && Math.abs(at%s.w - i%s.w) === 1
      : targets(s, i).includes(at)));
  const inCheck = (s, side = s.turn) => {
    const k = s.b.indexOf(side === 'w' ? 'K' : 'k');
    return k >= 0 && attacked(s, k, other(side));
  };
  function play(s, m){
    const b = s.b.slice(), p = b[m.from], taken = b[m.to];
    const last = colour(p) === 'w' ? m.to < s.w : m.to >= s.w*(s.h-1);
    b[m.to] = p.toLowerCase() === 'p' && last && s.mode === 'king' ? (p === 'P' ? 'Q' : 'q') : p;
    b[m.from] = '';
    return {...s, b, turn: s.mode === 'solo' ? s.turn : other(s.turn), ply:s.ply+1, took:!!taken,
            quiet: taken || p.toLowerCase() === 'p' ? 0 : s.quiet+1};
  }
  function moves(s){
    const out = [];
    s.b.forEach((p,from) => {
      if (colour(p) !== s.turn) return;
      if (s.mode === 'solo'){           // every piece is white, and every move must take one
        const d = s.b.slice(); d.forEach((q,i) => { if (q && i !== from) d[i] = q.toLowerCase(); });
        for (const to of targets({...s, b:d}, from)) if (s.b[to]) out.push({from, to});
        return;
      }
      for (const to of targets(s, from)) out.push({from, to});
    });
    return s.mode === 'king' ? out.filter(m => !inCheck(play(s,m), s.turn)) : out;
  }
  // '' while the game goes on, else 'w', 'b', 'draw' or 'pass' (the computer's pawns are all stuck).
  function result(s, seen = []){
    const has = side => s.b.some(p => colour(p) === side);
    const through = side => s.b.some((p,i) => p === (side === 'w' ? 'P' : 'p') && (side === 'w' ? i < s.w : i >= s.w*(s.h-1)));
    if (s.mode === 'solo') return s.b.filter(Boolean).length === 1 ? 'w' : moves(s).length ? '' : 'b';
    if (s.mode === 'first'){
      if (s.took) return other(s.turn);
      return !moves(s).length || s.ply >= 40 ? 'draw' : '';
    }
    if (s.mode === 'race'){
      if (through('w')) return 'w';
      if (through('b')) return 'b';
      return !has(s.turn) || !moves(s).length ? other(s.turn) : '';
    }
    if (s.mode === 'pawns'){
      if (!s.b.includes('p')) return 'w';
      if (!has('w')) return 'b';
      if (s.turn === 'b') return through('b') ? 'b' : moves(s).length ? '' : 'pass';
      return moves(s).length ? '' : 'draw';
    }
    if (!moves(s).length) return inCheck(s) ? other(s.turn) : 'draw';
    const key = x => x.b.join() + x.turn;
    if (s.b.every(p => !p || p.toLowerCase() === 'k') || s.quiet >= 60) return 'draw';
    return seen.filter(x => key(x) === key(s)).length >= 2 ? 'draw' : '';
  }

  // ---- the computer ----
  function score(s){                    // from the side to move
    let v = 0;
    s.b.forEach((p,i) => {
      if (!p) return;
      const t = p.toLowerCase(), r = Math.floor(i/s.w), mine = colour(p) === s.turn ? 1 : -1;
      v += mine * (VALUE[t] + (t === 'p' ? .15*(colour(p) === 'w' ? s.h-1-r : r) : 0));
    });
    return v;
  }
  function search(s, depth, alpha, beta){
    const end = result(s);
    if (end === 'pass') return -search({...s, turn:other(s.turn)}, depth-1, -beta, -alpha);
    if (end) return end === 'draw' ? 0 : (end === s.turn ? 1 : -1) * (1000 + depth);
    if (depth <= 0) return score(s);
    const list = moves(s).sort((a,b) => (s.b[b.to] ? 1 : 0) - (s.b[a.to] ? 1 : 0));
    for (const m of list){
      const v = -search(play(s,m), depth-1, -beta, -alpha);
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    return alpha;
  }
  // depth = how far it looks; slip = the chance of a random move instead.
  function choose(s, depth, slip = 0, rnd = Math.random){
    const list = moves(s);
    if (rnd() < slip) return list[Math.floor(rnd()*list.length)];
    let best = -Infinity, pick = [];
    for (const m of list){
      const v = -search(play(s,m), depth-1, -Infinity, -(best - .05));
      if (v > best + .01){ best = v; pick = [m]; } else if (v >= best - .01) pick.push(m);
    }
    return pick[Math.floor(rnd()*pick.length)];
  }
  // The capture puzzle: a full list of moves that leaves one piece, or null.
  function solve(s){
    if (s.b.filter(Boolean).length === 1) return [];
    for (const m of moves(s)){
      const rest = solve(play(s,m));
      if (rest) return [m, ...rest];
    }
    return null;
  }
  return {make, moves, play, result, choose, solve, inCheck, search, colour, other};
})();
if (typeof module !== 'undefined') module.exports = Mini;
