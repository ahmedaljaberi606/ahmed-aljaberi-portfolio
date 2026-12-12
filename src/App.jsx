import { useCallback, useEffect, useState } from 'react'
import { T } from './i18n'
import { initLenis, lenis, ScrollTrigger } from './lenis'
import { Background, Cursor, Header, Footer } from './components/Chrome'
import Hero from './components/Hero'
import Work from './components/Work'
import Detail from './components/Detail'
import { projects } from './data/projects'

const saved = () => { try { return JSON.parse(localStorage.getItem('aa-prefs') || '{}') } catch { return {} } }
const readHash = () => (location.hash.match(/^#\/p\/([\w-]+)/) || [])[1] || null

export default function App() {
  const [lang, setLang] = useState(() => saved().lang || 'ar')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const [proj, setProj] = useState(readHash)
  const t = T[lang]

  useEffect(() => { initLenis() }, [])

  useEffect(() => {
    const d = document.documentElement
    d.lang = lang; d.dir = lang === 'ar' ? 'rtl' : 'ltr'; d.dataset.theme = theme
    try { localStorage.setItem('aa-prefs', JSON.stringify({ lang, theme })) } catch {}
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [lang, theme])

  useEffect(() => {
    const h = () => setProj(readHash())
    window.addEventListener('hashchange', h)
    return () => window.removeEventListener('hashchange', h)
  }, [])

  useEffect(() => { proj ? lenis?.stop() : lenis?.start(); document.body.classList.toggle('lock', !!proj) }, [proj])

  const open = useCallback((id) => { location.hash = `/p/${id}` }, [])
  const close = useCallback(() => { history.pushState(null, '', location.pathname + location.search); setProj(null) }, [])

  return (
    <>
      <Background />
      <Cursor label={t.cursorView} />
      <Header t={t} lang={lang} theme={theme} setLang={setLang} setTheme={setTheme} />
      <main><Hero t={t} lang={lang} /><Work t={t} lang={lang} open={open} /></main>
      <Footer t={t} />
      {proj && projects.some((p) => p.id === proj) && <Detail id={proj} lang={lang} t={t} close={close} open={open} />}
    </>
  )
}
