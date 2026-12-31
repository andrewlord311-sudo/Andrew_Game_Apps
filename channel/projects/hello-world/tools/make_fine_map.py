"""Makes data/world-fine.js, the detailed coastline used when the globe is zoomed in. Needs shapely.
Usage: make_fine_map.py <folder with ne_50m_admin_0_map_units.geojson>. Same continent rules as make_map.py."""
import json, sys, os
from shapely.geometry import shape, box, Polygon
from shapely.ops import unary_union
from shapely.validation import make_valid
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../geography/hello-world/data/world-fine.js')
KEY = {'Africa':'af','Asia':'as','Europe':'eu','North America':'na','South America':'sa','Oceania':'oc','Antarctica':'an'}
# tiny islands kept whatever their size: places in the game stand on them
KEEP = [(-91, -.6), (-109.35, -27.12), (-172.5, -13.7), (-6.5, 55.2)]
parts = {k: [] for k in KEY.values()}
for f in json.load(open(sys.argv[1] + '/ne_50m_admin_0_map_units.geojson'))['features']:
    p = f['properties']; g = make_valid(shape(f['geometry'])); c = KEY.get(p['CONTINENT'])
    for q in getattr(g, 'geoms', [g]):
        if q.geom_type != 'Polygon': continue
        x, y = q.centroid.x, q.centroid.y; k = c
        if p['ADMIN'] == 'Russia':
            if x < -100: parts['as'].append(q); continue
            parts['eu'].append(q.intersection(box(-180, -90, 60, 90))); parts['as'].append(q.intersection(box(60, -90, 180, 90))); continue
        if p['ADMIN'] == 'France': k = 'sa' if -55 < x < -50 and y < 8 else 'eu' if x > -10 and y > 40 else 'na' if x < -50 and y > 8 else 'oc' if x < -100 or x > 150 else 'af'
        if p['ADMIN'] == 'Indonesia' and x > 133 and y > -7.5: k = 'oc'
        if p['ADMIN'] == 'Chile' and x < -100: k = 'oc'
        if p['ADMIN'] in ('Netherlands', 'Norway') and y < 20: k = 'na'
        if not k: k = 'af' if 20 < x < 78 and -30 < y < 0 else None
        if k: parts[k].append(q)
land = {}; n = 0
for k, v in parts.items():
    u = unary_union([q.buffer(.004) for q in v if not q.is_empty]); r = []
    for q in getattr(u, 'geoms', [u]):
        keep = any(abs(q.centroid.x - a) < 2.5 and abs(q.centroid.y - b) < 1.2 for a, b in KEEP)
        if q.area < .035 and not keep: continue
        s = q.exterior.simplify(.02 if keep else .035 if k == 'eu' else .06)
        co = list(s.coords)[:-1]
        if len(co) > 2: r.append([round(w, 2) for c in co for w in c]); n += len(co)
    land[k] = r
open(OUT, 'w').write('/* Made by make_fine_map.py from Natural Earth (public domain). Used when the globe is zoomed in. */\nwindow.MAPFINE=' + json.dumps(land, separators=(',', ':')) + ';\n')
print({k: len(v) for k, v in land.items()}, n, os.path.getsize(OUT))
for a, b in KEEP: print((a, b), [k for k, v in land.items() for r in v if any(abs(r[i] - a) < 1.5 and abs(r[i+1] - b) < 1 for i in range(0, len(r), 2))])
