import { useEffect, useRef } from 'react'

/*
 * Real drone footage played by scroll position (Apple-style).
 * Footage: "House with Solar Panels Drone Shot" by K Enagonio on Pexels
 * (pexels.com/video/house-with-solar-panels-drone-shot-15046856), free under
 * the Pexels licence. Converted to WebP frame sequences in public/media/hero.
 */
const SETS = {
  desktop: { dir: '/media/hero/d', count: 100 },
  mobile: { dir: '/media/hero/m', count: 72 },
}
const pad = (n) => String(n).padStart(3, '0')

/**
 * Draws the frame for `fx.current.progress` (0…1) onto a canvas, cover-fitted.
 * Frames load once, progressively (first frame first); until a frame arrives
 * the nearest loaded one is shown. `fx.current.intro` (0…1) drives a slow
 * push-in for the opening reveal. Drawing pauses while `active` is false.
 */
export default function ScrollFrames({ fx, active, onReady }) {
  const canvas = useRef(null)
  const store = useRef(null)
  const readyCb = useRef(onReady)
  useEffect(() => {
    readyCb.current = onReady
  }, [onReady])

  // load frames once
  useEffect(() => {
    const set = window.matchMedia('(max-width: 767px)').matches ? SETS.mobile : SETS.desktop
    const s = { set, frames: new Array(set.count), loaded: new Array(set.count).fill(false), cancelled: false }
    store.current = s
    const load = (i) =>
      new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          s.frames[i] = img
          s.loaded[i] = true
          resolve()
        }
        img.onerror = resolve
        img.src = `${set.dir}/${pad(i + 1)}.webp`
      })
    ;(async () => {
      await load(0)
      if (s.cancelled) return
      readyCb.current?.()
      const queue = Array.from({ length: set.count - 1 }, (_, i) => i + 1)
      const worker = async () => {
        while (queue.length && !s.cancelled) await load(queue.shift())
      }
      await Promise.all([worker(), worker(), worker(), worker()])
    })()
    return () => {
      s.cancelled = true
    }
  }, [])

  // draw loop, only while the hero is on screen
  useEffect(() => {
    if (!active) return
    const el = canvas.current
    const ctx = el.getContext('2d')
    let w = 0
    let h = 0
    let smooth = fx.current.progress
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = el.clientWidth
      h = el.clientHeight
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingQuality = 'high'
    }

    const nearest = (s, i) => {
      for (let d = 0; d < s.set.count; d++) {
        if (i - d >= 0 && s.loaded[i - d]) return i - d
        if (i + d < s.set.count && s.loaded[i + d]) return i + d
      }
      return -1
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const s = store.current
      if (!s || !w) return
      // a little inertia so scrubbing feels like a camera move, not a flipbook
      smooth += (fx.current.progress - smooth) * 0.14
      const i = nearest(s, Math.round(Math.min(1, Math.max(0, smooth)) * (s.set.count - 1)))
      if (i < 0) return
      const img = s.frames[i]
      const zoom = 1.14 - fx.current.intro * 0.1 + smooth * 0.05
      const k = Math.max(w / img.width, h / img.height) * zoom
      const dw = img.width * k
      const dh = img.height * k
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [fx, active])

  return <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden="true" />
}
