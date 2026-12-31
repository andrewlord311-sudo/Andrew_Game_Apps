// node thumbs.mjs -> three 1280x720 thumbnails beside the compilations
import { chromium } from '/Users/andrewlord/Projects/family-reel/node_modules/playwright/index.mjs';
import fs from 'fs';
const root = new URL('../..', import.meta.url).pathname, out = process.env.HOME + '/Movies/Music Nuggets/Nuggets compilations';
const font = fs.readFileSync(root + 'video-pipeline/assets/fredoka-one.b64', 'utf8').trim(), mascots = fs.readFileSync(root + 'music/mascots.js', 'utf8');
// keyboard with the named keys lit
const kb = lit => { const N = ['C','D','E','F','G','A','B','C2']; let s = '<svg width="600" height="270" viewBox="0 0 600 270">';
  N.forEach((n, i) => { s += `<rect x="${i*74+4}" y="4" width="72" height="258" rx="10" fill="${lit[n] || '#fff'}" stroke="#241f3d" stroke-width="6"/>`; if (lit[n]) s += `<text x="${i*74+40}" y="232" text-anchor="middle" font-family="F" font-size="50" fill="#fff">${n[0]}</text>`; });
  [0,1,3,4,5].forEach(i => s += `<rect x="${i*74+54}" y="4" width="46" height="150" rx="7" fill="#241f3d"/>`); return s + '</svg>'; };
const stave = () => { let s = '<svg width="600" height="270" viewBox="0 0 600 270"><rect x="4" y="4" width="592" height="262" rx="26" fill="#fff" stroke="#241f3d" stroke-width="6"/>';
  for (let i = 0; i < 5; i++) s += `<rect x="34" y="${67+i*34}" width="532" height="5" fill="#241f3d"/>`;
  [[190,205,'#ef4444'],[310,171,'#0d9488'],[430,137,'#6366f1']].forEach(([x,y,c]) => s += `<ellipse cx="${x}" cy="${y}" rx="28" ry="21" fill="${c}" transform="rotate(-18 ${x} ${y})"/><rect x="${x+21}" y="${y-100}" width="8" height="96" fill="${c}"/>`);
  return s + '</svg>'; };
const T = [
  ['Thumbnail 1 - First steps', 'READ', 'MUSIC!', '#ea580c', 'First steps · 6 lessons', stave(), ['#fff7d6', '#bae6fd']],
  ['Thumbnail 2 - Finding notes', 'FIND', 'MIDDLE C', '#7c3aed', 'Notes and counting · 7 lessons', kb({ C: '#7c3aed' }), ['#fff7d6', '#ddd6fe']],
  ['Thumbnail 3 - Playing', 'PLAY A', 'CHORD!', '#0d9488', 'Play and listen · 7 lessons', kb({ C: '#0d9488', E: '#ea580c', G: '#2563eb' }), ['#fff7d6', '#a7f3d0']]];
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
for (const [name, a, z, col, chip, art, bg] of T) {
  await p.setContent(`<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${font})}body{margin:0;width:1280px;height:720px;overflow:hidden;background:radial-gradient(circle at 60% 40%,${bg[0]},${bg[1]});font-family:F;color:#241f3d;position:relative}
  div{position:absolute}.t{left:56px;top:34px;line-height:1;text-shadow:0 8px 0 rgba(0,0,0,.14)}.a{font-size:150px}.z{font-size:190px;color:${col};white-space:nowrap}.c{left:56px;top:420px;background:#241f3d;color:#fff;border-radius:99px;padding:14px 36px;font-size:44px;white-space:nowrap}
  .art{left:56px;top:512px}.art svg{width:410px;height:185px}.m svg{width:100%}</style>
  <div class=t><div style="position:static" class=a>${a}</div><div style="position:static" class=z>${z}</div></div><div class=c>${chip}</div><div class=art>${art}</div>
  <div class=m id=m style="right:250px;bottom:10px;width:300px"></div><div class=m id=n style="right:-6px;bottom:10px;width:300px"></div>`);
  await p.addScriptTag({ content: mascots }); await p.evaluate(() => { m.innerHTML = MASCOTS.melody({ pose: 'cheer', mouth: .8 }); n.innerHTML = MASCOTS.barnaby({ pose: 'wave', mouth: .6 }); }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${out}/${name}.png` });
}
await b.close();
