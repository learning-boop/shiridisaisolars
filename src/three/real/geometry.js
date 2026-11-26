import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const cache = new Map()

/**
 * Box with UVs scaled to real-world metres, so a texture tiles at the same size
 * on every face (`tile` = metres per texture repeat). Slightly rounded edges
 * catch highlights the way real corners do.
 */
export function worldBox(w, h, d, tile = 2, radius = 0.02) {
  const key = [w, h, d, tile, radius].join('|')
  if (cache.has(key)) return cache.get(key)
  const g = radius > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(radius, w / 2, h / 2, d / 2)) : new THREE.BoxGeometry(w, h, d)
  // face order in BoxGeometry groups: +x, -x, +y, -y, +z, -z
  const dims = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ]
  const uv = g.attributes.uv
  const index = g.index
  g.groups.forEach((grp, gi) => {
    const [fu, fv] = dims[gi] || [1, 1]
    const seen = new Set()
    for (let i = grp.start; i < grp.start + grp.count; i++) {
      // RoundedBoxGeometry is non-indexed: group ranges are vertex ranges
      const vi = index ? index.getX(i) : i
      if (seen.has(vi)) continue
      seen.add(vi)
      uv.setXY(vi, (uv.getX(vi) * fu) / tile, (uv.getY(vi) * fv) / tile)
    }
  })
  uv.needsUpdate = true
  cache.set(key, g)
  return g
}
