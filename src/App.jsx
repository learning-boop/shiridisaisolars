import { useRef } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ContactDock from './components/layout/ContactDock'
import Hero from './sections/Hero'
import TrustMarquee from './sections/TrustMarquee'
import ServicesBento from './sections/ServicesBento'
import WhySolar from './sections/WhySolar'
import EnergyDay from './sections/EnergyDay'
import Process from './sections/Process'
import Calculator from './sections/Calculator'
import Subsidy from './sections/Subsidy'
import Projects from './sections/Projects'
import Testimonials from './sections/Testimonials'
import About from './sections/About'
import FAQ from './sections/FAQ'
import CtaBand from './sections/CtaBand'
import Contact from './sections/Contact'
import { useDeviceTier, useReducedMotion } from './hooks/useDeviceTier'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useScrollAnimations } from './hooks/useScrollAnimations'

export default function App() {
  const root = useRef(null)
  const tier = useDeviceTier()
  const reduced = useReducedMotion()
  useSmoothScroll(!reduced)
  useScrollAnimations(root, reduced)

  return (
    <div ref={root}>
      <a href="#residential" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-sun-400 focus:px-4 focus:py-2 focus:text-solar-950">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero tier={tier} reduced={reduced} />
        <TrustMarquee />
        <ServicesBento />
        <WhySolar />
        <EnergyDay reduced={reduced} />
        <Process reduced={reduced} />
        <Calculator />
        <Subsidy />
        <Projects />
        <Testimonials reduced={reduced} />
        <About />
        <FAQ />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <ContactDock />
    </div>
  )
}
