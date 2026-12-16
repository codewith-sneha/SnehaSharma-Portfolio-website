import { education } from '../data/content'
import Reveal from './Reveal'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" kicker="Education" title="Education and Achievements">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="card flex flex-col gap-6">
          {education.degrees.map((d) => (
            <div key={d.title}>
              <h3 className="m-0 font-display text-xl font-bold">{d.title}</h3>
              <p className="m-0 mt-1 text-sm text-faint">{d.detail}</p>
            </div>
          ))}
        </Reveal>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
          {education.achievements.map((a, i) => (
            <Reveal as="li" key={a.label} style={{ transitionDelay: `${i * 70}ms` }} className="card !p-5">
              <div className="font-display text-4xl font-bold text-cyan">{a.value}</div>
              <div className="mt-1 text-[13px] text-soft">{a.label}</div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
