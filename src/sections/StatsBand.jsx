import { stats } from '../data/site'

/** Sun-yellow band of key numbers (echoes the yellow stats band on the current site). */
export default function StatsBand() {
  return (
    <section className="relative bg-sun-400" aria-label="Key numbers">
      <div className="bg-dots absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-9 text-center lg:py-11 ${i % 2 ? 'border-l border-solar-950/10' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t border-solar-950/10 lg:border-t-0' : ''}`}
              data-reveal
              data-reveal-delay={i * 0.06}
            >
              <dd className="text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none font-extrabold tracking-tight text-solar-950">
                {s.prefix}
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
              <dt className="mt-2 text-sm font-semibold text-solar-950/70">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
