import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Button, { WhatsAppIcon } from '../components/ui/Button'
import { useInView } from '../hooks/useInView'
import { whatsappLink } from '../lib/contact'
import { subsidy } from '../data/site'

/*
 * Hero: full-screen drone video (muted, looping, autoplay) with minimal text.
 * Footage: client-supplied AI-generated drone rise (gate → balcony → rooftop solar
 * panels, golden hour), 1280×720. Encoded as a rise-then-descend loop so it never
 * jumps: 1280×720 for desktop, a 9:16 centre crop for phones (public/media/hero/hero-*).
 * Reduced-motion / data-saver visitors see the still poster instead of the video.
 */
const VIDEO = {
  desktop: { src: '/media/hero/hero-desktop.mp4', poster: '/media/hero/hero-poster.jpg' },
  phone: { src: '/media/hero/hero-phone.mp4', poster: '/media/hero/hero-poster-phone.jpg' },
}

export default function HeroVideo({ tier, reduced }) {
  const section = useRef(null)
  const video = useRef(null)
  const visible = useInView(section, { rootMargin: '0px' })
  const still = reduced || tier === 'fallback'
  const [phone] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)
  const media = phone ? VIDEO.phone : VIDEO.desktop

  // play only while the hero is on screen; resume when the tab becomes visible again
  // (browsers pause muted background video in hidden tabs)
  useEffect(() => {
    const v = video.current
    if (!v || still) return
    const sync = () => {
      if (visible && document.visibilityState === 'visible') v.play().catch(() => {})
      else if (!visible) v.pause()
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [visible, still])

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line .split-inner', { yPercent: 118, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.3 })
      gsap.from('.hero-fade', { y: 20, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.1, delay: 0.75 })
      // gentle parallax: the text drifts up and fades as you scroll past the hero
      gsap.to('.hero-copy', {
        y: -60,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom 30%', scrub: true },
      })
    }, section)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="top" ref={section} className="on-dark relative h-[100svh] min-h-[38rem] overflow-hidden bg-solar-950" aria-label="Introduction">
      {still ? (
        <img src={media.poster} alt="Drone view of rooftop solar panels on homes" className="absolute inset-0 size-full object-cover" fetchPriority="high" />
      ) : (
        <video
          ref={video}
          className="absolute inset-0 size-full object-cover"
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}

      {/* light grade only where the text sits, so the footage stays clear */}
      <div className="pointer-events-none absolute inset-0 bg-solar-950/20" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-solar-950/90 via-solar-950/55 to-transparent max-md:h-full max-md:via-solar-950/65" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-solar-950/60 to-transparent max-md:hidden" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-solar-950/45 to-transparent" />

      <div className="hero-copy absolute inset-x-0 bottom-0 pb-[clamp(5.5rem,12vh,8rem)] max-md:pb-[16vh]">
        <div className="container-x">
          <p className="hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 py-1.5 pr-4 pl-1.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
            <span className="rounded-full bg-alert px-2.5 py-1 text-xs font-bold">PM Surya Ghar</span>
            Subsidy up to {subsidy.max}
          </p>
          <h1 className="display text-[clamp(2.35rem,5vw,4.5rem)] text-white" aria-label="Energy that moves you.">
            <span className="hero-line block overflow-hidden pb-[0.06em]" aria-hidden="true">
              <span className="split-inner">ENERGY THAT</span>
            </span>
            <span className="hero-line block overflow-hidden pb-[0.06em]" aria-hidden="true">
              <span className="split-inner text-gradient-sun">MOVES YOU.</span>
            </span>
          </h1>
          <p className="hero-fade mt-5 max-w-md text-[clamp(1.05rem,1.5vw,1.3rem)] text-white/90">Smarter solar solutions for homes and businesses.</p>
          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <Button href={whatsappLink()} icon={<WhatsAppIcon className="size-4" />}>
              Get Free Consultation
            </Button>
            <Button href="#residential" variant="ghost">
              Explore Solar
            </Button>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="hero-fade pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden="true">
        <span className="relative block h-12 w-0.5 overflow-hidden rounded bg-white/25">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_2.2s_ease-in-out_infinite] bg-sun-400" />
        </span>
      </div>
      <style>{`@keyframes scrollhint{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  )
}
