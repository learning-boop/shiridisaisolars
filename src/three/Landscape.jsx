import { useMemo } from 'react'
import * as THREE from 'three'
import { worldBox } from './real/geometry'
import Foliage from './real/Foliage'
import Grass from './real/Grass'
import Shrubs from './real/Shrubs'

/* Areas kept clear of grass blades: house, driveway, terrace, pool, wall. */
const CLEAR = [
  [-6.6, 6.6, -4.6, 4.6],
  [-3.6, 0.4, 4.0, 19],
  [-1.0, 6.4, 4.0, 7.4],
  [3.3, 10.3, 7.1, 11.3],
  [-30, 30, 17.6, 18.4],
]
const CENTER = [0, 2]

const NEAR_TREES = [
  [-12, -6, 1.05, 0.3],
  [-14.5, 3.5, 0.85, 1.2],
  [12.8, -7.5, 1.15, 2.1],
  [15.5, 2.5, 0.8, 0.7],
  [-10.5, 12.5, 0.75, 2.6],
  [13, 13, 0.85, 1.7],
  [-19, -13, 1.2, 0.9],
  [20, -12, 1.1, 2.9],
  [1.5, -15, 1.25, 1.1],
  [-7, -16.5, 1.0, 0.2],
  [8.5, -17.5, 1.1, 2.4],
  [-23, 6, 0.95, 1.9],
  [24, 6, 1.05, 0.5],
]
const TALL_TREES = [
  [-8.4, -7.2, 1.0, 0],
  [-9.6, -5.4, 0.9, 1],
  [9.2, -6.4, 1.05, 2],
  [17, -3, 0.95, 3],
]

function farRing(n, seed) {
  let s = seed
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  return Array.from({ length: n }, () => {
    // behind and beside the house only, so the camera never flies through them
    const a = Math.PI * (1.02 + r() * 0.96)
    const d = 30 + r() * 42
    return [Math.cos(a) * d, Math.sin(a) * d - 6, 1.1 + r() * 0.9, r() * 6]
  })
}

const SHRUBS = [
  [-5.6, 5.0, 1.0, 0.3, 0],
  [-4.6, 5.2, 0.85, 1.4, 1],
  [-3.6, 5.0, 0.95, 2.2, 0],
  [0.9, 5.0, 0.7, 0.8, 1],
  [6.8, 5.2, 1.1, 1.9, 0],
  [10.8, 8.2, 1.2, 0.4, 1],
  [10.6, 10.6, 0.9, 2.8, 0],
  [3.0, 11.8, 0.8, 1.1, 1],
  [-4.4, 9.5, 0.9, 0.6, 0],
  [-4.2, 13.5, 1.0, 2.4, 1],
  [6.8, -5.2, 1.3, 1.0, 0],
  [-6.9, -5.0, 1.2, 2.0, 1],
  [7.2, 2.5, 0.9, 0.2, 1],
]

/** Lawn, paving, pool, boundary wall, trees, shrubs and grass around the house. */
export default function Landscape({ m, shadows = false, lite = false }) {
  const groundGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(400, 400)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 400 / 3.5, uv.getY(i) * 400 / 3.5)
    g.rotateX(-Math.PI / 2)
    return g
  }, [])
  const far = useMemo(() => farRing(lite ? 26 : 60, 99), [lite])

  return (
    <group>
      <mesh geometry={groundGeo} material={m.grass} receiveShadow={shadows} />

      {/* driveway, terrace and path in concrete pavers */}
      <mesh geometry={worldBox(3.6, 0.06, 14.4, 1.6, 0)} material={m.pavers} position={[-1.6, 0.03, 11.4]} receiveShadow={shadows} />
      <mesh geometry={worldBox(7.2, 0.08, 3.2, 1.6, 0)} material={m.pavers} position={[2.6, 0.04, 5.7]} receiveShadow={shadows} />

      {/* pool: coping, water */}
      <mesh geometry={worldBox(6.6, 0.16, 3.8, 1.6, 0.02)} material={m.poolEdge} position={[6.8, 0.08, 9.2]} receiveShadow={shadows} />
      <mesh geometry={worldBox(5.8, 0.02, 3.0, 1, 0)} material={m.water} position={[6.8, 0.17, 9.2]} />

      {/* rendered boundary wall with a gate opening */}
      <mesh geometry={worldBox(14.4, 0.9, 0.25, 2, 0.02)} material={m.plaster} position={[-10.6, 0.45, 18]} castShadow={shadows} receiveShadow={shadows} />
      <mesh geometry={worldBox(17.6, 0.9, 0.25, 2, 0.02)} material={m.plaster} position={[8.8, 0.45, 18]} castShadow={shadows} receiveShadow={shadows} />

      <Foliage items={NEAR_TREES} shadows={shadows} seed={5} height={5.6} crown={2.8} cards={lite ? 26 : 40} />
      <Foliage items={TALL_TREES} shadows={shadows} seed={17} height={7.5} crown={1.5} cards={lite ? 18 : 28} tint="#c9d6b8" />
      <Foliage items={far} seed={23} height={6.5} crown={3} cards={lite ? 12 : 20} tint="#a9b89a" />

      <Shrubs items={SHRUBS} shadows={shadows} />
      <Grass count={lite ? 14000 : 45000} outer={lite ? 15 : 21} center={CENTER} exclude={CLEAR} shadows={shadows} />
    </group>
  )
}
