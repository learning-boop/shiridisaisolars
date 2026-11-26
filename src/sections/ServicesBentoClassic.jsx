import SectionHeader from '../components/ui/SectionHeader'
import { ArrowIcon } from '../components/ui/Button'
import { solutions, subsidy } from '../data/site'
import { whatsappLink } from '../lib/contact'
import { scrollToHash } from '../hooks/useSmoothScroll'

/* Residential: client-supplied render (cropped to house + roof). Commercial / industrial:
   aerial stills from the Pexels drone clip (K Enagonio). Swap for the company's own project photos. */
const PHOTO = {
  residential: '/media/photos/house-forest.webp',
  panels: '/media/photos/panels-closeup.webp',
  commercial: '/media/photos/aerial-1.webp',
  industrial: '/media/photos/aerial-3.webp',
}

function Tile({ href, onClick, className = '', children, external }) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group relative flex overflow-hidden rounded-[1.75rem] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(11,31,77,0.45)] ${className}`}
      data-reveal
    >
      {children}
    </a>
  )
}

function Photo({ src }) {
  return (
    <>
      <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-solar-950/95 via-solar-950/45 to-solar-950/5" />
    </>
  )
}

function Go({ light }) {
  return (
    <span
      className={`grid size-11 shrink-0 place-items-center rounded-full transition-all duration-300 group-hover:rotate-[-45deg] ${
        light ? 'bg-white text-solar-950' : 'bg-solar-950 text-white'
      }`}
    >
      <ArrowIcon className="size-4" />
    </span>
  )
}

export default function ServicesBentoClassic() {
  const { residential: res, commercial: com, industrial: ind } = solutions
  const quote = (what) => whatsappLink(`Hi, I'm interested in ${what}. Please share a quote.`)
  const toSubsidy = (e) => {
    e.preventDefault()
    scrollToHash('#subsidy')
  }

  return (
    <section id="residential" className="relative bg-paper py-[clamp(4.5rem,10vw,8rem)]" aria-label="Solar solutions">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="Our solutions" title="Solar for every roof." accent={[2, 3]} lead="Homes, businesses and factories across Andhra Pradesh and Telangana: designed, installed and maintained by one team." />
        </div>

        <div className="mt-12 grid auto-rows-[minmax(15rem,auto)] gap-4 md:grid-cols-6">
          {/* residential — hero tile */}
          <Tile href={quote('residential rooftop solar')} external className="on-dark min-h-[30rem] text-white md:col-span-4 md:row-span-2">
            <Photo src={PHOTO.residential} />
            <div className="relative mt-auto flex w-full flex-col gap-6 p-7 md:p-9">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-sun-400 px-3 py-1 text-xs font-bold text-solar-950">{res.range} kW</span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">PM Surya Ghar eligible</span>
              </div>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="text-sm font-bold tracking-wide text-sun-400 uppercase">{res.eyebrow}</p>
                  <h3 className="mt-2 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] font-extrabold tracking-tight">{res.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/80">
                    {res.features.map(([f]) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-sun-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-white/70">
                    From <span className="text-lg font-extrabold text-white">{res.from}</span>
                  </p>
                </div>
                <Go light />
              </div>
            </div>
          </Tile>

          {/* subsidy */}
          <Tile href="#subsidy" onClick={toSubsidy} className="bg-sun-400 text-solar-950 md:col-span-2">
            <div className="absolute -right-10 -bottom-10 size-48 rounded-full bg-white/30 blur-2xl" />
            <div className="relative flex w-full flex-col p-7">
              <p className="text-sm font-bold tracking-wide uppercase">Government subsidy</p>
              <p className="mt-2 text-[clamp(2.4rem,4vw,3.2rem)] leading-none font-extrabold tracking-tight">{subsidy.max}</p>
              <p className="mt-3 text-sm font-medium text-solar-950/75">We handle the PM Surya Ghar paperwork, start to finish.</p>
              <div className="mt-auto flex justify-end pt-6">
                <Go />
              </div>
            </div>
          </Tile>

          {/* commercial */}
          <Tile href={quote('commercial solar')} external className="on-dark text-white md:col-span-2">
            <Photo src={PHOTO.commercial} />
            <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-7">
              <div>
                <p className="text-sm font-bold tracking-wide text-sun-400 uppercase">{com.eyebrow}</p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight">{com.range} kW</p>
                <p className="mt-1 text-sm text-white/75">Net metering · ROI analysis · from {com.from}</p>
              </div>
              <Go light />
            </div>
          </Tile>

          {/* industrial */}
          <Tile href={quote('industrial solar')} external className="on-dark text-white md:col-span-3">
            <Photo src={PHOTO.industrial} />
            <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-7">
              <div>
                <p className="text-sm font-bold tracking-wide text-sun-400 uppercase">{ind.eyebrow}</p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight">{ind.range}</p>
                <p className="mt-1 text-sm text-white/75">{ind.features.slice(0, 3).join(' · ')}</p>
              </div>
              <Go light />
            </div>
          </Tile>

          {/* maintenance & support */}
          <Tile href={quote('solar maintenance and support')} external className="on-dark text-white md:col-span-3">
            <Photo src={PHOTO.panels} />
            <div className="relative mt-auto flex w-full flex-col p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/15 text-sun-400 backdrop-blur">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
                </svg>
              </span>
              <p className="mt-5 text-2xl font-extrabold tracking-tight">Maintenance &amp; 24/7 support</p>
              <p className="mt-2 max-w-sm text-white/75">Regular cleaning, inspection and performance monitoring, with technicians on call when you need them.</p>
              <div className="flex justify-end pt-4">
                <Go light />
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  )
}
