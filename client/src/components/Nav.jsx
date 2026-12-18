import { useState } from 'react'
import { nav, site } from '../data/content'
import { useActiveSection } from '../hooks'

const ids = nav.map((n) => n.id)

export default function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  const linkClass = (id) =>
    `transition-colors hover:text-white ${active === id ? 'text-cyan' : 'text-soft'}`

  return (
    <header className="sticky top-0 z-50 border-b border-edge2 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-bold">
          {site.name}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={linkClass(n.id)} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
          {site.resumeUrl && (
            <a href={site.resumeUrl} className="rounded-full border border-cyan px-4 py-2 font-medium text-cyan transition-colors hover:bg-cyan hover:text-cyan-ink" download>
              Resume
            </a>
          )}
        </nav>

        <button
          type="button"
          className="rounded-lg border border-edge px-3 py-2 text-sm text-soft md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-edge2 bg-ink px-5 pb-5 pt-2 md:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block py-3 text-base ${linkClass(n.id)}`}>
                  {n.label}
                </a>
              </li>
            ))}
            {site.resumeUrl && (
              <li>
                <a href={site.resumeUrl} download className="mt-2 inline-block rounded-full border border-cyan px-4 py-2 text-cyan">
                  Resume
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  )
}
