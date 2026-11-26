import Button, { ArrowIcon, WhatsAppIcon } from '../components/ui/Button'
import SectionHeader from '../components/ui/SectionHeader'
import { subsidy } from '../data/site'
import { whatsappLink } from '../lib/contact'
import Decor from '../components/ui/Shapes'

/*
 * PM Surya Ghar subsidy: header with a ring badge, the three subsidy amounts as a
 * rising bar chart, the 5 application steps as a track, then eligibility and
 * documents. All facts come from `subsidy` in site.js. The version before this
 * redesign is saved in asset-sources/Subsidy.before-redesign.jsx.txt.
 */
const AMOUNTS = subsidy.slabs.map((s) => Number(s.amount.replace(/[^\d]/g, '')))
const MAX = Math.max(...AMOUNTS)

const STEP_ICONS = [
  'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 9h8M8 13h5', // register
  'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 14l2 2 4-4', // apply
  'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', // feasibility
  'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z', // install
  'M3 10l9-6 9 6M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18', // credited (bank)
]

const DOC_ICON = 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5'

export default function Subsidy() {
  return (
    <section id="subsidy" className="on-dark relative overflow-hidden bg-solar-950 py-[clamp(4.5rem,10vw,8rem)] text-white" aria-label="PM Surya Ghar subsidy">
      <Decor set="subsidy" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(250,204,21,0.18),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />

      <div className="container-x relative">
        {/* ── header + ring badge ── */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-alert px-3 py-1 text-xs font-bold tracking-wide uppercase">PM Surya Ghar Muft Bijli Yojana</p>
            <SectionHeader
              eyebrow="Government subsidy"
              title="Up to ₹78,000 back on your rooftop solar."
              accent={[2]}
              lead="Homeowners get a direct subsidy on rooftop solar. As an MNRE-approved installer we guide you from registration until the subsidy lands in your bank."
            />
            <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal>
              <Button href={whatsappLink('Hi, please help me apply for the PM Surya Ghar subsidy.')} icon={<WhatsAppIcon className="size-4" />}>
                Check my eligibility
              </Button>
              <a href={subsidy.officialUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-sun-300">
                Official portal
                <ArrowIcon className="size-4 -rotate-45 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end" data-reveal>
            <SubsidyBadge />
          </div>
        </div>

        {/* ── amounts as a rising bar chart ── */}
        <div className="mt-16 rounded-[2rem] bg-white/[0.04] p-6 ring-1 ring-white/10 md:p-9" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-sun-300 uppercase">How much you get</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight">Subsidy by system size</h3>
            </div>
            <p className="max-w-sm text-sm text-white/60">₹30,000 per kW for the first 2 kW, then ₹18,000 for the 3rd kW. It is capped at ₹78,000 for systems of 3 kW and above.</p>
          </div>

          <div className="mt-8 grid grid-cols-3 items-end gap-3 sm:gap-5">
            {subsidy.slabs.map((s, i) => {
              const top = i === subsidy.slabs.length - 1
              return (
                <div key={s.size} className="flex flex-col">
                  <p className={`text-center text-[clamp(1.25rem,3.2vw,2.6rem)] leading-none font-extrabold tracking-tight ${top ? 'text-sun-400' : 'text-white'}`}>{s.amount}</p>
                  <div
                    className={`relative mt-3 overflow-hidden rounded-t-2xl ${
                      top ? 'bg-gradient-to-t from-amber to-sun-300 shadow-[0_-10px_40px_-10px_rgba(250,204,21,0.6)]' : 'bg-gradient-to-t from-solar-800 to-solar-600'
                    }`}
                    style={{ height: `${Math.round((AMOUNTS[i] / MAX) * 11)}rem` }}
                  >
                    {/* panel-cell texture */}
                    <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:22px_22px]" />
                    {top && (
                      <span className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-solar-950 px-2.5 py-1 text-[0.65rem] font-bold whitespace-nowrap text-sun-400 sm:text-xs">
                        Maximum subsidy
                      </span>
                    )}
                  </div>
                  <p className="border-t border-white/15 pt-3 text-center text-xs font-bold tracking-wide text-white/70 uppercase sm:text-sm">{s.size}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── how to apply ── */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
            <h3 className="text-2xl font-extrabold tracking-tight">How to apply</h3>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-sm text-white/80 ring-1 ring-white/10">
              <ClockIcon />
              {subsidy.timeline}
            </span>
          </div>
          <ol className="relative mt-8 grid gap-4 md:grid-cols-5 md:gap-3">
            <span className="absolute top-7 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-sun-400 via-amber to-leaf-500 md:block" aria-hidden="true" />
            {subsidy.steps.map(([title, body], i) => (
              <li key={title} className="relative flex gap-4 md:flex-col md:items-center md:text-center" data-reveal data-reveal-delay={i * 0.06}>
                <span
                  className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl ring-4 ring-solar-950 ${
                    i === subsidy.steps.length - 1 ? 'bg-leaf-500 text-white' : 'bg-gradient-to-br from-sun-300 to-amber text-solar-950'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={STEP_ICONS[i]} />
                  </svg>
                  <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-white text-[0.7rem] font-extrabold text-solar-950 shadow">{i + 1}</span>
                </span>
                <div className="md:mt-4">
                  <p className="text-lg font-bold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* ── eligibility + documents ── */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-7 text-ink md:p-8" data-reveal>
            <div className="pointer-events-none absolute -top-16 -right-16 size-44 rounded-full bg-leaf-50" aria-hidden="true" />
            <div className="relative flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-leaf-600 text-white">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM16 11l2 2 4-4" />
                </svg>
              </span>
              <h3 className="text-xl font-extrabold tracking-tight text-solar-950">Who can apply</h3>
            </div>
            <ul className="relative mt-6 space-y-3">
              {subsidy.eligibility.map((e) => (
                <li key={e} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-leaf-50 text-leaf-600 ring-1 ring-leaf-600/20">
                    <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-slate-700">{e}</span>
                </li>
              ))}
            </ul>
            <p className="relative mt-6 flex gap-2.5 rounded-xl bg-paper p-3.5 text-sm text-muted">
              <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-solar-700" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8h.01M11 12h1v4h1" />
              </svg>
              {subsidy.notEligible}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] bg-white/[0.06] p-7 ring-1 ring-white/10 md:p-8" data-reveal data-reveal-delay="0.08">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-sun-400 text-solar-950">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1zM8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 13l2 2 4-4" />
                </svg>
              </span>
              <h3 className="text-xl font-extrabold tracking-tight">Keep these documents ready</h3>
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {subsidy.documents.map((d) => (
                <li key={d} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3.5 py-3 text-sm text-white/85 ring-1 ring-white/10">
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-sun-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={DOC_ICON} />
                  </svg>
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/60">Not sure you have everything? Send us what you have on WhatsApp and we will check it with you.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Concentric-ring badge with the maximum subsidy and three facts around it. */
function SubsidyBadge() {
  return (
    <div className="relative size-[19rem] sm:size-[22rem]" aria-label={`Maximum subsidy ${subsidy.max}, paid to your bank`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(250,204,21,0.18)" strokeWidth="1" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="rgba(250,204,21,0.35)" strokeWidth="1.2" strokeDasharray="3 6" className="shape-spin origin-center" />
        <circle cx="100" cy="100" r="70" fill="url(#sb-fill)" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#facc15" strokeWidth="2" />
        <defs>
          <radialGradient id="sb-fill" cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#1e40af" />
            <stop offset="1" stopColor="#0b1f4d" />
          </radialGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-[0.7rem] font-bold tracking-[0.16em] text-sun-300 uppercase">Up to</p>
          <p className="text-[2.6rem] leading-none font-extrabold tracking-tight text-gradient-sun sm:text-5xl">{subsidy.max}</p>
          <p className="mt-1.5 text-xs text-white/70">for homes · 3 kW and above</p>
        </div>
      </div>
      <BadgeChip className="top-[4%] left-0" icon="bank">
        Paid to your bank (DBT)
      </BadgeChip>
      <BadgeChip className="top-[26%] -right-[8%] max-sm:-right-[2%] [animation-delay:-2s]" icon="clock">
        About 60–75 days
      </BadgeChip>
      <BadgeChip className="bottom-[5%] left-[8%] [animation-delay:-4s]" icon="shield">
        MNRE-approved installer
      </BadgeChip>
    </div>
  )
}

function BadgeChip({ className, icon, children }) {
  const d =
    icon === 'bank'
      ? 'M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18'
      : icon === 'clock'
        ? 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2'
        : 'M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5'
  return (
    <span className={`shape-float absolute inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold whitespace-nowrap text-solar-950 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)] ${className}`}>
      <span className="grid size-6 place-items-center rounded-full bg-sun-400">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={d} />
        </svg>
      </span>
      {children}
    </span>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-sun-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}
