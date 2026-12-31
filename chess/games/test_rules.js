// Standard "perft" tests: the number of move sequences from known positions. node chess/games/test_rules.js
const R = require('./kit/rules.js');
const perft = (s, d) => d === 0 ? 1 : R.moves(s).reduce((n, m) => n + perft(R.play(s, m), d-1), 0);
const CASES = [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', [20, 400, 8902, 197281]],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -', [48, 2039, 97862]],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - -', [14, 191, 2812, 43238]],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq -', [6, 264, 9467]],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ -', [44, 1486, 62379]],
];
let bad = 0;
for (const [f, want] of CASES){
  const got = want.map((_, i) => perft(R.fen(f), i+1));
  const ok = got.join() === want.join(); if (!ok) bad++;
  console.log(ok ? 'ok ' : 'BAD', got.join(' '));
}
process.exit(bad ? 1 : 0);
