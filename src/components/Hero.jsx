import { useState } from 'react'
import { Github, Linkedin, Download, ArrowRight, Mail, ChevronDown } from 'lucide-react'
import { profile } from '../data'
import { useResumeAvailable } from '../hooks'
import HeroArt from './HeroArt'

const Spark = ({ style, coral }) => (
  <svg className={`spark ${coral ? 'coral-fill' : ''}`} style={style} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" /></svg>
)

export default function Hero() {
  const [imgOk, setImgOk] = useState(true)
  const resume = useResumeAvailable(profile.resume)
  const [first, ...rest] = profile.name.split(' ')
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="photo-wrap">
          <Spark style={{ top: 6, right: 24 }} coral />
          <Spark style={{ bottom: 20, right: 10, width: 14 }} />
          <div className="photo-frame">
            {imgOk ? (
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setImgOk(false)} width="290" height="290" />
            ) : (
              <div className="photo-ph" role="img" aria-label="Profile photo placeholder"><span>PM</span><small>Add public/images/profile.png</small></div>
            )}
          </div>
        </div>
        <div className="hero-copy">
          <p className="hello">Hello, I’m</p>
          <h1>{first} <span className="coral">{rest.join(' ')}</span></h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            {resume ? (
              <a className="btn primary" href={profile.resume} download="Poonguzhali_M_Resume.pdf" target="_blank" rel="noopener"><Download size={18} aria-hidden="true" /> Download Resume</a>
            ) : (
              <button className="btn primary" disabled title="Add your resume at public/resume.pdf to enable this button"><Download size={18} aria-hidden="true" /> {resume === null ? 'Download Resume' : 'Resume coming soon'}</button>
            )}
            <a className="btn ghost" href="#projects">View My Projects <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn ghost" href="#contact"><Mail size={18} aria-hidden="true" /> Contact Me</a>
          </div>
          <div className="socials">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={22} /></a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={22} /></a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Send an email"><Mail size={22} /></a>
          </div>
        </div>
        <HeroArt />
      </div>
      <a className="scroll-down" href="#about">Scroll down <ChevronDown size={18} aria-hidden="true" /></a>
    </section>
  )
}
