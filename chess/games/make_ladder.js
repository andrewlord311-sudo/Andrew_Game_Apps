// Finds capture-puzzle positions for the 4x4 rung. node chess/games/make_ladder.js
const M = require('./kit/mini.js'), fs = require('fs');
let seed = 4444;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
// how many different first moves still lead to a solution
const goodFirst = s => M.moves(s).filter(m => M.solve(M.play(s,m))).length;
function puzzle(pieces){
  for (let n=0; n<200000; n++){
    const b = Array(16).fill('.');
    for (const p of pieces){ let i; do i = Math.floor(rnd()*16); while (b[i] !== '.'); b[i] = p; }
    const rows = [0,4,8,12].map(i => b.slice(i,i+4).join(''));
    const s = M.make(rows, 'solo');
    if (M.solve(s) && (pieces.length < 3 || (goodFirst(s) === 1 && M.moves(s).length > 1))) return rows;
  }
  throw new Error('none for ' + pieces);
}
const list = ['RN','BQ','RBN','QNN','RRBN','QRBN','RBBNN','QRRBNN'].map(x => puzzle([...x]));
fs.writeFileSync(__dirname + '/kit/last_piece.json', JSON.stringify(list));
console.log(list.length, 'puzzles');
