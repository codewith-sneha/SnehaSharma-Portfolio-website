import { research } from '../data/content'
import Reveal from './Reveal'
import Section from './Section'

export default function Research() {
  return (
    <Section id="research" kicker="Research" title="Research and Publications">
      <Reveal as="article" className="card max-w-3xl">
        <ul className="m-0 mb-4 flex list-none flex-wrap gap-2 p-0">
          {research.badges.map((b) => (
            <li key={b} className="rounded-full border border-violet/50 px-3 py-1 text-xs font-medium text-violet">
              {b}
            </li>
          ))}
        </ul>
        <h3 className="m-0 font-display text-2xl font-bold leading-snug">{research.title}</h3>
        <p className="mb-0 mt-3 text-sm text-faint">{research.venue}. {research.guide}.</p>
        <p className="mb-0 mt-4 text-[15px] text-soft">{research.summary}</p>
        {research.publicationUrl && (
          <a className="link-cyan mt-4 text-sm" href={research.publicationUrl} target="_blank" rel="noopener noreferrer">
            View publication <span aria-hidden="true">&#8599;</span>
          </a>
        )}
      </Reveal>
    </Section>
  )
}
