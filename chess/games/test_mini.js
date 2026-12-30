// Checks the small-board engine against the full one, and solves the smallest games. node chess/games/test_mini.js
const M = require('./kit/mini.js'), R = require('./kit/rules.js');
let seed = 7, bad = 0, compared = 0;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const key = list => list.map(m => m.from*100 + m.to).sort((a,b) => a-b).join();
for (let n=0; n<4000; n++){
  const b = Array(64).fill('');
  for (const p of ['K','k','Q','R','B','N','P','P','q','r','b','n','p','p']){
    let i; do i = Math.floor(rnd()*64); while (b[i] || (p.toLowerCase() === 'p' && (i < 8 || i > 55)));
    b[i] = p;
  }
  const s = {b, turn: rnd() < .5 ? 'w' : 'b', castle:'', ep:-1, half:0};
  if (R.inCheck(s, R.other(s.turn))) continue;
  const full = R.moves(s).filter(m => !m.double && (!m.promo || m.promo === 'q'));
  const mini = M.moves({w:8, h:8, mode:'king', turn:s.turn, b, quiet:0, ply:0});
  compared++; if (key(full) !== key(mini)) bad++;
}
console.log(compared, 'positions compared with the full engine,', bad, 'differ');
const solved = rows => M.search(M.make(rows, 'race'), 60, -Infinity, Infinity) > 0 ? 'first player wins' : 'second player wins';
const hex = solved(['ppp','...','PPP']);
console.log('3x3 Hexapawn:', hex);
console.log('4x4 four pawns each:', solved(['pppp','....','....','PPPP']));
process.exit(bad || hex !== 'second player wins' ? 1 : 0);
