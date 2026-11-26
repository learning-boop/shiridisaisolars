import SectionHeader from '../components/ui/SectionHeader'
import { WhatsAppIcon } from '../components/ui/Button'
import { testimonials, company, projects, stats } from '../data/site'
import { whatsappLink } from '../lib/contact'
import Decor from '../components/ui/Shapes'

/*
 * Customer reviews as a continuously scrolling strip (pauses on hover or keyboard
 * focus; reduced-motion visitors get a still, swipeable row). Each card shows the
 * quote, a highlight taken from the quote, the customer and their installation
 * from `projects`. No star ratings or review counts are shown because none are
 * stated on the site. Add more entries to `testimonials` in site.js and they join
 * the strip automatically.
 * Earlier versions: asset-sources/Testimonials.before-redesign.jsx.txt (original)
 * and asset-sources/Testimonials.featured-quote.jsx.txt (featured quote + selector).
 */
const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

/** The installation in the same area as the customer, if there is one. */
const projectFor = (t) => projects.find((p) => t.role.includes(p.place.split(',')[0]))

export default function Testimonials({ reduced }) {
  const n = testimonials.length
  if (!n) return null

  // repeat the reviews so one "lap" is wider than any screen, then double it for a seamless loop
  const lap = []
  while (lap.length < Math.max(6, n)) lap.push(...testimonials)
  const strip = [...lap, ...lap]
  const seconds = lap.length * 9

  return (
    <section id="testimonials" className="relative overflow-clip bg-gradient-to-b from-solar-50 to-white py-[clamp(4.5rem,10vw,8rem)]" aria-label="Customer testimonials">
      <Decor set="testimonials" />
      <div className="relative container-x">
        <SectionHeader
          align="center"
          eyebrow="What our customers say"
          title="Real homeowners. Real savings."
          accent={[2, 3]}
          lead="Families across Vijayawada who switched to rooftop solar with us, in their own words."
        />
      </div>

      {/* the scrolling strip */}
      <div className="relative mt-12" data-reveal>
        {/* screen readers get each review once */}
        <ul className="sr-only">
          {testimonials.map((t) => (
            <li key={t.name}>
              “{t.quote}” — {t.name}, {t.role}
            </li>
          ))}
        </ul>

        <div className={`reviews-viewport ${reduced ? 'overflow-x-auto' : 'overflow-hidden'} py-6`} aria-hidden="true">
          <div
            className={`flex w-max gap-6 px-3 ${reduced ? '' : 'reviews-track'}`}
            style={reduced ? undefined : { animationDuration: `${seconds}s` }}
          >
            {(reduced ? testimonials : strip).map((t, k) => (
              <ReviewCard key={k} t={t} proj={projectFor(t)} />
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[8vw] bg-gradient-to-r from-[#f5f8ff] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[8vw] bg-gradient-to-l from-[#f4f8ff] to-transparent" />
      </div>

      {/* below the strip: map + call to action */}
      <div className="relative container-x mt-10 flex flex-wrap items-center justify-center gap-4" data-reveal>
        <span className="inline-flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.4)] ring-1 ring-line">
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-sun-300 to-amber text-sm font-extrabold text-solar-950">
            {stats[0].value}
            {stats[0].suffix}
          </span>
          <span className="text-sm font-semibold text-solar-900">installations across {company.regions}</span>
        </span>
        <a
          href={whatsappLink('Hi, I read your customer reviews and would like a quote for my home.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-5 py-3 text-sm font-bold text-solar-950 shadow-[0_10px_30px_-12px_rgba(234,179,8,0.7)] transition-colors hover:bg-sun-300"
        >
          <WhatsAppIcon className="size-4" />
          Be our next happy customer
        </a>
        <a
          href={company.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-solar-900 ring-1 ring-line transition-colors hover:ring-solar-600"
        >
          <PinIcon className="size-4 text-alert" />
          Find us on Google Maps
        </a>
      </div>

      <style>{`
        .reviews-track { animation: reviews-scroll linear infinite; }
        .reviews-viewport:hover .reviews-track,
        .reviews-viewport:focus-within .reviews-track { animation-play-state: paused; }
        @keyframes reviews-scroll { to { transform: translateX(-50%); } }
      `}</style>
    </section>
  )
}

function ReviewCard({ t, proj }) {
  return (
    <figure className="group relative flex w-[min(84vw,25rem)] shrink-0 flex-col overflow-hidden rounded-[1.6rem] bg-white p-6 shadow-[0_22px_50px_-30px_rgba(11,31,77,0.45)] ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:ring-sun-400 md:p-7">
      <div className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.25),transparent_65%)]" />
      <div className="relative flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-sun-300 to-amber text-solar-950">
          <svg viewBox="0 0 64 48" className="h-4 w-6" fill="currentColor" aria-hidden="true">
            <path d="M0 48V28C0 12 8 3 24 0l3 6C17 9 13 15 13 22h11v26zm37 0V28c0-16 8-25 24-28l3 6c-10 3-14 9-14 16h11v26z" />
          </svg>
        </span>
        {t.highlight && (
          <span className="rounded-full bg-leaf-50 px-3 py-1 text-right text-xs text-leaf-700 ring-1 ring-leaf-600/20">
            <b>{t.highlight[0]}</b> <span className="text-leaf-700/80">{t.highlight[1]}</span>
          </span>
        )}
      </div>
      <blockquote className="relative mt-5 flex-1">
        <p className="text-[1.12rem] leading-snug font-bold tracking-tight text-solar-950">“{t.quote}”</p>
      </blockquote>
      <figcaption className="relative mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
        <span className="flex min-w-0 items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sun-300 via-amber to-solar-600 p-[3px]">
            <span className="grid size-full place-items-center rounded-full bg-solar-900 text-sm font-extrabold text-white">{initials(t.name)}</span>
          </span>
          <span className="min-w-0">
            <span className="block font-extrabold text-solar-950">{t.name}</span>
            <span className="flex items-center gap-1 text-xs text-muted">
              <PinIcon className="size-3 text-sun-500" />
              <span className="truncate">{t.role}</span>
            </span>
          </span>
        </span>
        {proj && (
          <span className="shrink-0 rounded-xl bg-paper px-2.5 py-1.5 text-center ring-1 ring-line">
            <span className="block text-sm leading-none font-extrabold text-solar-950">{proj.size}</span>
            <span className="text-[0.62rem] text-muted">system</span>
          </span>
        )}
      </figcaption>
    </figure>
  )
}

function PinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}
