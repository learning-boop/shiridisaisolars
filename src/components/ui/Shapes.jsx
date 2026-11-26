/*
 * Decorative shapes for section backgrounds: circles, rings, dashed rings,
 * dot grids, half and quarter circles, triangles, plus signs, squiggles,
 * a small sun and rounded squares — in the brand colours.
 *
 * <Decor set="solutions" /> drops a preset arrangement into a section. The section
 * must be `relative` with overflow clipped, and its content `relative` so it sits
 * above the shapes. Shapes drift gently (float / slow spin) and some move with
 * scroll via [data-parallax]; reduced-motion visitors get them still.
 * Presets keep shapes near the edges so they never sit behind text.
 */

const TONES = {
  sun: '#facc15',
  amber: '#f0a818',
  solar: '#1e40af',
  sky: '#3b82f6',
  leaf: '#16a34a',
  white: '#ffffff',
  navy: '#0b1f4d',
}

export function Shape({ kind, tone = 'sun', size = 64, opacity = 1, motion, className = '', style }) {
  const c = TONES[tone] || tone
  const anim = motion === 'spin' ? 'shape-spin' : motion === 'spin-rev' ? 'shape-spin shape-rev' : motion === 'float' ? 'shape-float' : motion === 'float-slow' ? 'shape-float shape-slow' : ''
  const common = { width: size, height: size, viewBox: '0 0 100 100', className: anim, style: { opacity, overflow: 'visible' }, 'aria-hidden': true }

  const body = (() => {
    switch (kind) {
      case 'circle':
        return <circle cx="50" cy="50" r="50" fill={c} />
      case 'ring':
        return <circle cx="50" cy="50" r="44" fill="none" stroke={c} strokeWidth="8" />
      case 'ring-thin':
        return <circle cx="50" cy="50" r="48" fill="none" stroke={c} strokeWidth="2" />
      case 'ring-dashed':
        return <circle cx="50" cy="50" r="46" fill="none" stroke={c} strokeWidth="3" strokeDasharray="6 9" strokeLinecap="round" />
      case 'rings':
        return (
          <g fill="none" stroke={c} strokeWidth="2">
            <circle cx="50" cy="50" r="48" />
            <circle cx="50" cy="50" r="34" />
            <circle cx="50" cy="50" r="20" />
          </g>
        )
      case 'half':
        return <path d="M0 50a50 50 0 0 1 100 0z" fill={c} />
      case 'quarter':
        return <path d="M0 0h100a100 100 0 0 1-100 100z" fill={c} />
      case 'dots':
        return (
          <g fill={c}>
            {Array.from({ length: 25 }).map((_, i) => (
              <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="3.4" />
            ))}
          </g>
        )
      case 'triangle':
        return <path d="M50 8l42 76H8z" fill="none" stroke={c} strokeWidth="7" strokeLinejoin="round" />
      case 'plus':
        return <path d="M50 12v76M12 50h76" stroke={c} strokeWidth="14" strokeLinecap="round" />
      case 'squiggle':
        return <path d="M4 60c12-24 24-24 36 0s24 24 36 0 18-24 20-12" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" />
      case 'sun':
        return (
          <g fill={c}>
            <circle cx="50" cy="50" r="20" />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x="47" y="4" width="6" height="18" rx="3" transform={`rotate(${i * 30} 50 50)`} />
            ))}
          </g>
        )
      case 'square':
        return <rect x="14" y="14" width="72" height="72" rx="16" fill="none" stroke={c} strokeWidth="7" transform="rotate(18 50 50)" />
      default:
        return null
    }
  })()

  return (
    <span className={`absolute ${className}`} style={style}>
      <svg {...common}>{body}</svg>
    </span>
  )
}

