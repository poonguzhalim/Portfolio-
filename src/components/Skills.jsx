import Section from './Section'
import Icon from './Icon'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid-2">
        {skills.map((g) => (
          <div className="card reveal" key={g.title}>
            <h3><span className="ico"><Icon name={g.icon} /></span>{g.title}</h3>
            <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
