// Pawn Race: W = your pawn, p = black pawn. First to the far end wins. (No en passant yet.)
const LEVELS = [
  {say:"This is a pawn. It walks forward, one square. From its first square it may go two. Reach the far end!",
   map:["........","........","........","........","........","........","....W...","........"]},
  {say:"A pawn takes slantwise, one square forward. Take the black pawn, then march on!", still:true,
   map:["........","........","........","........","...p....","....W...","........","........"]},
  {say:"A race! You go first. Get to the far end before Black does.",
   map:["........",".p......","........","........","........","........","......W.","........"]},
  {say:"Two against one. Help each other!",
   map:["........","...p....","........","........","........","........","..W.W...","........"]},
  {say:"Three against three. Watch out: pawns cannot take straight ahead.",
   map:["........","..ppp...","........","........","........","........","..WWW...","........"]},
  {say:"Five against five.",
   map:["........",".ppppp..","........","........","........","........",".WWWWW..","........"]},
  {say:"The whole pawn army!",
   map:["........","pppppppp","........","........","........","........","WWWWWWWW","........"]}
];
// board: Map of square -> 'W' or 'p'
function pawnMoves(board, side){
  const d = side === 'W' ? -1 : 1, home = side === 'W' ? 6 : 1, out = [];
  for (const [from,who] of board){
    if (who !== side) continue;
    const r = from>>3, c = from&7, one = (r+d)*8+c;
    if (r+d < 0 || r+d > 7) continue;
    if (!board.has(one)){
      out.push([from,one]);
      if (r === home && !board.has(one+d*8)) out.push([from,one+d*8]);
    }
    for (const dc of [-1,1]){
      const to = one+dc;
      if (c+dc >= 0 && c+dc < 8 && board.has(to) && board.get(to) !== side) out.push([from,to]);
    }
  }
  return out;
}
// A gentle opponent: finishes or takes when it can, usually avoids giving a pawn away, otherwise random.
function reply(board, rnd = Math.random){
  const moves = pawnMoves(board, 'p'), pick = a => a[Math.floor(rnd()*a.length)];
  const win = moves.filter(([,to]) => to>>3 === 7); if (win.length) return win[0];
  const takes = moves.filter(([,to]) => board.has(to)); if (takes.length && rnd() < .85) return pick(takes);
  const safe = moves.filter(([from,to]) => {
    const n = new Map(board); n.delete(from); n.set(to,'p');
    return !pawnMoves(n, 'W').some(([,t]) => t === to);
  });
  return pick(safe.length && rnd() < .7 ? safe : moves);
}

function pawnGame(){
  const say = $('say');
  let level = savedLevel('pawnRace.level', LEVELS.length), board, els, sel, done, won, busy, shown, timer;
  const cells = makeBoard(tap);

  function draw(){
    const mine = done || busy ? [] : pawnMoves(board, 'W').filter(([f]) => f === sel);
    const lit = new Set(mine.map(m => m[1]));
    cells.forEach((b,i) => {
      const who = board.get(i);
      b.className = 'sq ' + (isDark(i) ? 'dark' : 'light') + (lit.has(i) ? ' can' : '') + (who === 'p' ? ' has' : '') + (i === sel && !done ? ' sel' : '');
      b.setAttribute('aria-label', squareName(i) + (who ? (who === 'W' ? ', your pawn' : ', black pawn') : '') + (lit.has(i) ? ', can move here' : ''));
    });
    for (const [i,el] of els) place(el, i);
    const count = s => [...board.values()].filter(w => w === s).length;
    $('info').textContent = `Level ${level+1} of ${LEVELS.length} · Your pawns: ${count('W')} · Black pawns: ${count('p')}`;
    $('next').hidden = !(done && won);
  }
  function start(){
    clearTimeout(timer);
    if (els) for (const el of els.values()) el.remove();
    board = new Map(); els = new Map(); done = won = busy = false;
    LEVELS[level].map.join('').split('').forEach((c,i) => {
      if (c === 'W' || c === 'p'){ board.set(i,c); els.set(i, makePiece('P', c === 'p')); }
    });
    sel = [...board].filter(([,w]) => w === 'W').map(([i]) => i)[0];
    say.textContent = LEVELS[level].say;
    $('next').textContent = level === LEVELS.length-1 ? 'Play from the start' : 'Next';
    $('show').hidden = true;
    draw();
  }
  function shift([from,to]){
    board.set(to, board.get(from)); board.delete(from);
    els.get(to)?.remove(); els.set(to, els.get(from)); els.delete(from);
  }
  function finish(text, win){
    done = true; won = win; say.textContent = text;
    if (win){ tone([523,659,784,1047]); if (level < LEVELS.length-1) keep('pawnRace.level', level+1); else keep('pawnRace.done','yes'); }
    else tone([330,262]);
  }
  function check(){
    if (!pawnMoves(board, 'W').length) finish("Nobody can get past. It is a draw! Press Start again.", false);
    else if (!pawnMoves(board, 'W').some(([f]) => f === sel)) sel = pawnMoves(board, 'W')[0][0];
  }
  function tap(i){
    if (done || busy) return;
    if (board.get(i) === 'W'){ sel = i; tone([330]); draw(); return; }
    const move = pawnMoves(board, 'W').find(([f,t]) => f === sel && t === i);
    if (!move){
      if (els.get(sel)) wobble(els.get(sel));
      say.textContent = "A pawn goes forward, and only takes slantwise. Tap a pawn, then a blue dot.";
      tone([220]); return;
    }
    const took = board.has(i);
    shift(move); sel = i; tone(took ? [660,880] : [440]);
    if (i>>3 === 0){
      els.get(i).innerHTML = pieceSvg('Q');
      finish(level === LEVELS.length-1 ? "You won! Your pawn became a queen. 🏆" : "You won! Your pawn became a queen.", true);
      draw(); return;
    }
    say.textContent = took ? "Got one!" : "Good move.";
    if (LEVELS[level].still || !pawnMoves(board, 'p').length){ check(); draw(); return; }
    busy = true; draw();
    timer = setTimeout(() => {
      const theirs = reply(board), lost = board.has(theirs[1]);
      shift(theirs); busy = false; tone(lost ? [300,240] : [370]);
      if (theirs[1]>>3 === 7) finish("Black got there first. Press Start again and try another way.", false);
      else if (![...board.values()].includes('W')) finish("Black took all your pawns. Press Start again.", false);
      else { say.textContent = lost ? "Black took one. Your go." : "Your go."; check(); }
      draw();
    }, 600);
  }
  $('next').onclick = () => { level = (level+1) % LEVELS.length; keep('pawnRace.level', level); start(); };
  $('again').onclick = start;
  soundButton(); start();
  // used by the automated check
  window.chessTest = () => ({done, won, busy, moves: done || busy ? [] : pawnMoves(board, 'W')});
}
