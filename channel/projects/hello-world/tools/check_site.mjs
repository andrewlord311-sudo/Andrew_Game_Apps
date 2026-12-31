// The site pages that advertise Hello, World!: pictures, errors, sideways scrolling, and every link and picture on them. node check_site.mjs <folder> [webkit|chromium]
import { open, serve } from './lib.mjs'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const [out, name = 'webkit'] = process.argv.slice(2), root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..'), { url, close } = await serve();
const pages = ['', 'geography/', 'print/', 'puzzles/', 'arcade/', 'privacy/', 'geography/activities/', 'maths/activities/', 'maths/activities/play/', 'geography/hello-world/', 'geography/hello-world/grown-ups/'], menus = ['maths/', 'phonics/', 'music/lessons/middle-c/', 'music/tests/', 'music/christmas/', 'music/programme/', 'music/arcade.html'];
let bad = 0; const say = (...a) => { bad++; console.log('FAULT', ...a); }, links = new Set();
await Promise.all([[1180, 820], [390, 780]].map(async ([w, h]) => { const { page, browser, faults } = await open(name, w, h);
  for (const p of [...pages, ...menus]) { await page.goto(url + '/' + p); await page.waitForTimeout(700); const r = await page.evaluate(() => ({ wide: document.documentElement.scrollWidth - innerWidth, geo: [...document.querySelectorAll('nav a, header a')].filter(a => a.getAttribute('href') === '/geography/' && a.offsetWidth).length, links: [...document.querySelectorAll('a[href]')].map(a => a.href.split(/[#?]/)[0]), imgs: [...document.images].map(i => i.src) }));
    if (r.wide > 1) say(p, w, 'scrolls sideways by', r.wide); if (!/^(geography|maths)\/(act|hello)/.test(p) && !r.geo) say(p, w, 'no Geography in the menu'); [...r.links, ...r.imgs].forEach(l => l.startsWith(url) && links.add(l.slice(url.length)));
    if (pages.includes(p) || p === 'maths/') await page.screenshot({ path: `${out}/s-${w}-${p.replace(/\W/g, '_') || 'home'}.png`, fullPage: p !== 'geography/activities/' && p !== 'print/' }); if (faults.length) say(p, w, faults.splice(0).join()); }
  await browser.close(); }));
for (const l of links) { const f = path.join(root, decodeURIComponent(l)); if (!(l.endsWith('/') ? fs.existsSync(f + 'index.html') : fs.existsSync(f))) say('broken link', l); }
console.log(name, links.size, 'links looked up.', bad ? bad + ' faults' : 'No faults.'); close();
