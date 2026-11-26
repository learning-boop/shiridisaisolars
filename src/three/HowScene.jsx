import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { isModestGPU } from '../hooks/useDeviceTier'
import * as THREE from 'three'
import SolarArray, { usePanelMaterials } from './SolarArray'
import EnergyFlow from './EnergyFlow'
import SkyEnvironment from './real/SkyEnvironment'
import Effects from './real/Effects'
import Shrubs from './real/Shrubs'
import { useRealMaterials } from './real/useRealMaterials'
import { worldBox } from './real/geometry'
import { SUN_DIR } from './real/assets'
import { getGlowTexture } from './textures'

/* Each step: what to look at, where the camera sits, where the highlight ring goes. */
const STEPS = [
  { look: [-3.6, 1.6, 0.3], cam: [-4.5, 5.2, 10.5], ring: [-4, 0.42, 0.5], r: 2.6 },
  { look: [-1.2, 1.1, 0.8], cam: [-0.4, 3.6, 9], ring: [-1.2, 0.42, 0.8], r: 1.1 },
  { look: [2.1, 1.6, 0.1], cam: [3.4, 4.6, 10], ring: [2.1, 0.42, 0.1], r: 2.4 },
  { look: [5.4, 2.0, 0.2], cam: [7.2, 5, 10.5], ring: [4.8, 0.42, 1.5], r: 1.1 },
]
const OVERVIEW = { look: [0.8, 1.4, 0], cam: [1, 8.5, 17] }

const PATHS = [
  // 0 sunlight → panels (warm)
  [
    [
      [-8.5, 8.5, -4],
      [-6.2, 5.5, -1.6],
      [-4, 1.6, 0.4],
    ],
    [
      [-7.5, 9, -5],
      [-5.2, 5.6, -2],
      [-3, 1.5, 0.2],
    ],
  ],
  // 1 panels → inverter
  [
    [
      [-3.2, 0.7, 1.3],
      [-2.2, 0.5, 1.4],
      [-1.25, 0.9, 1.0],
    ],
  ],
  // 2 inverter → home
  [
    [
      [-1.0, 0.8, 1.05],
      [0, 0.5, 1.5],
      [1.1, 0.9, 1.4],
    ],
  ],
  // 3 home → meter → grid
  [
    [
      [3.4, 0.8, 1.35],
      [4.4, 0.7, 1.7],
      [4.8, 1.1, 1.55],
      [5.8, 2.6, 0.2],
      [6.6, 4.4, -1.4],
    ],
  ],
]

const SHRUBS = [
  [-6.6, -2.6, 0.9, 0.3, 0],
  [-1.9, -2.2, 0.7, 1.3, 1],
  [4.2, -2.1, 0.8, 2.1, 0],
  [0.4, 2.8, 0.55, 0.7, 1],
  [6.9, 2.6, 0.75, 2.6, 0],
]

const hoverHandlers = {
  onPointerOver: (e) => {
    e.stopPropagation()
    document.body.style.cursor = 'pointer'
  },
  onPointerOut: () => {
    document.body.style.cursor = ''
  },
}

function B({ size, pos, m, tile = 1.5, r = 0.02, shadows }) {
  return <mesh geometry={worldBox(size[0], size[1], size[2], tile, r)} position={pos} material={m} castShadow={shadows} receiveShadow={shadows} />
}

function Pylon(props) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#9aa29e', metalness: 0.85, roughness: 0.45 }), [])
  const legs = [
    [-0.45, -0.45],
    [0.45, -0.45],
    [-0.45, 0.45],
    [0.45, 0.45],
  ]
  return (
    <group {...props}>
      {legs.map(([x, z], i) => (
        <mesh key={i} material={mat} position={[x * 0.55, 2.2, z * 0.55]} rotation={[z * -0.1, 0, x * 0.1]} castShadow>
          <boxGeometry args={[0.07, 4.4, 0.07]} />
        </mesh>
      ))}
      {[1.2, 2.4, 3.4].map((y) => (
        <mesh key={y} material={mat} position={[0, y, 0]}>
          <boxGeometry args={[0.8 - y * 0.1, 0.05, 0.8 - y * 0.1]} />
        </mesh>
      ))}
      <mesh material={mat} position={[0, 4.3, 0]} castShadow>
        <boxGeometry args={[2.6, 0.07, 0.07]} />
      </mesh>
      <mesh material={mat} position={[0, 3.7, 0]}>
        <boxGeometry args={[1.9, 0.07, 0.07]} />
      </mesh>
    </group>
  )
}

