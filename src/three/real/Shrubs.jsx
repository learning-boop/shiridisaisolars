import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { MODELS } from './assets'

/** Normalise a loaded model: sit it on y=0, scale to 1 m tall, set shadows. */
function useNormalised(url, shadows) {
  const { scene } = useGLTF(url)
  return useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const wrap = new THREE.Group()
    const norm = new THREE.Group()
    const inner = scene.clone(true)
    inner.position.set(-(box.min.x + size.x / 2), -box.min.y, -(box.min.z + size.z / 2))
    norm.add(inner)
    norm.scale.setScalar(1 / size.y)
    wrap.add(norm)
    wrap.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = shadows
        o.receiveShadow = shadows
        if (o.material) o.material.envMapIntensity = 0.8
      }
    })
    return wrap
  }, [scene, shadows])
}

/** Photo-scanned shrubs (Poly Haven, CC0). `items` = [[x, z, height, rotY, variant], ...] */
export default function Shrubs({ items, shadows = false }) {
  const a = useNormalised(MODELS.shrubA, shadows)
  const b = useNormalised(MODELS.shrubB, shadows)
  return (
    <group>
      {items.map(([x, z, h, ry, v], i) => (
        <primitive key={i} object={(v ? b : a).clone(true)} position={[x, 0, z]} rotation={[0, ry, 0]} scale={h} />
      ))}
    </group>
  )
}

useGLTF.preload(MODELS.shrubA)
useGLTF.preload(MODELS.shrubB)
