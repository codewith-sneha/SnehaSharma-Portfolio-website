import { projects, moreProjects } from '../data/content'
import { useTilt } from '../hooks'
import CaseStudies from './CaseStudies'
import ProjectVisual from './ProjectVisual'
import Reveal from './Reveal'
import Section from './Section'

function ProjectCard({ project }) {
  const ref = useTilt(4)
  return (
    <article
      ref={ref}
      className={`tilt flex h-full min-w-0 flex-col gap-4 rounded-2xl border p-5 ${
        project.featured ? 'border-cyan/70 bg-[#12153A]' : 'border-edge bg-panel'
      }`}
    >
      <ProjectVisual project={project} />
      <div className={`kicker ${project.featured ? '!text-cyan' : ''}`}>{project.kicker}</div>
      <h3 className="m-0 font-display text-2xl font-bold">{project.title}</h3>
      <p className="m-0 text-[15px] text-soft">{project.summary}</p>
      <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-sm text-soft">
        {project.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Technologies used">
        {project.stack.map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex gap-5 pt-1 text-sm">
        <a className="link-cyan" href={project.live} target="_blank" rel="noopener noreferrer">
          Live demo <span aria-hidden="true">&#8599;</span>
        </a>
        <a className="link-cyan" href={project.code} target="_blank" rel="noopener noreferrer">
          Code <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="work" kicker="Projects" title="Selected Engineering Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} style={{ transitionDelay: `${i * 80}ms` }} className="h-full min-w-0">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
      <CaseStudies />
      <p className="mb-0 mt-8 text-[15px] text-faint">
        {moreProjects.text}{' '}
        <a className="link-cyan" href={moreProjects.href} target="_blank" rel="noopener noreferrer">
          All repositories <span aria-hidden="true">&#8599;</span>
        </a>
      </p>
    </Section>
  )
}
