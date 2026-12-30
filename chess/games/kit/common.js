// Shared by all the chess games: piece drawings, the board, sound and saved progress.
const face = ink => `<circle cx="43" cy="58" r="4" fill="${ink}"/><circle cx="57" cy="58" r="4" fill="${ink}"/><path d="M42 68q8 7 16 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
const BASE = 'M24 80h52v10H24z';
const SHAPES = {
  R: 'M22 14h13v10h9V14h12v10h9V14h13v24l-9 8 4 32H27l4-32-9-8z',
  B: 'M50 8a7 7 0 0 1 4 13c14 10 20 24 14 37l-8 9 7 11H33l7-11-8-9c-6-13 0-27 14-37a7 7 0 0 1 4-13z',
  Q: 'M16 24l16 18 4-28 14 26 14-26 4 28 16-18-12 54H28z',
  K: 'M45 6h10v9h9v10h-9v9c18-8 32 4 26 20L68 78H32L19 54c-6-16 8-28 26-20v-9h-9V15h9z',
  N: 'M32 78c0-20 14-24 18-34-8 6-18 12-26 8-6-4-4-10 2-14l20-18 2-12 9 9c16 6 22 26 17 61z',
  P: 'M50 14a16 16 0 0 1 9 29c5 3 8 5 8 9H59c2 12 7 18 13 26H28c6-8 11-14 13-26h-8c0-4 3-6 8-9a16 16 0 0 1 9-29z'
};
function pieceSvg(type, black){
  const fill = black ? '#39425a' : '#fff', ink = black ? '#fff' : '#23304a';
  const eyes = type === 'N' ? `<circle cx="47" cy="30" r="4.5" fill="${ink}"/>`
    : `<g transform="translate(0,${type === 'P' ? -28 : type === 'K' ? -8 : type === 'B' ? -18 : 0})">${face(ink)}</g>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SHAPES[type]}${BASE}" fill="${fill}" stroke="#23304a" stroke-width="5" stroke-linejoin="round"/>${eyes}</svg>`;
}
const NAMES = {R:'rook', B:'bishop', Q:'queen', K:'king', N:'knight', P:'pawn'};
const APPLE = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 30C30 16 10 32 16 56c5 22 20 36 34 28 14 8 29-6 34-28 6-24-14-40-34-26z" fill="#e23b3b" stroke="#7d1a1a" stroke-width="4"/><path d="M50 30q-2-14 8-20" fill="none" stroke="#5b3a1e" stroke-width="6" stroke-linecap="round"/><path d="M55 20q14-14 26-4-12 14-26 4z" fill="#3fa24a"/></svg>';
const ROCK = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 82l8-34 22-24 28 4 20 24 4 30z" fill="#7f8794" stroke="#3f4550" stroke-width="5" stroke-linejoin="round"/><path d="M40 24l6 26-20 14M68 28l-4 30 18 12" fill="none" stroke="#3f4550" stroke-width="3"/></svg>';
const PUDDLE = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 56c-4-18 20-20 30-30 14-14 30 2 32 14 20 4 18 30 2 34-10 14-30 8-40 4-14 6-28-6-24-22z" fill="#5aa9e6" stroke="#2b6ca8" stroke-width="4"/><path d="M34 46q10-10 22-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';

const $ = id => document.getElementById(id);
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const keep = (k,v) => { try { localStorage.setItem(k,v); } catch {} };
const savedLevel = (key, n) => Math.min(Math.max(parseInt(load(key),10) || 0, 0), n-1);
const squareName = i => 'abcdefgh'[i&7] + (8-(i>>3));
const isDark = i => ((i>>3)+(i&7))%2 === 1;

let soundOn = load('rookApples.sound') !== 'off', ctx;
function tone(freqs){
  if (!soundOn) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    freqs.forEach((f,i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i*.11;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.18,t); g.gain.exponentialRampToValueAtTime(.001,t+.25);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+.26);
    });
  } catch {}
}
function soundButton(){
  const b = $('sound');
  const label = () => { b.textContent = soundOn ? 'Sound on' : 'Sound off'; b.setAttribute('aria-pressed', soundOn); };
  b.onclick = () => { soundOn = !soundOn; keep('rookApples.sound', soundOn ? 'on' : 'off'); label(); };
  label();
}
function makeBoard(onTap){
  return Array.from({length:64}, (_,i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.onclick = () => onTap(i);
    $('board').appendChild(b); return b;
  });
}
function makePiece(type, black){
  const d = document.createElement('div');
  d.className = 'piece'; d.innerHTML = pieceSvg(type, black); $('board').appendChild(d); return d;
}
const place = (el, i) => { el.style.transform = `translate(${(i&7)*100}%,${(i>>3)*100}%)`; };
const wobble = el => { el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); };
