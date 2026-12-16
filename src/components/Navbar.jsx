import { useState } from 'react'
import { Sun, Moon, Menu, X, Home, User, Zap, FolderOpen, Briefcase, GraduationCap, Users, Award, Image, Mail } from 'lucide-react'
import { navItems, profile } from '../data'
import Logo from './Logo'

const icons = { home: Home, about: User, skills: Zap, projects: FolderOpen, internships: Briefcase, education: GraduationCap, leadership: Users, certifications: Award, gallery: Image, contact: Mail }

export default function Navbar({ active, theme, onToggle }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Go to top"><Logo /><span>{profile.name}</span></a>
        <nav className={`links ${open ? 'open' : ''}`} aria-label="Primary">
          {navItems.map(([id, label]) => {
            const I = icons[id]
            return (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined}>
                {active === id && <I size={16} aria-hidden="true" />}{label}
              </a>
            )
          })}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle theme">
            <span className={theme === 'light' ? 'on sun' : ''}><Sun size={17} /></span>
            <span className={theme === 'dark' ? 'on' : ''}><Moon size={17} /></span>
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
    </header>
  )
}
