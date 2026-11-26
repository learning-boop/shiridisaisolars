import { certifications, stats } from '../data/site'

/*
 * Credentials strip right under the hero: a navy band with a fixed label and an
 * endless row of icon chips (pauses on hover; still for reduced-motion visitors via
 * the global rule in index.css). All items come from site.js. The version before
 * this redesign is saved in asset-sources/TrustMarquee.before-redesign.jsx.txt.
 */
const ICONS = {
  home: 'M3.5 11L12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5h4v5',
  badge: 'M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3zM8.5 12l2.5 2.5 4.5-5',
  check: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l2.8 2.8L16.5 9.5',
  leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6',
  panel: 'M4 19l2-9h12l2 9zM5 14.5h14M10 10l-1 9M14 10l1 9',
  bolt: 'M13 2L3 14h9l-1 8 10-12h-9z',
  team: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  clipboard: 'M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1zM8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 13l2 2 4-4',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
}

const CERT_ICONS = ['badge', 'check', 'leaf', 'panel', 'bolt']

const ITEMS = [
  { strong: `${stats[0].value}${stats[0].suffix}`, text: 'installations', icon: 'home' },
  ...certifications.map((c, i) => ({ text: c, icon: CERT_ICONS[i] || 'badge' })),
  { strong: `${stats[1].value}${stats[1].suffix}`, text: 'solar experts', icon: 'team' },
  { text: 'Free site survey', icon: 'clipboard' },
  { strong: '24/7', text: 'support', icon: 'clock' },
]

function Chip({ item }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white/[0.06] py-2 pr-5 pl-2 text-[0.92rem] whitespace-nowrap text-white/85 ring-1 ring-white/12">
      <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-sun-300 to-amber text-solar-950">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={ICONS[item.icon]} />
        </svg>
      </span>
      <span>
        {item.strong && <b className="mr-1 font-extrabold text-sun-300">{item.strong}</b>}
        <span className="font-semibold">{item.text}</span>
      </span>
    </span>
  )
}

export default function TrustMarquee() {
  return (
    <section className="on-dark relative overflow-hidden bg-gradient-to-r from-solar-950 via-solar-900 to-solar-950 py-4" aria-label="Credentials">
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-sun-500 via-amber to-leaf-600" aria-hidden="true" />
      <ul className="sr-only">
        {ITEMS.map((t) => (
          <li key={t.text}>{[t.strong, t.text].filter(Boolean).join(' ')}</li>
        ))}
      </ul>

      <div className="flex items-center">
        {/* fixed label (desktop) */}
        <div className="relative z-20 hidden shrink-0 items-center gap-3 bg-solar-950 py-1 pr-6 pl-[max(1.25rem,calc((100vw-82rem)/2+3rem))] after:pointer-events-none after:absolute after:inset-y-0 after:left-full after:w-14 after:bg-gradient-to-r after:from-solar-950 after:to-transparent md:flex" aria-hidden="true">
          <span className="grid size-10 place-items-center rounded-xl bg-leaf-600 text-white shadow-[0_8px_20px_-8px_rgba(22,163,74,0.8)]">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z" />
              <path d="M8.5 12l2.5 2.5 4.5-5" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold text-white">Trusted &amp; certified</span>
            <span className="block text-xs text-white/55">Andhra Pradesh &amp; Telangana</span>
          </span>
        </div>

        {/* scrolling chips */}
        <div className="relative min-w-0 flex-1 overflow-hidden" aria-hidden="true">
          <div className="flex w-max animate-[trust_45s_linear_infinite] gap-3 hover:[animation-play-state:paused]">
            {[...ITEMS, ...ITEMS].map((t, i) => (
              <Chip key={i} item={t} />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-solar-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-solar-950 to-transparent md:hidden" />
        </div>
      </div>
      <style>{`@keyframes trust{to{transform:translateX(-50%)}}`}</style>
    </section>
  )
}
