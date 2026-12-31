// node channel/thumbnails/nugget.mjs <number> "<title>" [out.jpg]
import { createRequire } from "module"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(process.env.HOME, "Projects/Andrew_Game_Apps/video-pipeline/package.json"));
const pw = require("playwright");
const [n, title, out = path.join(here, `thumbnail_video${n}.jpg`)] = process.argv.slice(2);
if (!title) throw new Error('usage: nugget.mjs <number> "<title>" [out.jpg]');
const browser = await pw.chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const url = pathToFileURL(path.join(here, "nugget.html")); url.search = new URLSearchParams({ n, title });
await page.goto(url.href); await page.waitForSelector("body[data-ready]");
await page.locator("#thumb").screenshot({ path: out, type: "jpeg", quality: 90 }); await browser.close();
console.log(out);
