import { useLayoutEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lenis'

// يقسّم النص إلى كلمات (وليس حروف، حتى لا تنكسر الحروف العربية المتصلة) ويُظهرها تدريجياً
export default function Reveal({ as: Tag = 'div', text, delay = 0, onLoad = false, className = '' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || reduceMotion()) return
    const words = el.querySelectorAll('.w > span')
    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 115 })
      gsap.to(words, {
        yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.06, delay,
        ...(onLoad ? {} : { scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
      })
    }, el)
    return () => ctx.revert()
  }, [text, delay, onLoad])
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="w" aria-hidden="true" key={i}><span>{w}</span></span>
      ))}
    </Tag>
  )
}
