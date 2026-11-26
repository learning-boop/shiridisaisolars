import * as THREE from 'three'

/*
 * Web-ready copies of CC0 assets from Poly Haven (polyhaven.com):
 *  - sky: "Evening Road 01 (Pure Sky)" HDRI
 *  - textures: Painted Plaster Wall, Brown Planks 05, Leafy Grass, Concrete Pavers 02
 *  - models: Shrub 02, Shrub 04
 * Sources live in /asset-sources; public/assets holds the compressed versions.
 */
const BASE = '/assets'

export const SKY = {
  hdr: `${BASE}/hdri/evening_1k.hdr`,
  background: (lite) => `${BASE}/hdri/evening_bg_${lite ? '1k' : '2k'}.jpg`,
}

/* Sun azimuth measured from the brightest pixel of the HDRI (sun.json). The HDRI
   sun is only 9.9° up; the shadow-casting light is lifted to ~32° so roofs and
   lawn catch direct light, while shadows still fall the same way as the sky. */
export const SUN_DIR = new THREE.Vector3(0.699, 0.53, 0.48).normalize()

export function texSet(name, lite) {
  const s = lite ? '_512' : ''
  return {
    map: `${BASE}/tex/${name}/diff${s}.jpg`,
    normalMap: `${BASE}/tex/${name}/nor${s}.jpg`,
    arm: `${BASE}/tex/${name}/arm${s}.jpg`,
  }
}

export const MODELS = {
  shrubA: `${BASE}/models/shrub_02.glb`,
  shrubB: `${BASE}/models/shrub_04.glb`,
}
