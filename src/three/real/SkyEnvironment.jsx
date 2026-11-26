import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { Environment, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { SKY } from './assets'

/**
 * Real sky: the HDRI lights the scene and fills every reflection (glass, panels,
 * water); a sharper JPG of the same sky is shown as the visible background.
 * `background={false}` keeps the canvas transparent (used by the small diorama).
 */
export default function SkyEnvironment({ lite = false, background = true, intensity = 1 }) {
  const scene = useThree((s) => s.scene)
  const bg = useTexture(SKY.background(lite))

  useEffect(() => {
    if (!background) return
    bg.mapping = THREE.EquirectangularReflectionMapping
    bg.colorSpace = THREE.SRGBColorSpace
    bg.needsUpdate = true
    scene.background = bg
    return () => {
      scene.background = null
    }
  }, [bg, scene, background])

  return <Environment files={SKY.hdr} environmentIntensity={intensity} />
}
