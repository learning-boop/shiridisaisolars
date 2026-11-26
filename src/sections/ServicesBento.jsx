import SectionHeader from '../components/ui/SectionHeader'
import { ArrowIcon, WhatsAppIcon } from '../components/ui/Button'
import { certifications, solutions, stats, subsidy } from '../data/site'
import { whatsappLink } from '../lib/contact'
import { scrollToHash } from '../hooks/useSmoothScroll'
import Decor from '../components/ui/Shapes'

/*
 * "Our solutions": three solution cards (photo on top, clear details below),
 * then a subsidy card and a maintenance card. All facts come from site.js.
 * Photos: residential is a client-supplied render (glass house at sunset); commercial is a client-supplied render (office and warehouse at sunset);
 * industrial is a client-supplied render (factory rooftop). Swap for the company's own projects.
 * The previous bento layout is kept in ServicesBentoClassic.jsx.
 */
const { residential: res, commercial: com, industrial: ind } = solutions

const CARDS = [
  {
    key: 'residential',
    photo: '/media/photos/residential-glass-house.webp',
    alt: 'Modern home with a full solar panel roof at sunset',
    eyebrow: res.eyebrow,
    title: res.title,
    range: `${res.range} kW`,
    tag: 'PM Surya Ghar eligible',
    intro: 'Rooftop systems designed around your roof and your bill, with the subsidy handled from application to credit.',
    features: res.features.map(([f]) => f),
    from: res.from,
    quote: 'residential rooftop solar',
    accent: 'from-sun-400 to-amber',
  },
  {
    key: 'commercial',
    photo: '/media/photos/commercial-sunset.webp',
    alt: 'Commercial building and warehouse with a large rooftop solar array at sunset',
    eyebrow: com.eyebrow,
    title: com.title,
    range: `${com.range} kW`,
    intro: 'For offices, shops, schools and hospitals: sized to your daytime load, with net metering and ROI analysis upfront.',
    features: com.features.map(([f]) => f),
    from: com.from,
    quote: 'commercial solar',
    accent: 'from-solar-500 to-solar-800',
  },
  {
    key: 'industrial',
    photo: '/media/photos/industrial-factory.webp',
    alt: 'Factory with a large rooftop solar array, loading bays and a truck',
    eyebrow: ind.eyebrow,
    title: ind.title,
    range: ind.range,
    intro: 'High-capacity rooftop and ground-mounted plants for factories, with monitoring and maintenance contracts.',
    features: ind.features,
    from: ind.from,
    quote: 'industrial solar',
    accent: 'from-leaf-500 to-leaf-700',
  },
]

const quoteLink = (what) => whatsappLink(`Hi, I'm interested in ${what}. Please share a quote.`)

