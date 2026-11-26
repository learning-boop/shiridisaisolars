import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * One place for the page's declarative scroll animations:
 *  [data-reveal]        fade + rise in        (data-reveal-delay="0.1")
 *  [data-split]         word-by-word reveal   (used by <SplitText>)
 *  [data-parallax="n"]  scrubbed parallax drift, n = strength
 *  [data-count]         number count-up
 */
export function useScrollAnimations(root, reduced) {
  useLayoutEffect(() => {
    if (!root.current) return
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 48,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'expo.out',
          delay: Number(el.dataset.revealDelay || 0),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('[data-split]').forEach((el) => {
        gsap.from(el.querySelectorAll('.split-inner'), {
          yPercent: 115,
          rotate: 4,
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        })
      })

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const s = Number(el.dataset.parallax || 0.15)
        gsap.fromTo(
          el,
          { yPercent: s * 50 },
          {
            yPercent: -s * 50,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString('en-IN')
          },
        })
      })
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [root, reduced])
}
