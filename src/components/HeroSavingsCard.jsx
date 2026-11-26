import { useMemo, useState } from 'react'
import { estimate } from '../lib/calc'
import { formatINR, whatsappLink } from '../lib/contact'
import { WhatsAppIcon } from './ui/Button'

const STEPS = [1500, 2000, 3000, 4000, 5000, 7500, 10000]

/** Frosted-glass instant estimate in the hero: pick a bill, see system, subsidy and savings. */
export default function HeroSavingsCard() {
  const [idx, setIdx] = useState(2)
  const bill = STEPS[idx]
  const r = useMemo(() => estimate(bill, 'residential'), [bill])
  const msg = `Hi, my monthly bill is about ${formatINR(bill)}. Your site suggests a ${r.kw} kW system with ${formatINR(r.subsidy)} subsidy. Please share an exact quote.`

  return (
    <div className="relative rounded-[1.75rem] bg-white/10 p-6 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/25 backdrop-blur-xl">
      <div className="pointer-events-none absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-sun-300 to-transparent" />
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold">Instant home estimate</p>
        <span className="rounded-full bg-leaf-600 px-2.5 py-1 text-[0.7rem] font-bold">Free</span>
      </div>

      <p className="mt-5 text-xs font-semibold tracking-wide text-white/60 uppercase">Your monthly electricity bill</p>
      <div className="mt-2 grid grid-cols-7 gap-1.5" role="radiogroup" aria-label="Monthly bill">
        {STEPS.map((b, i) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={i === idx}
            onClick={() => setIdx(i)}
            className={`rounded-lg py-2 text-[0.72rem] font-bold transition-all ${
              i === idx ? 'bg-sun-400 text-solar-950 shadow-[0_6px_20px_-6px_rgba(250,204,21,0.8)]' : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            {b >= 10000 ? '10k+' : `${b / 1000}k`}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        <Stat label="System" value={`${r.kw} kW`} />
        <Stat label="Subsidy" value={formatINR(r.subsidy)} accent />
        <Stat label="Saves / month" value={formatINR(r.monthlySavings)} />
      </div>

      <a
        href={whatsappLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex items-center justify-between rounded-full bg-sun-400 px-5 py-3.5 text-sm font-bold text-solar-950 transition-colors hover:bg-sun-300"
      >
        Get my exact quote
        <WhatsAppIcon className="size-4" />
      </a>
      <p className="mt-3 text-center text-[0.7rem] text-white/50">Estimate · exact quote after a free site survey</p>
    </div>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div className="rounded-xl bg-solar-950/40 px-2 py-3 ring-1 ring-white/10">
      <p className={`text-[1.05rem] font-extrabold tracking-tight ${accent ? 'text-sun-400' : ''}`}>{value}</p>
      <p className="mt-0.5 text-[0.68rem] font-semibold text-white/55">{label}</p>
    </div>
  )
}
