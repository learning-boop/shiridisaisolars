import { useMemo, useState } from 'react'
import SectionHeader from '../components/ui/SectionHeader'
import AnimatedNumber from '../components/ui/AnimatedNumber'
import { WhatsAppIcon } from '../components/ui/Button'
import { calculator as cfg } from '../data/site'
import { estimate } from '../lib/calc'
import { formatINR, whatsappLink } from '../lib/contact'
import Decor from '../components/ui/Shapes'

/*
 * Savings calculator. Same formula as before (lib/calc.js + calculator in site.js);
 * this file only changes the presentation. The 25-year figures use the panels'
 * 25-year power-output warranty and today's tariff (no escalation), and say so.
 * The version before this redesign is saved in asset-sources/Calculator.before-redesign.jsx.txt.
 */
const TYPES = [
  { key: 'residential', label: 'Home', note: 'PM Surya Ghar subsidy', icon: 'home' },
  { key: 'commercial', label: 'Business', note: 'Net metering & ROI', icon: 'shop' },
  { key: 'industrial', label: 'Industry', note: 'Depreciation benefit', icon: 'factory' },
]
const PRESETS = [1500, 3000, 5000, 10000, 20000]
const LIFE = 25 // years, panel power-output warranty

const inr = (v) => formatINR(v)
const oneDecimal = (v) => v.toFixed(1)
const short = (v) => (v >= 1000 ? `₹${v / 1000}k` : `₹${v}`)

