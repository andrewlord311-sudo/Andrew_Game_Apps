// Finds puzzle positions that the rules engine confirms. Same seed, same puzzles. node chess/games/make_puzzles.js
const R = require('./kit/rules.js'), fs = require('fs');
let seed = 20261230;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

function position(white, black){
  for (;;){
    const b = Array(64).fill('');
    let ok = true;
    for (const p of ['K','k', ...white, ...black]){
      let i, n = 0;
      do { i = Math.floor(rnd()*64); n++; } while ((b[i] || (p.toLowerCase() === 'p' && (i < 8 || i > 55))) && n < 99);
      if (b[i]) ok = false; else b[i] = p;
    }
    const s = {b, turn:'w', castle:'', ep:-1, half:0};
    if (ok && !R.inCheck(s, 'b')) return s;
  }
}
const after = (s, m) => R.play(s, m);
const gainFor = s => R.freeGain(s);                       // for the side to move
const theirGain = s => gainFor({...s, turn:'b', ep:-1});  // what black threatens right now
function find(white, black, test){
  for (let n=0; n<400000; n++){
    const s = position(white, black), extra = test(s);
    if (extra) return {fen: R.toFen(s), ...extra};
  }
  throw new Error('no puzzle for ' + white + ' v ' + black);
}

const snack = (w, bl, guarded) => find(w, bl, s => {
  if (R.inCheck(s)) return;
  const takes = R.moves(s).filter(m => s.b[m.to]);
  const free = takes.filter(m => !R.moves(after(s,m)).some(x => x.to === m.to));
  if (free.length !== 1 || s.b[free[0].from] === 'K') return;
  const rest = takes.filter(m => m !== free[0]);
  if (rest.length < guarded) return;
  if (rest.some(m => R.VALUE[s.b[m.to].toLowerCase()] >= R.VALUE[s.b[m.from].toLowerCase()])) return;
  return {};
});
const safe = (w, bl) => find(w, bl, s => {
  if (R.inCheck(s)) return;
  const hit = new Set(R.moves({...s, turn:'b'}).filter(m => s.b[m.to]).map(m => m.to));
  if (hit.size !== 1 || theirGain(s) <= 0) return;
  const all = R.moves(s), good = all.filter(m => gainFor(after(s,m)) === 0);
  return good.length >= 1 && good.length <= all.length*.6 ? {} : null;
});
const check = (w, bl) => find(w, bl, s => {
  if (R.inCheck(s)) return;
  const good = R.moves(s).filter(m => { const n = after(s,m); return R.inCheck(n) && gainFor(n) === 0; });
  return good.length >= 1 && good.length <= 2 ? {} : null;
});
const save = (w, bl, goal) => find(w, bl, s => {
  if (!R.inCheck(s)) return;
  const king = R.kingAt(s.b,'w'), foes = [];
  s.b.forEach((p,i) => { if (R.colour(p) === 'b' && R.moves({...s, turn:'b'}).some(m => m.from === i && m.to === king)) foes.push(i); });
  if (foes.length !== 1) return;
  const all = R.moves(s), isKing = m => m.from === king, takes = m => m.to === foes[0];
  const flee = all.filter(m => isKing(m) && !takes(m)), take = all.filter(takes), block = all.filter(m => !isKing(m) && !takes(m));
  if (goal === 'move' && !(flee.length && !take.length && !block.length)) return;
  if (goal === 'take' && !(take.length && flee.length)) return;
  if (goal === 'block' && !(block.length && !take.length)) return;
  if (goal === 'any' && !(all.length >= 1 && all.length <= 3)) return;
  return {goal, checker: foes[0]};
});
const mate = (w, bl) => find(w, bl, s => {
  if (R.inCheck(s)) return;
  return R.moves(s).filter(m => R.isMate(after(s,m))).length === 1 ? {} : null;
});

const PUZZLES = {
  snack: [ snack(['R'],['n'],0), snack(['B'],['r','p'],0), snack(['R'],['n','b','p'],1), snack(['Q'],['r','n','p','p'],1),
           snack(['N'],['b','r','p','p'],0), snack(['Q','B'],['r','n','p','p'],1), snack(['R','N'],['q','b','p','p','p'],1), snack(['Q','R','N'],['r','b','n','p','p','p'],2) ],
  safe:  [ safe(['R'],['b']), safe(['B'],['r']), safe(['N'],['r','p']), safe(['Q'],['n','p']),
           safe(['R','P'],['b','p']), safe(['Q','N'],['b','p','p']), safe(['B','R','P'],['n','p','p']), safe(['Q','R','N'],['b','r','p','p']) ],
  check: [ check(['R'],[]), check(['B'],['p']), check(['Q'],['p','p']), check(['N'],['p','p']),
           check(['R','B'],['p','p','p']), check(['Q'],['r','p','p']), check(['N','B'],['r','p','p']), check(['R','N'],['q','p','p','p']) ],
  save:  [ save([],['r'],'move'), save([],['b','r'],'move'), save(['R'],['r'],'take'), save(['B'],['q'],'take'),
           save(['R'],['r','p'],'block'), save(['B','P'],['r','p'],'block'), save(['R','N'],['q','r','p'],'any'), save(['B','R','P','P'],['q','b','r','p'],'any') ],
  mate:  [ mate(['R','R'],[]), mate(['Q'],[]), mate(['R'],['p','p','p']), mate(['Q','B'],['r','p','p','p']),
           mate(['Q','N'],['r','p','p','p']), mate(['R','B'],['p','p','p']), mate(['R','N'],['r','p','p']), mate(['Q','R'],['q','r','p','p','p']) ]
};
fs.writeFileSync(__dirname + '/kit/puzzles.js', '// Written by make_puzzles.js. Do not edit by hand.\nconst PUZZLES = ' + JSON.stringify(PUZZLES, null, 1) + ';\n');
for (const k in PUZZLES) console.log(k, PUZZLES[k].length);
