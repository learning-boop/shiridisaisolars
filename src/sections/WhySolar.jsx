import SplitText from '../components/ui/SplitText'
import { WhatsAppIcon } from '../components/ui/Button'
import { calculator, subsidy } from '../data/site'
import { estimate } from '../lib/calc'
import { whatsappLink } from '../lib/contact'
import { scrollToHash } from '../hooks/useSmoothScroll'

/*
 * "Why go solar now", laid out after the client's mockup: a large home photo on the
 * left that fades into the page, with energy flowing along the cable from the
 * inverter to the battery and floating cards (85% dial, payback, subsidy, lower bills); copy, two
 * CTAs and a trust row on the right; a soft green wave in the corner.
 * Figures: subsidy and 70–90% are stated on the site; 85% and the payback come from
 * the savings calculator's example (₹3,000 bill, calc.js). Earlier versions are in
 * asset-sources/ (WhySolar.illustration.jsx.txt, WhySolar.photo-collage.jsx.txt, …).
 */
const ex = estimate(calculator.defaultBill, 'residential')
const share = Math.round((ex.monthlySavings / calculator.defaultBill) * 100)

/* photo + where its panels and inverter are, in the photo's own pixels */
const PHOTO = { src: '/media/photos/solar-home-inverter.webp', w: 1365, h: 768 }
// traced over the yellow cable in the photo: inverter → battery
const WIRE = 'M830 474 L830 504 Q830 520 815 522 L806 523 Q797 525 797 538 L797 553'
const INVERTER = { x: 823, y: 436 }
const BATTERY = { x: 824, y: 586 }

