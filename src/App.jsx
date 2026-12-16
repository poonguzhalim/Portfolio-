import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { Internships, Education, Leadership, Certifications } from './components/Timeline'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import { useTheme, useActiveSection } from './hooks'
import { navItems, profile, published } from './data'

const ids = navItems.map(([id]) => id)

export default function App() {
  const [theme, toggle] = useTheme()
  const active = useActiveSection(ids)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <a className="skip" href="#about">Skip to content</a>
      <Navbar active={active} theme={theme} onToggle={toggle} />
      <main>
        <Hero /><About /><Skills /><Projects /><Internships /><Education /><Leadership /><Certifications />{!published && <Gallery />}<Contact />
      </main>
      <nav className="dots" aria-label="Section dots">{navItems.map(([id, label]) => <a key={id} href={`#${id}`} title={label} aria-label={label} className={active === id ? 'on' : ''} />)}</nav>
      <footer className="footer"><div className="container">© {new Date().getFullYear()} {profile.name}. Built with React and Vite.</div></footer>
      <button className={`icon-btn top ${showTop ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>
    </>
  )
}
