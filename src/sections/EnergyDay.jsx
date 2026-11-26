import { useEffect, useRef, useState } from 'react'
import SectionHeader from '../components/ui/SectionHeader'
import { useInView } from '../hooks/useInView'
import { howSolarWorks } from '../data/site'
import Decor from '../components/ui/Shapes'

/*
 * "A day in your solar home": real photos of the same home at different times
 * of day, crossfaded as the sun moves, with energy flows drawn on the real
 * panel → conduit → inverter → home route.
 *
 * Controls: drag the sun along the arc in the sky (or use arrow keys on it), or tap
 * Sunrise / Noon / Sunset / Night. Numbered markers 1–4 on the photo match the
 * four step cards; hovering either lights up the other. An optional battery
 * switch shows what a 5 kWh battery (with a hybrid inverter) would change.
 *
 * Wide (tablet/desktop): day, dawn, golden-hour and night renders aligned to
 * one frame (941 × 549). The original midday photo was warped into this
 * frame with a feature-matched homography; overlay points were mapped the same way.
 * Tall (phones): the portrait midday photo plus an aligned evening render; dawn,
 * dusk and night are graded from the evening render.
 *
 * Energy figures are an illustrative model of a typical 3 kW home system in
 * Andhra Pradesh / Telangana (about 2.25 kW at noon, ~13.5 kWh a day, i.e. ~4.5 units
 * per kW per day) and are labelled as such on the page. Export and import pass
 * through the DISCOM's two-way net meter. The earlier layout is saved as
 * asset-sources/EnergyDay.before-redesign.jsx.txt.
 */
const g = (h, c, w) => Math.exp(-((h - c) ** 2) / (2 * w * w))
const gen = (h) => (h > 6.25 && h < 18.25 ? 2.25 * Math.sin((Math.PI * (h - 6.25)) / 12) ** 2 : 0)
const load = (h) => 0.35 + 0.7 * g(h, 8, 1.2) + 0.4 * g(h, 13, 2.5) + 1.3 * g(h, 20, 1.6)

/* illustrative home battery: 5 kWh, keeps 10% in reserve, 2.5 kW max charge/discharge */
const BATT = { cap: 5, reserve: 0.5, rate: 2.5 }

const H0 = 5 // timeline start (5 AM)
const H1 = 23 // timeline end (11 PM)
const QUICK = [
  ['Sunrise', 6.5],
  ['Noon', 12],
  ['Sunset', 18],
  ['Night', 20],
]

/* Which photo shows at which hour; the scene crossfades between neighbours. */
const TIMELINE = [
  [5, 'night'],
  [6.3, 'dawn'],
  [8.5, 'day'],
  [16, 'day'],
  [17.8, 'golden'],
  [18.9, 'dusk'],
  [20, 'night'],
  [23, 'night'],
]

/*
 * Per-layout scene data, in the photo's own pixels. `marks` are the numbered
 * markers [x, y, label side]; `battery` is where the battery chip sits.
 */
const SCENES = {
  wide: {
    W: 941,
    H: 549,
    view: '0 0 941 549',
    box: 'aspect-[941/549] lg:aspect-auto lg:min-h-[32rem]',
    arc: 'inset-x-[7%] top-[5%] h-[32%]',
    ui: 0.58,
    mk: 1,
    frames: {
      day: { src: '/media/day/wide-day.webp' },
      dawn: { src: '/media/day/wide-dawn.webp' },
      golden: { src: '/media/day/wide-golden.webp' },
      dusk: { src: '/media/day/wide-dawn.webp', tint: '#3a4a9a', tintA: 0.22 }, // blue hour, lights on
      night: { src: '/media/day/wide-night.webp' },
    },
    stars: [],
    panels: '272.5,134.8 668.7,87.5 716.3,33.5 325.7,93.1',
    flowRoof: 'M658.4 85.2 C703.9 86.6 738.0 88.0 747.1 103.9 L748.6 337.5',
    flowHome: 'M726.0 369.5 C687.6 375.0 642.2 371.5 602.5 362.4',
    flowGrid: 'M754.3 355.0 C806.2 350.6 851.3 344.0 902.0 335.2',
    marks: { capture: [342, 122, 'end'], convert: [742, 356, 'end'], power: [560, 212, 'end'], export: [785, 300, 'end'] },
    battery: [700, 405],
  },
  tall: {
    W: 941,
    H: 1672,
    view: '0 172 941 1176',
    box: 'aspect-[4/5]',
    arc: 'inset-x-[9%] top-[3%] h-[14%]',
    ui: 2.1,
    mk: 2.1,
    frames: {
      day: { src: '/media/day/tall-day.webp' },
      golden: { src: '/media/day/tall-evening.webp' },
      dawn: { src: '/media/day/tall-evening.webp', tint: '#5d6cb4', tintA: 0.28 },
      dusk: { src: '/media/day/tall-evening.webp', tint: '#2b387a', tintA: 0.38 },
      night: { src: '/media/day/tall-evening.webp', tint: '#0f1c48', tintA: 0.62 },
    },
    stars: [[330, 220], [420, 280], [520, 230], [640, 250], [700, 330], [760, 240], [560, 350], [380, 340], [470, 200], [820, 290]],
    panels: '218,537 775,452 800,380 300,462',
    flowRoof: 'M760 456 C800 458 818 470 822 505 L822 895',
    flowHome: 'M800 945 C740 952 690 946 636 935',
    flowGrid: 'M846 928 C880 930 905 950 938 975',
    marks: { capture: [470, 470, 'start'], convert: [822, 925, 'end'], power: [565, 648, 'end'], export: [880, 1040, 'end'] },
    battery: [620, 1094],
  },
}

