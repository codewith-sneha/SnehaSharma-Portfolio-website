import { coreSkills, fundamentals, learningSkills, skills, skillsLegend } from '../data/content'
import Reveal from './Reveal'
import Section from './Section'

function chipClass(item) {
  if (learningSkills.includes(item)) return 'chip chip-learning'
  if (coreSkills.includes(item)) return 'chip chip-core'
  return 'chip'
}

export default function Skills() {
  return (
    <Section id="skills" kicker="Skills" title="Technical Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <Reveal key={group.title} className="card min-w-0">
            <h3 className={`kicker mb-3 mt-0 ${group.accent === 'cyan' ? '!text-cyan' : '!text-violet'}`}>{group.title}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {group.items.map((item) => (
                <li key={item} className={chipClass(item)}>
                  {item}
                  {learningSkills.includes(item) && <span className="sr-only"> (currently learning)</span>}
                  {coreSkills.includes(item) && <span className="sr-only"> (core skill)</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mb-0 mt-5 text-sm text-faint">{fundamentals}</p>
      <p className="mb-0 mt-2 text-xs text-faint">{skillsLegend}</p>
    </Section>
  )
}
