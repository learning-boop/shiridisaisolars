"""Download the CC0 Poly Haven assets used by the site into a raw folder.
Usage: python -I scripts/fetch_polyhaven.py asset-sources
Then:  python -I scripts/process_assets.py asset-sources public/assets
Shrub models are converted separately with gltf-transform (see README)."""
import json, os, sys, urllib.request
out = sys.argv[1]
API = 'https://api.polyhaven.com/files/'
def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'asset-fetch/1.0'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()
def save(url, rel):
    p = os.path.join(out, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if not os.path.exists(p):
        open(p, 'wb').write(get(url))
    return os.path.getsize(p)
total = 0
hdris = {'evening_road_01_puresky': ['1k', '2k']}
for hid, ress in hdris.items():
    d = json.loads(get(API + hid))['hdri']
    for r in ress:
        total += save(d[r]['hdr']['url'], f'hdri/{hid}_{r}.hdr')
textures = ['painted_plaster_wall', 'brown_planks_05', 'leafy_grass', 'concrete_pavers_02']
for tid in textures:
    d = json.loads(get(API + tid))
    for m in ['Diffuse', 'nor_gl', 'arm']:
        f = d[m]['1k']['jpg']
        total += save(f['url'], f'tex/{tid}/{m}.jpg')
for mid in ['shrub_02', 'shrub_04']:
    e = json.loads(get(API + mid))['gltf']['1k']['gltf']
    total += save(e['url'], f'models/{mid}/{os.path.basename(e["url"])}')
    for rel, inc in e.get('include', {}).items():
        total += save(inc['url'], f'models/{mid}/{rel}')
print('downloaded %.1f MB' % (total / 1e6))
