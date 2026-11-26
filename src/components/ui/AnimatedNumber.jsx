import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const defaultFormat = (v) => Math.round(v).toLocaleString('en-IN')

/** Tweens to a new value whenever `value` changes. Pass a stable `format` function. */
export default function AnimatedNumber({ value, format = defaultFormat, className = '' }) {
  const el = useRef(null)
  const state = useRef({ v: value })
  useEffect(() => {
    const tween = gsap.to(state.current, {
      v: value,
      duration: 0.8,
      ease: 'power3.out',
      onUpdate: () => {
        if (el.current) el.current.textContent = format(state.current.v)
      },
    })
    return () => tween.kill()
  }, [value, format])
  return (
    <span ref={el} className={className}>
      {format(value)}
    </span>
  )
}
