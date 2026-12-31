// The opponent for the whole game. A real search, then beginner-like blind spots on the lower levels.
// Its mistakes are the kind children make (not seeing the reply), not random moves.
const Engine = (() => {
  const R = typeof Rules !== 'undefined' ? Rules : require('./rules.js');
  const WORTH = {p:100, n:320, b:330, r:500, q:900, k:0};
  // Where each piece likes to stand, from White's side (a8 first).
  const T = text => text.split(' ').map(Number);
  const SQUARES = {
    p:T('0 0 0 0 0 0 0 0 50 50 50 50 50 50 50 50 10 10 20 30 30 20 10 10 5 5 10 25 25 10 5 5 0 0 0 22 22 0 0 0 5 -5 -10 0 0 -10 -5 5 5 10 10 -20 -20 10 10 5 0 0 0 0 0 0 0 0'),
    n:T('-50 -40 -30 -30 -30 -30 -40 -50 -40 -20 0 0 0 0 -20 -40 -30 0 10 15 15 10 0 -30 -30 5 15 20 20 15 5 -30 -30 0 15 20 20 15 0 -30 -30 5 10 15 15 10 5 -30 -40 -20 0 5 5 0 -20 -40 -50 -40 -30 -30 -30 -30 -40 -50'),
    b:T('-20 -10 -10 -10 -10 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 10 10 5 0 -10 -10 5 5 10 10 5 5 -10 -10 0 10 10 10 10 0 -10 -10 10 10 10 10 10 10 -10 -10 5 0 0 0 0 5 -10 -20 -10 -10 -10 -10 -10 -10 -20'),
    r:T('0 0 0 0 0 0 0 0 5 10 10 10 10 10 10 5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 0 0 0 5 5 0 0 0'),
    q:T('-20 -10 -10 -5 -5 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 5 5 5 0 -10 -5 0 5 5 5 5 0 -5 0 0 5 5 5 5 0 -5 -10 5 5 5 5 5 0 -10 -10 0 5 0 0 0 0 -10 -20 -10 -10 -5 -5 -10 -10 -20'),
    k:T('-30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -20 -30 -30 -40 -40 -30 -30 -20 -10 -20 -20 -20 -20 -20 -20 -10 20 20 0 0 0 0 20 20 20 30 10 0 0 10 30 20')
  };
  const centre = i => Math.max(Math.abs((i>>3) - 3.5), Math.abs((i&7) - 3.5));
  // Score for the side to move, in hundredths of a pawn.
  function evaluate(s){
    let w = 0, bl = 0, pieces = 0;
    for (let i=0; i<64; i++){
      const p = s.b[i]; if (!p) continue;
      const t = p.toLowerCase(), white = p !== t;
      if (t !== 'p' && t !== 'k') pieces += WORTH[t];
      const v = WORTH[t] + (t === 'k' ? 0 : SQUARES[t][white ? i : i ^ 56]);
      white ? w += v : bl += v;
    }
    const wk = s.b.indexOf('K'), bk = s.b.indexOf('k');
    if (pieces <= 1300){          // endgame: kings come out, and the stronger side drives the other to the edge
      const lead = w - bl, gap = Math.abs((wk>>3) - (bk>>3)) + Math.abs((wk&7) - (bk&7));
      w -= centre(wk)*10; bl -= centre(bk)*10;
      if (lead > 250) w += centre(bk)*20 + (14-gap)*6;
      if (lead < -250) bl += centre(wk)*20 + (14-gap)*6;
    } else { w += SQUARES.k[wk]; bl += SQUARES.k[bk ^ 56]; }
    return s.turn === 'w' ? w - bl : bl - w;
  }
  const order = (s, m) => s.b[m.to] ? 10*WORTH[s.b[m.to].toLowerCase()] - WORTH[s.b[m.from].toLowerCase()] + 10000 : m.promo === 'q' ? 9000 : 0;
  const sorted = (s, list) => list.map(m => [order(s,m), m]).sort((a,b) => b[0]-a[0]).map(x => x[1]);
  const clock = {stop: Infinity, out: false};
  // Follow captures to the end, so it does not stop half way through a swap.
  function quiet(s, alpha, beta, left){
    const stand = evaluate(s);
    if (stand >= beta || left <= 0) return stand;
    if (stand > alpha) alpha = stand;
    for (const m of sorted(s, R.moves(s).filter(m => s.b[m.to] || m.promo === 'q'))){
      const v = -quiet(R.play(s,m), -beta, -alpha, left-1);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    return alpha;
  }
  function search(s, depth, alpha, beta, ply){
    if (depth <= 0) return quiet(s, alpha, beta, 6);
    if (Date.now() > clock.stop){ clock.out = true; return 0; }
    const list = R.moves(s);
    if (!list.length) return R.inCheck(s) ? -100000 + ply : 0;
    if (s.half >= 100) return 0;
    for (const m of sorted(s, list)){
      const v = -search(R.play(s,m), depth-1, -beta, -alpha, ply+1);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    return alpha;
  }

  // blind: chance of not looking at the reply to a move. noise: how unsure it is (100 = a pawn).
  const LEVELS = [
    {name:'1 · New player',  depth:1, blind:.85, noise:120, mate:.25},
    {name:'2 · Beginner',    depth:1, blind:.55, noise:80,  mate:.5},
    {name:'3 · Improver',    depth:1, blind:.25, noise:50,  mate:.85},
    {name:'4 · Careful',     depth:1, blind:0,   noise:30,  mate:1},
    {name:'5 · Club player', depth:2, blind:0,   noise:12,  mate:1},
    {name:'6 · Strongest',   depth:4, blind:0,   noise:0,   mate:1, time:2500}
  ];
  const keyOf = s => R.toFen(s).split(' ').slice(0,2).join(' ');
  function choose(s, level, seen = [], rnd = Math.random){
    const L = LEVELS[level];
    let list = sorted(s, R.moves(s).filter(m => !m.promo || m.promo === 'q'));
    if (list.length === 1) return list[0];
    const mates = list.filter(m => R.isMate(R.play(s,m)));
    if (mates.length && rnd() < L.mate) return mates[0];
    const before = new Set(seen.map(keyOf));
    const bell = () => (rnd() + rnd() + rnd() - 1.5) * 2;
    // Fixed per move, so that searching deeper does not re-roll its blind spots.
    const traits = new Map(list.map(m => [m, {blind: rnd() < L.blind, noise: bell()*L.noise}]));
    const score = (m, depth) => {
      const n = R.play(s,m), t = traits.get(m);
      let v;
      if (R.isMate(n)) v = mates.length && !L.time ? 0 : 100000;
      else if (t.blind) v = -evaluate(n);
      else if (!R.moves(n).length) v = 0;
      else v = -search(n, depth, -Infinity, Infinity, 1);
      if (before.has(keyOf(n)) && v > -50) v -= 60;            // do not shuffle back and forth
      return v + (m.castle ? 40 : 0) + t.noise;
    };
    if (!L.time){
      clock.stop = Infinity;
      return list.map(m => [score(m, L.depth - 1), m]).sort((a,b) => b[0]-a[0])[0][1];
    }
    // Strongest: look one move deeper at a time until the time is up.
    clock.stop = Date.now() + L.time; clock.out = false;
    let best = list[0];
    for (let depth=1; depth<=L.depth; depth++){
      let alpha = -Infinity, found = null;
      const scores = new Map();
      for (const m of list){
        const n = R.play(s,m);
        let v = R.isMate(n) ? 100000 : !R.moves(n).length ? 0 : -search(n, depth-1, -Infinity, -alpha, 1);
        if (clock.out) break;
        if (before.has(keyOf(n)) && v > -50) v -= 60;
        v += m.castle ? 40 : 0;
        scores.set(m, v);
        if (v > alpha){ alpha = v; found = m; }
      }
      if (found) best = found;
      if (clock.out) break;
      list = [...list].sort((a,b) => (scores.get(b) ?? -1e9) - (scores.get(a) ?? -1e9));
    }
    return best;
  }
  return {choose, evaluate, LEVELS};
})();
if (typeof module !== 'undefined') module.exports = Engine;
