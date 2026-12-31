// The Jasmine Flower (Mo Li Hua) Short: old Chinese folk melody on the black keys. Piano and words only.
const JZ = ['70:1:1 70:.5:1 73:.5:2 75:.5:3 78:.5:5 78:.5:5 75:.5:3', '73:1:2 73:.5:2 75:.5:3 73:2:2', '70:1:1 70:.5:1 73:.5:2 75:.5:3 78:.5:5 78:.5:5 75:.5:3', '73:1:2 73:.5:2 75:.5:3 73:2:2',
  '73:1:2 73:1:2 73:1:2 70:.5:1 73:.5:2', '75:1:3 75:1:3 73:2:2', '70:1:3 68:.5:2 70:.5:3 73:1:5 70:.5:3 68:.5:2', '66:1:1 66:.5:1 68:.5:2 66:2:1'];
const q = 60 / 84, notes = [], board = [];
const LINES = [['Line 1', 'thumb on A sharp'], ['Line 2', 'the same again!'], ['Line 3', 'lots of the same note'], ['Line 4', 'thumb moves down to F sharp']];
let t = .4;
JZ.forEach((bar, i) => {
  if (i % 2 === 0) board.push({ t: i ? t : 0, big: LINES[i / 2][0], small: LINES[i / 2][1] });
  for (const x of bar.split(' ')) { const [m, d, f] = x.split(':').map(Number); notes.push({ m, t: +t.toFixed(3), d: +(d * q * .9).toFixed(3), h: 'R', f: String(f) }); t += d * q; }
});
export const shorts = { 'Jasmine Flower Short (6 Feb)': [
  { type: 'piano', title: 'Jasmine Flower<br>black keys only!', keys: [65, 79], dur: t + 1.2, notes, board, foot: 'Right hand · the numbers are your fingers' },
  { type: 'card', dur: 6, pals: true, html: '<h2>A song from China with just five notes</h2><p>Can you play it?</p><div class="url">melodyandbarnaby.com</div>' },
] };
