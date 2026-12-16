import { useEffect, useRef, useState } from 'react'
import { Github, ExternalLink, X, ArrowRight } from 'lucide-react'
import Section from './Section'
import Icon from './Icon'
import { projects } from '../data'

const bgs = { 'her-guardian-ai': ['#3b0764', '#be185d'], 'college-pulse': ['#0c4a6e', '#0e7490'], 'ai-trend-analysis': ['#1e1b4b', '#1d4ed8'], 'mediscan-ai': ['#082f49', '#0891b2'] }
const W = { fill: 'none', stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const arts = {
  'her-guardian-ai': (<><path d="M200 34 L274 62 V112 C274 148 244 174 200 190 C156 174 126 148 126 112 V62Z" {...W} fill="rgba(255,255,255,.14)" /><path d="M166 110 l26 26 l48-54" {...W} strokeWidth="11" /></>),
  'college-pulse': (<><rect x="104" y="48" width="190" height="130" rx="14" {...W} fill="rgba(255,255,255,.12)" /><path d="M104 84 H294 M140 36 V60 M258 36 V60" {...W} />{[0, 1, 2, 3, 4].flatMap((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={122 + i * 34} y={100 + j * 34} width="20" height="20" rx="4" fill="#fff" opacity=".7" />))}<circle cx="290" cy="156" r="36" {...W} fill="#0c4a6e" /><path d="M290 136 V156 L304 164" {...W} /></>),
  'ai-trend-analysis': (<>{[44, 70, 56, 100, 84, 126].map((h, i) => <rect key={i} x={86 + i * 36} y={184 - h} width="22" height={h} rx="4" fill="#fff" opacity=".75" />)}<path d="M84 120 L142 102 L180 114 L234 76 L286 48" {...W} stroke="#22e3ee" /><circle cx="334" cy="62" r="26" {...W} fill="rgba(255,255,255,.1)" /><path d="M353 82 L372 104" {...W} strokeWidth="9" /></>),
  'mediscan-ai': (<><path d="M186 70 C150 76 112 130 112 168 C112 184 128 190 144 184 C168 176 184 160 186 134Z" {...W} fill="rgba(255,255,255,.14)" /><path d="M214 70 C250 76 288 130 288 168 C288 184 272 190 256 184 C232 176 216 160 214 134Z" {...W} fill="rgba(255,255,255,.14)" /><path d="M200 38 V112 M200 112 L186 134 M200 112 L214 134" {...W} /><path d="M76 112 H324" stroke="#5eead4" strokeWidth="4" strokeDasharray="10 8" /></>),
}

function Thumb({ p }) {
  const [c1, c2] = bgs[p.id] || ['#082f49', '#0891b2']
  return (
    <svg className="thumb" viewBox="0 0 400 220" role="img" aria-label={`${p.title} illustration`} preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={`g-${p.id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
      <rect width="400" height="220" fill={`url(#g-${p.id})`} />
      <circle cx="350" cy="190" r="90" fill="#fff" opacity=".06" />
      <circle cx="40" cy="30" r="60" fill="#fff" opacity=".05" />
      {arts[p.id]}
    </svg>
  )
}

function Modal({ p, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    ref.current?.focus()
    const key = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = ''; prev?.focus() }
  }, [onClose])
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={(e) => e.stopPropagation()}>
        <button ref={ref} className="icon-btn close" onClick={onClose} aria-label="Close project details"><X size={18} /></button>
        <div className="thumb-wrap"><Thumb p={p} /></div>
        <div className="modal-body">
          <h3 id="pm-title">{p.title} {p.ongoing && <span className="badge">Ongoing</span>}</h3>
          <p className="muted">{p.subtitle}</p>
          <ul className="bullets">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <Links p={p} />
        </div>
      </div>
    </div>
  )
}

function Links({ p }) {
  if (!p.github && !p.demo) return null
  return (
    <div className="btn-row">
      {p.github && <a className="btn ghost sm" href={p.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>}
      {p.demo && <a className="btn primary sm" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> Live demo</a>}
    </div>
  )
}

export default function Projects() {
  const [sel, setSel] = useState(null)
  return (
    <Section id="projects" title="Projects">
      <div className="proj-grid">
        {projects.map((p) => (
          <article className="card project reveal" key={p.id}>
            <div className="thumb-wrap"><Thumb p={p} /></div>
            <div className="project-body">
              <h3>{p.title} {p.ongoing && <span className="badge">Ongoing</span>}</h3>
              <p className="muted">{p.subtitle}</p>
              <p>{p.summary}</p>
              <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="btn-row">
                <button className="btn ghost sm view" onClick={() => setSel(p)}>View details <ArrowRight size={16} aria-hidden="true" /></button>
                {p.github && <a className="btn ghost sm" href={p.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>}
                {p.demo && <a className="btn ghost sm" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> Demo</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {sel && <Modal p={sel} onClose={() => setSel(null)} />}
    </Section>
  )
}
