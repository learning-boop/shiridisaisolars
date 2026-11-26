import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { isModestGPU } from '../hooks/useDeviceTier'
import * as THREE from 'three'
import { gsap } from 'gsap'
import House from './House'
import Landscape from './Landscape'
import SolarArray, { usePanelMaterials } from './SolarArray'
import EnergyFlow from './EnergyFlow'
import SkyEnvironment from './real/SkyEnvironment'
import Effects from './real/Effects'
import { useRealMaterials } from './real/useRealMaterials'
import { SUN_DIR } from './real/assets'

/* ---------- helpers ---------- */
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (v, a, b) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = THREE.MathUtils.lerp

/*
 * Camera keyframes over hero scroll progress (0…1): az/el in radians around a
 * look-at target. `t` = landscape screens (house framed beside the copy),
 * `m` = portrait phones (house framed above the copy).
 * The sun sits front-right (from the HDRI), so the camera stays front-left of
 * it for raking side light.
 */
const KEYS = [
  { p: 0.0, az: -0.42, el: 0.1, dist: 34, t: [-4.6, 3.4, -2.0], m: [0.6, -4.2, 0] },
  { p: 0.5, az: 0.22, el: 0.52, dist: 24, t: [4.0, 4.6, -1.0], m: [0.6, 3.6, 0] },
  { p: 1.0, az: -0.12, el: 0.2, dist: 22, t: [-1.6, 2.3, 2.0], m: [2.0, 1.4, 1.8] },
]
function sampleKeys(p, portrait) {
  let a = KEYS[0]
  let b = KEYS[KEYS.length - 1]
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (p >= KEYS[i].p && p <= KEYS[i + 1].p) {
      a = KEYS[i]
      b = KEYS[i + 1]
      break
    }
  }
  const t = smooth(p, a.p, b.p)
  const ta = portrait ? a.m : a.t
  const tb = portrait ? b.m : b.t
  return {
    az: lerp(a.az, b.az, t),
    el: lerp(a.el, b.el, t),
    dist: lerp(a.dist, b.dist, t),
    tx: lerp(ta[0], tb[0], t),
    ty: lerp(ta[1], tb[1], t),
    tz: lerp(ta[2], tb[2], t),
  }
}

/* Energy: both roof arrays → inverter on the right wall → into the living room. */
const ROOF_TO_INVERTER = [
  [
    [3.85, 4.15, 0.3],
    [5.4, 4.0, 1.1],
    [6.24, 3.75, 1.6],
    [6.26, 2.9, 1.6],
    [6.24, 2.0, 1.6],
  ],
  [
    [-2.4, 7.3, -0.2],
    [0.8, 7.15, 0.6],
    [1.85, 6.55, 1.3],
    [1.9, 4.15, 1.5],
    [4.6, 4.0, 1.6],
    [6.24, 3.72, 1.6],
    [6.26, 2.4, 1.6],
  ],
]
const INVERTER_TO_HOME = [
  [
    [6.24, 1.25, 1.6],
    [6.35, 0.6, 2.7],
    [5.6, 0.5, 4.3],
    [3.6, 1.1, 4.22],
    [1.2, 1.6, 4.18],
  ],
]

