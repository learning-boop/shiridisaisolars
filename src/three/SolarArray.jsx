import { useMemo } from 'react'
import * as THREE from 'three'
import { getPanelNormalTexture, getPanelTexture } from './textures'

const PANEL_W = 1.04
const PANEL_L = 1.72
const panelGeo = new THREE.BoxGeometry(PANEL_W, 0.035, PANEL_L)
const railGeo = new THREE.BoxGeometry(1, 0.045, 0.06)
const legGeo = new THREE.BoxGeometry(0.045, 1, 0.045)

/**
 * Panel materials: tempered glass over mono cells (clearcoat reflects the sky),
 * brushed-aluminium frame, plus a sweeping sunlight glint added in the shader.
 * `uniforms` = { uTime: {value}, uGlint: {value} } and is shared per scene.
 */
export function usePanelMaterials(uniforms) {
  return useMemo(() => {
    const face = new THREE.MeshPhysicalMaterial({
      map: getPanelTexture(),
      normalMap: getPanelNormalTexture(),
      normalScale: new THREE.Vector2(0.35, 0.35),
      metalness: 0.15,
      roughness: 0.38,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.25,
    })
    face.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime
      shader.uniforms.uGlint = uniforms.uGlint
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nuniform float uTime;\nuniform float uGlint;')
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          float sweep = mod(uTime * 2.6, 36.0) - 18.0;
          float d = (vWPos.x * 0.8 + vWPos.z * 0.6) - sweep;
          float band = exp(-d * d * 0.5);
          totalEmissiveRadiance += vec3(1.0, 0.9, 0.7) * band * 1.4 * uGlint;`,
        )
    }
    face.customProgramCacheKey = () => 'panel-glint-phys'
    const frame = new THREE.MeshStandardMaterial({ color: '#c9ced2', metalness: 1, roughness: 0.32 })
    // BoxGeometry face order: +x, -x, +y (top), -y, +z, -z
    return [frame, frame, face, frame, frame, frame]
  }, [uniforms])
}

const rackMat = new THREE.MeshStandardMaterial({ color: '#8d9599', metalness: 0.9, roughness: 0.4 })

/** A grid of tilted panels on aluminium racking. Panels face +z (towards the sun side). */
export default function SolarArray({ materials, cols = 3, rows = 2, spacingX = 1.07, spacingZ = 2.1, tilt = 0.22, shadows = false, ...props }) {
  const rowsArr = useMemo(() => Array.from({ length: rows }, (_, r) => (r - (rows - 1) / 2) * spacingZ), [rows, spacingZ])
  const colsArr = useMemo(() => Array.from({ length: cols }, (_, c) => (c - (cols - 1) / 2) * spacingX), [cols, spacingX])
  const width = cols * spacingX
  const half = (PANEL_L / 2) * Math.cos(tilt)
  const rise = Math.sin(tilt) * PANEL_L
  const front = 0.14
  const back = front + rise
  return (
    <group {...props}>
      {rowsArr.map((z) => (
        <group key={z} position={[0, 0, z]}>
          {/* front + back rails */}
          <mesh geometry={railGeo} material={rackMat} position={[0, front - 0.03, half - 0.08]} scale={[width, 1, 1]} castShadow={shadows} />
          <mesh geometry={railGeo} material={rackMat} position={[0, back - 0.03, -half + 0.08]} scale={[width, 1, 1]} castShadow={shadows} />
          {/* legs at each end */}
          {[-width / 2 + 0.1, width / 2 - 0.1].map((x) => (
            <group key={x}>
              <mesh geometry={legGeo} material={rackMat} position={[x, front / 2, half - 0.08]} scale={[1, front, 1]} />
              <mesh geometry={legGeo} material={rackMat} position={[x, back / 2, -half + 0.08]} scale={[1, back, 1]} castShadow={shadows} />
            </group>
          ))}
          {colsArr.map((x) => (
            <mesh
              key={x}
              geometry={panelGeo}
              material={materials}
              position={[x, front + rise / 2 + 0.02, 0]}
              rotation={[tilt, 0, 0]}
              castShadow={shadows}
              receiveShadow={shadows}
            />
          ))}
        </group>
      ))}
    </group>
  )
}