/* Positioned arrangements per section. `p` = parallax strength (scroll drift). */
const SETS = {
  solutions: [
    { kind: 'rings', tone: 'sun', size: 200, opacity: 0.35, motion: 'spin', className: '-top-28 -left-28' },
    { kind: 'dots', tone: 'solar', size: 100, opacity: 0.18, className: 'top-5 right-[2%] max-md:hidden' },
    { kind: 'half', tone: 'sun', size: 90, opacity: 0.5, motion: 'float', className: 'bottom-10 -left-6 rotate-90' },
    { kind: 'plus', tone: 'sky', size: 26, opacity: 0.35, motion: 'float-slow', className: 'top-[46%] right-[2%] max-md:hidden' },
    { kind: 'circle', tone: 'amber', size: 16, opacity: 0.6, motion: 'float', className: 'top-16 left-[58%] max-lg:hidden' },
  ],
  why: [
    { kind: 'ring-dashed', tone: 'sun', size: 240, opacity: 0.35, motion: 'spin', className: '-top-36 -left-24' },
    { kind: 'dots', tone: 'solar', size: 100, opacity: 0.14, className: 'top-16 right-[3%] max-md:hidden' },
    { kind: 'triangle', tone: 'amber', size: 40, opacity: 0.35, motion: 'spin-rev', className: 'bottom-16 right-[4%] max-md:hidden' },
    { kind: 'circle', tone: 'leaf', size: 16, opacity: 0.5, motion: 'float', className: 'top-[44%] left-[2%] max-lg:hidden' },
    { kind: 'squiggle', tone: 'sky', size: 80, opacity: 0.25, motion: 'float-slow', className: 'bottom-10 left-[3%] max-md:hidden' },
  ],
  energy: [
    { kind: 'sun', tone: 'sun', size: 96, opacity: 0.55, motion: 'spin', className: 'top-14 right-[6%] max-md:right-2 max-md:top-6 max-md:scale-75' },
    { kind: 'ring-thin', tone: 'solar', size: 180, opacity: 0.18, className: 'top-24 -left-16', p: 0.18 },
    { kind: 'squiggle', tone: 'leaf', size: 90, opacity: 0.35, motion: 'float', className: 'top-40 left-[7%] max-md:hidden' },
    { kind: 'quarter', tone: 'sun', size: 120, opacity: 0.22, className: 'bottom-0 right-0 rotate-180' },
    { kind: 'plus', tone: 'amber', size: 22, opacity: 0.5, motion: 'float-slow', className: 'bottom-24 left-[3%] max-md:hidden' },
  ],
  process: [
    { kind: 'ring-dashed', tone: 'sun', size: 220, opacity: 0.3, motion: 'spin', className: '-top-28 -right-24' },
    { kind: 'dots', tone: 'solar', size: 90, opacity: 0.16, className: 'bottom-6 left-[2%] max-lg:hidden' },
    { kind: 'triangle', tone: 'amber', size: 34, opacity: 0.4, motion: 'spin-rev', className: 'top-10 left-[44%] max-lg:hidden' },
    { kind: 'half', tone: 'sky', size: 80, opacity: 0.12, motion: 'float-slow', className: 'bottom-10 -right-4 -rotate-90 max-lg:hidden' },
  ],
  calculator: [
    { kind: 'circle', tone: 'sun', size: 260, opacity: 0.35, className: '-top-28 -right-24', p: 0.12 },
    { kind: 'ring', tone: 'amber', size: 80, opacity: 0.4, motion: 'float', className: 'bottom-14 left-[4%] max-md:hidden' },
    { kind: 'triangle', tone: 'solar', size: 40, opacity: 0.18, motion: 'spin-rev', className: 'top-24 left-[8%] max-md:hidden' },
    { kind: 'squiggle', tone: 'solar', size: 80, opacity: 0.18, motion: 'float-slow', className: 'bottom-10 right-[6%] max-md:hidden' },
  ],
  subsidy: [
    { kind: 'rings', tone: 'white', size: 240, opacity: 0.08, motion: 'spin', className: '-bottom-24 -left-20', p: 0.15 },
    { kind: 'half', tone: 'sun', size: 110, opacity: 0.22, motion: 'float-slow', className: 'top-20 -right-8 -rotate-90' },
    { kind: 'plus', tone: 'sun', size: 24, opacity: 0.6, motion: 'float', className: 'top-12 left-[1.5%] max-xl:hidden' },
    { kind: 'dots', tone: 'sun', size: 90, opacity: 0.18, className: 'bottom-12 right-[5%] max-md:hidden', p: 0.2 },
  ],
  projects: [
    { kind: 'square', tone: 'sun', size: 70, opacity: 0.45, motion: 'spin', className: 'top-20 right-[5%]' },
    { kind: 'circle', tone: 'sky', size: 180, opacity: 0.08, className: 'top-[38%] -left-24', p: 0.15 },
    { kind: 'ring-dashed', tone: 'leaf', size: 90, opacity: 0.35, motion: 'spin-rev', className: 'bottom-16 right-[3%] max-md:hidden' },
    { kind: 'dots', tone: 'amber', size: 80, opacity: 0.3, className: 'top-16 left-[3%] max-md:hidden' },
  ],
  testimonials: [
    { kind: 'circle', tone: 'sun', size: 150, opacity: 0.35, className: '-top-12 -left-10', p: 0.15 },
    { kind: 'ring', tone: 'solar', size: 110, opacity: 0.15, motion: 'float-slow', className: 'bottom-10 -right-8' },
    { kind: 'triangle', tone: 'amber', size: 36, opacity: 0.45, motion: 'spin', className: 'top-16 right-[8%] max-md:hidden' },
  ],
  about: [
    { kind: 'sun', tone: 'amber', size: 70, opacity: 0.35, motion: 'spin', className: 'top-6 left-[1%] max-xl:hidden' },
    { kind: 'quarter', tone: 'sun', size: 160, opacity: 0.25, className: '-bottom-2 -right-2 rotate-180' },
    { kind: 'ring-thin', tone: 'solar', size: 130, opacity: 0.18, className: 'top-[30%] -right-12', p: 0.2 },
    { kind: 'plus', tone: 'leaf', size: 22, opacity: 0.4, motion: 'float', className: 'bottom-20 left-[45%] max-lg:hidden' },
  ],
  faq: [
    { kind: 'rings', tone: 'solar', size: 200, opacity: 0.1, motion: 'spin-rev', className: '-bottom-20 -left-16' },
    { kind: 'circle', tone: 'sun', size: 18, opacity: 0.7, motion: 'float', className: 'top-24 right-[6%] max-md:hidden' },
    { kind: 'squiggle', tone: 'amber', size: 80, opacity: 0.35, motion: 'float-slow', className: 'top-14 right-[14%] max-lg:hidden' },
  ],
  contact: [
    { kind: 'ring-dashed', tone: 'white', size: 300, opacity: 0.12, motion: 'spin', className: '-bottom-48 -right-48' },
    { kind: 'dots', tone: 'sun', size: 100, opacity: 0.22, className: 'top-16 right-[6%] max-md:hidden', p: 0.2 },
    { kind: 'triangle', tone: 'sun', size: 40, opacity: 0.35, motion: 'spin-rev', className: 'bottom-20 left-[4%] max-md:hidden' },
  ],
  cta: [
    { kind: 'rings', tone: 'white', size: 200, opacity: 0.35, motion: 'spin', className: '-top-32 -right-32' },
    { kind: 'circle', tone: 'white', size: 70, opacity: 0.3, motion: 'float', className: '-bottom-8 left-[30%] max-md:hidden' },
    { kind: 'plus', tone: 'navy', size: 22, opacity: 0.25, motion: 'float-slow', className: 'top-8 left-[46%] max-lg:hidden' },
  ],
}

/* Phones: content runs full width, so each section shows one small accent tucked
   into a top corner (inside the section's top padding) instead of the full set. */
const PHONE_SIDE = { solutions: 'right', process: 'right', why: 'left', energy: 'left', calculator: 'left', subsidy: 'right', projects: 'left', testimonials: 'right', about: 'right', faq: 'left', contact: 'right' }

export default function Decor({ set, className = '' }) {
  const items = SETS[set] || []
  const lead = items[0]
  const side = PHONE_SIDE[set] === 'left' ? '-left-10' : '-right-10'
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {items.map(({ p, className: cls = '', ...it }, i) =>
        p ? (
          <span key={i} className="absolute inset-0 max-md:hidden" data-parallax={p}>
            <Shape {...it} className={cls} />
          </span>
        ) : (
          <Shape key={i} {...it} className={`${cls} max-md:hidden`} />
        ),
      )}
      {lead && set !== 'cta' && (
        <Shape
          kind={lead.kind}
          tone={lead.tone}
          size={76}
          opacity={Math.min(0.45, lead.opacity * 1.3)}
          motion="spin"
          className={`-top-9 ${side} md:hidden`}
        />
      )}
    </div>
  )
}
