import SplitText from '../components/ui/SplitText'
import { subsidy } from '../data/site'

/* Every figure below is stated on the company's current site (home, FAQ, about). */
const NUMBERS = [
  { value: subsidy.max, label: 'PM Surya Ghar subsidy for homes', note: 'Credited to your bank by DBT' },
  { value: '70–90%', label: 'Lower electricity bills', note: 'What most of our customers save' },
  { value: '3–5 yrs', label: 'Typical payback', note: 'With current tariffs and subsidy' },
  { value: '25 yrs', label: 'Panel power-output warranty', note: 'Plus 10 years on materials' },
]

export default function WhySolarClassic() {
  return (
    <section id="why-solar" className="on-dark relative overflow-hidden bg-solar-950 py-[clamp(4.5rem,10vw,8rem)] text-white" aria-label="Why go solar">
      <div className="pointer-events-none absolute top-1/2 -left-40 size-[44rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.16),transparent_60%)]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5" data-reveal>
            Why go solar now
          </p>
          <SplitText text="The sun pays you back. Every single day." className="h2" accent={[4, 5, 6, 7]} />
          <p className="lead mt-6 max-w-md" data-reveal>
            With the government covering up to {subsidy.max} and most of our customers cutting their bills by 70–90%, rooftop solar has never made more sense for
            homes in Andhra Pradesh and Telangana.
          </p>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:col-span-7">
          {NUMBERS.map((n, i) => (
            <div key={n.label} className="bg-solar-950 p-8 transition-colors duration-500 hover:bg-solar-900" data-reveal data-reveal-delay={i * 0.07}>
              <dd className="text-[clamp(2.6rem,5vw,4rem)] leading-none font-extrabold tracking-tight text-gradient-sun">{n.value}</dd>
              <dt className="mt-4 text-lg font-bold">{n.label}</dt>
              <p className="mt-1 text-sm text-white/55">{n.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
