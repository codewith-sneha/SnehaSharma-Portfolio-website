import { caseStudies } from '../data/content'
import Reveal from './Reveal'

// One expandable panel per project. Uses the native details element, so it works
// with the keyboard and screen readers and needs no extra JavaScript.
function Flow({ steps }) {
  return (
    <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.label} className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-edge bg-deep p-4">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-cyan">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-cyan/60 text-[11px]" aria-hidden="true">
              {i + 1}
            </span>
            {s.label}
          </span>
          <span className="text-[13.5px] leading-relaxed text-soft">{s.text}</span>
        </li>
      ))}
    </ol>
  )
}

function Panel({ study }) {
  return (
    <details open={study.open} className="case group rounded-2xl border border-edge bg-panel">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 sm:px-6">
        <span className="min-w-0">
          <span className="block font-display text-xl font-bold">{study.title}</span>
          <span className="block text-sm text-faint">{study.tagline}</span>
        </span>
        <span className="case-chevron shrink-0 text-cyan" aria-hidden="true">
          &#9662;
        </span>
      </summary>

      <div className="flex flex-col gap-6 border-t border-edge2 px-5 pb-6 pt-5 sm:px-6">
        {study.problem && (
          <div>
            <h4 className="kicker m-0 mb-2 !text-violet">The problem</h4>
            <p className="m-0 max-w-3xl text-[15px] text-soft">{study.problem}</p>
          </div>
        )}

        <div>
          <h4 className="kicker m-0 mb-3 !text-violet">{study.flowTitle || 'How it works'}</h4>
          <Flow steps={study.flow} />
        </div>

        {study.decisions?.length > 0 && (
          <div>
            <h4 className="kicker m-0 mb-3 !text-violet">Engineering decisions</h4>
            <dl className="m-0 grid gap-x-8 gap-y-4 md:grid-cols-2">
              {study.decisions.map((d) => (
                <div key={d.title} className="min-w-0">
                  <dt className="font-semibold">{d.title}</dt>
                  <dd className="m-0 mt-1 text-[14.5px] text-soft">{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {study.limits?.length > 0 && (
          <div>
            <h4 className="kicker m-0 mb-3 !text-amber">Trade-offs and limitations</h4>
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-[14.5px] text-soft">
              {study.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {study.links.map((l) => (
            <a key={l.href} className="link-cyan" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} <span aria-hidden="true">&#8599;</span>
            </a>
          ))}
        </div>
      </div>
    </details>
  )
}

export default function CaseStudies() {
  return (
    <div className="mt-10">
      <Reveal>
        <h3 className="m-0 font-display text-2xl font-bold">Engineering notes</h3>
        <p className="mb-5 mt-1 text-[15px] text-faint">
          How each project works, based on the code in its repository. Open one to read more.
        </p>
      </Reveal>
      <div className="flex flex-col gap-3">
        {caseStudies.map((s) => (
          <Reveal key={s.id}>
            <Panel study={s} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
