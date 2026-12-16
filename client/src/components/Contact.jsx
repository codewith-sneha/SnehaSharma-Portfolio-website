import { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'
import { contact, site } from '../data/content'
import Reveal from './Reveal'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked; the address is visible and selectable anyway.
    }
  }

  return (
    <section id="contact" className="border-t border-edge2">
      <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-10 px-5 py-12 sm:px-8 sm:py-16">
        <div className="min-w-0 flex-1 basis-96">
          <h2 className="m-0 font-display text-4xl font-bold leading-tight sm:text-5xl">{contact.heading}</h2>
          <p className="mb-0 mt-3 max-w-xl text-soft">{contact.text}</p>
        </div>
        <div className="flex min-w-0 flex-1 basis-72 flex-col gap-4 text-[17px]">
          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all hover:text-cyan">
              <MdOutlineEmail aria-hidden="true" /> {site.email}
            </a>
            <button type="button" onClick={copy} className="rounded-full border border-[#2B3060] px-3 py-1 text-xs text-soft transition-colors hover:border-cyan">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="flex flex-wrap gap-6 text-cyan">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:opacity-80">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:opacity-80">
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
            {site.resumeUrl && (
              <a href={site.resumeUrl} download className="hover:opacity-80">
                Resume <span aria-hidden="true">&#8599;</span>
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
