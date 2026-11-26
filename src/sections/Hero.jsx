import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Button, { WhatsAppIcon } from '../components/ui/Button'
import { useInView } from '../hooks/useInView'
import { whatsappLink } from '../lib/contact'
import { company, subsidy } from '../data/site'

/*
 * Hero: full-screen photo slides with left-aligned copy, a row of four benefits
 * along the bottom, and a 3D "cube" turn between slides (each slide is a face of
 * a cube that rotates). Photos start below the light-blue header.
 * Autoplay every 4.5 s (0.7 s turn); pauses on hover / keyboard focus and while off screen.
 * Swipe on phones, arrows + dots everywhere. Reduced-motion visitors get an
 * instant switch and no autoplay.
 * Earlier versions: asset-sources/Hero.slider-centred.jsx.txt (centred fade slider,
 * with the commercial drone video on slide 3) and src/sections/HeroVideo.jsx.
 */
const INTERVAL = 4500
const TURN_MS = 700

const SLIDES = [
  {
    key: 'brand',
    image: '/media/photos/home-aerial-golden.webp',
    focus: '50% 48%',
    alt: 'Aerial view of a two-storey home with rooftop solar panels at golden hour',
    badge: true,
    title: ['Energy That', 'Moves You.'],
    text: `${company.tagline} Designed, installed and serviced across ${company.regions}.`,
    cta: { label: 'Get Free Consultation', href: whatsappLink(), whatsapp: true },
    secondary: { label: 'Explore Solar', href: '#residential' },
  },
  {
    key: 'home',
    image: '/media/photos/residential-glass-house-hero.webp',
    focus: '55% 45%',
    alt: 'Modern home with a full solar panel roof and a pool at sunset',
    title: ['Rooftop Solar', 'For Your Home'],
    text: `Get up to ${subsidy.max} under PM Surya Ghar. We handle the application, from site survey to subsidy credit.`,
    cta: { label: 'Check Your Subsidy', href: '#subsidy' },
    secondary: { label: 'Calculate Savings', href: '#calculator' },
  },
  {
    key: 'business',
    image: '/media/photos/commercial-sunset-hero.webp',
    focus: '60% 50%',
    alt: 'Office and warehouse with a large rooftop solar array at sunset',
    title: ['Commercial &', 'Industrial Solar'],
    text: 'Systems from 10 kW to 1 MW+ for offices, schools, hospitals and factories.',
    cta: { label: 'Explore Solutions', href: '#residential' },
    secondary: { label: 'Talk to an Expert', href: whatsappLink(), whatsapp: true },
  },
]

const FEATURES = [
  ['Up to ₹78,000 subsidy', 'M7 5h10M7 9.5h10M7 5c4.5 0 6 1.6 6 4.5S11.5 14 7 14l8 6'],
  ['70–90% lower bills', 'M3 6l6.5 6.5 4-4L21 16M15 16h6v-6'],
  ['25-year panel warranty', 'M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5'],
  ['MNRE approved installer', 'M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3z'],
]

const N = SLIDES.length
const mod = (a, n) => ((a % n) + n) % n

