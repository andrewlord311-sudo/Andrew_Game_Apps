// The full rules of chess, checked against the standard move-count tests (test_rules.js).
// Squares 0..63, 0 = a8. White pieces PNBRQK, black pnbrqk, empty ''.
const Rules = (() => {
  const STEPS = {
    n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],
    b:[[1,1],[1,-1],[-1,1],[-1,-1]],
    r:[[1,0],[-1,0],[0,1],[0,-1]]
  };
  STEPS.q = STEPS.k = [...STEPS.b, ...STEPS.r];
  const VALUE = {p:1, n:3, b:3, r:5, q:9, k:100};
  const colour = p => !p ? '' : p === p.toUpperCase() ? 'w' : 'b';
  const other = t => t === 'w' ? 'b' : 'w';
  const sq = name => (8 - +name[1])*8 + 'abcdefgh'.indexOf(name[0]);
  const name = i => 'abcdefgh'[i&7] + (8-(i>>3));
  const on = (r,c) => r >= 0 && r < 8 && c >= 0 && c < 8;

  function fen(text){
    const [rows, turn='w', castle='-', ep='-', half='0'] = text.split(' ');
    const b = [];
    for (const ch of rows) if (ch !== '/') /\d/.test(ch) ? b.push(...Array(+ch).fill('')) : b.push(ch);
    return {b, turn, castle: castle === '-' ? '' : castle, ep: ep === '-' ? -1 : sq(ep), half: +half};
  }
  function toFen(s){
    const rows = [];
    for (let r=0; r<8; r++) rows.push(s.b.slice(r*8, r*8+8).map(p => p || '1').join('').replace(/1+/g, m => m.length));
    return [rows.join('/'), s.turn, s.castle || '-', s.ep < 0 ? '-' : name(s.ep), s.half].join(' ');
  }
  // Is square `at` attacked by colour `by`?
  function attacked(b, at, by){
    const r = at>>3, c = at&7, is = (i,t) => colour(b[i]) === by && b[i].toLowerCase() === t;
    const pr = r + (by === 'w' ? 1 : -1);
    for (const dc of [-1,1]) if (on(pr,c+dc) && is(pr*8+c+dc,'p')) return true;
    for (const t of ['n','k']) for (const [dr,dc] of STEPS[t]) if (on(r+dr,c+dc) && is((r+dr)*8+c+dc, t)) return true;
    for (const t of ['b','r'])
      for (const [dr,dc] of STEPS[t])
        for (let y=r+dr, x=c+dc; on(y,x); y+=dr, x+=dc){
          const i = y*8+x;
          if (!b[i]) continue;
          if (is(i,t) || is(i,'q')) return true;
          break;
        }
    return false;
  }
  const kingAt = (b, t) => b.indexOf(t === 'w' ? 'K' : 'k');
  const inCheck = (s, t = s.turn) => attacked(s.b, kingAt(s.b, t), other(t));

  function pseudo(s){
    const out = [], {b, turn} = s;
    b.forEach((p, from) => {
      if (colour(p) !== turn) return;
      const t = p.toLowerCase(), r = from>>3, c = from&7;
      if (t === 'p'){
        const d = turn === 'w' ? -1 : 1, last = turn === 'w' ? 0 : 7, home = turn === 'w' ? 6 : 1;
        const add = (to, extra) => {
          if (to>>3 === last) for (const promo of ['q','r','b','n']) out.push({from, to, promo});
          else out.push({from, to, ...extra});
        };
        const one = from + d*8;
        if (!b[one]){ add(one); if (r === home && !b[one+d*8]) add(one+d*8, {double:true}); }
        for (const dc of [-1,1]){
          if (!on(r+d, c+dc)) continue;
          const to = one+dc;
          if (b[to] && colour(b[to]) !== turn) add(to);
          else if (to === s.ep) add(to, {ep:true});
        }
        return;
      }
      for (const [dr,dc] of STEPS[t])
        for (let y=r+dr, x=c+dc; on(y,x); y+=dr, x+=dc){
          const to = y*8+x;
          if (colour(b[to]) !== turn) out.push({from, to});
          if (b[to] || t === 'n' || t === 'k') break;
        }
      if (t === 'k'){
        const row = turn === 'w' ? 7 : 0, e = row*8+4, foe = other(turn);
        const rook = turn === 'w' ? 'R' : 'r', flags = turn === 'w' ? ['K','Q'] : ['k','q'];
        if (from !== e || attacked(b, e, foe)) return;
        if (s.castle.includes(flags[0]) && b[e+3] === rook && !b[e+1] && !b[e+2]
            && !attacked(b,e+1,foe) && !attacked(b,e+2,foe)) out.push({from, to:e+2, castle:true});
        if (s.castle.includes(flags[1]) && b[e-4] === rook && !b[e-1] && !b[e-2] && !b[e-3]
            && !attacked(b,e-1,foe) && !attacked(b,e-2,foe)) out.push({from, to:e-2, castle:true});
      }
    });
    return out;
  }
  function play(s, m){
    const b = s.b.slice(), p = b[m.from], taken = b[m.to] || (m.ep ? 'p' : '');
    b[m.to] = m.promo ? (s.turn === 'w' ? m.promo.toUpperCase() : m.promo) : p;
    b[m.from] = '';
    if (m.ep) b[m.to + (s.turn === 'w' ? 8 : -8)] = '';
    if (m.castle){
      const short = m.to > m.from, rf = short ? m.from+3 : m.from-4, rt = short ? m.from+1 : m.from-1;
      b[rt] = b[rf]; b[rf] = '';
    }
    let castle = s.castle;
    const lose = {60:'KQ', 63:'K', 56:'Q', 4:'kq', 7:'k', 0:'q'};
    for (const i of [m.from, m.to]) for (const f of lose[i] || '') castle = castle.replace(f, '');
    return {b, turn: other(s.turn), castle, ep: m.double ? (m.from + m.to)/2 : -1,
            half: taken || p.toLowerCase() === 'p' ? 0 : s.half+1};
  }
  const moves = s => pseudo(s).filter(m => !inCheck(play(s, m), s.turn));
  const isMate = s => inCheck(s) && !moves(s).length;

  // '' while the game goes on. `seen` is the list of earlier positions, for repetition.
  function result(s, seen = []){
    if (!moves(s).length) return inCheck(s) ? 'mate' : 'stalemate';
    const left = s.b.filter(p => p && p.toLowerCase() !== 'k').map(p => p.toLowerCase());
    if (!left.length || (left.length === 1 && 'nb'.includes(left[0]))) return 'bare';
    if (s.half >= 100) return 'fifty';
    const key = x => toFen(x).split(' ').slice(0,4).join(' '), now = key(s);
    if (seen.filter(x => key(x) === now).length >= 2) return 'repeat';
    return '';
  }
  // What the side to move can win by one capture (and the recapture that may follow).
  function freeGain(s){
    let best = 0;
    for (const m of moves(s)){
      const won = m.ep ? 1 : VALUE[(s.b[m.to] || '').toLowerCase()] || 0;
      if (!won) continue;
      const after = play(s, m);
      const back = moves(after).some(x => x.to === m.to);
      best = Math.max(best, won - (back ? VALUE[s.b[m.from].toLowerCase()] : 0));
    }
    return best;
  }
  return {fen, toFen, sq, name, colour, other, attacked, inCheck, kingAt, moves, play, isMate, result, freeGain, VALUE};
})();
if (typeof module !== 'undefined') module.exports = Rules;
