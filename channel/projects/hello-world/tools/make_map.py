"""Makes data/world.js from Natural Earth (public domain). Usage: make_map.py <folder with the geojson files>
Continents only, no country borders. Russia is split at 60 E (Europe/Asia), New Guinea goes to Oceania,
French Guiana to South America."""
import json, sys, os
src = sys.argv[1]; load = lambda n: json.load(open(f'{src}/{n}.geojson'))['features']
OUT = os.path.join(os.path.dirname(__file__), '../../../../geography/hello-world/data/world.js')
KEY = {'Africa':'af','Asia':'as','Europe':'eu','North America':'na','South America':'sa','Oceania':'oc','Antarctica':'an'}
land = {k: [] for k in KEY.values()}
def polys(f): g = f['geometry']; return [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
def clip(r, keep, x):
    out = []
    for a, b in zip(r, r[1:]):
        ia, ib = keep(a[0]), keep(b[0])
        if ia: out.append(a)
        if ia != ib: u = (x - a[0]) / (b[0] - a[0]); out.append([x, a[1] + (b[1] - a[1]) * u])
    return out + out[:1] if len(out) > 2 else []
rnd = lambda r, d=1: [v for p in r for v in (round(p[0], d), round(p[1], d))]
for f in load('ne_110m_admin_0_countries'):
    p = f['properties']; c = KEY.get(p['CONTINENT'])
    if not c: continue
    for poly in polys(f):
        r = poly[0]; cx = sum(q[0] for q in r) / len(r); cy = sum(q[1] for q in r) / len(r)
        if p['NAME'] == 'Russia':
            if cx < -100 or min(q[0] for q in r) >= 60: land['as'].append(rnd(r)); continue
            for k, fn in (('eu', lambda x: x < 60), ('as', lambda x: x >= 60)):
                s = clip(r, fn, 60)
                if s: land[k].append(rnd(s))
            continue
        k = c
        if p['NAME'] == 'France' and cx < -40: k = 'sa'
        if p['NAME'] == 'Indonesia' and cx > 133 and cy > -7.5: k = 'oc'
        land[k].append(rnd(r))
rivers = [rnd(l) for f in load('ne_110m_rivers_lake_centerlines') for l in ([f['geometry']['coordinates']] if f['geometry']['type'] == 'LineString' else f['geometry']['coordinates'])]
lakes = [rnd(p[0]) for f in load('ne_110m_lakes') for p in polys(f)]
uk = {}
for f in load('ne_50m_admin_0_map_units'):
    n = {'England':'england','Scotland':'scotland','Wales':'wales','N. Ireland':'ni','Ireland':'ireland'}.get(f['properties']['NAME'])
    if n: uk[n] = [rnd(p[0], 2) for p in polys(f)]
open(OUT, 'w').write('/* Made by make_map.py from Natural Earth (public domain). Rings are lon,lat,lon,lat.. */\nwindow.MAP=' + json.dumps({'land': land, 'rivers': rivers, 'lakes': lakes, 'uk': uk}, separators=(',', ':')) + ';\n')
print({k: len(v) for k, v in land.items()}, {k: len(v) for k, v in uk.items()}, os.path.getsize(OUT))
