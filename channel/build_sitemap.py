#!/usr/bin/env python3
"""Rebuild sitemap.xml: the list of pages we want Google to find. Run by the release job, or by hand after adding a page:
    git add <new page> && python3 channel/build_sitemap.py
A page is listed when it is in git, sits in one of the public places below, has no `noindex` tag, and is not a game still
waiting for its video (channel/release-schedule.json). Drafts not yet in git are left out on purpose.
Dates: a page keeps its old date unless the file has changed and not been committed yet, so dates stay honest.
"""
import fnmatch, json, re, subprocess
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = 'https://melodyandbarnaby.com/'
PUBLIC = ['index.html', 'arcade/index.html', 'print/index.html', 'privacy/index.html', 'teachers/index.html',
          'music/*.html', 'phonics/*.html', 'maths/*.html', 'history/*.html']          # * also matches sub-folders
SKIP = ['music/christmas/*_sheet.html', 'music/christmas/shorts/*']                     # sources for the print PDFs, and clips

git = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True, check=True).stdout
waiting = {'music/' + g['game'] for g in json.loads((ROOT / 'channel/release-schedule.json').read_text())['games'] if not g.get('done')}
edited = {l[3:].strip('"') for l in git('status', '--porcelain').splitlines()}
out = ROOT / 'sitemap.xml'
old = dict(re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', out.read_text())) if out.exists() else {}

rows = []
for f in git('ls-files', '*.html').splitlines():
    if not any(fnmatch.fnmatch(f, p) for p in PUBLIC) or any(fnmatch.fnmatch(f, p) for p in SKIP) or f in waiting or not (ROOT / f).exists():
        continue
    if re.search(r'<meta[^>]+name="robots"[^>]+noindex', (ROOT / f).read_text()):
        continue
    url = BASE + re.sub(r'(^|/)index\.html$', r'\1', f)
    day = date.today().isoformat() if f in edited or url not in old else old[url]
    rows.append((url.count('/'), url, day))
out.write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
               + ''.join(f'<url><loc>{u}</loc><lastmod>{d}</lastmod></url>\n' for _, u, d in sorted(rows)) + '</urlset>\n')
print(f'sitemap.xml: {len(rows)} pages')
