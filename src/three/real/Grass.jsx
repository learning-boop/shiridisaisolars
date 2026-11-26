import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function bladeGeometry() {
  const g = new THREE.PlaneGeometry(0.045, 0.3, 1, 3)
  g.translate(0, 0.15, 0)
  const pos = g.attributes.position
  const colors = []
  const base = new THREE.Color('#26391a')
  const tip = new THREE.Color('#8aa64e')
  const c = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    // clamp: float rounding can leave the base at -3e-17, and pow(negative, 1.3) is NaN
    const y = Math.min(1, Math.max(0, pos.getY(i) / 0.3))
    pos.setX(i, pos.getX(i) * (1 - y * 0.92)) // taper to a point
    pos.setZ(i, y * y * 0.08) // natural curve
    c.copy(base).lerp(tip, Math.pow(y, 1.3))
    colors.push(c.r, c.g, c.b)
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

/**
 * Instanced grass blades scattered on the lawn, swaying in the wind.
 * `exclude` = list of [minX, maxX, minZ, maxZ] rectangles to keep clear (house, paving, pool).
 */
export default function Grass({ count = 20000, inner = 0, outer = 20, center = [0, 0], exclude = [], shadows = false }) {
  const mesh = useRef()
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  const geo = useMemo(bladeGeometry, [])

  const mat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 })
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        // light blades like the ground they grow from (soft, no flat-card look)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float ph = instanceMatrix[3].x * 0.5 + instanceMatrix[3].z * 0.35;
          float bend = transformed.y * transformed.y;
          transformed.x += (sin(uTime * 1.6 + ph) * 0.6 + sin(uTime * 3.1 + ph * 2.0) * 0.25) * 0.5 * bend;`,
        )
    }
    m.customProgramCacheKey = () => 'grass-blades'
    return m
  }, [uniforms])

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const s = new THREE.Vector3()
    const p = new THREE.Vector3()
    let seed = 12345
    const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    let placed = 0
    let tries = 0
    while (placed < count && tries < count * 6) {
      tries++
      const a = r() * Math.PI * 2
      const d = Math.sqrt(inner * inner + r() * (outer * outer - inner * inner))
      const x = center[0] + Math.cos(a) * d
      const z = center[1] + Math.sin(a) * d
      if (exclude.some(([x0, x1, z0, z1]) => x > x0 && x < x1 && z > z0 && z < z1)) continue
      e.set((r() - 0.5) * 0.3, r() * Math.PI * 2, (r() - 0.5) * 0.3)
      q.setFromEuler(e)
      const h = 0.45 + r() * 0.75
      const w = 0.9 + r() * 0.5
      s.set(w, h, 1)
      p.set(x, 0, z)
      m.compose(p, q, s)
      mesh.current.setMatrixAt(placed++, m)
    }
    mesh.current.count = placed
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
  }, [count, inner, outer, center, exclude])

  useFrame((st) => {
    uniforms.uTime.value = st.clock.elapsedTime
  })

  return <instancedMesh ref={mesh} args={[geo, mat, count]} receiveShadow={shadows} frustumCulled={false} />
}
