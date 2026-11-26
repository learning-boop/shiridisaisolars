import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/ui/SectionHeader'
import Button, { WhatsAppIcon } from '../components/ui/Button'
import Decor from '../components/ui/Shapes'
import { processSteps } from '../data/site'
import { whatsappLink } from '../lib/contact'

gsap.registerPlugin(ScrollTrigger)

const ICONS = [
  'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  'M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6',
  'M9 12l2 2 4-4M7 3h10a2 2 0 0 1 2 2v16l-7-3-7 3V5a2 2 0 0 1 2-2z',
  'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  'M13 2L3 14h9l-1 8 10-12h-9z',
]

/* One short tag per step, each taken from that step's own text in site.js. */
const TAGS = ['Call · WhatsApp · Form', 'Free visit', '3D modelling', 'PM Surya Ghar', '1–3 days for homes', '24/7 support']

/* Quick facts beside the heading, all stated elsewhere on the site. */
const FACTS = [
  ['Free', 'site survey'],
  ['1–3 days', 'home installation'],
  ['60–75 days', 'to subsidy credit'],
]

/**
 * Installation journey. Desktop: the section pins and the steps slide sideways
 * along a timeline rail that fills as you scroll. Phones / reduced motion: a
 * vertical timeline. The version before this redesign is saved in
 * asset-sources/Process.before-redesign.jsx.txt.
 */
export default function Process({ reduced }) {
  const section = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    if (reduced) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const distance = () => track.current.scrollWidth - track.current.parentElement.clientWidth
      const st = { trigger: section.current, start: 'top top', end: () => `+=${distance()}`, invalidateOnRefresh: true }
      const tween = gsap.to(track.current, { x: () => -distance(), ease: 'none', scrollTrigger: { ...st, pin: true, scrub: 0.8 } })
      gsap.fromTo('.journey-progress', { scaleX: 0.08 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...st, scrub: true } })
      return () => tween.kill()
    })
    return () => mm.revert()
  }, [reduced])

  const last = processSteps.length - 1

  return (
    <section
      id="process"
      ref={section}
      className="relative overflow-hidden bg-gradient-to-b from-paper via-white to-paper py-[clamp(4.5rem,9vw,7rem)] lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-28 lg:pb-10"
      aria-label="Installation process"
    >
      <Decor set="process" />

      {/* header */}
      <div className="relative container-x grid items-end gap-8 lg:grid-cols-12">
        <SectionHeader className="lg:col-span-7" eyebrow="Your solar journey" title="From first call to first unit generated." accent={[5, 6]} />
        <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
          <ul className="grid grid-cols-3 gap-2.5">
            {FACTS.map(([v, l]) => (
              <li key={l} className="rounded-2xl bg-white px-3.5 py-3 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)] ring-1 ring-line sm:px-4">
                <p className="text-base leading-none font-extrabold tracking-tight text-solar-950 sm:text-lg">{v}</p>
                <p className="mt-1.5 text-[0.7rem] leading-snug font-semibold text-muted">{l}</p>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Button href={whatsappLink('Hi, I would like to book a free site survey.')} variant="whatsapp" icon={<WhatsAppIcon className="size-4" />}>
              Book a free site survey
            </Button>
          </div>
        </div>
      </div>

      {/* timeline */}
      <div className="relative container-x mt-12 lg:mt-12">
        <ol ref={track} className="relative flex flex-col gap-5 lg:w-max lg:flex-row lg:gap-6 lg:pt-16">
          {/* rail: vertical on phones, horizontal (and filling on scroll) on desktop */}
          <span className="absolute top-2 bottom-2 left-[1.35rem] w-1 rounded-full bg-gradient-to-b from-sun-400 via-amber to-solar-700 lg:hidden" aria-hidden="true" />
          <span className="absolute top-[1.35rem] right-12 left-12 hidden h-1 overflow-hidden rounded-full bg-line lg:block" aria-hidden="true">
            <span className="journey-progress block h-full origin-left rounded-full bg-gradient-to-r from-sun-400 via-amber to-solar-700" />
          </span>

          {processSteps.map((s, i) => {
            const final = i === last
            return (
              <li key={s.title} className="relative pl-16 lg:w-[22.5rem] lg:pl-0" data-reveal data-reveal-delay={Math.min(i, 3) * 0.06}>
                {/* stop on the rail */}
                <span
                  className={`absolute top-0 left-0 z-10 grid size-11 place-items-center rounded-full text-sm font-extrabold shadow-[0_8px_20px_-8px_rgba(11,31,77,0.5)] ring-4 ring-paper lg:-top-16 lg:left-8 ${
                    final ? 'bg-solar-950 text-sun-400' : 'bg-gradient-to-br from-sun-300 to-amber text-solar-950'
                  }`}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] p-7 transition-all duration-500 hover:-translate-y-1 lg:min-h-[19rem] ${
                    final
                      ? 'on-dark bg-gradient-to-br from-solar-900 to-solar-950 text-white shadow-[0_30px_60px_-28px_rgba(11,31,77,0.7)]'
                      : 'bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-24px_rgba(15,23,42,0.28)] ring-1 ring-line hover:shadow-[0_28px_56px_-26px_rgba(11,31,77,0.35)]'
                  }`}
                >
                  <span className={`absolute inset-x-0 top-0 h-1 ${final ? 'bg-gradient-to-r from-sun-400 to-amber' : 'bg-gradient-to-r from-sun-300 via-sun-400 to-amber opacity-0 transition-opacity duration-500 group-hover:opacity-100'}`} />
                  {final && <span className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.35),transparent_65%)]" aria-hidden="true" />}

                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={`grid size-14 place-items-center rounded-2xl ${
                        final ? 'bg-sun-400 text-solar-950' : 'bg-solar-50 text-solar-800 transition-colors duration-500 group-hover:bg-sun-400 group-hover:text-solar-950'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={ICONS[i]} />
                      </svg>
                    </span>
                    <span className={`rounded-full px-3 py-1 text-[0.7rem] font-bold whitespace-nowrap ${final ? 'bg-white/10 text-sun-300 ring-1 ring-white/15' : 'bg-sun-50 text-sun-600 ring-1 ring-sun-400/30'}`}>
                      {TAGS[i]}
                    </span>
                  </div>

                  <p className={`relative mt-6 text-xs font-bold tracking-[0.14em] uppercase ${final ? 'text-sun-400' : 'text-solar-700'}`}>Step {String(i + 1).padStart(2, '0')}</p>
                  <h3 className={`relative mt-1.5 text-[1.5rem] leading-tight font-extrabold tracking-tight ${final ? '' : 'text-solar-950'}`}>{s.title}</h3>
                  <p className={`relative mt-2.5 text-[0.95rem] leading-relaxed ${final ? 'text-white/75' : 'text-muted'}`}>{s.body}</p>

                  {final && (
                    <p className="relative mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-sun-400">
                      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9z" />
                      </svg>
                      Your roof starts paying you back
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
