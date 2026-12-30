// The second set of games. All moves come from rules.js, so nothing illegal can be played.
const R = Rules;
const pick = a => a[Math.floor(Math.random()*a.length)];
const art = p => pieceSvg(p.toUpperCase(), p === p.toLowerCase());

const PUZZLE_TEXT = {
  snack: {done:"A free snack! Nothing could take you back.", says:[
    "A free snack is a piece nobody is guarding. Take it!", "One of these is free. Which one?", "Careful: some are guarded. Take the free one.",
    "Look before you take. Which one is free?", "Your knight is hungry. Find the free snack.", "Two hunters. One safe snack.", "Think: who could take you back?", "The big feast. Only one is free!"]},
  safe: {done:"Safe and sound!", says:[
    "One of your pieces is in danger. Make it safe!", "Who is being attacked? Save it.", "Move away, or take the attacker.",
    "Your queen needs help!", "Something is in danger. You could move it or guard it.", "Look carefully. Who can Black take?", "Keep everyone safe.", "The hardest one. Who is in trouble?"]},
  check: {done:"Check! And your piece is safe.", says:[
    "Check means attacking the king. Give check, but stay safe!", "Give check with the bishop.", "Your queen can give check. Find a safe square.",
    "A knight check. Remember the L shape.", "Which piece can give a safe check?", "Check the king safely.", "Two pieces, one safe check.", "Find the safe check."]},
  save: {done:"The king is safe!", says:{
    move:"Your king is in check! Move him out of the way.", take:"Check! This time, take the piece that is attacking.",
    block:"Check! Put one of your pieces in the way.", any:"Check! Move, take or block: you choose."}},
  mate: {done:"Checkmate! The king cannot escape.", says:[
    "Checkmate means check with no way out. Find it in one move!", "Just the queen and your king's help. Checkmate!", "Your rook and king together. Checkmate in one.",
    "Find the checkmate.", "Which piece can finish the game?", "Look at every check.", "Checkmate in one.", "The last one. Checkmate!"]}
};
const SPECIAL = [
  ['4k3/8/8/8/8/8/5PPP/4K2R w K -', 'castle', "Castling! Tap your king, then hop him two squares towards the rook."],
  ['4k3/8/8/8/8/8/PPP5/R3K3 w Q -', 'castle', "You can castle the long way too."],
  ['4k3/8/8/3pP3/8/8/8/4K3 w - d6', 'ep', "That pawn just jumped two squares past yours. Take it as if it moved one! It is called en passant."],
  ['4k3/8/8/1Pp5/8/8/8/4K3 w - c6', 'ep', "Black's pawn has just jumped two. Take it en passant."],
  ['7k/2P5/8/8/8/8/8/4K3 w - -', 'promo', "A pawn that reaches the end becomes a queen. Go!"],
  ['2k2r2/8/8/8/8/8/PPP3PP/R3K2R w KQ -', 'castle', "A king cannot castle through danger. Which side can you castle?"],
  ['3rk3/8/8/8/8/8/P4PPP/R3K2R w KQ -', 'castle', "Now which side is safe for castling?"],
  ['4k3/8/8/4pP2/8/8/8/4K3 w - e6', 'ep', "One more: take the pawn en passant."]
];
const MATES = {
  rooks: [['4k3/1R6/8/8/8/8/8/R3K3 w - -', "Two rooks make a ladder. One guards a row, the other gives check. Checkmate!"],
          ['8/4k3/R7/1R6/8/8/8/6K1 w - -', "Climb the ladder: checkmate in two moves."],
          ['8/8/8/4k3/8/8/R7/1R4K1 w - -', "Drive the king to the edge, one row at a time."],
          ['8/8/4k3/8/8/8/8/R3K2R w - -', "All on your own now. Keep your rooks away from the king!"]],
  queen: [['7k/8/5K2/8/8/8/6Q1/8 w - -', "The queen and king are a team. Checkmate in one!"],
          ['7k/8/4K3/8/8/8/Q7/8 w - -', "Bring your king closer, then checkmate."],
          ['8/8/4k3/8/8/8/3Q4/4K3 w - -', "Push the king to the edge. Leave him a square, or it is only a draw!"],
          ['8/8/8/4k3/8/8/8/3QK3 w - -', "The whole job: queen and king against king."]]
};
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const LEVEL_NAMES = ['Gentle', 'Careful', 'Clever'];

