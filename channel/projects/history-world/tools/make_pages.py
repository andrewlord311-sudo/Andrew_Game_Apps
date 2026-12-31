#!/usr/bin/env python3
"""Write one small index.html per place, and an empty sticker file where there is none. Run from anywhere; safe to repeat."""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[4] / 'history'
js = (ROOT / 'kit/places.js').read_text()
places = re.findall(r"slug: '([^']+)'.*?name: '([^']+)'", js)
slugs = [s for s, _ in places]
KIT = ['crayon', 'sound', 'stage', 'people', 'props', 'places', 'flow']
for s in slugs:
    f = ROOT / f'kit/stickers/{s}.js'
    if not f.exists(): f.write_text(f"/* The {s} sticker for the Big Timeline. Not drawn yet. */\n")
def scripts(up): return '\n'.join([f'<script src="{up}kit/{k}.js"></script>' for k in KIT] + [f'<script src="{up}kit/stickers/{s}.js"></script>' for s in slugs])
for s, name in places:
    d = ROOT / 'places' / s; d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(f'''<!doctype html>
<html lang="en-GB" class="hd-page">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>{name} | History Detectives</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../../kit/history.css">
</head>
<body>
{scripts('../../')}
<script src="place.js"></script>
</body>
</html>
''')
print(len(places), 'pages')
