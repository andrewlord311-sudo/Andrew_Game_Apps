// The pictures used to advertise Hello, World! on the site. node adverts.mjs <folder for the png files>
import { open, serve } from './lib.mjs';
const out = process.argv[2], { url, close } = await serve(), U = url + '/geography/hello-world/';
const shot = async (file, w, h, query, js, css = '') => { const { page, browser, faults } = await open('chromium', w, h); await page.goto(U + query); await page.waitForFunction(() => window.HD && HD.ready); await page.waitForTimeout(1500);
  await page.evaluate(() => { HD.hint(null); HD.hint = () => {}; }); if (js) await page.evaluate(js); await page.addStyleTag({ content: '.hw-grown{display:none!important}' + css }); await page.waitForTimeout(1500); await page.screenshot({ path: `${out}/${file}.png` }); await browser.close(); console.log(file, faults.join() || 'no faults'); };
await Promise.all([shot('globe', 1280, 800, ''), shot('uk', 1280, 800, '', () => HD.homeG.zoomTo(6, -2, 52, 200))]);
close();