// ---- the computer's moves ----
const material = (s, side) => s.b.reduce((n,p) => !p || p.toLowerCase() === 'k' ? n : n + (R.colour(p) === side ? 1 : -1)*R.VALUE[p.toLowerCase()], 0);
const centre = i => 3.5 - Math.max(Math.abs((i>>3) - 3.5), Math.abs((i&7) - 3.5));
// A lone king runs for the open middle (and takes anything left unguarded).
function loneKing(s){
  const score = m => (s.b[m.to] ? 100 : 0) + centre(m.to)*3 + R.moves({...R.play(s,m), turn:s.turn}).length + Math.random();
  return R.moves(s).map(m => [score(m), m]).sort((a,b) => b[0]-a[0])[0][1];
}
function opponent(s, strength){
  const all = R.moves(s), side = s.turn;
  const mates = all.filter(m => R.isMate(R.play(s,m)));
  if (mates.length && (strength || Math.random() < .3)) return pick(mates);
  if (!strength){
    const takes = all.filter(m => s.b[m.to]);
    return takes.length && Math.random() < .5 ? pick(takes) : pick(all);
  }
  const score = m => {
    const n = R.play(s,m), p = s.b[m.from].toLowerCase();
    const nice = (m.castle ? .6 : 0) + (p === 'n' || p === 'b' || p === 'p' ? .04*(centre(m.to) - centre(m.from)) : 0)
      + (R.inCheck(n) ? .1 : 0) + Math.random()*(strength === 1 ? .8 : .15);
    if (R.isMate(n)) return 1000;
    if (R.result(n) === 'stalemate') return material(s, side) > 0 ? -50 : 0;
    if (strength === 1) return material(n, side) - R.freeGain(n) + nice;
    let worst = Infinity;
    for (const reply of R.moves(n)){
      const n2 = R.play(n, reply);
      const v = R.isMate(n2) ? -1000 : material(n2, side) + .8*R.freeGain(n2);
      if (v < worst) worst = v;
    }
    return worst + nice;
  };
  return all.map(m => [score(m), m]).sort((a,b) => b[0]-a[0])[0][1];
}

