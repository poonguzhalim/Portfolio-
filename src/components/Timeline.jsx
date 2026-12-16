import { GraduationCap, Award, Users, Briefcase } from 'lucide-react'
import Section from './Section'
import { internships, education, leadership, certifications } from '../data'

export function Internships() {
  return (
    <Section id="internships" title="Internships">
      <ol className="timeline">
        {internships.map((i) => (
          <li className="card reveal" key={i.role}>
            <h3><span className="ico"><Briefcase size={18} aria-hidden="true" /></span>{i.role}</h3>
            <p className="muted">{i.org}</p>
            <ul className="bullets">{i.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="card reveal edu">
        <span className="ico big"><GraduationCap size={28} aria-hidden="true" /></span>
        <div>
          <h3>{education.degree}</h3>
          <p className="muted">{education.school}</p>
          <ul className="chips"><li>CGPA {education.cgpa}</li><li>Graduation: {education.graduation}</li></ul>
        </div>
      </div>
    </Section>
  )
}

export function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <div className="card reveal">
        <h3><span className="ico"><Users size={18} aria-hidden="true" /></span>{leadership.role}</h3>
        <p className="muted">{leadership.org}</p>
        <ul className="bullets">{leadership.points.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid-3">
        {certifications.map((c) => (
          <li className="card cert reveal" key={c.name}>
            <span className="ico"><Award size={18} aria-hidden="true" /></span>
            <div><h3>{c.name}</h3>{c.issuer && <p className="muted">{c.issuer}</p>}</div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
