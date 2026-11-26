import SectionHeader from '../components/ui/SectionHeader'
import { about, certifications, company, stats } from '../data/site'
import Decor from '../components/ui/Shapes'

/*
 * About us: story + photo collage with the logo in a ring badge, a stats strip,
 * mission & vision, values and certifications. All facts come from site.js.
 * Photos are illustrative rooftop-solar renders (swap for the team's own project
 * or office photos when available). The version before this redesign is saved in
 * asset-sources/About.before-redesign.jsx.txt.
 */
const VALUE_ICONS = [
  'M12 2l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 15.4l-5.2 2.7 1-5.8L3.5 8.2l5.9-.9z',
  'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
  'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6',
]

const STRIP = [
  [`${stats[0].value}${stats[0].suffix}`, stats[0].label],
  [`${stats[1].value}${stats[1].suffix}`, stats[1].label],
  [`${stats[2].value} yr`, 'Panel power-output warranty'],
  ['2 states', company.regions],
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-[clamp(4.5rem,10vw,8rem)]" aria-label="About the company">
      <Decor set="about" />
      <div className="relative container-x">
        {/* ── story + collage ── */}
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader eyebrow="About us" title="Vijayawada engineers, powering both Telugu states." accent={[4, 5, 6]} />
            <div className="mt-6 space-y-4">
              {about.story.map((p) => (
                <p key={p} className="lead" data-reveal>
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-paper py-2 pr-4 pl-2 text-sm text-solar-900 ring-1 ring-line" data-reveal>
              <span className="grid size-8 place-items-center rounded-full bg-sun-400 text-solar-950">
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
              <span>
                <b>Head office:</b> {company.address[0]}, {company.address[1].split(',')[0]}
              </span>
            </p>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <Collage />
          </div>
        </div>

        {/* ── stats strip ── */}
        <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-solar-900 via-solar-800 to-solar-900 text-white ring-1 ring-solar-900 lg:grid-cols-4" data-reveal>
          {STRIP.map(([v, l], i) => (
            <div key={l} className={`relative p-6 md:p-7 ${i % 2 ? 'max-lg:border-l' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i > 1 ? 'max-lg:border-t' : ''} border-white/10`}>
              <dd className="text-[clamp(1.8rem,3vw,2.5rem)] leading-none font-extrabold tracking-tight text-gradient-sun">{v}</dd>
              <dt className="mt-2 text-sm text-white/70">{l}</dt>
            </div>
          ))}
        </dl>

        {/* ── mission / vision ── */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="on-dark relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-solar-900 to-solar-950 p-8 text-white md:p-9" data-reveal>
            <div className="pointer-events-none absolute -top-16 -right-16 size-52 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.3),transparent_65%)]" />
            <MVIcon kind="mission" />
            <p className="relative mt-5 text-xs font-bold tracking-[0.16em] text-sun-400 uppercase">Our mission</p>
            <p className="relative mt-2.5 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug font-semibold">{about.mission}</p>
          </div>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-leaf-50 to-white p-8 ring-1 ring-leaf-500/25 md:p-9" data-reveal data-reveal-delay="0.08">
            <div className="pointer-events-none absolute -right-16 -bottom-16 size-52 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.18),transparent_65%)]" />
            <MVIcon kind="vision" />
            <p className="relative mt-5 text-xs font-bold tracking-[0.16em] text-leaf-700 uppercase">Our vision</p>
            <p className="relative mt-2.5 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-snug font-semibold text-solar-950">{about.vision}</p>
          </div>
        </div>

        {/* ── values ── */}
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map(([t, b], i) => (
            <li
              key={t}
              className="group relative overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_36px_-24px_rgba(15,23,42,0.3)] ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:ring-sun-400"
              data-reveal
              data-reveal-delay={i * 0.06}
            >
              <span className="pointer-events-none absolute -top-3 right-3 text-[4.5rem] leading-none font-extrabold text-solar-950/[0.04]" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="relative grid size-12 place-items-center rounded-2xl bg-sun-50 text-sun-600 transition-colors duration-500 group-hover:bg-gradient-to-br group-hover:from-sun-300 group-hover:to-amber group-hover:text-solar-950">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={VALUE_ICONS[i]} />
                </svg>
              </span>
              <h3 className="relative mt-5 text-lg font-extrabold text-solar-950">{t}</h3>
              <p className="relative mt-1.5 text-sm leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ul>

        {/* ── certifications ── */}
        <div className="mt-12 rounded-[1.75rem] bg-gradient-to-br from-paper to-sun-50/60 p-7 ring-1 ring-line md:p-9" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="eyebrow">Certifications &amp; standards</p>
            <p className="text-sm text-muted">Quality, safety and environmental standards we work to</p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {certifications.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-bold text-solar-900 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.5)] ring-1 ring-line">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-600 ring-1 ring-leaf-600/15">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z" />
                    <path d="M8.5 12l2.5 2.5 4.5-5" />
                  </svg>
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Main photo, an overlapping close-up, the logo in a ring badge and two chips. */
function Collage() {
  return (
    <div className="relative mx-auto max-w-xl pb-12 sm:pb-16">
      <div className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(11,31,77,0.55)] ring-1 ring-line">
        <img src="/media/photos/about-solar-home.webp" alt="Modern home with a full solar roof, battery storage and an energy monitor" loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-solar-950/35 via-transparent to-transparent" />
      </div>

      {/* overlapping close-up */}
      <div className="absolute right-0 bottom-0 w-[44%] overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-28px_rgba(11,31,77,0.6)] ring-4 ring-white">
        <img src="/media/photos/panels-closeup.webp" alt="Close-up of rooftop solar panels" loading="lazy" className="aspect-[4/3] w-full object-cover" />
      </div>

      {/* logo in a ring badge */}
      <div className="absolute bottom-2 left-4 grid size-32 place-items-center sm:bottom-4 sm:size-36">
        <svg viewBox="0 0 100 100" className="shape-spin absolute inset-0 size-full text-sun-500" aria-hidden="true">
          <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
        </svg>
        <span className="grid size-[82%] place-items-center rounded-full bg-white shadow-[0_18px_40px_-16px_rgba(11,31,77,0.5)] ring-1 ring-line">
          <img src="/brand/logo-mark.webp" alt="Shri Shiridi Sai Solar logo" loading="lazy" className="w-[62%]" />
        </span>
      </div>

      {/* chips */}
      <span className="shape-float absolute top-5 -left-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-solar-950 shadow-[0_14px_30px_-14px_rgba(11,31,77,0.55)] ring-1 ring-line sm:-left-6">
        <span className="grid size-6 place-items-center rounded-full bg-leaf-600 text-white">
          <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {certifications[0]}
      </span>
      <span className="shape-float absolute top-[38%] -right-2 inline-flex items-center gap-2 rounded-full bg-solar-950 px-3.5 py-2 text-xs font-bold text-white shadow-[0_14px_30px_-14px_rgba(11,31,77,0.7)] [animation-delay:-3s] sm:-right-5">
        <span className="size-2 rounded-full bg-sun-400" />
        Serving AP &amp; Telangana
      </span>
    </div>
  )
}

function MVIcon({ kind }) {
  const mission = kind === 'mission'
  return (
    <span className={`relative grid size-12 place-items-center rounded-2xl ${mission ? 'bg-sun-400 text-solar-950' : 'bg-leaf-600 text-white'}`}>
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {mission ? (
          <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.2" fill="currentColor" />
          </>
        ) : (
          <>
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </>
        )}
      </svg>
    </span>
  )
}
