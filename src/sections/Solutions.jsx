import Button, { ArrowIcon } from '../components/ui/Button'
import SectionHeader from '../components/ui/SectionHeader'
import PanelArt from '../components/PanelArt'
import { solutions } from '../data/site'
import { whatsappLink } from '../lib/contact'

const ICONS = {
  check: (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

function Solution({ s, flip, art, tone }) {
  return (
    <section id={s.id} className={`relative py-[clamp(4.5rem,10vw,8rem)] ${tone}`} aria-label={s.eyebrow}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
          <SectionHeader eyebrow={s.eyebrow} title={s.title} lead={s.intro} />

          <div className="mt-8 inline-flex items-baseline gap-3 rounded-2xl bg-solar-950 px-5 py-3" data-reveal>
            <span className="text-[clamp(2rem,3.6vw,2.8rem)] leading-none font-extrabold tracking-tight text-sun-400">{s.range}</span>
            <span className="text-sm font-semibold text-white/80">{s.rangeUnit}</span>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {s.features.map(([title, body]) => (
              <li key={title} className="flex gap-3 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-md" data-reveal>
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-leaf-50 text-leaf-600">{ICONS.check}</span>
                <span>
                  <span className="block font-bold text-solar-950">{title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{body}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-5" data-reveal>
            <Button href={whatsappLink(`Hi, I'm interested in ${s.eyebrow.toLowerCase()}. Please share a quote.`)}>{s.cta}</Button>
            <p className="text-sm text-muted">
              Starting from <span className="text-lg font-extrabold text-solar-900">{s.from}</span>
            </p>
          </div>
        </div>

        <div className={`lg:col-span-6 ${flip ? 'lg:order-1' : ''}`} data-reveal>
          {art}
        </div>
      </div>
    </section>
  )
}

export default function Solutions() {
  const { residential, commercial, industrial } = solutions
  return (
    <div className="relative">
      <Solution
        s={residential}
        tone="bg-white"
        art={<PanelArt className="aspect-[4/5] w-full shadow-2xl shadow-solar-900/20" variant="roof" alt="Rooftop solar on a home" label="Residential rooftop" />}
      />
      <Solution
        s={commercial}
        flip
        tone="bg-solar-50"
        art={<PanelArt className="aspect-[4/5] w-full shadow-2xl shadow-solar-900/20" variant="array" alt="Commercial rooftop solar array" label="Commercial rooftop" />}
      />

      {/* industrial — one bold strip */}
      <div className="bg-solar-50 pb-[clamp(4.5rem,10vw,8rem)]">
        <div className="container-x">
          <div className="on-dark grain relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-solar-800 via-solar-900 to-solar-950 p-[clamp(2rem,5vw,4rem)] text-white" data-reveal>
            <div className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.35),transparent_65%)]" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-4">{industrial.eyebrow}</p>
                <h3 className="text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.08] font-extrabold tracking-tight">{industrial.title}</h3>
                <p className="mt-5 text-[clamp(2.2rem,4.4vw,3.4rem)] font-extrabold tracking-tight text-sun-400">{industrial.range}</p>
              </div>
              <div className="lg:col-span-5">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-white/85">
                  {industrial.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm font-medium">
                      <span className="size-2 rounded-full bg-sun-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink('Hi, I need an industrial solar quote.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-bold text-solar-950"
                >
                  Industrial projects from {industrial.from}
                  <ArrowIcon className="size-4 text-sun-600 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
