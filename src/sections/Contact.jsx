import { useState } from 'react'
import { useOpenNow } from '../hooks/useOpenNow'
import SplitText from '../components/ui/SplitText'
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from '../components/ui/Button'
import { company, serviceAreas, systemSizes, certifications } from '../data/site'
import { whatsappLink } from '../lib/contact'
import Decor from '../components/ui/Shapes'

const empty = { name: '', phone: '', email: '', city: '', type: 'Home', size: '', message: '' }
const TYPES = ['Home', 'Business', 'Industry']

/**
 * The enquiry form has no backend yet: on submit it opens WhatsApp with the
 * details pre-filled (the channel the business already answers fastest),
 * with email as a fallback. Swap `send` for an API call when one exists.
 * The version before this redesign is saved in asset-sources/Contact.before-redesign.jsx.txt.
 */
export default function Contact() {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const open = useOpenNow()

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const validate = () => {
    const e = {}
    if (!f.name.trim()) e.name = 'Please enter your name'
    if (!/^[+\d][\d\s-]{9,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please check the email address'
    if (!f.city) e.city = 'Please choose your city'
    setErrors(e)
    return !Object.keys(e).length
  }

  const message = () =>
    [
      'Hi, I would like a free solar quote.',
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      f.email && `Email: ${f.email}`,
      `City: ${f.city}`,
      `Property: ${f.type}`,
      f.size && `System size: ${f.size}`,
      f.message && `Notes: ${f.message}`,
    ]
      .filter(Boolean)
      .join('\n')

  const send = (e) => {
    e.preventDefault()
    if (!validate()) return
    window.open(whatsappLink(message()), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const mailto = `mailto:${company.email}?subject=${encodeURIComponent('Solar quote request')}&body=${encodeURIComponent(message())}`

  return (
    <section id="contact" className="on-dark relative overflow-hidden bg-gradient-to-br from-solar-800 via-solar-900 to-solar-950 py-[clamp(4.5rem,10vw,8rem)] text-white" aria-label="Contact and enquiry">
      <Decor set="contact" />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.22),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* ───────── left: heading, next steps, ways to reach us ───────── */}
        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow mb-5" data-reveal>
            Free consultation
          </p>
          <SplitText text="Let’s put your roof to work." className="h2" accent={[4, 5]} />
          <p className="lead mt-6 max-w-md" data-reveal>
            Tell us a little about your property. Our solar experts will get back with a free site survey and a customised quote.
          </p>

          {/* what happens next */}
          <ol className="mt-8 grid grid-cols-3 gap-2" data-reveal>
            {['Send your enquiry', 'We call you back', 'Free survey & quote'].map((t, i) => (
              <li key={t} className="relative rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10">
                <span className="grid size-7 place-items-center rounded-full bg-sun-400 text-xs font-extrabold text-solar-950">{i + 1}</span>
                <p className="mt-2.5 text-[0.8rem] leading-snug font-semibold text-white/85">{t}</p>
                {i < 2 && (
                  <span className="absolute top-1/2 -right-2 z-10 hidden size-4 -translate-y-1/2 place-items-center rounded-full bg-solar-900 text-sun-400 sm:grid" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </li>
            ))}
          </ol>

          {/* ways to reach us */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2" data-reveal>
            <MethodCard
              href={whatsappLink()}
              external
              tone="bg-leaf-600 text-white"
              icon={<WhatsAppIcon className="size-5" />}
              label="WhatsApp"
              value="Chat with us now"
              highlight
            />
            <MethodCard href={company.phones[0].href} tone="bg-sun-400 text-solar-950" icon={<PhoneIcon className="size-5" />} label="Call us" value={company.phones[0].label}>
              <a href={company.phones[1].href} className="relative mt-0.5 block text-sm text-white/60 hover:text-white">
                {company.phones[1].label}
              </a>
            </MethodCard>
            <MethodCard href={`mailto:${company.email}`} tone="bg-white text-solar-900" icon={<MailIcon />} label="Email" value={company.email} wide />
            <MethodCard href={company.mapUrl} external tone="bg-alert text-white" icon={<PinIcon />} label="Visit our office" value={`${company.address[0]}, Vijayawada`} wide>
              <span className="relative mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sun-400">
                Get directions <ArrowIcon className="size-3.5" />
              </span>
            </MethodCard>
          </div>

          {/* hours */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/[0.06] px-5 py-4 ring-1 ring-white/10" data-reveal>
            <span className="flex items-center gap-2.5 text-sm">
              <span className={`relative flex size-2.5`}>
                {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf-500 opacity-75" />}
                <span className={`relative inline-flex size-2.5 rounded-full ${open ? 'bg-leaf-500' : 'bg-slate-400'}`} />
              </span>
              <b>{open ? 'Open now' : 'Closed now'}</b>
              <span className="text-white/60">· WhatsApp us anytime</span>
            </span>
            <span className="text-sm text-white/70">
              {company.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}
            </span>
          </div>
        </div>

        {/* ───────── right: the form ───────── */}
        <form
          onSubmit={send}
          noValidate
          className="relative min-w-0 overflow-hidden rounded-[2rem] bg-white p-[clamp(1.5rem,4vw,3rem)] text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] lg:col-span-7"
          data-reveal
        >
          <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-sun-400 via-amber to-leaf-500" aria-hidden="true" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-sun-300 to-amber text-solar-950">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              </span>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-solar-950">Get your free solar quote</h3>
                <p className="text-sm text-muted">Takes about a minute</p>
              </div>
            </div>
            <span className="rounded-full bg-leaf-50 px-3 py-1 text-xs font-bold text-leaf-700 ring-1 ring-leaf-600/20">Free site survey</span>
          </div>

          {/* property type */}
          <fieldset className="mt-7">
            <legend className="text-sm font-semibold text-slate-700">Property type</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={f.type === t}
                  onClick={() => setF({ ...f, type: t })}
                  className={`rounded-xl py-2.5 text-sm font-bold ring-1 transition-colors ${
                    f.type === t ? 'bg-solar-900 text-white ring-solar-900' : 'bg-paper text-slate-600 ring-line hover:text-solar-900'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <Field label="Full name *" error={errors.name} icon="user">
              <input className="field !pl-11" value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} />
            </Field>
            <Field label="Phone *" error={errors.phone} icon="phone">
              <input className="field !pl-11" value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" placeholder="+91" aria-invalid={!!errors.phone} />
            </Field>
            <Field label="Email" error={errors.email} icon="mail">
              <input className="field !pl-11" value={f.email} onChange={set('email')} type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} />
            </Field>
            <Field label="City *" error={errors.city} icon="pin">
              <select className="field !pl-11" value={f.city} onChange={set('city')} aria-invalid={!!errors.city}>
                <option value="">Select your city</option>
                {serviceAreas.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred system size" className="sm:col-span-2" icon="sun">
              <select className="field !pl-11" value={f.size} onChange={set('size')}>
                <option value="">Not sure yet — help me choose</option>
                {systemSizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Anything else?" className="sm:col-span-2">
              <textarea className="field min-h-24 resize-none" value={f.message} onChange={set('message')} placeholder="Roof type, monthly bill, timeline…" />
            </Field>
          </div>

          <button
            type="submit"
            className="group mt-8 flex w-full items-center justify-between rounded-full bg-sun-400 py-2 pr-2 pl-7 font-bold text-solar-950 shadow-[0_14px_34px_-12px_rgba(234,179,8,0.75)] transition-colors duration-300 hover:bg-sun-300"
          >
            Send enquiry via WhatsApp
            <span className="grid size-11 place-items-center rounded-full bg-solar-950 text-sun-400 transition-transform duration-300 group-hover:translate-x-0.5">
              <WhatsAppIcon className="size-5" />
            </span>
          </button>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted" aria-live="polite">
            {sent ? (
              <span className="text-sm">
                WhatsApp didn’t open?{' '}
                <a href={mailto} className="font-semibold text-solar-700 underline underline-offset-4">
                  Send by email instead
                </a>
              </span>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <LockIcon /> Your details are only used to contact you about your enquiry
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldIcon /> {certifications[0]}
                </span>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

function MethodCard({ href, external, tone, icon, label, value, highlight, wide, children }) {
  return (
    <div
      className={`group relative flex items-start gap-3.5 overflow-hidden rounded-2xl p-4 ring-1 transition-all duration-300 hover:-translate-y-0.5 ${wide ? 'sm:col-span-2' : ''} ${
        highlight ? 'bg-leaf-600/15 ring-leaf-500/40 hover:bg-leaf-600/25' : 'bg-white/[0.06] ring-white/10 hover:bg-white/[0.1]'
      }`}
    >
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="absolute inset-0" aria-label={`${label}: ${value}`} />
      <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}>{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs font-bold tracking-wide text-white/55 uppercase">{label}</span>
        <span className="block font-bold break-words text-white">{value}</span>
        {children}
      </span>
    </div>
  )
}

const FIELD_ICONS = {
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  phone: 'M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2',
}

function Field({ label, error, children, className = '', icon }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <span className="relative block">
        {icon && (
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-[calc(50%+0.2rem)] left-4 z-10 size-4 -translate-y-1/2 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={FIELD_ICONS[icon]} />
          </svg>
        )}
        {children}
      </span>
      {error && <span className="mt-1.5 block text-sm font-medium text-alert">{error}</span>}
    </label>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 text-leaf-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 text-leaf-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  )
}
