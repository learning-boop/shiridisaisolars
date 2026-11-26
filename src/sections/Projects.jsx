import SectionHeader from '../components/ui/SectionHeader'
import { WhatsAppIcon } from '../components/ui/Button'
import { company, projects, serviceAreas } from '../data/site'
import { whatsappLink } from '../lib/contact'
import Decor from '../components/ui/Shapes'

/*
 * Project showcase: each installation as a small case study built only from the
 * numbers in site.js (cost, subsidy, final cost, monthly savings). Payback is
 * worked out from those same figures and labelled as approximate. If a project
 * gets a real photo (`image` in site.js) it shows at the top of the card.
 * The version before this redesign is saved in asset-sources/Projects.before-redesign.jsx.txt.
 */
const num = (s) => Number(String(s).replace(/[^\d]/g, ''))
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

function caseNumbers(p) {
  const f = Object.fromEntries(p.facts)
  const cost = num(f['System cost'])
  const sub = num(f['PM Surya Ghar subsidy'])
  const final = num(f['Final cost'])
  const monthly = num(f['Monthly savings'])
  return { cost, sub, final, monthly, yearly: monthly * 12, payback: monthly ? final / (monthly * 12) : 0, share: cost ? sub / cost : 0 }
}

export default function Projects() {
  const half = Math.ceil(serviceAreas.length / 2)
  const rows = [serviceAreas.slice(0, half), serviceAreas.slice(half)]

  return (
    <section id="projects" className="relative overflow-hidden bg-white pt-[clamp(4.5rem,10vw,8rem)]" aria-label="Project showcase">
      <Decor set="projects" />
      <div className="relative container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            eyebrow="Project showcase"
            title="Real roofs. Real bills, cut."
            accent={[3, 4]}
            lead="Two recent PM Surya Ghar installations in Vijayawada, with the numbers our customers shared."
          />
          <a
            href={whatsappLink('Hi, I would like a quote for a rooftop solar system like your recent projects.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-solar-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-sun-400 hover:text-solar-950"
            data-reveal
          >
            <WhatsAppIcon className="size-4" />
            Get a quote like these
          </a>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <CaseCard key={p.place} p={p} n={caseNumbers(p)} delay={i * 0.1} />
          ))}
        </div>
      </div>

      {/* service areas: two rows drifting in opposite directions */}
      <div className="relative mt-[clamp(3.5rem,8vw,6rem)] overflow-hidden border-y border-line bg-gradient-to-r from-paper via-white to-paper py-8" aria-label="Areas we serve">
        <p className="mb-5 text-center text-xs font-bold tracking-[0.18em] text-solar-700 uppercase">Serving homes and businesses across {company.regions}</p>
        <ul className="sr-only">
          {serviceAreas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <div className="space-y-3" aria-hidden="true">
          {rows.map((row, r) => (
            <div key={r} className={`flex w-max gap-3 hover:[animation-play-state:paused] ${r ? 'animate-[marquee_50s_linear_infinite_reverse]' : 'animate-[marquee_45s_linear_infinite]'}`}>
              {[...row, ...row, ...row, ...row].map((a, i) => (
                <span key={i} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[clamp(0.95rem,1.4vw,1.15rem)] font-extrabold tracking-tight whitespace-nowrap text-solar-900 shadow-[0_6px_18px_-12px_rgba(15,23,42,0.4)] ring-1 ring-line">
                  <PinIcon />
                  {a}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-paper to-transparent" />
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </section>
  )
}

function CaseCard({ p, n, delay }) {
  return (
    <article
      className="group relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_50px_-28px_rgba(15,23,42,0.35)] ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-30px_rgba(11,31,77,0.45)]"
      data-reveal
      data-reveal-delay={delay}
    >
      {/* header band: real photo if provided, otherwise a navy panel-grid band */}
      <div className="on-dark relative overflow-hidden bg-gradient-to-br from-solar-800 via-solar-900 to-solar-950 p-6 text-white md:p-7">
        {p.image ? (
          <>
            <img src={p.image} alt={`${p.size} rooftop solar at ${p.place}`} loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-solar-950/90 via-solar-950/60 to-solar-950/20" />
          </>
        ) : (
          <>
            <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:28px_44px] [transform:perspective(500px)_rotateX(35deg)_scale(1.4)] [transform-origin:bottom]" />
            <div className="pointer-events-none absolute -top-20 -right-16 size-60 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.35),transparent_65%)]" />
          </>
        )}

        <div className="relative flex items-center justify-between gap-5">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold ring-1 ring-white/20 backdrop-blur">{p.type}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-500/20 px-3 py-1 text-xs font-bold text-leaf-500 ring-1 ring-leaf-500/30">
                <svg viewBox="0 0 20 20" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Subsidy received
              </span>
            </div>
            <h3 className="mt-4 flex items-center gap-2 text-[1.6rem] leading-tight font-extrabold tracking-tight">
              <PinIcon className="size-5 text-sun-400" />
              {p.place}
            </h3>
            <p className="mt-1 text-sm text-white/65">
              <span className="font-bold text-sun-400">{p.size}</span> rooftop system
            </p>
          </div>
          <Donut share={n.share} />
        </div>
      </div>

      {/* numbers */}
      <div className="p-6 md:p-7">
        {/* cost breakdown bar */}
        <div>
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-muted">System cost</span>
            <span className="font-extrabold text-solar-950">{inr(n.cost)}</span>
          </div>
          <div className="mt-2.5 flex h-3.5 overflow-hidden rounded-full bg-paper ring-1 ring-line" aria-hidden="true">
            <span className="h-full bg-leaf-500" style={{ width: `${n.share * 100}%` }} />
            <span className="h-full flex-1 bg-gradient-to-r from-sun-400 to-amber" />
          </div>
          <div className="mt-2.5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs">
            <span className="flex items-center gap-1.5 text-muted">
              <span className="size-2 rounded-full bg-leaf-500" />
              Subsidy <b className="text-solar-950">−{inr(n.sub)}</b>
            </span>
            <span className="flex items-center gap-1.5 text-muted">
              <span className="size-2 rounded-full bg-sun-400" />
              Customer paid <b className="text-solar-950">{inr(n.final)}</b>
            </span>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3">
          <Stat label="Saved / month" value={inr(n.monthly)} accent />
          <Stat label="Saved / year" value={inr(n.yearly)} />
          <Stat label="Payback (approx.)" value={`${n.payback.toFixed(1)} yrs`} />
        </dl>
      </div>
    </article>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div className={`rounded-2xl p-3.5 ring-1 ${accent ? 'bg-sun-50 ring-sun-400/40' : 'bg-paper ring-line'}`}>
      <dt className="text-[0.7rem] font-semibold text-muted">{label}</dt>
      <dd className="mt-1 text-lg leading-none font-extrabold tracking-tight text-solar-950">{value}</dd>
    </div>
  )
}

/** Donut: share of the system cost covered by the subsidy. */
function Donut({ share }) {
  const R = 40
  const C = 2 * Math.PI * R
  return (
    <div className="relative size-28 shrink-0" role="img" aria-label={`${Math.round(share * 100)}% of the cost paid by the subsidy`}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="11" />
        <circle cx="50" cy="50" r={R} fill="none" stroke="#22c55e" strokeWidth="11" strokeLinecap="round" strokeDasharray={`${C * share} ${C}`} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-xl leading-none font-extrabold">{Math.round(share * 100)}%</p>
          <p className="mt-1 text-[0.6rem] leading-tight text-white/65">
            paid by
            <br />
            subsidy
          </p>
        </div>
      </div>
    </div>
  )
}

function PinIcon({ className = 'size-4 text-sun-500' }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}