const MARK_LABEL = { capture: 'Solar panels', convert: 'Inverter', power: 'Your home', export: 'Net meter & grid' }

function useScene() {
  const query = '(max-width: 767px)'
  const [tall, setTall] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setTall(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return tall ? SCENES.tall : SCENES.wide
}

/** Frame weights for an hour: the two neighbouring photos and the blend between them. */
function blend(h) {
  for (let i = 0; i < TIMELINE.length - 1; i++) {
    const [h0, a] = TIMELINE[i]
    const [h1, b] = TIMELINE[i + 1]
    if (h >= h0 && h <= h1) {
      const t = (h - h0) / (h1 - h0)
      return { a, b, t: t * t * (3 - 2 * t) }
    }
  }
  return { a: 'night', b: 'night', t: 0 }
}

/** Power flows (kW) at hour t, given the battery's charge (kWh). grid > 0 = export. */
function flows(t, soc, battery) {
  const solar = gen(t)
  const use = load(t)
  const d = solar - use
  let charge = 0
  let discharge = 0
  if (battery) {
    if (d > 0) charge = Math.min(d, BATT.rate, Math.max(0, BATT.cap - soc) / 0.1)
    else discharge = Math.min(-d, BATT.rate, Math.max(0, soc - BATT.reserve) / 0.1)
  }
  const grid = d - charge + discharge
  return { solar, use, charge, discharge, grid }
}

/** Steps the day from 5 AM to hour h in 6-minute slices: battery charge and running totals. */
function simulate(h, battery) {
  let soc = BATT.reserve
  let made = 0
  let used = 0
  let exported = 0
  let imported = 0
  for (let t = H0; t < h; t += 0.1) {
    const dt = Math.min(0.1, h - t)
    const f = flows(t, soc, battery)
    soc = Math.min(BATT.cap, Math.max(BATT.reserve, soc + (f.charge - f.discharge) * dt))
    made += f.solar * dt
    used += f.use * dt
    if (f.grid > 0) exported += f.grid * dt
    else imported -= f.grid * dt
  }
  const now = flows(h, soc, battery)
  return { ...now, soc, made, exported, solarShare: used > 0 ? Math.min(1, (used - imported) / used) : 0 }
}

const clock = (h) => {
  let hh = Math.floor(h)
  let mm = Math.round(((h - hh) * 60) / 15) * 15
  if (mm === 60) {
    mm = 0
    hh += 1
  }
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  return `${h12}:${String(mm).padStart(2, '0')} ${hh < 12 || hh === 24 ? 'AM' : 'PM'}`
}

function phase(h, s, battery) {
  if (s.solar < 0.05)
    return {
      title: h < 12 ? 'Before sunrise' : 'After sunset',
      body:
        battery && s.discharge > 0.05
          ? 'The panels are resting. Your battery powers the evening with the sunshine it stored today.'
          : 'The panels are resting. Your home draws from the grid, using the units you exported in the day.',
    }
  if (s.solar > s.use)
    return {
      title: 'Peak sun',
      body: battery
        ? 'Solar runs your home. The surplus charges your battery first, then flows to the grid for bill credit.'
        : 'Solar runs your home, and the surplus flows out through the net meter, credited in your next bill.',
    }
  return {
    title: h < 12 ? 'Morning sun' : 'Evening sun',
    body: 'The panels are generating. Solar covers part of your load and the grid quietly tops up the rest.',
  }
}

/** The one number that matters right now. */
function headline(s, battery) {
  if (s.grid > 0.05) return { value: `${s.grid.toFixed(1)} kW`, label: 'exporting to the grid, credited in your bill', tone: 'text-leaf-500' }
  if (battery && s.charge > 0.05) return { value: `${s.charge.toFixed(1)} kW`, label: 'charging your battery', tone: 'text-sun-400' }
  if (battery && s.discharge > 0.05) return { value: `${s.discharge.toFixed(1)} kW`, label: 'from your battery', tone: 'text-emerald-300' }
  if (s.solar > 0.05) return { value: `${Math.round(Math.min(1, s.solar / s.use) * 100)}%`, label: "of your home's power is solar right now", tone: 'text-sun-400' }
  return { value: `${(-s.grid).toFixed(1)} kW`, label: 'from the grid, against your daytime credits', tone: 'text-sky-300' }
}

export default function EnergyDay({ reduced }) {
  const ref = useRef(null)
  const track = useRef(null)
  const drag = useRef(false)
  const visible = useInView(ref, { rootMargin: '100px' })
  const [h, setH] = useState(12)
  const [playing, setPlaying] = useState(!reduced)
  const [touched, setTouched] = useState(false)
  const [battery, setBattery] = useState(false)
  const [focus, setFocus] = useState(null)
  const S = useScene()
  const { W, H } = S
  const scene = useRef(null)
  const [fit, setFit] = useState(0)
  useEffect(() => {
    const el = scene.current
    if (!el) return
    const viewH = Number(S.view.split(' ')[3])
    const ro = new ResizeObserver(([e]) => setFit(Math.max(e.contentRect.width / W, e.contentRect.height / viewH)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [S, W])
  // markers and the battery chip stay the same size on screen (~38px circles)
  const k = fit ? 0.86 / fit : S.mk

  useEffect(() => {
    if (!playing || !visible) return
    let raf
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      setH((v) => (v + dt * 1.2 > H1 ? H0 : v + dt * 1.2))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, visible])

  const s = simulate(h, battery)
  const day = s.solar > 0.05
  const ph = phase(h, s, battery)
  const top = headline(s, battery)
  const glow = Math.min(1, s.solar / 2.25)
  const socPct = Math.round((s.soc / BATT.cap) * 100)
  const toHome = day || s.discharge > 0.05
  // which device steps are live right now
  const live = { capture: day, convert: toHome, power: true, export: Math.abs(s.grid) > 0.05 }
  const gridTone = s.grid > 0.05 ? 'leaf' : s.grid < -0.05 ? 'sky' : 'off'

  // crossfade: draw every frame (keeps them decoded), current pair on top
  const { a, b, t } = blend(h)
  const weight = (id) => (id === a && id === b ? 1 : id === b ? t : id === a ? 1 : 0)
  const order = Object.keys(S.frames).sort((x, y) => (x === b) - (y === b) || (x === a) - (y === a))
  const nightness = (a === 'night' ? 1 - t : 0) + (b === 'night' ? t : 0)

  // sun / moon position on the arc (a parabola through both ends of the day)
  const f = (h - H0) / (H1 - H0)
  const jump = (v) => {
    setPlaying(false)
    setTouched(true)
    setH(Math.min(H1, Math.max(H0, v)))
  }
  const fromPointer = (e) => {
    const r = track.current.getBoundingClientRect()
    jump(H0 + ((e.clientX - r.left) / r.width) * (H1 - H0))
  }
  const onKey = (e) => {
    const step = { ArrowLeft: -0.25, ArrowDown: -0.25, ArrowRight: 0.25, ArrowUp: 0.25, PageDown: -1, PageUp: 1 }[e.key]
    if (step) jump(h + step)
    else if (e.key === 'Home') jump(H0)
    else if (e.key === 'End') jump(H1)
    else return
    e.preventDefault()
  }

  const nodes = [
    { key: 'sun', label: 'Solar', value: s.solar, on: day, tone: 'sun', icon: <SunIcon className="size-4.5" /> },
    battery && {
      key: 'batt',
      label: 'Battery',
      value: s.charge > 0.05 ? s.charge : s.discharge,
      on: s.charge > 0.05 || s.discharge > 0.05,
      tone: 'emerald',
      icon: <BatteryIcon className="size-4.5" />,
    },
    { key: 'home', label: 'Home', value: s.use, on: true, tone: 'white', icon: <DeviceIcon name="power" className="size-4.5" /> },
    {
      key: 'grid',
      label: s.grid > 0.05 ? 'To grid' : s.grid < -0.05 ? 'From grid' : 'Grid',
      value: Math.abs(s.grid),
      on: gridTone !== 'off',
      tone: gridTone,
      icon: <DeviceIcon name="export" className="size-4.5" />,
    },
  ].filter(Boolean)

  return (
    <section id="how-it-works" ref={ref} className="relative overflow-hidden bg-gradient-to-b from-white via-paper to-white py-[clamp(4.5rem,10vw,8rem)]" aria-label="A day in your solar home">
      <Decor set="energy" />
      <div className="pointer-events-none absolute -top-24 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.16),transparent_65%)]" aria-hidden="true" />
      <div className="relative container-x">
        <SectionHeader
          align="center"
          eyebrow="How solar works"
          title="A day in your solar home."
          accent={[4, 5]}
          lead="Drag the sun across the sky, or tap a time of day, and watch where your electricity comes from and where it goes."
        />

        <div className="mt-12 grid overflow-hidden rounded-[2rem] bg-solar-950 shadow-[0_40px_90px_-35px_rgba(11,31,77,0.55)] ring-1 ring-solar-950/10 lg:grid-cols-12" data-reveal>
          {/* ── scene ── */}
          <div ref={scene} className={`relative overflow-hidden bg-solar-950 lg:col-span-8 ${S.box}`}>
            <svg viewBox={S.view} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" role="img" aria-label={`Solar home at ${clock(h)}: ${ph.title}`}>
              <defs>
                <linearGradient id="ed-glint" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#fff7d6" stopOpacity="1" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {order.map((id) => {
                const fr = S.frames[id]
                return (
                  <g key={id} opacity={weight(id)} style={{ isolation: 'isolate' }}>
                    <image href={fr.src} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
                    {fr.tint && <rect width={W} height={H} fill={fr.tint} opacity={fr.tintA} style={{ mixBlendMode: 'multiply' }} />}
                  </g>
                )
              })}

              {/* stars (phones; the wide night photo has its own) */}
              {S.stars.length > 0 && (
                <g opacity={nightness}>
                  {S.stars.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={(i % 3 ? 2 : 3) * S.ui} fill="#fff" opacity={0.85} />
                  ))}
                </g>
              )}

              {/* midday sun on the panels */}
              <polygon points={S.panels} fill="url(#ed-glint)" opacity={glow * 0.35} style={{ mixBlendMode: 'screen' }} />

              {/* energy flows along the real wiring route */}
              {day && <path d={S.flowRoof} className="ed-flow" stroke="#facc15" strokeWidth={9 * S.ui} fill="none" strokeLinecap="round" opacity={0.35 + glow * 0.65} />}
              {toHome && <path d={S.flowHome} className="ed-flow" stroke={day ? '#facc15' : '#6ee7b7'} strokeWidth={9 * S.ui} fill="none" strokeLinecap="round" />}
              {s.grid > 0.05 && <path d={S.flowGrid} className="ed-flow" stroke="#22c55e" strokeWidth={9 * S.ui} fill="none" strokeLinecap="round" />}
              {s.grid < -0.05 && <path d={S.flowGrid} className="ed-flow ed-rev" stroke="#60a5fa" strokeWidth={9 * S.ui} fill="none" strokeLinecap="round" />}

              {battery && <BatteryChip x={S.battery[0]} y={S.battery[1]} k={k} pct={socPct} charging={s.charge > 0.05} powering={s.discharge > 0.05} />}

              {/* numbered markers, matching the step cards below */}
              {howSolarWorks.map((step, i) => {
                const [x, y, side] = S.marks[step.key]
                return (
                  <Marker
                    key={step.key}
                    n={i + 1}
                    x={x}
                    y={y}
                    side={side}
                    k={k}
                    label={step.key === 'export' ? (s.grid < -0.05 ? 'Grid → net meter' : 'Net meter → grid') : MARK_LABEL[step.key]}
                    active={focus === step.key}
                    onEnter={() => setFocus(step.key)}
                    onLeave={() => setFocus(null)}
                  />
                )
              })}
            </svg>

            {/* sun / moon you can drag along the sky */}
            <div ref={track} className={`pointer-events-none absolute ${S.arc}`}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                <path d="M0 100 Q50 -100 100 100" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeDasharray="1 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Time of day"
                aria-valuemin={H0}
                aria-valuemax={H1}
                aria-valuenow={Math.round(h * 4) / 4}
                aria-valuetext={clock(h)}
                onKeyDown={onKey}
                onPointerDown={(e) => {
                  e.preventDefault()
                  drag.current = true
                  e.currentTarget.setPointerCapture(e.pointerId)
                  fromPointer(e)
                }}
                onPointerMove={(e) => drag.current && fromPointer(e)}
                onPointerUp={() => (drag.current = false)}
                onPointerCancel={() => (drag.current = false)}
                className={`pointer-events-auto absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none place-items-center rounded-full transition-colors duration-500 outline-none focus-visible:ring-4 focus-visible:ring-white/70 active:cursor-grabbing sm:size-12 ${
                  day
                    ? 'bg-sun-400 text-solar-950 shadow-[0_0_0_7px_rgba(250,204,21,0.28),0_0_34px_rgba(250,204,21,0.9)]'
                    : 'bg-slate-100 text-solar-900 shadow-[0_0_0_7px_rgba(255,255,255,0.15),0_0_26px_rgba(191,219,254,0.7)]'
                }`}
                style={{ left: `${f * 100}%`, top: `${(1 - 2 * f) ** 2 * 100}%` }}
              >
                {day ? <SunIcon className="size-6" /> : <MoonIcon className="size-5" />}
                <span className="pointer-events-none absolute top-full mt-2 rounded-full bg-white/95 px-2 py-0.5 text-[0.7rem] font-extrabold whitespace-nowrap text-solar-950 shadow">
                  {clock(h)}
                </span>
                {!touched && f < 0.7 && (
                  <span className="pointer-events-none absolute top-1/2 left-full ml-3 -translate-y-1/2 rounded-full bg-solar-950/85 px-2.5 py-1 text-[0.7rem] font-bold whitespace-nowrap text-white shadow ring-1 ring-white/20 max-sm:hidden">
                    ← Drag the sun →
                  </span>
                )}
              </div>
            </div>

            {/* quick times + play */}
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:bottom-4">
              <div className="flex gap-1 rounded-full bg-solar-950/75 p-1 ring-1 ring-white/15 backdrop-blur" role="group" aria-label="Jump to a time of day">
                {QUICK.map(([label, at]) => {
                  const on = Math.abs(h - at) < 0.75
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => jump(at)}
                      className={`rounded-full px-2.5 py-1.5 text-[0.72rem] font-bold transition-colors sm:px-3.5 sm:text-xs ${on ? 'bg-sun-400 text-solar-950' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setTouched(true)
                  setPlaying((p) => !p)
                }}
                aria-label={playing ? 'Pause the day' : 'Play the day'}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-solar-950 shadow-lg transition-colors hover:bg-sun-400 sm:size-10"
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="size-4 translate-x-px" fill="currentColor" aria-hidden="true">
                    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* ── readout ── */}
          <div className="relative flex flex-col gap-5 p-6 text-white md:p-7 lg:col-span-4">
            <div
              className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.22),transparent_65%)] transition-opacity duration-700"
              style={{ opacity: glow }}
              aria-hidden="true"
            />
            <div className="relative">
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-sun-400/15 px-3 py-1 text-xs font-bold tracking-[0.14em] text-sun-300 uppercase ring-1 ring-sun-400/30">
                <span className={`size-1.5 rounded-full ${day ? 'bg-sun-400' : 'bg-solar-500'}`} />
                {ph.title}
              </p>
              <p className="mt-3 min-h-[4.5rem] text-[0.93rem] leading-relaxed text-white/75">{ph.body}</p>
            </div>

            {/* the one number */}
            <div className="relative" aria-live="polite">
              <p className={`text-[2.75rem] leading-none font-extrabold tracking-tight tabular-nums transition-colors duration-500 ${top.tone}`}>{top.value}</p>
              <p className="mt-2 text-sm text-white/70">{top.label}</p>
            </div>

            {/* where the power is going */}
            <div className="relative flex items-stretch gap-1" aria-label="Power flow right now">
              {nodes.map((n, i) => (
                <div key={n.key} className="flex min-w-0 flex-1 items-center gap-1">
                  {i > 0 && (
                    <svg viewBox="0 0 12 24" className={`h-5 w-2.5 shrink-0 ${n.on || nodes[i - 1].on ? 'text-white/60' : 'text-white/20'}`} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                      <path d="M3 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  <FlowNode label={n.label} value={n.value} on={n.on} tone={n.tone} icon={n.icon} />
                </div>
              ))}
            </div>

            <p className="relative text-[0.8rem] leading-relaxed text-white/60">
              <span className="font-bold text-white/85">Today so far:</span> {s.made.toFixed(1)} kWh made · {s.exported.toFixed(1)} kWh exported ·{' '}
              {Math.round(s.solarShare * 100)}% of your power from solar
            </p>

            {/* battery switch */}
            <div className="relative rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className={`grid size-9 place-items-center rounded-xl transition-colors ${battery ? 'bg-emerald-400 text-solar-950' : 'bg-white/10 text-white/70'}`}>
                    <BatteryIcon className="size-5" />
                  </span>
                  <span>
                    <span id="ed-batt" className="block text-sm font-bold">
                      Add battery backup
                    </span>
                    <span className="block text-[0.72rem] text-white/55">5 kWh battery, illustrative</span>
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={battery}
                  aria-labelledby="ed-batt"
                  onClick={() => setBattery((v) => !v)}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${battery ? 'bg-emerald-400' : 'bg-white/20'}`}
                >
                  <span className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow transition-transform ${battery ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <p className="mt-3 text-[0.75rem] leading-relaxed text-white/60">
                {battery
                  ? 'With a battery and a hybrid inverter, essentials keep running during power cuts.'
                  : 'Without a battery, grid-tied systems switch off during power cuts for safety.'}
              </p>
            </div>

            <p className="relative mt-auto text-[0.7rem] leading-relaxed text-white/40">
              Illustration of a typical 3 kW home system in AP/Telangana (about 13 kWh on a sunny day). Actual generation depends on roof, season and usage.
            </p>
          </div>
        </div>

        {/* ── the devices, in order, lit up when they are working ── */}
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="How the system works, step by step">
          {howSolarWorks.map((step, i) => {
            const on = live[step.key]
            const hot = focus === step.key
            let label = on ? 'Working' : 'Idle'
            if (step.key === 'power') label = day ? 'Solar + grid' : battery && s.discharge > 0.05 ? 'On battery' : 'On grid'
            if (step.key === 'export') label = s.grid > 0.05 ? 'Exporting' : s.grid < -0.05 ? 'Importing' : 'Balanced'
            // each card takes the colour of its energy line on the photo
            const tone = step.key !== 'export' ? 'sun' : gridTone
            const T = TONES[tone]
            const short = step.key === 'convert' && battery ? 'A hybrid inverter turns DC into AC for your home and charges the battery.' : step.short
            return (
              <li
                key={step.key}
                data-reveal
                data-reveal-delay={i * 0.06}
                onMouseEnter={() => setFocus(step.key)}
                onMouseLeave={() => setFocus(null)}
                className={`relative overflow-hidden rounded-[1.5rem] bg-white p-6 ring-1 transition-shadow duration-500 ${
                  hot ? `${T.ring} shadow-[0_24px_50px_-24px_rgba(11,31,77,0.45)] ring-2` : on ? `${T.ringSoft} ${T.shadow}` : 'shadow-[0_12px_30px_-22px_rgba(15,23,42,0.3)] ring-line'
                }`}
              >
                <span className={`absolute inset-x-0 top-0 h-1.5 transition-opacity duration-500 ${T.bar} ${on ? 'opacity-100' : 'opacity-25'}`} aria-hidden="true" />
                <span className="pointer-events-none absolute -right-1 -bottom-6 text-[6.5rem] leading-none font-black text-solar-950/[0.04] select-none" aria-hidden="true">
                  {i + 1}
                </span>
                {i < howSolarWorks.length - 1 && (
                  <span className="absolute top-1/2 -right-3.5 z-10 hidden size-7 -translate-y-1/2 place-items-center rounded-full bg-white text-solar-700 shadow ring-1 ring-line lg:grid" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6">
                      <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
                <div className="relative flex items-center gap-3">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold transition-colors duration-300 ${hot ? 'bg-sun-400 text-solar-950' : 'bg-solar-950 text-white'}`}>
                    {i + 1}
                  </span>
                  <span className={`grid size-11 place-items-center rounded-2xl transition-colors duration-500 ${on ? T.tile : 'bg-solar-50 text-solar-700'}`}>
                    <DeviceIcon name={step.key} />
                  </span>
                  <span className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-bold whitespace-nowrap ${on ? T.chip : 'bg-paper text-muted'}`}>
                    <span className={`size-1.5 rounded-full ${on ? `animate-pulse ${T.dot}` : 'bg-slate-300'}`} />
                    {label}
                  </span>
                </div>
                <p className="relative mt-5 text-xs font-bold tracking-[0.14em] text-solar-700 uppercase">{step.key === 'convert' && battery ? 'Hybrid inverter' : step.device}</p>
                <h3 className="relative mt-1.5 text-lg leading-snug font-extrabold tracking-tight text-solar-950">{step.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{short}</p>
              </li>
            )
          })}
        </ol>

        {/* ── also included ── */}
        <div className="mt-6 rounded-[1.5rem] bg-white p-5 shadow-[0_12px_30px_-22px_rgba(15,23,42,0.3)] ring-1 ring-line sm:p-6" data-reveal>
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-solar-700 uppercase">
            <svg viewBox="0 0 24 24" className="size-4 text-leaf-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5" />
            </svg>
            Also included in a standard on-grid system
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {INCLUDED.map(([name, note, d]) => (
              <li key={name} className="flex items-center gap-3 rounded-2xl bg-paper p-3 ring-1 ring-line/70">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-solar-700 shadow-sm ring-1 ring-line">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={d} />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm leading-tight font-bold text-solar-950">{name}</span>
                  <span className="mt-0.5 block text-[0.72rem] leading-tight text-muted">{note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`.ed-flow{stroke-dasharray:3 24;animation:edflow 1s linear infinite}.ed-rev{animation-direction:reverse}@keyframes edflow{to{stroke-dashoffset:-54}}.ed-ping{transform-box:fill-box;transform-origin:center;animation:edping 1.4s ease-out infinite}@keyframes edping{from{transform:scale(1);opacity:.9}to{transform:scale(1.9);opacity:0}}@media (prefers-reduced-motion:reduce){.ed-flow,.ed-ping{animation:none}}`}</style>
    </section>
  )
}

const TONES = {
  sun: {
    bar: 'bg-gradient-to-r from-sun-300 via-sun-400 to-amber',
    ring: 'ring-sun-400',
    ringSoft: 'ring-sun-400/60',
    shadow: 'shadow-[0_20px_44px_-24px_rgba(234,179,8,0.55)]',
    tile: 'bg-gradient-to-br from-sun-300 to-amber text-solar-950',
    chip: 'bg-sun-50 text-sun-600',
    dot: 'bg-sun-500',
  },
  leaf: {
    bar: 'bg-gradient-to-r from-leaf-500 to-leaf-700',
    ring: 'ring-leaf-500',
    ringSoft: 'ring-leaf-500/50',
    shadow: 'shadow-[0_20px_44px_-24px_rgba(22,163,74,0.5)]',
    tile: 'bg-gradient-to-br from-leaf-500 to-leaf-700 text-white',
    chip: 'bg-leaf-50 text-leaf-700',
    dot: 'bg-leaf-500',
  },
  sky: {
    bar: 'bg-gradient-to-r from-sky-300 to-blue-500',
    ring: 'ring-blue-400',
    ringSoft: 'ring-blue-400/50',
    shadow: 'shadow-[0_20px_44px_-24px_rgba(59,130,246,0.5)]',
    tile: 'bg-gradient-to-br from-sky-300 to-blue-500 text-white',
    chip: 'bg-blue-50 text-blue-700',
    dot: 'bg-blue-500',
  },
  off: {
    bar: 'bg-slate-300',
    ring: 'ring-slate-400',
    ringSoft: 'ring-line',
    shadow: 'shadow-[0_12px_30px_-22px_rgba(15,23,42,0.3)]',
    tile: 'bg-solar-50 text-solar-700',
    chip: 'bg-paper text-muted',
    dot: 'bg-slate-400',
  },
}

/* standard balance-of-system parts: [name, note, icon path] */
const INCLUDED = [
  ['DC distribution box', 'Isolator + fuses', 'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7v4M12 7v4M16 7v4M8 15h8'],
  ['AC distribution box', 'MCB + isolator', 'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 8h3v3H8zM13 8h3v3h-3zM8 16c1-1.4 2-1.4 3 0s2 1.4 3 0 2-1.4 3 0'],
  ['Surge protection', 'SPD on DC & AC', 'M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM12.8 8l-2.6 4.2h3.4L11 16.5'],
  ['Proper earthing', 'Earth pits', 'M12 3v10M6 13h12M8 16.5h8M10.2 20h3.6'],
  ['Lightning arrester', 'On the roof', 'M12 2v6M9 5l3-3 3 3M8 8h8l-1.5 13h-5zM12.6 11.5l-1.6 3h2l-1.6 3'],
]

function FlowNode({ label, value, on, tone, icon }) {
  const T = {
    sun: 'bg-sun-400 text-solar-950',
    emerald: 'bg-emerald-400 text-solar-950',
    white: 'bg-white text-solar-950',
    leaf: 'bg-leaf-500 text-white',
    sky: 'bg-sky-400 text-solar-950',
    off: 'bg-white/10 text-white/50',
  }
  return (
    <div className={`min-w-0 flex-1 rounded-2xl px-1.5 py-3 text-center ring-1 transition-colors duration-500 ${on ? 'bg-white/[0.08] ring-white/15' : 'bg-white/[0.03] ring-white/5'}`}>
      <span className={`mx-auto grid size-8 place-items-center rounded-full transition-colors duration-500 ${on ? T[tone] : T.off}`}>{icon}</span>
      <p className={`mt-2 text-sm leading-none font-extrabold tabular-nums ${on ? 'text-white' : 'text-white/45'}`}>
        {value.toFixed(1)}
        <span className="ml-0.5 text-[0.62rem] font-bold text-white/50">kW</span>
      </p>
      <p className="mt-1 truncate text-[0.66rem] text-white/55">{label}</p>
    </div>
  )
}

/** Numbered marker on the photo (SVG units, scaled by k), with a label pill to one side. */
function Marker({ n, x, y, side, k, label, active, onEnter, onLeave }) {
  const r = 22
  const pw = r + 12 + label.length * 10.2 + 16
  const start = side === 'start'
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <rect x={start ? 0 : -pw} y={-18} width={pw} height={36} rx={18} fill={active ? 'rgba(250,204,21,0.96)' : 'rgba(11,31,77,0.82)'} stroke="rgba(255,255,255,0.45)" />
      <text
        x={start ? r + 12 : -(r + 12)}
        y={6.5}
        textAnchor={start ? 'start' : 'end'}
        fontSize="18"
        fontWeight="700"
        fill={active ? '#0b1f4d' : '#fff'}
        fontFamily="Inter Variable, Inter, sans-serif"
      >
        {label}
      </text>
      {active && <circle r={r} fill="none" stroke="#facc15" strokeWidth="4" className="ed-ping" />}
      <circle r={r} fill={active ? '#facc15' : '#0b1f4d'} stroke="#fff" strokeWidth="3" />
      <text y={7.5} textAnchor="middle" fontSize="21" fontWeight="800" fill={active ? '#0b1f4d' : '#fff'} fontFamily="Inter Variable, Inter, sans-serif">
        {n}
      </text>
    </g>
  )
}

/** Battery level chip drawn near the inverter when the battery switch is on. */
function BatteryChip({ x, y, k, pct, charging, powering }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect width="124" height="40" rx="12" fill="rgba(11,31,77,0.85)" stroke={charging || powering ? '#34d399' : 'rgba(255,255,255,0.45)'} strokeWidth="2" />
      <rect x="12" y="11" width="34" height="18" rx="4" fill="none" stroke="#fff" strokeWidth="2.2" />
      <rect x="46.5" y="16" width="3.5" height="8" rx="1" fill="#fff" />
      <rect x="15" y="14" width={Math.max(2, 28 * (pct / 100))} height="12" rx="2" fill="#34d399" />
      <text x="58" y="26.5" fontSize="17" fontWeight="800" fill="#fff" fontFamily="Inter Variable, Inter, sans-serif">
        {pct}%
      </text>
      {(charging || powering) && (
        <path d={charging ? 'M108 26l5-8 5 8' : 'M108 16l5 8 5-8'} fill="none" stroke="#34d399" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  )
}

function SunIcon({ className = 'size-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon({ className = 'size-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  )
}

function BatteryIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="7" width="16" height="10" rx="2" />
      <path d="M21 10.5v3M11.5 9l-2 3h3l-2 3" />
    </svg>
  )
}

/** Simple line icons: panel, inverter, home, two-way meter. */
function DeviceIcon({ name, className = 'size-6' }) {
  const p = { viewBox: '0 0 24 24', className, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'capture')
    return (
      <svg {...p}>
        <path d="M4 19l2-9h12l2 9z" />
        <path d="M5 14.5h14M10 10l-1 9M14 10l1 9" />
        <path d="M12 3v2.5M7.5 4.5l1 1.5M16.5 4.5l-1 1.5" />
      </svg>
    )
  if (name === 'convert')
    return (
      <svg {...p}>
        <rect x="5" y="3" width="14" height="18" rx="2.5" />
        <path d="M8.5 8h4" />
        <circle cx="15.5" cy="8" r="1" fill="currentColor" />
        <path d="M8.5 15c.8-1.6 1.7-1.6 2.5 0s1.7 1.6 2.5 0 1.7-1.6 2.5 0" />
      </svg>
    )
  if (name === 'power')
    return (
      <svg {...p}>
        <path d="M3.5 11L12 4l8.5 7" />
        <path d="M5.5 9.5V20h13V9.5" />
        <path d="M12.5 11.5l-2 3.5h3l-2 3.5" />
      </svg>
    )
  return (
    <svg {...p}>
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <rect x="7" y="6" width="10" height="4.5" rx="1" />
      <path d="M8 14.5h8M10 17.5l-2-1.5 2-1.5M14 15l2 1.5-2 1.5" />
    </svg>
  )
}
