import { scrollToHash } from '../../hooks/useSmoothScroll'

const styles = {
  // sun yellow with navy text — the brand's main action colour
  primary: 'bg-sun-400 text-solar-950 hover:bg-sun-500 shadow-[0_10px_30px_-10px_rgba(234,179,8,0.7)] hover:shadow-[0_14px_36px_-10px_rgba(234,179,8,0.85)]',
  solar: 'bg-solar-800 text-white hover:bg-solar-900 shadow-[0_10px_30px_-12px_rgba(30,64,175,0.6)]',
  whatsapp: 'bg-leaf-600 text-white hover:bg-leaf-700 shadow-[0_10px_30px_-12px_rgba(22,163,74,0.6)]',
  alert: 'bg-alert text-white hover:bg-red-700 shadow-[0_10px_30px_-12px_rgba(220,38,38,0.6)]',
  outline: 'border-2 border-solar-800/15 text-solar-900 hover:border-solar-800 bg-white',
  ghost: 'border border-white/40 text-white hover:bg-white hover:text-solar-950 backdrop-blur-sm',
}

/**
 * Pill button that renders a link. In-page anchors (#id) scroll smoothly;
 * other hrefs open normally (external ones in a new tab).
 */
export default function Button({ href, variant = 'primary', children, icon, className = '', ...rest }) {
  const external = /^https?:/.test(href)
  const onClick = (e) => {
    if (href?.startsWith('#')) {
      e.preventDefault()
      scrollToHash(href)
    }
    rest.onClick?.(e)
  }
  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-bold transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon !== false && (
        <span className="grid size-5 place-items-center transition-transform duration-300 group-hover:translate-x-0.5">{icon || <ArrowIcon />}</span>
      )}
    </a>
  )
}

export function ArrowIcon({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 9.43 9.45c0 5.2-4.23 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.64l6.04-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.26 0 11.36-5.1 11.37-11.37 0-3.03-1.18-5.89-3.33-8.03" />
    </svg>
  )
}

export function PhoneIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
