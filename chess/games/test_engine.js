// Does each level beat the one below? node chess/games/test_engine.js [games per pair]
const R = require('./kit/rules.js'), E = require('./kit/engine.js');
let seed = 2027;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const N = +process.argv[2] || 10;
const material = s => s.b.reduce((n,p) => !p || p.toLowerCase() === 'k' ? n : n + (p === p.toUpperCase() ? 1 : -1)*R.VALUE[p.toLowerCase()], 0);
const slowest = E.LEVELS.map(() => 0);
function game(white, black){
  let s = R.fen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -'), seen = [];
  for (let ply=0; ply<200; ply++){
    const end = R.result(s, seen);
    if (end) return end === 'mate' ? (s.turn === 'w' ? 0 : 1) : .5;
    const level = s.turn === 'w' ? white : black;
    let m;
    if (level < 0){ const all = R.moves(s); m = all[Math.floor(rnd()*all.length)]; }
    else { const t = Date.now(); m = E.choose(s, level, seen, rnd); slowest[level] = Math.max(slowest[level], Date.now()-t); }
    seen.push(s); s = R.play(s, m);
  }
  const d = material(s);               // unfinished after 100 moves each: judge by material
  return d > 2 ? 1 : d < -2 ? 0 : .5;
}
const pairs = process.argv[3] ? [process.argv[3].split(',').map(Number)] : [[0,-1],[1,0],[2,1],[3,2],[4,3],[5,4]];
for (const [hi, lo] of pairs){
  let points = 0;
  for (let i=0; i<N; i++) points += i % 2 ? 1 - game(lo, hi) : game(hi, lo);
  console.log(`level ${hi+1} against ${lo < 0 ? 'random moves' : 'level ' + (lo+1)}: ${points} of ${N}; slowest move so far ${slowest[hi]} ms`);
}
