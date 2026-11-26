import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { getBarkTexture, getLeafTexture } from '../textures'

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/**
 * One tree as two merged geometries (trunk+branches, leaf cards). Leaf card
 * normals point away from the canopy centre so the crown shades like a volume
 * rather than a set of flat planes — the usual game-engine trick.
 */
function buildTree(seed, { height = 5, crown = 2.4, cards = 34 } = {}) {
  const r = rng(seed)
  const wood = []
  const trunk = new THREE.CylinderGeometry(0.11, 0.2, height * 0.62, 7, 3)
  trunk.translate(0, (height * 0.62) / 2, 0)
  wood.push(trunk)
  const top = new THREE.Vector3(0, height * 0.6, 0)
  const clusters = [new THREE.Vector3(0, height * 0.78, 0)]
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + r() * 0.8
    const len = crown * (0.55 + r() * 0.35)
    const end = new THREE.Vector3(Math.cos(a) * len * 0.8, height * (0.62 + r() * 0.22), Math.sin(a) * len * 0.8)
    const dir = end.clone().sub(top)
    const br = new THREE.CylinderGeometry(0.035, 0.08, dir.length(), 5)
    br.translate(0, dir.length() / 2, 0)
    br.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()))
    br.translate(top.x, top.y - 0.3, top.z)
    wood.push(br)
    clusters.push(end)
  }
  const woodGeo = mergeGeometries(wood.map((g) => g.toNonIndexed()))

  const centre = new THREE.Vector3(0, height * 0.75, 0)
  const leaves = []
  for (let i = 0; i < cards; i++) {
    const c = clusters[i % clusters.length]
    const size = 1.3 + r() * 0.9
    const q = new THREE.PlaneGeometry(size, size)
    q.rotateX(r() * Math.PI)
    q.rotateY(r() * Math.PI)
    q.rotateZ(r() * Math.PI)
    const spread = crown * 0.5
    q.translate(c.x + (r() - 0.5) * spread, c.y + (r() - 0.4) * spread * 0.8, c.z + (r() - 0.5) * spread)
    const pos = q.attributes.position
    const nrm = q.attributes.normal
    const v = new THREE.Vector3()
    for (let k = 0; k < pos.count; k++) {
      v.fromBufferAttribute(pos, k).sub(centre).normalize()
      v.y = v.y * 0.6 + 0.4
      v.normalize()
      nrm.setXYZ(k, v.x, v.y, v.z)
    }
    leaves.push(q)
  }
  const leafGeo = mergeGeometries(leaves)
  return { woodGeo, leafGeo }
}

function windify(material, uniforms, strength = 0.06) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float phase = 0.0;
      #ifdef USE_INSTANCING
        phase = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.21;
      #endif
      float h = max(transformed.y - 1.5, 0.0);
      transformed.x += sin(uTime * 1.1 + phase + transformed.y * 0.6) * ${strength.toFixed(3)} * h;
      transformed.z += cos(uTime * 0.9 + phase * 1.3) * ${(strength * 0.6).toFixed(3)} * h;`,
    )
  }
  material.customProgramCacheKey = () => `wind-${strength}`
}

/**
 * Instanced trees. `items` = [[x, z, scale, rotY], ...]. Two draw calls per variant.
 */
export default function Foliage({ items, shadows = false, seed = 3, tint = '#ffffff', height = 5, crown = 2.4, cards = 34 }) {
  const wood = useRef()
  const leaves = useRef()
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  const { woodGeo, leafGeo } = useMemo(() => buildTree(seed, { height, crown, cards }), [seed, height, crown, cards])

  const mats = useMemo(() => {
    const leaf = new THREE.MeshStandardMaterial({
      map: getLeafTexture(),
      color: tint,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.82,
      metalness: 0,
    })
    windify(leaf, uniforms)
    const bark = getBarkTexture()
    const woodMat = new THREE.MeshStandardMaterial({ map: bark, roughness: 0.95, color: '#9a8a7a' })
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: getLeafTexture(), alphaTest: 0.45 })
    return { leaf, woodMat, depth }
  }, [tint, uniforms])

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const s = new THREE.Vector3()
    const p = new THREE.Vector3()
    items.forEach(([x, z, sc, ry = 0], i) => {
      q.setFromEuler(new THREE.Euler(0, ry, 0))
      s.setScalar(sc)
      p.set(x, 0, z)
      m.compose(p, q, s)
      wood.current.setMatrixAt(i, m)
      leaves.current.setMatrixAt(i, m)
    })
    wood.current.instanceMatrix.needsUpdate = true
    leaves.current.instanceMatrix.needsUpdate = true
    wood.current.computeBoundingSphere()
    leaves.current.computeBoundingSphere()
  }, [items])

  useFrame((st) => {
    uniforms.uTime.value = st.clock.elapsedTime
  })

  return (
    <group>
      <instancedMesh ref={wood} args={[woodGeo, mats.woodMat, items.length]} castShadow={shadows} receiveShadow={shadows} />
      <instancedMesh
        ref={leaves}
        args={[leafGeo, mats.leaf, items.length]}
        castShadow={shadows}
        receiveShadow={shadows}
        customDepthMaterial={mats.depth}
      />
    </group>
  )
}
