import { GraduationCap, Code2, Briefcase, Award, User, Languages, Sparkles } from 'lucide-react'
import Section from './Section'
import { profile, projects, internships, certifications, education } from '../data'

export default function About() {
  const stats = [
    [GraduationCap, education.cgpa, 'CGPA'], [Code2, projects.length, 'Projects'],
    [Briefcase, internships.length, 'Internships'], [Award, certifications.length, 'Certifications'],
  ]
  return (
    <Section id="about" title="About me">
      <div className="card about-strip reveal">
        <div className="about-text"><span className="ico big"><User size={28} aria-hidden="true" /></span><p>{profile.summary}</p></div>
        <ul className="stats">
          {stats.map(([I, v, l]) => <li key={l}><I size={24} aria-hidden="true" /><b>{v}</b><span>{l}</span></li>)}
        </ul>
      </div>
      <div className="card reveal about-more">
        <div><h3><Sparkles size={18} aria-hidden="true" /> Core strengths</h3><ul className="chips">{profile.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
        <div><h3><Languages size={18} aria-hidden="true" /> Languages</h3><ul className="chips">{profile.languages.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </div>
    </Section>
  )
}
