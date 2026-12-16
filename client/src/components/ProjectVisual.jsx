// Pictures for the project cards.
// Real screenshots: add a file named after the project id to src/assets/projects,
// for example gptify.png, shopingo.png or ai-learning-assistant.png. It is picked up automatically.

const shots = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function findShot(id) {
  const key = Object.keys(shots).find((k) => k.split('/').pop().replace(/\.[^.]+$/, '') === id)
  return key ? shots[key] : null
}

// Fallback: a clean browser frame with the project name and address.
function BrowserFrame({ title, domain }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#1B1F40] bg-deep" role="img" aria-label={`${title} at ${domain}`}>
      <div className="flex items-center gap-2 border-b border-[#1B1F40] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#2B3060]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2B3060]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2B3060]" />
        <span className="ml-2 truncate rounded-md bg-ink px-3 py-0.5 text-[11px] text-faint">{domain}</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 bg-[radial-gradient(circle_at_30%_20%,rgba(110,231,249,0.12),transparent_60%)] p-4 text-center">
        <div className="font-display text-2xl font-bold">{title}</div>
        <div className="text-xs text-faint">Live demo</div>
      </div>
    </div>
  )
}

// Diagram for the AI Learning Assistant: what the student has watched is open, the rest is locked.
function LectureDiagram() {
  return (
    <svg viewBox="0 0 640 400" className="block h-full w-full rounded-xl border border-[#1B1F40] bg-deep" role="img" aria-label="Diagram of a lecture video. The part the student has watched is highlighted, the rest is locked, and a checkpoint question appears at the current position.">
      <rect x="24" y="24" width="360" height="206" rx="12" fill="#0E1020" stroke="#23274A" />
      <polygon points="190,100 190,154 236,127" fill="#6EE7F9" opacity="0.85" />
      <text x="40" y="56" fill="#9AA1CC" fontFamily="Inter, sans-serif" fontSize="22">Lecture video</text>

      <rect x="24" y="262" width="360" height="12" rx="6" fill="#23274A" />
      <rect x="24" y="262" width="224" height="12" rx="6" fill="#6EE7F9" />
      <line x1="248" y1="250" x2="248" y2="286" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="248" cy="268" r="10" fill="#FFFFFF" />
      <text x="24" y="320" fill="#E8EBFA" fontFamily="Inter, sans-serif" fontSize="22">Watched: answers use this</text>
      <text x="24" y="356" fill="#9AA1CC" fontFamily="Inter, sans-serif" fontSize="22">Not watched yet: locked</text>

      <rect x="416" y="24" width="200" height="140" rx="12" fill="#12153A" stroke="#6EE7F9" />
      <text x="432" y="56" fill="#6EE7F9" fontFamily="Inter, sans-serif" fontSize="17" letterSpacing="1.5">CHECKPOINT</text>
      <text x="432" y="92" fill="#E8EBFA" fontFamily="Space Grotesk, sans-serif" fontSize="24" fontWeight="600">Quick quiz</text>
      <rect x="432" y="108" width="168" height="16" rx="8" fill="#0E1020" />
      <rect x="432" y="132" width="168" height="16" rx="8" fill="#0E1020" />

      <rect x="416" y="184" width="200" height="110" rx="12" fill="#0E1020" stroke="#23274A" />
      <text x="432" y="220" fill="#B8BEE0" fontFamily="Inter, sans-serif" fontSize="20">Cited answer</text>
      <text x="432" y="256" fill="#6EE7F9" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="600">Video 14:21</text>
      <text x="432" y="282" fill="#9AA1CC" fontFamily="Inter, sans-serif" fontSize="16">Watched parts only</text>
    </svg>
  )
}

export default function ProjectVisual({ project }) {
  const shot = findShot(project.id)
  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl">
      {shot ? (
        <img src={shot} alt={`Screenshot of ${project.title}`} width="1280" height="800" loading="lazy" className="h-full w-full rounded-xl border border-[#1B1F40] object-cover object-top" />
      ) : project.visual === 'lecture' ? (
        <LectureDiagram />
      ) : (
        <BrowserFrame title={project.title} domain={project.domain} />
      )}
    </div>
  )
}
