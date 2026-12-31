#!/usr/bin/env python3
"""Gives every door with places/<slug>/artefacts/objects.js its room page and the way in from the door."""
import pathlib, re
H = pathlib.Path(__file__).resolve().parents[4] / 'history'
BUTTON = '<a class="ar-door" href="artefacts/"><svg viewBox="0 0 48 40" aria-hidden="true"><path d="M9 26q-7-9 2-16l-1-4h7l-1 4q9 7 2 16z" fill="#9a938a" stroke="#2b2b2b" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="29" cy="21" rx="7" ry="5" fill="#c9693a" stroke="#2b2b2b" stroke-width="2.5"/><circle cx="41" cy="22" r="5" fill="#d9d8d2" stroke="#2b2b2b" stroke-width="2.5"/><path d="M2 31h44" stroke="#7b4c2a" stroke-width="6" stroke-linecap="round"/></svg>Old things</a>\n'
for f in sorted(H.glob('places/*/artefacts/objects.js')):
    place = f.parent.parent
    if place.name == 'roman-town':
        continue
    door = (place / 'index.html').read_text()
    title = re.search(r'<title>(.*?) \| ', door).group(1)
    (f.parent / 'index.html').write_text(f'''<!doctype html>
<html lang="en-GB" class="hd-page">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Old things: {title} | History Detectives</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../../../kit/history.css">
<link rel="stylesheet" href="../../../kit/artefacts/room.css">
</head>
<body>
<script>window.HD = {{}};</script>
<script src="../../../kit/sound.js"></script>
<script src="../../../kit/artefacts/make.js"></script>
<script src="../../../kit/artefacts/gl.js"></script>
<script src="../../../kit/artefacts/shelf.js"></script>
<script src="objects.js"></script>
<script src="../../../kit/artefacts/room.js"></script>
</body>
</html>
''')
    if 'ar-door' not in door:
        door = door.replace('<link rel="stylesheet" href="../../kit/history.css">', '<link rel="stylesheet" href="../../kit/history.css">\n<link rel="stylesheet" href="../../kit/artefacts/room.css">')
        door = door.replace('<body>\n', '<body>\n' + BUTTON).replace('</body>', '<script src="../../kit/artefacts/door.js"></script>\n</body>')
        (place / 'index.html').write_text(door)
    print(place.name, end=' ')
print()
