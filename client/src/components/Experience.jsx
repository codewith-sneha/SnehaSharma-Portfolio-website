import { experience } from '../data/content'
import Reveal from './Reveal'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" kicker="Experience" title="Professional Experience">
      <div className="flex flex-col gap-6">
        {experience.map((job) => (
          <Reveal key={job.company} as="article" className="card grid gap-8 md:grid-cols-[260px_1fr]">
            <div>
              <h3 className="m-0 font-display text-2xl font-bold">{job.company}</h3>
              <div className="mt-1 text-[15px] text-soft">{job.role}</div>
              <div className="mt-1 text-sm text-faint">{job.period}</div>
            </div>
            <div className="min-w-0">
              <ul className="m-0 flex list-disc flex-col gap-2.5 pl-5 text-[15px] text-soft">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Technologies used">
                {job.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
