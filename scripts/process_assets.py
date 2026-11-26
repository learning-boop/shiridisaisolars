import sys, os, shutil, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from hdrtools import read_hdr, sun_dir
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(dst, 'hdri'), exist_ok=True)
# --- sky: lighting HDR (as downloaded) + sharp LDR background for display
shutil.copy(os.path.join(src, 'hdri', 'evening_road_01_puresky_1k.hdr'), os.path.join(dst, 'hdri', 'evening_1k.hdr'))
rgb = read_hdr(os.path.join(src, 'hdri', 'evening_road_01_puresky_2k.hdr'))
elev, azim, px, peak = sun_dir(rgb)
# store linear light in sRGB encoding (no tonemap: the renderer tonemaps the background itself)
ref = np.percentile(rgb.mean(axis=2)[: rgb.shape[0] // 2], 99.0)
lin = np.clip(rgb / (ref * 1.15), 0, 1)
srgb = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * np.power(lin, 1 / 2.4) - 0.055)
img = Image.fromarray((srgb * 255 + 0.5).astype(np.uint8))
img.save(os.path.join(dst, 'hdri', 'evening_bg_2k.jpg'), quality=82, optimize=True, progressive=True)
img.resize((1024, 512), Image.LANCZOS).save(os.path.join(dst, 'hdri', 'evening_bg_1k.jpg'), quality=80, optimize=True, progressive=True)
# --- textures
keep = {'painted_plaster_wall': 'plaster', 'brown_planks_05': 'planks', 'leafy_grass': 'grass', 'concrete_pavers_02': 'pavers'}
for tid, name in keep.items():
    od = os.path.join(dst, 'tex', name); os.makedirs(od, exist_ok=True)
    for m, out, q in [('Diffuse', 'diff', 80), ('nor_gl', 'nor', 86), ('arm', 'arm', 80)]:
        im = Image.open(os.path.join(src, 'tex', tid, m + '.jpg')).convert('RGB')
        im.resize((1024, 1024), Image.LANCZOS).save(os.path.join(od, out + '.jpg'), quality=q, optimize=True, progressive=True)
        im.resize((512, 512), Image.LANCZOS).save(os.path.join(od, out + '_512.jpg'), quality=q, optimize=True, progressive=True)
info = {'sunElevationDeg': round(elev, 2), 'sunAzimuthDeg': round(azim, 2), 'sunPixel': px, 'bgScale': float(ref * 1.15)}
json.dump(info, open(os.path.join(dst, 'hdri', 'sun.json'), 'w'), indent=1)
print(info)
