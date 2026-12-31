// Writes voice/ARTEFACT-LINES.md (every line in every artefact room) and tools/artefact-rooms.html (a page of links).
// Run: node tools/artefact_lists.mjs   — no browser: the drawing functions are swapped for ones that only keep the words.
import { readFileSync, writeFileSync, existsSync } from 'fs'; import { dirname, join } from 'path'; import { fileURLToPath } from 'url'; import vm from 'vm';
const here = dirname(fileURLToPath(import.meta.url)), top = join(here, '../../../..'), H = join(top, 'history');
const read = f => readFileSync(join(H, f), 'utf8');
const places = (() => { const c = { window: {} }; c.window.HD = c.HD = {}; vm.createContext(c); vm.runInContext(read('kit/places.js'), c); return [...c.HD.PLACES, ...c.HD.LABS]; })();
const doors = [];
for (const slug of places.map(p => p.slug)) {
  const f = `places/${slug}/artefacts/objects.js`; if (!existsSync(join(H, f))) continue;
  const c = { window: { HD: {} } }; c.HD = c.window.HD; vm.createContext(c);
  if (slug === 'roman-town') { // the first room keeps its own list of words
    const src = read(f), from = src.indexOf('LINES'), open = src.indexOf('{', from); let depth = 0, i = open; for (; i < src.length; i++) { if (src[i] === '{') depth++; else if (src[i] === '}' && !--depth) break; }
    const lines = vm.runInContext('(' + src.slice(open, i + 1) + ')', c);
    doors.push({ slug, title: 'Old things from the Roman town', names: ['A cooking jar', 'An oil lamp', 'A silver coin'], lines }); continue;
  }
  vm.runInContext(read('kit/artefacts/make.js'), c); vm.runInContext(read('kit/artefacts/shelf.js'), c);
  for (const k of ['pot', 'struck', 'model', 'sheet']) c.HD[k] = o => ({ parts: [], spots: (o.spots || []).map(s => { const t = s.filter(v => typeof v === 'string'); return { q: t[0], a: t[1] }; }) });
  vm.runInContext(read(f), c);
  c.HD.shelf.objects.forEach(o => o.make());
  doors.push({ slug, title: c.HD.shelf.title, names: c.HD.shelf.objects.map(o => o.name), lines: c.HD.shelf.lines });
}
let n = 0, chars = 0; const body = doors.map(d => { const e = Object.entries(d.lines); n += e.length; e.forEach(([, t]) => chars += t.length); return `## ${d.title} (history/places/${d.slug}/artefacts)\n\n| Id | Words as spoken |\n|---|---|\n${e.map(([k, t]) => `| ${k} | ${t} |`).join('\n')}\n`; });
writeFileSync(join(here, '../voice/ARTEFACT-LINES.md'), `# Artefact rooms: lines to record\n\n**${doors.length} rooms, ${n} lines, ${chars} characters.** Save each as history/places/<door>/artefacts/voice/<id>.mp3 and add the ids to that room's clips.\n\n${body.join('\n')}`);
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
writeFileSync(join(here, 'artefact-rooms.html'), `<!doctype html>\n<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>All the artefact rooms</title>\n<style>body{margin:0;padding:24px;background:#2a2033;color:#fff;font:17px/1.4 system-ui,sans-serif}main{max-width:640px;margin:auto}a{display:block;margin:10px 0;padding:14px 18px;border-radius:14px;background:#fff6e0;color:#2b1d10;text-decoration:none}b{display:block}</style></head><body><main>\n<h1>All ${doors.length} artefact rooms</h1>\n${doors.map(d => `<a href="/history/places/${d.slug}/artefacts/"><b>${esc(d.title)}</b>${esc(d.names.join(' · '))}</a>`).join('\n')}\n</main></body></html>\n`);
console.log(doors.length, 'rooms', n, 'lines', chars, 'characters', doors.filter(d => Object.keys(d.lines).length !== 26 && d.slug !== 'roman-town').map(d => d.slug + ':' + Object.keys(d.lines).length).join(' '));