function Scene({ fx, tier, ao }) {
  const full = tier === 'full'
  const lite = !full
  const { camera, size, scene, gl } = useThree()
  const m = useRealMaterials(lite)
  const panelUniforms = useMemo(() => ({ uTime: { value: 0 }, uGlint: { value: 0 } }), [])
  const panelMats = usePanelMaterials(panelUniforms)

  const sun = useRef()
  const warm = useRef()
  const flowRoof = useRef(0)
  const flowHome = useRef(0)
  const look = useRef(new THREE.Vector3(-4.6, 3.4, -2))
  const goal = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    scene.fog = new THREE.FogExp2('#b8ab97', 0.0048)
    camera.position.set(-30, 5, 60)
    const tween = gsap.to(fx.current, { intro: 1, duration: 4.5, ease: 'power2.inOut', delay: 0.15 })
    if (import.meta.env.DEV) window.__hero = { scene, camera, fx, gl }
    return () => tween.kill()
  }, [scene, camera, fx, gl])

  useFrame((state, dt) => {
    const { progress: p, intro } = fx.current
    const time = state.clock.elapsedTime

    /* cinematic reveal: the world fades up from darkness, then sunlight strengthens with scroll */
    const day = smooth(p, 0.05, 0.6)
    scene.backgroundIntensity = 0.05 + intro * lerp(1.5, 1.8, day)
    scene.environmentIntensity = 0.03 + intro * lerp(0.5, 0.62, day)
    sun.current.intensity = intro * lerp(3.6, 4.6, day)
    if (scene.fog) scene.fog.density = lerp(0.03, 0.0048, intro)

    const windows = lerp(2.4, 0.9, intro) * lerp(1, 0.45, smooth(p, 0.3, 0.9))
    m.glass.emissiveIntensity = windows
    warm.current.intensity = windows * 5

    panelUniforms.uTime.value = time
    panelUniforms.uGlint.value = intro * (0.2 + 0.8 * smooth(p, 0.12, 0.45))
    flowRoof.current = intro * smooth(p, 0.22, 0.42)
    flowHome.current = intro * smooth(p, 0.38, 0.58)

    /* camera */
    const portrait = size.width / size.height < 1
    const k = sampleKeys(p, portrait)
    const swing = 1 - intro
    let dist = k.dist * (1 + swing * 0.8)
    if (portrait) dist *= 1.75
    const az = k.az - swing * 0.35 + (full ? state.pointer.x * 0.04 : 0) + Math.sin(time * 0.12) * 0.015
    const el = k.el + swing * 0.03 + (full ? state.pointer.y * 0.02 : 0)
    goal.set(k.tx + Math.sin(az) * Math.cos(el) * dist, k.ty + Math.sin(el) * dist, k.tz + Math.cos(az) * Math.cos(el) * dist)
    if (goal.y < 1.2) goal.y = 1.2
    const damp = 1 - Math.exp(-dt * 2.4)
    camera.position.lerp(goal, damp)
    look.current.lerp(goal.set(k.tx, k.ty, k.tz), damp)
    camera.lookAt(look.current)
  })

  const sunPos = useMemo(() => SUN_DIR.clone().multiplyScalar(60).toArray(), [])

  return (
    <>
      <SkyEnvironment lite={lite} />
      <directionalLight
        ref={sun}
        position={sunPos}
        color="#ffcf98"
        intensity={0}
        castShadow
        shadow-mapSize={full ? [2048, 2048] : [1024, 1024]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-camera-near={10}
        shadow-camera-far={120}
        shadow-bias={-0.0003}
        shadow-normalBias={0.04}
        shadow-radius={4}
      />
      <pointLight ref={warm} position={[2.6, 1.8, 6.2]} color="#ffb16b" intensity={0} distance={9} decay={1.8} />

      <House m={m} shadows />
      <SolarArray materials={panelMats} cols={3} rows={3} spacingZ={2.35} position={[3.85, 3.76, 0]} shadows />
      <SolarArray materials={panelMats} cols={6} rows={3} spacingZ={2.2} position={[-2.2, 6.8, -0.5]} shadows />
      <Landscape m={m} shadows lite={lite} />

      <EnergyFlow paths={ROOF_TO_INVERTER} count={full ? 220 : 80} intensity={flowRoof} size={full ? 0.26 : 0.34} />
      <EnergyFlow paths={INVERTER_TO_HOME} count={full ? 90 : 36} intensity={flowHome} size={full ? 0.28 : 0.36} />

      <Effects tier={tier} vignette={0.55} ao={ao} />
    </>
  )
}

/**
 * Hero canvas. `fx.current` = { progress: 0…1 hero scroll, intro: 0…1 reveal }.
 * Rendering pauses when `active` is false (hero scrolled out of view).
 */
export default function HeroScene({ fx, tier, active, onReady }) {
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
      gl={{ antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false }}
      camera={{ fov: 32, near: 0.5, far: 800, position: [-30, 5, 60] }}
      onCreated={({ gl }) => gl.setClearColor('#050908')}
    >
      <PerformanceMonitor flipflops={3} onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} onFallback={() => setDpr(1)} />
      <Suspense fallback={null}>
        <Scene fx={fx} tier={tier} ao={ao} />
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}

/** Fires once everything inside Suspense (textures, HDRI, models) has loaded. */
function Ready({ onReady }) {
  useEffect(() => {
    onReady?.()
  }, [onReady])
  return null
}
