import { useEffect, useRef } from 'react'
import { gsap, lenis, reduceMotion } from '../lenis'
import { LINKS } from '../i18n'

export function Background() {
  const a = useRef(null), b = useRef(null)
  useEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.to(a.current, { x: '12vw', y: '10vh', duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to(b.current, { x: '-10vw', y: '-12vh', duration: 17, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    })
    return () => ctx.revert()
  }, [])
  return (
    <div className="bg" aria-hidden="true">
      <i ref={a} className="orb o1" /><i ref={b} className="orb o2" />
    </div>
  )
}

export function Cursor({ label }) {
  const dot = useRef(null), txt = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const x = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => { x(e.clientX); y(e.clientY); dot.current.style.opacity = 1 }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor]')
      dot.current.classList.toggle('big', t?.dataset.cursor === 'view')
      dot.current.classList.toggle('link', t?.dataset.cursor === 'link')
    }
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over) }
  }, [])
  return <div ref={dot} className="cursor" aria-hidden="true"><span ref={txt}>{label}</span></div>
}

export function Header({ t, lang, theme, setLang, setTheme }) {
  const go = (e) => { e.preventDefault(); lenis ? lenis.scrollTo('#work', { offset: -20, duration: 1.6 }) : document.getElementById('work')?.scrollIntoView() }
  return (
    <header className="hdr">
      <a href="#top" className="logo" data-cursor="link" aria-label={t.name}
         onClick={(e) => { e.preventDefault(); lenis ? lenis.scrollTo(0) : scrollTo(0, 0) }}>AA</a>
      <nav>
        <a href="#work" onClick={go} data-cursor="link">{t.nav}</a>
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t.themeLabel} data-cursor="link" className="icon">
          {theme === 'dark'
            ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>
            : <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>}
        </button>
        <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label={t.langLabel} data-cursor="link" className="lang">{t.langBtn}</button>
      </nav>
    </header>
  )
}

const Ic = {
  mail: <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>,
  linkedin: <svg className="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>,
  github: <svg className="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg>,
}

export function Footer({ t }) {
  return (
    <footer className="ftr">
      <div className="ftr-in">
        <div>
          <strong>{t.name}</strong>
          <a href={`mailto:${LINKS.email}`} data-cursor="link" className="mail">{Ic.mail}{LINKS.email}</a>
        </div>
        <div className="soc">
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" data-cursor="link">{Ic.linkedin}LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" data-cursor="link">{Ic.github}GitHub</a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {t.name}. {t.rights}</p>
    </footer>
  )
}