export default function Calculator() {
  const [bill, setBill] = useState(cfg.defaultBill)
  const [type, setType] = useState('residential')
  const r = useMemo(() => estimate(bill, type), [bill, type])
  const fill = ((bill - cfg.minBill) / (cfg.maxBill - cfg.minBill)) * 100
  const blocks = Math.max(r.kw, 10)
  const lifetime = r.yearlySavings * LIFE
  const payShare = Math.min(1, r.paybackYears / LIFE)
  const subsidyShare = r.systemCost > 0 ? r.subsidy / r.systemCost : 0
  const typeLabel = TYPES.find((t) => t.key === type).label

  const share = [
    `Hi, I used your solar calculator.`,
    `Monthly bill: ${formatINR(bill)} (${typeLabel})`,
    `Suggested system: ${r.kw} kW`,
    `Estimated cost after subsidy: ${formatINR(r.netCost)}`,
    `Please share an exact quote.`,
  ].join('\n')

  return (
    <section id="calculator" className="relative overflow-hidden bg-gradient-to-b from-sun-50 via-[#fffbea] to-sun-50 py-[clamp(4.5rem,10vw,8rem)]" aria-label="Solar savings calculator">
      <Decor set="calculator" />
      <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="container-x relative">
        <SectionHeader
          align="center"
          eyebrow="Savings calculator"
          title="See what your roof could save."
          accent={[4, 5]}
          lead="Move the slider to your average monthly electricity bill. We’ll size a system and estimate your costs, subsidy and payback."
        />

        <div className="mt-14 grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_90px_-35px_rgba(11,31,77,0.4)] ring-1 ring-line lg:grid-cols-12">
          {/* ───────── inputs ───────── */}
          <div className="flex flex-col p-[clamp(1.5rem,3.5vw,2.75rem)] lg:col-span-6" data-reveal>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="bill" className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
                Monthly electricity bill
              </label>
              <div className="flex items-baseline rounded-xl bg-paper px-3 py-1.5 ring-1 ring-line focus-within:ring-2 focus-within:ring-solar-600">
                <span className="text-muted">₹</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={cfg.minBill}
                  max={cfg.maxBill}
                  step={100}
                  value={bill}
                  onChange={(e) => setBill(Math.min(cfg.maxBill, Math.max(0, Number(e.target.value) || 0)))}
                  onBlur={() => setBill((b) => Math.max(cfg.minBill, b))}
                  className="w-20 bg-transparent text-right text-base font-bold text-solar-950 outline-none"
                  aria-label="Monthly bill in rupees"
                />
              </div>
            </div>

            <p className="mt-5 flex items-baseline gap-2 leading-none">
              <span className="text-[clamp(3rem,6vw,4.75rem)] font-extrabold tracking-tight text-solar-950">
                <AnimatedNumber value={bill} format={inr} />
              </span>
              <span className="text-lg font-semibold text-muted">/ month</span>
            </p>

            <input
              id="bill"
              type="range"
              min={cfg.minBill}
              max={cfg.maxBill}
              step={100}
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="range mt-7"
              style={{ '--fill': `${fill}%` }}
            />
            <div className="mt-2.5 flex justify-between text-xs font-semibold text-slate-400">
              <span>{formatINR(cfg.minBill)}</span>
              <span>{formatINR(cfg.maxBill)}</span>
            </div>

            {/* quick picks */}
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Common bill amounts">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setBill(p)}
                  aria-pressed={bill === p}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 transition-colors ${
                    bill === p ? 'bg-sun-400 text-solar-950 ring-sun-400' : 'bg-white text-slate-600 ring-line hover:ring-sun-400 hover:text-solar-950'
                  }`}
                >
                  {short(p)}
                </button>
              ))}
            </div>

            {/* property type */}
            <fieldset className="mt-8">
              <legend className="mb-3 text-xs font-bold tracking-[0.14em] text-muted uppercase">Property type</legend>
              <div className="grid grid-cols-3 gap-2.5">
                {TYPES.map((t) => {
                  const on = type === t.key
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setType(t.key)}
                      aria-pressed={on}
                      className={`flex flex-col items-start rounded-2xl p-3.5 text-left ring-1 transition-all duration-300 sm:p-4 ${
                        on ? 'bg-solar-900 text-white shadow-[0_14px_30px_-14px_rgba(11,31,77,0.7)] ring-solar-900' : 'bg-paper text-solar-950 ring-line hover:ring-solar-600/40'
                      }`}
                    >
                      <span className={`grid size-9 place-items-center rounded-xl ${on ? 'bg-sun-400 text-solar-950' : 'bg-white text-solar-700 ring-1 ring-line'}`}>
                        <TypeIcon name={t.icon} />
                      </span>
                      <span className="mt-3 text-sm font-extrabold">{t.label}</span>
                      <span className={`mt-0.5 text-[0.68rem] leading-snug ${on ? 'text-white/65' : 'text-muted'}`}>{t.note}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* recommended system */}
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-sun-50 to-white p-5 ring-1 ring-sun-400/30">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-sun-600 uppercase">Recommended system</p>
                  <p className="mt-1.5 text-[2.6rem] leading-none font-extrabold tracking-tight text-solar-950">
                    <AnimatedNumber value={r.kw} /> <span className="text-xl">kW</span>
                  </p>
                </div>
                <p className="text-right text-xs text-muted">
                  Roof space
                  <span className="block text-base font-extrabold text-solar-950">
                    ~{r.roof[0]}–{r.roof[1]} m²
                  </span>
                </p>
              </div>
              <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(16px,1fr))] gap-1.5" aria-hidden="true">
                {Array.from({ length: blocks }).map((_, i) => (
                  <span
                    key={i}
                    className={`aspect-[1/1.5] rounded-[3px] transition-all duration-500 ${i < r.kw ? 'bg-[linear-gradient(135deg,#3b82f6,#1e3a8a)] ring-1 ring-sun-400' : 'bg-solar-950/[0.07]'}`}
                    style={{ transitionDelay: `${i * 12}ms` }}
                  />
                ))}
              </div>
              <p className="mt-2 text-[0.7rem] text-muted">Each block = 1 kW of panels</p>
            </div>

            <p className="mt-6 text-[0.72rem] leading-relaxed text-muted">
              Estimates only. Assumes about 1 kW per {formatINR(cfg.billPerKw)} of monthly bill, {formatINR(cfg.costPerKw)} per kW installed and{' '}
              {Math.round(cfg.savingsShare * 100)}% of your bill saved. The PM Surya Ghar subsidy applies to homes only. Your exact quote follows a free site survey.
            </p>
          </div>

          {/* ───────── results ───────── */}
          <div className="on-dark relative flex flex-col overflow-hidden bg-gradient-to-br from-solar-800 via-solar-900 to-solar-950 p-[clamp(1.5rem,3.5vw,2.75rem)] text-white lg:col-span-6" data-reveal data-reveal-delay="0.1">
            <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.3),transparent_65%)]" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35),transparent_65%)]" />

            {/* payback ring */}
            <div className="relative flex items-center gap-6">
              <PaybackRing share={payShare} years={r.paybackYears} />
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-sun-300 uppercase">Pays for itself in</p>
                <p className="mt-1 text-[2.4rem] leading-none font-extrabold tracking-tight">
                  <AnimatedNumber value={r.paybackYears} format={oneDecimal} /> <span className="text-lg font-bold text-white/70">years</span>
                </p>
                <p className="mt-2 max-w-[15rem] text-sm text-white/65">
                  Then about <span className="font-bold text-leaf-500">{Math.max(0, LIFE - r.paybackYears).toFixed(0)} years</span> of power at almost no cost, over the panels&apos; 25-year
                  warranty.
                </p>
              </div>
            </div>

            {/* key numbers */}
            <dl className="relative mt-7 grid grid-cols-2 gap-3">
              <Tile label="Monthly savings" value={r.monthlySavings} tone="text-sun-400" />
              <Tile label="Yearly savings" value={r.yearlySavings} tone="text-white" />
              <Tile label="Your investment" value={r.netCost} tone="text-white" />
              <Tile label={`Savings over ${LIFE} years*`} value={lifetime} tone="text-leaf-500" />
            </dl>

            {/* cost breakdown */}
            <div className="relative mt-6 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-white/70">System cost (est.)</span>
                <span className="font-bold">
                  <AnimatedNumber value={r.systemCost} format={inr} />
                </span>
              </div>
              <div className="mt-3 flex h-3.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                <span className="h-full bg-leaf-500 transition-[width] duration-700" style={{ width: `${subsidyShare * 100}%` }} />
                <span className="h-full flex-1 bg-gradient-to-r from-sun-400 to-amber" />
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs">
                <span className="flex items-center gap-1.5 text-white/70">
                  <span className="size-2 rounded-full bg-leaf-500" />
                  {type === 'residential' ? (
                    <>
                      PM Surya Ghar subsidy <b className="text-white">−{formatINR(r.subsidy)}</b>
                    </>
                  ) : (
                    'Subsidy: homes only'
                  )}
                </span>
                <span className="flex items-center gap-1.5 text-white/70">
                  <span className="size-2 rounded-full bg-sun-400" />
                  You pay <b className="text-white">{formatINR(r.netCost)}</b>
                </span>
              </div>
            </div>

            {/* what the quote covers (from the process steps) */}
            <ul className="relative mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/80">
              {['Free site survey', type === 'residential' ? 'Subsidy paperwork' : 'ROI analysis', 'Installation & commissioning', 'Net meter connection'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-sun-400" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(share)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-6 flex items-center justify-between rounded-full bg-sun-400 px-6 py-4 font-bold text-solar-950 shadow-[0_14px_34px_-12px_rgba(250,204,21,0.7)] transition-colors duration-300 hover:bg-sun-300 lg:mt-auto"
            >
              Send this estimate for an exact quote
              <span className="grid size-9 place-items-center rounded-full bg-solar-950 text-sun-400 transition-transform duration-300 group-hover:scale-110">
                <WhatsAppIcon className="size-4" />
              </span>
            </a>
            <p className="relative mt-3 text-center text-[0.7rem] text-white/45">*At today&apos;s tariff, without price rises or panel ageing.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tile({ label, value, tone }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
      <dt className="text-xs text-white/60">{label}</dt>
      <dd className={`mt-1.5 text-[1.35rem] leading-none font-extrabold tracking-tight tabular-nums ${tone}`}>
        <AnimatedNumber value={value} format={inr} />
      </dd>
    </div>
  )
}

/** Ring over the panels' 25-year life: yellow = payback years, green = the rest. */
function PaybackRing({ share, years }) {
  const R = 52
  const C = 2 * Math.PI * R
  return (
    <div className="relative size-32 shrink-0" role="img" aria-label={`Payback in about ${years.toFixed(1)} of 25 years`}>
      <svg viewBox="0 0 128 128" className="size-full -rotate-90">
        <circle cx="64" cy="64" r={R} fill="none" stroke="#22c55e" strokeOpacity="0.85" strokeWidth="12" />
        <circle
          cx="64"
          cy="64"
          r={R}
          fill="none"
          stroke="#facc15"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${C * share} ${C}`}
          style={{ transition: 'stroke-dasharray 0.7s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-[0.62rem] font-bold tracking-wider text-white/60 uppercase">25-yr life</p>
          <p className="text-sm font-extrabold text-white">{Math.round(share * 100)}%</p>
          <p className="text-[0.6rem] text-white/55">to pay back</p>
        </div>
      </div>
    </div>
  )
}

function TypeIcon({ name }) {
  const p = { viewBox: '0 0 24 24', className: 'size-5', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'home')
    return (
      <svg {...p}>
        <path d="M3.5 11L12 4l8.5 7" />
        <path d="M5.5 9.5V20h13V9.5" />
        <path d="M10 20v-5h4v5" />
      </svg>
    )
  if (name === 'shop')
    return (
      <svg {...p}>
        <path d="M4 9l1.5-5h13L20 9" />
        <path d="M4 9h16v2a3 3 0 0 1-5.3 1.9A3 3 0 0 1 12 14a3 3 0 0 1-2.7-1.1A3 3 0 0 1 4 11z" />
        <path d="M5.5 13.5V20h13v-6.5" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M3 20V10l5 3V10l5 3V6h3l1 14z" />
      <path d="M3 20h18" />
    </svg>
  )
}
