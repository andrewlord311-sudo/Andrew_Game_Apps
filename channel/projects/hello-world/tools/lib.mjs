// Shared by the test tools: a little web server and a silent browser.
import { createRequire } from 'module'; import { homedir } from 'os'; import { createReadStream, existsSync, statSync } from 'fs'; import { createServer } from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const { webkit, chromium } = createRequire(homedir() + '/Projects/family-reel/package.json')('playwright');
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2', json: 'application/json', png: 'image/png' };
export async function serve() {
  const s = createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (existsSync(f) && statSync(f).isDirectory()) f += '/index.html'; if (!f.startsWith(root) || !existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'text/plain' }); createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
  await new Promise(k => s.on('listening', k)); return { url: 'http://127.0.0.1:' + s.address().port, close: () => s.close() };
}
export async function open(name, w, h) {
  const browser = await (name === 'webkit' ? webkit.launch() : chromium.launch({ channel: 'chrome', args: ['--mute-audio'] })), page = await browser.newPage({ viewport: { width: w, height: h } }), faults = [];
  await page.addInitScript(() => { // nothing may reach the speakers
    try { if (window.speechSynthesis) speechSynthesis.speak = () => {}; } catch (e) {} HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
    const c = AudioNode.prototype.connect; AudioNode.prototype.connect = function (to, ...r) { if (!(to instanceof AudioDestinationNode)) return c.call(this, to, ...r); const g = to.context.createGain(); g.gain.value = 0; c.call(this, g); c.call(g, to); return to; };
  });
  page.on('pageerror', e => faults.push('script error: ' + e.message)); page.on('console', m => { if (m.type() === 'error') faults.push('console: ' + m.text().slice(0, 200)); }); page.on('response', r => { if (r.status() >= 400) faults.push(r.status() + ' ' + r.url()); });
  return { page, browser, faults };
}