const TRUST = [
  ['Govt. Subsidy', 'Support', 'M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5'],
  ['Expert', 'Installation', 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9L7 22l5-3 5 3-1.2-8.1'],
  ['Long-Term', 'Savings', 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 15l2 2 4-4'],
]

export default function WhySolar() {
  return (
    <section
      id="why-solar"
      className="relative overflow-hidden bg-gradient-to-br from-[#eef5ff] via-white to-white py-[clamp(4rem,8vw,7rem)] lg:min-h-[44rem]"
      aria-label="Why go solar"
    >
      {/* soft green wave, bottom-right */}
      <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="pointer-events-none absolute right-0 bottom-0 h-40 w-[60%] text-leaf-500 max-lg:w-full" aria-hidden="true">
        <path d="M0 300 C220 230 420 300 600 200 C700 145 760 120 800 110 V300 Z" fill="currentColor" opacity="0.12" />
        <path d="M120 300 C330 250 520 290 680 220 C740 194 780 182 800 178 V300 Z" fill="currentColor" opacity="0.14" />
      </svg>

      {/* ── photo side (bleeds to the left edge, fades into the page) ── */}
      <div className="relative h-[26rem] max-lg:mb-36 sm:h-[32rem] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[56%]" data-reveal>
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:[mask-image:linear-gradient(to_right,black_78%,transparent_100%)]">
          <svg viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label="Modern home with rooftop solar panels an inverter and battery on the wall">
            <defs>
              <filter id="why-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <image href={PHOTO.src} width={PHOTO.w} height={PHOTO.h} preserveAspectRatio="xMidYMid slice" />
            {/* energy flowing along the cable from the inverter to the battery */}
            <path d={WIRE} fill="none" stroke="#facc15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" filter="url(#why-glow)" opacity="0.9" />
            <path d={WIRE} fill="none" stroke="#fff7cc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 14" className="why-flow" />
            <circle cx={INVERTER.x} cy={INVERTER.y} r="30" fill="#facc15" opacity="0.28" filter="url(#why-glow)" className="why-pulse" />
            <ellipse cx={BATTERY.x} cy={BATTERY.y} rx="38" ry="26" fill="#4ade80" opacity="0.25" filter="url(#why-glow)" className="why-pulse [animation-delay:-1s]" />
          </svg>
        </div>

        {/* floating: 85% dial */}
        <div className="shape-float absolute top-[8%] left-[5%] flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-[0_24px_50px_-22px_rgba(11,31,77,0.5)] ring-1 ring-line backdrop-blur lg:left-[9%]">
          <Dial pct={share} />
          <p className="text-sm leading-snug font-semibold text-solar-950">
            of your bill
            <br />
            covered by solar
          </p>
          <span className="absolute -top-3 -right-3 grid size-8 place-items-center rounded-full bg-leaf-500 text-white shadow" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <path d="M17 4c-6 0-11 3.5-11 9 0 2 .7 3.6 1.8 4.8C9 14 12 11 16 9c-3 2.4-5.4 5.4-6.6 9.6.8.3 1.6.4 2.6.4 5.5 0 9-5 9-11V4z" />
            </svg>
          </span>
        </div>

        {/* floating: payback, joined to the roof */}
        <div className="absolute bottom-[8%] left-[5%] lg:top-[12%] lg:right-[22%] lg:bottom-auto lg:left-auto">
          <svg viewBox="0 0 120 90" className="absolute top-full right-[60%] h-20 w-28 text-sun-400 max-sm:hidden" aria-hidden="true">
            <path d="M118 2 V40 H20 L4 88" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="4" cy="86" r="4" fill="currentColor" />
          </svg>
          <span className="pointer-events-none absolute -top-5 -right-5 text-sun-500" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 9l-2-3M11 6l-1-4M16 8l3-3" />
            </svg>
          </span>
          <div className="shape-float relative flex items-center gap-3 rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-700 px-4 py-3 text-white shadow-[0_20px_40px_-16px_rgba(22,163,74,0.8)] [animation-delay:-3s]">
            <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Paid back in</span>
              <span className="block text-xl font-extrabold">~{ex.paybackYears.toFixed(1)} yrs</span>
            </span>
          </div>
        </div>

        {/* floating: two stat cards at the bottom */}
        <div className="absolute inset-x-[4%] top-full mt-3 grid lg:top-auto lg:mt-0 grid-cols-2 gap-3 lg:right-[18%] lg:bottom-[9%] lg:left-[9%] lg:gap-4">
          <StatCard
            icon="M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"
            top="Up to"
            value={subsidy.max}
            label="Government Subsidy"
          />
          <StatCard icon="M4 20V14M9 20V10M14 20V12M19 20V6M3 9l5-4 5 3 7-5" value="70–90%" label="Lower Electricity Bills" />
        </div>
      </div>

      {/* ── copy side ── */}
      <div className="relative container-x max-lg:mt-10">
        <div className="lg:ml-[54%] lg:pl-6">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-sun-100/80 py-2 pr-5 pl-3 text-sm font-extrabold tracking-[0.12em] text-solar-900 uppercase ring-1 ring-sun-400/40" data-reveal>
            <svg viewBox="0 0 24 24" className="size-5 text-sun-500" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" fill="currentColor" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            Why go solar now
          </p>

          <div className="relative">
            <SplitText text="The sun pays you back. Every single day." className="h2 !text-[clamp(2.4rem,4.4vw,4rem)]" accent={[4, 5, 6, 7]} />
            {/* golden swoosh under the accent line */}
            <svg viewBox="0 0 300 30" className="pointer-events-none absolute -bottom-3 left-[38%] h-6 w-[46%] text-sun-500 max-sm:left-[30%] max-sm:w-[60%]" aria-hidden="true">
              <path d="M4 24 C80 6 200 2 296 10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          <p className="mt-8 max-w-xl text-[clamp(1.02rem,1.3vw,1.18rem)] leading-relaxed text-slate-600" data-reveal>
            With the government covering up to {subsidy.max} and most of our customers cutting their bills by 70–90%, rooftop solar has never made more sense for homes
            in Andhra Pradesh and Telangana.
          </p>

          <div className="mt-8 flex flex-wrap gap-3" data-reveal>
            <a
              href={whatsappLink('Hi, I would like a free solar consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-sun-400 px-6 py-3.5 font-bold text-solar-950 shadow-[0_14px_30px_-12px_rgba(234,179,8,0.75)] transition-colors hover:bg-sun-300"
            >
              <WhatsAppIcon className="size-5" />
              Get a Free Consultation
              <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#calculator"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#calculator')
              }}
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-bold text-solar-950 ring-1 ring-slate-300 transition-colors hover:ring-solar-900"
            >
              <svg viewBox="0 0 24 24" className="size-5 text-solar-800" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01" />
              </svg>
              Calculate Your Savings
            </a>
          </div>

          <ul className="mt-9 grid grid-cols-3 gap-3 border-t border-line pt-6 sm:gap-0" data-reveal>
            {TRUST.map(([a, b, d], i) => (
              <li key={a} className={`flex items-center gap-2.5 sm:gap-3 ${i > 0 ? 'sm:border-l sm:border-line sm:pl-5' : ''}`}>
                <svg viewBox="0 0 24 24" className="size-7 shrink-0 text-leaf-600" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={d} />
                </svg>
                <span className="text-[0.8rem] leading-tight font-semibold text-solar-950 sm:text-sm">
                  {a}
                  <br />
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`.why-flow{animation:whyflow 1.2s linear infinite}@keyframes whyflow{to{stroke-dashoffset:-40}}.why-pulse{transform-box:fill-box;transform-origin:center;animation:whypulse 2s ease-in-out infinite}@keyframes whypulse{50%{opacity:.08;transform:scale(1.25)}}@media (prefers-reduced-motion:reduce){.why-flow,.why-pulse{animation:none}}`}</style>
    </section>
  )
}

function Dial({ pct }) {
  const R = 30
  const C = 2 * Math.PI * R
  return (
    <div className="relative size-[4.5rem] shrink-0" role="img" aria-label={`${pct}% of your bill covered by solar`}>
      <svg viewBox="0 0 72 72" className="size-full -rotate-90">
        <circle cx="36" cy="36" r={R} fill="none" stroke="#fef3c7" strokeWidth="7" />
        <circle cx="36" cy="36" r={R} fill="none" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(C * pct) / 100} ${C}`} />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-lg font-extrabold text-solar-950">{pct}%</span>
    </div>
  )
}

function StatCard({ icon, top, value, label }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-[0_24px_50px_-24px_rgba(11,31,77,0.5)] ring-1 ring-line backdrop-blur sm:p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-600 sm:size-12">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={icon} />
        </svg>
      </span>
      <span className="min-w-0 leading-tight">
        {top && <span className="block text-xs font-semibold text-slate-600">{top}</span>}
        <span className="block text-[clamp(1.2rem,2vw,1.75rem)] font-extrabold tracking-tight text-solar-950">{value}</span>
        <span className="block text-xs font-semibold text-slate-700 sm:text-sm">{label}</span>
      </span>
    </div>
  )
}
