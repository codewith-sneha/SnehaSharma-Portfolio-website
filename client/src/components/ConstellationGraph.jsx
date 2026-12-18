import { useMemo, useRef, useState } from 'react'
import { graph } from '../data/content'

const W = 540
const H = 500
const CENTER = { x: 270, y: 240 }
const PULL = 90 // how close the pointer must be to a node to pull it

const byId = Object.fromEntries(graph.nodes.map((n) => [n.id, n]))

export default function ConstellationGraph() {
  const [activeId, setActiveId] = useState(graph.defaultId)
  const [pointer, setPointer] = useState(null)
  const svgRef = useRef(null)

  const active = byId[activeId]
  const linked = useMemo(() => {
    const set = new Set([activeId])
    graph.links.forEach(([a, b]) => {
      if (a === activeId) set.add(b)
      if (b === activeId) set.add(a)
    })
    return set
  }, [activeId])

  const onPointerMove = (e) => {
    if (e.pointerType === 'touch') return
    const rect = svgRef.current.getBoundingClientRect()
    const scale = W / rect.width
    const p = { x: (e.clientX - rect.left) * scale, y: (e.clientY - rect.top) * scale }
    let best = null
    let bestD = PULL
    graph.nodes.forEach((n) => {
      const d = Math.hypot(n.x - p.x, n.y - p.y)
      if (d < bestD) {
        best = n
        bestD = d
      }
    })
    if (best) {
      setActiveId(best.id)
      setPointer({ ...p, target: best })
    } else {
      setPointer({ ...p, target: null })
    }
  }

  const select = (id) => setActiveId(id)

  return (
    <figure className="m-0 overflow-hidden rounded-3xl border border-edge2 bg-deep">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full touch-manipulation"
        role="group"
        aria-label="Map of Sneha's skills and what she is working on. Each point can be selected."
        onPointerMove={onPointerMove}
        onPointerLeave={() => setPointer(null)}
      >
        <circle cx={active.x} cy={active.y} r="110" fill="#6EE7F9" opacity="0.06" />

        {/* Lines from the centre to every node */}
        <g strokeWidth="1.2">
          {graph.nodes.map((n) => (
            <line
              key={`c-${n.id}`}
              className="edge"
              x1={CENTER.x}
              y1={CENTER.y}
              x2={n.x}
              y2={n.y}
              stroke={n.type === 'doing' ? '#2E7F8F' : '#232850'}
              opacity={linked.has(n.id) ? 0.9 : 0.55}
            />
          ))}
        </g>

        {/* Lines between related nodes, bright when they touch the active node */}
        <g>
          {graph.links.map(([a, b]) => {
            const on = a === activeId || b === activeId
            return (
              <line
                key={`${a}-${b}`}
                className="edge"
                x1={byId[a].x}
                y1={byId[a].y}
                x2={byId[b].x}
                y2={byId[b].y}
                stroke={on ? '#6EE7F9' : '#3A3F78'}
                strokeWidth={on ? 2 : 1}
                strokeDasharray={on ? undefined : '2 4'}
                opacity={on ? 1 : 0.6}
              />
            )
          })}
        </g>

        {/* Magnetic pull: a ring at the pointer with a dashed line to the nearest node */}
        {pointer && (
          <g pointerEvents="none">
            {pointer.target && (
              <line x1={pointer.x} y1={pointer.y} x2={pointer.target.x} y2={pointer.target.y} stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 4" />
            )}
            <circle cx={pointer.x} cy={pointer.y} r="16" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
            <circle cx={pointer.x} cy={pointer.y} r="2.5" fill="#FFFFFF" />
          </g>
        )}

        <g fontFamily="Inter, sans-serif" fontSize="14" textAnchor="middle">
          <circle cx={CENTER.x} cy={CENTER.y} r="34" fill="#161A33" stroke="#A78BFA" strokeWidth="2" />
          <text x={CENTER.x} y={CENTER.y + 5} fill="#E8EBFA" fontWeight="600" fontSize="14">
            Sneha
          </text>

          {graph.nodes.map((n) => {
            const isActive = n.id === activeId
            const isLinked = linked.has(n.id)
            const stroke = isLinked ? '#6EE7F9' : n.type === 'doing' ? '#2E7F8F' : '#A78BFA'
            return (
              <g
                key={n.id}
                className="node"
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${n.label}. ${n.blurb}`}
                onClick={() => select(n.id)}
                onFocus={() => select(n.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    select(n.id)
                  }
                }}
              >
                {/* A larger invisible target makes taps easier on phones */}
                <circle cx={n.x} cy={n.y} r={Math.max(n.r + 10, 28)} fill="transparent" stroke="none" />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill={isActive ? '#6EE7F9' : n.type === 'doing' ? '#0E1D24' : '#0E1020'}
                  stroke={isActive ? '#FFFFFF' : stroke}
                  strokeWidth={isActive ? 2 : isLinked ? 2 : 1.5}
                />
                <text x={n.x} y={n.y + n.r + 18} fill={isLinked ? '#E8EBFA' : '#B8BEE0'} stroke="#0A0C18" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round">
                  {n.label}
                </text>
              </g>
            )
          })}
        </g>
      </svg>

      <figcaption className="border-t border-edge2 px-5 py-4" aria-live="polite">
        <div className="text-xs font-medium uppercase tracking-[0.1em] text-faint">
          <span className={active.type === 'doing' ? 'text-cyan' : 'text-violet'}>
            {active.type === 'doing' ? 'What I am doing' : 'Skill'}
          </span>
        </div>
        <div className="mt-1 font-display text-lg font-bold">{active.label}</div>
        <p className="m-0 text-sm text-soft">{active.blurb}</p>
        <p className="mb-0 mt-2 text-xs text-faint">Move over a point or tap it to see what it connects to. The skills section has the same list as text.</p>
      </figcaption>
    </figure>
  )
}
