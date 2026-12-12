import { useEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lenis'
import { projects, shot } from '../data/projects'

export default function Detail({ id, lang, t, close, open }) {
  const root = useRef(null)
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]
  const nx = projects[(idx + 1) % projects.length]

  useEffect(() => {
    root.current.scrollTop = 0
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.out' })
      gsap.from('.d-head > *', { yPercent: 40, opacity: 0, duration: 0.9, ease: 'power4.out', stagger: 0.08, delay: 0.35 })
      gsap.from('.d-shots img', { y: 70, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.09, delay: 0.55 })
    }, root)
    return () => ctx.revert()
  }, [id])

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [close])

  const shots = Array.from({ length: p.shots }, (_, i) => i + 1)
  return (
    <div className="detail" ref={root} data-lenis-prevent role="dialog" aria-modal="true" aria-label={p.title[lang]}
         style={{ '--pc': p.color, '--pi': p.ink }}>
      <div className="d-top">
        <button className="btn sm ghost" onClick={close} data-cursor="link">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="back"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>
          {t.back}
        </button>
      </div>
      <div className="d-band">
        <div className="d-head">
          <span className="chip">{p.category[lang]}</span>
          <h2>{p.title[lang]}</h2>
          <p>{p.about[lang]}</p>
          {p.points && (
            <div className="d-points">
              {p.points.map((g, i) => (
                <div key={i}><h3>{g.title[lang]}</h3><ul>{g.items[lang].map((x, j) => <li key={j}>{x}</li>)}</ul></div>
              ))}
            </div>
          )}
          {p.link && <a className="btn sm ghost" href={p.link} target="_blank" rel="noreferrer" data-cursor="link">{t.view}</a>}
        </div>
      </div>
      <h3 className="d-sub">{t.screens}</h3>
      <div className={`d-shots${p.wide ? ' wide' : ''}`}>
        {shots.map((n) => <img key={n} src={shot(p, n)} alt={`${p.title[lang]} ${n}`} loading="lazy" />)}
      </div>
      <button className="d-next" onClick={() => open(nx.id)} data-cursor="link" style={{ '--pc': nx.color, '--pi': nx.ink }}>
        <small>{t.next}</small>
        <span>{nx.title[lang]}</span>
      </button>
    </div>
  )
}