function Diorama({ step, setStep, tier, ao }) {
  const full = tier === 'full'
  const { camera, size, scene } = useThree()
  const m = useRealMaterials(!full)
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uGlint: { value: 0.9 } }), [])
  const panelMats = usePanelMaterials(uniforms)
  const flows = useRef(PATHS.map(() => ({ current: 0 })))
  const ring = useRef()
  const sunGlow = useRef()
  const look = useRef(new THREE.Vector3(...OVERVIEW.look))
  const goal = useMemo(() => new THREE.Vector3(), [])
  const screens = useMemo(() => [0, 1].map(() => new THREE.MeshBasicMaterial({ color: '#facc15', toneMapped: false, transparent: true })), [])
  const platformTop = useMemo(() => {
    const g = new THREE.CircleGeometry(9.6, 72)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * 6)
    return g
  }, [])
  const stepRef = useRef(step)
  useEffect(() => {
    stepRef.current = step
  }, [step])

  useEffect(() => {
    camera.position.set(...OVERVIEW.cam)
    scene.background = new THREE.Color('#0b1f4d')
    scene.fog = new THREE.Fog('#0b1f4d', 24, 48)
  }, [camera, scene])

  useFrame((state, dt) => {
    const s = stepRef.current
    const t = state.clock.elapsedTime
    const target = STEPS[s]
    const damp = 1 - Math.exp(-dt * 2.2)

    const portrait = size.width / size.height < 1.05
    const k = portrait ? 1.55 : 1
    goal.set(
      target.look[0] + (target.cam[0] - target.look[0]) * k + state.pointer.x * 0.8,
      target.look[1] + (target.cam[1] - target.look[1]) * k + state.pointer.y * 0.4,
      target.look[2] + (target.cam[2] - target.look[2]) * k,
    )
    camera.position.lerp(goal, damp)
    look.current.lerp(goal.set(...target.look), damp)
    camera.lookAt(look.current)

    flows.current.forEach((f, i) => {
      const want = i < s ? 0.45 : i === s ? 1 : 0
      f.current += (want - f.current) * Math.min(1, dt * 3)
    })

    uniforms.uTime.value = t
    uniforms.uGlint.value = s === 0 ? 1.1 : 0.45
    m.glass.emissiveIntensity = s >= 2 ? 1.4 : 0.35
    screens.forEach((mat, i) => (mat.opacity = (i === 0 ? s >= 1 : s >= 3) ? 0.6 + Math.sin(t * 4) * 0.3 : 0.15))

    if (ring.current) {
      ring.current.position.lerp(goal.set(...target.ring), damp)
      const sc = THREE.MathUtils.lerp(ring.current.scale.x, target.r, damp)
      ring.current.scale.set(sc, sc, sc)
      ring.current.material.opacity = 0.55 + Math.sin(t * 2.5) * 0.25
    }
    if (sunGlow.current) sunGlow.current.scale.setScalar(4.2 + Math.sin(t * 1.5) * 0.25)
  })

  const sunPos = useMemo(() => SUN_DIR.clone().multiplyScalar(30).toArray(), [])

  return (
    <>
      <SkyEnvironment lite={!full} background={false} intensity={0.9} />
      <directionalLight
        position={sunPos}
        intensity={3.2}
        color="#ffe2bd"
        castShadow
        shadow-mapSize={full ? [2048, 2048] : [1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0003}
        shadow-normalBias={0.03}
      />

      {/* sun marker */}
      <group position={[-8.5, 8.5, -4]} onClick={() => setStep(0)} {...hoverHandlers}>
        <mesh>
          <sphereGeometry args={[0.6, 32, 16]} />
          <meshBasicMaterial color="#fff0d0" toneMapped={false} />
        </mesh>
        <sprite ref={sunGlow} scale={4.2}>
          <spriteMaterial map={getGlowTexture()} color="#ffc677" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
      </group>

      {/* platform: paver plinth with a lawn top */}
      <mesh position={[0.5, 0, 0.3]} material={m.pavers} receiveShadow castShadow>
        <cylinderGeometry args={[9.6, 9.8, 0.8, 72]} />
      </mesh>
      <mesh geometry={platformTop} position={[0.5, 0.405, 0.3]} rotation-x={-Math.PI / 2} material={m.grass} receiveShadow />
      <mesh position={[0.5, 0.41, 0.3]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[9.5, 9.6, 96]} />
        <meshBasicMaterial color="#facc15" transparent opacity={0.5} toneMapped={false} />
      </mesh>
      {/* paved path between the objects */}
      <mesh geometry={worldBox(12.5, 0.04, 1.3, 1.6, 0)} material={m.pavers} position={[0.6, 0.42, 1.6]} receiveShadow />

      {/* active highlight ring */}
      <mesh ref={ring} rotation-x={-Math.PI / 2} position={STEPS[0].ring}>
        <ringGeometry args={[0.92, 1, 64]} />
        <meshBasicMaterial color="#facc15" transparent opacity={0.6} toneMapped={false} depthWrite={false} />
      </mesh>

      {/* 1 · panels on a ground mount */}
      <group onClick={() => setStep(0)} {...hoverHandlers}>
        <SolarArray materials={panelMats} cols={3} rows={2} spacingZ={2.0} tilt={0.42} position={[-4, 0.42, 0.5]} shadows />
      </group>

      {/* 2 · inverter */}
      <group position={[-1.2, 0.42, 0.8]} onClick={() => setStep(1)} {...hoverHandlers}>
        <B size={[0.1, 1.1, 0.1]} pos={[0, 0.55, 0]} m={m.darkMetal} shadows />
        <B size={[0.85, 1.05, 0.28]} pos={[0, 1.0, 0.1]} m={m.device} r={0.04} shadows />
        <mesh position={[0, 1.15, 0.245]} material={screens[0]}>
          <planeGeometry args={[0.42, 0.18]} />
        </mesh>
      </group>

      {/* 3 · home */}
      <group position={[2.1, 0.42, 0.1]} onClick={() => setStep(2)} {...hoverHandlers}>
        <B size={[3.2, 2, 2.6]} pos={[0, 1, 0]} m={m.plaster} tile={2.5} shadows />
        <B size={[3.4, 0.14, 2.8]} pos={[0, 2.07, 0]} m={m.slab} shadows />
        <B size={[2.2, 1.45, 2.2]} pos={[-0.4, 2.86, -0.15]} m={m.timber} tile={2} shadows />
        <B size={[2.4, 0.12, 2.4]} pos={[-0.4, 3.64, -0.15]} m={m.slab} shadows />
        <mesh geometry={worldBox(1.7, 1.3, 0.04, 1, 0)} material={m.glass} position={[0.55, 0.95, 1.31]} />
        <mesh geometry={worldBox(1.6, 0.6, 0.04, 1, 0)} material={m.glass} position={[-0.4, 2.9, 0.96]} />
        <B size={[0.6, 1.3, 0.05]} pos={[-1.05, 0.85, 1.31]} m={m.door} r={0.01} />
      </group>

      {/* 4 · net meter + grid */}
      <group position={[4.8, 0.42, 1.5]} onClick={() => setStep(3)} {...hoverHandlers}>
        <B size={[0.09, 1, 0.09]} pos={[0, 0.5, 0]} m={m.darkMetal} shadows />
        <B size={[0.5, 0.65, 0.22]} pos={[0, 1.05, 0.05]} m={m.device} r={0.03} shadows />
        <mesh position={[0, 1.12, 0.165]} material={screens[1]}>
          <planeGeometry args={[0.3, 0.14]} />
        </mesh>
      </group>
      <group onClick={() => setStep(3)} {...hoverHandlers}>
        <Pylon position={[6.6, 0.4, -1.4]} />
      </group>

      <group position={[0, 0.41, 0]}>
        <Shrubs items={SHRUBS} shadows />
      </group>

      {PATHS.map((paths, i) => (
        <EnergyFlow
          key={i}
          paths={paths}
          intensity={flows.current[i]}
          count={full ? (i === 0 ? 90 : 60) : i === 0 ? 40 : 30}
          color={i === 0 ? '#ffd08a' : '#facc15'}
          size={full ? 0.26 : 0.32}
          speed={i === 0 ? 2.2 : 1.1}
        />
      ))}

      <Effects tier={tier} vignette={0.35} ao={ao} />
    </>
  )
}

export default function HowScene({ step, setStep, tier, active }) {
  const full = tier === 'full'
  const maxDpr = full ? 1.6 : 1.25
  const [dpr, setDpr] = useState(maxDpr)
  // ambient occlusion is decided once (changing the effect chain at runtime can blank the canvas)
  const [ao] = useState(() => full && !isModestGPU())
  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      camera={{ fov: 38, near: 0.1, far: 200, position: OVERVIEW.cam }}
    >
      <PerformanceMonitor flipflops={3} onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} onFallback={() => setDpr(1)} />
      <Suspense fallback={null}>
        <Diorama step={step} setStep={setStep} tier={tier} ao={ao} />
      </Suspense>
    </Canvas>
  )
}
