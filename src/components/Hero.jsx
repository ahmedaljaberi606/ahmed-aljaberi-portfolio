import { useLayoutEffect, useRef } from 'react'
import Reveal from './Reveal'
import { gsap, lenis, reduceMotion } from '../lenis'

export default function Hero({ t, lang }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.ph-wrap', { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'expo.out', delay: 0.2 })
      gsap.from('.ph-wrap img', { scale: 1.25, duration: 2, ease: 'expo.out', delay: 0.2 })
      gsap.from('.fade', { opacity: 0, y: 16, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.9 })
      gsap.to('.ph-wrap img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      // الصورة تتبع المؤشر بحركة خفيفة
      const rx = gsap.quickTo('.ph-wrap', 'rotateY', { duration: 0.8 }), ry = gsap.quickTo('.ph-wrap', 'rotateX', { duration: 0.8 })
      const mv = (e) => { rx((e.clientX / innerWidth - 0.5) * 7); ry(-(e.clientY / innerHeight - 0.5) * 5) }
      if (!matchMedia('(pointer: coarse)').matches) window.addEventListener('mousemove', mv)
      return () => window.removeEventListener('mousemove', mv)
    }, root)
    return () => ctx.revert()
  }, [lang])

  const toWork = (e) => { e.preventDefault(); lenis ? lenis.scrollTo('#work', { offset: -20, duration: 1.6 }) : document.getElementById('work')?.scrollIntoView() }

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-txt">
        <p className="role fade">{t.role}</p>
        <Reveal as="h1" className="name" text={t.name} onLoad delay={0.1} />
        <Reveal as="h2" className="headline" text={t.headline} onLoad delay={0.45} />
        <div className="bio fade">{t.bio.map((p, i) => <p key={i}>{p}</p>)}</div>
        <a href="#work" onClick={toWork} className="btn fade" data-cursor="link">
          <span>{t.cta}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arr"><path d="M12 4v15M5 13l7 7 7-7"/></svg>
        </a>
      </div>
      <div className="hero-ph">
        <div className="ph-wrap">
          <img src={`${import.meta.env.BASE_URL}ahmed.webp`} alt={t.name} width="992" height="1048" fetchpriority="high" />
        </div>
      </div>
    </section>
  )
}