export default function ServicesBento() {
  const toSubsidy = (e) => {
    e.preventDefault()
    scrollToHash('#subsidy')
  }

  return (
    <section id="residential" className="relative overflow-hidden bg-paper py-[clamp(4.5rem,10vw,8rem)]" aria-label="Solar solutions">
      <Decor set="solutions" />
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute -top-32 -right-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.18),transparent_65%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/3 -left-48 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.10),transparent_65%)]" aria-hidden="true" />

      <div className="relative container-x">
        {/* header: title left, proof points right */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeader
            className="lg:col-span-7"
            eyebrow="Our solutions"
            title="Solar for every roof."
            accent={[2, 3]}
            lead="Homes, businesses and factories across Andhra Pradesh and Telangana: designed, installed and maintained by one team."
          />
          <ul className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:gap-3 lg:col-span-5 lg:justify-end" data-reveal>
            <Proof value={`${stats[0].value}${stats[0].suffix}`} label="Installations" />
            <Proof value={`${stats[2].value} yr`} label="Panel warranty" />
            <Proof value="MNRE" label={certifications[0].replace('MNRE ', '')} />
          </ul>
        </div>

        {/* three solution cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <SolutionCard key={c.key} card={c} delay={i * 0.08} />
          ))}
        </div>

        {/* subsidy + maintenance */}
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <a
            href="#subsidy"
            onClick={toSubsidy}
            data-reveal
            className="group relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-sun-300 via-sun-400 to-amber p-7 text-solar-950 shadow-[0_24px_50px_-24px_rgba(234,179,8,0.7)] transition-transform duration-500 hover:-translate-y-1 md:p-9 lg:col-span-3"
          >
            <div className="pointer-events-none absolute -right-16 -bottom-20 size-72 rounded-full bg-white/30 blur-3xl" aria-hidden="true" />
            <SunMark />
            <div className="relative grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase">
                  <span className="rounded-full bg-alert px-2.5 py-1 tracking-normal text-white normal-case">PM Surya Ghar</span>
                  Government subsidy
                </p>
                <p className="mt-4 text-[clamp(2.6rem,5vw,3.75rem)] leading-none font-extrabold tracking-tight">Up to {subsidy.max}</p>
                <p className="mt-3 max-w-md font-medium text-solar-950/75">We handle the paperwork from application to credit, so the subsidy lands in your account.</p>
              </div>
              <ul className="flex flex-wrap gap-2 md:flex-col md:items-end">
                {subsidy.slabs.map((s) => (
                  <li key={s.size} className="flex items-center gap-2 rounded-full bg-white/55 px-3.5 py-1.5 text-sm font-semibold backdrop-blur">
                    <span className="text-solar-950/70">{s.size}</span>
                    <span className="font-extrabold">{s.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
            <span className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-solar-950 px-5 py-3 text-sm font-bold text-white transition-colors group-hover:bg-solar-900">
              Check your eligibility
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>

          <a
            href={quoteLink('solar maintenance and support')}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            data-reveal-delay="0.08"
            className="group relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-solar-900 to-solar-950 p-7 text-white shadow-[0_24px_50px_-24px_rgba(11,31,77,0.7)] transition-transform duration-500 hover:-translate-y-1 md:p-9 lg:col-span-2"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.25),transparent_65%)]" aria-hidden="true" />
            <span className="relative grid size-12 place-items-center rounded-2xl bg-white/10 text-sun-400 ring-1 ring-white/15">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
              </svg>
            </span>
            <p className="relative mt-5 text-2xl font-extrabold tracking-tight">Maintenance &amp; 24/7 support</p>
            <ul className="relative mt-4 space-y-2 text-[0.95rem] text-white/80">
              {['Regular cleaning and inspection', 'Performance monitoring', 'Technicians on call when you need them'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Check className="text-sun-400" />
                  {t}
                </li>
              ))}
            </ul>
            <span className="relative mt-7 inline-flex items-center gap-2 text-sm font-bold text-sun-400">
              <WhatsAppIcon className="size-4" />
              Ask about a service plan
              <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

function SolutionCard({ card: c, delay }) {
  return (
    <article
      data-reveal
      data-reveal-delay={delay || undefined}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-22px_rgba(15,23,42,0.22)] ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(11,31,77,0.35)]"
    >
      {/* photo */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={c.photo} alt={c.alt} loading="lazy" className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-solar-950/50 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-sun-400 px-3 py-1 text-xs font-bold text-solar-950 shadow-sm">{c.range}</span>
          {c.tag && <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-solar-900 shadow-sm backdrop-blur">{c.tag}</span>}
        </div>
      </div>
      <span className={`h-1 bg-gradient-to-r ${c.accent}`} aria-hidden="true" />

      {/* details */}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-xs font-bold tracking-[0.16em] text-solar-700 uppercase">{c.eyebrow}</p>
        <h3 className="mt-2 text-[1.45rem] leading-tight font-extrabold tracking-tight text-solar-950">{c.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.intro}</p>
        <ul className="mt-5 mb-6 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm font-semibold text-solar-900">
          {c.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check className="mt-0.5 text-leaf-600" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
          <p className="text-sm text-muted">
            Starting from
            <span className="block text-xl font-extrabold tracking-tight text-solar-950">{c.from}</span>
          </p>
          <a
            href={quoteLink(c.quote)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-solar-950 px-4.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sun-400 hover:text-solar-950"
            aria-label={`Get a quote for ${c.eyebrow.toLowerCase()}`}
          >
            Get a quote
            <ArrowIcon className="size-4" />
          </a>
        </div>
      </div>
    </article>
  )
}

function Proof({ value, label }) {
  return (
    <li className="rounded-2xl bg-white px-3.5 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)] ring-1 ring-line">
      <p className="text-xl leading-none font-extrabold tracking-tight text-solar-950">{value}</p>
      <p className="mt-1.5 text-xs font-semibold text-muted">{label}</p>
    </li>
  )
}

function Check({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** faint sun rays in the corner of the subsidy card */
function SunMark() {
  return (
    <svg viewBox="0 0 200 200" className="pointer-events-none absolute -top-10 -right-10 size-56 text-white/35" aria-hidden="true">
      <circle cx="100" cy="100" r="34" fill="currentColor" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="97" y="18" width="6" height="34" rx="3" fill="currentColor" transform={`rotate(${i * 30} 100 100)`} />
      ))}
    </svg>
  )
}