export default function Hero({ reduced }) {
  const section = useRef(null)
  const visible = useInView(section, { rootMargin: '0px' })
  const [turn, setTurn] = useState(0) // unbounded; the active slide is turn mod N
  const [hold, setHold] = useState(false)
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440))
  const touch = useRef(null)
  const active = mod(turn, N)
  const paused = reduced || hold || !visible

  // cube depth = half the hero width
  useEffect(() => {
    const el = section.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const next = useCallback(() => setTurn((t) => t + 1), [])
  const prev = useCallback(() => setTurn((t) => t - 1), [])
  const go = (i) => {
    let d = i - active
    if (d > N / 2) d -= N
    if (d < -N / 2) d += N
    setTurn((t) => t + d)
  }

  useEffect(() => {
    if (paused) return
    const id = setTimeout(next, INTERVAL)
    return () => clearTimeout(id)
  }, [turn, paused, next])

  // copy entrance on the slide that just turned to the front
  useLayoutEffect(() => {
    if (reduced || !section.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `[data-slide="${active}"] .slide-anim`,
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.08, delay: turn === 0 ? 0.2 : TURN_MS / 1000 - 0.35, overwrite: true },
      )
      if (turn === 0) gsap.from('.hero-feature', { y: 20, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, delay: 0.6 })
    }, section)
    return () => ctx.revert()
  }, [turn, active, reduced])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
    touch.current = null
  }

  const half = width / 2

  return (
    <section
      id="top"
      ref={section}
      className="on-dark relative h-[100svh] min-h-[40rem] overflow-hidden bg-neutral-950 max-md:min-h-[44rem]"
      aria-roledescription="carousel"
      aria-label="Introduction"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
      onKeyDown={onKey}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ── the cube: each slide is a face ── */}
      <div className="absolute inset-0 [perspective:1800px]">
        {/* depth (no transition, so resizing never animates) … */}
        <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `translateZ(${-half}px)` }}>
        {/* … and rotation (animated) */}
        <div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{
            transform: `rotateY(${-90 * turn}deg)`,
            transition: reduced ? 'none' : `transform ${TURN_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`,
          }}
        >
          {SLIDES.map((s, i) => {
            // place each slide on the face nearest the current turn
            const t = [turn - 1, turn, turn + 1].find((x) => mod(x, N) === i)
            return <Face key={s.key} slide={s} index={i} active={i === active} transform={`rotateY(${90 * t}deg) translateZ(${half}px)`} />
          })}
        </div>
        </div>
      </div>

      {/* arrows */}
      <Arrow side="left" onClick={prev} />
      <Arrow side="right" onClick={next} />

      {/* ── benefits row + dots, fixed while slides turn ── */}
      <div className="absolute inset-x-0 bottom-0 z-20 max-md:bottom-[4.75rem]">
        <div className="container-x">
          <div className="mb-5 flex gap-2" role="group" aria-label="Choose slide">
            {SLIDES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1} of ${N}`}
                aria-current={i === active ? 'true' : undefined}
                className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${i === active ? 'w-12 bg-white/30' : 'w-6 bg-white/40 hover:bg-white/70'}`}
              >
                {i === active && (
                  <span
                    key={turn}
                    className="absolute inset-y-0 left-0 rounded-full bg-sun-400"
                    style={{
                      width: reduced ? '100%' : undefined,
                      animationName: reduced ? 'none' : 'heroprogress',
                      animationDuration: `${INTERVAL}ms`,
                      animationTimingFunction: 'linear',
                      animationFillMode: 'forwards',
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-white/15 bg-black/30 backdrop-blur-md">
          <ul className="container-x grid grid-cols-2 md:grid-cols-4">
            {FEATURES.map(([label, d], i) => (
              <li
                key={label}
                className={`hero-feature flex items-center gap-3 py-4 text-sm font-bold text-white md:py-6 md:text-[0.98rem] ${i > 0 ? 'md:border-l md:border-white/15 md:pl-6' : ''} ${
                  i % 2 ? 'max-md:border-l max-md:border-white/15 max-md:pl-4' : ''
                } ${i > 1 ? 'max-md:border-t max-md:border-white/15' : ''}`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sun-400/15 text-sun-400 ring-1 ring-sun-400/30">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={d} />
                  </svg>
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`@keyframes heroprogress{from{width:0}to{width:100%}}`}</style>
    </section>
  )
}

function Face({ slide: s, index, active, transform }) {
  const Title = index === 0 ? 'h1' : 'h2'
  return (
    <div
      data-slide={index}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${N}`}
      aria-hidden={!active}
      inert={!active}
      className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
      style={{ transform }}
    >
      <img
        src={s.image}
        alt={s.alt}
        className="absolute inset-x-0 bottom-0 h-[calc(100%-74px)] w-full object-cover lg:h-[calc(100%-114px)]"
        style={{ objectPosition: s.focus }}
        fetchPriority={index === 0 ? 'high' : 'auto'}
        loading={index === 0 ? 'eager' : 'lazy'}
      />
      {/* neutral shading: darker on the left where the copy sits, and along the bottom */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent max-md:bg-black/35" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

      {/* copy, left-aligned, between the header and the benefits row */}
      <div className="relative flex h-full items-center pt-[74px] pb-36 max-md:pb-60 lg:pt-[114px]">
        <div className="container-x [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]">
          <div className="max-w-2xl">
            {s.badge && (
              <p className="slide-anim mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 py-1.5 pr-4 pl-1.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
                <span className="rounded-full bg-alert px-2.5 py-1 text-xs font-bold">PM Surya Ghar</span>
                Subsidy up to {subsidy.max}
              </p>
            )}
            <Title className="display text-[clamp(2.5rem,6vw,5.4rem)] text-white">
              <span className="slide-anim block">{s.title[0]}</span>
              <span className="slide-anim block text-gradient-sun [text-shadow:none] drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)]">{s.title[1]}</span>
            </Title>
            <p className="slide-anim mt-5 max-w-lg text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-white/90">{s.text}</p>
            <div className="slide-anim mt-8 flex flex-wrap gap-3">
              <Button href={s.cta.href} icon={s.cta.whatsapp ? <WhatsAppIcon className="size-4" /> : undefined}>
                {s.cta.label}
              </Button>
              {s.secondary && (
                <Button href={s.secondary.href} variant="ghost" className="max-sm:hidden" icon={s.secondary.whatsapp ? <WhatsAppIcon className="size-4" /> : undefined}>
                  {s.secondary.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Arrow({ side, onClick }) {
  const left = side === 'left'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={left ? 'Previous slide' : 'Next slide'}
      className={`absolute top-1/2 z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white md:grid ${
        left ? 'left-[clamp(0.5rem,1.5vw,1.5rem)]' : 'right-[clamp(0.5rem,1.5vw,1.5rem)]'
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d={left ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
