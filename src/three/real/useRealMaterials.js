import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { texSet } from './assets'
import { getInteriorTexture } from '../textures'

function prep(set, { color = true, anisotropy = 8 } = {}) {
  Object.entries(set).forEach(([k, t]) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.anisotropy = anisotropy
    t.colorSpace = k === 'map' && color ? THREE.SRGBColorSpace : THREE.NoColorSpace
    t.needsUpdate = true
  })
  return set
}

/** PBR material from a Poly Haven set (arm = AO / roughness / metalness packed in R/G/B). */
function pbr(set, opts = {}) {
  return new THREE.MeshStandardMaterial({
    map: set.map,
    normalMap: set.normalMap,
    aoMap: set.arm,
    roughnessMap: set.arm,
    metalnessMap: set.arm,
    metalness: 0,
    roughness: 1,
    aoMapIntensity: 1,
    ...opts,
  })
}

/**
 * Photo-textured materials shared by the hero and the "how it works" scenes.
 * Textures load through Suspense, so the canvas appears once they are ready.
 */
export function useRealMaterials(lite) {
  const plaster = useTexture(texSet('plaster', lite))
  const planks = useTexture(texSet('planks', lite))
  const grass = useTexture(texSet('grass', lite))
  const pavers = useTexture(texSet('pavers', lite))

  return useMemo(() => {
    const a = lite ? 4 : 8
    prep(plaster, { anisotropy: a })
    prep(planks, { anisotropy: a })
    prep(grass, { anisotropy: a })
    prep(pavers, { anisotropy: a })

    // vertical timber cladding: rotate the plank texture 90°
    const vPlanks = Object.fromEntries(
      Object.entries(planks).map(([k, t]) => {
        const c = t.clone()
        c.rotation = Math.PI / 2
        c.center.set(0.5, 0.5)
        c.needsUpdate = true
        return [k, c]
      }),
    )

    return {
      // warm white render
      plaster: pbr(plaster, { color: new THREE.Color('#f4f1ea'), normalScale: new THREE.Vector2(0.6, 0.6) }),
      // roof slabs / parapets: slightly greyer
      slab: pbr(plaster, { color: new THREE.Color('#d9d6cf'), normalScale: new THREE.Vector2(0.8, 0.8) }),
      plinth: pbr(plaster, { color: new THREE.Color('#5d605c'), normalScale: new THREE.Vector2(1, 1) }),
      // weathered planks tinted to warm teak
      timber: pbr(vPlanks, { color: new THREE.Color('#b07a4f'), normalScale: new THREE.Vector2(1.2, 1.2) }),
      door: pbr(vPlanks, { color: new THREE.Color('#7a4e30') }),
      grass: pbr(grass, { color: new THREE.Color('#b9d49a'), normalScale: new THREE.Vector2(1.2, 1.2) }),
      pavers: pbr(pavers, { color: new THREE.Color('#c9c4bb') }),
      coping: new THREE.MeshStandardMaterial({ color: '#e9e6df', roughness: 0.55 }),
      frame: new THREE.MeshStandardMaterial({ color: '#1d201f', roughness: 0.35, metalness: 0.6 }),
      metal: new THREE.MeshStandardMaterial({ color: '#c6ccd0', roughness: 0.3, metalness: 1 }),
      darkMetal: new THREE.MeshStandardMaterial({ color: '#3b403e', roughness: 0.45, metalness: 0.8 }),
      device: new THREE.MeshStandardMaterial({ color: '#eef0ee', roughness: 0.35, metalness: 0.05 }),
      led: new THREE.MeshBasicMaterial({ color: '#c5f26b', toneMapped: false }),
      // dark reflective glazing with a warm-lit interior behind it
      glass: new THREE.MeshPhysicalMaterial({
        color: '#0d1417',
        // roughness floors keep sun highlights finite in half-float buffers
        // (near-zero roughness under a strong sun overflows and blacks out bloom)
        roughness: 0.1,
        metalness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.09,
        envMapIntensity: 1.6,
        emissive: new THREE.Color('#ffb877'),
        emissiveMap: getInteriorTexture(),
        emissiveIntensity: 0,
      }),
      water: new THREE.MeshPhysicalMaterial({
        color: '#1f5a63',
        roughness: 0.1,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.4,
        transmission: 0,
      }),
      poolEdge: pbr(pavers, { color: new THREE.Color('#e6e2da') }),
    }
  }, [lite, plaster, planks, grass, pavers])
}
