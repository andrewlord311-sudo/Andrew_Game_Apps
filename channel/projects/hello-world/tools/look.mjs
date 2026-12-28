// Pictures of one screen. node look.mjs "<query>" out.jpg [WxH] [waitMs] [webkit|chromium] [js to run first]
import { open, serve } from './lib.mjs';
const [query, out, size = '1024x768', wait = '1500', name = 'webkit', js] = process.argv.slice(2), [w, h] = size.split('x').map(Number);
const { url, close } = await serve(), { page, browser, faults } = await open(name, w, h);
await page.goto(url + '/geography/hello-world/?' + query); await page.waitForFunction(() => window.HD && HD.ready, null, { timeout: 5000 }).catch(() => faults.push('the page did not start')); await page.waitForTimeout(+wait); if (js) { await page.evaluate(js); await page.waitForTimeout(1200); }
await page.screenshot({ path: out, type: 'jpeg', quality: 80 }); await browser.close(); close(); console.log(faults.length ? faults.join('\n') : 'no faults');
