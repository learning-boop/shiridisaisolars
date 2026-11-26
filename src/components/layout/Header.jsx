import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Logo from './Logo'
import Button, { PhoneIcon, WhatsAppIcon } from '../ui/Button'
import { nav, company, subsidy } from '../../data/site'
import { callHref, whatsappLink } from '../../lib/contact'
import { lockScroll, scrollToHash } from '../../hooks/useSmoothScroll'
import { useOpenNow } from '../../hooks/useOpenNow'

/*
 * Site header: a navy info strip (desktop) above a light-blue bar, 40px + 74px
 * tall (the hero photos start below those heights).
 * After scrolling: the strip folds away and the bar becomes a floating glass pill.
 * The nav highlights the section in view. The version before this redesign is
 * saved in asset-sources/Header.before-redesign.jsx.txt.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)
  const menu = useRef(null)
  const isOpen = useOpenNow()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // scroll spy: which nav section is in the middle of the screen
  useEffect(() => {
    const els = nav.map((n) => document.querySelector(n.href)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const top = document.getElementById('top')
    const topIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: '-45% 0px -50% 0px' })
    if (top) topIo.observe(top)
    return () => {
      io.disconnect()
      topIo.disconnect()
    }
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (open && menu.current) {
      gsap.fromTo(
        menu.current.querySelectorAll('[data-menu-item]'),
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out', stagger: 0.04 },
      )
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToHash(href), open ? 250 : 0)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* ── info strip (desktop) ── */}
        <div
          className={`hidden overflow-hidden bg-gradient-to-r from-solar-950 via-solar-900 to-solar-950 text-[0.8rem] text-white/85 transition-all duration-500 lg:block ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="container-x flex h-10 items-center justify-between">
            <div className="flex items-center gap-5">
              <a href={callHref} className="flex items-center gap-2 transition-colors hover:text-sun-400">
                <PhoneIcon className="size-3.5 text-sun-400" /> {company.phones[0].label}
              </a>
              <span className="h-3.5 w-px bg-white/15" />
              <span className="flex items-center gap-2">
                <span className="relative flex size-2">
                  {isOpen && <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf-500 opacity-75" />}
                  <span className={`relative inline-flex size-2 rounded-full ${isOpen ? 'bg-leaf-500' : 'bg-slate-400'}`} />
                </span>
                <b className="font-semibold text-white">{isOpen ? 'Open now' : 'Closed now'}</b>
                <span className="text-white/60">
                  {company.hours[0].days}: {company.hours[0].time}
                </span>
              </span>
              <span className="hidden h-3.5 w-px bg-white/15 xl:block" />
              <a href={`mailto:${company.email}`} className="hidden transition-colors hover:text-sun-400 xl:inline">
                {company.email}
              </a>
            </div>
            <a href="#subsidy" onClick={(e) => go(e, '#subsidy')} className="group flex items-center gap-2 font-semibold text-sun-400 hover:text-sun-300">
              <span className="rounded-full bg-alert px-2 py-0.5 text-[0.7rem] font-bold text-white">PM Surya Ghar</span>
              Get up to {subsidy.max} subsidy
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>

        {/* ── main bar: full width at the top, a floating glass pill once scrolled ── */}
        <div className={`transition-all duration-500 ${scrolled ? 'px-3 pt-3 lg:px-5' : ''}`}>
          <div
            className={`mx-auto transition-all duration-500 ${
              scrolled
                ? 'max-w-[84rem] rounded-2xl bg-solar-100/90 shadow-[0_14px_40px_-16px_rgba(11,31,77,0.35)] ring-1 ring-solar-500/20 backdrop-blur-xl'
                : 'max-w-none border-b border-solar-500/15 bg-gradient-to-r from-solar-100 via-[#e6f0ff] to-solar-100'
            }`}
          >
            <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? 'h-[64px]' : 'h-[74px]'}`}>
              <a href="#top" onClick={(e) => go(e, '#top')} aria-label={`${company.name} — home`}>
                <Logo />
              </a>

              <nav
                className="hidden items-center gap-1 rounded-full bg-white/70 p-1 ring-1 ring-solar-500/15 xl:flex"
                aria-label="Main"
              >
                {nav.map((n) => {
                  const on = active === n.href
                  return (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={(e) => go(e, n.href)}
                      aria-current={on ? 'true' : undefined}
                      className={`relative rounded-full px-3.5 py-2 text-[0.88rem] font-semibold whitespace-nowrap transition-all duration-300 ${
                        on
                          ? 'bg-solar-900 text-white shadow-[0_6px_16px_-6px_rgba(11,31,77,0.6)]'
                          : 'text-slate-700 hover:bg-white hover:text-solar-900'
                      }`}
                    >
                      {on && <span className="absolute -bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-sun-400" aria-hidden="true" />}
                      {n.label}
                    </a>
                  )
                })}
              </nav>

              <div className="flex items-center gap-2.5">
                <a
                  href={callHref}
                  aria-label={`Call ${company.phones[0].label}`}
                  className="hidden size-11 place-items-center rounded-full bg-white text-solar-900 ring-1 ring-solar-500/15 transition-colors hover:bg-solar-900 hover:text-white md:grid"
                >
                  <PhoneIcon className="size-4" />
                </a>
                <span className="hidden sm:block">
                  <Button href={whatsappLink()} className="whitespace-nowrap !py-3" icon={<WhatsAppIcon className="size-4" />}>
                    Free Consultation
                  </Button>
                </span>
                <button
                  type="button"
                  className={`grid size-11 place-items-center rounded-full transition-colors xl:hidden ${open ? 'bg-solar-900 text-white' : 'bg-white text-solar-900 ring-1 ring-solar-500/15'}`}
                  aria-label={open ? 'Close menu' : 'Open menu'}
                  aria-expanded={open}
                  onClick={() => setOpen((o) => !o)}
                >
                  <span className="relative block h-3 w-5">
                    <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                    <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── mobile / tablet menu ── */}
      {open && (
        <div ref={menu} className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-gradient-to-b from-solar-950 via-solar-900 to-solar-950 pt-28 text-white xl:hidden">
          <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.22),transparent_65%)]" aria-hidden="true" />
          <a
            href="#subsidy"
            onClick={(e) => go(e, '#subsidy')}
            data-menu-item
            className="relative container-x mb-4 flex items-center justify-between gap-3 text-sm font-semibold text-sun-300"
          >
            <span className="flex items-center gap-2">
              <span className="rounded-full bg-alert px-2 py-0.5 text-[0.7rem] font-bold text-white">PM Surya Ghar</span>
              Subsidy up to {subsidy.max}
            </span>
            <span>→</span>
          </a>
          <nav className="relative container-x flex flex-1 flex-col" aria-label="Mobile">
            {nav.map((n, i) => {
              const on = active === n.href
              return (
                <a
                  data-menu-item
                  key={n.href}
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  aria-current={on ? 'true' : undefined}
                  className="group flex items-center gap-4 border-b border-white/10 py-4"
                >
                  <span className={`w-7 text-sm font-bold ${on ? 'text-sun-400' : 'text-white/35'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 text-[1.7rem] font-extrabold tracking-tight ${on ? 'text-sun-400' : 'text-white'}`}>{n.label}</span>
                  <span className={`grid size-9 place-items-center rounded-full transition-colors ${on ? 'bg-sun-400 text-solar-950' : 'bg-white/10 text-white/70 group-hover:bg-white/20'}`}>→</span>
                </a>
              )
            })}
          </nav>
          <div className="relative container-x space-y-3 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]" data-menu-item>
            <p className="flex items-center gap-2 text-sm text-white/70">
              <span className={`size-2 rounded-full ${isOpen ? 'bg-leaf-500' : 'bg-slate-400'}`} />
              {isOpen ? 'Open now' : 'Closed now'} · {company.hours[0].days}: {company.hours[0].time}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button href={whatsappLink()} variant="whatsapp" icon={<WhatsAppIcon className="size-4" />}>
                WhatsApp
              </Button>
              <Button href={callHref} variant="ghost" icon={<PhoneIcon className="size-4" />}>
                Call us
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
