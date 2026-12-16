import { useEffect, useRef } from 'react'

// A soft ring that trails the pointer and grows over links and buttons.
// Desktop with a mouse only. The normal cursor always stays visible.
export default function CursorRing() {
  const ref = useRef(null)
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!el || !fine || calm) return
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = '1'
      const hit = e.target.closest && e.target.closest('a, button, [role="button"], input, textarea')
      el.dataset.hover = hit ? '1' : '0'
    }
    const hide = () => {
      el.style.opacity = '0'
    }
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      el.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', hide)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
    }
  }, [])
  return (
    <div ref={ref} className="cursor-ring" data-hover="0" aria-hidden="true">
      <div className="cursor-ring__inner" />
    </div>
  )
}
