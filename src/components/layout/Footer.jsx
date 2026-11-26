import Logo from './Logo'
import { PhoneIcon, WhatsAppIcon } from '../ui/Button'
import { company, nav, certifications, serviceAreas, subsidy } from '../../data/site'
import { scrollToHash } from '../../hooks/useSmoothScroll'
import { whatsappLink } from '../../lib/contact'

/*
 * Site footer: brand + certifications, page links, solutions, contact details,
 * service areas and a bottom bar with "back to top". All details come from
 * site.js. The version before this redesign is saved in
 * asset-sources/Footer.before-redesign.jsx.txt.
 */
const YEAR = new Date().getFullYear()

const SOLUTIONS = [
  ['Residential rooftop solar', '#residential'],
  ['Commercial solar', '#residential'],
  ['Industrial solar', '#residential'],
  [`PM Surya Ghar subsidy (up to ${subsidy.max})`, '#subsidy'],
  ['Savings calculator', '#calculator'],
  ['Maintenance & support', '#contact'],
]

export default function Footer() {
  const go = (e, href) => {
    e.preventDefault()
    scrollToHash(href)
  }
  const toTop = (e) => {
    e.preventDefault()
    scrollToHash('#top')
  }

  return (
    <footer className="on-dark relative overflow-hidden bg-gradient-to-b from-solar-950 to-night pt-20 pb-28 text-white md:pb-10">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sun-500 via-amber to-leaf-600" />
      {/* backdrop: sun glow, dot grid, big brand line */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.12),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <p className="absolute inset-x-0 bottom-16 text-center text-[clamp(2.5rem,6.6vw,7.5rem)] leading-none font-extrabold tracking-tighter whitespace-nowrap text-white/[0.035] max-md:hidden">
          ENERGY THAT MOVES YOU
        </p>
      </div>

      <div className="relative container-x">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* brand */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-[1.4rem] bg-white p-4 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.7)]">
              <Logo variant="full" className="w-40" />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Rooftop solar for homes, businesses and industry across {company.regions}. MNRE-approved installer based in Vijayawada.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {certifications.slice(0, 3).map((c) => (
                <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/75 ring-1 ring-white/12">
                  <svg viewBox="0 0 24 24" className="size-3.5 text-leaf-500" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z" />
                    <path d="M8.5 12l2.5 2.5 4.5-5" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* explore */}
          <nav className="lg:col-span-2" aria-label="Footer">
            <ColTitle>Explore</ColTitle>
            <ul className="space-y-3 text-sm">
              {[...nav, { label: 'Contact', href: '#contact' }].map((n) => (
                <li key={n.href}>
                  <FooterLink href={n.href} onClick={(e) => go(e, n.href)}>
                    {n.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* solutions */}
          <div className="lg:col-span-3">
            <ColTitle>Solutions</ColTitle>
            <ul className="space-y-3 text-sm">
              {SOLUTIONS.map(([label, href]) => (
                <li key={label}>
                  <FooterLink href={href} onClick={(e) => go(e, href)}>
                    {label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div className="lg:col-span-3">
            <ColTitle>Talk to us</ColTitle>
            <ul className="space-y-3.5 text-sm">
              {company.phones.map((p) => (
                <ContactRow key={p.href} icon={<PhoneIcon className="size-4" />} href={p.href}>
                  {p.label}
                </ContactRow>
              ))}
              <ContactRow icon={<MailIcon />} href={`mailto:${company.email}`}>
                {company.email}
              </ContactRow>
              <ContactRow icon={<PinIcon />} href={company.mapUrl} external>
                {company.address.join(', ')}
              </ContactRow>
              <ContactRow icon={<ClockIcon />}>{company.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}</ContactRow>
            </ul>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf-600 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(22,163,74,0.8)] transition-colors hover:bg-leaf-700"
            >
              <WhatsAppIcon className="size-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* service areas */}
        <div className="mt-14 rounded-[1.4rem] bg-white/[0.04] p-5 ring-1 ring-white/10 md:p-6">
          <p className="text-xs font-bold tracking-[0.16em] text-sun-400 uppercase">Areas we serve</p>
          <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
            {serviceAreas.map((a) => (
              <li key={a} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p>
              © {YEAR} {company.name}. All rights reserved.
            </p>
            <p>Subsidy figures follow PM Surya Ghar scheme guidelines. Calculator results are estimates.</p>
          </div>
          <a
            href="#top"
            onClick={toTop}
            className="group inline-flex items-center gap-3 rounded-full bg-white/[0.06] py-1.5 pr-1.5 pl-4 md:mr-20 text-sm font-bold text-white/80 ring-1 ring-white/12 transition-colors hover:bg-white hover:text-solar-950"
          >
            Back to top
            <span className="grid size-8 place-items-center rounded-full bg-sun-400 text-solar-950 transition-transform duration-300 group-hover:-translate-y-0.5">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

function ColTitle({ children }) {
  return (
    <p className="mb-5 flex items-center gap-2 text-sm font-extrabold tracking-wide text-white">
      <span className="h-0.5 w-5 rounded-full bg-sun-400" />
      {children}
    </p>
  )
}

function FooterLink({ href, onClick, children }) {
  return (
    <a href={href} onClick={onClick} className="group inline-flex items-center gap-1.5 text-white/65 transition-colors hover:text-white">
      <span className="h-px w-0 bg-sun-400 transition-all duration-300 group-hover:w-3" />
      {children}
    </a>
  )
}

function ContactRow({ icon, href, external, children }) {
  const inner = (
    <>
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-sun-400 ring-1 ring-white/10">{icon}</span>
      <span className="pt-1.5 leading-snug">{children}</span>
    </>
  )
  return (
    <li>
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="flex items-start gap-3 text-white/75 transition-colors hover:text-white"
        >
          {inner}
        </a>
      ) : (
        <span className="flex items-start gap-3 text-white/60">{inner}</span>
      )}
    </li>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}