// ---- the board ----
function playGame(kind){
  const say = $('say'), key = 'chess.' + kind;
  const full = kind === 'full', endgame = kind === 'rooks' || kind === 'queen', find = kind === 'find';
  const count = find ? 8 : full ? 3 : endgame ? MATES[kind].length : kind === 'special' ? SPECIAL.length : PUZZLES[kind].length;
  let level = savedLevel(key+'.level', count), s, sel, done, won, busy, hint, timer, last, history, moveNo;
  let target, asked, got;                       // only for Find the Square
  const cells = makeBoard(tap);

  function draw(){
    const dests = new Set(!done && !busy && sel >= 0 ? R.moves(s).filter(m => m.from === sel).map(m => m.to) : []);
    const check = !find && R.inCheck(s) ? R.kingAt(s.b, s.turn) : -1;
    cells.forEach((b,i) => {
      const p = s.b[i];
      b.className = 'sq ' + (isDark(i) ? 'dark' : 'light') + (dests.has(i) ? ' can' : '') + (p && dests.has(i) ? ' has' : '')
        + (i === sel ? ' sel' : '') + (hint?.includes(i) ? ' hint' : '') + (last?.includes(i) ? ' last' : '') + (i === check ? ' watched' : '');
      const label = !find || level < 6 ? ((i&7) === 0 ? `<i class="row">${8-(i>>3)}</i>` : '') + (i >= 56 ? `<i class="col">${'abcdefgh'[i&7]}</i>` : '') : '';
      b.innerHTML = (p ? art(p) : '') + label + (find && asked?.star === i ? '<b class="star">★</b>' : '');
      b.setAttribute('aria-label', R.name(i) + (p ? `, ${R.colour(p) === 'w' ? 'white' : 'black'} ${NAMES[p.toUpperCase()]}` : '') + (dests.has(i) ? ', can move here' : ''));
    });
    $('info').textContent = full ? `${LEVEL_NAMES[level]} opponent · You are White`
      : `Level ${level+1} of ${count}` + (endgame ? ` · Moves: ${moveNo}` : find ? ` · Found: ${got} of 4` : '');
    $('next').hidden = !(done && (won || full));
    $('show').hidden = done || endgame;
    $('show').textContent = full ? 'Undo' : 'Show me';
  }

  function start(fresh){
    clearTimeout(timer);
    sel = -1; done = won = busy = false; hint = last = null; history = []; moveNo = 0;
    $('next').textContent = level === count-1 ? 'Play from the start' : full ? 'Next opponent' : 'Next';
    if (find){ s = R.fen('8/8/8/8/8/8/8/8 w - -'); got = 0; ask(); }
    else if (full){
      let saved; try { saved = !fresh && JSON.parse(load('chess.game')); } catch {}
      if (saved && saved.level === level){ s = R.fen(saved.now); history = saved.history; }
      else s = R.fen(START);
      say.textContent = history.length ? "Your game is still here. Your go." : "A whole game! Start with a middle pawn.";
    }
    else if (endgame){ s = R.fen(MATES[kind][level][0]); say.textContent = MATES[kind][level][1]; }
    else if (kind === 'special'){ s = R.fen(SPECIAL[level][0]); say.textContent = SPECIAL[level][2]; }
    else {
      const z = PUZZLES[kind][level]; s = R.fen(z.fen);
      say.textContent = kind === 'save' ? PUZZLE_TEXT.save.says[z.goal] : PUZZLE_TEXT[kind].says[level];
    }
    draw();
  }

  // ---- Find the Square ----
  function ask(){
    const squares = Array.from({length:64}, (_,i) => i), was = target;
    const row = 1+Math.floor(Math.random()*8), col = pick([...'abcdefgh']), star = pick(squares);
    const q = [
      () => { const dark = got % 2 === 0; return [`Tap a ${dark ? 'dark' : 'light'} square.`, i => isDark(i) === dark]; },
      () => [`Rows go across. Tap a square in row ${row}.`, i => 8-(i>>3) === row],
      () => [`Columns go up and down. Tap a square in column ${col}.`, i => 'abcdefgh'[i&7] === col],
      () => ["A diagonal goes corner to corner. Tap a square on a diagonal with the star.", i => i !== star && Math.abs((i>>3)-(star>>3)) === Math.abs((i&7)-(star&7)), star],
    ];
    if (level < 4){ const [text, ok, st] = q[level](); asked = {text, ok, star:st}; }
    else {
      do target = pick(level === 4 ? [0,7,56,63,27,28,35,36] : squares); while (target === was);
      asked = {text:`Find the square ${R.name(target)}.`, ok:i => i === target};
    }
    say.textContent = asked.text;
  }
  function tapFind(i){
    if (!asked.ok(i)){ say.textContent = "Not that one. " + asked.text; wobble(cells[i]); tone([220]); return; }
    got++; tone([660,880]); last = [i]; hint = null;
    if (got === 4) return finish(level === count-1 ? "You know the whole board! 🏆" : "All four found!", true);
    ask(); draw();
  }

  // ---- moving ----
  function finish(text, ok){
    done = true; won = ok; sel = -1; say.textContent = text;
    if (ok){ tone([523,659,784,1047]); if (!full) keep(key+'.level', Math.min(level+1, count-1)); }
    else tone([330,262]);
    draw();
  }
  const myGoal = (m, n) => {
    if (kind === 'snack') return s.b[m.to] && !R.moves(n).some(x => x.to === m.to);
    if (kind === 'safe') return R.freeGain(n) === 0;
    if (kind === 'check') return R.inCheck(n) && R.freeGain(n) === 0;
    if (kind === 'mate') return R.isMate(n);
    if (kind === 'special') return {castle:m.castle, ep:m.ep, promo:m.promo}[SPECIAL[level][1]];
    const z = PUZZLES.save[level], king = s.b[m.from] === 'K', takes = m.to === z.checker;
    return z.goal === 'any' || (z.goal === 'move' ? king && !takes : z.goal === 'take' ? takes : !king && !takes);
  };
  const MISS = {snack:"Look again: that one is guarded, or it is not a capture.", safe:"Something can still be taken. Try again!",
    check:"It has to attack the king, and be safe.", save:"That saves him, but try it the way the words say.",
    mate:"The king can still get out. Try again!", special:"Not that move. Read it again, or press Show me."};

  function tap(i){
    if (done || busy) return;
    if (find) return tapFind(i);
    if (R.colour(s.b[i]) === 'w'){ sel = i; hint = null; tone([330]); draw(); return; }
    if (sel < 0){ say.textContent = "Tap one of your white pieces first."; return; }
    const m = R.moves(s).find(x => x.from === sel && x.to === i && (!x.promo || x.promo === 'q'));
    if (!m){
      wobble(cells[sel]); tone([220]);
      say.textContent = R.inCheck(s) ? "Your king is in check. You must save him." : "That piece cannot go there. Tap it to see its dots.";
      return;
    }
    const before = s, n = R.play(s, m), took = !!s.b[m.to] || m.ep;
    hint = null; sel = -1; last = [m.from, m.to];
    if (!full && !endgame){
      const good = myGoal(m, n);
      s = n; tone(took ? [660,880] : [440]);
      if (good) return finish(PUZZLE_TEXT[kind]?.done || "That's it!", true);
      // Show what Black would do, then put the pieces back.
      s = n; busy = true; say.textContent = MISS[kind]; draw();
      timer = setTimeout(() => {
        const takes = R.moves(n).filter(x => n.b[x.to]).sort((a,b) => R.VALUE[n.b[b.to].toLowerCase()] - R.VALUE[n.b[a.to].toLowerCase()]);
        if (takes.length && kind !== 'mate'){ s = R.play(n, takes[0]); last = [takes[0].from, takes[0].to]; tone([300,240]); draw(); }
        timer = setTimeout(() => { s = before; busy = false; last = null; draw(); }, 1100);
      }, 700);
      return;
    }
    history.push(R.toFen(s)); s = n; moveNo++; tone(took ? [660,880] : [440]);
    if (ended()) return;
    busy = true; say.textContent = full ? "Black is thinking…" : "Black's go…"; draw();
    timer = setTimeout(() => {
      const reply = endgame ? loneKing(s) : opponent(s, level), lost = !!s.b[reply.to] || reply.ep;
      history.push(R.toFen(s)); s = R.play(s, reply); busy = false; last = [reply.from, reply.to];
      tone(lost ? [300,240] : [370]);
      if (ended()) return;
      say.textContent = R.inCheck(s) ? "Check! Save your king." : lost ? "Black took one. Your go." : tip();
      if (full) keep('chess.game', JSON.stringify({level, now:R.toFen(s), history}));
      draw();
    }, 500);
  }
  function tip(){
    if (!full) return "Your go.";
    const n = history.length/2;
    return n === 1 ? "Your go. Bring out a knight or a bishop." : n === 3 ? "Your go. Can you castle to keep your king safe?"
      : R.freeGain({...s, turn:'b', ep:-1}) > 0 ? "Your go. Careful: is something of yours in danger?" : "Your go.";
  }
  function ended(){
    const how = R.result(s, history.map(R.fen));
    if (!how) return false;
    if (full) keep('chess.game', '');
    const mine = s.turn === 'b';
    if (how === 'mate') finish(mine ? "Checkmate! You win! 🏆" : "Checkmate. Black wins this one. Have another go!", mine);
    else finish(how === 'stalemate' ? "Stalemate: no moves, but no check. That is a draw." : "It is a draw.", false);
    if (endgame && !won) say.textContent += " Press Start again.";
    return true;
  }
  // The answer to a puzzle, for Show me and for the automated check.
  function answer(){
    if (find) return [cells.findIndex((_,i) => asked.ok(i))];
    const m = R.moves(s).find(x => { const n = R.play(s,x); return (!x.promo || x.promo === 'q') && myGoal(x, n); });
    return m ? [m.from, m.to] : null;
  }
  $('show').onclick = () => {
    if (!full){ hint = answer(); draw(); return; }
    if (busy || history.length < 2) return;
    history.pop(); s = R.fen(history.pop()); sel = -1; last = null;
    keep('chess.game', JSON.stringify({level, now:R.toFen(s), history}));
    say.textContent = "Taken back. Your go."; draw();
  };
  $('next').onclick = () => { level = (level+1) % count; keep(key+'.level', level); start(true); };
  $('again').onclick = () => start(true);
  soundButton(); start(false);
  window.chessTest = () => ({done, won, busy, answer: full || endgame || done || busy ? null : answer(),
    moves: full || endgame ? (done || busy ? [] : R.moves(s).map(m => [m.from, m.to])) : []});
}
