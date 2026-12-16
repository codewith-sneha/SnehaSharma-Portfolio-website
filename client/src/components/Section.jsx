import Reveal from './Reveal'

export default function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`border-t border-edge2 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="kicker mb-2">{kicker}</div>
          <h2 className="m-0 mb-10 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
