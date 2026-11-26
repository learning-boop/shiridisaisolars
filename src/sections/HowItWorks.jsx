import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import SectionHeader from '../components/ui/SectionHeader'
import { howSolarWorks } from '../data/site'
import { useInView } from '../hooks/useInView'
import SceneBoundary from '../components/SceneBoundary'

// Loaded only when the section approaches the viewport.
const HowScene = lazy(() => import('../three/HowScene'))

const ICONS = [
  'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  'M5 4h14v16H5zM9 9h6M13 13l-2 3h3l-2 3',
  'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  'M4 20V8l4-4 4 4v12M12 12h8v8h-8M16 4v4M14 6h4',
]

/** No-WebGL version: the same four steps as a simple flow diagram. */
function FlowDiagram({ step, setStep }) {
  return (
    <div className="grid h-full grid-cols-2 place-content-center gap-4 p-8 sm:grid-cols-4">
      {howSolarWorks.map((s, i) => (
        <button
          key={s.key}
          onClick={() => setStep(i)}
          className={`flex flex-col items-center gap-3 rounded-2xl border p-6 transition-colors ${
            i === step ? 'border-sun-400 bg-sun-400/10 text-sun-400' : 'border-white/10 text-white/60'
          }`}
        >
          <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={ICONS[i]} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-semibold">{s.title}</span>
        </button>
      ))}
    </div>
  )
}

export default function HowItWorks({ tier }) {
  const section = useRef(null)
  const near = useInView(section, { rootMargin: '600px', once: true })
  const visible = useInView(section, { rootMargin: '100px' })
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)

  // auto-advance until the visitor takes control
  useEffect(() => {
    if (!auto || !visible) return
    const id = setInterval(() => setStep((s) => (s + 1) % howSolarWorks.length), 5500)
    return () => clearInterval(id)
  }, [auto, visible])

  const choose = (i) => {
    setAuto(false)
    setStep(i)
  }

  return (
    <section id="how-it-works" ref={section} className="on-dark relative overflow-hidden bg-solar-950 py-[clamp(4.5rem,10vw,8rem)]" aria-label="How solar works">
      <div className="container-x">
        <SectionHeader
          eyebrow="How solar works"
          title="Sunlight in. Savings out."
          accent={[2, 3]}
          lead="Four steps from your rooftop to your meter. Tap a step — or any object in the model — to follow the energy."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-[2rem] border hairline bg-[radial-gradient(ellipse_at_50%_30%,#1e3a8a,#0b1f4d_70%)] shadow-2xl shadow-black/30 max-lg:aspect-square lg:order-2 lg:col-span-8" data-reveal>
            {tier === 'fallback' ? (
              <FlowDiagram step={step} setStep={choose} />
            ) : (
              near && (
                <SceneBoundary fallback={<FlowDiagram step={step} setStep={choose} />}>
                  <Suspense fallback={<div className="absolute inset-0 grid place-items-center text-sm text-white/40">Loading 3D model…</div>}>
                    <HowScene step={step} setStep={choose} tier={tier} active={visible} />
                  </Suspense>
                </SceneBoundary>
              )
            )}
            <div className="pointer-events-none absolute top-5 left-5 rounded-full border border-white/10 bg-solar-950/60 px-3 py-1.5 text-xs text-white/60 backdrop-blur">
              Interactive 3D · tap objects
            </div>
          </div>

          <ol className="order-2 lg:order-1 lg:col-span-4" role="tablist" aria-label="Steps">
            {howSolarWorks.map((s, i) => {
              const on = i === step
              return (
                <li key={s.key} className="border-b hairline first:border-t">
                  <button
                    role="tab"
                    aria-selected={on}
                    onClick={() => choose(i)}
                    className="group relative w-full py-6 text-left"
                  >
                    <span
                      className={`absolute top-0 left-0 h-0.5 bg-sun-400 transition-all duration-[5500ms] ease-linear ${on && auto ? 'w-full' : on ? 'w-full duration-500' : 'w-0 duration-0'}`}
                      aria-hidden="true"
                    />
                    <span className="flex items-center gap-4">
                      <span className={`font-display text-sm transition-colors ${on ? 'text-sun-400' : 'text-white/35'}`}>0{i + 1}</span>
                      <span className={`text-xl font-bold tracking-tight transition-colors ${on ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>
                        {s.title}
                      </span>
                    </span>
                    <span className={`grid transition-all duration-700 ease-out-expo ${on ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <span className="overflow-hidden pl-9 text-white/70">{s.body}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
