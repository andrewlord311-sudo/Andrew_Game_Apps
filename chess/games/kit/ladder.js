// The small-board ladder: one screen for every rung. A rung is passed after winning two different levels.
const M = Mini;
const NEEDED = 2;
const rungWins = id => (load('ladder.' + id) || '').split(',').filter(Boolean);

function ladderGame(game){
  const {id, mode, levels} = game, say = $('say'), board = $('board');
  let level = savedLevel('ladder.' + id + '.level', levels.length), s, sel, done, won, busy, hint, last, history, past, timer;
  let cells = [];
  soundButton();

  function build(){
    board.innerHTML = '';
    board.style.setProperty('--cols', s.w); board.style.setProperty('--rows', s.h);
    cells = s.b.map((_,i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.onclick = () => tap(i); board.appendChild(b); return b;
    });
  }
  function draw(){
    const dests = new Set(!done && !busy && sel >= 0 ? M.moves(s).filter(m => m.from === sel).map(m => m.to) : []);
    const check = mode === 'king' && M.inCheck(s) ? s.b.indexOf(s.turn === 'w' ? 'K' : 'k') : -1;
    cells.forEach((b,i) => {
      const p = s.b[i], r = Math.floor(i/s.w), c = i % s.w;
      b.className = 'sq ' + ((r + c + s.h) % 2 ? 'light' : 'dark') + (dests.has(i) ? ' can' : '') + (p && dests.has(i) ? ' has' : '')
        + (i === sel ? ' sel' : '') + (hint?.includes(i) ? ' hint' : '') + (last?.includes(i) ? ' last' : '') + (i === check ? ' watched' : '');
      b.innerHTML = p ? pieceSvg(p.toUpperCase(), p === p.toLowerCase()) : '';
      b.setAttribute('aria-label', 'abcdefgh'[c] + (s.h-r) + (p ? `, ${M.colour(p) === 'w' ? 'white' : 'black'} ${NAMES[p.toUpperCase()]}` : '') + (dests.has(i) ? ', can move here' : ''));
    });
    const n = rungWins(id).length;
    $('info').textContent = `Level ${level+1} of ${levels.length} · ` + (n >= NEEDED ? '⭐ Rung passed' : `Wins towards the next rung: ${n} of ${NEEDED}`);
    $('next').hidden = !(done && won);
    $('show').textContent = mode === 'solo' ? 'Show me' : 'Undo';
    $('show').hidden = done && mode === 'solo';
  }
  function finish(how){
    done = true; busy = false; sel = -1; won = how === 'w';
    if (won){
      const w = rungWins(id); if (!w.includes(String(level))) w.push(String(level));
      keep('ladder.' + id, w.join(','));
      say.textContent = w.length >= NEEDED ? "You win! ⭐ The next rung is open." : "You win!";
      tone([523,659,784,1047]);
    } else {
      say.textContent = how === 'draw' ? "A draw. Nobody wins this time. Try again!"
        : mode === 'solo' ? "No more captures. Press Start again, and take a different piece first." : "Black wins this one. Have another go!";
      tone([330,262]);
    }
    draw();
  }
  // Ends the game if it is over; returns true when there is nothing more for this turn to do.
  function ended(){
    const how = M.result(s, past);
    if (how === 'pass'){ s = {...s, turn:'w'}; busy = false; say.textContent = "Black is stuck. Go again!"; draw(); return true; }
    if (how){ finish(how); return true; }
    return false;
  }
  function computer(){
    busy = true; draw();
    timer = setTimeout(() => {
      const L = levels[level], m = M.choose(s, L.depth, L.slip), took = !!s.b[m.to];
      history.push(s); past.push(s); s = M.play(s, m); last = [m.from, m.to]; busy = false;
      tone(took ? [300,240] : [370]);
      if (ended()) return;
      say.textContent = M.inCheck(s) && mode === 'king' ? "Check! Save your king." : took ? "Black took one. Your go." : "Your go.";
      draw();
    }, 550);
  }
  function start(){
    clearTimeout(timer);
    const L = levels[level];
    s = M.make(L.rows, mode, L.first || 'w');
    sel = -1; done = won = busy = false; hint = last = null; history = []; past = [];
    $('next').textContent = level === levels.length-1 ? 'Back to the map' : 'Next level';
    say.textContent = L.say;
    build();
    if (s.turn === 'b') computer(); else draw();
  }
  function tap(i){
    if (done || busy) return;
    const list = M.moves(s), m = list.find(x => x.from === sel && x.to === i);
    if (!m){
      if (M.colour(s.b[i]) === 'w'){ sel = i; hint = null; tone([330]); }
      else { if (sel >= 0) wobble(cells[sel]); say.textContent = mode === 'solo' ? "Every move must take a piece." : "Tap one of your pieces, then a blue dot."; tone([220]); }
      draw(); return;
    }
    const took = !!s.b[i];
    history.push(s); past.push(s); s = M.play(s, m); sel = mode === 'solo' ? i : -1; hint = null; last = [m.from, m.to];
    tone(took ? [660,880] : [440]);
    if (ended()) return;
    if (mode === 'solo'){ say.textContent = "Yum! Keep taking until one is left."; draw(); }
    else computer();
  }
  $('show').onclick = () => {
    if (busy) return;
    if (mode === 'solo'){
      const path = M.solve(s);
      hint = path ? [path[0].from, path[0].to] : null;
      if (!path) say.textContent = "You cannot finish from here. Press Start again.";
      draw(); return;
    }
    // Back to the last position where it was the child's go.
    let i = history.length - 1;
    while (i >= 0 && history[i].turn !== 'w') i--;
    if (i < 0) return;
    s = history[i]; history.length = i; past.length = i; sel = -1; last = null; done = won = false;
    say.textContent = "Taken back. Your go."; draw();
  };
  $('next').onclick = () => {
    if (level === levels.length-1){ location.href = '../../ladder/index.html'; return; }
    level++; keep('ladder.' + id + '.level', level); start();
  };
  $('again').onclick = start;
  start();
  window.chessTest = () => ({done, won, busy, level,
    moves: done || busy ? [] : M.moves(s).map(m => [m.from, m.to]),
    best: done || busy ? null : pair(mode === 'solo' ? M.solve(s)?.[0] : M.choose(s, mode === 'race' && s.w < 5 ? 30 : 3))});
  const pair = m => m ? [m.from, m.to] : null;
}

function ladderMap(rungs){
  const open = load('ladder.open') === 'yes';
  let ready = true;                       // the first rung is always open
  $('rungs').innerHTML = rungs.map((r,i) => {
    const passed = rungWins(r.id).length >= NEEDED, unlocked = open || ready;
    ready = passed;
    const inner = `<span class="art">${pieceSvg(r.piece)}</span><span><b>${r.size} · ${r.title}</b><br>${r.about}</span><span class="mark">${passed ? '⭐' : unlocked ? '▶' : '🔒'}</span>`;
    return unlocked ? `<a class="rung" href="${r.href}">${inner}</a>` : `<div class="rung locked" aria-disabled="true">${inner}</div>`;
  }).join('');
  const b = $('unlock');
  b.textContent = open ? 'Grown-ups: lock the rungs again' : 'Grown-ups: open every rung';
  b.onclick = () => { keep('ladder.open', open ? 'no' : 'yes'); ladderMap(rungs); };
}
