import { PhoneIcon, WhatsAppIcon } from '../ui/Button'
import { callHref, whatsappLink } from '../../lib/contact'
import { scrollToHash } from '../../hooks/useSmoothScroll'

/** Always-available contact: bottom bar on phones, floating WhatsApp button on desktop. */
export default function ContactDock() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-8px_rgba(37,211,102,0.7)] transition-transform duration-500 hover:scale-110 md:grid"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
        <WhatsAppIcon className="relative size-7" />
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 overflow-hidden rounded-2xl text-xs font-bold shadow-[0_12px_40px_-10px_rgba(11,31,77,0.45)] md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <a href={callHref} className="flex flex-col items-center gap-1 bg-solar-900 py-3 text-white">
          <PhoneIcon className="size-5" /> Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 bg-leaf-600 py-3 text-white">
          <WhatsAppIcon className="size-5" /> WhatsApp
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            scrollToHash('#contact')
          }}
          className="flex flex-col items-center justify-center gap-1 bg-sun-400 py-3 text-solar-950"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 5h16v14H4zM4 7l8 6 8-6" strokeLinejoin="round" />
          </svg>
          Free quote
        </a>
      </nav>
    </>
  )
}
