import * as THREE from 'three'

/*
 * Textures drawn in code for things photo assets don't cover:
 * solar cells, lit window interiors, leaf clusters, bark and particle glow.
 */

const cache = {}

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const PANEL = { w: 512, h: 832, pad: 10, cols: 6, rows: 10 }

/**
 * Monocrystalline (mono-PERC) panel: near-black cells with chamfered corners,
 * so the white backsheet shows as small diamonds — the look of real panels.
 */
export function getPanelTexture() {
  if (cache.panel) return cache.panel
  const { w, h, pad, cols, rows } = PANEL
  const [c, g] = canvas(w, h)
  const rnd = seeded(7)
  g.fillStyle = '#c9ced2' // frame edge
  g.fillRect(0, 0, w, h)
  g.fillStyle = '#e8ebee' // white backsheet
  g.fillRect(pad, pad, w - pad * 2, h - pad * 2)
  const cw = (w - pad * 2) / cols
  const ch = (h - pad * 2) / rows
  const gap = 3
  const cut = cw * 0.13
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const x0 = pad + x * cw + gap / 2
      const y0 = pad + y * ch + gap / 2
      const x1 = x0 + cw - gap
      const y1 = y0 + ch - gap
      const v = 0.85 + rnd() * 0.3
      const grad = g.createLinearGradient(x0, y0, x1, y1)
      grad.addColorStop(0, `rgb(${16 * v},${22 * v},${40 * v})`)
      grad.addColorStop(1, `rgb(${9 * v},${12 * v},${24 * v})`)
      g.fillStyle = grad
      g.beginPath()
      g.moveTo(x0 + cut, y0)
      g.lineTo(x1 - cut, y0)
      g.lineTo(x1, y0 + cut)
      g.lineTo(x1, y1 - cut)
      g.lineTo(x1 - cut, y1)
      g.lineTo(x0 + cut, y1)
      g.lineTo(x0, y1 - cut)
      g.lineTo(x0, y0 + cut)
      g.closePath()
      g.fill()
      // busbars + fine fingers
      g.fillStyle = 'rgba(170,180,195,0.55)'
      for (let b = 1; b <= 4; b++) g.fillRect(x0 + ((x1 - x0) * b) / 5, y0 + 1, 1.2, y1 - y0 - 2)
      g.fillStyle = 'rgba(120,130,150,0.12)'
      for (let f = y0 + 4; f < y1; f += 4) g.fillRect(x0 + 1, f, x1 - x0 - 2, 0.6)
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  cache.panel = t
  return t
}

/** Normal map: cells sit slightly below the gaps; busbars are raised ridges. */
export function getPanelNormalTexture() {
  if (cache.panelN) return cache.panelN
  const { w, h, pad, cols, rows } = PANEL
  // height field
  const [hc, hg] = canvas(w, h)
  hg.fillStyle = '#ffffff'
  hg.fillRect(0, 0, w, h)
  const cw = (w - pad * 2) / cols
  const ch = (h - pad * 2) / rows
  hg.fillStyle = '#8a8a8a'
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) hg.fillRect(pad + x * cw + 2, pad + y * ch + 2, cw - 4, ch - 4)
  hg.fillStyle = '#b0b0b0'
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) for (let b = 1; b <= 4; b++) hg.fillRect(pad + x * cw + (cw * b) / 5, pad + y * ch + 3, 1.5, ch - 6)
  const src = hg.getImageData(0, 0, w, h).data
  const [c, g] = canvas(w, h)
  const out = g.createImageData(w, h)
  const H = (x, y) => src[(Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))) * 4] / 255
  const k = 2.2
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x - 1, y) - H(x + 1, y)) * k
      const dy = (H(x, y + 1) - H(x, y - 1)) * k
      const l = Math.hypot(dx, dy, 1)
      const i = (y * w + x) * 4
      out.data[i] = ((dx / l) * 0.5 + 0.5) * 255
      out.data[i + 1] = ((dy / l) * 0.5 + 0.5) * 255
      out.data[i + 2] = ((1 / l) * 0.5 + 0.5) * 255
      out.data[i + 3] = 255
    }
  }
  g.putImageData(out, 0, 0)
  const t = new THREE.CanvasTexture(c)
  t.anisotropy = 8
  cache.panelN = t
  return t
}

/** Warm interior seen through glazing: lit ceiling, darker floor, furniture silhouettes. */
export function getInteriorTexture() {
  if (cache.interior) return cache.interior
  const [c, g] = canvas(256, 256)
  const grad = g.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, '#ffffff')
  grad.addColorStop(0.18, '#c9a27a')
  grad.addColorStop(0.65, '#6b4c33')
  grad.addColorStop(1, '#1d140d')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  // pendant light glows
  ;[40, 128, 216].forEach((x) => {
    const r = g.createRadialGradient(x, 30, 0, x, 30, 60)
    r.addColorStop(0, 'rgba(255,255,255,0.9)')
    r.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = r
    g.fillRect(x - 60, 0, 120, 110)
  })
  // sofa / table / plant silhouettes
  g.fillStyle = 'rgba(20,12,6,0.85)'
  g.fillRect(30, 170, 90, 40)
  g.fillRect(25, 155, 20, 55)
  g.fillRect(150, 185, 60, 8)
  g.fillRect(165, 193, 6, 30)
  g.fillRect(195, 193, 6, 30)
  g.beginPath()
  g.ellipse(235, 165, 14, 30, 0, 0, Math.PI * 2)
  g.fill()
  // curtain edges
  g.fillStyle = 'rgba(255,240,220,0.35)'
  g.fillRect(0, 20, 14, 236)
  g.fillRect(242, 20, 14, 236)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  cache.interior = t
  return t
}

/** Leaf cluster on transparent background, for alpha-card tree canopies. */
export function getLeafTexture() {
  if (cache.leaf) return cache.leaf
  const [c, g] = canvas(256, 256)
  const rnd = seeded(31)
  for (let i = 0; i < 420; i++) {
    const a = rnd() * Math.PI * 2
    const r = Math.sqrt(rnd()) * 112
    const x = 128 + Math.cos(a) * r
    const y = 128 + Math.sin(a) * r
    const s = 5 + rnd() * 8
    const shade = 0.55 + rnd() * 0.6 - (r / 112) * 0.15
    g.fillStyle = `rgb(${Math.round(52 * shade)},${Math.round(92 * shade)},${Math.round(38 * shade)})`
    g.save()
    g.translate(x, y)
    g.rotate(rnd() * Math.PI)
    g.beginPath()
    g.ellipse(0, 0, s, s * 0.45, 0, 0, Math.PI * 2)
    g.fill()
    g.restore()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  cache.leaf = t
  return t
}

/** Bark: vertical streaks with noise. */
export function getBarkTexture() {
  if (cache.bark) return cache.bark
  const [c, g] = canvas(128, 256)
  const rnd = seeded(11)
  g.fillStyle = '#4a3a2c'
  g.fillRect(0, 0, 128, 256)
  for (let i = 0; i < 260; i++) {
    const v = 0.6 + rnd() * 0.6
    g.fillStyle = `rgba(${Math.round(70 * v)},${Math.round(56 * v)},${Math.round(42 * v)},0.8)`
    g.fillRect(rnd() * 128, rnd() * 256, 1 + rnd() * 3, 10 + rnd() * 60)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  cache.bark = t
  return t
}

/** Soft round sprite for energy particles. */
export function getGlowTexture() {
  if (cache.glow) return cache.glow
  const [c, g] = canvas(64, 64)
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.75)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  cache.glow = new THREE.CanvasTexture(c)
  return cache.glow
}
