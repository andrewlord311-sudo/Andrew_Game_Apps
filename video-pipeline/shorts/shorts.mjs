// What happens in each Short. Words follow Muse's scripts in channel/shorts/, with the filmed hands replaced by the animated piano.
const shots = '/video-pipeline/shorts/shots';
const M = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 69 };
export async function capture(b, BASE) {
  const fs = await import('fs'); const dir = new URL('./shots/', import.meta.url).pathname; fs.mkdirSync(dir, { recursive: true });
  const p = await b.newPage({ viewport: { width: 480, height: 700 }, deviceScaleFactor: 2 });
  await p.goto(BASE + '/?nocount=1&all', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  if (await p.isVisible('#more')) await p.click('#more');
  await p.addStyleTag({ content: '.nav,header{position:static!important}' }); await p.waitForTimeout(500);
  const medals = await p.$$eval('.medal', els => els.map(e => { const r = e.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height, x: r.left + r.width / 2 }; }));
  const top = Math.max(0, medals[0].y - 700);
  await p.screenshot({ path: dir + 'home.png', fullPage: true, clip: { x: 0, y: top, width: 480, height: medals[2].y - top + 900 } });
  await p.goto(BASE + '/music/tests/nugget-check-three/?nocount=1', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.screenshot({ path: dir + 'check3.png', fullPage: true });
  await p.close();
  medals.forEach(m => { m.y -= top; });
  build(medals);
}
export const shorts = {};
const piano = (title, keys, dur, notes, extra = {}) => ({ type: 'piano', title, keys, dur, notes, ...extra });
const card = (dur, html, extra = {}) => ({ type: 'card', dur, html, ...extra });
const endCard = (h2, p, url, sound) => card(6, `<h2>${h2}</h2><p>${p}</p><div class="url">${url}</div>`, { pals: true, sound });
const reprise = list => list.map((m, i) => ({ m, t: .2 + i * .45, d: 1.2, v: .35 }));

/* Jingle Bells: bars 1-8, the same notes as the Step 2 sheet */
const RH = [[[64,1,'Jin'],[64,1,'gle'],[64,2,'bells,']],[[64,1,'jin'],[64,1,'gle'],[64,2,'bells,']],[[64,1,'jin'],[67,1,'gle'],[60,1,'all'],[62,1,'the']],[[64,4,'way!']],
  [[65,1,'Oh,'],[65,1,'what'],[65,1,'fun'],[65,1,'it']],[[65,1,'is'],[64,1,'to'],[64,1,'ride'],[64,.5,'in'],[64,.5,'a']],[[64,1,'one'],[62,1,'horse'],[62,1,'o-'],[64,1,'pen']],[[62,2,'sleigh,'],[67,2,'hey!']]];
const LH = [48,48,48,48,55,48,55,55];
const WORDS = ['Jingle bells,','jingle bells,','jingle all the','way!','Oh, what fun it','is to ride in a','one-horse open','sleigh, hey!'];
function jingle(bpm, hands, bars, lead = .15) {
  const q = 60 / bpm, notes = [], board = [];
  for (let b = 0; b < bars; b++) {
    const t0 = lead + b * 4 * q; let t = t0;
    board.push({ t: b ? t0 : 0, big: WORDS[b], small: `Bar ${b + 1}` + (hands !== 'R' ? ` · left hand: ${LH[b] === 48 ? 'low C' : 'G'}` : '') });
    if (hands !== 'R') notes.push({ m: LH[b], t: t0, d: 4 * q * .92, h: 'L', f: LH[b] === 48 ? '5' : '1' });
    if (hands !== 'L') for (const [m, beats] of RH[b]) { notes.push({ m, t, d: beats * q * .88, h: 'R' }); t += beats * q; }
  }
  return { notes, board, dur: lead + bars * 4 * q + .5 };
}
const JK = [48, 67];
const jp = (title, j, extra = {}) => piano(title, JK, extra.dur || j.dur, j.notes, { board: j.board, ...extra });
const sheet = (dur, title, subs) => ({ type: 'shot', dur, title, subs, src: '/print/previews/jingle-bells-two-hands.png', from: 0, to: 0 });

/* Twinkle: all left hand, right thumb for A */
const TW = ['CCGGAAG','FFEEDDC','GGFFEED','GGFFEED','CCGGAAG','FFEEDDC'];
const TWW = ['Twinkle twinkle little star,','How I wonder what you are,','Up above the world so high,','Like a diamond in the sky,','Twinkle twinkle little star,','How I wonder what you are!'];
const FING = { C: '5', D: '4', E: '3', F: '2', G: '1', A: 'RH' };
const tn = (k, t, d) => ({ m: M[k], t, d, f: FING[k], h: k === 'A' ? 'R' : 'L' });
function twinkle(lines, bpm = 110, lead = .15) {
  const q = 60 / bpm, notes = [], board = []; let t = lead;
  for (let l = 0; l < lines; l++) { board.push({ t: l ? t : 0, big: TWW[l].replace(/^(Twinkle twinkle|How I wonder|Up above the|Like a diamond) /, '$1<br>'), small: 'Numbers = fingers' });
    [...TW[l]].forEach((k, i) => { const beats = i === 6 ? 2 : 1; notes.push(tn(k, t, beats * q * .85)); t += beats * q; }); }
  return { notes, board, dur: t + .6 };
}
const TK = [60, 72];

function build(medals) {
  let j = jingle(100, 'B', 2);
  const full = jingle(100, 'B', 8);
  shorts['1 Jingle Bells both hands - advert'] = [
    jp('Jingle Bells,<br>now with BOTH hands', j, { dur: 5.3 }),
    sheet(5, 'Step 2: the same tune as Step 1'),
    piano('The left hand: just<br>one low note a bar', JK, 8, [{ m: 48, t: .5, d: 2.6, h: 'L', f: '5' }, { m: 55, t: 3.8, d: 2.6, h: 'L', f: '1' }],
      { board: [{ t: 0, big: 'Low C …', small: 'little finger' }, { t: 3.6, big: '… or G', small: 'thumb' }], subs: [{ t: 5.8, text: "That's the whole of Step 2" }] }),
    jp('Both hands', full, { subs: [{ t: 0, text: 'Gold = right hand · Teal = left hand' }] }),
    endCard('Jingle Bells<br>Step 2, both hands', 'Free printable', 'melodyandbarnaby.com/print', reprise([64, 64, 64])),
  ];
  const r = jingle(100, 'R', 4), l = jingle(100, 'L', 4), s = jingle(70, 'B', 8);
  shorts['2 Jingle Bells both hands - how to play'] = [
    jp('How to play it<br>with both hands', jingle(100, 'B', 1), { dur: 2.9 }),
    jp('1. Right hand alone', r, { subs: [{ t: 0, text: 'Thumb on Middle C, as on the sheet' }] }),
    jp('2. Left hand alone', l, { subs: [{ t: 0, text: 'Little finger on low C: one note a bar' }] }),
    jp('3. Both together,<br>slowly', s, { subs: [{ t: 0, text: 'The left hand waits for the bar' }] }),
    endCard('Have a go!', 'Print Step 2 free', 'melodyandbarnaby.com/print', reprise([60, 64, 67])),
  ];
  const step = [{ m: 60, t: .4, d: .8 }, { m: 62, t: 1.3, d: .8 }], skip = [{ m: 60, t: 3.6, d: .8 }, { m: 64, t: 4.5, d: .8 }];
  shorts['3 Nugget Check Three'] = [
    piano('Finished Nuggets<br>11 to 15?', [60, 72], 3.2, [{ m: 60, t: .1, d: .4 }, { m: 62, t: .55, d: .4 }, { m: 64, t: 1, d: .4 }, { m: 67, t: 1.55, d: 1.2 }], { board: [{ t: 0, big: 'Take the check! ⭐' }] }),
    { type: 'shot', dur: 7.5, title: 'Ten questions', subs: [{ t: 3, text: 'No timer, and no fail' }, { t: 5.4, text: '7 or more wins a certificate' }], src: shots + '/check3.png', from: 0, to: 440, hold: 1.6, rest: 2.5 },
    piano('Can you find<br>Middle C?', [60, 72], 5, [{ m: 60, t: 2, d: 1.6 }], { board: [{ t: 0, big: 'Where is it?' }, { t: 2, big: 'Here it is!', small: 'just left of the two black keys' }] }),
    piano('Step or skip?', [60, 72], 7.5, [...step, ...skip], { board: [{ t: 0, big: 'C to D: a step', small: 'the very next note' }, { t: 3.4, big: 'C to E: a skip', small: 'one note jumped over' }] }),
    piano('The spaces<br>spell FACE', [60, 77], 7, [{ m: 65, t: .5, d: 1, f: 'F' }, { m: 69, t: 1.7, d: 1, f: 'A' }, { m: 72, t: 2.9, d: 1, f: 'C' }, { m: 76, t: 4.1, d: 2, f: 'E' }], { board: [{ t: 0, big: 'F · A · C · E', small: 'the treble clef spaces, going up' }] }),
    endCard('Nugget Check Three', 'After Nuggets 11 to 15<br>Free · no timer · no fail', 'melodyandbarnaby.com/music/tests', reprise([60, 64, 67, 72])),
  ];
  const fy = i => Math.max(0, medals[i].y + medals[i].h / 2 - 350);
  const tune = [60, 64, 67, 72, 67, 64].map((m, i) => ({ m, t: i * .5, d: .5, v: .3 }));
  const loop = n => Array.from({ length: n }, (_, k) => tune.map(x => ({ ...x, t: x.t + k * 3 }))).flat();
  const shot = (dur, title, from, to, extra = {}) => ({ type: 'shot', dur, title, src: shots + '/home.png', from, to, ...extra });
  shorts['4 Gold medals on the homepage'] = [
    shot(4, 'Spot the<br>gold medals!', 0, fy(0), { sound: loop(1), rest: .8 }),
    card(5, `<h2>After every<br>5 Nuggets:<br>a medal to win</h2><div class="medals"><div>1</div><div>2</div><div>3</div></div>`, { sound: loop(2).slice(0, 10) }),
    shot(5, 'Medal 2: after Nuggets 6 to 10', fy(0), fy(1), { sound: loop(2).slice(0, 10), hold: .3, rest: 1.6 }),
    shot(5, 'Medal 3: after Nuggets 11 to 15', fy(1), fy(2), { sound: loop(2).slice(0, 10), hold: .3, rest: 1.6 }),
    shot(3.5, 'Tap it!', fy(2), fy(2), { tap: { t: .6, x: medals[2].x, y: medals[2].y + 112 }, sound: [{ m: 72, t: .7, d: 1, v: .7 }, { m: 76, t: .95, d: 1.4, v: .7 }] }),
    { type: 'shot', dur: 9, title: 'Ten questions', subs: [{ t: 2.8, text: 'No timer, and no fail' }, { t: 5.6, text: '7 or more: print your certificate' }], src: shots + '/check3.png', from: 0, to: 440, hold: 1.6, rest: 2.5, sound: loop(3) },
    endCard('Win your<br>gold medal check', 'A check after every 5 Nuggets<br>Free · no sign-up', 'melodyandbarnaby.com', reprise([60, 64, 67, 72])),
  ];
  const opening = twinkle(2), whole = twinkle(6);
  shorts['5 Twinkle Twinkle'] = [
    piano('Twinkle Twinkle:<br>left hand + one thumb', TK, 5, opening.notes.filter(n => n.t < 4.5), { board: opening.board }),
    { type: 'shot', dur: 4.5, title: 'Print the sheet:<br>every finger is marked', src: '/print/previews/twinkle-twinkle.png', from: 0, to: 0 },
    piano('Five fingers on C to G', TK, 7.6, ['C','D','E','F','G'].map((k, i) => tn(k, .5 + i * 1.3, 1.1)), { board: [{ t: 0, big: '5 · 4 · 3 · 2 · 1', small: 'left hand: little finger on Middle C, thumb on G' }] }),
    piano('Right thumb for A', TK, 4.6, [tn('A', .6, 1.3), tn('A', 2.3, 1.6)], { board: [{ t: 0, big: 'A … A', small: 'the only note the left hand can\'t reach' }] }),
    piano('The whole tune', TK, whole.dur, whole.notes, { board: whole.board, subs: [{ t: 0, text: 'Teal = left hand · Gold = right thumb' }] }),
    endCard('Twinkle, Twinkle,<br>Little Star', 'Free printable', 'melodyandbarnaby.com/print', reprise([67, 64, 60])),
  ];
}
