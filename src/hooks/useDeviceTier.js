import { useEffect, useState } from 'react'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Decides how much 3D a device gets.
 *  - 'full'     desktop: shadows, more particles, DPR up to 2
 *  - 'lite'     phones/tablets: no shadows, fewer particles, DPR up to 1.5
 *  - 'fallback' no WebGL, reduced motion, data saver or very low-end hardware:
 *               static illustration, no WebGL at all
 */
export function getDeviceTier() {
  if (typeof window === 'undefined') return 'fallback'
  // manual override for testing: ?3d=off | ?3d=lite | ?3d=full
  const forced = new URLSearchParams(window.location.search).get('3d')
  if (forced === 'off') return 'fallback'
  if (forced === 'lite' || forced === 'full') return forced
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const saveData = navigator.connection?.saveData === true
  const lowEnd = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2
  if (reduced || saveData || lowEnd || !hasWebGL()) return 'fallback'
  const small = window.matchMedia('(max-width: 900px)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  return small || coarse ? 'lite' : 'full'
}

/** True on integrated / software GPUs, where ambient occlusion costs too much. */
export function isModestGPU() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl')
    const ext = gl && gl.getExtension('WEBGL_debug_renderer_info')
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return /intel|uhd|iris|hd graphics|swiftshader|llvmpipe|basic render|mali|adreno|powervr/i.test(name)
  } catch {
    return true
  }
}

export function useDeviceTier() {
  const [tier] = useState(getDeviceTier)
  return tier
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}
