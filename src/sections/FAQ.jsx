import { useMemo, useState } from 'react'
import SectionHeader from '../components/ui/SectionHeader'
import { WhatsAppIcon, PhoneIcon } from '../components/ui/Button'
import { faqs, company } from '../data/site'
import { whatsappLink, callHref } from '../lib/contact'
import Decor from '../components/ui/Shapes'

/*
 * FAQ: topic tabs + search over the questions in `faqs` (site.js), accordion
 * answers, and a sticky "ask an expert" card. The version before this redesign
 * is saved in asset-sources/FAQ.before-redesign.jsx.txt.
 */
const GROUP_ICONS = {
  Installation: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  'Cost & subsidy': 'M7 5h10M7 9.5h10M7 5c4.5 0 6 1.6 6 4.5S11.5 14 7 14l8 6',
  Performance: 'M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  Maintenance: 'M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5',
}
const ALL = 'All'

/* flat list with stable keys, so numbering and open state survive filtering */
const ITEMS = faqs.flatMap((g, gi) => g.items.map(([q, a], qi) => ({ key: `${gi}-${qi}`, group: g.group, q, a })))

function Item({ n, q, a, group, open, onToggle, id }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.25rem] ring-1 transition-all duration-300 ${
        open ? 'bg-gradient-to-br from-white to-sun-50/70 shadow-[0_18px_40px_-24px_rgba(11,31,77,0.35)] ring-sun-400/50' : 'bg-white ring-line hover:ring-solar-600/30'
      }`}
    >
      <span className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sun-400 to-amber transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="flex w-full items-center gap-4 px-5 py-4 text-left md:px-6">
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-xl text-xs font-extrabold transition-colors duration-300 ${
              open ? 'bg-solar-900 text-sun-300' : 'bg-paper text-solar-700 ring-1 ring-line'
            }`}
            aria-hidden="true"
          >
            {String(n).padStart(2, '0')}
          </span>
          <span className="flex-1">
            <span className="block font-bold text-solar-950">{q}</span>
            <span className="mt-0.5 block text-[0.7rem] font-semibold tracking-wide text-muted uppercase">{group}</span>
          </span>
          <span
            className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-sun-400 text-solar-950' : 'bg-paper text-solar-800'}`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </h3>
      <div id={id} className={`grid transition-all duration-500 ease-out-expo ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="pr-6 pb-5 pl-[4.25rem] leading-relaxed text-slate-600 md:pl-[4.75rem]">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState('0-0')
  const [topic, setTopic] = useState(ALL)
  const [query, setQuery] = useState('')

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ITEMS.map((it, i) => ({ ...it, n: i + 1 })).filter(
      (it) => (topic === ALL || it.group === topic) && (!q || it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q)),
    )
  }, [topic, query])

  const tabs = [[ALL, ITEMS.length], ...faqs.map((g) => [g.group, g.items.length])]

  return (
    <section id="faq" className="relative overflow-clip bg-gradient-to-b from-paper to-white py-[clamp(4.5rem,10vw,8rem)]" aria-label="Frequently asked questions">
      <Decor set="faq" />
      <div className="relative container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* ── left: heading + expert card (sticky) ── */}
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeader eyebrow="FAQ" title="Questions, answered." accent={[1]} />
            <p className="lead mt-5" data-reveal>
              Everything homeowners usually ask us about installation, cost, subsidy and upkeep.
            </p>

            <div className="on-dark relative mt-8 overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-solar-800 to-solar-950 p-6 text-white" data-reveal>
              <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.35),transparent_65%)]" />
              <div className="relative flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-sun-400 text-solar-950">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M8 9h8M8 13h5" />
                  </svg>
                </span>
                <div>
                  <p className="font-extrabold">Still have a question?</p>
                  <p className="text-sm text-white/65">Ask our solar experts directly.</p>
                </div>
              </div>
              <p className="relative mt-4 flex items-center gap-2 text-xs text-white/60">
                <span className="size-1.5 rounded-full bg-leaf-500" />
                {company.hours[0].days}, {company.hours[0].time}
              </p>
              <div className="relative mt-5 grid gap-2.5">
                <a
                  href={whatsappLink('Hi, I have a question about solar.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-leaf-700"
                >
                  <WhatsAppIcon className="size-4" />
                  Ask on WhatsApp
                </a>
                <a href={callHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/20 transition-colors hover:bg-white hover:text-solar-950">
                  <PhoneIcon className="size-4" />
                  {company.phones[0].label}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── right: tabs, search, answers ── (min-w-0 lets the tab row scroll instead of widening the column) */}
        <div className="min-w-0 lg:col-span-8">
          <div className="flex flex-col gap-4" data-reveal>
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-wrap md:overflow-visible" role="tablist" aria-label="FAQ topics">
              {tabs.map(([name, count]) => {
                const on = topic === name
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTopic(name)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full py-2 pr-3 pl-2.5 text-sm font-bold ring-1 transition-all ${
                      on ? 'bg-solar-900 text-white ring-solar-900' : 'bg-white text-slate-600 ring-line hover:text-solar-900 hover:ring-solar-600/40'
                    }`}
                  >
                    <span className={`grid size-6 place-items-center rounded-full ${on ? 'bg-sun-400 text-solar-950' : 'bg-paper text-solar-700'}`}>
                      {name === ALL ? (
                        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
                          <circle cx="7" cy="7" r="2.5" />
                          <circle cx="17" cy="7" r="2.5" />
                          <circle cx="7" cy="17" r="2.5" />
                          <circle cx="17" cy="17" r="2.5" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={GROUP_ICONS[name]} />
                        </svg>
                      )}
                    </span>
                    {name}
                    <span className={`rounded-full px-1.5 text-[0.7rem] ${on ? 'bg-white/15' : 'bg-paper'}`}>{count}</span>
                  </button>
                )
              })}
            </div>

            <label className="relative block">
              <span className="sr-only">Search questions</span>
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions, e.g. subsidy, cleaning, power cuts…"
                className="w-full rounded-2xl bg-white py-3.5 pr-4 pl-12 text-[0.95rem] text-ink shadow-[0_10px_30px_-22px_rgba(15,23,42,0.4)] ring-1 ring-line outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-solar-600"
              />
            </label>
          </div>

          <div className="mt-6 space-y-3" aria-live="polite">
            {shown.map((it) => (
              <Item
                key={it.key}
                id={`faq-${it.key}`}
                n={it.n}
                q={it.q}
                a={it.a}
                group={it.group}
                open={open === it.key}
                onToggle={() => setOpen(open === it.key ? null : it.key)}
              />
            ))}
            {!shown.length && (
              <div className="rounded-[1.25rem] bg-white p-8 text-center ring-1 ring-line">
                <p className="font-bold text-solar-950">No questions match “{query}”.</p>
                <p className="mt-1 text-sm text-muted">Try another word, or ask us directly on WhatsApp.</p>
                <button type="button" onClick={() => {
                    setQuery('')
                    setTopic(ALL)
                  }} className="mt-4 text-sm font-bold text-solar-700 hover:underline">
                  Show all questions
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
