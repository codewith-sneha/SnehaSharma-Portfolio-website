import { hero, site } from '../data/content'
import ConstellationGraph from './ConstellationGraph'

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-2 lg:pt-20">
      <div className="flex flex-col items-start gap-6">
        <span className="kicker">{hero.eyebrow}</span>
        <h1 className="m-0 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          {hero.headlineStart} <span className="text-cyan">{hero.headlineAccent}</span>
        </h1>
        <p className="m-0 max-w-xl text-lg text-soft">{hero.description}</p>
        <p className="m-0 flex max-w-xl items-start gap-2.5 text-[15px] font-medium text-white">
          <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
          {hero.availability}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="rounded-full bg-cyan px-6 py-3 font-semibold text-cyan-ink transition-transform hover:-translate-y-0.5">
            View projects
          </a>
          {site.resumeUrl && (
            <a href={site.resumeUrl} download className="rounded-full border border-[#2B3060] px-6 py-3 font-medium transition-colors hover:border-cyan">
              Download resume
            </a>
          )}
          <a href="#contact" className="rounded-full border border-[#2B3060] px-6 py-3 font-medium transition-colors hover:border-cyan">
            Contact me
          </a>
        </div>
      </div>
      <ConstellationGraph />
    </section>
  )
}
