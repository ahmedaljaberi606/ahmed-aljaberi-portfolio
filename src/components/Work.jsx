import { useLayoutEffect, useRef } from 'react'
import Reveal from './Reveal'
import { gsap, reduceMotion } from '../lenis'
import { projects, shot } from '../data/projects'

function Card({ p, i, lang, t, open }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (reduceMotion()) return
    const el = ref.current
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      gsap.fromTo('.s1', { yPercent: 8 }, { yPercent: -10, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.s2', { yPercent: -6 }, { yPercent: 12, ease: 'none', scrollTrigger: st })
      gsap.from('.panel', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      // تأثير تفاعلي عند تحريك المؤشر فوق البطاقة
      const q = (s, prop, d = 0.7) => gsap.quickTo(s, prop, { duration: d, ease: 'power3' })
      const a1x = q('.s1', 'x'), a2x = q('.s2', 'x'), r1 = q('.s1', 'rotate'), r2 = q('.s2', 'rotate')
      el.__mv = (e) => {
        const b = el.getBoundingClientRect(), k = (e.clientX - b.left) / b.width - 0.5
        a1x(k * -26); a2x(k * 34); r1(k * -3); r2(k * 4)
      }
      el.__lv = () => { a1x(0); a2x(0); r1(0); r2(0) }
    }, el)
    if (!matchMedia('(pointer: coarse)').matches) {
      el.addEventListener('mousemove', el.__mv); el.addEventListener('mouseleave', el.__lv)
    }
    return () => ctx.revert()
  }, [])

  return (
    <article ref={ref} className={`card c${i % 4}${i === projects.length - 1 && i % 2 === 0 ? ' last' : ''}`}
             style={{ '--pc': p.color, '--pi': p.ink }}>
      <div className={`panel${p.wide ? ' wide' : ''}`} onClick={() => open(p.id)} data-cursor="view" role="presentation">
        <img className="s1" src={shot(p, p.cover)} alt="" loading="lazy" />
        <img className="s2" src={shot(p, p.second)} alt="" loading="lazy" />
        <span className="chip">{p.category[lang]}</span>
      </div>
      <div className="info">
        <h3>{p.title[lang]}</h3>
        <p>{p.desc[lang]}</p>
        <button className="btn sm" onClick={() => open(p.id)} data-cursor="link">{t.view}</button>
      </div>
    </article>
  )
}

export default function Work({ t, lang, open }) {
  return (
    <section className="work" id="work">
      <Reveal as="h2" className="work-title" text={t.workTitle} />
      <div className="grid">
        {projects.map((p, i) => <Card key={p.id} p={p} i={i} lang={lang} t={t} open={open} />)}
      </div>
    </section>
  )
}
