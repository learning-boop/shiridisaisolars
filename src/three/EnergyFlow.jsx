import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getGlowTexture } from './textures'

const tmp = new THREE.Vector3()

/**
 * Glowing particles travelling along one or more paths, with a faint conduit line.
 * `intensity` is a ref ({ current: 0..1 }) so a parent can fade the flow without re-rendering.
 */
export default function EnergyFlow({
  paths,
  count = 160,
  color = '#facc15',
  size = 0.22,
  speed = 0.9,
  intensity,
  conduit = true,
}) {
  const curves = useMemo(
    () => paths.map((p) => new THREE.CatmullRomCurve3(p.map((v) => new THREE.Vector3(...v)), false, 'catmullrom', 0.2)),
    [paths],
  )

  const { positions, colors, seeds } = useMemo(() => {
    const lengths = curves.map((c) => c.getLength())
    const total = lengths.reduce((a, b) => a + b, 0)
    const seeds = []
    for (let i = 0; i < count; i++) {
      // spread particles across curves in proportion to their length
      let r = Math.random() * total
      let ci = 0
      while (r > lengths[ci] && ci < curves.length - 1) r -= lengths[ci++]
      seeds.push({ ci, t0: Math.random(), rate: (speed * (0.75 + Math.random() * 0.5)) / lengths[ci], jitter: Math.random() })
    }
    return { positions: new Float32Array(count * 3), colors: new Float32Array(count * 3), seeds }
  }, [curves, count, speed])

  const points = useRef()
  const lines = useRef([])
  const base = useMemo(() => new THREE.Color(color), [color])

  useFrame((state) => {
    const k = intensity ? intensity.current : 1
    if (points.current) points.current.visible = k > 0.002
    if (k <= 0.002) {
      lines.current.forEach((m) => m && (m.material.opacity = 0))
      return
    }
    const time = state.clock.elapsedTime
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i]
      const t = (s.t0 + time * s.rate) % 1
      curves[s.ci].getPointAt(t, tmp)
      positions[i * 3] = tmp.x
      positions[i * 3 + 1] = tmp.y + Math.sin(time * 3 + s.jitter * 6) * 0.03
      positions[i * 3 + 2] = tmp.z
      const fade = Math.min(1, Math.sin(Math.PI * t) * 1.6) * k * (0.7 + s.jitter * 0.3)
      colors[i * 3] = base.r * fade
      colors[i * 3 + 1] = base.g * fade
      colors[i * 3 + 2] = base.b * fade
    }
    const g = points.current.geometry
    g.attributes.position.needsUpdate = true
    g.attributes.color.needsUpdate = true
    lines.current.forEach((m) => m && (m.material.opacity = 0.32 * k))
  })

  return (
    <group>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={getGlowTexture()}
          size={size}
          sizeAttenuation
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
      {conduit &&
        curves.map((c, i) => (
          <mesh key={i} ref={(m) => (lines.current[i] = m)}>
            <tubeGeometry args={[c, 64, 0.025, 6, false]} />
            <meshBasicMaterial color={color} transparent opacity={0} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
    </group>
  )
}
