// node render_thank_you.mjs out.mp4 [t,t,t]   (times = stills only, saved beside out as still_<t>.png). Four pages share the frames, so it is quicker.
import { createRequire } from "module"; import { execFileSync } from "child_process"; import fs from "fs"; import path from "path"; import http from "http"; import os from "os";
const { chromium } = createRequire(import.meta.url)(process.env.HOME + "/Projects/family-reel/node_modules/playwright");
const here = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(here, "../../.."), out = path.resolve(process.argv[2]), stills = process.argv[3]?.split(",").map(Number), FPS = 30;
const types = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => fs.readFile(path.join(root, decodeURIComponent(q.url.split("?")[0])), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": types[path.extname(q.url)] || "application/octet-stream" }); r.end(e ? "" : d); })).listen(8771);
const b = await chromium.launch({ channel: "chrome", headless: true });
const open = async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on("pageerror", e => { console.error("PAGE", e.message); process.exit(1); }); await p.goto("http://localhost:8771/channel/shorts/render/thank_you.html"); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => window.frame(30)); await p.waitForTimeout(600); return p; };
if (stills) { const p = await open(); for (const t of stills) { await p.evaluate(t => window.frame(t), t); await p.screenshot({ path: path.join(path.dirname(out), `still_${t}.png`) }); } }
else { const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ty-")), N = 4; let n = 0, next = 0;
  await Promise.all(Array.from({ length: N }, async () => { const p = await open(); n = Math.round(await p.evaluate(() => TIMELINE.duration) * FPS); while (next < n) { const i = next++; await p.evaluate(t => window.frame(t), i / FPS); await p.screenshot({ type: "jpeg", quality: 93, path: path.join(dir, String(i).padStart(5, "0") + ".jpg") }); } }));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "30", "-i", path.join(dir, "%05d.jpg"), "-i", path.join(here, "sound_thank_you.wav"), "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-15:TP=-1.2:LRA=8,aresample=48000", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out], { stdio: "inherit" }); fs.rmSync(dir, { recursive: true }); console.log("done", n, "frames"); }
await b.close(); srv.close();
