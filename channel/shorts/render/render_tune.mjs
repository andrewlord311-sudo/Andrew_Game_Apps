// Renders a Monday-tune Short (node render_tune.mjs 01_happy_birthday out.mp4): frames from auld_lang_syne_short.html, sound from the same note list.
//   node x.mjs out.mp4      (serves the repo itself on port 8765)
import { createRequire } from "module"; import { spawn, execFileSync } from "child_process"; import fs from "fs"; import path from "path"; import http from "http";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.HOME + "/Projects/family-reel/node_modules/playwright");
const here = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(here, "../../.."), KEY = process.argv[2], out = path.resolve(process.argv[3]), FPS = 30;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".json": "application/json" };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); r.end(d); } }); }).listen(8765);
const b = await chromium.launch({ channel: "chrome", headless: true });
// 1. the sheet picture, from the sheet itself (VexFlow waits for its font)
{ const p = await b.newPage({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 2 });
  await p.goto(`http://localhost:8765/music/top100/${KEY}.html`); await p.waitForTimeout(2500);
  await p.locator(".page").first().screenshot({ path: path.join(here, `sheet_${KEY}.png`) }); await p.close(); }
// 2. the frames
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on("pageerror", e => { console.error("PAGE", e.message); process.exit(1); });
await p.goto(`http://localhost:8765/channel/shorts/render/tune_${KEY}.html`); await p.waitForTimeout(800);
const TL = await p.evaluate(() => window.TIMELINE); fs.writeFileSync(path.join(here, `timeline_${KEY}.json`), JSON.stringify(TL));
execFileSync(process.env.HOME + "/Projects/finances/.venv/bin/python3", [path.join(here, "mix_timeline.py"), path.join(here, `timeline_${KEY}.json`), path.join(here, `sound_${KEY}.wav`)], { stdio: "inherit" });
const n = Math.round(TL.duration * FPS);
const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-i", path.join(here, `sound_${KEY}.wav`), "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out], { stdio: ["pipe", "inherit", "inherit"] });
for (let i = 0; i < n; i++) { await p.evaluate(t => window.frame(t), i / FPS); const buf = await p.screenshot({ type: "jpeg", quality: 92 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r)); }
ff.stdin.end(); await new Promise(r => ff.on("close", r)); await b.close(); srv.close(); console.log("done", out, n, "frames");
